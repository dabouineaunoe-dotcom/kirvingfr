import type fr from '../fr/plm';
// Página Integração de PLM e GED (português europeu)

const d: typeof fr = {
  crumb: 'Integração de PLM e GED',
  metaTitle: 'Integrador de PLM e GED, Visiativ PLM (Audros) | Kirving',
  metaDescription: 'A Kirving integra o Visiativ PLM (ex-Audros) e a GED: auditoria, implementação, migração CAD, conectores ERP, formação e suporte. Parceiro do fabricante.',
  schemaName: 'Integração de PLM e GED (Visiativ PLM)',
  schemaType: 'Integração de PLM, GED, migração CAD, conectores ERP',
  h1: 'Integração de PLM e GED: um repositório único para os seus *dados técnicos*',
  lead: 'O PLM e a gestão documental (GED) são os dois pilares que estruturam, centralizam e protegem a informação técnica da empresa. Implementamos o Visiativ PLM, a evolução da suite Audros, em PME e empresas industriais de média dimensão desde 2012.',
  facts: [
    { k: 'Solução', v: 'Visiativ PLM (ex-Audros)' },
    { k: 'Para quem', v: 'Gabinetes de projeto, métodos, qualidade, produção' },
    { k: 'Ligado a', v: 'CAD, ERP, gestão da produção, sistemas de qualidade' },
  ],
  talk: 'Falar do seu projeto',
  seeRefs: 'Ver as referências',
  plm: {
    h2: 'O PLM: todo o ciclo de vida *do produto*',
    p: 'O PLM (Product Lifecycle Management) gere todo o ciclo de vida de um produto, desde a conceção até ao fabrico, à manutenção e ao fim de vida. Torna-se o repositório único, garante da integridade dos dados de produto.',
    items: [
      'Centralizar os dados de produto: desenhos, modelos 3D, listas de materiais',
      'Assegurar a coerência e a rastreabilidade da informação',
      'Facilitar a colaboração entre gabinete de projeto, métodos, qualidade e produção',
      'Reduzir os erros, os duplicados e os tempos de pesquisa',
      'Acelerar os processos de inovação',
    ],
  },
  ged: {
    h2: 'A GED: cada documento no *seu lugar*',
    p: 'A GED (gestão eletrónica de documentos) organiza, classifica e protege todos os documentos da empresa. Associada ao PLM, proporciona uma gestão documental homogénea, fiável e controlada.',
    items: [
      'Um armazenamento centralizado e estruturado',
      'A coerência e a rastreabilidade da informação',
      'A pesquisa rápida de documentos',
      'Menos riscos associados a erros ou a documentos obsoletos',
    ],
  },
  services: {
    h2: 'Aquilo de que *nos encarregamos*',
    p: 'Escolher um PLM é também escolher um parceiro. Intervimos desde a análise da necessidade até ao suporte, sempre com os mesmos interlocutores.',
    items: [
      { t: 'Auditoria e enquadramento', d: 'Diagnóstico dos seus dados, dos seus processos e das suas ferramentas. Definimos um âmbito inicial controlado, em vez de querer gerir tudo desde o primeiro dia.' },
      { t: 'Implementação e parametrização', d: 'Instalação do Visiativ PLM, modelação do seu repositório, ciclos de vida, workflows de validação e gestão dos direitos dos utilizadores.' },
      { t: 'Migração e recuperação de dados', d: 'Recuperação do património CAD e documental, migração de servidores, mudança de versão. Na Everaxis, a atividade prosseguiu sem interrupção.' },
      { t: 'Conectores CAD e ERP', d: 'Ligações ao seu software de CAD e ao seu ERP, para evitar a dupla introdução de artigos e de listas de materiais.' },
      { t: 'Formação dos utilizadores', d: 'Um PLM com bom desempenho mas pouco utilizado não traz qualquer benefício. Formamos cada perfil para os seus usos diários.' },
      { t: 'Suporte e evoluções', d: 'Um suporte disponível no dia a dia e evoluções à medida das suas necessidades, pelas pessoas que conhecem a sua instalação.' },
    ],
  },
  chain: {
    h2: 'Uma cadeia *digital contínua*',
    lead: 'O PLM e a GED integram-se no sistema de informação da empresa, comunicando com os sistemas existentes. Esta integração evita a reintrodução de dados e melhora a coerência global da informação.',
    // Parágrafo com ligação: antes, texto da ligação, depois
    pBefore: 'A Kirving implementou numerosas ligações de comunicação com os ERP dos seus clientes. Quando nenhum conector padrão é suficiente, o nosso ',
    pLink: 'polo de desenvolvimento',
    pAfter: ' constrói-o.',
    svgLabel: 'O PLM e a GED ao centro, ligados ao CAD, ao ERP, à gestão da produção, aos sistemas de qualidade e às bases técnicas',
    cad: 'CAD 3D e 2D',
    erp: 'ERP',
    mrp: 'Gestão da produção',
    quality: 'Sistemas de qualidade',
    bases: 'Bases técnicas',
    core: 'PLM e GED',
    coreSub: 'Repositório único',
  },
  visiativ: {
    h2: 'Visiativ PLM, a *continuidade do Audros*',
    lead: 'O Visiativ PLM é a evolução da suite de software Audros, adquirida em 2018 pelo fabricante de software Visiativ, de Lyon, para enriquecer a sua oferta na área do PLM.',
    p: 'Esta continuidade garante aos clientes existentes a perenidade da sua solução, a par das inovações do grupo. Enquanto integrador da suite e parceiro privilegiado do fabricante, a Kirving é um ator de primeiro plano no ecossistema Visiativ PLM.',
    items: [
      'Uma plataforma PLM moderna e evolutiva',
      'Módulos de negócio adaptados à indústria',
      'Melhor interoperabilidade com as outras soluções Visiativ',
      'Uma experiência de utilização melhorada',
    ],
    vendorLink: 'Visiativ PLM no site do fabricante',
  },
  refs: {
    h2: 'Gerem os seus dados técnicos *connosco*',
    p: 'Três casos publicados pelos nossos clientes.',
    // Ligações para artigos, publicados apenas em francês
    items: [
      { t: 'Raydiall Automotive', p: '«Todos os objetivos foram atingidos, no respeito dos prazos e do planeamento definido.»', by: 'Yannick Gay, Serial Product Department Manager' },
      { t: 'Everaxis', p: '«Temos uma ligação CAD, Audros, ERP que funciona na perfeição e que facilita o trabalho dos nossos colaboradores.»', by: 'Gilles Gautier, responsável de TI, e Anais Favrat, gestora de projeto de I&D' },
      { t: 'Radiall', p: 'Uma parceria de longa data em torno da solução PLM do grupo.', by: 'Ler o caso de cliente' },
    ],
  },
  faq: {
    label: 'Perguntas frequentes',
    h2: 'O PLM e a GED, *sem rodeios*',
    p: 'O que as empresas industriais mais nos perguntam antes de avançar.',
    items: [
      { q: 'Qual é a diferença entre um PLM e uma GED?', a: 'O PLM gere todo o ciclo de vida de um produto, da conceção ao fim de vida: desenhos, modelos 3D, listas de materiais, alterações. A GED organiza, classifica e protege todos os documentos da empresa. Associados, proporcionam uma gestão documental homogénea, fiável e controlada, com um repositório único para os dados de produto.' },
      { q: 'Audros e Visiativ PLM são a mesma solução?', a: 'Sim. O Visiativ PLM é a evolução da suite de software Audros, adquirida em 2018 pelo fabricante de software Visiativ, de Lyon. Os clientes existentes mantêm a sua solução e beneficiam das inovações do grupo Visiativ. A Kirving é integrador da solução e parceiro do fabricante.' },
      { q: 'O PLM pode ligar-se ao nosso ERP e ao nosso CAD?', a: 'Sim. O PLM e a GED comunicam com o ERP, a gestão da produção, as ferramentas de CAD 3D e 2D, os sistemas de qualidade e as bases técnicas. A Kirving implementou numerosas ligações com os ERP dos seus clientes. Na Raydiall, por exemplo, a emissão das ordens de fabrico vai buscar automaticamente à GED os desenhos e as gamas operatórias na última revisão.' },
      { q: 'Por onde começar quando está tudo num servidor de ficheiros?', a: 'Por um âmbito reduzido: gestão documental, dados CAD, listas de materiais, processos de validação ou distribuição dos desenhos. Esta abordagem dá resultados concretos rapidamente, e o sistema evolui depois de acordo com as suas necessidades.' },
      { q: 'É preciso um PLM só para encontrar os desenhos?', a: 'Não necessariamente. Se a sua necessidade se limita a pesquisar e consultar ficheiros SolidWorks a partir de toda a empresa, o KAD4ALL instala-se no seu ambiente existente sem mover ficheiros nem obrigar a um projeto de grande envergadura.' },
    ],
  },
  // Ligação para um artigo, publicado apenas em francês
  target: { t: 'Como escolher o seu PLM?', d: 'Os critérios para identificar a solução adequada à sua organização.' },
};

export default d;
