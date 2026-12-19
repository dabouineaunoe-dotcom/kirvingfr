import type fr from '../fr/legal';
// Página Avisos legais (português europeu)
// Blocos: p = parágrafo; lines = linhas separadas por quebra (strong = primeira linha a negrito);
// parts = parágrafo cortado em torno das suas ligações (a = texto da ligação); ul = lista.

const d: typeof fr = {
  metaTitle: 'Avisos legais | Kirving',
  metaDescription: 'Avisos legais do site kirving.fr: editor, alojamento, propriedade intelectual e proteção de dados pessoais.',
  h1: 'Avisos *legais*',
  sections: [
    {
      h: 'Sociedade',
      blocks: [
        { p: 'O presente site é propriedade de:' },
        { strong: 'Sociedade KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tel.: +33 (0)4 76 31 18 26'] },
        { lines: ['Sociedade de responsabilidade limitada de direito francês (SARL) com capital de 10 000 €', 'SIREN: 752 478 560', 'SIRET: 752 478 560 00044', 'RCS Grenoble: 752 478 560', 'N.º de IVA intracomunitário: FR88 752 478 560', 'Código APE / NAF: 62.02A, Consultoria em sistemas e software informáticos'] },
      ],
    },
    {
      h: 'Responsável pela publicação',
      blocks: [
        { p: 'Sr. Loïc Meyer, sociedade KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Alojamento',
      blocks: [
        { p: 'O site é alojado por: Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Proteção de dados pessoais',
      blocks: [
        { p: 'Em conformidade com as disposições do Regulamento Geral sobre a Proteção de Dados (RGPD) e da lei francesa «Informatique et Libertés» (lei relativa à informática e às liberdades) de 6 de janeiro de 1978, na sua versão alterada, os dados pessoais recolhidos neste site destinam-se exclusivamente à sociedade KIRVING. O utilizador dispõe de um direito de acesso, de retificação, de apagamento, de limitação e de oposição relativamente aos dados pessoais que lhe dizem respeito.' },
        { parts: ['Estes direitos podem ser exercidos contactando: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, ou por e-mail para ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Consulte também a nossa ', { a: 'política de privacidade', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Propriedade intelectual',
      blocks: [
        { p: 'Todo o conteúdo do presente site (estrutura, textos, logótipos, imagens, grafismos, documentos, vídeos, etc.) é propriedade exclusiva da sociedade KIRVING, salvo indicação em contrário. É proibida qualquer reprodução, representação, modificação, publicação ou adaptação, total ou parcial, de todos ou de parte dos elementos do site, seja qual for o meio ou o processo utilizado, sem a autorização prévia por escrito da KIRVING.' },
        { p: 'Qualquer exploração não autorizada do site ou de qualquer dos elementos que contém poderá ser considerada contrafação e objeto de procedimento judicial, em conformidade com as disposições dos artigos L.335-2 e seguintes do Code de la propriété intellectuelle (código francês da propriedade intelectual). As bases de dados que figuram no site são protegidas pelas disposições da lei francesa de 1 de julho de 1998, que transpõe para o Code de la propriété intellectuelle a diretiva europeia de 11 de março de 1996 relativa à proteção jurídica das bases de dados.' },
      ],
    },
  ],
};

export default d;
