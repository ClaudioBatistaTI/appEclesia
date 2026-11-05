import React, { useState, useRef, useEffect } from 'react';
import { 
  Church, 
  ShieldCheck, 
  LogOut, 
  ChevronDown, 
  UserCheck, 
  KeyRound,
  ShieldAlert,
  Coins,
  Lock
} from 'lucide-react';
import { ActiveModule } from './Sidebar';
import { AuthUser, UserRole } from '../types/auth';
import { ROLE_DEFINITIONS } from '../data/authUsers';

interface HeaderProps {
  activeModule: ActiveModule;
  selectedCongregacaoId: number;
  setSelectedCongregacaoId: (id: number) => void;
  onQuickAction: () => void;
  quickActionLabel: string;
  currentUser: AuthUser;
  onLogout: () => void;
  onOpenRbacModal: () => void;
  onSwitchRole: (role: UserRole) => void;
  onDiretoriaClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  selectedCongregacaoId,
  setSelectedCongregacaoId,
  onQuickAction,
  quickActionLabel,
  currentUser,
  onLogout,
  onOpenRbacModal,
  onSwitchRole,
  onDiretoriaClick,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
  const roleDef = ROLE_DEFINITIONS[currentUser.role];

  // Check if quick action is allowed for current user
  const canPerformQuickAction = () => {
    switch (activeModule) {
      case 'membros':
        return currentUser.permissions.includes('membros:create');
      case 'patrimonio':
        return currentUser.permissions.includes('patrimonio:create');
      case 'email':
        return currentUser.permissions.includes('email:send');
      case 'estudos':
        return currentUser.permissions.includes('estudos:manage');
      case 'eventos':
        return currentUser.permissions.includes('eventos:manage');
      case 'dashboard':
      default:
        return currentUser.permissions.includes('membros:create');
    }
  };

  const availableRoles: { role: UserRole; label: string; desc: string }[] = [
    { role: 'pastor_presidente', label: 'Pr. Carlos Eduardo', desc: 'Pastor Presidente (Admin Master)' },
    { role: 'tesouraria', label: 'Dc. Marcelo', desc: '1º Tesoureiro (Patrimônio & Finanças)' },
    { role: 'secretaria', label: 'Irmã Débora', desc: 'Secretária Geral (Membros & Eventos)' },
    { role: 'obreiro_lider', label: 'Ev. Josué Ribeiro', desc: 'Corpo de Obreiros (Diaconia & Liderança)' },
    { role: 'membro_ebd', label: 'Prof. Marcos Andrade', desc: 'Membro / Professor da EBD' },
  ];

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

      {/* Zone 2: Congregation Selector & RBAC Badge */}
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
            <option value={1}>Kubitschek</option>
            <option value={2}>Recreio dos Olhos</option>
            <option value={3}>São Gabriel</option>
            <option value={4}>São João do Jabuti</option>
          </select>
        </div>

        {/* Dedicated Diretoria Financeiro & Patrimonial Button */}
        <button
          onClick={onDiretoriaClick}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
            currentUser.isDiretoria
              ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100 shadow-2xs'
              : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200/60'
          }`}
          title={currentUser.isDiretoria ? 'Acessar Gestão Financeira & Patrimonial (Liberado para Diretoria)' : 'Exclusivo da Diretoria Estatutária (Pastor e Tesouraria)'}
        >
          <Coins className={`w-3.5 h-3.5 ${currentUser.isDiretoria ? 'text-amber-600' : 'text-slate-400'}`} />
          <span>Financeiro & Patrimônio</span>
          {!currentUser.isDiretoria && <Lock className="w-3 h-3 text-slate-400 ml-0.5" />}
        </button>

        {/* Role Privileges Quick Trigger */}
        <button
          onClick={onOpenRbacModal}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${roleDef.bgBadge} ${roleDef.corBadge} ${roleDef.corTexto} hover:opacity-90`}
          title="Clique para ver a Matriz de Permissões deste cargo"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{currentUser.cargo}</span>
        </button>
      </div>

      {/* Zone 3: Primary Action & User Profile Dropdown */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Dynamic Action Button (disabled or hidden if role doesn't have permission) */}
        {canPerformQuickAction() ? (
          <button
            onClick={onQuickAction}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg shadow-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
          >
            <span>{quickActionLabel}</span>
          </button>
        ) : (
          <div
            className="px-3 py-1.5 text-[11px] font-medium text-slate-400 bg-slate-100 rounded-lg border border-slate-200/80 flex items-center gap-1.5 select-none"
            title="Ação restrita a cargos com permissão de escrita"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Apenas Consulta</span>
          </div>
        )}

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* User Profile Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer select-none"
            aria-expanded={isProfileMenuOpen}
            aria-haspopup="true"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-xs ${
              currentUser.role === 'pastor_presidente' ? 'bg-blue-600' :
              currentUser.role === 'tesouraria' ? 'bg-amber-600' :
              currentUser.role === 'secretaria' ? 'bg-emerald-600' :
              currentUser.role === 'obreiro_lider' ? 'bg-purple-600' :
              'bg-slate-600'
            }`}>
              {currentUser.avatarInitials}
            </div>

            <div className="hidden xl:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-900 leading-tight">
                {currentUser.nome.split(' ')[0]} {currentUser.nome.split(' ')[1] || ''}
              </span>
              <span className="text-[10px] text-slate-500 leading-none">
                {currentUser.cargo}
              </span>
            </div>

            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Dropdown Menu */}
          {isProfileMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* User details header */}
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900 leading-tight">
                  {currentUser.nome}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {currentUser.email}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${roleDef.bgBadge} ${roleDef.corTexto}`}>
                    <ShieldCheck className="w-3 h-3" />
                    {roleDef.nomeExibicao.split(' (')[0]}
                  </span>
                </div>
              </div>

              {/* Fast Role Switcher */}
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">
                  Alternar Cargo (Demonstração RBAC)
                </p>
                <div className="space-y-1">
                  {availableRoles.map((r) => {
                    const isSelected = r.role === currentUser.role;
                    return (
                      <button
                        key={r.role}
                        onClick={() => {
                          onSwitchRole(r.role);
                          setIsProfileMenuOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 text-blue-700 font-bold'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="truncate">
                          <span className="block truncate">{r.label}</span>
                          <span className="block text-[10px] text-slate-400 font-normal truncate">
                            {r.desc}
                          </span>
                        </div>
                        {isSelected && <UserCheck className="w-4 h-4 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Links and Actions */}
              <div className="px-1 py-1">
                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    onOpenRbacModal();
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 cursor-pointer"
                >
                  <KeyRound className="w-4 h-4 text-slate-400" />
                  <span>Ver Matriz de Permissões</span>
                </button>

                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 cursor-pointer font-medium"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Sair do Sistema (Logout)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
