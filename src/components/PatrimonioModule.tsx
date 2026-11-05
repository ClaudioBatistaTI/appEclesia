import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  Wrench, 
  CheckCircle2, 
  FileText, 
  Edit3, 
  Trash2, 
  Download, 
  X, 
  Check,
  Printer,
  Lock,
  ShieldAlert
} from 'lucide-react';
import { BemPatrimonial, CategoriaPatrimonio, EstadoConservacao, StatusPatrimonio } from '../types';
import { AuthUser } from '../types/auth';

interface PatrimonioModuleProps {
  patrimonio: BemPatrimonial[];
  currentUser?: AuthUser;
  onAddPatrimonio: (item: BemPatrimonial) => void;
  onUpdatePatrimonio: (item: BemPatrimonial) => void;
  onDeletePatrimonio: (id: number) => void;
  isNovoModalOpen: boolean;
  setIsNovoModalOpen: (open: boolean) => void;
}

export const PatrimonioModule: React.FC<PatrimonioModuleProps> = ({
  patrimonio,
  currentUser,
  onAddPatrimonio,
  onUpdatePatrimonio,
  onDeletePatrimonio,
  isNovoModalOpen,
  setIsNovoModalOpen,
}) => {
  const canView = !currentUser || currentUser.permissions.includes('patrimonio:view');
  const canCreate = !currentUser || currentUser.permissions.includes('patrimonio:create');
  const canEdit = !currentUser || currentUser.permissions.includes('patrimonio:edit');
  const canDelete = !currentUser || currentUser.permissions.includes('patrimonio:delete');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaFilter, setCategoriaFilter] = useState<string>('todas');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [editingItem, setEditingItem] = useState<BemPatrimonial | null>(null);
  const [termoItem, setTermoItem] = useState<BemPatrimonial | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<BemPatrimonial>>({
    idOrganizacao: 1,
    categoria: 'Som e Áudio',
    localizacaoSala: 'Templo Principal',
    dataAquisicao: new Date().toISOString().slice(0, 10),
    valorAquisicao: 1000,
    vidaUtilAnos: 5,
    taxaDepreciacaoAnual: 20,
    estadoConservacao: 'Bom',
    status: 'ativo'
  });

  // KPI Calculations
  const valorTotal = patrimonio.reduce((acc, item) => acc + item.valorAquisicao, 0);
  const totalItens = patrimonio.length;
  const itensAtivos = patrimonio.filter(item => item.status === 'ativo').length;
  const itensManutencao = patrimonio.filter(item => item.status === 'em_manutencao').length;
  const itensBaixados = patrimonio.filter(item => item.status === 'baixado_alienado').length;

  // Filtered List
  const filteredPatrimonio = patrimonio.filter(item => {
    const matchesSearch = 
      item.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.codigoTombamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.localizacaoSala.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.fabricante && item.fabricante.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategoria = categoriaFilter === 'todas' || item.categoria === categoriaFilter;
    const matchesStatus = statusFilter === 'todos' || item.status === statusFilter;

    return matchesSearch && matchesCategoria && matchesStatus;
  });

  // Categories list
  const categorias: CategoriaPatrimonio[] = [
    'Mobiliário',
    'Som e Áudio',
    'Iluminação',
    'Instrumentos Musicais',
    'Equipamentos TI',
    'Veículos',
    'Eletrodomésticos',
    'Imóveis'
  ];

  const handleOpenEdit = (item: BemPatrimonial) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsNovoModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao || !formData.valorAquisicao) {
      alert('Descrição e Valor de Aquisição são obrigatórios.');
      return;
    }

    const payload: BemPatrimonial = {
      id: editingItem ? editingItem.id : Date.now(),
      idOrganizacao: formData.idOrganizacao || 1,
      codigoTombamento: formData.codigoTombamento || `PAT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`,
      descricao: formData.descricao || '',
      categoria: (formData.categoria as CategoriaPatrimonio) || 'Mobiliário',
      fabricante: formData.fabricante || '',
      modelo: formData.modelo || '',
      numeroSerie: formData.numeroSerie || '',
      localizacaoSala: formData.localizacaoSala || 'Templo Central',
      dataAquisicao: formData.dataAquisicao || new Date().toISOString().slice(0, 10),
      valorAquisicao: Number(formData.valorAquisicao) || 0,
      vidaUtilAnos: Number(formData.vidaUtilAnos) || 5,
      taxaDepreciacaoAnual: Number(formData.taxaDepreciacaoAnual) || 20,
      estadoConservacao: (formData.estadoConservacao as EstadoConservacao) || 'Bom',
      status: (formData.status as StatusPatrimonio) || 'ativo',
      responsavelNome: formData.responsavelNome || 'Secretaria Geral',
      observacoes: formData.observacoes || ''
    };

    if (editingItem) {
      onUpdatePatrimonio(payload);
    } else {
      onAddPatrimonio(payload);
    }

    setIsNovoModalOpen(false);
    setEditingItem(null);
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Código Tombamento', 'Descrição', 'Categoria', 'Fabricante', 'Modelo',
      'Localização / Sala', 'Data Aquisição', 'Valor Aquisição (R$)', 'Estado', 'Status', 'Responsável'
    ];

    const rows = filteredPatrimonio.map(p => [
      `"${p.codigoTombamento}"`,
      `"${p.descricao}"`,
      `"${p.categoria}"`,
      `"${p.fabricante || ''}"`,
      `"${p.modelo || ''}"`,
      `"${p.localizacaoSala}"`,
      `"${p.dataAquisicao}"`,
      `"${p.valorAquisicao.toFixed(2)}"`,
      `"${p.estadoConservacao}"`,
      `"${p.status}"`,
      `"${p.responsavelNome || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `patrimonio_eclesiagest_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!canView) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center max-w-xl mx-auto my-12 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3 border border-amber-200">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-900">Acesso Restrito à Gestão Patrimonial</h2>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          O módulo de gestão patrimonial, tombamento contábil e inventário de bens é de alçada restrita à Diretoria Estatutária, Tesouraria e Secretaria da Igreja. O perfil <strong>{currentUser?.cargo}</strong> não possui alçada para este módulo.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Real-time Patrimonial Dashboard KPI Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1: Valor Total */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Ativo Imobilizado</span>
            <Package className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl lg:text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(valorTotal)}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Custo histórico total</p>
        </div>

        {/* KPI 2: Total Itens */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Bens Tombados</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl lg:text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {totalItens}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Com plaqueta e registro</p>
        </div>

        {/* KPI 3: Em Uso */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Em Pleno Uso</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl lg:text-2xl font-bold text-emerald-700 font-mono tabular-nums">
            {itensAtivos}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Operando normalmente</p>
        </div>

        {/* KPI 4: Manutenção */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Em Manutenção</span>
            <Wrench className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl lg:text-2xl font-bold text-amber-700 font-mono tabular-nums">
            {itensManutencao}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Aguardando reparo</p>
        </div>

        {/* KPI 5: Baixados */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-medium">Baixados / Inativos</span>
            <Trash2 className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl lg:text-2xl font-bold text-slate-600 font-mono tabular-nums">
            {itensBaixados}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Alienados ou doados</p>
        </div>
      </div>

      {/* Toolbar with Search, Category Filters and Actions */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por código de tombamento, descrição, sala ou fabricante..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-600 focus:bg-white transition-all text-slate-800"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <select
            value={categoriaFilter}
            onChange={(e) => setCategoriaFilter(e.target.value)}
            aria-label="Filtrar por categoria"
            className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 font-medium text-slate-700 focus:outline-hidden"
          >
            <option value="todas">Todas as Categorias</option>
            {categorias.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filtrar por status"
            className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 font-medium text-slate-700 focus:outline-hidden"
          >
            <option value="todos">Todos os Status</option>
            <option value="ativo">Ativo</option>
            <option value="em_manutencao">Em Manutenção</option>
            <option value="baixado_alienado">Baixado / Alienado</option>
          </select>

          <button
            onClick={handleExportCSV}
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Exportar Inventário</span>
          </button>

          {canCreate ? (
            <button
              onClick={() => {
                setEditingItem(null);
                setFormData({
                  idOrganizacao: 1,
                  categoria: 'Som e Áudio',
                  localizacaoSala: 'Templo Principal',
                  dataAquisicao: new Date().toISOString().slice(0, 10),
                  valorAquisicao: 1000,
                  vidaUtilAnos: 5,
                  taxaDepreciacaoAnual: 20,
                  estadoConservacao: 'Bom',
                  status: 'ativo'
                });
                setIsNovoModalOpen(true);
              }}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Tombar Novo Bem</span>
            </button>
          ) : (
            <div className="px-3 py-1.5 text-[11px] font-medium text-slate-500 bg-slate-100 rounded-lg border border-slate-200 flex items-center gap-1.5 select-none">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Consulta Patrimonial</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Patrimony CRUD Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Tombamento</th>
                <th className="py-3 px-4">Descrição do Bem & Fabricante</th>
                <th className="py-3 px-4">Categoria & Sala</th>
                <th className="py-3 px-4">Valor (R$) & Aquisição</th>
                <th className="py-3 px-4">Estado & Status</th>
                <th className="py-3 px-4">Responsável</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatrimonio.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* Tombamento */}
                  <td className="py-3 px-4 font-mono font-bold text-blue-700">
                    {item.codigoTombamento}
                  </td>

                  {/* Descrição */}
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900 leading-tight">
                      {item.descricao}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.fabricante ? `${item.fabricante} ${item.modelo || ''}` : 'Fabricante não informado'}
                      {item.numeroSerie ? ` · S/N: ${item.numeroSerie}` : ''}
                    </div>
                  </td>

                  {/* Categoria & Sala */}
                  <td className="py-3 px-4 text-slate-700">
                    <div className="font-medium text-slate-900">{item.categoria}</div>
                    <div className="text-[11px] text-slate-500">{item.localizacaoSala}</div>
                  </td>

                  {/* Valor & Aquisição */}
                  <td className="py-3 px-4 font-mono">
                    <div className="font-bold text-slate-900">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.valorAquisicao)}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Compra: {new Date(item.dataAquisicao).toLocaleDateString('pt-BR')}
                    </div>
                  </td>

                  {/* Estado & Status */}
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-800 text-[11px]">
                      {item.estadoConservacao}
                    </div>
                    <div>
                      {item.status === 'ativo' && (
                        <span className="text-[10px] font-semibold text-emerald-700">Ativo / Em Uso</span>
                      )}
                      {item.status === 'em_manutencao' && (
                        <span className="text-[10px] font-semibold text-amber-700">Em Manutenção</span>
                      )}
                      {item.status === 'baixado_alienado' && (
                        <span className="text-[10px] font-semibold text-slate-500">Baixado / Alienado</span>
                      )}
                    </div>
                  </td>

                  {/* Responsável */}
                  <td className="py-3 px-4 text-[11px] text-slate-600">
                    {item.responsavelNome || 'Secretaria Geral'}
                  </td>

                  {/* Ações */}
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setTermoItem(item)}
                        title="Emitir Termo de Responsabilidade / Cautela"
                        className="p-1.5 rounded-md text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <button
                          onClick={() => handleOpenEdit(item)}
                          title="Editar Bem"
                          className="p-1.5 rounded-md text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                      {canDelete && (
                        <button
                          onClick={() => {
                            if (confirm(`Deseja baixar o bem ${item.codigoTombamento} (${item.descricao})?`)) {
                              onDeletePatrimonio(item.id);
                            }
                          }}
                          title="Dar Baixa no Inventário"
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
          <span>Exibindo {filteredPatrimonio.length} de {patrimonio.length} itens patrimoniais</span>
          <span className="font-mono text-[11px]">Inventário Contábil Atualizado</span>
        </div>
      </div>

      {/* Add / Edit Asset Modal */}
      {isNovoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingItem ? 'Editar Bem Patrimonial' : 'Tobar Novo Bem Patrimonial'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsNovoModalOpen(false);
                  setEditingItem(null);
                }}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Código de Tombamento
                  </label>
                  <input
                    type="text"
                    placeholder="Auto gerado se vazio"
                    value={formData.codigoTombamento || ''}
                    onChange={(e) => setFormData({ ...formData, codigoTombamento: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Descrição do Bem *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Projetor Laser 5000 Lumens Full HD"
                    value={formData.descricao || ''}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoria
                  </label>
                  <select
                    value={formData.categoria || 'Som e Áudio'}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    {categorias.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Localização / Sala
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Templo Principal, Estúdio"
                    value={formData.localizacaoSala || ''}
                    onChange={(e) => setFormData({ ...formData, localizacaoSala: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Responsável pela Guarda
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Diác. Samuel Ribeiro"
                    value={formData.responsavelNome || ''}
                    onChange={(e) => setFormData({ ...formData, responsavelNome: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fabricante
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Behringer, Yamaha, Sony"
                    value={formData.fabricante || ''}
                    onChange={(e) => setFormData({ ...formData, fabricante: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Modelo
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: X32 Compact"
                    value={formData.modelo || ''}
                    onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Número de Série
                  </label>
                  <input
                    type="text"
                    placeholder="SN-123456"
                    value={formData.numeroSerie || ''}
                    onChange={(e) => setFormData({ ...formData, numeroSerie: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Valor de Aquisição (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.valorAquisicao || ''}
                    onChange={(e) => setFormData({ ...formData, valorAquisicao: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Data de Aquisição
                  </label>
                  <input
                    type="date"
                    value={formData.dataAquisicao || ''}
                    onChange={(e) => setFormData({ ...formData, dataAquisicao: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Vida Útil Estimada (Anos)
                  </label>
                  <input
                    type="number"
                    value={formData.vidaUtilAnos || 5}
                    onChange={(e) => setFormData({ ...formData, vidaUtilAnos: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estado de Conservação
                  </label>
                  <select
                    value={formData.estadoConservacao || 'Bom'}
                    onChange={(e) => setFormData({ ...formData, estadoConservacao: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="Novo">Novo</option>
                    <option value="Excelente">Excelente</option>
                    <option value="Bom">Bom</option>
                    <option value="Regular">Regular</option>
                    <option value="Danificado">Danificado</option>
                    <option value="Inoperante">Inoperante</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Operacional
                  </label>
                  <select
                    value={formData.status || 'ativo'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="ativo">Ativo / Em Uso</option>
                    <option value="em_manutencao">Em Manutenção / Assistência</option>
                    <option value="baixado_alienado">Baixado / Alienado</option>
                    <option value="cedido_cautela">Cedido sob Cautela</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Observações e Histórico de Manutenção
                </label>
                <textarea
                  rows={2}
                  placeholder="Informações adicionais sobre garantia, notas fiscais, reparos..."
                  value={formData.observacoes || ''}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsNovoModalOpen(false);
                    setEditingItem(null);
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
                  <span>{editingItem ? 'Salvar Alterações' : 'Concluir Tombamento'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Termo de Cautela e Responsabilidade Modal (Imprimível) */}
      {termoItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Termo de Responsabilidade & Cautela Patrimonial
                </h3>
              </div>
              <button
                onClick={() => setTermoItem(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700 leading-relaxed">
              <div className="text-center border-b border-slate-200 pb-3">
                <h4 className="font-bold text-sm text-slate-900 uppercase">
                  Comunidade da Fé · Gestão Patrimonial
                </h4>
                <p className="text-[11px] text-slate-500">
                  Comprovante oficial de entrega e custódia de bem patrimonial
                </p>
              </div>

              <p>
                Pelo presente instrumento, declara-se que o bem discriminado abaixo fica sob a guarda, zelo e responsabilidade direta de <strong>{termoItem.responsavelNome || 'Membro Responsável'}</strong>, para uso exclusivo nas atividades eclesiásticas da igreja:
              </p>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-[11px] space-y-1">
                <div><strong>Tombamento:</strong> {termoItem.codigoTombamento}</div>
                <div><strong>Descrição:</strong> {termoItem.descricao}</div>
                <div><strong>Categoria:</strong> {termoItem.categoria}</div>
                <div><strong>Fabricante/Modelo:</strong> {termoItem.fabricante || 'N/A'} {termoItem.modelo || ''}</div>
                <div><strong>Valor Contábil:</strong> {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(termoItem.valorAquisicao)}</div>
                <div><strong>Local Designado:</strong> {termoItem.localizacaoSala}</div>
              </div>

              <p className="text-[11px] text-slate-500">
                O responsável compromete-se a zelar pelo bom estado de conservação do equipamento, comunicando de imediato qualquer avaria ou necessidade de manutenção à Tesouraria e Diretoria Estatutária.
              </p>

              <div className="pt-8 grid grid-cols-2 gap-6 text-center text-[10px]">
                <div>
                  <div className="border-b border-slate-400 mb-1" />
                  <p className="font-semibold text-slate-800">Assinatura do Responsável</p>
                  <p className="text-slate-500">{termoItem.responsavelNome || 'Custodiante'}</p>
                </div>
                <div>
                  <div className="border-b border-slate-400 mb-1" />
                  <p className="font-semibold text-slate-800">Diretoria / Patrimônio</p>
                  <p className="text-slate-500">Presb. Marcos Aurélio (Tesoureiro)</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setTermoItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Fechar
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Termo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
