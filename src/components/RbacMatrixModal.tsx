import React from 'react';
import { X, ShieldCheck, Check, Minus, KeyRound, Info } from 'lucide-react';
import { PERMISSION_MATRIX, ROLE_DEFINITIONS } from '../data/authUsers';
import { UserRole } from '../types/auth';

interface RbacMatrixModalProps {
  currentRole: UserRole;
  onClose: () => void;
  onSelectRole?: (role: UserRole) => void;
}

export const RbacMatrixModal: React.FC<RbacMatrixModalProps> = ({
  currentRole,
  onClose,
  onSelectRole,
}) => {
  const roles: UserRole[] = [
    'pastor_presidente',
    'tesouraria',
    'secretaria',
    'obreiro_lider',
    'membro_ebd'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                Matriz de Privilégios por Cargo (RBAC)
              </h2>
              <p className="text-xs text-slate-400">
                Políticas de controle de acesso da Igreja e alçada de cada função eclesiástica
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Fechar modal de permissões"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Active Role Notice */}
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-xs text-blue-900">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Seu cargo atual na sessão: </span>
              <span className="font-semibold text-blue-800 uppercase tracking-wide">
                {ROLE_DEFINITIONS[currentRole].nomeExibicao}
              </span>
              <p className="mt-1 text-slate-600 leading-relaxed">
                {ROLE_DEFINITIONS[currentRole].descricao}
              </p>
            </div>
          </div>

          {/* Table Matrix */}
          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Módulo / Ação</th>
                  <th className="py-3 px-2 text-center">Pastor</th>
                  <th className="py-3 px-2 text-center">Tesouraria</th>
                  <th className="py-3 px-2 text-center">Secretaria</th>
                  <th className="py-3 px-2 text-center">Obreiro</th>
                  <th className="py-3 px-2 text-center">Membro/EBD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PERMISSION_MATRIX.map((item, idx) => (
                  <tr 
                    key={idx}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-2.5 px-4">
                      <div className="font-semibold text-slate-900">
                        {item.permissao}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {item.categoria}
                      </div>
                    </td>

                    {/* Pastor */}
                    <td className="py-2.5 px-2 text-center">
                      {item.pastor_presidente ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400">
                          <Minus className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>

                    {/* Tesouraria */}
                    <td className="py-2.5 px-2 text-center">
                      {item.tesouraria ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400">
                          <Minus className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>

                    {/* Secretaria */}
                    <td className="py-2.5 px-2 text-center">
                      {item.secretaria ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400">
                          <Minus className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>

                    {/* Obreiro */}
                    <td className="py-2.5 px-2 text-center">
                      {item.obreiro_lider ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400">
                          <Minus className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>

                    {/* Membro */}
                    <td className="py-2.5 px-2 text-center">
                      {item.membro_ebd ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400">
                          <Minus className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick role switch from modal */}
          {onSelectRole && (
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Simular e alternar sessão para outro cargo:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {roles.map((r) => {
                  const def = ROLE_DEFINITIONS[r];
                  const isCurrent = r === currentRole;
                  return (
                    <button
                      key={r}
                      onClick={() => {
                        onSelectRole(r);
                        onClose();
                      }}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">
                        {def.nomeExibicao.split(' (')[0]}
                      </div>
                      <div className={`text-[10px] mt-0.5 truncate ${isCurrent ? 'text-blue-100' : 'text-slate-500'}`}>
                        {isCurrent ? 'Ativo agora' : 'Alternar'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            Regras de Governança Eclesiástica e Conformidade LGPD
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
