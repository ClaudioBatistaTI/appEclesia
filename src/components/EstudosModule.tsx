import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Plus, 
  Bookmark, 
  Printer, 
  Clock, 
  X, 
  Check
} from 'lucide-react';
import { EstudoTeologico } from '../types';

interface EstudosModuleProps {
  estudos: EstudoTeologico[];
  onAddEstudo: (estudo: EstudoTeologico) => void;
}

export const EstudosModule: React.FC<EstudosModuleProps> = ({
  estudos,
  onAddEstudo,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaFilter, setCategoriaFilter] = useState<string>('todas');
  const [selectedEstudo, setSelectedEstudo] = useState<EstudoTeologico>(estudos[0] || null);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isNovoModalOpen, setIsNovoModalOpen] = useState(false);

  // New Study Form
  const [formEstudo, setFormEstudo] = useState<Partial<EstudoTeologico>>({
    categoria: 'Teologia Sistemática',
    autor: 'Pr. Carlos Eduardo Antunes',
    tempoLeituraMinutos: 6,
    tags: []
  });
  const [tagInput, setTagInput] = useState('');

  const categorias = [
    'todas',
    'Teologia Sistemática',
    'Homilética e Sermões',
    'Lições EBD',
    'Liderança Cristã',
    'História da Igreja',
    'Devocional Diário'
  ];

  const filteredEstudos = estudos.filter(e => {
    const matchesSearch = 
      e.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.resumo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.versiculoChave.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCat = categoriaFilter === 'todas' || e.categoria === categoriaFilter;
    return matchesSearch && matchesCat;
  });

  const handleSaveEstudo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEstudo.titulo || !formEstudo.conteudo) {
      alert('Título e conteúdo são obrigatórios.');
      return;
    }

    const payload: EstudoTeologico = {
      id: Date.now(),
      titulo: formEstudo.titulo || '',
      categoria: formEstudo.categoria as any || 'Teologia Sistemática',
      autor: formEstudo.autor || 'Corpo Pastoral',
      versiculoChave: formEstudo.versiculoChave || 'Palavra de Deus',
      resumo: formEstudo.resumo || formEstudo.conteudo.slice(0, 140) + '...',
      conteudo: formEstudo.conteudo || '',
      tempoLeituraMinutos: Number(formEstudo.tempoLeituraMinutos) || 5,
      tags: tagInput ? tagInput.split(',').map(t => t.trim()) : ['teologia', 'biblia'],
      dataPublicacao: new Date().toISOString().slice(0, 10)
    };

    onAddEstudo(payload);
    setSelectedEstudo(payload);
    setIsNovoModalOpen(false);
    setFormEstudo({
      categoria: 'Teologia Sistemática',
      autor: 'Pr. Carlos Eduardo Antunes',
      tempoLeituraMinutos: 6,
      tags: []
    });
    setTagInput('');
  };

  const getFontSizeClass = () => {
    if (fontSize === 'large') return 'text-sm leading-relaxed';
    if (fontSize === 'xlarge') return 'text-base leading-loose';
    return 'text-xs leading-relaxed';
  };

  return (
    <div className="space-y-6">
      {/* Top Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar estudos, passagens bíblicas, sermões..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-600 focus:bg-white text-slate-800"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-100 rounded-lg">
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoriaFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                categoriaFilter === cat
                  ? 'bg-white text-blue-600 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'todas' ? 'Todos os Materiais' : cat}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsNovoModalOpen(true)}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Publicar Estudo / Sermão</span>
        </button>
      </div>

      {/* Two Column Grid: Articles Master-Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Article List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            Biblioteca Teológica ({filteredEstudos.length})
          </div>

          <div className="space-y-2.5 max-h-[75vh] overflow-y-auto pr-1">
            {filteredEstudos.map((estudo) => (
              <div
                key={estudo.id}
                onClick={() => setSelectedEstudo(estudo)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                  selectedEstudo?.id === estudo.id
                    ? 'bg-blue-50/70 border-blue-600 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-blue-700">
                      {estudo.categoria}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {estudo.tempoLeituraMinutos} min
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-tight">
                    {estudo.titulo}
                  </h4>

                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                    {estudo.resumo}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Por {estudo.autor}</span>
                  <span className="font-mono">{new Date(estudo.dataPublicacao).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Immersive Theological Reader (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 md:p-8 shadow-xs">
          {selectedEstudo ? (
            <div className="space-y-6">
              {/* Header with Reading Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                      {selectedEstudo.categoria}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-xs text-slate-500">
                      Publicado em {new Date(selectedEstudo.dataPublicacao).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                    {selectedEstudo.titulo}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Autor: <strong>{selectedEstudo.autor}</strong>
                  </p>
                </div>

                {/* Font Size & Print Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                    <button
                      onClick={() => setFontSize('normal')}
                      className={`px-2 py-1 rounded font-medium cursor-pointer ${fontSize === 'normal' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
                    >
                      A
                    </button>
                    <button
                      onClick={() => setFontSize('large')}
                      className={`px-2 py-1 rounded font-semibold cursor-pointer ${fontSize === 'large' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
                    >
                      A+
                    </button>
                    <button
                      onClick={() => setFontSize('xlarge')}
                      className={`px-2 py-1 rounded font-bold cursor-pointer ${fontSize === 'xlarge' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
                    >
                      A++
                    </button>
                  </div>

                  <button
                    onClick={() => window.print()}
                    title="Imprimir Estudo"
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Key Scripture Box */}
              <div className="p-4 bg-blue-50/80 border-l-4 border-blue-600 rounded-r-xl space-y-1">
                <span className="text-[11px] uppercase tracking-wider font-bold text-blue-800 block">
                  Texto Áureo / Versículo Chave:
                </span>
                <p className="text-xs md:text-sm font-serif italic text-blue-950 font-medium leading-relaxed">
                  "{selectedEstudo.versiculoChave}"
                </p>
              </div>

              {/* Content Body with Markdown Rendering */}
              <div className={`text-slate-800 space-y-4 font-sans ${getFontSizeClass()}`}>
                {selectedEstudo.conteudo.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h3 key={index} className="text-base font-bold text-slate-900 pt-4 border-b border-slate-100 pb-1">
                        {paragraph.replace('## ', '')}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith('### ')) {
                    return (
                      <h4 key={index} className="text-sm font-semibold text-slate-800 pt-2">
                        {paragraph.replace('### ', '')}
                      </h4>
                    );
                  }
                  if (paragraph.startsWith('- ')) {
                    return (
                      <ul key={index} className="list-disc list-inside space-y-1 pl-2 text-slate-700">
                        {paragraph.split('\n').map((item, itemIdx) => (
                          <li key={itemIdx}>{item.replace('- ', '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={index} className="text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Tags Footer */}
              <div className="pt-6 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs text-slate-500">
                <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold">Temas:</span>
                {selectedEstudo.tags.map((tag, idx) => (
                  <span key={idx} className="font-mono text-[10px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-xs">
              Selecione um estudo na biblioteca à esquerda para iniciar a leitura.
            </div>
          )}
        </div>
      </div>

      {/* Modal Publish New Study */}
      {isNovoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Publicar Estudo Teológico ou Esboço
                </h3>
              </div>
              <button
                onClick={() => setIsNovoModalOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEstudo} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título do Estudo ou Sermão *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: A Doutrina da Trindade nas Escrituras"
                  value={formEstudo.titulo || ''}
                  onChange={(e) => setFormEstudo({ ...formEstudo, titulo: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoria Teológica
                  </label>
                  <select
                    value={formEstudo.categoria || 'Teologia Sistemática'}
                    onChange={(e) => setFormEstudo({ ...formEstudo, categoria: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="Teologia Sistemática">Teologia Sistemática</option>
                    <option value="Homilética e Sermões">Homilética e Sermões</option>
                    <option value="Lições EBD">Lições EBD</option>
                    <option value="Liderança Cristã">Liderança Cristã</option>
                    <option value="História da Igreja">História da Igreja</option>
                    <option value="Devocional Diário">Devocional Diário</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Autor / Preletor
                  </label>
                  <input
                    type="text"
                    value={formEstudo.autor || ''}
                    onChange={(e) => setFormEstudo({ ...formEstudo, autor: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Versículo Chave / Referência Bíblica
                </label>
                <input
                  type="text"
                  placeholder="Ex: João 14:6 - Eu sou o caminho, a verdade e a vida..."
                  value={formEstudo.versiculoChave || ''}
                  onChange={(e) => setFormEstudo({ ...formEstudo, versiculoChave: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-serif italic"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Resumo Conciso
                </label>
                <input
                  type="text"
                  placeholder="Síntese de 1 ou 2 frases sobre o tema tratado..."
                  value={formEstudo.resumo || ''}
                  onChange={(e) => setFormEstudo({ ...formEstudo, resumo: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Conteúdo do Estudo (Suporta formatação com ## e marcadores) *
                </label>
                <textarea
                  rows={8}
                  required
                  placeholder="Escreva ou cole aqui a lição, sermão ou devocional..."
                  value={formEstudo.conteudo || ''}
                  onChange={(e) => setFormEstudo({ ...formEstudo, conteudo: e.target.value })}
                  className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-sans leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tags (separadas por vírgula)
                  </label>
                  <input
                    type="text"
                    placeholder="teologia, fe, discipulado"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tempo Estimado de Leitura (Minutos)
                  </label>
                  <input
                    type="number"
                    value={formEstudo.tempoLeituraMinutos || 5}
                    onChange={(e) => setFormEstudo({ ...formEstudo, tempoLeituraMinutos: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNovoModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Publicar Material</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
