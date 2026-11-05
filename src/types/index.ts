export type CategoriaMembro = 'pastor' | 'obreiro' | 'diretoria' | 'membro' | 'congregado';

export type StatusMembro = 'ativo' | 'em_disciplina' | 'transferido' | 'inativo';

export type TipoAuxilio = 'cesta_basica' | 'auxilio_medicamento' | 'auxilio_financeiro' | 'cesta_higiene' | 'transporte' | 'outro';

export interface FichaMedica {
  tipoSanguineo?: string;
  alergias?: string;
  doencasCronicas?: string;
  medicamentosContinuos?: string;
  pcd?: boolean;
  descricaoPcd?: string;
  contatoEmergenciaNome: string;
  contatoEmergenciaParentesco: string;
  contatoEmergenciaTelefone: string;
}

export interface AuxilioSocial {
  id?: number;
  tipoAuxilio: TipoAuxilio;
  descricao: string;
  valorEstimado: number;
  dataConcessao: string;
  periodicidade: 'pontual' | 'mensal' | 'trimestral';
  status: 'ativo' | 'em_analise' | 'concluido' | 'suspenso';
  parecerPastoral?: string;
}

export interface Membro {
  id: number;
  idOrganizacao: number;
  ideIgreja: string;
  nomeCompleto: string;
  cpf: string;
  rg?: string;
  orgaoEmissor?: string;
  dataNascimento: string;
  genero: 'M' | 'F';
  estadoCivil: 'Solteiro(a)' | 'Casado(a)' | 'Divorciado(a)' | 'Viúvo(a)' | 'União Estável';
  nomeConjuge?: string;
  telefone?: string;
  whatsapp?: string;
  email?: string;
  cep?: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cargoEclesiastico: string;
  categoria: CategoriaMembro;
  cargoDiretoria?: string; // Ex: Presidente, 1º Tesoureiro, 1º Secretário
  dataBatismoAguas?: string;
  batismoEspiritoSanto?: boolean;
  status: StatusMembro;
  fotoUrl?: string;
  fichaMedica?: FichaMedica;
  auxilioSocial?: AuxilioSocial;
  dataCadastro: string;
}

export type CategoriaPatrimonio = 
  | 'Mobiliário'
  | 'Som e Áudio'
  | 'Iluminação'
  | 'Instrumentos Musicais'
  | 'Equipamentos TI'
  | 'Veículos'
  | 'Eletrodomésticos'
  | 'Imóveis';

export type EstadoConservacao = 'Novo' | 'Excelente' | 'Bom' | 'Regular' | 'Danificado' | 'Inoperante';

export type StatusPatrimonio = 'ativo' | 'em_manutencao' | 'baixado_alienado' | 'cedido_cautela';

export interface BemPatrimonial {
  id: number;
  idOrganizacao: number;
  codigoTombamento: string;
  descricao: string;
  categoria: CategoriaPatrimonio;
  fabricante?: string;
  modelo?: string;
  numeroSerie?: string;
  localizacaoSala: string;
  dataAquisicao: string;
  valorAquisicao: number;
  vidaUtilAnos: number;
  taxaDepreciacaoAnual: number;
  estadoConservacao: EstadoConservacao;
  status: StatusPatrimonio;
  responsavelNome?: string;
  observacoes?: string;
}

export interface EventoIgreja {
  id: number;
  idOrganizacao: number;
  idDepartamento?: number;
  titulo: string;
  tipoEvento: 'Culto Regular' | 'Santa Ceia' | 'Reunião de Obreiros' | 'Assembleia Geral' | 'Vigília' | 'Batismo' | 'Ensaio' | 'Conferência';
  dataHoraInicio: string;
  dataHoraFim?: string;
  localEvento: string;
  preletor?: string;
  publicoAlvo: string;
  descricao?: string;
  status: 'confirmado' | 'planejamento' | 'concluido' | 'cancelado';
}

export interface Organizacao {
  id: number;
  nomeIgreja: string;
  tipo: 'sede' | 'congregacao' | 'sub-congregacao';
  cnpj?: string;
  pastorResponsavel: string;
  telefone?: string;
  email?: string;
  cidade: string;
  uf: string;
  capacidadeMembros: number;
}

export interface Departamento {
  id: number;
  idOrganizacao: number;
  nomeDepartamento: string;
  sigla?: string;
  liderNome: string;
  viceLiderNome?: string;
  publicoAlvo: string;
}

export interface EstudoTeologico {
  id: number;
  titulo: string;
  categoria: 'Teologia Sistemática' | 'Homilética e Sermões' | 'Lições EBD' | 'Liderança Cristã' | 'História da Igreja' | 'Devocional Diário';
  autor: string;
  versiculoChave: string;
  resumo: string;
  conteudo: string;
  tempoLeituraMinutos: number;
  tags: string[];
  dataPublicacao: string;
}

export interface CampanhaEmail {
  id: number;
  assunto: string;
  modalidade: 'individual' | 'grupo';
  grupoDestinatarios: string;
  destinatarioNome?: string;
  totalDestinatarios: number;
  dataEnvio: string;
  status: 'enviado' | 'fila' | 'falha';
  corpoMensagem: string;
}
