// Página Contacto (español)
import type fr from '../fr/contact';

const d: typeof fr = {
  crumb: 'Contacto',
  metaTitle: 'Contacto: hable de su proyecto de PLM, aplicación o IA | Kirving',
  metaDescription: 'Describa su proyecto en unas líneas. Un miembro del equipo de Kirving le responde en 24 h. En Seyssinet-Pariset, cerca de Grenoble, y a distancia.',
  h1: 'Díganos qué le hace perder *tiempo.*',
  lead: 'Bastan unas líneas: la situación, las herramientas que utiliza y lo que le gustaría conseguir. Una persona del equipo que conoce el tema le responderá en 24 h, sin compromiso.',
  form: {
    requiredNote: 'Todos los campos son obligatorios, salvo que se indique lo contrario.',
    name: 'Nombre y apellidos',
    email: 'Correo electrónico profesional',
    company: 'Empresa',
    optional: '(opcional)',
    subject: 'Su consulta trata sobre',
    // Las claves son los valores técnicos del campo (parámetro ?sujet=): no traducirlas
    subjects: {
      plm: 'PLM y GED',
      application: 'Aplicación de negocio',
      kad4all: 'KAD4ALL',
      cadrage: 'Un estudio previo',
      autre: 'Otro tema',
    },
    message: 'Su consulta en unas líneas',
    // Frase de consentimiento, cortada alrededor del enlace a la política de privacidad
    consent: { before: 'Acepto que Kirving trate estos datos para responder a mi consulta. Ver la ', link: 'política de privacidad', after: '.' },
    submit: 'Enviar el mensaje',
    sent: 'Mensaje enviado. Le responderemos en 24 h.',
    errConsent: 'Marque la casilla de consentimiento para enviar su mensaje.',
    errFields: 'Indique su nombre, un correo electrónico válido y su consulta.',
    // {mail} se sustituye por la dirección de contacto
    errSend: 'No se ha podido enviar el mensaje. Vuelva a intentarlo o escríbanos a {mail}.',
    // Asunto del correo; {subject} se sustituye por el tema elegido
    mailSubject: 'Consulta desde kirving.fr: {subject}',
  },
  direct: {
    h2: 'Contactar *directamente*',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    address: 'Dirección',
    map: 'Ver en el mapa',
    booking: 'Concertar una cita',
    bookingLink: 'Reservar una reunión con un experto',
    client: '¿Ya es cliente?',
    supportLink: 'Acceder al soporte',
  },
};

export default d;
