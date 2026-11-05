import React, { useState, useEffect } from 'react';
import { 
  Cake, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Printer, 
  Mail, 
  MessageCircle, 
  Check, 
  Trash2, 
  Search, 
  Filter, 
  Sparkles,
  Bell,
  X
} from 'lucide-react';
import { Membro, EventoIgreja } from '../types';

export interface LembreteManual {
  id: number;
  titulo: string;
  categoria: 'Evento' | 'Estatutário' | 'Patrimônio' | 'Diaconia';
  dataLimite: string;
  concluido: boolean;
  descricao?: string;
}

interface LembretesAniversariantesTabProps {
  membros: Membro[];
  eventos: EventoIgreja[];
  onParabenizarEmail: (membro: Membro) => void;
}

const INITIAL_LEMBRETES: LembreteManual[] = [
  {
    id: 1,
    titulo: 'Revisão Técnica do Ar Condicionado Split (Templo Principal)',
    categoria: 'Patrimônio',
    dataLimite: '2026-11-10',
    concluido: false,
    descricao: 'Manutenção do compressor e reposição de gás refrigerante.'
  },
  {
    id: 2,
    titulo: 'Edital e Balancete da Assembleia Geral da Diretoria',
    categoria: 'Estatutário',
    dataLimite: '2026-11-12',
    concluido: false,
    descricao: 'Fixar no mural e enviar balancete para apreciação do Conselho Fiscal.'
  },
  {
    id: 3,
    titulo: 'Preparação dos Elementos da Santa Ceia (Pão sem glúten e cálices)',
    categoria: 'Diaconia',
    dataLimite: '2026-11-07',
    concluido: false,
    descricao: 'Separar bandeja reservada para membros celíacos.'
  }
];

export const LembretesAniversariantesTab: React.FC<LembretesAniversariantesTabProps> = ({
  membros,
  eventos,
  onParabenizarEmail,
}) => {
  // Current simulated system date: November 2026
  const hoje = new Date(2026, 10, 5); // 05 de Novembro de 2026
  const mesAtualIndex = hoje.getMonth(); // 10 = Novembro

  const [filtroMes, setFiltroMes] = useState<number | 'todos'>(mesAtualIndex);
  const [filtroPeriodo, setFiltroPeriodo] = useState<'este_mes' | 'proximos_7' | 'todos'>('este_mes');
  const [buscaNome, setBuscaNome] = useState('');
  const [isNovoLembreteModalOpen, setIsNovoLembreteModalOpen] = useState(false);

  // Reminders state with localStorage persistence
  const [lembretes, setLembretes] = useState<LembreteManual[]>(() => {
    const saved = localStorage.getItem('eclesiagest_lembretes');
    return saved ? JSON.parse(saved) : INITIAL_LEMBRETES;
  });

  useEffect(() => {
    localStorage.setItem('eclesiagest_lembretes', JSON.stringify(lembretes));
  }, [lembretes]);

  // New Reminder Form
  const [novoLembreteForm, setNovoLembreteForm] = useState<Partial<LembreteManual>>({
    categoria: 'Evento',
    dataLimite: new Date(2026, 10, 10).toISOString().slice(0, 10),
    concluido: false
  });

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Process and extract birthdays from members list
  const aniversariantesCalculados = membros
    .filter(m => m.dataNascimento && m.status === 'ativo')
    .map(m => {
      const parts = m.dataNascimento.split('-');
      const anoNasc = parseInt(parts[0], 10);
      const mesNasc = parseInt(parts[1], 10) - 1; // 0-indexed
      const diaNasc = parseInt(parts[2], 10);

      // Data de aniversário no ano atual
      const dataAnivEsteAno = new Date(hoje.getFullYear(), mesNasc, diaNasc);
      
      // Idade completada este ano
      const idade = hoje.getFullYear() - anoNasc;

      // Dias restantes até o aniversário no ano corrente
      const diffMs = dataAnivEsteAno.getTime() - hoje.getTime();
      const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      const isHoje = diffDias === 0;
      const isEstaSemana = diffDias >= 0 && diffDias <= 7;
      const isEsteMes = mesNasc === mesAtualIndex;

      return {
        membro: m,
        dia: diaNasc,
        mesIndex: mesNasc,
        mesNome: meses[mesNasc],
        idade,
        diffDias,
        isHoje,
        isEstaSemana,
        isEsteMes,
        dataAnivEsteAno
      };
    })
    .sort((a, b) => {
      // Ordena por mês e depois por dia
      if (a.mesIndex !== b.mesIndex) {
        return a.mesIndex - b.mesIndex;
      }
      return a.dia - b.dia;
    });

  // Filter birthdays
  const aniversariantesFiltrados = aniversariantesCalculados.filter(item => {
    const matchesBusca = item.membro.nomeCompleto.toLowerCase().includes(buscaNome.toLowerCase()) ||
      item.membro.cargoEclesiastico.toLowerCase().includes(buscaNome.toLowerCase());

    if (!matchesBusca) return false;

    if (filtroPeriodo === 'proximos_7') {
      return item.isEstaSemana;
    }

    if (filtroMes !== 'todos') {
      return item.mesIndex === filtroMes;
    }

    return true;
  });

  // Calculate upcoming events with expiration/due status
  const eventosComVencimento = eventos
    .map(evt => {
      const dataEvt = new Date(evt.dataHoraInicio);
      const diffMs = dataEvt.getTime() - hoje.getTime();
      const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      let urgencia: 'critica' | 'atencao' | 'planejado' | 'passado' = 'planejado';
      let textoPrazo = '';

      if (diffDias < 0) {
        urgencia = 'passado';
        textoPrazo = 'Evento já realizado';
      } else if (diffDias === 0) {
        urgencia = 'critica';
        textoPrazo = 'Acontece Hoje!';
      } else if (diffDias <= 3) {
        urgencia = 'critica';
        textoPrazo = `Vence em ${diffDias} ${diffDias === 1 ? 'dia' : 'dias'}`;
      } else if (diffDias <= 7) {
        urgencia = 'atencao';
        textoPrazo = `Em ${diffDias} dias (esta semana)`;
      } else {
        urgencia = 'planejado';
        textoPrazo = `Em ${diffDias} dias`;
      }

      // Requisitos regimentais associados
      let prazoRegimental = '';
      if (evt.tipoEvento === 'Assembleia Geral') {
        prazoRegimental = 'Prazo regimental: Edital e balancete devem estar fixados e entregues à Diretoria.';
      } else if (evt.tipoEvento === 'Santa Ceia') {
        prazoRegimental = 'Prazo regimental: Escala diaconal e conferência dos cálices e pães sem glúten.';
      } else if (evt.tipoEvento === 'Conferência') {
        prazoRegimental = 'Prazo ministerial: Recepção do preletor convidado e confirmação de som e mídia.';
      }

      return {
        evento: evt,
        dataEvt,
        diffDias,
        urgencia,
        textoPrazo,
        prazoRegimental
      };
    })
    .sort((a, b) => a.diffDias - b.diffDias);

  const toggleConcluirLembrete = (id: number) => {
    setLembretes(prev => prev.map(l => l.id === id ? { ...l, concluido: !l.concluido } : l));
  };

  const handleDeleteLembrete = (id: number) => {
    setLembretes(prev => prev.filter(l => l.id !== id));
  };

  const handleSaveNovoLembrete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoLembreteForm.titulo || !novoLembreteForm.dataLimite) {
      alert('Título e data limite são obrigatórios.');
      return;
    }

    const payload: LembreteManual = {
      id: Date.now(),
      titulo: novoLembreteForm.titulo || '',
      categoria: (novoLembreteForm.categoria as any) || 'Evento',
      dataLimite: novoLembreteForm.dataLimite || new Date().toISOString().slice(0, 10),
      concluido: false,
      descricao: novoLembreteForm.descricao || ''
    };

    setLembretes(prev => [payload, ...prev]);
    setIsNovoLembreteModalOpen(false);
    setNovoLembreteForm({
      categoria: 'Evento',
      dataLimite: new Date(2026, 10, 10).toISOString().slice(0, 10),
      concluido: false
    });
  };

  const aniversariantesHoje = aniversariantesCalculados.filter(item => item.isHoje);
  const aniversariantesEsteMesCount = aniversariantesCalculados.filter(item => item.isEsteMes).length;
  const eventosUrgentesCount = eventosComVencimento.filter(item => item.urgencia === 'critica' || item.urgencia === 'atencao').length;

  return (
    <div className="space-y-6">
      {/* Top Indicators Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Aniversariantes de Hoje */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Aniversariante(s) de Hoje
            </span>
            <div className="text-2xl font-bold text-slate-900 font-mono mt-0.5">
              {aniversariantesHoje.length > 0 ? (
                <span className="text-blue-700 flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  {aniversariantesHoje.length} Celebrando Hoje
                </span>
              ) : (
                <span className="text-slate-400 text-base font-normal">Nenhum no dia de hoje</span>
              )}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
            <Cake className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: Aniversariantes do Mês Atual */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Aniversários em Novembro
            </span>
            <div className="text-2xl font-bold text-slate-900 font-mono mt-0.5">
              {aniversariantesEsteMesCount} Membros
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Prazos e Vencimentos Críticos */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Eventos com Vencimento Próximo
            </span>
            <div className="text-2xl font-bold text-amber-700 font-mono mt-0.5">
              {eventosUrgentesCount} Atividades
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Two Column Layout: Left Column = Birthdays / Right Column = Event Due Dates & Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: ANIVERSARIANTES EXTRAÍDOS AUTOMATICAMENTE (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Cake className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">
                  Rol de Aniversariantes da Igreja
                </h3>
                <p className="text-[11px] text-slate-500">
                  Extraído diretamente da base cadastral de membros ativos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                title="Imprimir Mural de Aniversariantes"
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>Imprimir Mural</span>
              </button>
            </div>
          </div>

          {/* Search & Month Filter Toolbar */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar aniversariante por nome ou cargo..."
                  value={buscaNome}
                  onChange={(e) => setBuscaNome(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-600 text-slate-800"
                />
              </div>

              {/* Quick Period Buttons */}
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-xs">
                <button
                  onClick={() => {
                    setFiltroPeriodo('este_mes');
                    setFiltroMes(mesAtualIndex);
                  }}
                  className={`px-2.5 py-1 rounded font-medium cursor-pointer ${
                    filtroPeriodo === 'este_mes' && filtroMes === mesAtualIndex
                      ? 'bg-white text-blue-700 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Este Mês
                </button>
                <button
                  onClick={() => {
                    setFiltroPeriodo('proximos_7');
                    setFiltroMes('todos');
                  }}
                  className={`px-2.5 py-1 rounded font-medium cursor-pointer ${
                    filtroPeriodo === 'proximos_7'
                      ? 'bg-white text-blue-700 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Próximos 7 Dias
                </button>
                <button
                  onClick={() => {
                    setFiltroPeriodo('todos');
                    setFiltroMes('todos');
                  }}
                  className={`px-2.5 py-1 rounded font-medium cursor-pointer ${
                    filtroPeriodo === 'todos' && filtroMes === 'todos'
                      ? 'bg-white text-blue-700 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Todos
                </button>
              </div>
            </div>

            {/* Months Selector Strip */}
            <div className="flex items-center gap-1 overflow-x-auto py-1">
              {meses.map((mesNome, idx) => (
                <button
                  key={mesNome}
                  onClick={() => {
                    setFiltroMes(idx);
                    setFiltroPeriodo('este_mes');
                  }}
                  className={`px-2 py-1 text-[11px] rounded font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filtroMes === idx
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {mesNome.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Birthday List */}
          <div className="space-y-2.5 max-h-[58vh] overflow-y-auto pr-1">
            {aniversariantesFiltrados.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl space-y-1">
                <Cake className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="font-semibold text-slate-700">Nenhum aniversariante encontrado</p>
                <p className="text-[11px] text-slate-400">Verifique o filtro de mês ou nome pesquisado.</p>
              </div>
            ) : (
              aniversariantesFiltrados.map((item) => {
                const { membro, dia, mesNome, idade, isHoje, isEstaSemana } = item;
                const cleanPhone = (membro.whatsapp || membro.telefone || '').replace(/\D/g, '');
                const waMessage = encodeURIComponent(
                  `A paz do Senhor, querido(a) ${membro.nomeCompleto}! Toda a liderança e família da Comunidade da Fé celebra com muita alegria o seu aniversário hoje. Que o Senhor derrame ricas bênçãos de graça, paz e saúde sobre a sua vida!`
                );

                return (
                  <div
                    key={membro.id}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isHoje
                        ? 'bg-gradient-to-r from-blue-50 via-amber-50/50 to-white border-blue-400 shadow-xs ring-1 ring-blue-300'
                        : isEstaSemana
                        ? 'bg-blue-50/40 border-blue-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Day Badge */}
                      <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 border ${
                        isHoje
                          ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                          : 'bg-slate-100 text-slate-800 border-slate-200'
                      }`}>
                        <span className="text-base font-black font-mono leading-none">{dia}</span>
                        <span className="text-[9px] uppercase font-bold tracking-wider leading-none mt-0.5">
                          {mesNome.slice(0, 3)}
                        </span>
                      </div>

                      {/* Member Info */}
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-xs font-bold text-slate-900 leading-tight truncate">
                            {membro.nomeCompleto}
                          </h4>
                          {isHoje && (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Sparkles className="w-3 h-3 text-amber-600" />
                              Hoje!
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-slate-600 flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-blue-700">{membro.cargoEclesiastico}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500 font-mono text-[10px]">IDE: {membro.ideIgreja}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-700 font-medium font-mono text-[10px]">Completa {idade} anos</span>
                        </div>

                        <div className="text-[10px] text-slate-400 truncate">
                          {membro.whatsapp || membro.telefone || 'Sem telefone'} {membro.email ? `· ${membro.email}` : ''}
                        </div>
                      </div>
                    </div>

                    {/* Quick Congratulation Actions */}
                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {cleanPhone && (
                        <a
                          href={`https://api.whatsapp.com/send?phone=55${cleanPhone}&text=${waMessage}`}
                          target="_blank"
                          rel="noreferrer"
                          title="Enviar Parabéns pelo WhatsApp"
                          className="px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="hidden sm:inline">WhatsApp</span>
                        </a>
                      )}

                      {membro.email && (
                        <button
                          onClick={() => onParabenizarEmail(membro)}
                          title="Disparar E-mail de Felicitação"
                          className="px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Mail className="w-3.5 h-3.5 text-blue-600" />
                          <span className="hidden sm:inline">E-mail</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: LEMBRETES DE VENCIMENTOS E PRAZOS DE EVENTOS (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Box 1: Event Deadlines & Expirations */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    Vencimentos de Prazos de Eventos
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Controle de prazos de preparação para cultos e assembleias
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {eventosComVencimento.map((item) => {
                const { evento, urgencia, textoPrazo, prazoRegimental } = item;
                return (
                  <div
                    key={evento.id}
                    className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                      urgencia === 'critica'
                        ? 'bg-rose-50/60 border-rose-300'
                        : urgencia === 'atencao'
                        ? 'bg-amber-50/60 border-amber-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-slate-900 leading-tight">
                        {evento.titulo}
                      </span>
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded whitespace-nowrap ${
                        urgencia === 'critica'
                          ? 'bg-rose-600 text-white'
                          : urgencia === 'atencao'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}>
                        {textoPrazo}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-600 flex items-center justify-between font-mono">
                      <span>Data: {new Date(evento.dataHoraInicio).toLocaleDateString('pt-BR')} às {new Date(evento.dataHoraInicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="capitalize text-slate-500">{evento.tipoEvento}</span>
                    </div>

                    {prazoRegimental && (
                      <p className="text-[10px] text-slate-600 italic border-t border-slate-200/60 pt-1">
                        ⚠ {prazoRegimental}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Box 2: Church Administrative & Technical Reminders */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900 leading-tight">
                  Lembretes Ministeriais & Patrimônio
                </h3>
              </div>
              <button
                onClick={() => setIsNovoLembreteModalOpen(true)}
                className="px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar</span>
              </button>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {lembretes.map((l) => (
                <div
                  key={l.id}
                  className={`p-3 rounded-lg border text-xs flex items-start justify-between gap-3 transition-all ${
                    l.concluido
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={l.concluido}
                      onChange={() => toggleConcluirLembrete(l.id)}
                      className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <p className={`font-semibold text-slate-900 leading-tight ${l.concluido ? 'line-through text-slate-400' : ''}`}>
                        {l.titulo}
                      </p>
                      {l.descricao && (
                        <p className="text-[11px] text-slate-500 leading-snug">{l.descricao}</p>
                      )}
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono pt-1">
                        <span className="font-semibold text-blue-700">{l.categoria}</span>
                        <span>·</span>
                        <span>Vence em: {new Date(l.dataLimite).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteLembrete(l.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Novo Lembrete Ministerial */}
      {isNovoLembreteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Criar Lembrete Ministerial
                </h3>
              </div>
              <button
                onClick={() => setIsNovoLembreteModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNovoLembrete} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título do Lembrete *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Prestação de Contas Trimestral"
                  value={novoLembreteForm.titulo || ''}
                  onChange={(e) => setNovoLembreteForm({ ...novoLembreteForm, titulo: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoria
                  </label>
                  <select
                    value={novoLembreteForm.categoria || 'Evento'}
                    onChange={(e) => setNovoLembreteForm({ ...novoLembreteForm, categoria: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="Evento">Evento / Liturgia</option>
                    <option value="Estatutário">Estatutário / Diretoria</option>
                    <option value="Patrimônio">Patrimônio / Manutenção</option>
                    <option value="Diaconia">Diaconia / Ação Social</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Data Limite *
                  </label>
                  <input
                    type="date"
                    required
                    value={novoLembreteForm.dataLimite || ''}
                    onChange={(e) => setNovoLembreteForm({ ...novoLembreteForm, dataLimite: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detalhes Adicionais
                </label>
                <textarea
                  rows={2}
                  placeholder="Orientações e pendências específicas..."
                  value={novoLembreteForm.descricao || ''}
                  onChange={(e) => setNovoLembreteForm({ ...novoLembreteForm, descricao: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNovoLembreteModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Salvar Lembrete</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
