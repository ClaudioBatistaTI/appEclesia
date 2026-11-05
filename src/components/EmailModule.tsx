import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Users, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Sparkles, 
  FileText,
  UserCheck,
  Lock,
  ShieldAlert
} from 'lucide-react';
import { Membro, CampanhaEmail } from '../types';
import { AuthUser } from '../types/auth';

interface EmailModuleProps {
  membros: Membro[];
  currentUser?: AuthUser;
  campanhas: CampanhaEmail[];
  onAddCampanha: (campanha: CampanhaEmail) => void;
  preselectedMembroId?: number | null;
  initialAssunto?: string;
  initialCorpo?: string;
}

export const EmailModule: React.FC<EmailModuleProps> = ({
  membros,
  currentUser,
  campanhas,
  onAddCampanha,
  preselectedMembroId,
  initialAssunto,
  initialCorpo
}) => {
  const canSend = !currentUser || currentUser.permissions.includes('email:send');
  const canView = !currentUser || currentUser.permissions.includes('email:view');
  const [modalidade, setModalidade] = useState<'grupo' | 'individual'>(preselectedMembroId ? 'individual' : 'grupo');
  const [grupoDestino, setGrupoDestino] = useState<string>('todos');
  const [membroSelecionadoId, setMembroSelecionadoId] = useState<number | ''>(preselectedMembroId || '');
  const [assunto, setAssunto] = useState(initialAssunto || '');
  const [corpoMensagem, setCorpoMensagem] = useState(initialCorpo || '');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);

  // Sync if preselected props change
  React.useEffect(() => {
    if (preselectedMembroId) {
      setModalidade('individual');
      setMembroSelecionadoId(preselectedMembroId);
    }
    if (initialAssunto) setAssunto(initialAssunto);
    if (initialCorpo) setCorpoMensagem(initialCorpo);
  }, [preselectedMembroId, initialAssunto, initialCorpo]);

  // Filter members with valid emails
  const membrosComEmail = membros.filter(m => m.email && m.email.trim() !== '');

  // Calculate recipients
  const getDestinatarios = (): Membro[] => {
    if (modalidade === 'individual') {
      if (!membroSelecionadoId) return [];
      const found = membrosComEmail.find(m => m.id === Number(membroSelecionadoId));
      return found ? [found] : [];
    }

    switch (grupoDestino) {
      case 'pastores':
        return membrosComEmail.filter(m => m.categoria === 'pastor');
      case 'diretoria':
        return membrosComEmail.filter(m => m.categoria === 'diretoria');
      case 'obreiros':
        return membrosComEmail.filter(m => m.categoria === 'pastor' || m.categoria === 'obreiro');
      case 'auxilio':
        return membrosComEmail.filter(m => !!m.auxilioSocial);
      case 'todos':
      default:
        return membrosComEmail.filter(m => m.status === 'ativo');
    }
  };

  const destinatariosAtuais = getDestinatarios();

  // Template selector
  const applyTemplate = (tipo: 'santa_ceia' | 'assembleia' | 'obreiros' | 'social' | 'aniversario') => {
    if (tipo === 'aniversario') {
      setAssunto('Feliz Aniversário! Votos de Bênçãos da Família Comunidade da Fé');
      setCorpoMensagem(
        'Graça e paz, querido(a) {nome}!\n\n' +
        'Neste dia tão abençoado em que você celebra mais um ano de vida concedido pelo Senhor, queremos louvar a Deus pela sua vida e seu serviço em nosso meio na {igreja}.\n\n' +
        '"O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto e te dê a paz." (Números 6:24-26)\n\n' +
        'Que o novo ano seja de crescimento espiritual, saúde e abundantes vitórias sobre você e toda a sua família.\n\n' +
        'Com carinho e apreço cristão,\nCorpo Pastoral & Comunidade da Fé\n{igreja}'
      );
    } else if (tipo === 'santa_ceia') {
      setAssunto('Lembrete Solene: Culto de Santa Ceia do Senhor neste Domingo');
      setCorpoMensagem(
        'Graça e paz, querido(a) {nome}!\n\n' +
        'Gostaríamos de lembrar você e sua família sobre o nosso Culto de Santa Ceia neste domingo às 19h na {igreja}.\n\n' +
        'Como corpo de Cristo, nos reuniremos para celebrar a memória da cruz e a comunhão dos santos. Prepare seu coração em oração.\n\n' +
        'Fraternalmente em Cristo,\nSecretaria Geral & Corpo Pastoral\n{igreja}'
      );
    } else if (tipo === 'assembleia') {
      setAssunto('Convocação Oficial para Assembleia Geral da Diretoria Estatutária');
      setCorpoMensagem(
        'Prezado(a) {nome},\n\n' +
        'Na qualidade de {cargo}, você está oficialmente convocado(a) para participar da Assembleia Geral Ordinária da {igreja}, a realizar-se no próximo dia 15 às 15:00 horas no auditório anexo.\n\n' +
        'Pauta: Apresentação do balancete patrimonial, prestação de contas do conselho fiscal e deliberações administrativas.\n\n' +
        'Sua presença é fundamental para a governança da instituição.\n\n' +
        'Atenciosamente,\nPr. Carlos Eduardo Antunes - Presidente\nPresb. Marcos Aurélio - 1º Tesoureiro'
      );
    } else if (tipo === 'obreiros') {
      setAssunto('Reunião Ministerial Mensal de Obreiros e Líderes');
      setCorpoMensagem(
        'Paz do Senhor, estimado(a) {nome} ({cargo})!\n\n' +
        'Convidamos todos os obreiros, diáconos e líderes de departamentos para a nossa Reunião de Alinhamento e Oração no próximo sábado às 08h30 na {igreja}.\n\n' +
        'Alinharemos as escalas de culto e o planejamento para os próximos eventos.\n\n' +
        'Em Cristo,\nLiderança Geral'
      );
    } else if (tipo === 'social') {
      setAssunto('Informativo Diaconal: Cronograma de Distribuição do Auxílio');
      setCorpoMensagem(
        'Olá, irmão(ã) {nome}.\n\n' +
        'A equipe da Ação Social da {igreja} informa que o atendimento diaconal e a entrega das cestas estarão disponíveis nesta quinta-feira das 14h às 17h.\n\n' +
        'Qualquer dúvida, estamos à disposição pelo WhatsApp da secretaria.\n\n' +
        'Que Deus continue abençoando o seu lar!'
      );
    }
  };

  const insertTag = (tag: string) => {
    setCorpoMensagem(prev => prev + ' ' + tag);
  };

  // Preview body with sample substitution
  const sampleMembro = destinatariosAtuais[0] || {
    nomeCompleto: 'João da Silva Santos',
    cargoEclesiastico: 'Presbítero',
  };

  const previewBody = corpoMensagem
    .replace(/{nome}/g, sampleMembro.nomeCompleto)
    .replace(/{cargo}/g, sampleMembro.cargoEclesiastico)
    .replace(/{igreja}/g, 'Comunidade da Fé (Sede Vitória)');

  const handleSendEmails = () => {
    if (!assunto.trim() || !corpoMensagem.trim()) {
      alert('Preencha o assunto e a mensagem antes de disparar.');
      return;
    }

    if (destinatariosAtuais.length === 0) {
      alert('Nenhum destinatário com e-mail cadastrado foi selecionado.');
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      const novaCampanha: CampanhaEmail = {
        id: Date.now(),
        assunto,
        modalidade,
        grupoDestinatarios: modalidade === 'individual' ? 'Envio Individual' : `Grupo: ${grupoDestino}`,
        destinatarioNome: modalidade === 'individual' ? destinatariosAtuais[0]?.nomeCompleto : undefined,
        totalDestinatarios: destinatariosAtuais.length,
        dataEnvio: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        status: 'enviado',
        corpoMensagem
      };

      onAddCampanha(novaCampanha);
      setIsSending(false);
      setSendSuccessMessage(`Disparo concluído com sucesso para ${destinatariosAtuais.length} e-mail(s) verificado(s)!`);
      setAssunto('');
      setCorpoMensagem('');

      setTimeout(() => {
        setSendSuccessMessage(null);
      }, 5000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Alert / Success */}
      {sendSuccessMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-semibold">{sendSuccessMessage}</span>
          </div>
          <button 
            onClick={() => setSendSuccessMessage(null)}
            className="text-emerald-700 font-bold hover:underline cursor-pointer"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Main Grid: Composer on Left / Recipients & History on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Email Composer (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Compositor de Mala Direta Eclesiástica
                </h3>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                {membrosComEmail.length} e-mails válidos na base
              </span>
            </div>

            {/* Mode Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setModalidade('grupo')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  modalidade === 'grupo'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Disparo em Grupo / Segmento</span>
              </button>

              <button
                type="button"
                onClick={() => setModalidade('individual')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  modalidade === 'individual'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Disparo Individual Personalizado</span>
              </button>
            </div>

            {/* Target Selectors */}
            {modalidade === 'grupo' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Selecione o Grupo Alvo no Cadastro de Membros:
                </label>
                <select
                  value={grupoDestino}
                  onChange={(e) => setGrupoDestino(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="todos">Todos os Membros Ativos com E-mail ({membrosComEmail.filter(m => m.status === 'ativo').length} pessoas)</option>
                  <option value="diretoria">Membros da Diretoria Estatutária ({membrosComEmail.filter(m => m.categoria === 'diretoria').length} pessoas)</option>
                  <option value="pastores">Pastores e Ministros ({membrosComEmail.filter(m => m.categoria === 'pastor').length} pessoas)</option>
                  <option value="obreiros">Todos os Obreiros e Pastores ({membrosComEmail.filter(m => m.categoria === 'pastor' || m.categoria === 'obreiro').length} pessoas)</option>
                  <option value="auxilio">Famílias em Auxílio Social Ativo ({membrosComEmail.filter(m => !!m.auxilioSocial).length} pessoas)</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Buscar e Selecionar Membro Específico:
                </label>
                <select
                  value={membroSelecionadoId}
                  onChange={(e) => setMembroSelecionadoId(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="">Selecione o membro...</option>
                  {membrosComEmail.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.nomeCompleto} ({m.cargoEclesiastico}) - {m.email}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Quick Templates Strip */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Modelos Rápidos (Templates Oficiais):
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => applyTemplate('aniversario')}
                  className="px-2.5 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-800 font-semibold rounded-md transition-colors cursor-pointer"
                >
                  🎂 Felicitação de Aniversário
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('santa_ceia')}
                  className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Lembrete Santa Ceia
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('assembleia')}
                  className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Convocação de Assembleia
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('obreiros')}
                  className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Reunião de Obreiros
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('social')}
                  className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Aviso de Ação Social
                </button>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assunto do E-mail *
              </label>
              <input
                type="text"
                placeholder="Ex: Convocação Oficial para Reunião de Obreiros"
                value={assunto}
                onChange={(e) => setAssunto(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-medium"
              />
            </div>

            {/* Dynamic Tags Helper */}
            <div className="flex items-center gap-1.5 text-xs text-slate-600 flex-wrap">
              <span className="text-[11px] font-semibold text-slate-500">Tags dinâmicas:</span>
              <button
                type="button"
                onClick={() => insertTag('{nome}')}
                className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
              >
                + &#123;nome&#125;
              </button>
              <button
                type="button"
                onClick={() => insertTag('{cargo}')}
                className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
              >
                + &#123;cargo&#125;
              </button>
              <button
                type="button"
                onClick={() => insertTag('{igreja}')}
                className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
              >
                + &#123;igreja&#125;
              </button>
            </div>

            {/* Message Body */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Corpo da Mensagem *
              </label>
              <textarea
                rows={8}
                placeholder="Digite a mensagem. As tags serão substituídas individualmente para cada membro..."
                value={corpoMensagem}
                onChange={(e) => setCorpoMensagem(e.target.value)}
                className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-sans leading-relaxed"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isPreviewOpen ? 'Ocultar Pré-visualização' : 'Pré-visualizar E-mail'}</span>
              </button>

              {canSend ? (
                <button
                  type="button"
                  disabled={isSending || destinatariosAtuais.length === 0}
                  onClick={handleSendEmails}
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSending ? 'Processando envio...' : `Disparar para ${destinatariosAtuais.length} Destinatário(s)`}</span>
                </button>
              ) : (
                <div className="px-3.5 py-2 text-xs font-medium text-slate-500 bg-slate-100 rounded-lg border border-slate-200 flex items-center gap-1.5 select-none">
                  <Lock className="w-4 h-4 text-slate-400" />
                  <span>Disparo Restrito ({currentUser?.cargo})</span>
                </div>
              )}
            </div>
          </div>

          {/* Live Preview Panel */}
          {isPreviewOpen && (
            <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                  Pré-visualização do Destinatário ({sampleMembro.nomeCompleto})
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  From: secretaria@comunidadedafe.org.br
                </span>
              </div>
              <div className="space-y-1 text-xs">
                <p><strong>Assunto:</strong> {assunto || '(Sem assunto)'}</p>
                <p><strong>Para:</strong> {sampleMembro.nomeCompleto} &lt;exemplo@membro.com&gt;</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed font-sans">
                {previewBody || 'O corpo da mensagem aparecerá aqui...'}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Recipients List & Campaign History */}
        <div className="space-y-4">
          {/* Target Recipients Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Destinatários Selecionados
              </h4>
              <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                {destinatariosAtuais.length}
              </span>
            </div>

            <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 text-xs">
              {destinatariosAtuais.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-xs">
                  Nenhum destinatário encontrado com os filtros atuais.
                </div>
              ) : (
                destinatariosAtuais.map(m => (
                  <div key={m.id} className="py-2 flex items-center justify-between gap-2">
                    <div className="truncate">
                      <p className="font-semibold text-slate-800 truncate">{m.nomeCompleto}</p>
                      <p className="text-[11px] text-slate-500 truncate">{m.email}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 capitalize shrink-0">
                      {m.cargoEclesiastico}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Campaign History */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Histórico Recente de Disparos
              </h4>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {campanhas.map((camp) => (
                <div key={camp.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between font-semibold text-slate-900">
                    <span className="truncate max-w-[180px]">{camp.assunto}</span>
                    <span className="text-[10px] font-mono text-emerald-700 font-bold">
                      {camp.totalDestinatarios} envios
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{camp.grupoDestinatarios}</span>
                    <span className="font-mono text-[10px]">{camp.dataEnvio}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
