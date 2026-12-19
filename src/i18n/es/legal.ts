// Página Aviso legal (español)
// Bloques: p = párrafo; lines = líneas separadas por un salto (strong = primera línea en negrita);
// parts = párrafo cortado alrededor de sus enlaces (a = texto del enlace); ul = lista.
import type fr from '../fr/legal';

const d: typeof fr = {
  metaTitle: 'Aviso legal | Kirving',
  metaDescription: 'Aviso legal del sitio kirving.fr: titular, alojamiento, propiedad intelectual y protección de datos personales.',
  h1: 'Aviso *legal*',
  sections: [
    {
      h: 'Sociedad',
      blocks: [
        { p: 'El presente sitio es propiedad de:' },
        { strong: 'Sociedad KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tel.: +33 (0)4 76 31 18 26'] },
        { lines: ['Sociedad de responsabilidad limitada (SARL, de derecho francés) con un capital de 10 000 €', 'SIREN: 752 478 560', 'SIRET: 752 478 560 00044', 'RCS Grenoble: 752 478 560', 'N.º de IVA intracomunitario: FR88 752 478 560', 'Código APE / NAF: 62.02A, Consultoría en sistemas y programas informáticos'] },
      ],
    },
    {
      h: 'Responsable de la publicación',
      blocks: [
        { p: 'D. Loïc Meyer, sociedad KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Alojamiento',
      blocks: [
        { p: 'El sitio está alojado por: Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Protección de datos personales',
      blocks: [
        { p: 'De conformidad con lo dispuesto en el Reglamento General de Protección de Datos (RGPD) y en la ley francesa «Informatique et Libertés» (Informática y Libertades) de 6 de enero de 1978, en su versión modificada, los datos personales recogidos en este sitio se destinan exclusivamente a la sociedad KIRVING. El usuario dispone de un derecho de acceso, rectificación, supresión, limitación y oposición respecto de los datos personales que le conciernen.' },
        { parts: ['Estos derechos pueden ejercerse dirigiéndose a: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, o por correo electrónico a ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Consulte también nuestra ', { a: 'política de privacidad', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Propiedad intelectual',
      blocks: [
        { p: 'Todo el contenido del presente sitio (estructura, textos, logotipos, imágenes, elementos gráficos, documentos, vídeos, etc.) es propiedad exclusiva de la sociedad KIRVING, salvo que se indique lo contrario. Queda prohibida toda reproducción, representación, modificación, publicación o adaptación, total o parcial, de todos o parte de los elementos del sitio, sea cual sea el medio o el procedimiento utilizado, sin la autorización previa y por escrito de KIRVING.' },
        { p: 'Toda explotación no autorizada del sitio o de cualquiera de los elementos que contiene podrá considerarse constitutiva de una infracción de los derechos de propiedad intelectual y ser perseguida conforme a lo dispuesto en los artículos L.335-2 y siguientes del Code de la propriété intellectuelle (Código de la Propiedad Intelectual francés). Las bases de datos que figuran en el sitio están protegidas por las disposiciones de la ley francesa de 1 de julio de 1998, que transpone al Code de la propriété intellectuelle la directiva europea de 11 de marzo de 1996 sobre la protección jurídica de las bases de datos.' },
      ],
    },
  ],
};

export default d;
