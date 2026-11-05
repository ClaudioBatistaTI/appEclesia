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
    modulosPermitidos: ['dashboard', 'membros', 'patrimonio', 'eventos', 'email', 'estudos', 'docs'],
    isDiretoria: true
  },
  tesouraria: {
    role: 'tesouraria',
    nomeExibicao: 'Diretoria / Tesouraria',
    descricao: 'Gestão financeira e patrimonial completa, tombamento e indicadores contábeis. Acesso a membros em modo consulta.',
    corBadge: 'border-amber-500/30',
    corTexto: 'text-amber-800',
    bgBadge: 'bg-amber-50',
    alçada: 'Gestão Financeira & Ativos Contábeis',
    modulosPermitidos: ['dashboard', 'patrimonio', 'membros', 'eventos', 'email', 'estudos', 'docs'],
    isDiretoria: true
  },
  secretaria: {
    role: 'secretaria',
    nomeExibicao: 'Secretaria Geral Executiva',
    descricao: 'Cadastro e manutenção de membros, emissão de carteirinhas, agenda de eventos e mala direta pastoral.',
    corBadge: 'border-emerald-500/30',
    corTexto: 'text-emerald-800',
    bgBadge: 'bg-emerald-50',
    alçada: 'Gestão de Secretaria & Comunicação',
    modulosPermitidos: ['dashboard', 'membros', 'eventos', 'email', 'estudos', 'docs'],
    isDiretoria: false
  },
  obreiro_lider: {
    role: 'obreiro_lider',
    nomeExibicao: 'Corpo de Obreiros / Diaconia',
    descricao: 'Acompanhamento do rebanho, agenda de cultos e departamentos, estudos e assistência nos serviços.',
    corBadge: 'border-purple-500/30',
    corTexto: 'text-purple-800',
    bgBadge: 'bg-purple-50',
    alçada: 'Liderança Ministerial & Operacional',
    modulosPermitidos: ['dashboard', 'membros', 'eventos', 'estudos'],
    isDiretoria: false
  },
  membro_ebd: {
    role: 'membro_ebd',
    nomeExibicao: 'Membro / Professor da EBD',
    descricao: 'Acesso à área de estudos bíblicos, agenda pública de eventos e consulta da própria carteirinha de membro.',
    corBadge: 'border-slate-400/30',
    corTexto: 'text-slate-700',
    bgBadge: 'bg-slate-100',
    alçada: 'Membro Comungante & Ensino Bíblico',
    modulosPermitidos: ['estudos', 'eventos', 'dashboard'],
    isDiretoria: false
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
    cargo: 'Pastor Presidente (Diretoria)',
    role: 'pastor_presidente',
    avatarInitials: 'CE',
    congregacao: 'Kubitschek',
    isDiretoria: true,
    roleDescription: 'Membro da Diretoria Estatutária. Acesso irrestrito à Gestão Financeira, Patrimonial e Eclesiástica.',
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
    cargo: '1º Tesoureiro Estatutário (Diretoria)',
    role: 'tesouraria',
    avatarInitials: 'MG',
    congregacao: 'Recreio dos Olhos',
    isDiretoria: true,
    roleDescription: 'Membro da Diretoria Estatutária. Responsável pelo controle de gestão financeira e patrimonial.',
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
    congregacao: 'Kubitschek',
    isDiretoria: false,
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
    congregacao: 'São Gabriel',
    isDiretoria: false,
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
    congregacao: 'São João do Jabuti',
    isDiretoria: false,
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
    categoria: 'Gestão Financeira & Patrimônio',
    permissao: 'Controle Financeiro e Patrimonial (Exclusivo Diretoria)',
    pastor_presidente: true,
    tesouraria: true,
    secretaria: false,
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
