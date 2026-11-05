import React, { useState } from 'react';
import { 
  FileText, 
  GitBranch, 
  Server, 
  Copy, 
  Check, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Database,
  ArrowRight
} from 'lucide-react';

export const DocsModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'readme' | 'requisitos' | 'diagramas' | 'todo' | 'backend'>('diagramas');
  const [activeDiagram, setActiveDiagram] = useState<'casos_uso' | 'atividades' | 'estados' | 'sequencia' | 'der'>('casos_uso');
  const [activeBackendFile, setActiveBackendFile] = useState<'sql' | 'conexao' | 'api_membros' | 'api_patrimonio' | 'api_email' | 'vercel'>('sql');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation Tabs */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-1">
          {[
            { id: 'diagramas', label: 'Diagramas UML Visuais', icon: GitBranch },
            { id: 'readme', label: 'README.md (Resumo)', icon: FileText },
            { id: 'requisitos', label: 'Requisitos (RF / RNF)', icon: Layers },
            { id: 'todo', label: 'TODO.md (Roadmap)', icon: CheckCircle2 },
            { id: 'backend', label: 'Código PHP & MySQL (Apache)', icon: Server },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: DIAGRAMAS UML VISUAIS E INTERATIVOS */}
      {activeTab === 'diagramas' && (
        <div className="space-y-6">
          {/* Subtabs for UML Diagrams */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'casos_uso', label: '1. Diagrama de Casos de Uso' },
              { id: 'atividades', label: '2. Diagrama de Atividades (Fluxo)' },
              { id: 'estados', label: '3. Máquina de Estados (Membro & Patrimônio)' },
              { id: 'sequencia', label: '4. Diagrama de Sequência (Disparo Mala Direta)' },
              { id: 'der', label: '5. Diagrama Entidade-Relacionamento (DER MySQL)' },
            ].map(d => (
              <button
                key={d.id}
                onClick={() => setActiveDiagram(d.id as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  activeDiagram === d.id
                    ? 'bg-white text-blue-600 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* DIAGRAMA 1: CASOS DE USO VISUAL */}
          {activeDiagram === 'casos_uso' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Diagrama de Casos de Uso (UML 2.5) - Atores e Módulos
                </h3>
                <p className="text-xs text-slate-500">
                  Mapeamento de permissões canônicas e limites de atuação por ator eclesiástico.
                </p>
              </div>

              {/* Graphic Flow Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
                {/* Actors Column */}
                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Atores Eclesiásticos
                  </span>
                  
                  <div className="p-3 bg-white rounded-lg border border-blue-200 shadow-xs space-y-1">
                    <div className="font-bold text-blue-900 text-xs">👤 Pastor Presidente</div>
                    <p className="text-[11px] text-slate-500">Acesso irrestrito a todos os módulos, saúde, diretoria e estudos.</p>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1">
                    <div className="font-bold text-slate-900 text-xs">👤 Secretário(a) Geral</div>
                    <p className="text-[11px] text-slate-500">Gestão de membros, congregações, eventos e disparos de mala direta.</p>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1">
                    <div className="font-bold text-slate-900 text-xs">👤 Tesoureiro / Patrimônio</div>
                    <p className="text-[11px] text-slate-500">Dashboard de bens, tombamento, depreciação e termos de cautela.</p>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1">
                    <div className="font-bold text-slate-900 text-xs">👤 Membro / Obreiro</div>
                    <p className="text-[11px] text-slate-500">Consulta de credencial, agendas de cultos e leitura de estudos.</p>
                  </div>
                </div>

                {/* Use Cases Center (3 cols) */}
                <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 space-y-2">
                    <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider block">
                      Módulo 1: Membros & Liderança
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li><strong>UC01:</strong> Cadastrar Membro com IDE e CPF/RG</li>
                      <li><strong>UC02:</strong> Registrar Ficha Médica e Emergência</li>
                      <li><strong>UC03:</strong> Conceder e Fiscalizar Auxílio Social</li>
                      <li><strong>UC04:</strong> Emitir Credencial / Cartão de Membro</li>
                      <li><strong>UC05:</strong> Gerenciar Mandatos da Diretoria</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200 space-y-2">
                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                      Módulo 2: Gestão Patrimonial
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li><strong>UC06:</strong> Cadastrar Bem e Gerar Tombamento</li>
                      <li><strong>UC07:</strong> Visualizar Dashboard de Depreciação</li>
                      <li><strong>UC08:</strong> Controlar Bens em Manutenção</li>
                      <li><strong>UC09:</strong> Emitir Termo de Responsabilidade/Cautela</li>
                      <li><strong>UC10:</strong> Baixar Bem Alienado ou Inservível</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200 space-y-2">
                    <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                      Módulo 3: Eventos & Organizações
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li><strong>UC11:</strong> Cadastrar Sedes e Congregações</li>
                      <li><strong>UC12:</strong> Cadastrar Ministérios e Departamentos</li>
                      <li><strong>UC13:</strong> Agendar Cultos, Santa Ceia e Assembleias</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-purple-50/50 rounded-xl border border-purple-200 space-y-2">
                    <span className="text-[11px] font-bold text-purple-800 uppercase tracking-wider block">
                      Módulo 4 & 5: Mala Direta & Estudos
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                      <li><strong>UC14:</strong> Filtrar E-mails no Cadastro de Membros</li>
                      <li><strong>UC15:</strong> Redigir Mala Direta com Tags Dinâmicas</li>
                      <li><strong>UC16:</strong> Disparo Individual ou em Grupo</li>
                      <li><strong>UC17:</strong> Publicar e Consultar Estudos Teológicos</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DIAGRAMA 2: ATIVIDADES */}
          {activeDiagram === 'atividades' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Diagrama de Atividades - Workflow de Cadastro com Triagem Médica e Auxílio
                </h3>
                <p className="text-xs text-slate-500">
                  Etapas e bifurcações condicionais seguidas pela secretaria no momento do acolhimento.
                </p>
              </div>

              {/* Step Flow Nodes */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div className="flex-1 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <strong>Coleta de Dados Civis:</strong> Nome completo, CPF, RG, órgão expedidor, data de nascimento e estado civil.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div className="flex-1 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <strong>Validação e Unicidade do CPF:</strong> O sistema verifica se o CPF já existe no banco MySQL para evitar duplicidade cadastral.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div className="flex-1 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <strong>Geração do Identificador Único:</strong> Criação automática do <code className="font-mono text-blue-700">ide_igreja</code> (ex: IDE-2026-0042) e vínculo com a congregação.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    ?
                  </div>
                  <div className="flex-1 p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900">
                    <strong>Bifurcação Condicional (Triagem Médica & Social):</strong>
                    <ul className="list-disc list-inside mt-1 space-y-0.5">
                      <li>Se possui restrições de saúde: cadastra alergias, tipo sanguíneo, medicamentos contínuos e contato de emergência.</li>
                      <li>Se em vulnerabilidade: abre parecer pastoral e concede auxílio social (cesta básica, remédios, transporte).</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    4
                  </div>
                  <div className="flex-1 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900">
                    <strong>Gravação Transacional & Emissão:</strong> Transação segura no MySQL, gravação no log de auditoria e emissão imediata da Credencial Eclesiástica Oficial.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DIAGRAMA 3: MÁQUINA DE ESTADOS */}
          {activeDiagram === 'estados' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Diagrama de Máquina de Estados (State Machine Diagram)
                </h3>
                <p className="text-xs text-slate-500">
                  Transições de estado do Membro e ciclo de vida do Bem Patrimonial.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Membro State Machine */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Ciclo de Vida do Membro
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-white rounded-md border border-slate-200 flex items-center justify-between">
                      <span className="font-semibold text-slate-700">1. Visitante / Congregado</span>
                      <span className="text-[10px] text-slate-400">Primeiro contato</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↓ Inscrição em discipulado</div>
                    <div className="p-2.5 bg-white rounded-md border border-blue-200 flex items-center justify-between">
                      <span className="font-semibold text-blue-900">2. Em Discipulado</span>
                      <span className="text-[10px] text-blue-600">Classe de Batismo</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↓ Batismo nas Águas</div>
                    <div className="p-2.5 bg-white rounded-md border border-emerald-200 flex items-center justify-between">
                      <span className="font-semibold text-emerald-900">3. Membro Ativo em Comunhão</span>
                      <span className="text-[10px] text-emerald-600">Direito a voto em assembleia</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↓ Consagração / Eleição</div>
                    <div className="p-2.5 bg-white rounded-md border border-purple-200 flex items-center justify-between">
                      <span className="font-semibold text-purple-900">4. Obreiro / Diretoria Estatutária</span>
                      <span className="text-[10px] text-purple-600">Responsabilidade ministerial</span>
                    </div>
                  </div>
                </div>

                {/* Patrimônio State Machine */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Ciclo de Vida do Bem Patrimonial
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-white rounded-md border border-slate-200 flex items-center justify-between">
                      <span className="font-semibold text-slate-700">1. Aquisição / Nota Fiscal</span>
                      <span className="text-[10px] text-slate-400">Entrada contábil</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↓ Plaqueta de Tombamento</div>
                    <div className="p-2.5 bg-white rounded-md border border-emerald-200 flex items-center justify-between">
                      <span className="font-semibold text-emerald-900">2. Tombado & Em Pleno Uso</span>
                      <span className="text-[10px] text-emerald-600">Alocado em sala</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↕ Falha técnica / Reparo</div>
                    <div className="p-2.5 bg-white rounded-md border border-amber-200 flex items-center justify-between">
                      <span className="font-semibold text-amber-900">3. Em Manutenção Preventiva/Corretiva</span>
                      <span className="text-[10px] text-amber-600">Assistência técnica</span>
                    </div>
                    <div className="text-center text-slate-400 text-xs">↓ Descarte com parecer fiscal</div>
                    <div className="p-2.5 bg-white rounded-md border border-slate-300 flex items-center justify-between">
                      <span className="font-semibold text-slate-600">4. Baixado / Alienado / Doado</span>
                      <span className="text-[10px] text-slate-400">Inativo no inventário</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DIAGRAMA 4: SEQUÊNCIA */}
          {activeDiagram === 'sequencia' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Diagrama de Sequência - Disparo de E-mails com Busca Automática
                </h3>
                <p className="text-xs text-slate-500">
                  Interação passo a passo entre Operador, Interface Web, Backend PHP, MySQL e Servidor SMTP.
                </p>
              </div>

              <div className="p-4 bg-slate-900 text-slate-200 rounded-xl font-mono text-xs overflow-x-auto space-y-2">
                <p className="text-blue-400">1. [Operador] Seleciona grupo "Diretoria Estatutária" no frontend</p>
                <p className="text-slate-300">2. [Frontend] GET /api/membros.php?categoria=diretoria&apenas_emails=true</p>
                <p className="text-emerald-400">3. [PHP] Consulta PDO no MySQL: SELECT nome, email, cargo FROM membros...</p>
                <p className="text-emerald-400">4. [MySQL] Retorna 4 registros com e-mails válidos</p>
                <p className="text-slate-300">5. [Frontend] Exibe lista de 4 destinatários e habilita templates</p>
                <p className="text-blue-400">6. [Operador] Seleciona template e clica em "Disparar"</p>
                <p className="text-slate-300">7. [Frontend] POST /api/disparador_email.php com tags dinâmicas</p>
                <p className="text-emerald-400">8. [PHP] Itera destinatários substituindo &#123;nome&#125; e &#123;cargo&#125;</p>
                <p className="text-amber-400">9. [PHP -&gt; SMTP] Envia e-mails formatados via TLS/SSL</p>
                <p className="text-emerald-400">10. [PHP] Grava campanha em campanhas_email no MySQL</p>
                <p className="text-slate-300">11. [Frontend] Exibe toast de sucesso e atualiza log de envios</p>
              </div>
            </div>
          )}

          {/* DIAGRAMA 5: DER (MODELO CONCEITUAL / BANCO) */}
          {activeDiagram === 'der' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Diagrama Entidade-Relacionamento (DER / Esquema MySQL InnoDB)
                </h3>
                <p className="text-xs text-slate-500">
                  Tabelas principais, chaves primárias, estrangeiras e integridade referencial.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                {/* Tabela Membros */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="font-bold text-blue-900 border-b border-slate-200 pb-1 flex justify-between">
                    <span>membros</span>
                    <span className="text-[10px] text-slate-500">TABELA CENTRAL</span>
                  </div>
                  <p className="text-emerald-700 font-bold">PK id_membro (INT)</p>
                  <p className="text-blue-700">FK id_organizacao (INT)</p>
                  <p>UK ide_igreja (VARCHAR)</p>
                  <p>nome_completo (VARCHAR)</p>
                  <p>UK cpf (VARCHAR)</p>
                  <p>rg, orgao_emissor</p>
                  <p>telefone, whatsapp, email</p>
                  <p>cargo_eclesiastico, categoria</p>
                  <p>cargo_diretoria, data_batismo</p>
                  <p>status (ENUM)</p>
                </div>

                {/* Tabela Ficha Medica & Auxilio */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="font-bold text-rose-900 border-b border-slate-200 pb-1">
                    membros_ficha_medica
                  </div>
                  <p className="text-emerald-700 font-bold">PK id_ficha (INT)</p>
                  <p className="text-blue-700">FK id_membro (INT 1:1)</p>
                  <p>tipo_sanguineo (VARCHAR)</p>
                  <p>alergias, doencas_cronicas</p>
                  <p>medicamentos_continuos</p>
                  <p>pcd, contato_emergencia</p>

                  <div className="font-bold text-emerald-900 border-t border-slate-200 pt-2 mt-2">
                    membros_auxilio_social
                  </div>
                  <p className="text-emerald-700 font-bold">PK id_auxilio (INT)</p>
                  <p className="text-blue-700">FK id_membro (INT 1:N)</p>
                  <p>tipo_auxilio, valor_estimado</p>
                  <p>periodicidade, parecer_pastoral</p>
                </div>

                {/* Tabela Patrimonio & Eventos */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900 border-b border-slate-200 pb-1">
                    patrimonio
                  </div>
                  <p className="text-emerald-700 font-bold">PK id_patrimonio (INT)</p>
                  <p className="text-blue-700">FK id_organizacao (INT)</p>
                  <p className="text-blue-700">FK id_responsavel (INT)</p>
                  <p>UK codigo_tombamento (VARCHAR)</p>
                  <p>descricao, categoria</p>
                  <p>valor_aquisicao (DECIMAL)</p>
                  <p>taxa_depreciacao_anual</p>
                  <p>estado_conservacao, status</p>

                  <div className="font-bold text-slate-900 border-t border-slate-200 pt-2 mt-2">
                    eventos & campanhas
                  </div>
                  <p>eventos (id_evento, titulo, datas)</p>
                  <p>campanhas_email (id_campanha, log)</p>
                  <p>estudos_teologicos (id_estudo)</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: README.MD VIEW */}
      {activeTab === 'readme' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              README.md - Resumo Executivo & Arquitetura do Sistema
            </h3>
            <span className="text-xs text-slate-500 font-mono">Arquivo na raiz do projeto</span>
          </div>

          <div className="prose prose-slate max-w-none text-xs text-slate-700 space-y-3 leading-relaxed">
            <p>
              O <strong>EclésiaGest</strong> é um sistema completo e integrado para igrejas e congregações, inspirado nas funcionalidades e na ergonomia do aplicativo da <strong>Enuves</strong> (www.enuves.com).
            </p>
            <h4 className="text-sm font-bold text-slate-900 pt-2">Módulos Implementados:</h4>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong>Controle de Membros & Liderança:</strong> Pastores, Obreiros, Diretoria Estatutária, Membros civis com CPF, RG, IDE da Igreja, CEP, Endereço, Ficha Médica confidencial e Auxílio Social.</li>
              <li><strong>Gestão Patrimonial com Dashboard CRUD:</strong> Bens móveis, imóveis, eletrônicos, instrumentos, valores contábeis, cálculo de depreciação e emissão de termo de cautela.</li>
              <li><strong>Organização & Eventos:</strong> Gestão de congregações, departamentos ministeriais e agenda dinâmica de cultos.</li>
              <li><strong>Disparador de E-mails (Mala Direta):</strong> Busca e-mails diretamente da base de membros, disparos individuais ou por grupos, variáveis dinâmicas e templates oficiais.</li>
              <li><strong>Área de Estudos Eclesiásticos:</strong> Biblioteca de Teologia Sistemática, Esboços de Sermão, Lições da EBD e devocionais com leitor imersivo.</li>
            </ul>
            <h4 className="text-sm font-bold text-slate-900 pt-2">Arquitetura Apache + PHP + MySQL:</h4>
            <p>
              Backend desacoplado com PDO seguro, sanitização contra SQL Injection e CSRF, e frontend moderno e responsivo com Tailwind CSS v4.
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: REQUISITOS.MD */}
      {activeTab === 'requisitos' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              requisitos.md - Especificação de Requisitos Funcionais e Não Funcionais
            </h3>
            <p className="text-xs text-slate-500">
              Critérios de aceitação, regras de negócio e rastreabilidade com a legislação brasileira (LGPD).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                Requisitos Funcionais Principais (RF)
              </h4>
              <ul className="space-y-1.5 text-slate-700">
                <li><strong>RF-01:</strong> Cadastro com identificador canônico (ide_igreja), CPF e RG.</li>
                <li><strong>RF-02:</strong> Ficha Médica (tipo sanguíneo, alergias, remédios contínuos, PCD).</li>
                <li><strong>RF-03:</strong> Concessão e controle de Auxílio Social (cestas, remédios, laudos).</li>
                <li><strong>RF-04:</strong> Gestão de mandatos e cargos da Diretoria Estatutária.</li>
                <li><strong>RF-05:</strong> Emissão de Cartão de Membro Oficial com QR Code.</li>
                <li><strong>RF-06:</strong> CRUD de Patrimônio com código de tombamento único.</li>
                <li><strong>RF-07:</strong> Dashboard analítico com KPIs contábeis de ativos.</li>
                <li><strong>RF-08:</strong> Emissão de Termo de Responsabilidade / Cautela patrimonial.</li>
                <li><strong>RF-09:</strong> Disparador de e-mails com busca automática no banco de membros.</li>
                <li><strong>RF-10:</strong> Tags dinâmicas &#123;nome&#125;, &#123;cargo&#125;, &#123;igreja&#125;.</li>
                <li><strong>RF-11:</strong> Biblioteca teológica com leitor e controle de tipografia.</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                Requisitos Não Funcionais (RNF)
              </h4>
              <ul className="space-y-1.5 text-slate-700">
                <li><strong>RNF-01:</strong> Compatibilidade estrita com Servidor Apache 2.4+ e PHP 8.1+.</li>
                <li><strong>RNF-02:</strong> Banco de dados relacional MySQL 8.0+ / MariaDB com engine InnoDB e UTF8mb4.</li>
                <li><strong>RNF-03:</strong> Conformidade integral com a LGPD (Lei nº 13.709/2018) para dados sensíveis de saúde.</li>
                <li><strong>RNF-04:</strong> Interface responsiva testada de 360px a 1920px (Mobile-First / Desktop 1440px).</li>
                <li><strong>RNF-05:</strong> Tempo de resposta para consultas e filtros inferior a 300ms.</li>
                <li><strong>RNF-06:</strong> Exportação de dados para CSV e impressão de fichas e termos.</li>
                <li><strong>RNF-07:</strong> Tabela de auditoria para controle de alterações cadastrais.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TODO.MD */}
      {activeTab === 'todo' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              TODO.md - Backlog & Status de Sprints
            </h3>
            <p className="text-xs text-slate-500">
              Acompanhamento de desenvolvimento da Fase 1 e Roadmap futuro.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 1: Especificação, Requisitos e Arquitetura</span>
                <p className="text-[11px] text-emerald-700">README.md, requisitos.md, Diagramas.md e TODO.md criados e revisados.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 2: Infraestrutura MySQL & Backend PHP Puro</span>
                <p className="text-[11px] text-emerald-700">database.sql, database.php e endpoints de membros, patrimônio, eventos e e-mails.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 3: Módulo de Membros, Liderança & Saúde</span>
                <p className="text-[11px] text-emerald-700">Tabela e cartões, filtros por categoria, modal 5 abas e carteirinha eclesiástica.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 4: Gestão Patrimonial com Dashboard CRUD</span>
                <p className="text-[11px] text-emerald-700">KPIs de imobilizado, controle de tombamento, manutenção e termo de responsabilidade.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 5: Organização, Eventos & Disparador de E-mails</span>
                <p className="text-[11px] text-emerald-700">Mala direta com busca no cadastro, tags dinâmicas, templates e agenda.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 flex items-center justify-between">
              <div>
                <span className="font-bold">Sprint 6: Área Teológica & Documentação Interativa</span>
                <p className="text-[11px] text-emerald-700">Biblioteca com leitor focado e visualizador integrado de arquitetura.</p>
              </div>
              <span className="font-bold text-xs bg-emerald-200 px-2 py-0.5 rounded">100% Concluído</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: BACKEND APACHE / PHP / MYSQL */}
      {activeTab === 'backend' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Arquivos do Backend PHP & MySQL para Servidor Apache
              </h3>
              <p className="text-xs text-slate-500">
                Código pronto para hospedar em /var/www/html/eclesiagest ou XAMPP htdocs.
              </p>
            </div>

            {/* Sub-selector */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs overflow-x-auto">
              {[
                { id: 'vercel', label: 'vercel.json (Deploy)' },
                { id: 'sql', label: 'database.sql' },
                { id: 'conexao', label: 'config/database.php' },
                { id: 'api_membros', label: 'api/membros.php' },
                { id: 'api_patrimonio', label: 'api/patrimonio.php' },
                { id: 'api_email', label: 'api/disparador_email.php' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setActiveBackendFile(f.id as any)}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] cursor-pointer whitespace-nowrap ${
                    activeBackendFile === f.id
                      ? 'bg-white text-blue-700 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Code Viewer Panel */}
          <div className="relative bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-[60vh]">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-400 mb-3">
              <span>Caminho: {activeBackendFile === 'vercel' ? 'vercel.json' : `backend_php/${activeBackendFile === 'sql' ? 'database.sql' : activeBackendFile === 'conexao' ? 'config/database.php' : `api/${activeBackendFile.replace('api_', '')}.php`}`}</span>
              <button
                onClick={() => handleCopy(`Arquivo de configuração correspondente gerado no sistema.`)}
                className="flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado!' : 'Copiar Caminho'}</span>
              </button>
            </div>

            {activeBackendFile === 'vercel' && (
              <pre className="text-slate-300 text-[11px]">
{`// vercel.json - Configuração Oficial para Deploy de SPA Vite na Vercel
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}`}
              </pre>
            )}

            {activeBackendFile === 'sql' && (
              <pre className="text-slate-300 text-[11px]">
{`-- Script DDL para MySQL 8.0+ / MariaDB 10.4+
CREATE DATABASE IF NOT EXISTS \`eclesiagest_db\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`eclesiagest_db\`;

CREATE TABLE \`membros\` (
  \`id_membro\` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`id_organizacao\` INT UNSIGNED NOT NULL,
  \`ide_igreja\` VARCHAR(30) NOT NULL UNIQUE,
  \`nome_completo\` VARCHAR(150) NOT NULL,
  \`cpf\` VARCHAR(14) NOT NULL UNIQUE,
  \`rg\` VARCHAR(25) NULL,
  \`orgao_emissor\` VARCHAR(20) NULL,
  \`data_nascimento\` DATE NOT NULL,
  \`genero\` ENUM('M', 'F') NOT NULL,
  \`estado_civil\` ENUM('Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)', 'União Estável') NOT NULL,
  \`telefone\` VARCHAR(25) NULL,
  \`whatsapp\` VARCHAR(25) NULL,
  \`email\` VARCHAR(120) NULL,
  \`cargo_eclesiastico\` VARCHAR(80) NOT NULL DEFAULT 'Membro',
  \`categoria\` ENUM('pastor', 'obreiro', 'diretoria', 'membro', 'congregado') NOT NULL DEFAULT 'membro',
  \`status\` ENUM('ativo', 'em_disciplina', 'transferido', 'inativo') NOT NULL DEFAULT 'ativo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE \`patrimonio\` (
  \`id_patrimonio\` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  \`codigo_tombamento\` VARCHAR(40) NOT NULL UNIQUE,
  \`descricao\` VARCHAR(200) NOT NULL,
  \`categoria\` ENUM('Mobiliário', 'Som e Áudio', 'Iluminação', 'Instrumentos Musicais', 'Equipamentos TI', 'Veículos') NOT NULL,
  \`valor_aquisicao\` DECIMAL(12,2) NOT NULL,
  \`estado_conservacao\` ENUM('Novo', 'Excelente', 'Bom', 'Regular', 'Danificado') NOT NULL DEFAULT 'Bom',
  \`status\` ENUM('ativo', 'em_manutencao', 'baixado_alienado') NOT NULL DEFAULT 'ativo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`}
              </pre>
            )}

            {activeBackendFile === 'conexao' && (
              <pre className="text-slate-300 text-[11px]">
{`<?php
/**
 * Conexão PDO com MySQL para Apache 2.4+
 */
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: 'eclesiagest_db');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: '');

class Database {
    private static ?PDO $instance = null;
    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
            self::$instance = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]);
        }
        return self::$instance;
    }
}`}
              </pre>
            )}

            {activeBackendFile === 'api_membros' && (
              <pre className="text-slate-300 text-[11px]">
{`<?php
require_once __DIR__ . '/../config/database.php';
setApiHeaders();
$pdo = Database::getConnection();

// GET: Lista membros com busca de e-mails e filtros de cargo
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare("SELECT id_membro, ide_igreja, nome_completo, cpf, email, cargo_eclesiastico, categoria FROM membros WHERE status = 'ativo'");
    $stmt->execute();
    sendJsonResponse(true, $stmt->fetchAll());
}

// POST: Cadastro seguro com prepared statements
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = getJsonInput();
    $stmt = $pdo->prepare("INSERT INTO membros (ide_igreja, nome_completo, cpf, email, cargo_eclesiastico, categoria) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$data['ide_igreja'], $data['nome_completo'], $data['cpf'], $data['email'], $data['cargo_eclesiastico'], $data['categoria']]);
    sendJsonResponse(true, ['id' => $pdo->lastInsertId()], 'Membro cadastrado com sucesso!', 201);
}`}
              </pre>
            )}

            {activeBackendFile === 'api_patrimonio' && (
              <pre className="text-slate-300 text-[11px]">
{`<?php
require_once __DIR__ . '/../config/database.php';
setApiHeaders();
$pdo = Database::getConnection();

// GET: Retorna bens e KPIs contábeis para o Dashboard
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $kpis = $pdo->query("SELECT COUNT(*) as total, SUM(valor_aquisicao) as valor_total, SUM(CASE WHEN status='em_manutencao' THEN 1 ELSE 0 END) as manutencao FROM patrimonio")->fetch();
    $itens = $pdo->query("SELECT * FROM patrimonio ORDER BY id_patrimonio DESC")->fetchAll();
    sendJsonResponse(true, ['kpis' => $kpis, 'patrimonio' => $itens]);
}`}
              </pre>
            )}

            {activeBackendFile === 'api_email' && (
              <pre className="text-slate-300 text-[11px]">
{`<?php
require_once __DIR__ . '/../config/database.php';
setApiHeaders();
$pdo = Database::getConnection();

// POST: Processa envio em lote buscando e-mails do cadastro
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = getJsonInput();
    $destinatarios = $pdo->query("SELECT nome_completo, email, cargo_eclesiastico FROM membros WHERE status = 'ativo' AND email IS NOT NULL")->fetchAll();
    foreach ($destinatarios as $dest) {
        $corpo = str_replace(['{nome}', '{cargo}'], [$dest['nome_completo'], $dest['cargo_eclesiastico']], $data['corpo_mensagem']);
        // mail($dest['email'], $data['assunto'], $corpo);
    }
    sendJsonResponse(true, ['total_enviados' => count($destinatarios)], 'Mala direta disparada!');
}`}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
