export type UserRole = 
  | 'pastor_presidente' 
  | 'tesouraria' 
  | 'secretaria' 
  | 'obreiro_lider' 
  | 'membro_ebd';

export type Permission = 
  | 'dashboard:view'
  | 'membros:view'
  | 'membros:view_sensitive' // Visualizar CPF/RG completos, ficha médica e auxílio
  | 'membros:create'
  | 'membros:edit'
  | 'membros:delete'
  | 'membros:carteirinha'
  | 'patrimonio:view'
  | 'patrimonio:create'
  | 'patrimonio:edit'
  | 'patrimonio:delete' // Dar baixa em bens
  | 'eventos:view'
  | 'eventos:manage'
  | 'email:view'
  | 'email:send'
  | 'estudos:view'
  | 'estudos:manage'
  | 'docs:view'
  | 'users:manage';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  nome: string;
  cargo: string;
  role: UserRole;
  avatarInitials: string;
  congregacao: string;
  roleDescription: string;
  permissions: Permission[];
  isDiretoria: boolean;
}

export interface RoleDefinition {
  role: UserRole;
  nomeExibicao: string;
  descricao: string;
  corBadge: string;
  corTexto: string;
  bgBadge: string;
  alçada: string;
  modulosPermitidos: string[];
  isDiretoria: boolean;
}
