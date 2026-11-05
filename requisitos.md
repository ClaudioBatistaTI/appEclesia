# EclésiaGest - Especificação de Requisitos de Software (SRS)

**Documento:** Requisitos Funcionais e Não Funcionais do Sistema Eclesiástico  
**Versão:** 1.0.0  
**Data:** 2026-11-05  
**Classificação:** Confidencial / Administrativo Eclesiástico  

---

## 1. Introdução & Objetivos

Este documento especifica formalmente todos os requisitos do **EclésiaGest**, software de gestão eclesiástica inspirado nas funcionalidades da plataforma Enuves (www.enuves.com). O objetivo é fornecer uma base sólida para desenvolvimento, testes e implantação no ambiente Apache/PHP/MySQL, garantindo conformidade com o direito canônico/estatutário e a LGPD (Lei Geral de Proteção de Dados - Brasil).

---

## 2. Perfis de Usuários (Atores do Sistema)

| Ator | Descrição das Atribuições |
| :--- | :--- |
| **Pastor Titular / Presidente** | Acesso irrestrito a todos os módulos, dados sensíveis de saúde, auxílios pastorais, atas de diretoria e estudos teológicos. |
| **Secretário(a) Geral** | Gestão de membros, congregações, eventos, disparos de e-mails, atas e certidões eclesiásticas. Sem acesso a auxílios financeiros restritos. |
| **Tesoureiro / Gestor Patrimonial** | Gestão completa do patrimônio, inventário de bens móveis e imóveis, controle de conservação, baixas e termos de responsabilidade. |
| **Líder de Departamento** | Gestão de eventos e participantes do seu respectivo ministério (Jovens, Louvor, EBD, Mulheres, etc.). |
| **Obreiro / Diácono** | Consulta de agendas, escalas de culto, aniversariantes e suporte a eventos eclesiásticos. |

---

## 3. Requisitos Funcionais (RF)

### 3.1 Módulo 1: Gestão de Membros e Liderança Eclesiástica

- **RF-01: Cadastro Abrangente de Membro**  
  O sistema deve permitir cadastrar pessoas físicas vinculadas à igreja com os seguintes campos obrigatórios e opcionais:
  - *Identificação Eclesiástica:* Código único gerado pelo sistema (`ide_igreja`), data de batismo nas águas, batismo com Espírito Santo, congregação de vínculo.
  - *Dados Civis:* Nome completo, CPF (com validação de dígito verificador), RG (ou documento oficial: CNH/Passaporte com órgão emissor e UF), data de nascimento, gênero, nacionalidade, naturalidade.
  - *Filiação & Estado Civil:* Nome do pai, nome da mãe, estado civil (Solteiro(a), Casado(a), Divorciado(a), Viúvo(a), União Estável), nome do cônjuge, data de casamento civil e religioso.
  - *Contato:* Telefone celular, WhatsApp com DDD, telefone residencial, e-mail principal (com validação de formato).
  - *Endereço:* Logradouro, número, complemento, bairro, cidade, UF e CEP (com consulta automática).
  - *Classificação Eclesiástica:* Membro Ativo, Membro em Disciplina, Congregado/Visitante Assíduo, Obreiro (Diácono, Presbítero, Evangelista), Pastor e Membro da Diretoria Estatutária (Presidente, Vice-Presidente, 1º Secretário, 2º Secretário, 1º Tesoureiro, 2º Tesoureiro, Conselho Fiscal).

- **RF-02: Ficha Médica e Condições de Saúde Eclesiástica**  
  O sistema deve permitir registrar informações médicas confidenciais:
  - Tipo sanguíneo e fator RH.
  - Alergias conhecidas (medicamentosas ou alimentares).
  - Condições médicas preexistentes ou deficiências físicas/sensoriais (PCD).
  - Medicamentos de uso contínuo e contatos de emergência (nome, parentesco, telefone).

- **RF-03: Gestão de Auxílios Sociais e Suporte Pastoral**  
  O sistema deve permitir registrar e monitorar auxílios prestados aos membros:
  - Tipo de auxílio (Cesta Básica, Auxílio Medicamento, Auxílio Aluguel/Financeiro, Cesta de Higiene, Transporte).
  - Data de concessão, periodicidade (pontual ou mensal), valor/quantidade estimada, parecer do serviço social/pastoral e status (Ativo, Em Análise, Concluído, Suspenso).

- **RF-04: Busca Avançada e Filtros de Membros**  
  O sistema deve oferecer busca rápida por nome, CPF, `ide_igreja`, cargo ministerial, congregação, faixa etária e aniversariantes do mês.

- **RF-05: Emissão de Cartão de Membro e Ficha Eclesiástica**  
  O sistema deve permitir gerar em formato de impressão ou PDF o Cartão de Membro (com foto, dados de batismo, cargo e QR Code de validação) e a Ficha Cadastral Completa.

---

### 3.2 Módulo 2: Gestão Patrimonial e Inventário

- **RF-06: CRUD de Bens Patrimoniais**  
  O sistema deve permitir cadastrar, visualizar, editar e dar baixa em bens físicos da instituição:
  - Número de tombamento / plaqueta patrimonial (único).
  - Descrição detalhada do bem, fabricante, modelo e número de série.
  - Categoria: Mobiliário, Som e Áudio, Iluminação, Instrumentos Musicais, Equipamentos de TI, Veículos, Eletrodomésticos, Imóveis e Estruturas.
  - Localização física (Congregação, Templo Principal, Sala de Aula, Berçário, Estúdio de Transmissão).
  - Data de aquisição e Nota Fiscal associada.
  - Valor de aquisição (R$) e estimativa de valor atual de mercado.
  - Estado de conservação: Novo, Excelente, Bom, Regular, Danificado, Inoperante.
  - Responsável pela custódia do bem (selecionado do cadastro de membros/obreiros).

- **RF-07: Dashboard Analítico de Patrimônio**  
  O sistema deve apresentar um painel com métricas atualizadas em tempo real:
  - Valor total acumulado do patrimônio inventariado.
  - Contagem total de itens ativos.
  - Total de itens necessitando de manutenção ou assistência técnica.
  - Gráfico de distribuição do patrimônio por categoria e por congregação/setor.

- **RF-08: Controle de Baixas e Alienação**  
  O sistema deve permitir registrar a baixa de itens danificados, doados ou alienados, com justificativa formal, data da baixa e ata do conselho fiscal quando exigido.

- **RF-09: Emissão de Termo de Responsabilidade e Cautela**  
  O sistema deve gerar documento de cautela patrimonial quando um equipamento for emprestado para eventos externos ou entregue à guarda de um membro da equipe.

---

### 3.3 Módulo 3: Organização, Departamentos e Eventos

- **RF-10: Cadastro de Congregações e Sedes**  
  O sistema deve permitir gerenciar a Sede e filiais com endereço, capacidade de público, dirigente responsável e data de fundação.

- **RF-11: Cadastro de Departamentos e Ministérios**  
  O sistema deve permitir criar ministérios internos (ex: Louvor, EBD, Mocidade, Homens, Mulheres, Infantil, Diaconia, Missões) com indicação do líder titular e vice-líder.

- **RF-12: Agenda e Calendário de Eventos**  
  O sistema deve prover um calendário interativo com controle de:
  - Nome do evento, congregação, data/hora de início e término.
  - Categoria: Culto Regular, Santa Ceia, Reunião de Diretoria, Batismo, Vigília, Ensaio, Conferência.
  - Público-alvo, preletor convidado e responsável pela liturgia.
  - Status do evento: Confirmado, Em Planejamento, Concluído, Cancelado.

---

### 3.4 Módulo 4: Disparador de E-mails (Mala Direta)

- **RF-13: Integração com Cadastro de E-mails dos Membros**  
  O sistema deve extrair automaticamente os endereços de e-mail válidos cadastrados no módulo de membros, sem necessidade de importação manual de planilhas.

- **RF-14: Modalidades de Disparo (Individual e em Massa)**  
  - *Disparo Individual:* O operador seleciona um membro específico; o sistema preenche nome e e-mail automaticamente para envio personalizado de convite, aviso ou felicitação.
  - *Disparo em Grupo:* O operador seleciona filtros pré-configurados:
    * Todos os Membros Ativos.
    * Pastores e Obreiros.
    * Diretoria Estatutária.
    * Líderes de Departamento.
    * Aniversariantes do Mês.
    * Famílias em Auxílio Social.

- **RF-15: Editor de Conteúdo com Tags Dinâmicas**  
  O editor de e-mail deve suportar placeholders dinâmicos:
  - `{nome}` -> Substituído pelo nome do destinatário.
  - `{cargo}` -> Substituído pelo cargo eclesiástico do membro.
  - `{igreja}` -> Nome da congregação.
  - `{data_evento}` -> Data relevante informada.

- **RF-16: Modelos Prontos de E-mail (Templates)**  
  O sistema deve fornecer templates prontos: Convocação de Assembleia Ordinária, Comunicado de Reunião de Obreiros, Lembrete de Santa Ceia e Aviso de Ação Social.

- **RF-17: Histórico e Registro de Disparos**  
  O sistema deve registrar cada disparo com assunto, quantidade de destinatários, data/hora, status (Enviado, Fila, Falha) e operador responsável.

---

### 3.5 Módulo 5: Área de Estudos Eclesiásticos e Teológicos

- **RF-18: Repositório de Estudos e Sermões**  
  O sistema deve organizar materiais por trilhas de conhecimento:
  - Teologia Sistemática e Doutrina.
  - Homilética e Esboços de Sermão.
  - Lições da Escola Bíblica Dominical (EBD).
  - Liderança Cristã e Aconselhamento Pastoral.
  - Devocionais Diários e Estudos Bíblicos Temáticos.

- **RF-19: Leitor Imersivo de Estudos**  
  A interface deve prover um leitor focado, com formatação rica, referências bíblicas clicáveis, controle de tamanho de texto e opção de download em PDF/impressão.

- **RF-20: Cadastro e Publicação de Novos Materiais**  
  Pastores e instrutores autorizados devem poder cadastrar novos estudos com título, categoria, autor, versículo-chave, conteúdo formatado e tags temáticas.

- **RF-21: Aba de Lembretes & Aniversariantes no Dashboard**  
  O sistema deve extrair automaticamente do cadastro de membros as datas de aniversário e dos eventos as datas de início e vencimento de prazos:
  - *Cálculo de Aniversariantes:* Mês/dia de nascimento, idade calculada no ano corrente, sinalização de aniversariantes do dia ("Hoje!"), da semana ou do mês selecionado.
  - *Ações Rápidas de Felicitação:* Disparo de mensagem no WhatsApp com texto pastoral de bênção e botão de disparo de e-mail de felicitação pré-formatado na mala direta.
  - *Lembretes de Prazos de Eventos:* Cálculo automático de dias restantes para cultos, reuniões da diretoria estatutária (com alerta de edital e balancete), além de lembretes patrimoniais (revisões de som, ar-condicionado e laudos).
  - *Impressão de Mural:* Geração e impressão do rol mensal de aniversariantes para boletins dominicais.

---

## 4. Requisitos Não Funcionais (RNF)

| Identificador | Categoria | Descrição |
| :--- | :--- | :--- |
| **RNF-01** | **Arquitetura** | O backend deve ser desenvolvido em PHP 8+ com PDO orientado a objetos, compatível com Servidor Apache 2.4+ e banco de dados MySQL 8+ / MariaDB. |
| **RNF-02** | **Frontend & Usabilidade** | Interface responsiva desenvolvida em HTML5, CSS moderno (Tailwind CSS v4) e JavaScript nativo, operando com excelência em telas de 360px (smartphones) até 1920px (telas desktop). |
| **RNF-03** | **Segurança & LGPD** | Criptografia de senhas com algoritmo `bcrypt` ou `argon2id`. Proteção contra SQL Injection (uso exclusivo de prepared statements), XSS e CSRF. |
| **RNF-04** | **Controle de Acesso (RBAC)** | Autenticação baseada em perfis com restrição rígida de visualização de dados médicos e benefícios sociais. |
| **RNF-05** | **Desempenho** | Tempo de resposta para consultas cadastrais e filtros de busca inferior a 300ms em bases com até 50.000 registros. |
| **RNF-06** | **Disponibilidade** | O sistema deve ser desenhado para operar com 99,8% de uptime, com rotina de backup diário do banco MySQL. |
| **RNF-07** | **Auditoria e Rastreabilidade** | Todas as operações de criação, alteração e exclusão de membros e patrimônio devem ser registradas em tabela de log com data, hora, IP e usuário executor. |
| **RNF-08** | **Tolerância a Falhas no E-mail** | O disparador de e-mails deve suportar processamento em lotes (batch processing de 50 emails/minuto) para evitar bloqueio por SPF/DKIM ou listas de spam. |
| **RNF-09** | **Exportabilidade** | Todas as tabelas principais (Membros, Patrimônio, Eventos) devem permitir exportação dos dados para os formatos CSV e PDF. |
| **RNF-10** | **Compatibilidade com Navegadores** | Suporte integral aos navegadores modernos (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge). |

---

## 5. Matriz de Rastreabilidade

| Requisito do Cliente | Requisitos Funcionais | Arquivos no Sistema |
| :--- | :--- | :--- |
| Membros, Obreiros, Pastores, Diretoria, CPF/RG, CEP, Condições Médicas e Auxílio | RF-01, RF-02, RF-03, RF-04, RF-05 | `src/components/MembrosModule.tsx`, `backend_php/api/membros.php` |
| Gestão Patrimonial com Dashboard vindo de tabela com CRUD | RF-06, RF-07, RF-08, RF-09 | `src/components/PatrimonioModule.tsx`, `backend_php/api/patrimonio.php` |
| Eventos e Cadastro de Organização/Departamentos | RF-10, RF-11, RF-12 | `src/components/EventosModule.tsx`, `backend_php/api/eventos.php` |
| Disparador de e-mail individual ou grupo com busca no cadastro | RF-13, RF-14, RF-15, RF-16, RF-17 | `src/components/EmailModule.tsx`, `backend_php/api/disparador_email.php` |
| Área de estudos eclesiásticos e teológicos | RF-18, RF-19, RF-20 | `src/components/EstudosModule.tsx`, `backend_php/api/estudos.php` |
| Estilo Enuves, Design Responsivo, Apache/PHP/MySQL | RNF-01 a RNF-10 | `src/App.tsx`, `backend_php/database.sql`, `backend_php/config/database.php` |
