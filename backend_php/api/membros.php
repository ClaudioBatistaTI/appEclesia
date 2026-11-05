<?php
/**
 * EclésiaGest - Endpoint RESTful: Membros, Obreiros, Pastores e Diretoria Estatutária
 * Suporta GET (listagem, filtros, estatísticas), POST (criação), PUT (atualização) e DELETE.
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
    $status = $_GET['status'] ?? 'ativo';
    $busca = $_GET['busca'] ?? null;
    $apenasEmails = isset($_GET['apenas_emails']) && $_GET['apenas_emails'] === 'true';

    if ($id) {
        $stmt = $pdo->prepare("
            SELECT m.*, 
                   f.tipo_sanguineo, f.alergias, f.doencas_cronicas, f.medicamentos_continuos, f.pcd, f.descricao_pcd,
                   f.contato_emergencia_nome, f.contato_emergencia_parentesco, f.contato_emergencia_telefone,
                   a.id_auxilio, a.tipo_auxilio, a.descricao as auxilio_descricao, a.valor_estimado as auxilio_valor, a.status as auxilio_status
            FROM membros m
            LEFT JOIN membros_ficha_medica f ON m.id_membro = f.id_membro
            LEFT JOIN membros_auxilio_social a ON m.id_membro = a.id_membro AND a.status = 'ativo'
            WHERE m.id_membro = ?
        ");
        $stmt->execute([$id]);
        $membro = $stmt->fetch();
        if (!$membro) {
            sendJsonResponse(false, null, 'Membro não encontrado', 404);
        }
        sendJsonResponse(true, $membro);
    }

    // Listagem geral com filtros
    $sql = "
        SELECT m.id_membro, m.ide_igreja, m.nome_completo, m.cpf, m.rg, m.data_nascimento,
               m.genero, m.estado_civil, m.telefone, m.whatsapp, m.email, m.cidade, m.uf,
               m.cargo_eclesiastico, m.categoria, m.cargo_diretoria, m.data_batismo_aguas,
               m.batismo_espirito_santo, m.status,
               f.tipo_sanguineo, f.alergias, f.pcd,
               a.tipo_auxilio as auxilio_ativo
        FROM membros m
        LEFT JOIN membros_ficha_medica f ON m.id_membro = f.id_membro
        LEFT JOIN membros_auxilio_social a ON m.id_membro = a.id_membro AND a.status = 'ativo'
        WHERE 1=1
    ";
    $params = [];

    if ($status && $status !== 'todos') {
        $sql .= " AND m.status = ?";
        $params[] = $status;
    }

    if ($categoria && $categoria !== 'todas') {
        $sql .= " AND m.categoria = ?";
        $params[] = $categoria;
    }

    if ($busca) {
        $sql .= " AND (m.nome_completo LIKE ? OR m.cpf LIKE ? OR m.ide_igreja LIKE ? OR m.email LIKE ?)";
        $termo = "%$busca%";
        $params[] = $termo;
        $params[] = $termo;
        $params[] = $termo;
        $params[] = $termo;
    }

    if ($apenasEmails) {
        $sql .= " AND m.email IS NOT NULL AND m.email != ''";
    }

    $sql .= " ORDER BY m.nome_completo ASC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $lista = $stmt->fetchAll();

    // Contadores para o Dashboard
    $statsStmt = $pdo->query("
        SELECT 
            COUNT(*) as total_membros,
            SUM(CASE WHEN categoria = 'pastor' THEN 1 ELSE 0 END) as total_pastores,
            SUM(CASE WHEN categoria = 'obreiro' THEN 1 ELSE 0 END) as total_obreiros,
            SUM(CASE WHEN categoria = 'diretoria' THEN 1 ELSE 0 END) as total_diretoria,
            SUM(CASE WHEN status = 'ativo' THEN 1 ELSE 0 END) as total_ativos
        FROM membros
    ");
    $stats = $statsStmt->fetch();

    sendJsonResponse(true, [
        'total_registros' => count($lista),
        'estatisticas'    => $stats,
        'membros'         => $lista
    ]);
}

function handlePost(PDO $pdo): void {
    $data = getJsonInput();

    if (empty($data['nome_completo']) || empty($data['cpf'])) {
        sendJsonResponse(false, null, 'Campos obrigatórios: nome_completo e cpf', 400);
    }

    try {
        $pdo->beginTransaction();

        // Gera ide_igreja caso não fornecido
        $ideIgreja = $data['ide_igreja'] ?? ('IDE-' . date('Y') . '-' . str_pad((string)rand(100, 9999), 4, '0', STR_PAD_LEFT));

        $stmt = $pdo->prepare("
            INSERT INTO membros (
                id_organizacao, ide_igreja, nome_completo, cpf, rg, orgao_emissor, data_nascimento,
                genero, estado_civil, nome_conjuge, telefone, whatsapp, email,
                cep, logradouro, numero, complemento, bairro, cidade, uf,
                cargo_eclesiastico, categoria, cargo_diretoria, data_batismo_aguas,
                batismo_espirito_santo, status
            ) VALUES (
                ?, ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?,
                ?, ?
            )
        ");

        $stmt->execute([
            $data['id_organizacao'] ?? 1,
            $ideIgreja,
            $data['nome_completo'],
            $data['cpf'],
            $data['rg'] ?? null,
            $data['orgao_emissor'] ?? null,
            $data['data_nascimento'] ?? '1990-01-01',
            $data['genero'] ?? 'M',
            $data['estado_civil'] ?? 'Solteiro(a)',
            $data['nome_conjuge'] ?? null,
            $data['telefone'] ?? null,
            $data['whatsapp'] ?? null,
            $data['email'] ?? null,
            $data['cep'] ?? null,
            $data['logradouro'] ?? '',
            $data['numero'] ?? 'S/N',
            $data['complemento'] ?? null,
            $data['bairro'] ?? '',
            $data['cidade'] ?? 'Vitória',
            $data['uf'] ?? 'ES',
            $data['cargo_eclesiastico'] ?? 'Membro',
            $data['categoria'] ?? 'membro',
            $data['cargo_diretoria'] ?? null,
            $data['data_batismo_aguas'] ?? null,
            !empty($data['batismo_espirito_santo']) ? 1 : 0,
            $data['status'] ?? 'ativo'
        ]);

        $idMembro = (int)$pdo->lastInsertId();

        // Inserção da Ficha Médica se houver dados
        if (!empty($data['tipo_sanguineo']) || !empty($data['alergias']) || !empty($data['contato_emergencia_nome'])) {
            $stmtFicha = $pdo->prepare("
                INSERT INTO membros_ficha_medica (
                    id_membro, tipo_sanguineo, alergias, doencas_cronicas, medicamentos_continuos,
                    pcd, descricao_pcd, contato_emergencia_nome, contato_emergencia_parentesco, contato_emergencia_telefone
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $stmtFicha->execute([
                $idMembro,
                $data['tipo_sanguineo'] ?? null,
                $data['alergias'] ?? null,
                $data['doencas_cronicas'] ?? null,
                $data['medicamentos_continuos'] ?? null,
                !empty($data['pcd']) ? 1 : 0,
                $data['descricao_pcd'] ?? null,
                $data['contato_emergencia_nome'] ?? 'Não informado',
                $data['contato_emergencia_parentesco'] ?? 'Familiar',
                $data['contato_emergencia_telefone'] ?? ($data['telefone'] ?? 'Não informado')
            ]);
        }

        // Inserção de Auxílio Social se houver dados
        if (!empty($data['tipo_auxilio'])) {
            $stmtAux = $pdo->prepare("
                INSERT INTO membros_auxilio_social (
                    id_membro, tipo_auxilio, descricao, valor_estimado, data_concessao, periodicidade, status, parecer_pastoral
                ) VALUES (?, ?, ?, ?, CURDATE(), ?, 'ativo', ?)
            ");
            $stmtAux->execute([
                $idMembro,
                $data['tipo_auxilio'],
                $data['auxilio_descricao'] ?? 'Auxílio Concedido',
                $data['auxilio_valor'] ?? 0.00,
                $data['auxilio_periodicidade'] ?? 'mensal',
                $data['auxilio_parecer'] ?? 'Aprovado pela coordenação eclesiástica'
            ]);
        }

        $pdo->commit();
        sendJsonResponse(true, ['id_membro' => $idMembro, 'ide_igreja' => $ideIgreja], 'Membro cadastrado com sucesso!', 201);
    } catch (Exception $e) {
        $pdo->rollBack();
        sendJsonResponse(false, null, 'Erro ao cadastrar membro: ' . $e->getMessage(), 500);
    }
}

function handlePut(PDO $pdo): void {
    $data = getJsonInput();
    if (empty($data['id_membro'])) {
        sendJsonResponse(false, null, 'ID do membro é obrigatório para atualização', 400);
    }

    $stmt = $pdo->prepare("
        UPDATE membros SET
            nome_completo = ?,
            rg = ?,
            telefone = ?,
            whatsapp = ?,
            email = ?,
            estado_civil = ?,
            cargo_eclesiastico = ?,
            categoria = ?,
            cargo_diretoria = ?,
            status = ?
        WHERE id_membro = ?
    ");

    $stmt->execute([
        $data['nome_completo'],
        $data['rg'] ?? null,
        $data['telefone'] ?? null,
        $data['whatsapp'] ?? null,
        $data['email'] ?? null,
        $data['estado_civil'] ?? 'Casado(a)',
        $data['cargo_eclesiastico'] ?? 'Membro',
        $data['categoria'] ?? 'membro',
        $data['cargo_diretoria'] ?? null,
        $data['status'] ?? 'ativo',
        $data['id_membro']
    ]);

    sendJsonResponse(true, null, 'Membro atualizado com sucesso!');
}

function handleDelete(PDO $pdo): void {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    if (!$id) {
        sendJsonResponse(false, null, 'ID do membro é obrigatório', 400);
    }

    $stmt = $pdo->prepare("DELETE FROM membros WHERE id_membro = ?");
    $stmt->execute([$id]);

    sendJsonResponse(true, null, 'Membro removido do sistema com sucesso.');
}
