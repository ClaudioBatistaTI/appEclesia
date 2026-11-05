import React from 'react';
import { X, Lock, ShieldAlert, ArrowRight, UserCheck } from 'lucide-react';
import { AuthUser, UserRole } from '../types/auth';

interface DiretoriaAccessModalProps {
  currentUser: AuthUser;
  isOpen: boolean;
  onClose: () => void;
  onSwitchToDiretoria: (role: UserRole) => void;
}

export const DiretoriaAccessModal: React.FC<DiretoriaAccessModalProps> = ({
  currentUser,
  isOpen,
  onClose,
  onSwitchToDiretoria,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white p-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold tracking-tight">
                Privilégio Exclusivo da Diretoria
              </h3>
              <p className="text-xs text-amber-100">
                Alçada Estatutária & Governança Eclesiástica
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-amber-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <p className="font-bold mb-1">
                Acesso Restrito: {currentUser.cargo}
              </p>
              <p className="text-amber-800">
                O controle de gestão financeira e patrimonial (demonstrativo de ativos, tombamento, depreciação contábil e balanços de congregações) é de competência restrita aos membros da <strong>Diretoria Estatutária</strong> (Pastor Presidente e Tesouraria).
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <p className="text-xs font-semibold text-slate-700 mb-2">
              Deseja alternar a sessão para um membro da Diretoria para visualizar?
            </p>

            <div className="space-y-2">
              <button
                onClick={() => {
                  onSwitchToDiretoria('pastor_presidente');
                  onClose();
                }}
                className="w-full p-2.5 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 text-left transition-all flex items-center justify-between cursor-pointer group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                    Pr. Carlos Eduardo Rocha
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Pastor Presidente · Presidente da Diretoria
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
              </button>

              <button
                onClick={() => {
                  onSwitchToDiretoria('tesouraria');
                  onClose();
                }}
                className="w-full p-2.5 rounded-lg border border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 text-left transition-all flex items-center justify-between cursor-pointer group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-amber-700">
                    Dc. Marcelo Guimarães
                  </div>
                  <div className="text-[11px] text-slate-500">
                    1º Tesoureiro Estatutário · Diretoria Financeira
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Estatuto Canônico · Artigo 42
          </span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
};
