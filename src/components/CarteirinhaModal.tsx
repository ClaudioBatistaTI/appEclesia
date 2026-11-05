import React from 'react';
import { X, Printer, Church, QrCode } from 'lucide-react';
import { Membro } from '../types';

interface CarteirinhaModalProps {
  membro: Membro | null;
  onClose: () => void;
}

export const CarteirinhaModal: React.FC<CarteirinhaModalProps> = ({ membro, onClose }) => {
  if (!membro) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Church className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Credencial Eclesiástica Oficial
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar credencial"
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Canvas */}
        <div className="p-6 flex flex-col items-center">
          {/* Physical Church ID Badge Simulation */}
          <div 
            id="carteirinha-impressao" 
            className="w-full max-w-sm rounded-xl overflow-hidden shadow-lg border border-blue-900 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-950 text-white p-5 relative"
          >
            {/* Top Church Header */}
            <div className="border-b border-blue-400/30 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white text-blue-900 flex items-center justify-center font-black text-xs">
                  ✝
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-100">
                    Comunidade da Fé
                  </h4>
                  <p className="text-[9px] text-blue-300">
                    Convenção das Igrejas Evangélicas · Brasil
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-800/80 text-blue-200 border border-blue-400/20">
                {membro.ideIgreja}
              </span>
            </div>

            {/* Photo & Info Body */}
            <div className="mt-4 flex gap-4 items-center">
              {/* Photo Box */}
              <div className="w-24 h-32 rounded-lg bg-slate-800 border-2 border-blue-400/40 flex flex-col items-center justify-center shrink-0 overflow-hidden text-center relative shadow-inner">
                {membro.fotoUrl ? (
                  <img 
                    src={membro.fotoUrl} 
                    alt={membro.nomeCompleto} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-slate-300">
                    <span className="text-2xl font-bold mb-1">
                      {membro.nomeCompleto.charAt(0)}
                    </span>
                    <span className="text-[8px] uppercase tracking-wider text-slate-400">
                      Foto Oficial
                    </span>
                  </div>
                )}
              </div>

              {/* Data Rows */}
              <div className="flex-1 min-w-0 space-y-1.5 text-[11px]">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                    Nome Completo
                  </span>
                  <p className="font-bold text-white truncate text-xs">
                    {membro.nomeCompleto}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                      CPF
                    </span>
                    <p className="font-mono text-[10px] text-slate-200">
                      {membro.cpf}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                      RG
                    </span>
                    <p className="font-mono text-[10px] text-slate-200">
                      {membro.rg || 'Não const.'}
                    </p>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                    Cargo / Função Eclesiástica
                  </span>
                  <p className="font-bold text-amber-300 text-[11px]">
                    {membro.cargoEclesiastico}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                      Batismo Águas
                    </span>
                    <p className="text-[10px] text-slate-200">
                      {membro.dataBatismoAguas ? new Date(membro.dataBatismoAguas).toLocaleDateString('pt-BR') : 'Pendente'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-blue-300 block">
                      Validade
                    </span>
                    <p className="text-[10px] text-emerald-300 font-semibold">
                      DEZ / 2028
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Bar: QR Code & Signatures */}
            <div className="mt-4 pt-3 border-t border-blue-400/20 flex items-center justify-between text-[8px] text-blue-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded p-0.5 text-slate-900 flex items-center justify-center">
                  <QrCode className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-semibold text-white">Validação Digital</p>
                  <p className="text-[7px] text-blue-300">Autenticidade canônica</p>
                </div>
              </div>

              <div className="text-right">
                <div className="w-24 border-b border-blue-300/40 mb-0.5" />
                <p className="text-[7px] uppercase text-blue-300">Pr. Carlos Eduardo</p>
                <p className="text-[6px] text-blue-400">Pastor Presidente</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-4 text-center">
            Padrão estatutário em conformidade com o regimento interno eclesiástico.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Credencial</span>
          </button>
        </div>
      </div>
    </div>
  );
};
