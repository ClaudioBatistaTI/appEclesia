import React, { useState } from 'react';
import { 
  Users, 
  Package, 
  Calendar, 
  Mail, 
  HeartHandshake, 
  Wrench, 
  ArrowRight, 
  PlusCircle, 
  LayoutDashboard, 
  Cake, 
  Sparkles,
  Clock,
  Bell
} from 'lucide-react';
import { Membro, BemPatrimonial, EventoIgreja, CampanhaEmail } from '../types';
import { ActiveModule } from './Sidebar';
import { LembretesAniversariantesTab } from './LembretesAniversariantesTab';

interface DashboardModuleProps {
  membros: Membro[];
  patrimonio: BemPatrimonial[];
  eventos: EventoIgreja[];
  campanhas: CampanhaEmail[];
  setActiveModule: (module: ActiveModule) => void;
  onOpenNovoMembro: () => void;
  onOpenNovoPatrimonio: () => void;
  onParabenizarEmail?: (membro: Membro) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  membros,
  patrimonio,
  eventos,
  campanhas,
  setActiveModule,
  onOpenNovoMembro,
  onOpenNovoPatrimonio,
  onParabenizarEmail,
}) => {
  const [dashboardTab, setDashboardTab] = useState<'visao_geral' | 'lembretes_aniversarios'>('visao_geral');

  // Calculations
  const totalMembrosAtivos = membros.filter(m => m.status === 'ativo').length;
  const totalLideranca = membros.filter(m => m.categoria === 'pastor' || m.categoria === 'diretoria' || m.categoria === 'obreiro').length;
  const totalDiretoria = membros.filter(m => m.categoria === 'diretoria').length;
  const membrosEmAuxilio = membros.filter(m => m.auxilioSocial && m.auxilioSocial.status === 'ativo').length;

  const valorTotalPatrimonio = patrimonio.reduce((acc, item) => acc + item.valorAquisicao, 0);
  const itensEmManutencao = patrimonio.filter(item => item.status === 'em_manutencao').length;
  const totalAtivosBens = patrimonio.filter(item => item.status === 'ativo').length;

  const totalEmailsEnviados = campanhas.reduce((acc, c) => acc + c.totalDestinatarios, 0);

  // November birthdays count (month 10 in 0-indexed JS date)
  const aniversariantesNovembro = membros.filter(m => {
    if (!m.dataNascimento) return false;
    const parts = m.dataNascimento.split('-');
    return parseInt(parts[1], 10) === 11;
  });

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-900 rounded-xl p-6 text-white border border-blue-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-widest text-blue-300">
              Painel de Controle Eclesiástico
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-xs text-blue-200">Sede Vitória & Congregações</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
            Paz do Senhor, Pr. Carlos Eduardo
          </h2>
          <p className="text-xs text-slate-300 max-w-xl">
            Sistema com 100% de conformidade estatutária, controle de membros e bens patrimoniais integrados à mala direta e estudos teológicos.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onOpenNovoMembro}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Cadastrar Membro</span>
          </button>
          <button
            onClick={onOpenNovoPatrimonio}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Tobar Patrimônio</span>
          </button>
          <button
            onClick={() => setActiveModule('email')}
            className="px-3 py-2 bg-blue-950/80 hover:bg-blue-900 text-blue-200 text-xs font-semibold rounded-lg border border-blue-800/60 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Disparar Mala Direta</span>
          </button>
        </div>
      </div>

      {/* Dashboard Sub-Tabs Switcher */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setDashboardTab('visao_geral')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${
              dashboardTab === 'visao_geral'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Visão Geral & Indicadores</span>
          </button>

          <button
            onClick={() => setDashboardTab('lembretes_aniversarios')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${
              dashboardTab === 'lembretes_aniversarios'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cake className="w-4 h-4 text-amber-500" />
            <span>Lembretes & Aniversariantes</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              dashboardTab === 'lembretes_aniversarios'
                ? 'bg-blue-700 text-white'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {aniversariantesNovembro.length} este mês
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-mono">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Novembro / 2026</span>
        </div>
      </div>

      {/* CONTENT TAB 1: VISÃO GERAL */}
      {dashboardTab === 'visao_geral' && (
        <div className="space-y-6">
          {/* Primary KPI Grid (6 metrics, no pills, clean typography) */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {/* KPI 1: Membros */}
            <div 
              onClick={() => setActiveModule('membros')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">Membros Ativos</span>
                <Users className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {totalMembrosAtivos}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {totalLideranca} líderes e obreiros
              </div>
            </div>

            {/* KPI 2: Diretoria */}
            <div 
              onClick={() => setActiveModule('membros')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">Diretoria Estatutária</span>
                <Users className="w-4 h-4 text-slate-700 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {totalDiretoria}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Mandato 2025–2028 ativo
              </div>
            </div>

            {/* KPI 3: Patrimônio Total */}
            <div 
              onClick={() => setActiveModule('patrimonio')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">Patrimônio Total</span>
                <Package className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(valorTotalPatrimonio)}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {totalAtivosBens} bens inventariados
              </div>
            </div>

            {/* KPI 4: Manutenção */}
            <div 
              onClick={() => setActiveModule('patrimonio')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">Em Manutenção</span>
                <Wrench className="w-4 h-4 text-amber-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-amber-700 font-mono tabular-nums">
                {itensEmManutencao}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Reparo preventivo/corretivo
              </div>
            </div>

            {/* KPI 5: Eventos */}
            <div 
              onClick={() => setActiveModule('eventos')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">Eventos do Mês</span>
                <Calendar className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {eventos.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Cultos e assembleias
              </div>
            </div>

            {/* KPI 6: Mala Direta */}
            <div 
              onClick={() => setActiveModule('email')}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition-all cursor-pointer shadow-xs group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">E-mails Disparados</span>
                <Mail className="w-4 h-4 text-slate-700 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {totalEmailsEnviados}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {campanhas.length} campanhas enviadas
              </div>
            </div>
          </div>

          {/* Special Quick Widget: Aniversariantes & Lembretes Snapshot */}
          <div className="p-4 bg-gradient-to-r from-blue-50/80 via-white to-amber-50/50 rounded-xl border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Cake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {aniversariantesNovembro.length} Aniversariantes no Mês de Novembro
                </h4>
                <p className="text-[11px] text-slate-600">
                  Acompanhe aniversariantes do dia, envie mensagens fraternas e monitore prazos estatutários.
                </p>
              </div>
            </div>

            <button
              onClick={() => setDashboardTab('lembretes_aniversarios')}
              className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-center shrink-0 shadow-xs"
            >
              <span>Ver Todos os Lembretes & Aniversariantes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Two Column Layout: Attention Hub & Upcoming Calendar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Social Aid & Medical Attention Alerts (Confidential) */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Ação Social & Triagem Médica
                  </h3>
                </div>
                <span className="text-xs text-slate-500">
                  {membrosEmAuxilio} assistidos
                </span>
              </div>

              <p className="text-xs text-slate-600">
                Acompanhamento de membros em situação de vulnerabilidade e histórico confidencial de saúde (LGPD):
              </p>

              <div className="space-y-3">
                {membros
                  .filter(m => m.auxilioSocial || (m.fichaMedica && m.fichaMedica.pcd))
                  .map((m) => (
                    <div key={m.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center justify-between font-semibold text-slate-900">
                        <span>{m.nomeCompleto}</span>
                        <span className="font-mono text-[10px] text-slate-600">{m.ideIgreja}</span>
                      </div>
                      {m.auxilioSocial && (
                        <div className="text-slate-600">
                          <span className="font-medium text-slate-800">Auxílio: </span>
                          {m.auxilioSocial.descricao} ({new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(m.auxilioSocial.valorEstimado)})
                        </div>
                      )}
                      {m.fichaMedica?.doencasCronicas && (
                        <div className="text-rose-700 text-[11px]">
                          <span className="font-medium">Condição Médica: </span>
                          {m.fichaMedica.doencasCronicas}
                        </div>
                      )}
                      {m.fichaMedica?.contatoEmergenciaNome && (
                        <div className="text-slate-500 text-[10px]">
                          Emergência: {m.fichaMedica.contatoEmergenciaNome} ({m.fichaMedica.contatoEmergenciaTelefone})
                        </div>
                      )}
                    </div>
                  ))}
              </div>

              <button
                onClick={() => setActiveModule('membros')}
                className="w-full text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center justify-center gap-1 pt-2 cursor-pointer"
              >
                <span>Ver todos os cadastros com ficha médica</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Center/Right Column: Upcoming Events & Assets In Maintenance */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Events Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Próximos Eventos & Cultos Oficiais
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveModule('eventos')}
                    className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Agenda Completa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {eventos.slice(0, 3).map((evento) => (
                    <div key={evento.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-slate-900">{evento.titulo}</span>
                          <span className="text-slate-500">·</span>
                          <span className="text-blue-700 font-medium">{evento.tipoEvento}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Local: {evento.localEvento} {evento.preletor ? `· Preletor: ${evento.preletor}` : ''}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-semibold text-slate-800 block">
                          {new Date(evento.dataHoraInicio).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {new Date(evento.dataHoraInicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Patrimony Summary */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-slate-800" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Destaques do Patrimônio & Tombamentos Recentes
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveModule('patrimonio')}
                    className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Gerenciar Bens</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {patrimonio.slice(0, 4).map((item) => (
                    <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 text-xs flex justify-between items-start gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-blue-700 font-semibold">
                          <span>{item.codigoTombamento}</span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-600">{item.categoria}</span>
                        </div>
                        <p className="font-semibold text-slate-900 line-clamp-1">{item.descricao}</p>
                        <p className="text-[11px] text-slate-500">{item.localizacaoSala}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono font-bold text-slate-900 block">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.valorAquisicao)}
                        </span>
                        <span className={`text-[10px] font-medium ${
                          item.status === 'ativo' ? 'text-emerald-700' : 'text-amber-700'
                        }`}>
                          {item.status === 'ativo' ? 'Ativo' : 'Em Manutenção'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT TAB 2: LEMBRETES E ANIVERSARIANTES (NOVO REQUISITO) */}
      {dashboardTab === 'lembretes_aniversarios' && (
        <LembretesAniversariantesTab
          membros={membros}
          eventos={eventos}
          onParabenizarEmail={(membro) => {
            if (onParabenizarEmail) {
              onParabenizarEmail(membro);
            } else {
              setActiveModule('email');
            }
          }}
        />
      )}
    </div>
  );
};
