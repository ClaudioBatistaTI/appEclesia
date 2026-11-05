import React from 'react';
import { 
  Users, 
  Package, 
  Calendar, 
  Mail, 
  BookOpen, 
  FileText, 
  LayoutDashboard,
  Church,
  Server,
  Lock,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Coins
} from 'lucide-react';
import { AuthUser, UserRole } from '../types/auth';
import { ROLE_DEFINITIONS } from '../data/authUsers';

export type ActiveModule = 
  | 'dashboard' 
  | 'membros' 
  | 'patrimonio' 
  | 'eventos' 
  | 'email' 
  | 'estudos' 
  | 'docs';

interface SidebarProps {
  activeModule: ActiveModule;
  setActiveModule: (module: ActiveModule) => void;
  currentUser: AuthUser;
  onLogout: () => void;
  onOpenRbacModal: () => void;
  onDiretoriaClick: () => void;
  membrosCount: number;
  patrimonioCount: number;
  eventosCount: number;
  estudosCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  setActiveModule,
  currentUser,
  onLogout,
  onOpenRbacModal,
  onDiretoriaClick,
  membrosCount,
  patrimonioCount,
  eventosCount,
  estudosCount,
}) => {
  const roleDef = ROLE_DEFINITIONS[currentUser.role];

  // Standard modules (patrimonio is accessed exclusively via the dedicated Diretoria button below)
  const menuItems = [
    {
      id: 'dashboard' as ActiveModule,
      label: 'Visão Geral',
      icon: LayoutDashboard,
      badge: null,
      requiredModule: 'dashboard'
    },
    {
      id: 'membros' as ActiveModule,
      label: 'Membros & Liderança',
      icon: Users,
      badge: membrosCount,
      requiredModule: 'membros'
    },
    {
      id: 'eventos' as ActiveModule,
      label: 'Eventos & Organização',
      icon: Calendar,
      badge: eventosCount,
      requiredModule: 'eventos'
    },
    {
      id: 'email' as ActiveModule,
      label: 'Disparador de E-mails',
      icon: Mail,
      badge: 'Mala Direta',
      requiredModule: 'email'
    },
    {
      id: 'estudos' as ActiveModule,
      label: 'Estudos Teológicos',
      icon: BookOpen,
      badge: estudosCount,
      requiredModule: 'estudos'
    },
    {
      id: 'docs' as ActiveModule,
      label: 'Documentação & UML',
      icon: FileText,
      badge: 'Apache/PHP',
      requiredModule: 'docs'
    }
  ];

  const isModuleAllowed = (moduleId: string) => {
    return roleDef.modulosPermitidos.includes(moduleId);
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 border-r border-slate-800 flex flex-col shrink-0 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-5 border-b border-slate-800/80 gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <Church className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-base font-bold text-white tracking-tight leading-tight">
            EclésiaGest
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            Gestão Eclesiástica & Patrimônio
          </span>
        </div>
      </div>

      {/* Navigation Links with RBAC checks */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="flex items-center justify-between px-3 pb-2 text-[11px] font-semibold text-slate-400 tracking-wider">
          <span>MÓDULOS DISPONÍVEIS</span>
          <button
            onClick={onOpenRbacModal}
            title="Ver matriz de permissões"
            className="text-[10px] text-blue-400 hover:text-blue-300 font-normal hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>Regras RBAC</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Regular Menu Items */}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const allowed = isModuleAllowed(item.requiredModule);
          const isActive = activeModule === item.id;

          if (!allowed) {
            return (
              <div
                key={item.id}
                title={`Acesso restrito ao perfil de ${currentUser.cargo}`}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-400 opacity-60 cursor-not-allowed select-none"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Restrito</span>
                </div>
              </div>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
              {item.badge !== null && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-blue-700/80 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Dedicated Diretoria Privileged Button */}
        <div className="pt-3 pb-1">
          <div className="px-3 pb-1 text-[10px] font-semibold text-amber-400/90 tracking-wider uppercase">
            Alçada Estatutária
          </div>
          <button
            onClick={onDiretoriaClick}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              activeModule === 'patrimonio'
                ? 'bg-amber-600 text-white border-amber-500 shadow-md ring-1 ring-amber-400/50'
                : currentUser.isDiretoria
                ? 'bg-amber-950/40 text-amber-200 border-amber-600/40 hover:bg-amber-900/40'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-amber-600/40 hover:text-slate-300'
            }`}
            title={currentUser.isDiretoria ? 'Acessar Gestão Financeira & Patrimonial' : 'Acesso restrito à Diretoria Estatutária'}
          >
            <div className="flex items-center gap-2.5">
              <Coins className={`w-4 h-4 shrink-0 ${activeModule === 'patrimonio' ? 'text-white' : 'text-amber-400'}`} />
              <div className="text-left">
                <span className="block leading-tight">Financeiro & Patrimônio</span>
                <span className="block text-[9px] text-amber-300 font-mono tracking-wide uppercase">
                  {currentUser.isDiretoria ? 'Liberado Diretoria' : 'Exclusivo Diretoria'}
                </span>
              </div>
            </div>
            {currentUser.isDiretoria ? (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30 font-mono">
                {patrimonioCount}
              </span>
            ) : (
              <Lock className="w-3.5 h-3.5 text-amber-400/80" />
            )}
          </button>
        </div>
      </nav>

      {/* User Session Mini Card & Quick Logout */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white shrink-0 ${
              currentUser.role === 'pastor_presidente' ? 'bg-blue-600' :
              currentUser.role === 'tesouraria' ? 'bg-amber-600' :
              currentUser.role === 'secretaria' ? 'bg-emerald-600' :
              currentUser.role === 'obreiro_lider' ? 'bg-purple-600' :
              'bg-slate-600'
            }`}>
              {currentUser.avatarInitials}
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="text-xs font-bold text-white truncate leading-tight">
                {currentUser.nome}
              </span>
              <span className="text-[11px] text-blue-400 truncate flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 shrink-0 text-emerald-400" />
                {currentUser.cargo}
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Sair do sistema (Logout)"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Sair do sistema"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1.5 border-t border-slate-800/60">
          <span className="truncate max-w-[140px] font-medium text-slate-300">Congr. {currentUser.congregacao}</span>
          <button
            onClick={onOpenRbacModal}
            className="text-slate-400 hover:text-slate-200 underline cursor-pointer"
          >
            Privilégios
          </button>
        </div>
      </div>

      {/* Technical environment footer */}
      <div className="px-3 py-2 border-t border-slate-800/40 bg-slate-950/90 text-[10px] text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Server className="w-3 h-3 text-emerald-500" />
          <span>Apache · PHP · MySQL</span>
        </div>
        <span className="text-slate-400">RBAC Ativo</span>
      </div>
    </aside>
  );
};
