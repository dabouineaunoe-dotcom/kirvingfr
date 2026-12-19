import type fr from '../fr/contact';
// Página Contacto (português europeu)

const d: typeof fr = {
  crumb: 'Contacto',
  metaTitle: 'Contacto: fale-nos do seu projeto de PLM ou aplicação | Kirving',
  metaDescription: 'Descreva o seu projeto em poucas linhas. Resposta em 24 horas por um membro da equipa Kirving. Seyssinet-Pariset, perto de Grenoble, e à distância.',
  h1: 'Diga-nos o que lhe faz perder *tempo.*',
  lead: 'Bastam algumas linhas: a situação, as ferramentas que utiliza, o que gostaria de conseguir. Uma pessoa da equipa que conhece o assunto responde-lhe em 24 horas, sem compromisso.',
  form: {
    requiredNote: 'Todos os campos são obrigatórios, salvo indicação em contrário.',
    name: 'Nome completo',
    email: 'E-mail profissional',
    company: 'Empresa',
    optional: '(opcional)',
    subject: 'O seu pedido diz respeito a',
    // As chaves são os valores técnicos do campo (parâmetro ?sujet=): não traduzir
    subjects: {
      plm: 'PLM e GED',
      application: 'Aplicação de negócio',
      kad4all: 'KAD4ALL',
      cadrage: 'Um enquadramento',
      autre: 'Outro assunto',
    },
    message: 'O seu pedido em poucas linhas',
    // Frase de consentimento, cortada em torno da ligação para a política de privacidade
    consent: { before: 'Aceito que estas informações sejam tratadas pela Kirving para responder ao meu pedido. Consulte a ', link: 'política de privacidade', after: '.' },
    submit: 'Enviar a mensagem',
    sent: 'Mensagem enviada. Respondemos-lhe em 24 horas.',
    errConsent: 'Assinale a caixa de consentimento para enviar a sua mensagem.',
    errFields: 'Indique o seu nome, um e-mail válido e o seu pedido.',
    // {mail} é substituído pelo endereço de contacto
    errSend: 'Não foi possível enviar a mensagem. Tente novamente ou escreva-nos para {mail}.',
    // Assunto do e-mail; {subject} é substituído pelo assunto escolhido
    mailSubject: 'Pedido a partir de kirving.fr: {subject}',
  },
  direct: {
    h2: 'Contacte-nos *diretamente*',
    phone: 'Telefone',
    email: 'E-mail',
    address: 'Morada',
    map: 'Ver no mapa',
    booking: 'Marcar uma reunião',
    bookingLink: 'Marcar uma conversa com um especialista',
    client: 'Já é cliente?',
    supportLink: 'Aceder ao suporte',
  },
};

export default d;
