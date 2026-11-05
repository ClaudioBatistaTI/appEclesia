import React, { useState } from 'react';
import { 
  Church, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  AlertCircle, 
  KeyRound, 
  Users, 
  Package, 
  BookOpen, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { AuthUser, UserRole } from '../types/auth';
import { INITIAL_USERS, ROLE_DEFINITIONS } from '../data/authUsers';

interface LoginScreenProps {
  onLogin: (user: AuthUser) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [identifier, setIdentifier] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDemoRole, setSelectedDemoRole] = useState<UserRole>('pastor_presidente');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!identifier.trim()) {
      setErrorMessage('Informe seu usuário ou e-mail.');
      return;
    }

    if (!senha.trim()) {
      setErrorMessage('Digite sua senha de acesso.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const trimmed = identifier.trim().toLowerCase();
      const user = INITIAL_USERS.find(
        u => (u.username.toLowerCase() === trimmed || u.email.toLowerCase() === trimmed)
      );

      if (!user) {
        setIsLoading(false);
        setErrorMessage('Usuário ou e-mail não encontrado no sistema.');
        return;
      }

      if (user.senha !== senha) {
        setIsLoading(false);
        setErrorMessage('Senha incorreta. Verifique as credenciais ou utilize os acessos rápidos abaixo.');
        return;
      }

      setIsLoading(false);
      onLogin(user);
    }, 350);
  };

  const handleQuickSelect = (role: UserRole) => {
    const user = INITIAL_USERS.find(u => u.role === role);
    if (user) {
      setSelectedDemoRole(role);
      setIdentifier(user.username);
      setSenha(user.senha);
      setErrorMessage('');
    }
  };

  const handleQuickLoginDirect = (role: UserRole) => {
    const user = INITIAL_USERS.find(u => u.role === role);
    if (user) {
      setSelectedDemoRole(role);
      setIdentifier(user.username);
      setSenha(user.senha);
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onLogin(user);
      }, 250);
    }
  };

  const currentRoleDef = ROLE_DEFINITIONS[selectedDemoRole];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-850 to-blue-950 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 text-slate-100 font-sans">
      <div className="max-w-4xl w-full mx-auto">
        
        {/* Top Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-500/30 mb-4 ring-4 ring-blue-500/20">
            <Church className="w-9 h-9" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            EclésiaGest
          </h1>
          <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
            Sistema Integrado de Gestão Eclesiástica & Patrimonial
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-xs text-blue-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Autenticação com Controle de Acesso Baseado em Cargos (RBAC)</span>
          </div>
        </div>

        {/* Main Grid: Form + Quick Role Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column 1: Login Form (7 cols) */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                    Acesso ao Sistema
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Digite suas credenciais eclesiásticas para continuar
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-semibold">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Ambiente Protegido</span>
                </div>
              </div>

              {errorMessage && (
                <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div className="flex-1 font-medium">{errorMessage}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Usuário ou E-mail
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Ex: pastor, tesoureiro, secretaria..."
                      autoComplete="username"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Senha de Acesso
                    </label>
                    <span className="text-[11px] text-blue-600 font-medium">
                      Padrão de teste: 123
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      placeholder="Sua senha secreta"
                      autoComplete="current-password"
                      className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                      tabIndex={-1}
                      aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Manter conectado neste navegador</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Entrar no Sistema</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Bottom Help note */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Sessão protegida por criptografia de dados</span>
              <span>Padrão Enuves · LGPD</span>
            </div>
          </div>

          {/* Column 2: Quick Role Picker & Privilege Preview (5 cols) */}
          <div className="lg:col-span-5 bg-slate-800/90 backdrop-blur-md rounded-2xl border border-slate-700 p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Acesso Rápido por Cargo</span>
                </h3>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded font-mono">
                  1-Clique
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4">
                Selecione um cargo eclesiástico para preencher automaticamente as credenciais e testar as permissões atribuídas:
              </p>

              {/* Roles buttons list */}
              <div className="space-y-2.5">
                {INITIAL_USERS.map((usr) => {
                  const isSelected = usr.role === selectedDemoRole;
                  return (
                    <div
                      key={usr.id}
                      onClick={() => handleQuickSelect(usr.role)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-950/60 border-blue-400/60 ring-1 ring-blue-400 shadow-md'
                          : 'bg-slate-900/60 border-slate-700/80 hover:bg-slate-900 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                          usr.role === 'pastor_presidente' ? 'bg-blue-600 text-white' :
                          usr.role === 'tesouraria' ? 'bg-amber-600 text-white' :
                          usr.role === 'secretaria' ? 'bg-emerald-600 text-white' :
                          usr.role === 'obreiro_lider' ? 'bg-purple-600 text-white' :
                          'bg-slate-600 text-white'
                        }`}>
                          {usr.avatarInitials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">
                            {usr.nome}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {usr.cargo}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickLoginDirect(usr.role);
                        }}
                        title="Entrar imediatamente com este cargo"
                        className="ml-2 px-2.5 py-1 text-[11px] font-semibold bg-blue-600/30 hover:bg-blue-600 text-blue-200 hover:text-white border border-blue-500/40 rounded-md transition-colors shrink-0"
                      >
                        Entrar
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Role Privileges card */}
            <div className="mt-5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs">
              <div className="flex items-center gap-2 mb-1.5 text-blue-300 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Privilégios de {currentRoleDef.nomeExibicao}:</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed mb-2">
                {currentRoleDef.descricao}
              </p>
              <div className="text-[10px] text-slate-400 flex flex-wrap gap-1">
                <span className="font-semibold text-slate-300">Módulos liberados:</span>
                {currentRoleDef.modulosPermitidos.map((m) => (
                  <span key={m} className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700">
                    {m}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Global Footer info */}
        <div className="text-center mt-8 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} EclésiaGest · Gestão de Membros, Patrimônio, Eventos e Estudos Teológicos</p>
        </div>

      </div>
    </div>
  );
};
