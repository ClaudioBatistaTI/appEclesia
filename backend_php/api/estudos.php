<?php
/**
 * EclésiaGest - Endpoint RESTful: Área de Estudos Eclesiásticos e Teológicos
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
    default:
        sendJsonResponse(false, null, 'Método HTTP não suportado', 405);
}

function handleGet(PDO $pdo): void {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    $categoria = $_GET['categoria'] ?? null;

    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM estudos_teologicos WHERE id_estudo = ?");
        $stmt->execute([$id]);
        $estudo = $stmt->fetch();
        if (!$estudo) {
            sendJsonResponse(false, null, 'Estudo teológico não encontrado', 404);
        }
        sendJsonResponse(true, $estudo);
    }

    $sql = "SELECT id_estudo, titulo, categoria, autor, versiculo_chave, resumo, tempo_leitura_minutos, tags, data_publicacao FROM estudos_teologicos WHERE 1=1";
    $params = [];

    if ($categoria && $categoria !== 'todas') {
        $sql .= " AND categoria = ?";
        $params[] = $categoria;
    }

    $sql .= " ORDER BY id_estudo DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $estudos = $stmt->fetchAll();

    // Categorias distintas
    $catStmt = $pdo->query("SELECT DISTINCT categoria FROM estudos_teologicos");
    $categorias = $catStmt->fetchAll(PDO::FETCH_COLUMN);

    sendJsonResponse(true, [
        'total'      => count($estudos),
        'categorias' => $categorias,
        'estudos'    => $estudos
    ]);
}

function handlePost(PDO $pdo): void {
    $data = getJsonInput();

    if (empty($data['titulo']) || empty($data['conteudo']) || empty($data['categoria'])) {
        sendJsonResponse(false, null, 'Título, categoria e conteúdo são obrigatórios', 400);
    }

    $stmt = $pdo->prepare("
        INSERT INTO estudos_teologicos (
            titulo, categoria, autor, versiculo_chave, resumo, conteudo, tempo_leitura_minutos, tags, data_publicacao
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURDATE())
    ");

    $stmt->execute([
        $data['titulo'],
        $data['categoria'],
        $data['autor'] ?? 'Corpo Pastoral',
        $data['versiculo_chave'] ?? 'Palavra de Deus',
        $data['resumo'] ?? substr(strip_tags($data['conteudo']), 0, 150) . '...',
        $data['conteudo'],
        (int)($data['tempo_leitura_minutos'] ?? 5),
        $data['tags'] ?? null
    ]);

    $id = (int)$pdo->lastInsertId();
    sendJsonResponse(true, ['id_estudo' => $id], 'Estudo teológico publicado com sucesso!', 201);
}
