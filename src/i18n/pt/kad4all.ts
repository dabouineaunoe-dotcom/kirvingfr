import type fr from '../fr/kad4all';
// Página KAD4ALL (português europeu)

const d: typeof fr = {
  crumb: 'KAD4ALL',
  metaTitle: 'KAD4ALL: explorador de ficheiros CAD SolidWorks | Kirving',
  metaDescription: 'O KAD4ALL é um portal web para encontrar um desenho, uma peça ou uma montagem SolidWorks sem depender do gabinete de projeto. Sem instalação, com demo online.',
  schemaDescription: 'Portal web de pesquisa e consulta de ficheiros CAD SolidWorks para todas as equipas técnicas.',
  h1: 'KAD4ALL: os seus ficheiros CAD acessíveis a *toda a empresa*',
  lead: 'O KAD4ALL é um portal web concebido para uma necessidade concreta das PME industriais: encontrar rapidamente um desenho, uma peça ou uma montagem, sem depender em permanência do gabinete de projeto.',
  facts: [
    { k: 'Para quem', v: 'Produção, métodos, compras, qualidade' },
    { k: 'Ambiente', v: 'Complemento do SolidWorks' },
    { k: 'Instalação', v: 'Nada a instalar nos postos de trabalho' },
  ],
  tryDemo: 'Experimentar a demonstração',
  flyer: 'Descarregar o folheto (PDF)',
  search: {
    alt: 'Ecrã de pesquisa do KAD4ALL: grelha de miniaturas de peças SolidWorks com filtros',
    h2: 'Um motor de pesquisa para a sua base *de ficheiros*',
    p: 'Pensado como complemento do seu ambiente SolidWorks, o KAD4ALL tira pleno partido das propriedades SolidWorks próprias da sua organização, sem alterar os seus hábitos de trabalho.',
    items: ['Pesquisa por referência, nome ou tipo de ficheiro', 'Filtragem por cliente, projeto ou encomenda', 'Pesquisa por material, dimensões ou características técnicas', 'Ordenação e combinação de critérios de negócio'],
  },
  results: {
    alt: 'Ficha de uma peça no KAD4ALL: pré-visualização 3D, propriedades SolidWorks e botão de descarregamento',
    h2: 'Toda a informação útil, diretamente *nos resultados*',
    items: ['Exploração visual por grelha de miniaturas', 'Propriedades SolidWorks detalhadas', 'Descarregamento com um clique, em PDF para os desenhos'],
  },
  light: {
    h2: 'Para as empresas que não querem um *projeto pesado*',
    p: 'O KAD4ALL instala-se rapidamente no seu ambiente existente. É desenvolvido em ligação direta com os usos do terreno, por uma equipa reativa.',
    blocs: [
      { t: 'Uma integração simples, sem constrangimentos', items: ['Nenhuma instalação nos postos de trabalho', 'Nenhum ficheiro movido', 'Nenhuma alteração da sua infraestrutura', 'Acesso seguro a partir de um navegador ou de um smartphone'] },
      { t: 'Uma solução centrada na utilização', items: ['Prazo de instalação muito curto', 'Utilização imediata, sem formação', 'Manutenção garantida', 'Custo controlado'] },
      { t: 'Configurável e evolutiva', items: ['Melhoria contínua do desempenho', 'Otimização da ergonomia', 'Adição rápida de novas funcionalidades', 'Atenção às necessidades específicas dos clientes'] },
    ],
  },
  next: {
    h2: 'Próximas *evoluções*',
    items: ['Visualizador 3D integrado', 'Cesto e descarregamentos múltiplos', 'Dossiê de desenhos em PDF'],
  },
  free: {
    h2: 'Experimente *gratuitamente*',
    p: 'Conheça a solução com acesso imediato ao nosso ambiente de demonstração.',
    open: 'Abrir a demonstração',
    ask: 'Fazer uma pergunta',
  },
  // Ligação para um artigo, publicado apenas em francês
  announce: { t: 'O anúncio do lançamento', d: 'O KAD4ALL está disponível desde abril de 2026: as funcionalidades em detalhe.' },
};

export default d;
