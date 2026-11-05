# EclésiaGest - Diagramas UML e Modelagem de Software

**Documento:** Modelagem Conceitual, Arquitetural e Diagramas UML do Sistema Eclesiástico  
**Padrão:** UML 2.5 (Unified Modeling Language)  
**Notação:** Especificações textuais e diagramas renderizáveis em Mermaid  

---

## 1. Visão Geral da Modelagem

Este documento reúne os diagramas essenciais para a compreensão estrutural, comportamental e de interação do sistema **EclésiaGest**:
1. **Diagrama de Casos de Uso (Use Case Diagram)**: Visão de atores e casos de uso de todos os módulos.
2. **Diagramas de Atividades (Activity Diagrams)**: Fluxo do cadastro de membro com triagem de saúde/auxílio e fluxo de disparo de e-mails em massa.
3. **Diagramas de Máquina de Estados (State Machine Diagrams)**: Ciclo de vida do Membro e Ciclo de vida do Bem Patrimonial.
4. **Diagramas de Sequência (Sequence Diagrams)**: Disparo de mala direta e Aquisição/Tombamento de Patrimônio.
5. **Diagrama Entidade-Relacionamento (DER / Modelo Conceitual-Lógico)**: Tabelas relacionais MySQL e chaves estrangeiras.

---

## 2. Diagrama de Casos de Uso (UML)

```mermaid
flowchart LR
    subgraph Atores
        P["👤 Pastor Titular / Presidente"]
        S["👤 Secretário(a) Geral"]
        T["👤 Tesoureiro / Gestor de Patrimônio"]
        L["👤 Líder de Departamento"]
        M["👤 Membro da Igreja"]
    end

    subgraph Modulo_Membros ["Módulo 1: Gestão de Membros & Liderança"]
        UC01["UC01: Cadastrar/Atualizar Membro (Civil & Eclesiástico)"]
        UC02["UC02: Registrar Ficha Médica e Emergência"]
        UC03["UC03: Conceder e Monitorar Auxílio Social"]
        UC04["UC04: Emitir Cartão de Membro e Credencial"]
        UC05["UC05: Gerenciar Mandatos da Diretoria Estatutária"]
    end

    subgraph Modulo_Patrimonio ["Módulo 2: Gestão Patrimonial"]
        UC06["UC06: Cadastrar Bem & Gerar Tombamento"]
        UC07["UC07: Visualizar Dashboard Patrimonial & Depreciação"]
        UC08["UC08: Registrar Manutenção Preventiva/Corretiva"]
        UC09["UC09: Emitir Termo de Cautela e Baixa de Ativo"]
    end

    subgraph Modulo_Organizacao ["Módulo 3: Organização & Eventos"]
        UC10["UC10: Cadastrar Congregações e Departamentos"]
        UC11["UC11: Criar Agenda de Cultos e Eventos"]
        UC12["UC12: Escalar Voluntários e Obreiros"]
    end

    subgraph Modulo_Email ["Módulo 4: Disparador de E-mails"]
        UC13["UC13: Filtrar Destinatários no Cadastro de Membros"]
        UC14["UC14: Criar Mala Direta com Variáveis Dinâmicas"]
        UC15["UC15: Executar Disparo Individual ou em Lote"]
        UC16["UC16: Acompanhar Logs e Relatórios de Entrega"]
    end

    subgraph Modulo_Teologia ["Módulo 5: Estudos Eclesiásticos"]
        UC17["UC17: Publicar Lições e Esboços de Sermão"]
        UC18["UC18: Acessar Material Teológico e Devocionais"]
    end

    %% Relações dos Atores com Casos de Uso
    P --> UC01
    P --> UC02
    P --> UC03
    P --> UC04
    P --> UC05
    P --> UC06
    P --> UC07
    P --> UC10
    P --> UC11
    P --> UC13
    P --> UC14
    P --> UC15
    P --> UC17
    P --> UC18

    S --> UC01
    S --> UC04
    S --> UC10
    S --> UC11
    S --> UC12
    S --> UC13
    S --> UC14
    S --> UC15
    S --> UC16

    T --> UC06
    T --> UC07
    T --> UC08
    T --> UC09

    L --> UC11
    L --> UC12
    L --> UC14
    L --> UC18

    M --> UC18
```

---

## 3. Diagramas de Atividades (Workflows)

### 3.1 Atividade: Cadastro de Membro com Triagem Médica e Auxílio Social

```mermaid
stateDiagram-v2
    [*] --> IniciarCadastro: Secretário inicia formulário
    IniciarCadastro --> PreencherDadosCivis: Informa Nome, CPF, RG, Nascimento, Estado Civil
    PreencherDadosCivis --> ValidarCPF: Sistema valida formato e unicidade do CPF
    
    state ValidadorCPF <<choice>>
    ValidarCPF --> ValidadorCPF
    ValidadorCPF --> PreencherDadosCivis: CPF Inválido ou Duplicado
    ValidadorCPF --> PreencherEclesiastico: CPF Aprovado
    
    PreencherEclesiastico --> GerarIDE: Gera identificador 'ide_igreja' (Ex: MEM-2026-0042)
    GerarIDE --> PreencherEnderecoContato: Preenche CEP, Endereço, Fone, WhatsApp, E-mail
    PreencherEnderecoContato --> AvaliarCondicoesSaude: Deseja cadastrar ficha médica?
    
    state TemFichaMedica <<choice>>
    AvaliarCondicoesSaude --> TemFichaMedica
    TemFichaMedica --> RegistrarSaude: Sim (Tipo sanguíneo, Alergias, Comorbidades, Remédios)
    TemFichaMedica --> AvaliarAuxilioSocial: Não
    RegistrarSaude --> AvaliarAuxilioSocial
    
    state TemAuxilio <<choice>>
    AvaliarAuxilioSocial --> TemAuxilio
    TemAuxilio --> RegistrarAuxilio: Sim (Cesta básica, auxílio financeiro, laudo social)
    TemAuxilio --> SalvarRegistro: Não
    RegistrarAuxilio --> SalvarRegistro
    
    SalvarRegistro --> GravarBanco: Transação MySQL (tabela membros + saude + auxilio)
    GravarBanco --> EmitirCredencial: Oferece opção de emitir Cartão de Membro
    EmitirCredencial --> [*]: Finalizado com Sucesso
```

### 3.2 Atividade: Disparo de Mala Direta Eclesiástica

```mermaid
stateDiagram-v2
    [*] --> AbrirDisparador: Usuário acessa módulo de E-mails
    AbrirDisparador --> SelecionarModalidade: Individual ou Em Grupo?
    
    state EscolhaModalidade <<choice>>
    SelecionarModalidade --> EscolhaModalidade
    
    EscolhaModalidade --> BuscarMembroEspecifico: Individual
    BuscarMembroEspecifico --> AutocompletarDados: Sistema busca Nome, E-mail e Cargo
    
    EscolhaModalidade --> SelecionarGrupo: Em Grupo
    SelecionarGrupo --> AplicarFiltroMembros: Filtra (Pastores, Diretoria, Obreiros, Todos)
    AplicarFiltroMembros --> ConsultarEmailsValidos: SQL seleciona e-mails ativos e não nulos
    
    AutocompletarDados --> EscreverMensagem: Redige assunto e corpo
    ConsultarEmailsValidos --> EscreverMensagem: Redige assunto e corpo
    
    EscreverMensagem --> InserirTagsDinamicas: Insere {nome}, {cargo}, {igreja}
    InserirTagsDinamicas --> PreVisualizarEmail: Renderiza preview em tempo real
    PreVisualizarEmail --> ConfirmarDisparo: Usuário clica em Disparar E-mails
    
    ConfirmarDisparo --> ProcessarFilaSMTP: Dispara chamadas via PHP mailer em lotes
    ProcessarFilaSMTP --> RegistrarLogAuditoria: Grava histórico de envio no MySQL
    RegistrarLogAuditoria --> ExibirRelatorioEntrega: Mostra total enviados e erros
    ExibirRelatorioEntrega --> [*]
```

---

## 4. Diagramas de Máquinas de Estados

### 4.1 Ciclo de Vida do Membro

```mermaid
stateDiagram-v2
    [*] --> Visitante_Congregado: Primeiro contato / Frequência aos cultos
    Visitante_Congregado --> Em_Discipulado: Inscrição na classe de novos convertidos
    Em_Discipulado --> Batizado_Ativo: Batismo nas Águas e recepção no rol de membros
    
    Batizado_Ativo --> Obreiro_Lider: Consagração (Diácono, Presbítero, Evangelista)
    Obreiro_Lider --> Pastor_Diretoria: Eleição para Diretoria Estatutária ou Ordenação Pastoral
    
    Pastor_Diretoria --> Obreiro_Lider: Fim do mandato estatutário
    Batizado_Ativo --> Em_Disciplina: Infração disciplinar regimental
    Em_Disciplina --> Batizado_Ativo: Reconciliação / Restauração
    
    Batizado_Ativo --> Transferido: Carta de recomendação para outra congregação
    Batizado_Ativo --> Inativo: Falecimento ou desligamento voluntário
    
    Transferido --> [*]
    Inativo --> [*]
```

### 4.2 Ciclo de Vida do Bem Patrimonial

```mermaid
stateDiagram-v2
    [*] --> Aquisição_Entrada: Compra, Doação ou Construção
    Aquisição_Entrada --> Tombado_Em_Uso: Emissão de plaqueta de tombamento e alocação em sala
    
    Tombado_Em_Uso --> Em_Manutencao: Falha técnica, quebra ou revisão periódica
    Em_Manutencao --> Tombado_Em_Uso: Reparo concluído e testado
    
    Tombado_Em_Uso --> Em_Cautela_Emprestimo: Cedido temporariamente com termo de responsabilidade
    Em_Cautela_Emprestimo --> Tombado_Em_Uso: Devolução conferida
    
    Tombado_Em_Uso --> Totalmente_Depreciado: Atingiu valor residual contábil
    Totalmente_Depreciado --> Tombado_Em_Uso: Continua em uso mesmo depreciado
    
    Tombado_Em_Uso --> Baixado_Alienado: Inservível, vendido ou doado (com parecer fiscal)
    Totalmente_Depreciado --> Baixado_Alienado: Descarte patrimonial
    
    Baixado_Alienado --> [*]
```

---

## 5. Diagramas de Sequência (Interação de Sistema)

### 5.1 Sequência: Disparo de E-mails com Busca Automática no Cadastro

```mermaid
sequenceDiagram
    autonumber
    actor Operador as Operador / Secretário
    participant UI as Interface Web (HTML5/Tailwind/JS)
    participant API as Backend PHP (disparador_email.php)
    participant DB as MySQL Database
    participant SMTP as Servidor SMTP / Apache Sendmail

    Operador->>UI: Acessa tela do Disparador e seleciona grupo "Diretoria Estatutária"
    UI->>API: GET /api/membros.php?cargo=diretoria_estatutaria
    API->>DB: SELECT id, nome, email, cargo FROM membros WHERE cargo_categoria = 'diretoria' AND email IS NOT NULL
    DB-->>API: Retorna lista de 8 membros com e-mails
    API-->>UI: Retorna JSON com lista e contagem
    UI-->>Operador: Exibe lista de destinatários encontrados (8 membros)

    Operador->>UI: Seleciona template "Convocação de Reunião da Diretoria" e clica em "Enviar"
    UI->>API: POST /api/disparador_email.php {destinatarios, assunto, corpo, tags}
    API->>API: Valida tokens e aplica substituição de {nome} e {cargo}
    
    loop Para cada destinatário no lote
        API->>SMTP: Envia e-mail formatado via SMTP TLS
        SMTP-->>API: 250 OK (Mensagem aceita para entrega)
    end

    API->>DB: INSERT INTO campanhas_email (assunto, total_enviados, data_envio, status) VALUES (...)
    DB-->>API: 1 row affected
    API-->>UI: 200 OK {sucesso: true, total: 8, timestamp: "2026-11-05 10:00:00"}
    UI-->>Operador: Exibe modal de confirmação com log de sucesso
```

### 5.2 Sequência: Cadastro de Patrimônio com Cálculo de Depreciação no Dashboard

```mermaid
sequenceDiagram
    autonumber
    actor Tesoureiro as Tesoureiro / Gestor Patrimonial
    participant UI as Interface Web (CRUD Patrimônio)
    participant API as Backend PHP (patrimonio.php)
    participant DB as MySQL Database

    Tesoureiro->>UI: Preenche formulário (Descrição, Categoria: Som, Valor: R$ 8.500,00, Vida Útil: 5 anos)
    UI->>API: POST /api/patrimonio.php {tombamento, descricao, categoria, valor, data_compra, vida_util}
    API->>DB: INSERT INTO patrimonio (...) VALUES (...)
    DB-->>API: Sucesso (ID: 154)
    API-->>UI: 201 Created

    UI->>API: GET /api/patrimonio.php?kpis=true
    API->>DB: SELECT SUM(valor_aquisicao), COUNT(*), SUM(CASE WHEN status='manutencao' THEN 1 ELSE 0 END) FROM patrimonio
    DB-->>API: Dados consolidados
    API->>API: Calcula depreciação contábil acumulada
    API-->>UI: Retorna JSON com KPIs recalculados
    UI-->>Tesoureiro: Atualiza Dashboard com novo valor total do patrimônio e card do item
```

---

## 6. Diagrama Entidade-Relacionamento (DER / Modelo Conceitual do MySQL)

```mermaid
erDiagram
    ORGANIZACOES ||--o{ MEMBROS : "pertencem a"
    ORGANIZACOES ||--o{ PATRIMONIO : "possui"
    ORGANIZACOES ||--o{ EVENTOS : "organiza"
    
    MEMBROS ||--o| FICHA_MEDICA : "possui"
    MEMBROS ||--o{ AUXILIO_SOCIAL : "recebe"
    MEMBROS ||--o{ PATRIMONIO : "custodia"
    MEMBROS ||--o{ DIRETORIA_MANDATOS : "ocupa cargo em"
    
    ORGANIZACOES {
        int id_organizacao PK
        string nome_igreja
        string cnpj
        string cidade
        string uf
        string status
    }

    MEMBROS {
        int id_membro PK
        int id_organizacao FK
        string ide_igreja UK
        string nome_completo
        string cpf UK
        string rg
        date data_nascimento
        string estado_civil
        string telefone
        string email
        string cargo_eclesiastico
        string categoria
        date data_batismo
        string status
    }

    FICHA_MEDICA {
        int id_ficha PK
        int id_membro FK
        string tipo_sanguineo
        text alergias
        text doencas_cronicas
        text medicamentos_continuos
        string contato_emergencia_nome
        string contato_emergencia_telefone
    }

    AUXILIO_SOCIAL {
        int id_auxilio PK
        int id_membro FK
        string tipo_auxilio
        decimal valor_estimado
        date data_concessao
        string periodicidade
        string status
        text observacoes
    }

    PATRIMONIO {
        int id_patrimonio PK
        int id_organizacao FK
        int id_responsavel FK
        string codigo_tombamento UK
        string descricao
        string categoria
        string localizacao_sala
        date data_aquisicao
        decimal valor_aquisicao
        decimal taxa_depreciacao_anual
        string estado_conservacao
        string status
    }

    EVENTOS {
        int id_evento PK
        int id_organizacao FK
        string titulo
        string tipo_evento
        datetime data_inicio
        datetime data_fim
        string local
        string status
    }

    CAMPANHAS_EMAIL {
        int id_campanha PK
        string assunto
        string grupo_destinatario
        int total_enviados
        datetime data_envio
        string status
    }

    ESTUDOS_TEOLOGICOS {
        int id_estudo PK
        string titulo
        string categoria
        string autor
        string versiculo_chave
        longtext conteudo
        datetime data_publicacao
    }
```
