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
  Server
} from 'lucide-react';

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
  membrosCount: number;
  patrimonioCount: number;
  eventosCount: number;
  estudosCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  setActiveModule,
  membrosCount,
  patrimonioCount,
  eventosCount,
  estudosCount,
}) => {
  const menuItems = [
    {
      id: 'dashboard' as ActiveModule,
      label: 'Visão Geral',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'membros' as ActiveModule,
      label: 'Membros & Liderança',
      icon: Users,
      badge: membrosCount
    },
    {
      id: 'patrimonio' as ActiveModule,
      label: 'Gestão Patrimonial',
      icon: Package,
      badge: patrimonioCount
    },
    {
      id: 'eventos' as ActiveModule,
      label: 'Eventos & Organização',
      icon: Calendar,
      badge: eventosCount
    },
    {
      id: 'email' as ActiveModule,
      label: 'Disparador de E-mails',
      icon: Mail,
      badge: 'Mala Direta'
    },
    {
      id: 'estudos' as ActiveModule,
      label: 'Estudos Teológicos',
      icon: BookOpen,
      badge: estudosCount
    },
    {
      id: 'docs' as ActiveModule,
      label: 'Documentação & UML',
      icon: FileText,
      badge: 'Apache/PHP'
    }
  ];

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

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-semibold text-slate-400 tracking-wider">
          MÓDULOS PRINCIPAIS
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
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
      </nav>

      {/* Footer Info: Server Apache & MySQL Status */}
      <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-medium text-slate-300">Ambiente de Produção</span>
        </div>
        <div className="text-[11px] text-slate-400 space-y-0.5">
          <p>Apache 2.4 · PHP 8.2 · MySQL</p>
          <p className="text-slate-400">Padrão Enuves · LGPD Compliance</p>
        </div>
      </div>
    </aside>
  );
};
