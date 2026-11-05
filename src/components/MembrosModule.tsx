import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  CreditCard, 
  Edit3, 
  Trash2, 
  Download, 
  LayoutGrid, 
  List, 
  AlertCircle, 
  HeartHandshake, 
  X,
  Phone,
  Mail,
  MapPin,
  Check,
  Lock,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { Membro, CategoriaMembro, StatusMembro, TipoAuxilio } from '../types';
import { AuthUser } from '../types/auth';

interface MembrosModuleProps {
  membros: Membro[];
  currentUser?: AuthUser;
  onAddMembro: (membro: Membro) => void;
  onUpdateMembro: (membro: Membro) => void;
  onDeleteMembro: (id: number) => void;
  onOpenCarteirinha: (membro: Membro) => void;
  isNovoModalOpen: boolean;
  setIsNovoModalOpen: (open: boolean) => void;
}

export const MembrosModule: React.FC<MembrosModuleProps> = ({
  membros,
  currentUser,
  onAddMembro,
  onUpdateMembro,
  onDeleteMembro,
  onOpenCarteirinha,
  isNovoModalOpen,
  setIsNovoModalOpen,
}) => {
  const canView = !currentUser || currentUser.permissions.includes('membros:view');
  const canCreate = !currentUser || currentUser.permissions.includes('membros:create');
  const canEdit = !currentUser || currentUser.permissions.includes('membros:edit');
  const canDelete = !currentUser || currentUser.permissions.includes('membros:delete');
  const canViewSensitive = !currentUser || currentUser.permissions.includes('membros:view_sensitive');
  const canCarteirinha = !currentUser || currentUser.permissions.includes('membros:carteirinha');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaFilter, setCategoriaFilter] = useState<string>('todas');
  const [viewMode, setViewMode] = useState<'tabela' | 'cards'>('tabela');
  const [editingMembro, setEditingMembro] = useState<Membro | null>(null);

  // Form State for Adding / Editing
  const [formAba, setFormAba] = useState<'pessoal' | 'eclesiastico' | 'contato' | 'saude' | 'auxilio'>('pessoal');
  const [formData, setFormData] = useState<Partial<Membro>>({
    idOrganizacao: 1,
    genero: 'M',
    estadoCivil: 'Casado(a)',
    categoria: 'membro',
    cargoEclesiastico: 'Membro',
    status: 'ativo',
    cidade: 'Vitória',
    uf: 'ES',
    batismoEspiritoSanto: true,
  });

  const [formFichaMedica, setFormFichaMedica] = useState({
    tipoSanguineo: 'O+',
    alergias: '',
    doencasCronicas: '',
    medicamentosContinuos: '',
    pcd: false,
    descricaoPcd: '',
    contatoEmergenciaNome: '',
    contatoEmergenciaParentesco: '',
    contatoEmergenciaTelefone: '',
  });

  const [formTemAuxilio, setFormTemAuxilio] = useState(false);
  const [formAuxilio, setFormAuxilio] = useState<{
    tipoAuxilio: TipoAuxilio;
    descricao: string;
    valorEstimado: number;
    periodicidade: 'pontual' | 'mensal' | 'trimestral';
    status: 'ativo' | 'em_analise' | 'concluido' | 'suspenso';
    parecerPastoral: string;
  }>({
    tipoAuxilio: 'cesta_basica',
    descricao: 'Cesta Básica Completa',
    valorEstimado: 250,
    periodicidade: 'mensal',
    status: 'ativo',
    parecerPastoral: ''
  });

  // Filtered List
  const filteredMembros = membros.filter(m => {
    const matchesSearch = 
      m.nomeCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.cpf.includes(searchTerm) ||
      m.ideIgreja.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.email && m.email.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategoria = 
      categoriaFilter === 'todas' ? true :
      categoriaFilter === 'auxilio' ? !!m.auxilioSocial :
      m.categoria === categoriaFilter;

    return matchesSearch && matchesCategoria;
  });

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      'IDE Igreja', 'Nome Completo', 'CPF', 'RG', 'Cargo Eclesiástico', 
      'Categoria', 'Diretoria', 'Telefone', 'WhatsApp', 'Email', 
      'Cidade', 'UF', 'CEP', 'Batismo Águas', 'Tipo Sanguíneo', 'Auxílio Social'
    ];

    const rows = filteredMembros.map(m => [
      `"${m.ideIgreja}"`,
      `"${m.nomeCompleto}"`,
      `"${m.cpf}"`,
      `"${m.rg || ''}"`,
      `"${m.cargoEclesiastico}"`,
      `"${m.categoria}"`,
      `"${m.cargoDiretoria || ''}"`,
      `"${m.telefone || ''}"`,
      `"${m.whatsapp || ''}"`,
      `"${m.email || ''}"`,
      `"${m.cidade}"`,
      `"${m.uf}"`,
      `"${m.cep || ''}"`,
      `"${m.dataBatismoAguas || ''}"`,
      `"${m.fichaMedica?.tipoSanguineo || ''}"`,
      `"${m.auxilioSocial ? m.auxilioSocial.descricao : ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `membros_eclesiagest_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenEdit = (membro: Membro) => {
    setEditingMembro(membro);
    setFormData({ ...membro });
    if (membro.fichaMedica) {
      setFormFichaMedica({
        tipoSanguineo: membro.fichaMedica.tipoSanguineo || 'O+',
        alergias: membro.fichaMedica.alergias || '',
        doencasCronicas: membro.fichaMedica.doencasCronicas || '',
        medicamentosContinuos: membro.fichaMedica.medicamentosContinuos || '',
        pcd: !!membro.fichaMedica.pcd,
        descricaoPcd: membro.fichaMedica.descricaoPcd || '',
        contatoEmergenciaNome: membro.fichaMedica.contatoEmergenciaNome || '',
        contatoEmergenciaParentesco: membro.fichaMedica.contatoEmergenciaParentesco || '',
        contatoEmergenciaTelefone: membro.fichaMedica.contatoEmergenciaTelefone || '',
      });
    }
    if (membro.auxilioSocial) {
      setFormTemAuxilio(true);
      setFormAuxilio({
        tipoAuxilio: membro.auxilioSocial.tipoAuxilio,
        descricao: membro.auxilioSocial.descricao,
        valorEstimado: membro.auxilioSocial.valorEstimado,
        periodicidade: membro.auxilioSocial.periodicidade,
        status: membro.auxilioSocial.status,
        parecerPastoral: membro.auxilioSocial.parecerPastoral || ''
      });
    } else {
      setFormTemAuxilio(false);
    }
    setFormAba('pessoal');
    setIsNovoModalOpen(true);
  };

  const handleSaveMembro = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nomeCompleto || !formData.cpf) {
      alert('Por favor, informe ao menos o Nome Completo e o CPF.');
      return;
    }

    const payload: Membro = {
      id: editingMembro ? editingMembro.id : Date.now(),
      idOrganizacao: formData.idOrganizacao || 1,
      ideIgreja: formData.ideIgreja || `IDE-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      nomeCompleto: formData.nomeCompleto || '',
      cpf: formData.cpf || '',
      rg: formData.rg || '',
      orgaoEmissor: formData.orgaoEmissor || 'SSP',
      dataNascimento: formData.dataNascimento || '1990-01-01',
      genero: formData.genero as 'M' | 'F',
      estadoCivil: formData.estadoCivil as any,
      nomeConjuge: formData.nomeConjuge || '',
      telefone: formData.telefone || '',
      whatsapp: formData.whatsapp || '',
      email: formData.email || '',
      cep: formData.cep || '29000-000',
      logradouro: formData.logradouro || 'Rua Principal',
      numero: formData.numero || 'S/N',
      complemento: formData.complemento || '',
      bairro: formData.bairro || 'Centro',
      cidade: formData.cidade || 'Vitória',
      uf: formData.uf || 'ES',
      cargoEclesiastico: formData.cargoEclesiastico || 'Membro',
      categoria: formData.categoria as CategoriaMembro,
      cargoDiretoria: formData.cargoDiretoria || '',
      dataBatismoAguas: formData.dataBatismoAguas || '',
      batismoEspiritoSanto: !!formData.batismoEspiritoSanto,
      status: (formData.status as StatusMembro) || 'ativo',
      dataCadastro: editingMembro ? editingMembro.dataCadastro : new Date().toISOString().slice(0, 10),
      fichaMedica: {
        ...formFichaMedica
      },
      auxilioSocial: formTemAuxilio ? {
        ...formAuxilio,
        dataConcessao: new Date().toISOString().slice(0, 10)
      } : undefined
    };

    if (editingMembro) {
      onUpdateMembro(payload);
    } else {
      onAddMembro(payload);
    }

    setIsNovoModalOpen(false);
    setEditingMembro(null);
  };

  if (!canView) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center max-w-xl mx-auto my-12 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3 border border-amber-200">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-900">Acesso Restrito ao Cadastro de Membros</h2>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          O perfil de <strong>{currentUser?.cargo}</strong> possui acesso configurado para consultas em Estudos Teológicos, Eventos da Igreja e sua própria carteirinha. Dados cadastrais e fichas eclesiásticas completas são restritos à Secretaria Geral e Corpo Pastoral.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Filter and Actions Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nome, CPF, IDE ou e-mail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-600 focus:bg-white transition-all text-slate-800"
          />
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'todas', label: 'Todos' },
            { id: 'pastor', label: 'Pastores' },
            { id: 'diretoria', label: 'Diretoria' },
            { id: 'obreiro', label: 'Obreiros' },
            { id: 'membro', label: 'Membros' },
            { id: 'auxilio', label: 'Auxílio Social' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCategoriaFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                categoriaFilter === tab.id
                  ? 'bg-white text-blue-600 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* View Mode & Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => setViewMode('tabela')}
              title="Modo Tabela"
              className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'tabela' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              title="Modo Cartões Eclesiásticos"
              className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'cards' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleExportCSV}
            title="Exportar CSV"
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Exportar CSV</span>
          </button>

          {canCreate ? (
            <button
              onClick={() => {
                setEditingMembro(null);
                setFormData({
                  idOrganizacao: 1,
                  genero: 'M',
                  estadoCivil: 'Casado(a)',
                  categoria: 'membro',
                  cargoEclesiastico: 'Membro',
                  status: 'ativo',
                  cidade: 'Vitória',
                  uf: 'ES',
                  batismoEspiritoSanto: true,
                });
                setIsNovoModalOpen(true);
              }}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Membro</span>
            </button>
          ) : (
            <div className="px-3 py-1.5 text-[11px] font-medium text-slate-500 bg-slate-100 rounded-lg border border-slate-200 flex items-center gap-1.5 select-none">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Modo Consulta</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content: Table or Cards */}
      {filteredMembros.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">Nenhum membro encontrado</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Não foram localizados registros com os critérios ou filtros pesquisados.
          </p>
        </div>
      ) : viewMode === 'tabela' ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Membro & Registro</th>
                  <th className="py-3 px-4">Documentos (CPF / RG)</th>
                  <th className="py-3 px-4">Cargo / Diretoria</th>
                  <th className="py-3 px-4">Contato & Endereço</th>
                  <th className="py-3 px-4">Saúde & Auxílio</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembros.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Membro & IDE */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs shrink-0 ring-1 ring-blue-200">
                          {m.nomeCompleto.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 leading-tight">
                            {m.nomeCompleto}
                          </div>
                          <div className="font-mono text-[11px] text-blue-700 font-medium">
                            {m.ideIgreja}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Documentos */}
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-700">
                      {canViewSensitive ? (
                        <>
                          <div>CPF: {m.cpf}</div>
                          <div className="text-slate-500 text-[10px]">RG: {m.rg || 'Não informado'}</div>
                        </>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-500" title="Dados protegidos por política de privacidade e alçada">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>CPF: ***.***.{m.cpf ? m.cpf.slice(-6) : '***'}</span>
                        </div>
                      )}
                    </td>

                    {/* Cargo & Diretoria */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">
                        {m.cargoEclesiastico}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {m.cargoDiretoria ? (
                          <span className="text-blue-700 font-semibold">Diretoria: {m.cargoDiretoria}</span>
                        ) : (
                          <span className="capitalize">{m.categoria}</span>
                        )}
                      </div>
                    </td>

                    {/* Contato & Endereço */}
                    <td className="py-3 px-4 text-[11px] text-slate-600">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{m.whatsapp || m.telefone || 'S/ telefone'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500 text-[10px] truncate max-w-[180px]">
                        <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{m.email || 'S/ e-mail'}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {m.cidade} - {m.uf}
                      </div>
                    </td>

                    {/* Saúde & Auxílio */}
                    <td className="py-3 px-4 text-[11px]">
                      {canViewSensitive ? (
                        <>
                          {m.auxilioSocial ? (
                            <div className="text-emerald-700 font-medium flex items-center gap-1">
                              <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
                              <span>{m.auxilioSocial.tipoAuxilio.replace('_', ' ')}</span>
                            </div>
                          ) : (
                            <span className="text-slate-400">Sem auxílio ativo</span>
                          )}
                          {m.fichaMedica?.alergias || m.fichaMedica?.doencasCronicas ? (
                            <div className="text-rose-600 text-[10px] truncate max-w-[150px]">
                              {m.fichaMedica.doencasCronicas || m.fichaMedica.alergias}
                            </div>
                          ) : (
                            <div className="text-[10px] text-slate-400">
                              {m.fichaMedica?.tipoSanguineo ? `Tipo ${m.fichaMedica.tipoSanguineo}` : 'Sem restrição'}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-400 text-[11px]" title="Acesso reservado ao corpo pastoral e secretaria">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>Acesso Sigiloso</span>
                        </div>
                      )}
                    </td>

                    {/* Ações */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {canCarteirinha && (
                          <button
                            onClick={() => onOpenCarteirinha(m)}
                            title="Emitir Credencial Eclesiástica"
                            className="p-1.5 rounded-md text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          >
                            <CreditCard className="w-4 h-4" />
                          </button>
                        )}
                        {canEdit && (
                          <button
                            onClick={() => handleOpenEdit(m)}
                            title="Editar Cadastro"
                            className="p-1.5 rounded-md text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            onClick={() => {
                              if (confirm(`Deseja remover ${m.nomeCompleto}?`)) {
                                onDeleteMembro(m.id);
                              }
                            }}
                            title="Excluir Membro"
                            className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
            <span>Exibindo {filteredMembros.length} de {membros.length} membros cadastrados</span>
            <span className="text-[11px] font-mono">LGPD Compliance</span>
          </div>
        </div>
      ) : (
        /* Cards Mode (Enuves Style Badges) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredMembros.map((m) => (
            <div 
              key={m.id} 
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-blue-400 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-blue-900 text-white font-black text-sm flex items-center justify-center shadow-xs">
                    {m.nomeCompleto.charAt(0)}
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 font-semibold px-2 py-0.5 rounded bg-slate-100">
                    {m.ideIgreja}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">
                    {m.nomeCompleto}
                  </h4>
                  <p className="text-xs text-blue-700 font-semibold mt-0.5">
                    {m.cargoEclesiastico}
                  </p>
                  {m.cargoDiretoria && (
                    <p className="text-[11px] text-amber-700 font-medium">
                      Diretoria: {m.cargoDiretoria}
                    </p>
                  )}
                </div>

                <div className="space-y-1 text-xs text-slate-600 border-t border-slate-100 pt-2 font-mono">
                  <div>CPF: {m.cpf}</div>
                  <div className="text-[11px] font-sans text-slate-500">
                    {m.whatsapp || m.telefone || 'S/ telefone'}
                  </div>
                  <div className="text-[11px] font-sans text-slate-500 truncate">
                    {m.email || 'S/ e-mail'}
                  </div>
                </div>

                {m.auxilioSocial && (
                  <div className="p-2 bg-emerald-50 rounded-md border border-emerald-200/60 text-[11px] text-emerald-800 flex items-center gap-1.5">
                    <HeartHandshake className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">{m.auxilioSocial.descricao}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                {canCarteirinha ? (
                  <button
                    onClick={() => onOpenCarteirinha(m)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Credencial</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400">Credencial Restrita</span>
                )}
                <div className="flex items-center gap-1">
                  {canEdit && (
                    <button
                      onClick={() => handleOpenEdit(m)}
                      title="Editar Membro"
                      className="p-1 rounded text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => {
                        if (confirm(`Deseja remover ${m.nomeCompleto}?`)) {
                          onDeleteMembro(m.id);
                        }
                      }}
                      title="Excluir Membro"
                      className="p-1 rounded text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comprehensive Add/Edit Member Modal (5 Tabs) */}
      {isNovoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200 my-8">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingMembro ? 'Editar Ficha do Membro' : 'Novo Cadastro de Membro & Liderança'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsNovoModalOpen(false);
                  setEditingMembro(null);
                }}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Navigation in Modal */}
            <div className="flex items-center border-b border-slate-200 px-6 bg-slate-50/50 overflow-x-auto gap-2">
              {[
                { id: 'pessoal', label: '1. Dados Civis' },
                { id: 'eclesiastico', label: '2. Eclesiástico' },
                { id: 'contato', label: '3. Contato & Endereço' },
                { id: 'saude', label: '4. Ficha Médica' },
                { id: 'auxilio', label: '5. Auxílio Social' },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFormAba(tab.id as any)}
                  className={`py-3 px-3 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    formAba === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Content */}
            <form onSubmit={handleSaveMembro} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* TAB 1: DADOS CIVIS */}
              {formAba === 'pessoal' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: João da Silva Santos"
                        value={formData.nomeCompleto || ''}
                        onChange={(e) => setFormData({ ...formData, nomeCompleto: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Data de Nascimento *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.dataNascimento || ''}
                        onChange={(e) => setFormData({ ...formData, dataNascimento: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        CPF (com dígitos) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="000.000.000-00"
                        value={formData.cpf || ''}
                        onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        RG / Documento Oficial
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: MG-12.345.678"
                        value={formData.rg || ''}
                        onChange={(e) => setFormData({ ...formData, rg: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Órgão Emissor
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: SPTCES / PCMG"
                        value={formData.orgaoEmissor || ''}
                        onChange={(e) => setFormData({ ...formData, orgaoEmissor: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Gênero
                      </label>
                      <select
                        value={formData.genero || 'M'}
                        onChange={(e) => setFormData({ ...formData, genero: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      >
                        <option value="M">Masculino</option>
                        <option value="F">Feminino</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Estado Civil
                      </label>
                      <select
                        value={formData.estadoCivil || 'Casado(a)'}
                        onChange={(e) => setFormData({ ...formData, estadoCivil: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      >
                        <option value="Solteiro(a)">Solteiro(a)</option>
                        <option value="Casado(a)">Casado(a)</option>
                        <option value="Divorciado(a)">Divorciado(a)</option>
                        <option value="Viúvo(a)">Viúvo(a)</option>
                        <option value="União Estável">União Estável</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nome do Cônjuge (se casado)
                      </label>
                      <input
                        type="text"
                        placeholder="Nome do esposo(a)"
                        value={formData.nomeConjuge || ''}
                        onChange={(e) => setFormData({ ...formData, nomeConjuge: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ECLESIÁSTICO */}
              {formAba === 'eclesiastico' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Identificador IDE Igreja
                      </label>
                      <input
                        type="text"
                        placeholder="Gerado automaticamente se vazio"
                        value={formData.ideIgreja || ''}
                        onChange={(e) => setFormData({ ...formData, ideIgreja: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Categoria Eclesiástica
                      </label>
                      <select
                        value={formData.categoria || 'membro'}
                        onChange={(e) => setFormData({ ...formData, categoria: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-semibold"
                      >
                        <option value="pastor">Pastor / Ministro</option>
                        <option value="diretoria">Diretoria Estatutária</option>
                        <option value="obreiro">Obreiro / Diácono / Presbítero</option>
                        <option value="membro">Membro em Comunhão</option>
                        <option value="congregado">Congregado / Visitante Assíduo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Cargo / Título Ministerial
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Pastor Titular, Diácono, Evangelista"
                        value={formData.cargoEclesiastico || ''}
                        onChange={(e) => setFormData({ ...formData, cargoEclesiastico: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Cargo na Diretoria Estatutária
                      </label>
                      <select
                        value={formData.cargoDiretoria || ''}
                        onChange={(e) => setFormData({ ...formData, cargoDiretoria: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      >
                        <option value="">Nenhum (Não ocupa)</option>
                        <option value="Presidente">Presidente</option>
                        <option value="Vice-Presidente">Vice-Presidente</option>
                        <option value="1º Secretário">1º Secretário</option>
                        <option value="2º Secretário">2º Secretário</option>
                        <option value="1º Tesoureiro">1º Tesoureiro</option>
                        <option value="2º Tesoureiro">2º Tesoureiro</option>
                        <option value="Conselho Fiscal">Conselho Fiscal</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Data de Batismo nas Águas
                      </label>
                      <input
                        type="date"
                        value={formData.dataBatismoAguas || ''}
                        onChange={(e) => setFormData({ ...formData, dataBatismoAguas: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Situação Cadastral
                      </label>
                      <select
                        value={formData.status || 'ativo'}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-semibold"
                      >
                        <option value="ativo">Ativo / Regular</option>
                        <option value="em_disciplina">Em Disciplina</option>
                        <option value="transferido">Transferido por Carta</option>
                        <option value="inativo">Inativo / Desligado</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="batismo_espirito"
                      checked={!!formData.batismoEspiritoSanto}
                      onChange={(e) => setFormData({ ...formData, batismoEspiritoSanto: e.target.checked })}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="batismo_espirito" className="text-xs text-slate-700 font-medium cursor-pointer">
                      Possui Batismo com o Espírito Santo (com evidência de novas línguas)
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 3: CONTATO E ENDEREÇO */}
              {formAba === 'contato' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Telefone Fixo
                      </label>
                      <input
                        type="text"
                        placeholder="(27) 3344-0000"
                        value={formData.telefone || ''}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        WhatsApp / Celular *
                      </label>
                      <input
                        type="text"
                        placeholder="(27) 99881-0000"
                        value={formData.whatsapp || ''}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        E-mail Principal
                      </label>
                      <input
                        type="email"
                        placeholder="membro@exemplo.com.br"
                        value={formData.email || ''}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        CEP
                      </label>
                      <input
                        type="text"
                        placeholder="29050-000"
                        value={formData.cep || ''}
                        onChange={(e) => setFormData({ ...formData, cep: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Logradouro (Rua, Avenida)
                      </label>
                      <input
                        type="text"
                        placeholder="Av. Central"
                        value={formData.logradouro || ''}
                        onChange={(e) => setFormData({ ...formData, logradouro: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Número
                      </label>
                      <input
                        type="text"
                        placeholder="1200"
                        value={formData.numero || ''}
                        onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Complemento
                      </label>
                      <input
                        type="text"
                        placeholder="Apto 402"
                        value={formData.complemento || ''}
                        onChange={(e) => setFormData({ ...formData, complemento: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Bairro
                      </label>
                      <input
                        type="text"
                        placeholder="Centro"
                        value={formData.bairro || ''}
                        onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Cidade / UF
                      </label>
                      <div className="flex gap-1">
                        <input
                          type="text"
                          placeholder="Vitória"
                          value={formData.cidade || ''}
                          onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                        />
                        <input
                          type="text"
                          maxLength={2}
                          placeholder="ES"
                          value={formData.uf || ''}
                          onChange={(e) => setFormData({ ...formData, uf: e.target.value.toUpperCase() })}
                          className="w-12 px-2 py-2 text-xs font-mono uppercase text-center border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: FICHA MÉDICA */}
              {formAba === 'saude' && (
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Dados Confidenciais de Saúde (LGPD):</strong> Registrados para primeiros socorros em cultos, acampamentos, retiros e cuidados com a Santa Ceia (ex: celíacos).
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Tipo Sanguíneo & Fator RH
                      </label>
                      <select
                        value={formFichaMedica.tipoSanguineo}
                        onChange={(e) => setFormFichaMedica({ ...formFichaMedica, tipoSanguineo: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      >
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Alergias Conhecidas (Alimentares, Medicamentos)
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Penicilina, Dipirona, Glúten, Frutos do Mar"
                        value={formFichaMedica.alergias}
                        onChange={(e) => setFormFichaMedica({ ...formFichaMedica, alergias: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Doenças Crônicas / Comorbidades
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Diabetes Tipo 2, Hipertensão, Asma"
                        value={formFichaMedica.doencasCronicas}
                        onChange={(e) => setFormFichaMedica({ ...formFichaMedica, doencasCronicas: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Medicamentos de Uso Contínuo
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Insulina, Losartana 50mg"
                        value={formFichaMedica.medicamentosContinuos}
                        onChange={(e) => setFormFichaMedica({ ...formFichaMedica, medicamentosContinuos: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                    <h4 className="text-xs font-bold text-slate-800">
                      Contato para Emergências
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-0.5">Nome do Contato</label>
                        <input
                          type="text"
                          placeholder="Ex: Maria Santos"
                          value={formFichaMedica.contatoEmergenciaNome}
                          onChange={(e) => setFormFichaMedica({ ...formFichaMedica, contatoEmergenciaNome: e.target.value })}
                          className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:border-blue-600 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-0.5">Parentesco</label>
                        <input
                          type="text"
                          placeholder="Ex: Esposa, Mãe, Filho"
                          value={formFichaMedica.contatoEmergenciaParentesco}
                          onChange={(e) => setFormFichaMedica({ ...formFichaMedica, contatoEmergenciaParentesco: e.target.value })}
                          className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:border-blue-600 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-0.5">Telefone de Emergência</label>
                        <input
                          type="text"
                          placeholder="(27) 99999-0000"
                          value={formFichaMedica.contatoEmergenciaTelefone}
                          onChange={(e) => setFormFichaMedica({ ...formFichaMedica, contatoEmergenciaTelefone: e.target.value })}
                          className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:border-blue-600 focus:outline-hidden font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: AUXÍLIO SOCIAL */}
              {formAba === 'auxilio' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      id="tem_auxilio"
                      checked={formTemAuxilio}
                      onChange={(e) => setFormTemAuxilio(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="tem_auxilio" className="text-xs font-semibold text-slate-800 cursor-pointer">
                      Cadastrar Auxílio Social / Diaconal para este Membro
                    </label>
                  </div>

                  {formTemAuxilio && (
                    <div className="space-y-4 p-4 border border-emerald-200 bg-emerald-50/40 rounded-xl">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Tipo de Auxílio
                          </label>
                          <select
                            value={formAuxilio.tipoAuxilio}
                            onChange={(e) => setFormAuxilio({ ...formAuxilio, tipoAuxilio: e.target.value as any })}
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                          >
                            <option value="cesta_basica">Cesta Básica de Alimentos</option>
                            <option value="auxilio_medicamento">Auxílio Medicamento / Farmácia</option>
                            <option value="auxilio_financeiro">Auxílio Financeiro Emergencial</option>
                            <option value="cesta_higiene">Cesta de Higiene e Limpeza</option>
                            <option value="transporte">Auxílio Transporte / Passagens</option>
                            <option value="outro">Outro Suporte Eclesiástico</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Valor Estimado (R$)
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            value={formAuxilio.valorEstimado}
                            onChange={(e) => setFormAuxilio({ ...formAuxilio, valorEstimado: Number(e.target.value) })}
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Periodicidade
                          </label>
                          <select
                            value={formAuxilio.periodicidade}
                            onChange={(e) => setFormAuxilio({ ...formAuxilio, periodicidade: e.target.value as any })}
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                          >
                            <option value="mensal">Mensal Contínuo</option>
                            <option value="pontual">Pontual / Uma Vez</option>
                            <option value="trimestral">Trimestral</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Descrição Detalhada do Benefício
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: Cesta de alimentos completa padrão 25kg"
                          value={formAuxilio.descricao}
                          onChange={(e) => setFormAuxilio({ ...formAuxilio, descricao: e.target.value })}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Parecer Pastoral / Justificativa Diaconal
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Relatório da visita pastoral e laudo de concessão do auxílio..."
                          value={formAuxilio.parecerPastoral}
                          onChange={(e) => setFormAuxilio({ ...formAuxilio, parecerPastoral: e.target.value })}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Modal Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {formAba !== 'pessoal' && (
                    <button
                      type="button"
                      onClick={() => {
                        const tabs = ['pessoal', 'eclesiastico', 'contato', 'saude', 'auxilio'];
                        const currentIndex = tabs.indexOf(formAba);
                        if (currentIndex > 0) setFormAba(tabs[currentIndex - 1] as any);
                      }}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg cursor-pointer"
                    >
                      Voltar Aba
                    </button>
                  )}
                  {formAba !== 'auxilio' && (
                    <button
                      type="button"
                      onClick={() => {
                        const tabs = ['pessoal', 'eclesiastico', 'contato', 'saude', 'auxilio'];
                        const currentIndex = tabs.indexOf(formAba);
                        if (currentIndex < tabs.length - 1) setFormAba(tabs[currentIndex + 1] as any);
                      }}
                      className="px-3 py-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold border border-blue-200 rounded-lg cursor-pointer"
                    >
                      Próxima Aba
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNovoModalOpen(false);
                      setEditingMembro(null);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingMembro ? 'Salvar Alterações' : 'Concluir Cadastro'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
