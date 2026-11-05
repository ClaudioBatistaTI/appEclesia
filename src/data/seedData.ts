import { Membro, BemPatrimonial, EventoIgreja, Organizacao, Departamento, EstudoTeologico, CampanhaEmail } from '../types';

export const INITIAL_ORGANIZACOES: Organizacao[] = [
  {
    id: 1,
    nomeIgreja: 'Congregação Kubitschek',
    tipo: 'sede',
    cnpj: '12.345.678/0001-90',
    pastorResponsavel: 'Pr. Carlos Eduardo Rocha',
    telefone: '(27) 3344-5566',
    email: 'kubitschek@eclesiagest.com.br',
    cidade: 'Kubitschek',
    uf: 'ES',
    capacidadeMembros: 650
  },
  {
    id: 2,
    nomeIgreja: 'Congregação Recreio dos Olhos',
    tipo: 'congregacao',
    cnpj: '12.345.678/0002-71',
    pastorResponsavel: 'Dc. Marcelo Guimarães',
    telefone: '(27) 3388-9900',
    email: 'recreiodosolhos@eclesiagest.com.br',
    cidade: 'Recreio dos Olhos',
    uf: 'ES',
    capacidadeMembros: 350
  },
  {
    id: 3,
    nomeIgreja: 'Congregação São Gabriel',
    tipo: 'congregacao',
    cnpj: '12.345.678/0003-55',
    pastorResponsavel: 'Ev. Josué Ribeiro',
    telefone: '(27) 3399-1122',
    email: 'saogabriel@eclesiagest.com.br',
    cidade: 'São Gabriel',
    uf: 'ES',
    capacidadeMembros: 400
  },
  {
    id: 4,
    nomeIgreja: 'Congregação São João do Jabuti',
    tipo: 'congregacao',
    cnpj: '12.345.678/0004-33',
    pastorResponsavel: 'Pr. Carlos Eduardo Rocha',
    telefone: '(27) 3377-4488',
    email: 'saojoaodojabuti@eclesiagest.com.br',
    cidade: 'São João do Jabuti',
    uf: 'ES',
    capacidadeMembros: 300
  }
];

export const INITIAL_DEPARTAMENTOS: Departamento[] = [
  {
    id: 1,
    idOrganizacao: 1,
    nomeDepartamento: 'Ministério de Louvor & Adoração',
    sigla: 'MLA',
    liderNome: 'Diác. Samuel Ribeiro',
    viceLiderNome: 'Levita Ana Paula',
    publicoAlvo: 'Músicos, Cantores e Técnicos'
  },
  {
    id: 2,
    idOrganizacao: 1,
    nomeDepartamento: 'Escola Bíblica Dominical',
    sigla: 'EBD',
    liderNome: 'Presb. Daniel Siqueira',
    viceLiderNome: 'Profª Miriam Batista',
    publicoAlvo: 'Crianças, Jovens e Adultos'
  },
  {
    id: 3,
    idOrganizacao: 1,
    nomeDepartamento: 'Juventude Conectada',
    sigla: 'JUV',
    liderNome: 'Gabriel Santos',
    viceLiderNome: 'Beatriz Lima',
    publicoAlvo: 'Jovens de 15 a 29 anos'
  },
  {
    id: 4,
    idOrganizacao: 1,
    nomeDepartamento: 'Ação Social Eclesiástica & Diaconia',
    sigla: 'ASE',
    liderNome: 'Diácª Marta Ferreira Mendes',
    viceLiderNome: 'Jonas Alves',
    publicoAlvo: 'Famílias assistidas e comunidade'
  }
];

export const INITIAL_MEMBROS: Membro[] = [
  {
    id: 1,
    idOrganizacao: 1,
    ideIgreja: 'IDE-2026-0001',
    nomeCompleto: 'Carlos Eduardo Antunes',
    cpf: '111.222.333-44',
    rg: 'MG-12.345.678',
    orgaoEmissor: 'PCMG',
    dataNascimento: '1975-06-15',
    genero: 'M',
    estadoCivil: 'Casado(a)',
    nomeConjuge: 'Helena Vasconcelos Antunes',
    telefone: '(27) 3344-1122',
    whatsapp: '(27) 99881-1122',
    email: 'pr.carlos@comunidadedafe.org.br',
    cep: '29050-000',
    logradouro: 'Avenida Central',
    numero: '1200',
    complemento: 'Apto 402',
    bairro: 'Centro',
    cidade: 'Kubitschek',
    uf: 'ES',
    cargoEclesiastico: 'Pastor Presidente',
    categoria: 'pastor',
    cargoDiretoria: 'Presidente',
    dataBatismoAguas: '1992-04-12',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2018-01-10',
    fichaMedica: {
      tipoSanguineo: 'O+',
      alergias: 'Nenhuma conhecida',
      doencasCronicas: 'Hipertensão arterial leve controlada',
      medicamentosContinuos: 'Losartana Potássica 50mg',
      pcd: false,
      contatoEmergenciaNome: 'Helena Antunes',
      contatoEmergenciaParentesco: 'Esposa',
      contatoEmergenciaTelefone: '(27) 99881-9988'
    }
  },
  {
    id: 2,
    idOrganizacao: 2,
    ideIgreja: 'IDE-2026-0002',
    nomeCompleto: 'Daniel Siqueira',
    cpf: '222.333.444-55',
    rg: 'ES-9.876.543',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '1982-11-20',
    genero: 'M',
    estadoCivil: 'Casado(a)',
    nomeConjuge: 'Raquel Ramos Siqueira',
    telefone: '(27) 3225-3344',
    whatsapp: '(27) 99772-2233',
    email: 'daniel.siqueira@comunidadedafe.org.br',
    cep: '29060-120',
    logradouro: 'Rua José Farias',
    numero: '340',
    bairro: 'Santa Luíza',
    cidade: 'Recreio dos Olhos',
    uf: 'ES',
    cargoEclesiastico: 'Presbítero & Vice-Presidente',
    categoria: 'diretoria',
    cargoDiretoria: 'Vice-Presidente',
    dataBatismoAguas: '2001-08-19',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2019-03-15',
    fichaMedica: {
      tipoSanguineo: 'A+',
      alergias: 'Frutos do mar e poeira',
      doencasCronicas: 'Rinite alérgica',
      medicamentosContinuos: 'Anti-histamínico se necessário',
      pcd: false,
      contatoEmergenciaNome: 'Raquel Ramos',
      contatoEmergenciaParentesco: 'Esposa',
      contatoEmergenciaTelefone: '(27) 99772-8877'
    }
  },
  {
    id: 3,
    idOrganizacao: 3,
    ideIgreja: 'IDE-2026-0003',
    nomeCompleto: 'Marta Ferreira Mendes',
    cpf: '333.444.555-66',
    rg: 'ES-8.123.456',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '1979-11-08',
    genero: 'F',
    estadoCivil: 'Casado(a)',
    nomeConjuge: 'Roberto Mendes',
    telefone: '(27) 3324-5566',
    whatsapp: '(27) 99663-3344',
    email: 'marta.ferreira@comunidadedafe.org.br',
    cep: '29045-200',
    logradouro: 'Rua Coronel Sodré',
    numero: '88',
    bairro: 'Bento Ferreira',
    cidade: 'São Gabriel',
    uf: 'ES',
    cargoEclesiastico: 'Diaconisa & 1ª Secretária',
    categoria: 'diretoria',
    cargoDiretoria: '1º Secretário',
    dataBatismoAguas: '1998-12-05',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2019-05-20',
    fichaMedica: {
      tipoSanguineo: 'B+',
      alergias: 'Dipirona e Anti-inflamatórios',
      contatoEmergenciaNome: 'Roberto Mendes',
      contatoEmergenciaParentesco: 'Esposo',
      contatoEmergenciaTelefone: '(27) 99663-9900'
    }
  },
  {
    id: 4,
    idOrganizacao: 4,
    ideIgreja: 'IDE-2026-0004',
    nomeCompleto: 'Marcos Aurélio de Souza',
    cpf: '444.555.666-77',
    rg: 'RJ-11.223.344',
    orgaoEmissor: 'IFP',
    dataNascimento: '1980-09-14',
    genero: 'M',
    estadoCivil: 'Casado(a)',
    nomeConjuge: 'Fernanda Souza',
    telefone: '(27) 3315-7788',
    whatsapp: '(27) 99554-4455',
    email: 'marcos.tesouraria@comunidadedafe.org.br',
    cep: '29055-100',
    logradouro: 'Rua Aleixo Neto',
    numero: '512',
    bairro: 'Jabuti',
    cidade: 'São João do Jabuti',
    uf: 'ES',
    cargoEclesiastico: 'Presbítero & 1º Tesoureiro',
    categoria: 'diretoria',
    cargoDiretoria: '1º Tesoureiro',
    dataBatismoAguas: '2003-05-18',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2018-02-01',
    fichaMedica: {
      tipoSanguineo: 'O-',
      alergias: 'Nenhuma conhecida',
      contatoEmergenciaNome: 'Fernanda Souza',
      contatoEmergenciaParentesco: 'Esposa',
      contatoEmergenciaTelefone: '(27) 99554-1234'
    }
  },
  {
    id: 5,
    idOrganizacao: 1,
    ideIgreja: 'IDE-2026-0005',
    nomeCompleto: 'Samuel Ribeiro',
    cpf: '555.666.777-88',
    rg: 'ES-7.443.221',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '1990-11-05',
    genero: 'M',
    estadoCivil: 'Solteiro(a)',
    whatsapp: '(27) 99445-5566',
    email: 'samuel.louvor@comunidadedafe.org.br',
    cep: '29070-050',
    logradouro: 'Rua Chapot Presvot',
    numero: '102',
    bairro: 'Centro',
    cidade: 'Kubitschek',
    uf: 'ES',
    cargoEclesiastico: 'Diácono & Ministro de Louvor',
    categoria: 'obreiro',
    dataBatismoAguas: '2008-09-14',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2020-04-12',
    fichaMedica: {
      tipoSanguineo: 'AB+',
      alergias: 'Picada de abelha',
      contatoEmergenciaNome: 'Neide Ribeiro',
      contatoEmergenciaParentesco: 'Mãe',
      contatoEmergenciaTelefone: '(27) 99445-0011'
    }
  },
  {
    id: 6,
    idOrganizacao: 2,
    ideIgreja: 'IDE-2026-0006',
    nomeCompleto: 'Jonas Alves de Oliveira',
    cpf: '666.777.888-99',
    rg: 'ES-6.554.332',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '1965-02-17',
    genero: 'M',
    estadoCivil: 'Viúvo(a)',
    whatsapp: '(27) 99336-6677',
    email: 'jonas.alves@gmail.com',
    cep: '29040-020',
    logradouro: 'Rua São Sebastião',
    numero: '15',
    bairro: 'Olhos Claros',
    cidade: 'Recreio dos Olhos',
    uf: 'ES',
    cargoEclesiastico: 'Membro',
    categoria: 'membro',
    dataBatismoAguas: '1985-03-10',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2021-08-10',
    fichaMedica: {
      tipoSanguineo: 'A+',
      alergias: 'Penicilina e Dipirona',
      doencasCronicas: 'Diabetes Tipo 2 e Hipertensão',
      medicamentosContinuos: 'Metformina 850mg (2x/dia), Enalapril 10mg',
      pcd: true,
      descricaoPcd: 'Mobilidade reduzida devido a sequela ortopédica (uso de bengala)',
      contatoEmergenciaNome: 'Carla Alves de Oliveira',
      contatoEmergenciaParentesco: 'Filha',
      contatoEmergenciaTelefone: '(27) 99222-1100'
    },
    auxilioSocial: {
      tipoAuxilio: 'cesta_basica',
      descricao: 'Cesta Básica Completa de Alimentos e Itens de Higiene',
      valorEstimado: 280.00,
      dataConcessao: '2026-01-10',
      periodicidade: 'mensal',
      status: 'ativo',
      parecerPastoral: 'Irmão viúvo, com aposentadoria comprometida com despesas farmacêuticas. Apoio social concedido com acompanhamento trimestral da Diaconia.'
    }
  },
  {
    id: 7,
    idOrganizacao: 3,
    ideIgreja: 'IDE-2026-0007',
    nomeCompleto: 'Beatriz Lima Rocha',
    cpf: '777.888.999-00',
    rg: 'ES-5.112.443',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '2001-11-25',
    genero: 'F',
    estadoCivil: 'Solteiro(a)',
    whatsapp: '(27) 99221-7788',
    email: 'beatriz.lima@gmail.com',
    cep: '29090-200',
    logradouro: 'Rua Carlos Martins',
    numero: '1050',
    bairro: 'Jardim Gabriel',
    cidade: 'São Gabriel',
    uf: 'ES',
    cargoEclesiastico: 'Líder de Jovens & Professora EBD',
    categoria: 'obreiro',
    dataBatismoAguas: '2016-10-22',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2022-01-15',
    fichaMedica: {
      tipoSanguineo: 'O+',
      alergias: 'Glúten (Doença Celíaca)',
      doencasCronicas: 'Doença Celíaca (necessita de pão especial sem glúten na Santa Ceia)',
      contatoEmergenciaNome: 'Silvia Lima Rocha',
      contatoEmergenciaParentesco: 'Mãe',
      contatoEmergenciaTelefone: '(27) 99221-0099'
    }
  },
  {
    id: 8,
    idOrganizacao: 4,
    ideIgreja: 'IDE-2026-0008',
    nomeCompleto: 'Gabriel Santos Ferreira',
    cpf: '888.999.000-11',
    rg: 'ES-4.998.776',
    orgaoEmissor: 'SPTCES',
    dataNascimento: '1998-08-30',
    genero: 'M',
    estadoCivil: 'Solteiro(a)',
    whatsapp: '(27) 99112-3344',
    email: 'gabriel.santos@gmail.com',
    cep: '29055-250',
    logradouro: 'Rua Afonso Cláudio',
    numero: '220',
    bairro: 'Jabuti Alto',
    cidade: 'São João do Jabuti',
    uf: 'ES',
    cargoEclesiastico: 'Líder da Juventude',
    categoria: 'obreiro',
    dataBatismoAguas: '2014-06-15',
    batismoEspiritoSanto: true,
    status: 'ativo',
    dataCadastro: '2022-03-20',
    fichaMedica: {
      tipoSanguineo: 'A-',
      contatoEmergenciaNome: 'Marta Ferreira Mendes',
      contatoEmergenciaParentesco: 'Mãe',
      contatoEmergenciaTelefone: '(27) 99663-3344'
    }
  }
];

export const INITIAL_PATRIMONIO: BemPatrimonial[] = [
  {
    id: 1,
    idOrganizacao: 1,
    codigoTombamento: 'PAT-2024-001',
    descricao: 'Mesa de Som Digital 32 Canais com Interface USB',
    categoria: 'Som e Áudio',
    fabricante: 'Behringer',
    modelo: 'X32 Compact',
    numeroSerie: 'SN-X32-984412',
    localizacaoSala: 'Cabine de Áudio / Mezanino - Kubitschek',
    dataAquisicao: '2024-02-15',
    valorAquisicao: 14500.00,
    vidaUtilAnos: 5,
    taxaDepreciacaoAnual: 20.00,
    estadoConservacao: 'Excelente',
    status: 'ativo',
    responsavelNome: 'Diác. Samuel Ribeiro',
    observacoes: 'Inclui case rígido de transporte e cabos de conexão balanceada.'
  },
  {
    id: 2,
    idOrganizacao: 2,
    codigoTombamento: 'PAT-2024-002',
    descricao: 'Teclado Sintetizador Stage Piano 88 Teclas Pesadas',
    categoria: 'Instrumentos Musicais',
    fabricante: 'Roland',
    modelo: 'RD-2000',
    numeroSerie: 'SN-RL-332901',
    localizacaoSala: 'Altar Principal - Recreio dos Olhos',
    dataAquisicao: '2024-03-20',
    valorAquisicao: 16200.00,
    vidaUtilAnos: 7,
    taxaDepreciacaoAnual: 14.28,
    estadoConservacao: 'Excelente',
    status: 'ativo',
    responsavelNome: 'Presb. Daniel Siqueira',
    observacoes: 'Acompanha pedal triplo Roland e suporte estante em X reforçado.'
  },
  {
    id: 3,
    idOrganizacao: 3,
    codigoTombamento: 'PAT-2023-015',
    descricao: 'Projetor Laser Multimídia 5000 Lumens Full HD WUXGA',
    categoria: 'Iluminação',
    fabricante: 'Epson',
    modelo: 'PowerLite L520U',
    numeroSerie: 'EP-520-7712',
    localizacaoSala: 'Teto da Nave Central - São Gabriel',
    dataAquisicao: '2023-08-10',
    valorAquisicao: 9800.00,
    vidaUtilAnos: 5,
    taxaDepreciacaoAnual: 20.00,
    estadoConservacao: 'Bom',
    status: 'ativo',
    responsavelNome: 'Ev. Josué Ribeiro',
    observacoes: 'Instalado em suporte articulado com fiação embutida.'
  },
  {
    id: 4,
    idOrganizacao: 4,
    codigoTombamento: 'PAT-2022-044',
    descricao: 'Lote de 120 Cadeiras Estofadas Interligáveis com Porta-Bíblia',
    categoria: 'Mobiliário',
    fabricante: 'Movelpar Eclesiástica',
    modelo: 'Auditorium Lux Azul',
    numeroSerie: 'LOT-2022-CAD-120',
    localizacaoSala: 'Nave Central - São João do Jabuti',
    dataAquisicao: '2022-05-12',
    valorAquisicao: 24000.00,
    vidaUtilAnos: 10,
    taxaDepreciacaoAnual: 10.00,
    estadoConservacao: 'Bom',
    status: 'ativo',
    responsavelNome: 'Presb. Marcos Aurélio de Souza',
    observacoes: 'Tecido naval antichamas em tom azul marinho.'
  },
  {
    id: 5,
    idOrganizacao: 1,
    codigoTombamento: 'PAT-2025-008',
    descricao: 'Câmera Mirrorless 4K com Lente 24-70mm f/2.8 para Streaming',
    categoria: 'Equipamentos TI',
    fabricante: 'Sony',
    modelo: 'Alpha A7 IV',
    numeroSerie: 'SN-SNY-88190',
    localizacaoSala: 'Cabine de Mídia - Kubitschek',
    dataAquisicao: '2025-01-22',
    valorAquisicao: 17900.00,
    vidaUtilAnos: 4,
    taxaDepreciacaoAnual: 25.00,
    estadoConservacao: 'Novo',
    status: 'ativo',
    responsavelNome: 'Gabriel Santos Ferreira',
    observacoes: 'Utilizada para transmissão ao vivo no YouTube e gravação de sermões.'
  },
  {
    id: 6,
    idOrganizacao: 2,
    codigoTombamento: 'PAT-2021-030',
    descricao: 'Ar Condicionado Split Piso Teto Inverter 60.000 BTUs',
    categoria: 'Eletrodomésticos',
    fabricante: 'Carrier',
    modelo: 'Floor Ceiling 60k',
    numeroSerie: 'CR-60K-001',
    localizacaoSala: 'Templo - Recreio dos Olhos',
    dataAquisicao: '2021-11-05',
    valorAquisicao: 11500.00,
    vidaUtilAnos: 6,
    taxaDepreciacaoAnual: 16.66,
    estadoConservacao: 'Regular',
    status: 'em_manutencao',
    responsavelNome: 'Dc. Marcelo Guimarães',
    observacoes: 'Necessita de reposição de gás ecológico e troca do motor ventilador.'
  },
  {
    id: 7,
    idOrganizacao: 3,
    codigoTombamento: 'PAT-2024-099',
    descricao: 'Bateria Acústica Completa 5 Peças com Pratos de Bronze B20',
    categoria: 'Instrumentos Musicais',
    fabricante: 'Pearl',
    modelo: 'Decade Maple',
    numeroSerie: 'PL-DEC-7731',
    localizacaoSala: 'Altar - São Gabriel',
    dataAquisicao: '2024-06-10',
    valorAquisicao: 12800.00,
    vidaUtilAnos: 8,
    taxaDepreciacaoAnual: 12.50,
    estadoConservacao: 'Excelente',
    status: 'ativo',
    responsavelNome: 'Diác. Samuel Ribeiro',
    observacoes: 'Inclui isolamento acústico em vidro temperado 10mm.'
  },
  {
    id: 8,
    idOrganizacao: 4,
    codigoTombamento: 'PAT-2024-110',
    descricao: 'Sistema de Caixa Amplificada Ativa e Microfones Sem Fio UHF',
    categoria: 'Som e Áudio',
    fabricante: 'JBL / Shure',
    modelo: 'EON 715 / BLX24',
    numeroSerie: 'JBL-715-9921',
    localizacaoSala: 'Nave - São João do Jabuti',
    dataAquisicao: '2024-04-18',
    valorAquisicao: 8500.00,
    vidaUtilAnos: 5,
    taxaDepreciacaoAnual: 20.00,
    estadoConservacao: 'Novo',
    status: 'ativo',
    responsavelNome: 'Prof. Marcos Andrade',
    observacoes: 'Utilizado nos cultos dominicais e reuniões de oração.'
  }
];

export const INITIAL_EVENTOS: EventoIgreja[] = [
  {
    id: 1,
    idOrganizacao: 1,
    titulo: 'Culto de Celebração & Santa Ceia do Senhor',
    tipoEvento: 'Santa Ceia',
    dataHoraInicio: '2026-11-08T19:00',
    dataHoraFim: '2026-11-08T21:15',
    localEvento: 'Templo Kubitschek',
    preletor: 'Pr. Carlos Eduardo Rocha',
    publicoAlvo: 'Todos os Membros e Visitantes',
    descricao: 'Culto solene com celebração da Santa Ceia, louvor congregacional e acolhimento de novos membros.',
    status: 'confirmado'
  },
  {
    id: 2,
    idOrganizacao: 2,
    idDepartamento: 2,
    titulo: 'Escola Bíblica Dominical - Carta aos Romanos',
    tipoEvento: 'Culto Regular',
    dataHoraInicio: '2026-11-08T09:00',
    dataHoraFim: '2026-11-08T11:30',
    localEvento: 'Congregação Recreio dos Olhos',
    preletor: 'Presb. Daniel Siqueira',
    publicoAlvo: 'Todas as Faixas Etárias',
    descricao: 'Lição 10: Justificação pela Fé e a Soberania da Graça.',
    status: 'confirmado'
  },
  {
    id: 3,
    idOrganizacao: 3,
    titulo: 'Reunião Ministerial da Diretoria Estatutária',
    tipoEvento: 'Assembleia Geral',
    dataHoraInicio: '2026-11-15T15:00',
    dataHoraFim: '2026-11-15T17:30',
    localEvento: 'Congregação São Gabriel - Sala de Reuniões',
    preletor: 'Pr. Carlos & Dc. Marcelo Guimarães',
    publicoAlvo: 'Diretoria Estatutária e Líderes',
    descricao: 'Apresentação do balancete patrimonial do 3º trimestre, relatório contábil e deliberações administrativas.',
    status: 'confirmado'
  },
  {
    id: 4,
    idOrganizacao: 4,
    idDepartamento: 3,
    titulo: 'Vigília e Louvor Congregacional',
    tipoEvento: 'Vigília',
    dataHoraInicio: '2026-11-21T21:00',
    dataHoraFim: '2026-11-22T02:00',
    localEvento: 'Congregação São João do Jabuti',
    preletor: 'Ev. Josué Ribeiro',
    publicoAlvo: 'Toda a Igreja',
    descricao: 'Noite de clamor pelas famílias, oração pela cidade e busca espiritual.',
    status: 'confirmado'
  }
];

export const INITIAL_ESTUDOS: EstudoTeologico[] = [
  {
    id: 1,
    titulo: 'A Mordomia Cristã e a Gestão Transparente do Patrimônio',
    categoria: 'Liderança Cristã',
    autor: 'Pr. Carlos Eduardo Antunes',
    versiculoChave: '1 Coríntios 4:2 - Além disso, requer-se dos despenseiros que cada um se ache fiel.',
    resumo: 'Uma análise exegética e pastoral sobre a mordomia no Novo Testamento e a responsabilidade sagrada com os recursos e bens da congregação.',
    conteudo: `## 1. O Conceito Bíblico de Oikonomia

No grego neotestamentário, a palavra traduzida por despenseiro é *oikonomos* (administrador da casa). A igreja visível necessita de recursos materiais — cadeiras, instrumentos, templos e som — para o cumprimento da Grande Comissão. Contudo, nenhum bem pertence privadamente aos líderes: tudo é propriedade de Deus consagrada pelo povo.

### 2. A Ética da Administração Eclesiástica
- **Transparência Contábil:** Conforme ensinado por Paulo em 2 Coríntios 8:21 (*"Pois zelamos pelo que é honesto, não só diante do Senhor, mas também diante dos homens"*).
- **Zelo Patrimonial:** Equipamentos comprados com os dízimos e ofertas representam a dedicação sacrificial dos irmãos.
- **Auditoria de Conservação:** A manutenção periódica de som, ar condicionado e instrumentos evita o desperdício e honra o investimento do Reino.

### 3. Aplicações Práticas para Obreiros e Tesouraria
1. Manter cada bem devidamente tombado e com responsável designado.
2. Não alienar bens sem parecer fundamentado da Diretoria Estatutária.
3. Usar a tecnologia e sistemas digitais para prestar contas claras a toda a comunidade de fé.`,
    tempoLeituraMinutos: 6,
    tags: ['mordomia', 'patrimonio', 'lideranca', 'etica'],
    dataPublicacao: '2026-10-15'
  },
  {
    id: 2,
    titulo: 'A Doutrina da Justificação pela Fé na Epístola aos Romanos',
    categoria: 'Teologia Sistemática',
    autor: 'Presb. Daniel Siqueira',
    versiculoChave: 'Romanos 5:1 - Tendo sido, pois, justificados pela fé, temos paz com Deus por nosso Senhor Jesus Cristo.',
    resumo: 'Estudo aprofundado dos alicerces da Soteriologia paulina, contrapondo o legalismo e a maravilhosa graça imerecida.',
    conteudo: `## 1. O Diagnóstico Humano (Romanos 1 a 3)

O apóstolo Paulo constrói uma argumentação jurídica irrefutável: gentios e judeus estão debaixo do pecado. Ninguém pode ser justificado diante de Deus pelas obras da lei cerimonial ou moral.

## 2. A Natureza Forense da Justificação (*Dikaiosis*)
- **Declaração Jurídica:** Deus não faz o crente inerentemente perfeito na justificação (isso é o processo de santificação); Ele declara o réu perdoado e justo.
- **Imputação:** Os pecados do crente foram creditados a Cristo na cruz, e a perfeita justiça e obediência de Cristo são creditadas na conta do pecador que crê.

## 3. Consequências Espirituais Imediatas
- Paz com Deus (cessação da inimizade).
- Acesso à graça presente e esperança segura da glória futura.`,
    tempoLeituraMinutos: 8,
    tags: ['soteriologia', 'romanos', 'teologia', 'graca'],
    dataPublicacao: '2026-10-28'
  },
  {
    id: 3,
    titulo: 'Esboço Expositivo: Jesus Acalma a Tempestade no Mar da Vida',
    categoria: 'Homilética e Sermões',
    autor: 'Pr. Carlos Eduardo Antunes',
    versiculoChave: 'Marcos 4:39 - E ele, levantando-se, repreendeu o vento e disse ao mar: Cala-te, aquieta-te.',
    resumo: 'Esboço estruturado em três tópicos centrais com introdução contextual, exegese pastoral e apelo prático.',
    conteudo: `## TEMA: QUEM É ESTE A QUEM OS VENTOS E O MAR OBEDECEM?

**Texto Bíblico Central:** Marcos 4:35-41

### Introdução:
O Mar da Galileia situa-se a 200 metros abaixo do nível do mar, cercado por desfiladeiros montanhosos. Rajadas violentas de vento acontecem subitamente. Discípulos veteranos na pesca estavam aterrorizados.

### I. A Ordem Inicial de Partida (v. 35)
- "Passemos para a outra margem." Quando Jesus dá a direção, o destino é garantido, ainda que haja ondas no percurso.
- Ele não prometeu ausência de vento, prometeu Sua presença no barco.

### II. O Descanso de Jesus e a Angústia dos Homens (v. 38)
- Jesus dormia sobre a almofada da popa. Enquanto os discípulos lutavam com a força dos remos, o Salvador descansava na providência do Pai.
- O clamor: "Mestre, não te importa que pereçamos?" Quantas vezes duvidamos do amor de Deus nos momentos escuros?

### III. A Palavra que Cala o Caos (v. 39)
- Com apenas duas ordens em grego (*Siopa, pephimoso* - "Silêncio, emudece"), a fúria da natureza se transforma em grande bonança.
- O medo dos homens passa do pavor da tempestade para o temor reverente diante do Criador.

### Conclusão & Aplicação Pastoral:
Não importa o tamanho da onda que ameaça afundar sua família, saúde ou ministério. Clame a Cristo. Ele continua com todo poder no céu e na terra!`,
    tempoLeituraMinutos: 5,
    tags: ['homiletica', 'sermao', 'marcos', 'fe'],
    dataPublicacao: '2026-11-01'
  }
];

export const INITIAL_CAMPANHAS: CampanhaEmail[] = [
  {
    id: 1,
    assunto: 'Convocação para Assembleia Geral da Diretoria Estatutária',
    modalidade: 'grupo',
    grupoDestinatarios: 'Diretoria Estatutária',
    totalDestinatarios: 4,
    dataEnvio: '2026-11-03 14:30',
    status: 'enviado',
    corpoMensagem: 'Prezado(a) {nome}, na qualidade de {cargo}, você está oficialmente convocado(a) para a Assembleia Geral no próximo dia 15/11 às 15:00 na {igreja}.'
  },
  {
    id: 2,
    assunto: 'Lembrete Oficial: Culto Solene de Santa Ceia',
    modalidade: 'grupo',
    grupoDestinatarios: 'Todos os Membros',
    totalDestinatarios: 8,
    dataEnvio: '2026-11-04 10:15',
    status: 'enviado',
    corpoMensagem: 'Graça e paz, querido(a) {nome}! Lembramos a todos os membros e obreiros de nossa reunião solene de Santa Ceia neste domingo às 19h na {igreja}. Venha com o coração em comunhão!'
  }
];
