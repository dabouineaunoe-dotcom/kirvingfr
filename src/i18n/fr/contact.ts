// Page Contact (français, langue source)
export default {
  crumb: 'Contact',
  metaTitle: 'Contact : parler de votre projet PLM, application ou IA | Kirving',
  metaDescription: 'Décrivez votre projet en quelques lignes. Réponse sous 24 h par un membre de l’équipe Kirving. Seyssinet-Pariset, près de Grenoble, et à distance.',
  h1: 'Dites-nous ce qui vous fait perdre *du temps.*',
  lead: 'Quelques lignes suffisent : la situation, les outils en place, ce que vous aimeriez obtenir. Une personne de l’équipe qui connaît le sujet vous répond sous 24 h, sans engagement.',
  form: {
    requiredNote: 'Tous les champs sont obligatoires, sauf mention contraire.',
    name: 'Nom complet',
    email: 'Email professionnel',
    company: 'Entreprise',
    optional: '(facultatif)',
    subject: 'Votre demande concerne',
    // Les clés sont les valeurs techniques du champ (paramètre ?sujet=) : ne pas les traduire
    subjects: {
      plm: 'PLM et GED',
      application: 'Application métier',
      kad4all: 'KAD4ALL',
      cadrage: 'Un cadrage',
      autre: 'Autre sujet',
    },
    message: 'Votre demande en quelques lignes',
    // Phrase de consentement, coupée autour du lien vers la politique de confidentialité
    consent: { before: 'J’accepte que ces informations soient traitées par Kirving pour répondre à ma demande. Voir la ', link: 'politique de confidentialité', after: '.' },
    submit: 'Envoyer le message',
    sent: 'Message envoyé. Nous revenons vers vous sous 24 h.',
    errConsent: 'Cochez la case de consentement pour envoyer votre message.',
    errFields: 'Renseignez votre nom, un email valide et votre demande.',
    // {mail} est remplacé par l'adresse de contact
    errSend: 'L’envoi n’a pas abouti. Réessayez, ou écrivez-nous à {mail}.',
    // Objet du courriel ; {subject} est remplacé par le sujet choisi
    mailSubject: 'Demande depuis kirving.fr : {subject}',
  },
  direct: {
    h2: 'Nous joindre *directement*',
    phone: 'Téléphone',
    email: 'Email',
    address: 'Adresse',
    map: 'Voir sur la carte',
    booking: 'Prendre rendez-vous',
    bookingLink: 'Réserver un échange avec un expert',
    client: 'Déjà client ?',
    supportLink: 'Accéder au support',
  },
};
