// Página de inicio (español)
import type fr from '../fr/home';

const d: typeof fr = {
  metaTitle: 'Kirving | Integrador de PLM, GED e IA para la industria',
  metaDescription: 'Kirving integra Visiativ PLM y la gestión documental, desarrolla aplicaciones de negocio y acompaña a la industria en la IA. En Grenoble, desde 2012.',
  schema: { priceRange: 'Bajo presupuesto', catalog: 'Oferta de Kirving' },
  hero: {
    label: 'Ingeniería digital e IA',
    labelMore: ', en Grenoble desde 2012',
    h1: 'Tecnología digital|al servicio|de *~su negocio.~*',
    lead: 'Kirving ayuda a las empresas a ordenar sus datos técnicos, desarrollar sus aplicaciones de negocio y automatizar tareas con la IA.',
    primary: 'Nuestras especialidades',
    secondary: 'Hablar de su proyecto',
  },
  trust: 'Confían en nosotros',
  expertise: {
    label: 'Nuestras especialidades',
    h2: 'Del dato técnico a *la automatización.*',
    // Seguido de la lista de departamentos a los que se dirige
    forWhom: 'Para:',
  },
  layers: {
    label: 'Una oferta, tres capas',
    h2: 'Datos ordenados y, después, *puestos a trabajar.*',
    lead: 'Cada capa se apoya en la anterior. Por eso empezamos por el PLM: sin datos fiables, ninguna aplicación ni ningún agente cumple lo que promete.',
    // {n} est remplacé par le nombre
    more: '+ de {n}',
    stats: { founded: 'Fundación de Kirving', projects: 'Proyectos realizados', clients: 'Clientes atendidos', staff: 'Profesionales' },
    caption: 'Vista en despiece de la oferta',
  },
  needs: {
    label: 'Por dónde empezar',
    h2: 'Parta de su situación, *no de un catálogo.*',
    p: 'Siete situaciones que vemos cada semana en las empresas industriales. Cada una tiene una respuesta concreta, y le diremos con franqueza si basta con un simple ajuste de configuración.',
    // q: la situación, citada con sus comillas; r: la respuesta. Orden: PLM, KAD4ALL, aplicaciones
    items: [
      { q: '«Sus equipos tardan un cuarto de hora en encontrar un plano»', r: 'Un repositorio único para planos, listas de materiales y documentos, con versiones y permisos.' },
      { q: '«Producción le pide los planos a la oficina técnica»', r: 'Un portal web que da acceso a los archivos de SolidWorks a toda la empresa, sin instalar nada.' },
      { q: '«Sus programas no se comunican y hay que volver a teclear»', r: 'Aplicaciones y pasarelas a medida entre el PLM, el ERP y sus herramientas de negocio.' },
      { q: '«Tiene que desarrollar funciones a medida una y otra vez»', r: 'Aplicaciones de negocio pensadas para durar: una base mantenida que evoluciona con sus procesos en lugar de acumular desarrollos.' },
      { q: '«Sus herramientas solo cubren una parte de sus necesidades»', r: 'Completamos el software que ya tiene con módulos y pasarelas a medida, sin sustituirlo.' },
      { q: '«Su historial de personalizaciones le frena ante cada migración»', r: 'Analizamos lo existente, seleccionamos lo que merece conservarse y migramos por lotes a sus futuras herramientas.' },
      { q: '«Se siente dependiente de un fabricante de software»', r: 'Arquitectura documentada, datos que siguen siendo suyos y reversibilidad prevista: usted mantiene el control.' },
    ],
  },
  kad: {
    h2: 'Encuentre sus|*archivos CAD.*',
    lead: 'Con KAD4ALL, producción, métodos, compras y calidad encuentran un plano, una pieza o un conjunto de SolidWorks desde el navegador, sin depender de la oficina técnica.',
    items: ['Búsqueda por referencia, cliente, material o dimensiones', 'Sin instalación en los puestos y sin mover ningún archivo', 'Demostración en línea, con acceso inmediato'],
    discover: 'Descubrir KAD4ALL',
    tryDemo: 'Probar la demostración',
    alt: 'Pantalla de búsqueda de KAD4ALL con miniaturas de piezas',
  },
  method: {
    label: 'Método',
    h2: 'Un caso de uso, un prototipo *y, después, producción.*',
    p: 'No partimos de una tecnología que haya que colocar. Partimos de una tarea que le hace perder tiempo y demostramos la mejora con sus propios datos antes de seguir adelante.',
    more: 'El método en detalle y las preguntas frecuentes',
  },
  testimonials: {
    label: 'Testimonios',
    h2: 'Lo que dicen *nuestros clientes.*',
    p: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis y TESA nos confían sus datos técnicos.',
    link: 'Ver las referencias.',
  },
  team: {
    alt: 'Seis miembros del equipo de Kirving en la meta del Ekiden de Grenoble 2026',
    caption: 'Ekiden de Grenoble 2026',
    label: 'Quiénes somos',
    h2: 'Un equipo en *Grenoble.*',
    lead: 'Llevamos quince años trabajando con los datos técnicos de la industria. Las personas que definen su proyecto son las mismas que lo construyen, y las mismas a las que llamará seis meses después.',
    items: [
      'Quince años en entornos industriales: PLM, listas de materiales, planos, procedimientos de calidad.',
      'Proyectos a la medida de su necesidad real, sin estructuras sobredimensionadas.',
      'Un soporte disponible antes, durante y después de cada despliegue.',
    ],
    link: 'Conocer al equipo',
  },
  news: {
    label: 'Actualidad',
    h2: 'Novedades *de Kirving.*',
    p: 'Consejos sobre PLM, novedades y vida del equipo.',
    link: 'Toda la actualidad.',
  },
};

export default d;
