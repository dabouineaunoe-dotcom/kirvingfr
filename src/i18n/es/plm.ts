// Página Integración de PLM y GED (español)
import type fr from '../fr/plm';

const d: typeof fr = {
  crumb: 'Integración de PLM y GED',
  metaTitle: 'Integrador de PLM y GED, Visiativ PLM (Audros) | Kirving',
  metaDescription: 'Kirving integra Visiativ PLM (antes Audros) y la gestión documental: auditoría, despliegue, migración CAD, conectores ERP, formación y soporte.',
  schemaName: 'Integración de PLM y gestión documental (Visiativ PLM)',
  schemaType: 'Integración de PLM, gestión documental, migración CAD, conectores ERP',
  h1: 'Integración de PLM y gestión documental: un repositorio único para sus *datos técnicos*',
  lead: 'El PLM y la gestión documental (GED) son los dos pilares que estructuran, centralizan y protegen la información técnica de la empresa. Desplegamos Visiativ PLM, la evolución de la suite Audros, en pymes y empresas industriales de tamaño intermedio desde 2012.',
  facts: [
    { k: 'Solución', v: 'Visiativ PLM (antes Audros)' },
    { k: 'Para quién', v: 'Oficinas técnicas, métodos, calidad, producción' },
    { k: 'Conectado a', v: 'CAD, ERP, gestión de producción, sistemas de calidad' },
  ],
  talk: 'Hablar de su proyecto',
  seeRefs: 'Ver las referencias',
  plm: {
    h2: 'El PLM: todo el ciclo de vida *del producto*',
    p: 'El PLM (Product Lifecycle Management) gestiona todo el ciclo de vida de un producto, desde el diseño hasta la fabricación, el mantenimiento y el fin de vida. Se convierte en el repositorio único que garantiza la integridad de los datos de producto.',
    items: [
      'Centralizar los datos de producto: planos, modelos 3D, listas de materiales',
      'Garantizar la coherencia y la trazabilidad de la información',
      'Facilitar la colaboración entre oficina técnica, métodos, calidad y producción',
      'Reducir los errores, los duplicados y el tiempo de búsqueda',
      'Acelerar los procesos de innovación',
    ],
  },
  ged: {
    h2: 'La gestión documental: cada documento en *su sitio*',
    p: 'La gestión documental (GED, por sus siglas en francés) organiza, clasifica y protege todos los documentos de la empresa. Combinada con el PLM, ofrece una gestión de los documentos homogénea, fiable y controlada.',
    items: [
      'Un almacenamiento centralizado y estructurado',
      'Coherencia y trazabilidad de la información',
      'Búsqueda rápida de documentos',
      'Menos riesgos por errores o documentos obsoletos',
    ],
  },
  services: {
    h2: 'De qué nos *encargamos*',
    p: 'Elegir un PLM es también elegir un socio. Intervenimos desde el análisis de la necesidad hasta el soporte, con los mismos interlocutores.',
    items: [
      { t: 'Auditoría y estudio previo', d: 'Diagnóstico de sus datos, sus procesos y sus herramientas. Definimos un alcance inicial controlado en lugar de querer gestionarlo todo desde el primer día.' },
      { t: 'Despliegue y configuración', d: 'Instalación de Visiativ PLM, modelado de su repositorio, ciclos de vida, flujos de validación y gestión de los permisos de usuario.' },
      { t: 'Migración y recuperación de datos', d: 'Recuperación del patrimonio CAD y documental, migración de servidores, cambio de versión. En Everaxis, la actividad continuó sin interrupción.' },
      { t: 'Conectores CAD y ERP', d: 'Pasarelas con sus programas de CAD y su ERP para no introducir dos veces artículos y listas de materiales.' },
      { t: 'Formación de los usuarios', d: 'Un PLM potente pero poco utilizado no aporta ningún beneficio. Formamos a cada perfil en su uso diario.' },
      { t: 'Soporte y evoluciones', d: 'Un soporte disponible a diario y evoluciones a medida que cambian sus necesidades, a cargo de las personas que conocen su instalación.' },
    ],
  },
  chain: {
    h2: 'Una cadena *digital continua*',
    lead: 'El PLM y la gestión documental se integran en el sistema de información de la empresa y se comunican con los sistemas existentes. Esta integración evita volver a introducir datos y mejora su coherencia global.',
    // Párrafo con enlace: antes, texto del enlace, después
    pBefore: 'Kirving ha implantado numerosas pasarelas de comunicación con los ERP de sus clientes. Cuando ningún conector estándar es suficiente, nuestro ',
    pLink: 'equipo de desarrollo',
    pAfter: ' lo construye.',
    svgLabel: 'El PLM y la gestión documental en el centro, conectados al CAD, el ERP, la gestión de producción, los sistemas de calidad y las bases técnicas',
    cad: 'CAD 3D y 2D',
    erp: 'ERP',
    mrp: 'Gestión de producción',
    quality: 'Sistemas de calidad',
    bases: 'Bases técnicas',
    core: 'PLM y GED',
    coreSub: 'Repositorio único',
  },
  visiativ: {
    h2: 'Visiativ PLM, la *continuidad de Audros*',
    lead: 'Visiativ PLM es la evolución de la suite de software Audros, que el editor lionés Visiativ adquirió en 2018 para ampliar su oferta en el ámbito del PLM.',
    p: 'Esta continuidad garantiza a los clientes actuales la perdurabilidad de su solución, a la vez que se benefician de las innovaciones del grupo. Como integrador de la suite y socio preferente del editor, Kirving es un actor destacado del ecosistema Visiativ PLM.',
    items: [
      'Una plataforma PLM moderna y evolutiva',
      'Módulos de negocio adaptados a la industria',
      'Mejor interoperabilidad con las demás soluciones de Visiativ',
      'Una experiencia de usuario mejorada',
    ],
    vendorLink: 'Visiativ PLM en el sitio del editor',
  },
  refs: {
    h2: 'Gestionan sus datos técnicos *con nosotros*',
    p: 'Tres casos de éxito publicados por nuestros clientes.',
    // Enlaces a artículos, publicados solo en francés
    items: [
      { t: 'Raydiall Automotive', p: '«Se alcanzaron todos los objetivos respetando los plazos y la planificación definida.»', by: 'Yannick Gay, Serial Product Department Manager' },
      { t: 'Everaxis', p: '«Tenemos un enlace CAD, Audros, ERP que funciona perfectamente y que facilita el trabajo de nuestros empleados.»', by: 'Gilles Gautier, responsable de TI, y Anais Favrat, jefa de proyecto de I+D' },
      { t: 'Radiall', p: 'Repaso de una colaboración de larga duración en torno a la solución PLM del grupo.', by: 'Leer el caso de éxito' },
    ],
  },
  faq: {
    label: 'Preguntas frecuentes',
    h2: 'El PLM y la gestión documental, *con claridad*',
    p: 'Lo que más nos preguntan las empresas industriales antes de empezar.',
    items: [
      { q: '¿Qué diferencia hay entre un PLM y una gestión documental (GED)?', a: 'El PLM gestiona todo el ciclo de vida de un producto, desde el diseño hasta el fin de vida: planos, modelos 3D, listas de materiales, modificaciones. La gestión documental organiza, clasifica y protege todos los documentos de la empresa. Juntos, ofrecen una gestión de los documentos homogénea, fiable y controlada, con un repositorio único para el dato de producto.' },
      { q: '¿Audros y Visiativ PLM son la misma solución?', a: 'Sí. Visiativ PLM es la evolución de la suite de software Audros, que el editor lionés Visiativ adquirió en 2018. Los clientes actuales conservan su solución y se benefician de las innovaciones del grupo Visiativ. Kirving es integrador de la solución y socio del editor.' },
      { q: '¿Puede conectarse el PLM a nuestro ERP y a nuestro CAD?', a: 'Sí. El PLM y la gestión documental se comunican con el ERP, la gestión de producción, las herramientas de CAD 3D y 2D, los sistemas de calidad y las bases técnicas. Kirving ha implantado numerosas pasarelas con los ERP de sus clientes. En Raydiall, por ejemplo, al emitir las órdenes de fabricación se recuperan automáticamente de la GED los planos y las hojas de ruta en su última revisión.' },
      { q: '¿Por dónde empezar cuando todo está en un servidor de archivos?', a: 'Por un alcance reducido: gestión documental, datos CAD, listas de materiales, procesos de validación o difusión de planos. Este enfoque da resultados concretos rápidamente, y el sistema evoluciona después según sus necesidades.' },
      { q: '¿Hace falta un PLM solo para encontrar los planos?', a: 'No necesariamente. Si su necesidad se limita a buscar y consultar archivos de SolidWorks desde toda la empresa, KAD4ALL se instala en su entorno actual sin mover archivos ni emprender un proyecto de gran calado.' },
    ],
  },
  // Enlace a un artículo, publicado solo en francés
  target: { t: '¿Cómo elegir su PLM?', d: 'Los criterios para identificar la solución adecuada para su organización.' },
};

export default d;
