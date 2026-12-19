// Contact page (British English)
import type fr from '../fr/contact';

const d: typeof fr = {
  crumb: 'Contact',
  metaTitle: 'Contact: talk about your PLM, application or AI project | Kirving',
  metaDescription: 'Describe your project in a few lines. A member of the Kirving team replies within 24 hours. Seyssinet-Pariset, near Grenoble, and remotely.',
  h1: 'Tell us what is wasting *your time.*',
  lead: 'A few lines are enough: the situation, the tools in place, what you would like to achieve. Someone on the team who knows the subject will reply within 24 hours, with no obligation.',
  form: {
    requiredNote: 'All fields are required unless marked otherwise.',
    name: 'Full name',
    email: 'Work email',
    company: 'Company',
    optional: '(optional)',
    subject: 'Your enquiry is about',
    // Keys are the technical values of the field (?sujet= parameter): do not translate them
    subjects: {
      plm: 'PLM and EDM',
      application: 'Business application',
      kad4all: 'KAD4ALL',
      cadrage: 'A scoping session',
      autre: 'Something else',
    },
    message: 'Your enquiry in a few lines',
    // Consent sentence, split around the link to the privacy policy
    consent: { before: 'I agree to Kirving processing this information in order to reply to my enquiry. See the ', link: 'privacy policy', after: '.' },
    submit: 'Send message',
    sent: 'Message sent. We will get back to you within 24 hours.',
    errConsent: 'Tick the consent box to send your message.',
    errFields: 'Enter your name, a valid email address and your enquiry.',
    // {mail} is replaced by the contact address
    errSend: 'Your message could not be sent. Try again, or write to us at {mail}.',
    // Email subject; {subject} is replaced by the chosen subject
    mailSubject: 'Enquiry from kirving.fr: {subject}',
  },
  direct: {
    h2: 'Reach us *directly*',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    map: 'View on the map',
    booking: 'Make an appointment',
    bookingLink: 'Book a call with an expert',
    client: 'Already a customer?',
    supportLink: 'Go to support',
  },
};

export default d;
