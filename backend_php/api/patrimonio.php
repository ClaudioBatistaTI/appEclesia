<?php
/**
 * EclésiaGest - Endpoint RESTful: Gestão Patrimonial e Dashboard CRUD
 * Suporta GET (Dashboard KPIs, listagem de bens, filtros por tombamento/sala),
 * POST (cadastro de bem), PUT (atualização de estado/status) e DELETE (baixa).
 */

require_once __DIR__ . '/../config/database.php';
setApiHeaders();

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGet($pdo);
        break;
    case 'POST':
        handlePost($pdo);
        break;
    case 'PUT':
        handlePut($pdo);
        break;
    case 'DELETE':
        handleDelete($pdo);
        break;
    default:
        sendJsonResponse(false, null, 'Método HTTP não suportado', 405);
}

function handleGet(PDO $pdo): void {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    $categoria = $_GET['categoria'] ?? null;
    $status = $_GET['status'] ?? null;
    $busca = $_GET['busca'] ?? null;

    if ($id) {
        $stmt = $pdo->prepare("
            SELECT p.*, m.nome_completo as responsavel_nome, o.nome_igreja
            FROM patrimonio p
            LEFT JOIN membros m ON p.id_responsavel_custodia = m.id_membro
            LEFT JOIN organizacoes o ON p.id_organizacao = o.id_organizacao
            WHERE p.id_patrimonio = ?
        ");
        $stmt->execute([$id]);
        $item = $stmt->fetch();
        if (!$item) {
            sendJsonResponse(false, null, 'Item de patrimônio não encontrado', 404);
        }
        sendJsonResponse(true, $item);
    }

    // Consulta de bens
    $sql = "
        SELECT p.*, m.nome_completo as responsavel_nome, o.nome_igreja
        FROM patrimonio p
        LEFT JOIN membros m ON p.id_responsavel_custodia = m.id_membro
        LEFT JOIN organizacoes o ON p.id_organizacao = o.id_organizacao
        WHERE 1=1
    ";
    $params = [];

    if ($categoria && $categoria !== 'todas') {
        $sql .= " AND p.categoria = ?";
        $params[] = $categoria;
    }

    if ($status && $status !== 'todos') {
        $sql .= " AND p.status = ?";
        $params[] = $status;
    }

    if ($busca) {
        $sql .= " AND (p.descricao LIKE ? OR p.codigo_tombamento LIKE ? OR p.localizacao_sala LIKE ? OR p.fabricante LIKE ?)";
        $termo = "%$busca%";
        $params[] = $termo;
        $params[] = $termo;
        $params[] = $termo;
        $params[] = $termo;
    }

    $sql .= " ORDER BY p.id_patrimonio DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $itens = $stmt->fetchAll();

    // Cálculo das Métricas do Dashboard (KPIs contábeis e de conservação)
    $kpiStmt = $pdo->query("
        SELECT 
            COUNT(*) as total_itens,
            COALESCE(SUM(valor_aquisicao), 0) as valor_total_aquisicao,
            SUM(CASE WHEN status = 'ativo' THEN 1 ELSE 0 END) as total_ativos,
            SUM(CASE WHEN status = 'em_manutencao' THEN 1 ELSE 0 END) as total_em_manutencao,
            SUM(CASE WHEN status = 'baixado_alienado' THEN 1 ELSE 0 END) as total_baixados,
            SUM(CASE WHEN estado_conservacao IN ('Danificado', 'Inoperante') THEN 1 ELSE 0 END) as total_danificados
        FROM patrimonio
    ");
    $kpis = $kpiStmt->fetch();

    // Distribuição por categoria para gráficos
    $catStmt = $pdo->query("
        SELECT categoria, COUNT(*) as quantidade, SUM(valor_aquisicao) as total_valor
        FROM patrimonio
        WHERE status != 'baixado_alienado'
        GROUP BY categoria
        ORDER BY total_valor DESC
    ");
    $distribuicaoCategorias = $catStmt->fetchAll();

    sendJsonResponse(true, [
        'kpis'                   => $kpis,
        'distribuicao_categoria' => $distribuicaoCategorias,
        'total_registros'        => count($itens),
        'patrimonio'             => $itens
    ]);
}

function handlePost(PDO $pdo): void {
    $data = getJsonInput();

    if (empty($data['descricao']) || empty($data['categoria']) || empty($data['valor_aquisicao'])) {
        sendJsonResponse(false, null, 'Campos obrigatórios: descricao, categoria e valor_aquisicao', 400);
    }

    $tombamento = $data['codigo_tombamento'] ?? ('PAT-' . date('Y') . '-' . str_pad((string)rand(10, 999), 3, '0', STR_PAD_LEFT));

    $stmt = $pdo->prepare("
        INSERT INTO patrimonio (
            id_organizacao, codigo_tombamento, descricao, categoria, fabricante, modelo, numero_serie,
            localizacao_sala, data_aquisicao, valor_aquisicao, vida_util_anos, taxa_depreciacao_anual,
            estado_conservacao, status, id_responsavel_custodia, observacoes
        ) VALUES (
            ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?
        )
    ");

    $stmt->execute([
        $data['id_organizacao'] ?? 1,
        $tombamento,
        $data['descricao'],
        $data['categoria'],
        $data['fabricante'] ?? null,
        $data['modelo'] ?? null,
        $data['numero_serie'] ?? null,
        $data['localizacao_sala'] ?? 'Templo Central',
        $data['data_aquisicao'] ?? date('Y-m-d'),
        (float)$data['valor_aquisicao'],
        (int)($data['vida_util_anos'] ?? 5),
        (float)($data['taxa_depreciacao_anual'] ?? 20.00),
        $data['estado_conservacao'] ?? 'Bom',
        $data['status'] ?? 'ativo',
        !empty($data['id_responsavel_custodia']) ? (int)$data['id_responsavel_custodia'] : null,
        $data['observacoes'] ?? null
    ]);

    $id = (int)$pdo->lastInsertId();
    sendJsonResponse(true, ['id_patrimonio' => $id, 'codigo_tombamento' => $tombamento], 'Bem patrimonial cadastrado com sucesso!', 201);
}

function handlePut(PDO $pdo): void {
    $data = getJsonInput();
    if (empty($data['id_patrimonio'])) {
        sendJsonResponse(false, null, 'ID do patrimônio é obrigatório', 400);
    }

    $stmt = $pdo->prepare("
        UPDATE patrimonio SET
            descricao = ?,
            categoria = ?,
            localizacao_sala = ?,
            valor_aquisicao = ?,
            estado_conservacao = ?,
            status = ?,
            id_responsavel_custodia = ?,
            observacoes = ?
        WHERE id_patrimonio = ?
    ");

    $stmt->execute([
        $data['descricao'],
        $data['categoria'],
        $data['localizacao_sala'],
        (float)$data['valor_aquisicao'],
        $data['estado_conservacao'],
        $data['status'],
        !empty($data['id_responsavel_custodia']) ? (int)$data['id_responsavel_custodia'] : null,
        $data['observacoes'] ?? null,
        (int)$data['id_patrimonio']
    ]);

    sendJsonResponse(true, null, 'Patrimônio atualizado com sucesso!');
}

function handleDelete(PDO $pdo): void {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    if (!$id) {
        sendJsonResponse(false, null, 'ID do bem é obrigatório', 400);
    }

    // Por padrão na gestão contábil, marcamos como baixado em vez de deletar fisicamente
    $stmt = $pdo->prepare("UPDATE patrimonio SET status = 'baixado_alienado' WHERE id_patrimonio = ?");
    $stmt->execute([$id]);

    sendJsonResponse(true, null, 'Bem baixado do inventário ativo com sucesso.');
}
