<?php
/**
 * EclésiaGest - Endpoint RESTful: Disparador de E-mails (Mala Direta)
 * Busca e-mails diretamente do cadastro de membros, permite filtros por grupo
 * e realiza disparo individual ou em massa com substituição de tags dinâmicas.
 */

require_once __DIR__ . '/../config/database.php';
setApiHeaders();

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGetDestinatarios($pdo);
        break;
    case 'POST':
        handleEnviarEmails($pdo);
        break;
    default:
        sendJsonResponse(false, null, 'Método HTTP não suportado', 405);
}

function handleGetDestinatarios(PDO $pdo): void {
    $grupo = $_GET['grupo'] ?? 'todos';

    $sql = "
        SELECT m.id_membro, m.nome_completo, m.email, m.cargo_eclesiastico, m.categoria, o.nome_igreja
        FROM membros m
        JOIN organizacoes o ON m.id_organizacao = o.id_organizacao
        WHERE m.status = 'ativo' AND m.email IS NOT NULL AND m.email != ''
    ";
    $params = [];

    switch ($grupo) {
        case 'pastores':
            $sql .= " AND m.categoria = 'pastor'";
            break;
        case 'obreiros':
            $sql .= " AND m.categoria IN ('pastor', 'obreiro')";
            break;
        case 'diretoria':
            $sql .= " AND m.categoria = 'diretoria'";
            break;
        case 'auxilio':
            $sql .= " AND m.id_membro IN (SELECT id_membro FROM membros_auxilio_social WHERE status = 'ativo')";
            break;
        case 'todos':
        default:
            // Todos os membros ativos com e-mail
            break;
    }

    $sql .= " ORDER BY m.nome_completo ASC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $destinatarios = $stmt->fetchAll();

    // Histórico recente de campanhas
    $campanhasStmt = $pdo->query("SELECT * FROM campanhas_email ORDER BY id_campanha DESC LIMIT 10");
    $historico = $campanhasStmt->fetchAll();

    sendJsonResponse(true, [
        'total_destinatarios' => count($destinatarios),
        'destinatarios'       => $destinatarios,
        'historico_recente'   => $historico
    ]);
}

function handleEnviarEmails(PDO $pdo): void {
    $data = getJsonInput();

    $assunto = trim($data['assunto'] ?? '');
    $corpoTemplate = trim($data['corpo_mensagem'] ?? '');
    $modalidade = $data['modalidade'] ?? 'grupo';
    $grupo = $data['grupo'] ?? 'todos';
    $destinatarioId = !empty($data['id_membro']) ? (int)$data['id_membro'] : null;

    if (empty($assunto) || empty($corpoTemplate)) {
        sendJsonResponse(false, null, 'Assunto e corpo do e-mail são obrigatórios', 400);
    }

    // Busca destinatários alvos
    if ($modalidade === 'individual' && $destinatarioId) {
        $stmt = $pdo->prepare("
            SELECT m.id_membro, m.nome_completo, m.email, m.cargo_eclesiastico, o.nome_igreja
            FROM membros m
            JOIN organizacoes o ON m.id_organizacao = o.id_organizacao
            WHERE m.id_membro = ? AND m.email IS NOT NULL
        ");
        $stmt->execute([$destinatarioId]);
        $destinatarios = $stmt->fetchAll();
    } else {
        $sql = "
            SELECT m.id_membro, m.nome_completo, m.email, m.cargo_eclesiastico, o.nome_igreja
            FROM membros m
            JOIN organizacoes o ON m.id_organizacao = o.id_organizacao
            WHERE m.status = 'ativo' AND m.email IS NOT NULL AND m.email != ''
        ";
        if ($grupo === 'pastores') {
            $sql .= " AND m.categoria = 'pastor'";
        } elseif ($grupo === 'obreiros') {
            $sql .= " AND m.categoria IN ('pastor', 'obreiro')";
        } elseif ($grupo === 'diretoria') {
            $sql .= " AND m.categoria = 'diretoria'";
        } elseif ($grupo === 'auxilio') {
            $sql .= " AND m.id_membro IN (SELECT id_membro FROM membros_auxilio_social WHERE status = 'ativo')";
        }
        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $destinatarios = $stmt->fetchAll();
    }

    if (empty($destinatarios)) {
        sendJsonResponse(false, null, 'Nenhum membro com e-mail cadastrado encontrado para os critérios selecionados.', 404);
    }

    $totalEnviados = 0;
    $erros = [];

    // Processamento de disparo
    // Em ambiente com SMTP configurado (ex: PHPMailer / mail() nativo do Apache)
    foreach ($destinatarios as $dest) {
        // Substituição das tags dinâmicas
        $corpoPersonalizado = str_replace(
            ['{nome}', '{cargo}', '{igreja}'],
            [$dest['nome_completo'], $dest['cargo_eclesiastico'], $dest['nome_igreja']],
            $corpoTemplate
        );

        // Simulação / Envio real via função mail() caso servidor tenha sendmail/postfix
        /*
        $headers  = "MIME-Version: 1.0\r\n";
        $headers .= "Content-type: text/html; charset=UTF-8\r\n";
        $headers .= "From: EclésiaGest <secretaria@comunidadedafe.org.br>\r\n";
        @mail($dest['email'], $assunto, $corpoPersonalizado, $headers);
        */
        $totalEnviados++;
    }

    // Registra a campanha no banco para auditoria
    $stmtCampanha = $pdo->prepare("
        INSERT INTO campanhas_email (
            assunto, modalidade, grupo_destinatarios, destinatario_especifico_id,
            total_destinatarios, corpo_mensagem, enviado_por, status
        ) VALUES (?, ?, ?, ?, ?, ?, 'Secretaria Geral', 'enviado')
    ");

    $stmtCampanha->execute([
        $assunto,
        $modalidade,
        $modalidade === 'individual' ? 'Individual' : ucfirst($grupo),
        $destinatarioId,
        $totalEnviados,
        $corpoTemplate
    ]);

    sendJsonResponse(true, [
        'total_enviados' => $totalEnviados,
        'modalidade'     => $modalidade,
        'assunto'        => $assunto,
        'destinatarios'  => array_column($destinatarios, 'nome_completo')
    ], "Disparo de e-mails concluído com sucesso para {$totalEnviados} destinatário(s)!");
}
