/**
 * EclésiaGest - Sistema Integrado de Gestão Eclesiástica & Patrimonial
 * Inspirado nas funcionalidades e design da plataforma Enuves (www.enuves.com)
 */

import React, { useState, useEffect } from 'react';
import { Sidebar, ActiveModule } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardModule } from './components/DashboardModule';
import { MembrosModule } from './components/MembrosModule';
import { PatrimonioModule } from './components/PatrimonioModule';
import { EventosModule } from './components/EventosModule';
import { EmailModule } from './components/EmailModule';
import { EstudosModule } from './components/EstudosModule';
import { DocsModule } from './components/DocsModule';
import { CarteirinhaModal } from './components/CarteirinhaModal';
import { LoginScreen } from './components/LoginScreen';
import { RbacMatrixModal } from './components/RbacMatrixModal';

import { 
  INITIAL_MEMBROS, 
  INITIAL_PATRIMONIO, 
  INITIAL_EVENTOS, 
  INITIAL_ORGANIZACOES, 
  INITIAL_DEPARTAMENTOS, 
  INITIAL_ESTUDOS, 
  INITIAL_CAMPANHAS 
} from './data/seedData';
import { INITIAL_USERS, ROLE_DEFINITIONS } from './data/authUsers';
import { AuthUser, UserRole } from './types/auth';
import { Membro, BemPatrimonial, EventoIgreja, Organizacao, Departamento, EstudoTeologico, CampanhaEmail } from './types';

export default function App() {
  // Authentication & RBAC session state
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('eclesiagest_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isRbacModalOpen, setIsRbacModalOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const [selectedCongregacaoId, setSelectedCongregacaoId] = useState<number>(1);

  // Persistence with LocalStorage or seed fallback
  const [membros, setMembros] = useState<Membro[]>(() => {
    const saved = localStorage.getItem('eclesiagest_membros');
    return saved ? JSON.parse(saved) : INITIAL_MEMBROS;
  });

  const [patrimonio, setPatrimonio] = useState<BemPatrimonial[]>(() => {
    const saved = localStorage.getItem('eclesiagest_patrimonio');
    return saved ? JSON.parse(saved) : INITIAL_PATRIMONIO;
  });

  const [eventos, setEventos] = useState<EventoIgreja[]>(() => {
    const saved = localStorage.getItem('eclesiagest_eventos');
    return saved ? JSON.parse(saved) : INITIAL_EVENTOS;
  });

  const [organizacoes, setOrganizacoes] = useState<Organizacao[]>(() => {
    const saved = localStorage.getItem('eclesiagest_organizacoes');
    return saved ? JSON.parse(saved) : INITIAL_ORGANIZACOES;
  });

  const [departamentos] = useState<Departamento[]>(INITIAL_DEPARTAMENTOS);

  const [estudos, setEstudos] = useState<EstudoTeologico[]>(() => {
    const saved = localStorage.getItem('eclesiagest_estudos');
    return saved ? JSON.parse(saved) : INITIAL_ESTUDOS;
  });

  const [campanhas, setCampanhas] = useState<CampanhaEmail[]>(() => {
    const saved = localStorage.getItem('eclesiagest_campanhas');
    return saved ? JSON.parse(saved) : INITIAL_CAMPANHAS;
  });

  // Modals state
  const [carteirinhaMembro, setCarteirinhaMembro] = useState<Membro | null>(null);
  const [isNovoMembroModalOpen, setIsNovoMembroModalOpen] = useState(false);
  const [isNovoPatrimonioModalOpen, setIsNovoPatrimonioModalOpen] = useState(false);

  // Email pre-selection for birthday greetings
  const [emailPreselectedMembroId, setEmailPreselectedMembroId] = useState<number | null>(null);
  const [emailInitialAssunto, setEmailInitialAssunto] = useState<string>('');
  const [emailInitialCorpo, setEmailInitialCorpo] = useState<string>('');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('eclesiagest_membros', JSON.stringify(membros));
  }, [membros]);

  useEffect(() => {
    localStorage.setItem('eclesiagest_patrimonio', JSON.stringify(patrimonio));
  }, [patrimonio]);

  useEffect(() => {
    localStorage.setItem('eclesiagest_eventos', JSON.stringify(eventos));
  }, [eventos]);

  useEffect(() => {
    localStorage.setItem('eclesiagest_estudos', JSON.stringify(estudos));
  }, [estudos]);

  useEffect(() => {
    localStorage.setItem('eclesiagest_campanhas', JSON.stringify(campanhas));
  }, [campanhas]);

  // Auth Handlers
  const handleLogin = (user: AuthUser) => {
    setCurrentUser(user);
    localStorage.setItem('eclesiagest_user', JSON.stringify(user));

    const roleDef = ROLE_DEFINITIONS[user.role];
    if (roleDef && !roleDef.modulosPermitidos.includes(activeModule)) {
      setActiveModule((roleDef.modulosPermitidos[0] as ActiveModule) || 'dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('eclesiagest_user');
    setCurrentUser(null);
  };

  const handleSwitchRole = (role: UserRole) => {
    const targetUser = INITIAL_USERS.find(u => u.role === role);
    if (targetUser) {
      setCurrentUser(targetUser);
      localStorage.setItem('eclesiagest_user', JSON.stringify(targetUser));

      const roleDef = ROLE_DEFINITIONS[role];
      if (roleDef && !roleDef.modulosPermitidos.includes(activeModule)) {
        setActiveModule((roleDef.modulosPermitidos[0] as ActiveModule) || 'dashboard');
      }
    }
  };

  // Business Handlers
  const handleAddMembro = (novo: Membro) => {
    setMembros(prev => [novo, ...prev]);
  };

  const handleUpdateMembro = (atualizado: Membro) => {
    setMembros(prev => prev.map(m => m.id === atualizado.id ? atualizado : m));
  };

  const handleDeleteMembro = (id: number) => {
    setMembros(prev => prev.filter(m => m.id !== id));
  };

  const handleAddPatrimonio = (novo: BemPatrimonial) => {
    setPatrimonio(prev => [novo, ...prev]);
  };

  const handleUpdatePatrimonio = (atualizado: BemPatrimonial) => {
    setPatrimonio(prev => prev.map(p => p.id === atualizado.id ? atualizado : p));
  };

  const handleDeletePatrimonio = (id: number) => {
    setPatrimonio(prev => prev.map(p => p.id === id ? { ...p, status: 'baixado_alienado' } : p));
  };

  const handleAddEvento = (novo: EventoIgreja) => {
    setEventos(prev => [novo, ...prev]);
  };

  const handleDeleteEvento = (id: number) => {
    setEventos(prev => prev.filter(e => e.id !== id));
  };

  const handleAddOrganizacao = (nova: Organizacao) => {
    setOrganizacoes(prev => [...prev, nova]);
  };

  const handleAddEstudo = (novo: EstudoTeologico) => {
    setEstudos(prev => [novo, ...prev]);
  };

  const handleAddCampanha = (nova: CampanhaEmail) => {
    setCampanhas(prev => [nova, ...prev]);
  };

  // Dynamic quick action button for header based on current module and user permissions
  const getQuickActionConfig = () => {
    if (!currentUser) {
      return { label: '', action: () => {} };
    }

    switch (activeModule) {
      case 'membros':
        return {
          label: '+ Novo Membro',
          action: () => setIsNovoMembroModalOpen(true)
        };
      case 'patrimonio':
        return {
          label: '+ Tombar Bem',
          action: () => setIsNovoPatrimonioModalOpen(true)
        };
      case 'email':
        return {
          label: '+ Nova Mensagem',
          action: () => {}
        };
      case 'estudos':
        return {
          label: '+ Publicar Estudo',
          action: () => {}
        };
      case 'docs':
        return {
          label: 'Ver Diagramas UML',
          action: () => {}
        };
      case 'dashboard':
      default:
        return {
          label: currentUser.permissions.includes('membros:create') ? '+ Cadastrar Membro' : 'Ver Aniversariantes',
          action: () => {
            if (currentUser.permissions.includes('membros:create')) {
              setActiveModule('membros');
              setIsNovoMembroModalOpen(true);
            }
          }
        };
    }
  };

  // If user is not authenticated, render Login Screen on the initial view
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const quickAction = getQuickActionConfig();

  return (
    <div className="flex h-screen bg-slate-100/70 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenRbacModal={() => setIsRbacModalOpen(true)}
        membrosCount={membros.filter(m => m.status === 'ativo').length}
        patrimonioCount={patrimonio.filter(p => p.status === 'ativo').length}
        eventosCount={eventos.length}
        estudosCount={estudos.length}
      />

      {/* Main Viewport Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header
          activeModule={activeModule}
          selectedCongregacaoId={selectedCongregacaoId}
          setSelectedCongregacaoId={setSelectedCongregacaoId}
          onQuickAction={quickAction.action}
          quickActionLabel={quickAction.label}
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenRbacModal={() => setIsRbacModalOpen(true)}
          onSwitchRole={handleSwitchRole}
        />

        {/* Scrollable Workspace Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeModule === 'dashboard' && (
              <DashboardModule
                membros={membros}
                patrimonio={patrimonio}
                eventos={eventos}
                campanhas={campanhas}
                setActiveModule={setActiveModule}
                onOpenNovoMembro={() => {
                  if (currentUser.permissions.includes('membros:create')) {
                    setActiveModule('membros');
                    setIsNovoMembroModalOpen(true);
                  }
                }}
                onOpenNovoPatrimonio={() => {
                  if (currentUser.permissions.includes('patrimonio:create')) {
                    setActiveModule('patrimonio');
                    setIsNovoPatrimonioModalOpen(true);
                  }
                }}
                onParabenizarEmail={(membro) => {
                  setEmailPreselectedMembroId(membro.id);
                  setEmailInitialAssunto('Feliz Aniversário! Votos de Bênçãos da Família Comunidade da Fé');
                  setEmailInitialCorpo(
                    'Graça e paz, querido(a) {nome}!\n\n' +
                    'Neste dia tão abençoado em que você celebra mais um ano de vida concedido pelo Senhor, queremos louvar a Deus pela sua vida e seu serviço em nosso meio na {igreja}.\n\n' +
                    '"O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto e te dê a paz." (Números 6:24-26)\n\n' +
                    'Que o novo ano seja de crescimento espiritual, saúde e abundantes vitórias sobre você e toda a sua família.\n\n' +
                    'Com carinho e apreço cristão,\nCorpo Pastoral & Comunidade da Fé\n{igreja}'
                  );
                  setActiveModule('email');
                }}
              />
            )}

            {activeModule === 'membros' && (
              <MembrosModule
                membros={membros}
                currentUser={currentUser}
                onAddMembro={handleAddMembro}
                onUpdateMembro={handleUpdateMembro}
                onDeleteMembro={handleDeleteMembro}
                onOpenCarteirinha={(m) => setCarteirinhaMembro(m)}
                isNovoModalOpen={isNovoMembroModalOpen}
                setIsNovoModalOpen={setIsNovoMembroModalOpen}
              />
            )}

            {activeModule === 'patrimonio' && (
              <PatrimonioModule
                patrimonio={patrimonio}
                currentUser={currentUser}
                onAddPatrimonio={handleAddPatrimonio}
                onUpdatePatrimonio={handleUpdatePatrimonio}
                onDeletePatrimonio={handleDeletePatrimonio}
                isNovoModalOpen={isNovoPatrimonioModalOpen}
                setIsNovoModalOpen={setIsNovoPatrimonioModalOpen}
              />
            )}

            {activeModule === 'eventos' && (
              <EventosModule
                eventos={eventos}
                organizacoes={organizacoes}
                departamentos={departamentos}
                onAddEvento={handleAddEvento}
                onDeleteEvento={handleDeleteEvento}
                onAddOrganizacao={handleAddOrganizacao}
              />
            )}

            {activeModule === 'email' && (
              <EmailModule
                membros={membros}
                currentUser={currentUser}
                campanhas={campanhas}
                onAddCampanha={handleAddCampanha}
                preselectedMembroId={emailPreselectedMembroId}
                initialAssunto={emailInitialAssunto}
                initialCorpo={emailInitialCorpo}
              />
            )}

            {activeModule === 'estudos' && (
              <EstudosModule
                estudos={estudos}
                onAddEstudo={handleAddEstudo}
              />
            )}

            {activeModule === 'docs' && (
              <DocsModule />
            )}
          </div>
        </main>
      </div>

      {/* Credential Card Modal */}
      {carteirinhaMembro && (
        <CarteirinhaModal
          membro={carteirinhaMembro}
          onClose={() => setCarteirinhaMembro(null)}
        />
      )}

      {/* RBAC Privilege Matrix Modal */}
      {isRbacModalOpen && (
        <RbacMatrixModal
          currentRole={currentUser.role}
          onClose={() => setIsRbacModalOpen(false)}
          onSelectRole={handleSwitchRole}
        />
      )}
    </div>
  );
}
