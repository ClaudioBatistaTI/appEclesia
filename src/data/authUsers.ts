import { AuthUser, RoleDefinition, UserRole } from '../types/auth';

export const ROLE_DEFINITIONS: Record<UserRole, RoleDefinition> = {
  pastor_presidente: {
    role: 'pastor_presidente',
    nomeExibicao: 'Pastor Presidente (Admin Master)',
    descricao: 'Acesso total e irrestrito a todos os módulos, dados confidenciais, relatórios e configurações.',
    corBadge: 'border-blue-500/30',
    corTexto: 'text-blue-700',
    bgBadge: 'bg-blue-50',
    alçada: 'Superadministrador · Alçada Máxima',
    modulosPermitidos: ['dashboard', 'membros', 'patrimonio', 'eventos', 'email', 'estudos', 'docs']
  },
  tesouraria: {
    role: 'tesouraria',
    nomeExibicao: 'Diretoria / Tesouraria',
    descricao: 'Gestão completa do patrimônio, tombamento e indicadores contábeis. Acesso a membros em modo consulta.',
    corBadge: 'border-amber-500/30',
    corTexto: 'text-amber-800',
    bgBadge: 'bg-amber-50',
    alçada: 'Gestão Financeira & Ativos Contábeis',
    modulosPermitidos: ['dashboard', 'patrimonio', 'membros', 'eventos', 'email', 'estudos', 'docs']
  },
  secretaria: {
    role: 'secretaria',
    nomeExibicao: 'Secretaria Geral Executiva',
    descricao: 'Cadastro e manutenção de membros, emissão de carteirinhas, agenda de eventos e mala direta pastoral.',
    corBadge: 'border-emerald-500/30',
    corTexto: 'text-emerald-800',
    bgBadge: 'bg-emerald-50',
    alçada: 'Gestão de Secretaria & Comunicação',
    modulosPermitidos: ['dashboard', 'membros', 'eventos', 'email', 'estudos', 'patrimonio', 'docs']
  },
  obreiro_lider: {
    role: 'obreiro_lider',
    nomeExibicao: 'Corpo de Obreiros / Diaconia',
    descricao: 'Acompanhamento do rebanho, agenda de cultos e departamentos, estudos e assistência nos serviços.',
    corBadge: 'border-purple-500/30',
    corTexto: 'text-purple-800',
    bgBadge: 'bg-purple-50',
    alçada: 'Liderança Ministerial & Operacional',
    modulosPermitidos: ['dashboard', 'membros', 'eventos', 'estudos']
  },
  membro_ebd: {
    role: 'membro_ebd',
    nomeExibicao: 'Membro / Professor da EBD',
    descricao: 'Acesso à área de estudos bíblicos, agenda pública de eventos e consulta da própria carteirinha de membro.',
    corBadge: 'border-slate-400/30',
    corTexto: 'text-slate-700',
    bgBadge: 'bg-slate-100',
    alçada: 'Membro Comungante & Ensino Bíblico',
    modulosPermitidos: ['estudos', 'eventos', 'dashboard']
  }
};

export interface UserAccount extends AuthUser {
  senha: string;
}

export const INITIAL_USERS: UserAccount[] = [
  {
    id: 'user_1',
    username: 'pastor',
    email: 'pastor@eclesiagest.com.br',
    senha: '123',
    nome: 'Pr. Carlos Eduardo Rocha',
    cargo: 'Pastor Presidente',
    role: 'pastor_presidente',
    avatarInitials: 'CE',
    congregacao: 'Sede Vitória (Central)',
    roleDescription: 'Acesso total a todos os cadastros, finanças, fichas médicas e relatórios estratégicos.',
    permissions: [
      'dashboard:view',
      'membros:view',
      'membros:view_sensitive',
      'membros:create',
      'membros:edit',
      'membros:delete',
      'membros:carteirinha',
      'patrimonio:view',
      'patrimonio:create',
      'patrimonio:edit',
      'patrimonio:delete',
      'eventos:view',
      'eventos:manage',
      'email:view',
      'email:send',
      'estudos:view',
      'estudos:manage',
      'docs:view',
      'users:manage'
    ]
  },
  {
    id: 'user_2',
    username: 'tesoureiro',
    email: 'tesouraria@eclesiagest.com.br',
    senha: '123',
    nome: 'Dc. Marcelo Guimarães',
    cargo: '1º Tesoureiro Estatutário',
    role: 'tesouraria',
    avatarInitials: 'MG',
    congregacao: 'Sede Vitória (Central)',
    roleDescription: 'Responsável pelo tombamento, depreciação de bens e balanço patrimonial.',
    permissions: [
      'dashboard:view',
      'patrimonio:view',
      'patrimonio:create',
      'patrimonio:edit',
      'patrimonio:delete',
      'membros:view',
      'eventos:view',
      'email:view',
      'email:send',
      'estudos:view',
      'docs:view'
    ]
  },
  {
    id: 'user_3',
    username: 'secretaria',
    email: 'secretaria@eclesiagest.com.br',
    senha: '123',
    nome: 'Irmã Débora Vasconcelos',
    cargo: '1ª Secretária Geral',
    role: 'secretaria',
    avatarInitials: 'DV',
    congregacao: 'Sede Vitória (Central)',
    roleDescription: 'Gestão de fichas de membros, batismos, carteirinhas e comunicados oficiais.',
    permissions: [
      'dashboard:view',
      'membros:view',
      'membros:view_sensitive',
      'membros:create',
      'membros:edit',
      'membros:carteirinha',
      'eventos:view',
      'eventos:manage',
      'email:view',
      'email:send',
      'patrimonio:view',
      'estudos:view',
      'docs:view'
    ]
  },
  {
    id: 'user_4',
    username: 'obreiro',
    email: 'obreiro@eclesiagest.com.br',
    senha: '123',
    nome: 'Ev. Josué Ribeiro',
    cargo: 'Evangelista & Diácono Coordenador',
    role: 'obreiro_lider',
    avatarInitials: 'JR',
    congregacao: 'Congr. Esperança (Vila Velha)',
    roleDescription: 'Acompanhamento do corpo ministerial, escalas e departamento de missões.',
    permissions: [
      'dashboard:view',
      'membros:view',
      'eventos:view',
      'eventos:manage',
      'estudos:view'
    ]
  },
  {
    id: 'user_5',
    username: 'membro',
    email: 'membro@eclesiagest.com.br',
    senha: '123',
    nome: 'Prof. Marcos Andrade',
    cargo: 'Membro & Professor da EBD',
    role: 'membro_ebd',
    avatarInitials: 'MA',
    congregacao: 'Sede Vitória (Central)',
    roleDescription: 'Acesso à área de estudos teológicos, devocionais diários e agenda da igreja.',
    permissions: [
      'estudos:view',
      'eventos:view',
      'dashboard:view'
    ]
  }
];

export const PERMISSION_MATRIX = [
  {
    categoria: 'Painel Geral & Métricas',
    permissao: 'Acesso ao Dashboard e Gráficos',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: true,
    obreiro_lider: true,
    membro_ebd: true
  },
  {
    categoria: 'Membros',
    permissao: 'Consultar Lista de Membros',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: true,
    obreiro_lider: true,
    membro_ebd: false
  },
  {
    categoria: 'Membros',
    permissao: 'Cadastrar e Editar Membros',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: true,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Membros',
    permissao: 'Excluir / Inativar Membro',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: false,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Membros',
    permissao: 'Emitir Carteirinha Oficial',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: true,
    obreiro_lider: false,
    membro_ebd: true // Apenas a própria carteirinha
  },
  {
    categoria: 'Membros',
    permissao: 'Acessar Ficha Médica e Auxílio Social Sigiloso',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: true,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Patrimônio',
    permissao: 'Consultar Bens e Inventário',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: true,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Patrimônio',
    permissao: 'Tombar Bens, Editar Valores e Depreciação',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: false,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Patrimônio',
    permissao: 'Baixar / Alienar Bem Patrimonial',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: false,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Eventos & Agenda',
    permissao: 'Criar Cultos, Vigílias e Reuniões',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: true,
    obreiro_lider: true,
    membro_ebd: false
  },
  {
    categoria: 'Comunicação',
    permissao: 'Disparar E-mails e Mala Direta em Grupo',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: true,
    obreiro_lider: false,
    membro_ebd: false
  },
  {
    categoria: 'Teologia & EBD',
    permissao: 'Acessar Estudos, Sermões e Lições',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: true,
    obreiro_lider: true,
    membro_ebd: true
  },
  {
    categoria: 'Administração',
    permissao: 'Gestão de Usuários e Cargos',
    pastor_presidente: true,
    tesouraria: false,
    secretaria: false,
    obreiro_lider: false,
    membro_ebd: false
  }
];
