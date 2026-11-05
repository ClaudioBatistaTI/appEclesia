# EclésiaGest - Sistema Integrado de Gestão Eclesiástica & Patrimonial

> Sistema de alta performance para igrejas, ministérios e congregações, inspirado nas melhores práticas e funcionalidades da plataforma [Enuves](https://www.enuves.com/).

---

## 1. Visão Geral do Sistema

O **EclésiaGest** foi concebido para atender às demandas de igrejas locais, congregações e convenções com rigor estatutário, precisão patrimonial e sensibilidade pastoral. O software une o controle cadastral eclesiástico, governança administrativa e financeira de bens materiais, comunicação em massa e capacitação teológica contínua em um ambiente moderno, seguro e responsivo.

### Principais Pilares:

1. **Gestão Integral de Pessoas & Liderança**:
   - Controle cadastral de membros, congregados, obreiros, pastores e membros da Diretoria Estatutária (com mandatos e funções).
   - Documentação civil completa: CPF, RG ou documento oficial de identificação com órgão emissor.
   - Registro Eclesiástico Único (`ide_igreja`) com histórico de batismo nas águas e batismo no Espírito Santo.
   - Informações de contato e geolocalização: Endereço completo, CEP (com autocompletar), telefone celular, WhatsApp e e-mail.
   - Módulo Social e de Saúde: Identificação confidencial de condições médicas (alergias, comorbidades, medicações contínuas, tipagem sanguínea) e registro de auxílios eclesiásticos/sociais (cestas básicas, auxílio financeiro, suporte jurídico ou médico).

2. **Gestão Patrimonial & Ativos Físicos**:
   - Controle de tombamento e plaquetas de patrimônio (código patrimonial alfanumérico).
   - Dashboard analítico em tempo real: valor total do patrimônio inventariado, itens em conservação, equipamentos em manutenção preventiva/corretiva e taxa de depreciação anual.
   - CRUD completo de ativos: instrumentos musicais, som, iluminação, veículos, mobiliário de templo, ar-condicionado e equipamentos de informática.
   - Histórico de movimentações entre salas, congregações e responsáveis.

3. **Organização, Departamentos & Eventos**:
   - Gestão de congregações, sedes e congregações filiadas com seus respectivos dirigentes.
   - Cadastro e gestão de ministérios/departamentos (Louvor, Jovens, Crianças/EBD, Mulheres, Homens, Ação Social, Missões).
   - Calendário dinâmico de eventos, cultos oficiais, vigílias, assembleias e reuniões de obreiros com controle de status e escala de serviço.

4. **Disparador Inteligente de E-mails (Mala Direta Eclesiástica)**:
   - Integração direta com a base de dados de membros.
   - Segmentação de envio:
     - Disparo Individual (seleção direta do membro com preenchimento automático).
     - Disparo em Grupo (Toda a Igreja, Pastores e Obreiros, Diretoria Estatutária, Líderes de Ministérios, Famílias sob Auxílio Social).
   - Editor de e-mails com variáveis dinâmicas (`{nome}`, `{cargo}`, `{igreja}`, `{data_evento}`).
   - Templates profissionais prontos (Convocação de Assembleia Geral, Lembrete de Culto de Santa Ceia, Reunião Ministerial, Boletim Semanal).
   - Fila de envio com controle de taxa de entrega e registro de logs.

5. **Área de Estudos Eclesiásticos & Teológicos**:
   - Repositório categorizado de capacitação ministerial e discipulado: Teologia Sistemática, Homilética/Esboços de Sermão, Lições da EBD, História da Igreja e Devocionais Diários.
   - Leitor imersivo responsivo com textos bíblicos referenciados, materiais em anexo e controle de progresso.
   - Publicação de novos artigos e esboços por pastores autorizados.

---

## 2. Arquitetura do Sistema

O sistema é projetado para máxima flexibilidade e compatibilidade:

```
+-------------------------------------------------------------------------+
|                              FRONTEND                                   |
|  - Interface Responsiva (Mobile-First / Desktop 1440px)                |
|  - Tailwind CSS v4 + Plus Jakarta Sans + Lucide Icons                   |
|  - Componentes SPA com Navegação Instantânea e Alta Reatividade        |
+-------------------------------------------------------------------------+
                                    |
                                    | REST API (JSON / HTTP)
                                    v
+-------------------------------------------------------------------------+
|                           SERVIDOR APACHE                               |
|  - Servidor Web Apache 2.4+ com mod_rewrite habilitado                  |
|  - PHP 8.1+ orientado a objetos com PDO e prepared statements           |
|  - Camada de Segurança: Proteção CSRF, XSS, sanitização e Auth JWT/Sessão|
+-------------------------------------------------------------------------+
                                    |
                                    | PDO MySQL Driver
                                    v
+-------------------------------------------------------------------------+
|                           BANCO DE DADOS                                |
|  - MySQL 8.0+ / MariaDB 10.5+                                           |
|  - Tabelas relacionais com integridade referencial (InnoDB)             |
|  - Índices otimizados para busca de CPF, IDE, E-mail e Tombamento       |
+-------------------------------------------------------------------------+
```

---

## 3. Estrutura de Pastas

```
/
├── backend_php/                   # Backend PHP puro para Apache
│   ├── config/
│   │   └── database.php          # Configuração da conexão PDO com MySQL
│   ├── api/
│   │   ├── membros.php           # CRUD e listagem de membros/obreiros
│   │   ├── patrimonio.php        # CRUD e KPIs patrimoniais
│   │   ├── eventos.php           # CRUD de eventos e departamentos
│   │   ├── disparador_email.php  # Disparo de e-mail e consulta de lista
│   │   └── estudos.php           # Artigos e lições teológicas
│   ├── database.sql              # Script DDL completo de criação do MySQL
│   └── .htaccess                 # Roteamento amigável e cabeçalhos de segurança
├── src/                          # Aplicação Web Interativa (React 19 + Tailwind v4)
│   ├── components/               # Módulos do sistema (Membros, Patrimônio, etc.)
│   ├── data/                     # Dados sementes e estruturas de modelo
│   ├── types/                    # Interfaces e tipagens completas TypeScript
│   ├── App.tsx                   # Casca da aplicação e orquestração de rotas
│   └── main.tsx                  # Ponto de entrada
├── README.md                     # Resumo e visão técnica do sistema
├── requisitos.md                 # Requisitos funcionais e não funcionais
├── Diagramas.md                  # Diagramas UML (Casos de Uso, Estados, Sequência, DER)
└── TODO.md                       # Backlog e roadmap de entregas
```

---

## 4. Requisitos de Ambiente (Instalação no Apache + PHP + MySQL)

- **Servidor Web**: Apache 2.4 ou superior com suporte a `.htaccess` e `mod_rewrite`.
- **Linguagem**: PHP 8.1, 8.2 ou superior com extensões habilitadas:
  - `pdo_mysql`
  - `openssl`
  - `mbstring`
  - `json`
  - `curl` (para integração SMTP/Mailgun/SendGrid)
- **Banco de Dados**: MySQL 8.0+ ou MariaDB 10.4+.
- **Serviço de Envio de E-mails**: Servidor SMTP local (ex: Postfix/Exim) ou SMTP autenticado (ex: Gmail Workspace, SendGrid, Amazon SES ou Mailgun).

---

## 5. Como Instalar no Apache Local ou em Produção

1. **Importar o Banco de Dados**:
   Abra o phpMyAdmin ou terminal MySQL e execute:
   ```bash
   mysql -u seu_usuario -p seu_banco < backend_php/database.sql
   ```

2. **Configurar Credenciais do Banco**:
   Edite o arquivo `backend_php/config/database.php`:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'eclesiagest_db');
   define('DB_USER', 'root');
   define('DB_PASS', 'sua_senha');
   ```

3. **Habilitar no Apache**:
   Copie a pasta `backend_php` para o diretório raiz do Apache (`/var/www/html/eclesiagest` ou `C:/xampp/htdocs/eclesiagest`) e configure as permissões de leitura/escrita.

---

## 6. Como Fazer Deploy na Vercel (Frontend & SPA)

O projeto está 100% configurado para a Vercel através do arquivo `vercel.json` incluído na raiz.

### Método 1: Deploy com GitHub / GitLab (Recomendado)
1. Suba o repositório para o seu **GitHub** ou **GitLab**:
   ```bash
   git add .
   git commit -m "feat: projeto eclesiagest pronto para vercel"
   git push origin main
   ```
2. Acesse seu painel em [vercel.com](https://vercel.com/) e clique em **"Add New..."** > **"Project"**.
3. Importe o repositório do projeto.
4. A Vercel detectará automaticamente o framework **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Clique em **"Deploy"**. Em menos de 1 minuto, a aplicação estará publicada com HTTPS gratuito e CDN global!

### Método 2: Deploy Direto via Vercel CLI
Caso prefira implantar pelo terminal:
```bash
# 1. Instalar o CLI da Vercel (se não possuir)
npm i -g vercel

# 2. Executar o comando de deploy na raiz do projeto
vercel

# 3. Para publicação em produção direta:
vercel --prod
```

### Arquivo `vercel.json` Configurado:
- **Regras de Reescrita (SPA Routing):** Redireciona todas as rotas para `/index.html`, impedindo erros 404 ao atualizar páginas.
- **Cache de Assets:** Cabeçalhos `Cache-Control` imutáveis para arquivos estáticos (`/assets/*`).

---

## 7. Conformidade e Segurança (LGPD)

Em atendimento à Lei Geral de Proteção de Dados (Lei nº 13.709/2018):
- Os dados sensíveis de saúde e auxílio social dos membros são restritos aos perfis de **Pastor Titular** e **Assistência Social Eclesiástica**.
- O sistema mantém tabela de auditoria (`logs_auditoria`) para rastrear qualquer consulta, modificação ou exclusão de registros.
- Exclusão e anonimização de membros mediante solicitação formal registrada no sistema.
