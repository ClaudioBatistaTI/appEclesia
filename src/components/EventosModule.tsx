import React, { useState } from 'react';
import { 
  Calendar, 
  Church, 
  Users, 
  Plus, 
  MapPin, 
  Clock, 
  Trash2, 
  X, 
  Check,
  Building2
} from 'lucide-react';
import { EventoIgreja, Organizacao, Departamento } from '../types';

interface EventosModuleProps {
  eventos: EventoIgreja[];
  organizacoes: Organizacao[];
  departamentos: Departamento[];
  onAddEvento: (evento: EventoIgreja) => void;
  onDeleteEvento: (id: number) => void;
  onAddOrganizacao: (org: Organizacao) => void;
}

export const EventosModule: React.FC<EventosModuleProps> = ({
  eventos,
  organizacoes,
  departamentos,
  onAddEvento,
  onDeleteEvento,
  onAddOrganizacao,
}) => {
  const [activeTab, setActiveTab] = useState<'eventos' | 'organizacoes' | 'departamentos'>('eventos');
  const [tipoFiltro, setTipoFiltro] = useState<string>('todos');
  const [isNovoEventoModalOpen, setIsNovoEventoModalOpen] = useState(false);
  const [isNovaOrgModalOpen, setIsNovaOrgModalOpen] = useState(false);

  // Form State for Evento
  const [eventoForm, setEventoForm] = useState<Partial<EventoIgreja>>({
    idOrganizacao: 1,
    tipoEvento: 'Culto Regular',
    dataHoraInicio: new Date().toISOString().slice(0, 16),
    localEvento: 'Templo Principal Sede',
    publicoAlvo: 'Todos os Membros',
    status: 'confirmado'
  });

  // Form State for Organizacao
  const [orgForm, setOrgForm] = useState<Partial<Organizacao>>({
    tipo: 'congregacao',
    cidade: 'Vitória',
    uf: 'ES',
    capacidadeMembros: 200
  });

  // Filtered Events
  const filteredEventos = eventos.filter(e => {
    if (tipoFiltro === 'todos') return true;
    return e.tipoEvento === tipoFiltro;
  });

  const handleSaveEvento = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventoForm.titulo || !eventoForm.dataHoraInicio) {
      alert('Título e data/hora são obrigatórios.');
      return;
    }

    const payload: EventoIgreja = {
      id: Date.now(),
      idOrganizacao: eventoForm.idOrganizacao || 1,
      idDepartamento: eventoForm.idDepartamento,
      titulo: eventoForm.titulo || '',
      tipoEvento: eventoForm.tipoEvento as any,
      dataHoraInicio: eventoForm.dataHoraInicio || '',
      dataHoraFim: eventoForm.dataHoraFim || '',
      localEvento: eventoForm.localEvento || 'Templo Central',
      preletor: eventoForm.preletor || '',
      publicoAlvo: eventoForm.publicoAlvo || 'Todos os Membros',
      descricao: eventoForm.descricao || '',
      status: (eventoForm.status as any) || 'confirmado'
    };

    onAddEvento(payload);
    setIsNovoEventoModalOpen(false);
    setEventoForm({
      idOrganizacao: 1,
      tipoEvento: 'Culto Regular',
      dataHoraInicio: new Date().toISOString().slice(0, 16),
      localEvento: 'Templo Principal Sede',
      publicoAlvo: 'Todos os Membros',
      status: 'confirmado'
    });
  };

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgForm.nomeIgreja || !orgForm.pastorResponsavel) {
      alert('Nome da igreja e Pastor responsável são obrigatórios.');
      return;
    }

    const payload: Organizacao = {
      id: Date.now(),
      nomeIgreja: orgForm.nomeIgreja || '',
      tipo: orgForm.tipo as any || 'congregacao',
      cnpj: orgForm.cnpj || '',
      pastorResponsavel: orgForm.pastorResponsavel || '',
      telefone: orgForm.telefone || '',
      email: orgForm.email || '',
      cidade: orgForm.cidade || 'Vitória',
      uf: orgForm.uf || 'ES',
      capacidadeMembros: Number(orgForm.capacidadeMembros) || 200
    };

    onAddOrganizacao(payload);
    setIsNovaOrgModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Tab Switcher */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('eventos')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'eventos'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Agenda & Cultos ({eventos.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('organizacoes')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'organizacoes'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Congregações & Sedes ({organizacoes.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('departamentos')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'departamentos'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Departamentos Ministeriais ({departamentos.length})</span>
          </button>
        </div>

        {activeTab === 'eventos' && (
          <button
            onClick={() => setIsNovoEventoModalOpen(true)}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Evento / Culto</span>
          </button>
        )}

        {activeTab === 'organizacoes' && (
          <button
            onClick={() => setIsNovaOrgModalOpen(true)}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Congregação</span>
          </button>
        )}
      </div>

      {/* TAB 1: AGENDA DE EVENTOS E CULTOS */}
      {activeTab === 'eventos' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'todos', label: 'Todos os Eventos' },
              { id: 'Culto Regular', label: 'Cultos Regulares' },
              { id: 'Santa Ceia', label: 'Santa Ceia' },
              { id: 'Assembleia Geral', label: 'Assembleias da Diretoria' },
              { id: 'Conferência', label: 'Conferências & Jovens' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setTipoFiltro(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  tipoFiltro === tab.id
                    ? 'bg-white text-blue-600 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Event Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEventos.map((evento) => (
              <div 
                key={evento.id} 
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-400 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {evento.tipoEvento}
                    </span>
                    <button
                      onClick={() => onDeleteEvento(evento.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-tight">
                    {evento.titulo}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2">
                    {evento.descricao || 'Sem descrição informada.'}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono font-medium text-slate-800">
                        {new Date(evento.dataHoraInicio).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })} às {new Date(evento.dataHoraInicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evento.localEvento}</span>
                    </div>
                    {evento.preletor && (
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Preletor: <strong className="text-slate-800">{evento.preletor}</strong></span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    Público: {evento.publicoAlvo}
                  </span>
                  <span className="text-emerald-700 font-semibold text-[11px]">
                    Status: Confirmado
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ORGANIZAÇÕES / CONGREGAÇÕES */}
      {activeTab === 'organizacoes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {organizacoes.map((org) => (
            <div key={org.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Church className="w-5 h-5 text-blue-600" />
                  <span className="text-xs font-mono uppercase text-blue-700 font-bold">
                    {org.tipo === 'sede' ? 'Sede Administrativa' : 'Congregação Filiada'}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  Capacidade: {org.capacidadeMembros} pessoas
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {org.nomeIgreja}
              </h3>

              <div className="space-y-1 text-xs text-slate-600">
                <p><strong>Pastor Responsável:</strong> {org.pastorResponsavel}</p>
                <p><strong>CNPJ:</strong> <span className="font-mono">{org.cnpj || 'Não informado'}</span></p>
                <p><strong>Telefone:</strong> {org.telefone || 'S/ telefone'} · <strong>Email:</strong> {org.email || 'S/ email'}</p>
                <p><strong>Localização:</strong> {org.cidade} - {org.uf}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: DEPARTAMENTOS MINISTERIAIS */}
      {activeTab === 'departamentos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {departamentos.map((depto) => (
            <div key={depto.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {depto.sigla || 'MIN'}
                </span>
                <span className="text-xs text-slate-500">
                  Público: {depto.publicoAlvo}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {depto.nomeDepartamento}
              </h3>

              <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <p><strong>Líder Titular:</strong> {depto.liderNome}</p>
                {depto.viceLiderNome && (
                  <p><strong>Vice-Líder:</strong> {depto.viceLiderNome}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Novo Evento */}
      {isNovoEventoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Agendar Novo Evento ou Culto</h3>
              </div>
              <button
                onClick={() => setIsNovoEventoModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEvento} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Título do Evento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Culto de Doutrina e Louvor"
                  value={eventoForm.titulo || ''}
                  onChange={(e) => setEventoForm({ ...eventoForm, titulo: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tipo de Evento</label>
                  <select
                    value={eventoForm.tipoEvento || 'Culto Regular'}
                    onChange={(e) => setEventoForm({ ...eventoForm, tipoEvento: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="Culto Regular">Culto Regular</option>
                    <option value="Santa Ceia">Santa Ceia</option>
                    <option value="Assembleia Geral">Assembleia da Diretoria</option>
                    <option value="Reunião de Obreiros">Reunião de Obreiros</option>
                    <option value="Conferência">Conferência</option>
                    <option value="Vigília">Vigília</option>
                    <option value="Batismo">Batismo nas Águas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Data e Hora de Início *</label>
                  <input
                    type="datetime-local"
                    required
                    value={eventoForm.dataHoraInicio || ''}
                    onChange={(e) => setEventoForm({ ...eventoForm, dataHoraInicio: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Local</label>
                  <input
                    type="text"
                    value={eventoForm.localEvento || ''}
                    onChange={(e) => setEventoForm({ ...eventoForm, localEvento: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Preletor / Ministro</label>
                  <input
                    type="text"
                    placeholder="Ex: Pr. Carlos Eduardo"
                    value={eventoForm.preletor || ''}
                    onChange={(e) => setEventoForm({ ...eventoForm, preletor: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Descrição</label>
                <textarea
                  rows={2}
                  placeholder="Informações adicionais do culto ou reunião..."
                  value={eventoForm.descricao || ''}
                  onChange={(e) => setEventoForm({ ...eventoForm, descricao: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNovoEventoModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Confirmar Evento</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Nova Congregação */}
      {isNovaOrgModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Church className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Cadastrar Nova Congregação</h3>
              </div>
              <button
                onClick={() => setIsNovaOrgModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveOrg} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nome da Congregação / Igreja *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Comunidade da Fé - Filial Campo Grande"
                  value={orgForm.nomeIgreja || ''}
                  onChange={(e) => setOrgForm({ ...orgForm, nomeIgreja: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pastor Dirigente Responsável *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Pr. Rogério Duarte"
                  value={orgForm.pastorResponsavel || ''}
                  onChange={(e) => setOrgForm({ ...orgForm, pastorResponsavel: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Cidade</label>
                  <input
                    type="text"
                    value={orgForm.cidade || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, cidade: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Capacidade de Membros</label>
                  <input
                    type="number"
                    value={orgForm.capacidadeMembros || 200}
                    onChange={(e) => setOrgForm({ ...orgForm, capacidadeMembros: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNovaOrgModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Salvar Congregação</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
