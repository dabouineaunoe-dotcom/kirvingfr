import type fr from '../fr/privacy';
// Página Política de privacidade (português europeu)
// Blocos: p = parágrafo; lines = linhas separadas por quebra (strong = primeira linha a negrito);
// parts = parágrafo cortado em torno das suas ligações (a = texto da ligação); ul = lista.

const d: typeof fr = {
  metaTitle: 'Política de privacidade | Kirving',
  metaDescription: 'Como a Kirving recolhe, utiliza e protege os dados pessoais dos utilizadores do seu site, em conformidade com o RGPD.',
  h1: 'Política de *privacidade*',
  sections: [
    {
      h: 'Proteção de dados pessoais',
      blocks: [
        { p: 'A sociedade KIRVING atribui especial importância à proteção dos dados pessoais e ao respeito pela vida privada dos utilizadores do seu site.' },
        { p: 'A presente política de privacidade tem por objetivo informar os utilizadores do site sobre a forma como os seus dados pessoais podem ser recolhidos, utilizados e protegidos, em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD) e com a lei francesa «Informatique et Libertés» (lei relativa à informática e às liberdades) de 6 de janeiro de 1978, na sua versão alterada.' },
      ],
    },
    {
      h: 'Responsável pelo tratamento',
      blocks: [
        { parts: ['Os dados pessoais recolhidos neste site são tratados por: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN: 752 478 560. E-mail: ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Dados recolhidos',
      blocks: [
        { p: 'No âmbito da utilização do site, a KIRVING pode recolher os seguintes dados:' },
        { ul: ['Nome e apelido', 'Endereço de e-mail', 'Número de telefone', 'Nome da empresa', 'Endereço IP', 'Dados de navegação e estatísticas de consulta'] },
        { p: 'Estes dados são recolhidos apenas quando o utilizador os transmite voluntariamente, nomeadamente através dos formulários de contacto.' },
      ],
    },
    {
      h: 'Finalidades do tratamento',
      blocks: [
        { p: 'Os dados recolhidos são utilizados para:' },
        { ul: ['Responder aos pedidos enviados através do formulário de contacto', 'Assegurar o seguimento dos contactos comerciais ou técnicos', 'Melhorar o funcionamento e a segurança do site', 'Produzir estatísticas de visitas anonimizadas', 'Prevenir tentativas de fraude ou de intrusão'] },
        { p: 'Os dados não são revendidos nem cedidos a terceiros.' },
      ],
    },
    {
      h: 'Prazo de conservação',
      blocks: [
        { p: 'Os dados pessoais são conservados apenas durante o período necessário às finalidades para as quais foram recolhidos. Os dados provenientes dos formulários de contacto são conservados, no máximo, 3 anos após o último contacto.' },
      ],
    },
    {
      h: 'Direitos dos utilizadores',
      blocks: [
        { p: 'Em conformidade com o RGPD e com a lei francesa «Informatique et Libertés», o utilizador dispõe dos seguintes direitos:' },
        { ul: ['Direito de acesso', 'Direito de retificação', 'Direito ao apagamento', 'Direito de oposição', 'Direito à limitação do tratamento', 'Direito à portabilidade dos dados'] },
        { parts: ['Estes direitos podem ser exercidos a qualquer momento, enviando um pedido à KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, ou por e-mail para ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. O utilizador pode igualmente apresentar uma reclamação junto da ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, '.'] },
      ],
    },
    {
      h: 'Cookies',
      blocks: [
        { p: 'Para garantir uma navegação tão fluida quanto possível, este site não utiliza cookies de medição de audiência nem cookies publicitários. Não é, por isso, necessária qualquer faixa de consentimento.' },
      ],
    },
    {
      h: 'Segurança',
      blocks: [
        { p: 'A KIRVING aplica as medidas técnicas e organizativas adequadas para garantir a segurança e a confidencialidade dos dados pessoais e impedir a sua perda, alteração ou acesso não autorizado.' },
      ],
    },
    {
      h: 'Alteração da política de privacidade',
      blocks: [
        { p: 'A KIRVING reserva-se o direito de alterar a presente política de privacidade a qualquer momento, a fim de garantir a sua conformidade com a legislação em vigor.' },
      ],
    },
  ],
};

export default d;
