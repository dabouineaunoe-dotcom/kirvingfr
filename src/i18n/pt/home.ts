import type fr from '../fr/home';
// Página inicial (português europeu)

const d: typeof fr = {
  metaTitle: 'Kirving | Integrador de PLM, GED e IA para a indústria',
  metaDescription: 'A Kirving integra o Visiativ PLM e a GED, desenvolve as suas aplicações de negócio e acompanha a indústria na IA. Em Grenoble, desde 2012.',
  schema: { priceRange: 'Sob orçamento', catalog: 'Oferta Kirving' },
  hero: {
    label: 'Engenharia digital e IA',
    labelMore: ', Grenoble desde 2012',
    h1: 'O digital|ao serviço|do *~seu negócio.~*',
    lead: 'A Kirving ajuda as empresas a organizar os seus dados técnicos, a desenvolver as suas aplicações de negócio e a automatizar tarefas com a IA.',
    primary: 'O que fazemos',
    secondary: 'Falar do seu projeto',
  },
  trust: 'Confiam em nós',
  expertise: {
    label: 'O que fazemos',
    h2: 'Dos dados técnicos à *automatização.*',
    // Seguido da lista das áreas a que se destina
    forWhom: 'Para:',
  },
  layers: {
    label: 'Uma oferta, três camadas',
    h2: 'Dados arrumados e depois *postos a trabalhar.*',
    lead: 'Cada camada assenta na anterior. Foi por isso que começámos pelo PLM: sem dados fiáveis, nenhuma aplicação e nenhum agente cumpre o que promete.',
    // {n} est remplacé par le nombre
    more: '+ de {n}',
    stats: { founded: 'Fundação da Kirving', projects: 'Projetos realizados', clients: 'Clientes acompanhados', staff: 'Colaboradores' },
    caption: 'Vista explodida da oferta',
  },
  needs: {
    label: 'Por onde começar',
    h2: 'Parta da sua situação, *não de um catálogo.*',
    p: 'Sete situações que encontramos todas as semanas na indústria. Cada uma tem uma resposta precisa, e dizemos-lhe com franqueza quando uma simples parametrização chega.',
    // q: a situação, citada com aspas; r: a resposta. Ordem: PLM, KAD4ALL, aplicações
    items: [
      { q: '«As suas equipas passam um quarto de hora à procura de um desenho»', r: 'Um repositório único para os desenhos, as listas de materiais e os documentos, com versões e direitos de acesso.' },
      { q: '«A produção pede os desenhos ao gabinete de projeto»', r: 'Um portal web que dá a toda a empresa acesso aos ficheiros SolidWorks, sem instalar nada.' },
      { q: '«Os seus programas não comunicam entre si e os dados são reintroduzidos à mão»', r: 'Aplicações e ligações à medida entre o PLM, o ERP e as suas ferramentas de negócio.' },
      { q: '«Está sempre a desenvolver funcionalidades à medida para o seu negócio»', r: 'Aplicações de negócio pensadas para durar: uma base mantida, que evolui com os seus processos em vez de acumular desenvolvimentos.' },
      { q: '«As suas ferramentas só cobrem uma parte das suas necessidades»', r: 'Completamos o software que já tem com módulos e ligações à medida, sem o substituir.' },
      { q: '«O histórico de personalizações trava cada migração»', r: 'Analisamos o que existe, escolhemos o que merece ser retomado e migramos por lotes para as suas futuras ferramentas.' },
      { q: '«Sente-se dependente de um fornecedor de software»', r: 'Arquitetura documentada, dados que continuam a ser seus e reversibilidade prevista: mantém o controlo.' },
    ],
  },
  kad: {
    h2: 'Encontre os seus|*ficheiros CAD.*',
    lead: 'Com o KAD4ALL, a produção, os métodos, as compras e a qualidade encontram um desenho, uma peça ou uma montagem SolidWorks a partir do navegador, sem depender do gabinete de projeto.',
    items: ['Pesquisa por referência, cliente, material ou dimensões', 'Nenhuma instalação nos postos de trabalho, nenhum ficheiro movido', 'Demonstração online, com acesso imediato'],
    discover: 'Conhecer o KAD4ALL',
    tryDemo: 'Experimentar a demonstração',
    alt: 'Ecrã de pesquisa do KAD4ALL com miniaturas de peças',
  },
  method: {
    label: 'Método',
    h2: 'Um caso de uso, um protótipo, *depois a produção.*',
    p: 'Não partimos de uma tecnologia que é preciso encaixar. Partimos de uma tarefa que lhe custa tempo e provamos o ganho com os seus dados antes de avançar.',
    more: 'O método em detalhe e as perguntas frequentes',
  },
  testimonials: {
    label: 'Testemunhos',
    h2: 'O que dizem *os nossos clientes.*',
    p: 'A Petzl, a KUKA, a Crouzet, a Radiall, a Raydiall, a Everaxis e a TESA confiam-nos os seus dados técnicos.',
    link: 'Ver as referências.',
  },
  team: {
    alt: 'Seis colaboradores da Kirving na chegada do Ekiden de Grenoble 2026',
    caption: 'Ekiden de Grenoble 2026',
    label: 'Sobre a Kirving',
    h2: 'Uma equipa em *Grenoble.*',
    lead: 'Há quinze anos que trabalhamos com os dados técnicos da indústria. As pessoas que definem o seu projeto são as mesmas que o constroem, e as mesmas a quem volta a ligar seis meses depois.',
    items: [
      'Quinze anos em ambientes industriais: PLM, listas de materiais, desenhos, procedimentos de qualidade.',
      'Projetos dimensionados para a sua necessidade real, sem estruturas pesadas.',
      'Um suporte disponível antes, durante e depois de cada implementação.',
    ],
    link: 'Conhecer a equipa',
  },
  news: {
    label: 'Notícias',
    h2: 'Novidades *da Kirving.*',
    p: 'Conselhos sobre PLM, novidades e vida da equipa.',
    link: 'Todas as notícias.',
  },
};

export default d;
