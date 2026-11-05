<?php
/**
 * EclésiaGest - Endpoint RESTful: Eventos, Agendas e Organizações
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
    case 'DELETE':
        handleDelete($pdo);
        break;
    default:
        sendJsonResponse(false, null, 'Método HTTP não suportado', 405);
}

function handleGet(PDO $pdo): void {
    $stmtEventos = $pdo->query("
        SELECT e.*, d.nome_departamento, o.nome_igreja
        FROM eventos e
        LEFT JOIN departamentos d ON e.id_departamento = d.id_departamento
        JOIN organizacoes o ON e.id_organizacao = o.id_organizacao
        ORDER BY e.data_hora_inicio ASC
    ");
    $eventos = $stmtEventos->fetchAll();

    $stmtOrgs = $pdo->query("SELECT * FROM organizacoes ORDER BY tipo ASC");
    $organizacoes = $stmtOrgs->fetchAll();

    $stmtDeptos = $pdo->query("SELECT * FROM departamentos ORDER BY nome_departamento ASC");
    $departamentos = $stmtDeptos->fetchAll();

    sendJsonResponse(true, [
        'eventos'       => $eventos,
        'organizacoes'  => $organizacoes,
        'departamentos' => $departamentos
    ]);
}

function handlePost(PDO $pdo): void {
    $data = getJsonInput();

    if (empty($data['titulo']) || empty($data['data_hora_inicio'])) {
        sendJsonResponse(false, null, 'Título e data/hora de início são obrigatórios', 400);
    }

    $stmt = $pdo->prepare("
        INSERT INTO eventos (
            id_organizacao, id_departamento, titulo, tipo_evento,
            data_hora_inicio, data_hora_fim, local_evento, preletor, publico_alvo, descricao, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $data['id_organizacao'] ?? 1,
        !empty($data['id_departamento']) ? (int)$data['id_departamento'] : null,
        $data['titulo'],
        $data['tipo_evento'] ?? 'Culto Regular',
        $data['data_hora_inicio'],
        $data['data_hora_fim'] ?? null,
        $data['local_evento'] ?? 'Templo Central',
        $data['preletor'] ?? null,
        $data['publico_alvo'] ?? 'Todos os Membros',
        $data['descricao'] ?? null,
        $data['status'] ?? 'confirmado'
    ]);

    $id = (int)$pdo->lastInsertId();
    sendJsonResponse(true, ['id_evento' => $id], 'Evento cadastrado com sucesso!', 201);
}

function handleDelete(PDO $pdo): void {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    if (!$id) {
        sendJsonResponse(false, null, 'ID do evento é obrigatório', 400);
    }

    $stmt = $pdo->prepare("DELETE FROM eventos WHERE id_evento = ?");
    $stmt->execute([$id]);

    sendJsonResponse(true, null, 'Evento excluído com sucesso.');
}
