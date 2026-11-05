import React from 'react';
import { Church, ShieldCheck } from 'lucide-react';
import { ActiveModule } from './Sidebar';

interface HeaderProps {
  activeModule: ActiveModule;
  selectedCongregacaoId: number;
  setSelectedCongregacaoId: (id: number) => void;
  onQuickAction: () => void;
  quickActionLabel: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  selectedCongregacaoId,
  setSelectedCongregacaoId,
  onQuickAction,
  quickActionLabel
}) => {
  const moduleNames: Record<ActiveModule, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Painel Geral & Indicadores',
      subtitle: 'Visão consolidada de membros, patrimônio, eventos e avisos'
    },
    membros: {
      title: 'Controle de Membros & Liderança',
      subtitle: 'Pastores, Obreiros, Diretoria Estatutária, Ficha Médica e Auxílio Social'
    },
    patrimonio: {
      title: 'Gestão Patrimonial & Ativos',
      subtitle: 'Dashboard com métricas contábeis, controle de tombamento e CRUD de bens'
    },
    eventos: {
      title: 'Eventos & Organização',
      subtitle: 'Sedes, congregações, departamentos ministeriais e agenda eclesiástica'
    },
    email: {
      title: 'Disparador de E-mails & Mala Direta',
      subtitle: 'Envio individual ou em massa com busca automática no cadastro de membros'
    },
    estudos: {
      title: 'Área de Estudos Eclesiásticos & Teológicos',
      subtitle: 'Biblioteca teológica, homilética, lições da EBD e devocionais'
    },
    docs: {
      title: 'Documentação Técnica & UML',
      subtitle: 'README, Requisitos, Diagramas UML, TODO e Código Apache/PHP/MySQL'
    }
  };

  const current = moduleNames[activeModule];

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-6 shrink-0 shadow-xs">
      {/* Zone 1: Contextual Title & Breadcrumbs */}
      <div className="flex flex-col min-w-0">
        <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none truncate">
          {current.title}
        </h1>
        <p className="text-xs text-slate-500 mt-1 truncate">
          {current.subtitle}
        </p>
      </div>

      {/* Zone 2: Congregation Selector & Organization Context */}
      <div className="hidden lg:flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200/80 text-xs">
          <Church className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-slate-500 font-medium">Congregação:</span>
          <select
            value={selectedCongregacaoId}
            onChange={(e) => setSelectedCongregacaoId(Number(e.target.value))}
            aria-label="Selecionar congregação ativa"
            className="bg-transparent font-semibold text-slate-800 focus:outline-hidden cursor-pointer"
          >
            <option value={1}>Sede Vitória (Central)</option>
            <option value={2}>Congr. Esperança (Vila Velha)</option>
          </select>
        </div>

        <div className="text-xs text-slate-600 font-mono tabular-nums">
          {new Date().toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
        </div>
      </div>

      {/* Zone 3: Primary Action & User Profile */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onQuickAction}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg shadow-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
        >
          <span>{quickActionLabel}</span>
        </button>

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        <div className="flex items-center gap-2 pl-1">
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs ring-2 ring-slate-100">
            PR
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-900 leading-tight">
              Pr. Carlos Eduardo
            </span>
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Pastor Presidente
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
