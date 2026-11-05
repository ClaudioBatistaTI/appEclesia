-- =====================================================================
-- EclésiaGest - Sistema Integrado de Gestão Eclesiástica & Patrimonial
-- Script DDL & DML para MySQL 8.0+ / MariaDB 10.4+
-- Charset: utf8mb4_unicode_ci | Engine: InnoDB
-- =====================================================================

CREATE DATABASE IF NOT EXISTS `eclesiagest_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `eclesiagest_db`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `logs_auditoria`;
DROP TABLE IF EXISTS `campanhas_email`;
DROP TABLE IF EXISTS `estudos_teologicos`;
DROP TABLE IF EXISTS `eventos`;
DROP TABLE IF EXISTS `patrimonio`;
DROP TABLE IF EXISTS `membros_auxilio_social`;
DROP TABLE IF EXISTS `membros_ficha_medica`;
DROP TABLE IF EXISTS `membros`;
DROP TABLE IF EXISTS `departamentos`;
DROP TABLE IF EXISTS `organizacoes`;
DROP TABLE IF EXISTS `usuarios_sistema`;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------
-- 1. TABELA DE ORGANIZAÇÕES (SEDES E CONGREGAÇÕES)
-- ---------------------------------------------------------------------
CREATE TABLE `organizacoes` (
  `id_organizacao` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nome_igreja` VARCHAR(150) NOT NULL,
  `tipo` ENUM('sede', 'congregacao', 'sub-congregacao') NOT NULL DEFAULT 'sede',
  `cnpj` VARCHAR(20) NULL,
  `pastor_responsavel` VARCHAR(150) NOT NULL,
  `telefone` VARCHAR(25) NULL,
  `email` VARCHAR(100) NULL,
  `cep` VARCHAR(10) NULL,
  `logradouro` VARCHAR(150) NOT NULL,
  `numero` VARCHAR(20) NOT NULL,
  `bairro` VARCHAR(80) NOT NULL,
  `cidade` VARCHAR(80) NOT NULL,
  `uf` CHAR(2) NOT NULL,
  `data_fundacao` DATE NULL,
  `capacidade_membros` INT UNSIGNED DEFAULT 200,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2. TABELA DE DEPARTAMENTOS / MINISTÉRIOS
-- ---------------------------------------------------------------------
CREATE TABLE `departamentos` (
  `id_departamento` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_organizacao` INT UNSIGNED NOT NULL,
  `nome_departamento` VARCHAR(100) NOT NULL,
  `sigla` VARCHAR(15) NULL,
  `lider_nome` VARCHAR(150) NOT NULL,
  `vice_lider_nome` VARCHAR(150) NULL,
  `publico_alvo` VARCHAR(100) DEFAULT 'Geral',
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_organizacao`) REFERENCES `organizacoes`(`id_organizacao`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3. TABELA DE MEMBROS E LIDERANÇA ECLESIÁSTICA
-- ---------------------------------------------------------------------
CREATE TABLE `membros` (
  `id_membro` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_organizacao` INT UNSIGNED NOT NULL,
  `ide_igreja` VARCHAR(30) NOT NULL UNIQUE COMMENT 'Identificador Eclesiástico Único',
  `nome_completo` VARCHAR(150) NOT NULL,
  `cpf` VARCHAR(14) NOT NULL UNIQUE,
  `rg` VARCHAR(25) NULL,
  `orgao_emissor` VARCHAR(20) NULL,
  `data_nascimento` DATE NOT NULL,
  `genero` ENUM('M', 'F') NOT NULL,
  `estado_civil` ENUM('Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)', 'União Estável') NOT NULL,
  `nome_conjuge` VARCHAR(150) NULL,
  `telefone` VARCHAR(25) NULL,
  `whatsapp` VARCHAR(25) NULL,
  `email` VARCHAR(120) NULL,
  `cep` VARCHAR(10) NULL,
  `logradouro` VARCHAR(150) NOT NULL,
  `numero` VARCHAR(20) NOT NULL,
  `complemento` VARCHAR(60) NULL,
  `bairro` VARCHAR(80) NOT NULL,
  `cidade` VARCHAR(80) NOT NULL,
  `uf` CHAR(2) NOT NULL,
  `cargo_eclesiastico` VARCHAR(80) NOT NULL DEFAULT 'Membro',
  `categoria` ENUM('pastor', 'obreiro', 'diretoria', 'membro', 'congregado') NOT NULL DEFAULT 'membro',
  `cargo_diretoria` VARCHAR(80) NULL COMMENT 'Ex: Presidente, 1º Tesoureiro, 1º Secretário',
  `data_batismo_aguas` DATE NULL,
  `batismo_espirito_santo` BOOLEAN DEFAULT FALSE,
  `status` ENUM('ativo', 'em_disciplina', 'transferido', 'inativo') NOT NULL DEFAULT 'ativo',
  `foto_url` VARCHAR(255) NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_organizacao`) REFERENCES `organizacoes`(`id_organizacao`) ON DELETE RESTRICT,
  INDEX `idx_membro_cpf` (`cpf`),
  INDEX `idx_membro_email` (`email`),
  INDEX `idx_membro_categoria` (`categoria`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. TABELA DE FICHA MÉDICA E CONDIÇÕES DE SAÚDE (CONFIDENCIAL)
-- ---------------------------------------------------------------------
CREATE TABLE `membros_ficha_medica` (
  `id_ficha` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_membro` INT UNSIGNED NOT NULL UNIQUE,
  `tipo_sanguineo` VARCHAR(5) NULL,
  `alergias` TEXT NULL,
  `doencas_cronicas` TEXT NULL,
  `medicamentos_continuos` TEXT NULL,
  `pcd` BOOLEAN DEFAULT FALSE,
  `descricao_pcd` VARCHAR(200) NULL,
  `contato_emergencia_nome` VARCHAR(120) NOT NULL,
  `contato_emergencia_parentesco` VARCHAR(50) NOT NULL,
  `contato_emergencia_telefone` VARCHAR(25) NOT NULL,
  `atualizado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_membro`) REFERENCES `membros`(`id_membro`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. TABELA DE AUXÍLIO SOCIAL E SUPORTE ECLESIÁSTICO
-- ---------------------------------------------------------------------
CREATE TABLE `membros_auxilio_social` (
  `id_auxilio` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_membro` INT UNSIGNED NOT NULL,
  `tipo_auxilio` ENUM('cesta_basica', 'auxilio_medicamento', 'auxilio_financeiro', 'cesta_higiene', 'transporte', 'outro') NOT NULL,
  `descricao` VARCHAR(255) NOT NULL,
  `valor_estimado` DECIMAL(10,2) DEFAULT 0.00,
  `data_concessao` DATE NOT NULL,
  `periodicidade` ENUM('pontual', 'mensal', 'trimestral') DEFAULT 'mensal',
  `status` ENUM('ativo', 'em_analise', 'concluido', 'suspenso') DEFAULT 'ativo',
  `parecer_pastoral` TEXT NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_membro`) REFERENCES `membros`(`id_membro`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. TABELA DE GESTÃO PATRIMONIAL (BENS E ATIVOS)
-- ---------------------------------------------------------------------
CREATE TABLE `patrimonio` (
  `id_patrimonio` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_organizacao` INT UNSIGNED NOT NULL,
  `codigo_tombamento` VARCHAR(40) NOT NULL UNIQUE COMMENT 'Código impresso na plaqueta',
  `descricao` VARCHAR(200) NOT NULL,
  `categoria` ENUM('Mobiliário', 'Som e Áudio', 'Iluminação', 'Instrumentos Musicais', 'Equipamentos TI', 'Veículos', 'Eletrodomésticos', 'Imóveis') NOT NULL,
  `fabricante` VARCHAR(100) NULL,
  `modelo` VARCHAR(100) NULL,
  `numero_serie` VARCHAR(100) NULL,
  `localizacao_sala` VARCHAR(100) NOT NULL,
  `data_aquisicao` DATE NOT NULL,
  `valor_aquisicao` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `vida_util_anos` INT UNSIGNED DEFAULT 5,
  `taxa_depreciacao_anual` DECIMAL(5,2) DEFAULT 20.00,
  `estado_conservacao` ENUM('Novo', 'Excelente', 'Bom', 'Regular', 'Danificado', 'Inoperante') NOT NULL DEFAULT 'Bom',
  `status` ENUM('ativo', 'em_manutencao', 'baixado_alienado', 'cedido_cautela') NOT NULL DEFAULT 'ativo',
  `id_responsavel_custodia` INT UNSIGNED NULL,
  `observacoes` TEXT NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_organizacao`) REFERENCES `organizacoes`(`id_organizacao`) ON DELETE RESTRICT,
  FOREIGN KEY (`id_responsavel_custodia`) REFERENCES `membros`(`id_membro`) ON DELETE SET NULL,
  INDEX `idx_patrimonio_tombamento` (`codigo_tombamento`),
  INDEX `idx_patrimonio_categoria` (`categoria`),
  INDEX `idx_patrimonio_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. TABELA DE EVENTOS E CALENDÁRIO DA IGREJA
-- ---------------------------------------------------------------------
CREATE TABLE `eventos` (
  `id_evento` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `id_organizacao` INT UNSIGNED NOT NULL,
  `id_departamento` INT UNSIGNED NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `tipo_evento` ENUM('Culto Regular', 'Santa Ceia', 'Reunião de Obreiros', 'Assembleia Geral', 'Vigília', 'Batismo', 'Ensaio', 'Conferência') NOT NULL,
  `data_hora_inicio` DATETIME NOT NULL,
  `data_hora_fim` DATETIME NULL,
  `local_evento` VARCHAR(120) NOT NULL DEFAULT 'Templo Principal',
  `preletor` VARCHAR(120) NULL,
  `publico_alvo` VARCHAR(80) DEFAULT 'Todos os Membros',
  `descricao` TEXT NULL,
  `status` ENUM('confirmado', 'planejamento', 'concluido', 'cancelado') DEFAULT 'confirmado',
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_organizacao`) REFERENCES `organizacoes`(`id_organizacao`) ON DELETE CASCADE,
  FOREIGN KEY (`id_departamento`) REFERENCES `departamentos`(`id_departamento`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 8. TABELA DE HISTÓRICO DE CAMPANHAS DE E-MAIL
-- ---------------------------------------------------------------------
CREATE TABLE `campanhas_email` (
  `id_campanha` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `assunto` VARCHAR(200) NOT NULL,
  `modalidade` ENUM('individual', 'grupo') NOT NULL,
  `grupo_destinatarios` VARCHAR(100) NOT NULL,
  `destinatario_especifico_id` INT UNSIGNED NULL,
  `total_destinatarios` INT UNSIGNED NOT NULL DEFAULT 1,
  `corpo_mensagem` LONGTEXT NOT NULL,
  `enviado_por` VARCHAR(100) NOT NULL DEFAULT 'Secretaria Geral',
  `data_envio` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `status` ENUM('enviado', 'fila', 'falha') DEFAULT 'enviado',
  `erros_detalhe` TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 9. TABELA DE ESTUDOS ECLESIÁSTICOS E TEOLÓGICOS
-- ---------------------------------------------------------------------
CREATE TABLE `estudos_teologicos` (
  `id_estudo` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `titulo` VARCHAR(200) NOT NULL,
  `categoria` ENUM('Teologia Sistemática', 'Homilética e Sermões', 'Lições EBD', 'Liderança Cristã', 'História da Igreja', 'Devocional Diário') NOT NULL,
  `autor` VARCHAR(120) NOT NULL,
  `versiculo_chave` VARCHAR(120) NOT NULL,
  `resumo` TEXT NOT NULL,
  `conteudo` LONGTEXT NOT NULL,
  `tempo_leitura_minutos` INT UNSIGNED DEFAULT 5,
  `tags` VARCHAR(200) NULL,
  `data_publicacao` DATE NOT NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 10. TABELA DE AUDITORIA (LGPD & GOVERNANÇA)
-- ---------------------------------------------------------------------
CREATE TABLE `logs_auditoria` (
  `id_log` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `usuario` VARCHAR(100) NOT NULL,
  `tabela_afetada` VARCHAR(50) NOT NULL,
  `id_registro` INT UNSIGNED NULL,
  `acao` ENUM('INSERT', 'UPDATE', 'DELETE', 'VIEW_SENSIVEL') NOT NULL,
  `detalhes` JSON NULL,
  `ip_origem` VARCHAR(45) NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- DADOS INICIAIS DE TESTE / SEED (POVOAMENTO BÁSICO)
-- =====================================================================

INSERT INTO `organizacoes` (`id_organizacao`, `nome_igreja`, `tipo`, `cnpj`, `pastor_responsavel`, `telefone`, `email`, `cep`, `logradouro`, `numero`, `bairro`, `cidade`, `uf`) VALUES
(1, 'Igreja Evangélica Comunidade da Fé (Sede)', 'sede', '12.345.678/0001-90', 'Pr. Carlos Eduardo Antunes', '(27) 3344-5566', 'contato@comunidadedafe.org.br', '29050-000', 'Avenida Central', '1200', 'Centro', 'Vitória', 'ES'),
(2, 'Comunidade da Fé - Congregação Esperança', 'congregacao', '12.345.678/0002-71', 'Pr. Marcelo Guimarães', '(27) 3388-9900', 'esperanca@comunidadedafe.org.br', '29100-100', 'Rua das Palmeiras', '45', 'Praia da Costa', 'Vila Velha', 'ES');

INSERT INTO `departamentos` (`id_departamento`, `id_organizacao`, `nome_departamento`, `sigla`, `lider_nome`, `vice_lider_nome`, `publico_alvo`) VALUES
(1, 1, 'Ministério de Louvor & Adoração', 'MLA', 'Diác. Samuel Ribeiro', 'Levita Ana Paula', 'Músicos e Cantores'),
(2, 1, 'Escola Bíblica Dominical', 'EBD', 'Presb. Daniel Siqueira', 'Profª Miriam Batista', 'Todas as faixas etárias'),
(3, 1, 'Juventude Conectada', 'JUV', 'Líder Gabriel Santos', 'Líder Beatriz Lima', 'Jovens e Adolescentes'),
(4, 1, 'Ação Social Eclesiástica', 'ASE', 'Diácª Marta Ferreira', 'Irmão Jonas Alves', 'Famílias em vulnerabilidade');

INSERT INTO `membros` (`id_membro`, `id_organizacao`, `ide_igreja`, `nome_completo`, `cpf`, `rg`, `orgao_emissor`, `data_nascimento`, `genero`, `estado_civil`, `nome_conjuge`, `telefone`, `whatsapp`, `email`, `cep`, `logradouro`, `numero`, `bairro`, `cidade`, `uf`, `cargo_eclesiastico`, `categoria`, `cargo_diretoria`, `data_batismo_aguas`, `batismo_espirito_santo`, `status`) VALUES
(1, 1, 'IDE-2026-0001', 'Carlos Eduardo Antunes', '111.222.333-44', 'MG-12.345.678', 'PCMG', '1975-06-15', 'M', 'Casado(a)', 'Helena Vasconcelos Antunes', '(27) 99881-1122', '(27) 99881-1122', 'pr.carlos@comunidadedafe.org.br', '29050-000', 'Av. Central', '1200', 'Centro', 'Vitória', 'ES', 'Pastor Presidente', 'pastor', 'Presidente', '1992-04-12', TRUE, 'ativo'),
(2, 1, 'IDE-2026-0002', 'Daniel Siqueira', '222.333.444-55', 'ES-9.876.543', 'SPTCES', '1982-11-20', 'M', 'Casado(a)', 'Raquel Ramos Siqueira', '(27) 99772-2233', '(27) 99772-2233', 'daniel.siqueira@comunidadedafe.org.br', '29060-120', 'Rua José Farias', '340', 'Santa Luíza', 'Vitória', 'ES', 'Presbítero & Vice-Presidente', 'diretoria', 'Vice-Presidente', '2001-08-19', TRUE, 'ativo'),
(3, 1, 'IDE-2026-0003', 'Marta Ferreira Mendes', '333.444.555-66', 'ES-8.123.456', 'SPTCES', '1979-03-08', 'F', 'Casado(a)', 'Roberto Mendes', '(27) 99663-3344', '(27) 99663-3344', 'marta.ferreira@comunidadedafe.org.br', '29045-200', 'Rua Coronel Sodré', '88', 'Bento Ferreira', 'Vitória', 'ES', 'Diaconisa & 1ª Secretária', 'diretoria', '1º Secretário', '1998-12-05', TRUE, 'ativo'),
(4, 1, 'IDE-2026-0004', 'Marcos Aurélio de Souza', '444.555.666-77', 'RJ-11.223.344', 'IFP', '1980-09-14', 'M', 'Casado(a)', 'Fernanda Souza', '(27) 99554-4455', '(27) 99554-4455', 'marcos.tesouraria@comunidadedafe.org.br', '29055-100', 'Rua Aleixo Neto', '512', 'Praia do Canto', 'Vitória', 'ES', 'Presbítero & 1º Tesoureiro', 'diretoria', '1º Tesoureiro', '2003-05-18', TRUE, 'ativo'),
(5, 1, 'IDE-2026-0005', 'Samuel Ribeiro', '555.666.777-88', 'ES-7.443.221', 'SPTCES', '1990-07-25', 'M', 'Solteiro(a)', NULL, '(27) 99445-5566', '(27) 99445-5566', 'samuel.louvor@comunidadedafe.org.br', '29070-050', 'Rua Chapot Presvot', '102', 'Praia do Canto', 'Vitória', 'ES', 'Diácono & Líder de Louvor', 'obreiro', NULL, '2008-09-14', TRUE, 'ativo'),
(6, 1, 'IDE-2026-0006', 'Jonas Alves de Oliveira', '666.777.888-99', 'ES-6.554.332', 'SPTCES', '1965-02-17', 'M', 'Viúvo(a)', NULL, '(27) 99336-6677', '(27) 99336-6677', 'jonas.alves@gmail.com', '29040-020', 'Rua São Sebastião', '15', 'Resistência', 'Vitória', 'ES', 'Membro', 'membro', NULL, '1985-03-10', TRUE, 'ativo');

INSERT INTO `membros_ficha_medica` (`id_ficha`, `id_membro`, `tipo_sanguineo`, `alergias`, `doencas_cronicas`, `medicamentos_continuos`, `pcd`, `descricao_pcd`, `contato_emergencia_nome`, `contato_emergencia_parentesco`, `contato_emergencia_telefone`) VALUES
(1, 1, 'O+', 'Nenhuma conhecida', 'Hipertensão leve controlada', 'Losartana 50mg', FALSE, NULL, 'Helena Antunes', 'Esposa', '(27) 99881-9988'),
(2, 6, 'A+', 'Penicilina e Dipirona', 'Diabetes Tipo 2 e Hipertensão', 'Metformina 850mg, Enalapril 10mg', TRUE, 'Mobilidade reduzida (uso de bengala)', 'Carla Alves (filha)', 'Filha', '(27) 99222-1100');

INSERT INTO `membros_auxilio_social` (`id_auxilio`, `id_membro`, `tipo_auxilio`, `descricao`, `valor_estimado`, `data_concessao`, `periodicidade`, `status`, `parecer_pastoral`) VALUES
(1, 6, 'cesta_basica', 'Cesta Básica Completa de Alimentos e Higiene', 280.00, '2026-01-10', 'mensal', 'ativo', 'Irmão idoso viúvo, com aposentadoria mínima comprometida com farmácia. Assistência aprovada por tempo indeterminado.');

INSERT INTO `patrimonio` (`id_patrimonio`, `id_organizacao`, `codigo_tombamento`, `descricao`, `categoria`, `fabricante`, `modelo`, `numero_serie`, `localizacao_sala`, `data_aquisicao`, `valor_aquisicao`, `vida_util_anos`, `taxa_depreciacao_anual`, `estado_conservacao`, `status`, `id_responsavel_custodia`) VALUES
(1, 1, 'PAT-2024-001', 'Mesa de Som Digital 32 Canais', 'Som e Áudio', 'Behringer', 'X32 Compact', 'SN-X32-984412', 'Estúdio / Mesa de Som', '2024-02-15', 14500.00, 5, 20.00, 'Excelente', 'ativo', 5),
(2, 1, 'PAT-2024-002', 'Teclado Sintetizador 88 Teclas Pesadas', 'Instrumentos Musicais', 'Roland', 'RD-2000', 'SN-RL-332901', 'Altar Principal', '2024-03-20', 16200.00, 7, 14.28, 'Excelente', 'ativo', 5),
(3, 1, 'PAT-2023-015', 'Projetor Laser 5000 Lumens Full HD', 'Iluminação', 'Epson', 'PowerLite L520U', 'EP-520-7712', 'Teto Templo Central', '2023-08-10', 9800.00, 5, 20.00, 'Bom', 'ativo', 2),
(4, 1, 'PAT-2022-044', 'Conjunto de 120 Cadeiras Estofadas para Templo', 'Mobiliário', 'Movelpar', 'Confort Auditório', 'LOT-2022-CAD', 'Nave Central', '2022-05-12', 24000.00, 10, 10.00, 'Bom', 'ativo', 4),
(5, 1, 'PAT-2025-008', 'Câmera Mirrorless 4K para Transmissão', 'Equipamentos TI', 'Sony', 'Alpha A7 IV', 'SN-SNY-88190', 'Cabine de Mídia', '2025-01-22', 17900.00, 4, 25.00, 'Novo', 'ativo', 5),
(6, 1, 'PAT-2021-030', 'Ar Condicionado Split Inverter 60.000 BTUs', 'Eletrodomésticos', 'Carrier', 'Floor Ceiling 60k', 'CR-60K-001', 'Templo Principal Lado Esquerdo', '2021-11-05', 11500.00, 6, 16.66, 'Regular', 'em_manutencao', 4);

INSERT INTO `eventos` (`id_evento`, `id_organizacao`, `id_departamento`, `titulo`, `tipo_evento`, `data_hora_inicio`, `data_hora_fim`, `local_evento`, `preletor`, `publico_alvo`, `descricao`, `status`) VALUES
(1, 1, NULL, 'Culto de Celebração & Santa Ceia', 'Santa Ceia', '2026-11-08 19:00:00', '2026-11-08 21:00:00', 'Templo Central', 'Pr. Carlos Eduardo Antunes', 'Todos os Membros', 'Culto solene com comunhão dos membros da igreja e batismo nas águas.', 'confirmado'),
(2, 1, 2, 'Escola Bíblica Dominical', 'Culto Regular', '2026-11-08 09:00:00', '2026-11-08 11:30:00', 'Salas de Aula e Templo', 'Presb. Daniel Siqueira', 'Todas as faixas etárias', 'Estudo expositivo da Carta aos Romanos - Lição 10.', 'confirmado'),
(3, 1, NULL, 'Assembleia Geral Ordinária da Diretoria', 'Assembleia Geral', '2026-11-15 15:00:00', '2026-11-15 17:30:00', 'Auditório Anexo', 'Pr. Carlos & Presb. Marcos Aurélio', 'Diretoria Estatutária e Membros em Comunhão', 'Apresentação do balancete patrimonial trimestral e deliberações estatutárias.', 'confirmado'),
(4, 1, 3, 'Conferência de Jovens: Conectados na Palavra', 'Conferência', '2026-11-21 18:30:00', '2026-11-21 22:00:00', 'Templo Central', 'Preletor Convidado Pr. Thiago Braz', 'Jovens e Adolescentes', 'Noite de louvor, pregação e comunhão dos jovens.', 'confirmado');

INSERT INTO `estudos_teologicos` (`id_estudo`, `titulo`, `categoria`, `autor`, `versiculo_chave`, `resumo`, `conteudo`, `tempo_leitura_minutos`, `tags`, `data_publicacao`) VALUES
(1, 'A Mordomia Cristã e o Cuidado com o Patrimônio de Deus', 'Liderança Cristã', 'Pr. Carlos Eduardo Antunes', '1 Coríntios 4:2 - Além disso, requer-se dos despenseiros que cada um se ache fiel.', 'Um exame aprofundado sobre a responsabilidade bíblica da liderança e dos membros na conservação dos bens e recursos sagrados da igreja.', '## 1. O Conceito Bíblico de Oikonomia\n\nNo Novo Testamento, a palavra grega traduzida como despenseiro ou mordomo é *oikonomos* (administrador da casa). A igreja não é meramente um prédio físico, mas o patrimônio material confiado pelo Senhor aos santos deve ser zelado com retidão contábil e amor eclesiástico.\n\n### 2. A Prestação de Contas na Prática\n\nTodo instrumento, cadeira e equipamento adquirido com o suor e as ofertas dos irmãos deve ter finalidade glorificadora. A gestão patrimonial transparente não é burocracia humana, é espiritualidade aplicada.', 6, 'mordomia,patrimonio,lideranca,biblia', '2026-10-15'),
(2, 'A Doutrina da Justificação pela Fé em Romanos', 'Teologia Sistemática', 'Presb. Daniel Siqueira', 'Romanos 5:1 - Tendo sido, pois, justificados pela fé, temos paz com Deus por nosso Senhor Jesus Cristo.', 'Estudo teológico sobre os fundamentos soteriológicos da Reforma e a segurança da salvação.', '## 1. O Drama da Condenação Humana\n\nEm Romanos 1 a 3, Paulo demonstra a universalidade do pecado: tanto judeus sob a Lei quanto gentios sem a Lei estão destituídos da glória de Deus.\n\n### 2. A Graça Justificadora\n\nA justificação não é uma transformação moral interna gradual, mas uma declaração jurídica divina onde a justiça perfeita de Cristo é imputada ao crente.', 8, 'teologia,romanos,salvacao,ebd', '2026-10-28'),
(3, 'Esboço Homilético: Permanecendo Firmes em Meio à Tempestade', 'Homilética e Sermões', 'Pr. Carlos Eduardo Antunes', 'Marcos 4:39 - E ele, despertando, repreendeu o vento e disse ao mar: Cala-te, aquieta-te.', 'Esboço expositivo estruturado em 3 pontos para culto dominical ou vigília ministerial.', '## Título: Quem é Este a Quem os Ventos Obedecem?\n\n### Introdução:\nO mar da Galileia e as tempestades repentinas da vida. Os discípulos eram pescadores experientes, mas sentiram pânico.\n\n### I. A Aparente Ausência no Sono de Jesus (v. 38)\n- Jesus dormia na popa sobre uma almofada.\n- O silêncio de Deus não significa abandono de Deus.\n\n### II. O Poder da Palavra Ordenadora (v. 39)\n- Jesus não discute com o vento; Ele dá a ordem soberana.\n- A autoridade que acalmou as águas é a mesma que sustenta a Sua Igreja hoje.\n\n### Conclusão e Apelo:\nEm que área da sua vida a tempestade parece incontrolável? Convide Cristo para o leme.', 5, 'sermão,homiletica,culto,fe', '2026-11-01');
