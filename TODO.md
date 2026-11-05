# EclésiaGest - TODO & Plano de Entregas do Projeto

**Documento:** Backlog, Roadmap de Sprints e Acompanhamento de Desenvolvimento  
**Status do Projeto:** Fase 1 Concluída (Arquitetura, Modelagem, Backend PHP/MySQL e Frontend SPA Interativo)  

---

## 1. Visão Geral das Sprints

```
[Sprint 1: Especificação & Modelagem]  ==> CONCLUÍDO (100%)
[Sprint 2: Estrutura de Dados & PHP]   ==> CONCLUÍDO (100%)
[Sprint 3: Módulo de Membros & Saúde]  ==> CONCLUÍDO (100%)
[Sprint 4: Módulo de Patrimônio CRUD]  ==> CONCLUÍDO (100%)
[Sprint 5: Organização, Eventos & Mail] ==> CONCLUÍDO (100%)
[Sprint 6: Área Teológica & Polish]    ==> CONCLUÍDO (100%)
```

---

## 2. Detalhamento das Tarefas (Backlog & Status)

### Sprint 1: Especificação, Requisitos e Arquitetura
- [x] Elaborar `README.md` com visão executiva do sistema, arquitetura Apache/PHP/MySQL e guia de deploy.
- [x] Elaborar `requisitos.md` detalhando Requisitos Funcionais (RF-01 a RF-20) e Não Funcionais (RNF-01 a RNF-10).
- [x] Elaborar `Diagramas.md` com Diagramas de Caso de Uso, Atividades, Estados, Sequência e DER em notação UML 2.5 / Mermaid.
- [x] Criar `TODO.md` com acompanhamento de tarefas e roadmap.

### Sprint 2: Infraestrutura de Dados & Backend PHP Puro
- [x] Criar script DDL `backend_php/database.sql` com tabelas InnoDB, foreign keys e índices:
  - `organizacoes` (sedes e congregações)
  - `membros` (pastores, obreiros, diretoria, membros)
  - `membros_ficha_medica` (alergias, comorbidades, emergência)
  - `membros_auxilio_social` (cestas básicas, auxílio financeiro)
  - `patrimonio` (bens móveis, imóveis, valores, depreciação)
  - `eventos` (cultos, assembleias, ensaios)
  - `campanhas_email` (histórico de disparos de mala direta)
  - `estudos_teologicos` (esboços, lições EBD, devocionais)
  - `logs_auditoria` (conformidade LGPD)
- [x] Criar `backend_php/config/database.php` com conexão PDO singleton, prepared statements e charset utf8mb4.
- [x] Criar endpoints de API RESTful em PHP:
  - `backend_php/api/membros.php` (CRUD completo com filtros)
  - `backend_php/api/patrimonio.php` (CRUD e KPIs contábeis de patrimônio)
  - `backend_php/api/eventos.php` (CRUD de eventos e congregações)
  - `backend_php/api/disparador_email.php` (Processamento de envio em lote e consulta de e-mails)
  - `backend_php/api/estudos.php` (Consulta e cadastro de estudos bíblicos)

### Sprint 3: Módulo de Membros, Obreiros & Diretoria Estatutária
- [x] Tela de visualização em tabela responsiva e em modo de Cartões de Credencial.
- [x] Filtros por cargo (Pastores, Obreiros, Diretoria Estatutária, Membros, Congregados).
- [x] Formulário de cadastro com abas:
  - Aba 1: Dados Pessoais & Documentos Civis (Nome, CPF, RG, Nascimento, Estado Civil).
  - Aba 2: Identificação Eclesiástica (IDE Igreja, Congregação, Batismo, Cargo Ministerial).
  - Aba 3: Contato & Endereço (CEP com autocompletar, Logradouro, Fone, WhatsApp, E-mail).
  - Aba 4: Ficha Médica (Tipo sanguíneo, Alergias, Comorbidades, Remédios, Contato de Emergência).
  - Aba 5: Auxílio Social (Tipo de suporte, valor/quantidade, parecer pastoral).
- [x] Ações de Editar, Excluir, Exportar CSV e Imprimir Cartão de Membro com QR Code.

### Sprint 4: Gestão Patrimonial com Dashboard & CRUD
- [x] Painel de Métricas (KPIs):
  - Valor Total de Bens Ativos (R$).
  - Total de Itens Inventariados.
  - Itens em Manutenção / Reparo.
  - Depreciação Acumulada Estimada.
- [x] Tabela de Bens com busca por plaqueta de tombamento, descrição, sala e categoria.
- [x] CRUD completo com modal de cadastro/edição (Valor de compra, vida útil, estado de conservação, responsável).
- [x] Filtro rápido por status (Em Uso, Manutenção, Baixado) e por congregação/sala.
- [x] Emissão de Termo de Responsabilidade / Cautela.

### Sprint 5: Eventos, Departamentos & Disparador de E-mails
- [x] Cadastro de Congregações e Departamentos Ministeriais.
- [x] Calendário e agenda de cultos e eventos com status.
- [x] Disparador de E-mails Inteligente:
  - Modalidade Individual com busca no cadastro de membros.
  - Modalidade em Grupo por segmentação eclesiástica.
  - Suporte a tags dinâmicas: `{nome}`, `{cargo}`, `{igreja}`.
  - Templates prontos de comunicados e convocações oficiais.
  - Pré-visualização do e-mail em tempo real antes do envio.
  - Registro de histórico e simulação de envio em tempo real.

### Sprint 6: Área Teológica, Documentação Interativa & Refinamento
- [x] Biblioteca de Estudos Teológicos categorizada (Teologia Sistemática, Homilética, Lições EBD, Devocionais).
- [x] Leitor imersivo de estudos com controle de tipografia e visualização de versículos bíblicos.
- [x] Formulário para cadastro de novos sermões e estudos pelo corpo pastoral.
- [x] Visualizador Interativo de Documentação & Diagramas dentro do próprio app.
- [x] Aba de 'Lembretes e Aniversariantes' no Dashboard com extração automática da base de membros, cálculo de prazos de eventos, felicitação por WhatsApp e disparo de e-mail integrado.
- [x] Testes de compilação, validação de acessibilidade e revisão de design responsivo.

---

## 3. Próximos Passos (Fase 2 / Futuras Expansões)

- [ ] Aplicativo Mobile PWA com modo offline para secretários em cultos de campo.
- [ ] Módulo Financeiro Avançado (Dízimos, Ofertas, Balancete Mensal e Conciliação Bancária).
- [ ] Integração com WhatsApp Business API para envio de avisos diretamente no smartphone do membro.
- [ ] Leitor de código de barras físico/câmera para auditoria anual de plaquetas de patrimônio.
