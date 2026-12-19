// Página Desarrollo de aplicaciones de negocio (español)
import type fr from '../fr/apps';

const d: typeof fr = {
  crumb: 'Aplicaciones de negocio',
  metaTitle: 'Aplicaciones de negocio conectadas al PLM y al ERP | Kirving',
  metaDescription: 'Aplicaciones web a medida, portales y cuadros de mando integrados en su sistema de información, Visiativ PLM y su ERP. Enfoque ágil, en Grenoble.',
  schemaName: 'Desarrollo de aplicaciones de negocio a medida',
  schemaType: 'Desarrollo web, integración con ERP y PLM',
  h1: 'Aplicaciones de negocio a medida, conectadas a su PLM y a *su ERP*',
  lead: 'Cuando ninguna solución estándar responde a sus necesidades, diseñamos la aplicación que se ajusta a sus procesos y a su forma real de trabajar. Centraliza la información, automatiza las tareas de poco valor añadido y reduce su deuda técnica.',
  facts: [
    { k: 'Para quién', v: 'Dirección de sistemas, direcciones de negocio, departamentos sin acceso al PLM' },
    { k: 'Integración', v: 'API y conectores con Visiativ PLM y los ERP' },
    { k: 'Enfoque', v: 'Ágil, con entregas progresivas' },
  ],
  talk: 'Hablar de su proyecto',
  seeExample: 'Ver un ejemplo: KAD4ALL',
  types: {
    h2: 'Lo que hace nuestro *equipo web*',
    p: 'Cada solución parte de un pliego de requisitos, que podemos redactar con usted. La experiencia de usuario es nuestra prioridad: una herramienta que nadie abre no vale nada.',
    items: [
      { t: 'Aplicaciones de intranet', d: 'Conectadas a su sistema de información, para los departamentos que no tienen acceso al PLM.' },
      { t: 'Aplicaciones de negocio a medida', d: 'Diseñadas para sus procesos cuando ninguna solución estándar encaja.' },
      { t: 'Portales de negocio', d: 'Un punto de entrada personalizado para sus equipos, sus clientes o sus proveedores.' },
      { t: 'Cuadros de mando', d: 'Interfaces de seguimiento que reúnen datos dispersos en varias herramientas.' },
      { t: 'Sitios web', d: 'Realizados de principio a fin, desde el diseño hasta la publicación.' },
    ],
  },
  plm: {
    h2: 'Integración nativa con *Visiativ PLM*',
    lead: 'Con quince años de experiencia en PLM, diseñamos aplicaciones web que se comunican directamente con el backend de Visiativ PLM.',
    p: 'Nuestras aplicaciones se conectan también a su ERP y al resto de sus programas de negocio. Esta interoperabilidad garantiza la continuidad de la información en la empresa y evita volver a introducir datos a mano, con los errores y las pérdidas de tiempo que eso supone.',
    h3: 'Lo que permite, por ejemplo',
    items: ['Consultar los datos de producto', 'Implantar flujos de trabajo personalizados', 'Dar un acceso sencillo a los departamentos sin PLM', 'Crear cuadros de mando o catálogos personalizados', 'Configurar productos según reglas de negocio', 'Controlar la documentación al superar los hitos del proyecto'],
  },
  agile: {
    h2: 'Agilidad y *trabajo conjunto*',
    p: 'Trabajamos codo con codo con los usuarios durante todo el proyecto. El resultado: soluciones que de verdad se incorporan al trabajo diario.',
    items: [
      { t: 'Talleres cortos y periódicos', d: 'Para recoger sus necesidades y ajustar las prioridades.' },
      { t: 'Maquetas y prototipos rápidos', d: 'Para probar y validar las funciones antes de desarrollarlas.' },
      { t: 'Ajustes continuos', d: 'En función de los comentarios de los usuarios.' },
      { t: 'Entregas progresivas', d: 'Las funciones llegan paso a paso.' },
    ],
  },
  kad: {
    h2: 'Un ejemplo para probar: *KAD4ALL*',
    lead: 'Nuestro explorador de archivos CAD nació de este enfoque: una necesidad real, un portal web sencillo y mejoras decididas con los usuarios.',
    open: 'Abrir la demostración',
    discover: 'Descubrir KAD4ALL',
  },
};

export default d;
