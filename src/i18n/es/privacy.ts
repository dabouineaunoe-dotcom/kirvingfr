// Página Política de privacidad (español)
// Bloques: p = párrafo; lines = líneas separadas por un salto (strong = primera línea en negrita);
// parts = párrafo cortado alrededor de sus enlaces (a = texto del enlace); ul = lista.
import type fr from '../fr/privacy';

const d: typeof fr = {
  metaTitle: 'Política de privacidad | Kirving',
  metaDescription: 'Cómo recoge, utiliza y protege Kirving los datos personales de los usuarios de su sitio, de conformidad con el RGPD.',
  h1: 'Política de *privacidad*',
  sections: [
    {
      h: 'Protección de datos personales',
      blocks: [
        { p: 'La sociedad KIRVING concede especial importancia a la protección de los datos personales y al respeto de la vida privada de los usuarios de su sitio web.' },
        { p: 'La presente política de privacidad tiene por objeto informar a los usuarios del sitio sobre la forma en que sus datos personales pueden ser recogidos, utilizados y protegidos de conformidad con el Reglamento General de Protección de Datos (RGPD) y con la ley francesa «Informatique et Libertés» (Informática y Libertades) de 6 de enero de 1978, en su versión modificada.' },
      ],
    },
    {
      h: 'Responsable del tratamiento',
      blocks: [
        { parts: ['Los datos personales recogidos en este sitio son tratados por: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN: 752 478 560. Correo electrónico: ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Datos recogidos',
      blocks: [
        { p: 'En el marco de la utilización del sitio, KIRVING puede recoger los siguientes datos:' },
        { ul: ['Nombre y apellidos', 'Dirección de correo electrónico', 'Número de teléfono', 'Nombre de la empresa', 'Dirección IP', 'Datos de navegación y estadísticas de consulta'] },
        { p: 'Estos datos se recogen únicamente cuando el usuario los facilita voluntariamente, en particular a través de los formularios de contacto.' },
      ],
    },
    {
      h: 'Finalidades del tratamiento',
      blocks: [
        { p: 'Los datos recogidos se utilizan para:' },
        { ul: ['Responder a las solicitudes enviadas a través del formulario de contacto', 'Realizar el seguimiento de las comunicaciones comerciales o técnicas', 'Mejorar el funcionamiento y la seguridad del sitio', 'Elaborar estadísticas de visitas anonimizadas', 'Prevenir los intentos de fraude o de intrusión'] },
        { p: 'Los datos no se revenden ni se ceden a terceros.' },
      ],
    },
    {
      h: 'Plazo de conservación',
      blocks: [
        { p: 'Los datos personales se conservan únicamente durante el tiempo necesario para las finalidades para las que fueron recogidos. Los datos procedentes de los formularios de contacto se conservan como máximo 3 años después de la última comunicación.' },
      ],
    },
    {
      h: 'Derechos de los usuarios',
      blocks: [
        { p: 'De conformidad con el RGPD y con la ley «Informatique et Libertés», el usuario dispone de los siguientes derechos:' },
        { ul: ['Derecho de acceso', 'Derecho de rectificación', 'Derecho de supresión', 'Derecho de oposición', 'Derecho a la limitación del tratamiento', 'Derecho a la portabilidad de los datos'] },
        { parts: ['Estos derechos pueden ejercerse en cualquier momento dirigiendo una solicitud a KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, o por correo electrónico a ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. El usuario también puede presentar una reclamación ante la ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, ', la autoridad francesa de protección de datos.'] },
      ],
    },
    {
      h: 'Cookies',
      blocks: [
        { p: 'Para garantizar una navegación lo más fluida posible, este sitio no utiliza cookies de medición de audiencia ni cookies publicitarias. Por tanto, no es necesario ningún aviso de consentimiento.' },
      ],
    },
    {
      h: 'Seguridad',
      blocks: [
        { p: 'KIRVING aplica las medidas técnicas y organizativas adecuadas para garantizar la seguridad y la confidencialidad de los datos personales e impedir su pérdida, alteración o acceso no autorizado.' },
      ],
    },
    {
      h: 'Modificación de la política de privacidad',
      blocks: [
        { p: 'KIRVING se reserva el derecho de modificar la presente política de privacidad en cualquier momento para garantizar su conformidad con la legislación vigente.' },
      ],
    },
  ],
};

export default d;
