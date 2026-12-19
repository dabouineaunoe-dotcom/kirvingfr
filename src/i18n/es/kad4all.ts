// Página KAD4ALL (español)
import type fr from '../fr/kad4all';

const d: typeof fr = {
  crumb: 'KAD4ALL',
  metaTitle: 'KAD4ALL: explorador de archivos CAD de SolidWorks | Kirving',
  metaDescription: 'KAD4ALL es un portal web para encontrar un plano, una pieza o un conjunto de SolidWorks sin depender de la oficina técnica. Sin instalación, con demo en línea.',
  schemaDescription: 'Portal web de búsqueda y consulta de archivos CAD de SolidWorks para todos los equipos técnicos.',
  h1: 'KAD4ALL: sus archivos CAD al alcance de *toda la empresa*',
  lead: 'KAD4ALL es un portal web pensado para una necesidad concreta de las pymes industriales: encontrar rápidamente un plano, una pieza o un conjunto sin depender continuamente de la oficina técnica.',
  facts: [
    { k: 'Para quién', v: 'Producción, métodos, compras, calidad' },
    { k: 'Entorno', v: 'Complemento de SolidWorks' },
    { k: 'Puesta en marcha', v: 'Sin instalación en los puestos' },
  ],
  tryDemo: 'Probar la demostración',
  flyer: 'Descargar el folleto (PDF)',
  search: {
    alt: 'Pantalla de búsqueda de KAD4ALL: cuadrícula de miniaturas de piezas de SolidWorks con filtros',
    h2: 'Un buscador para su base *de archivos*',
    p: 'Concebido como complemento de su entorno SolidWorks, KAD4ALL aprovecha al máximo las propiedades de SolidWorks propias de su organización y respeta sus hábitos de trabajo.',
    items: ['Búsqueda por referencia, nombre o tipo de archivo', 'Filtrado por cliente, proyecto o pedido', 'Búsqueda por material, dimensiones o características técnicas', 'Ordenación y combinación de criterios de negocio'],
  },
  results: {
    alt: 'Ficha de una pieza en KAD4ALL: vista previa 3D, propiedades de SolidWorks y botón de descarga',
    h2: 'Toda la información útil, directamente en *los resultados*',
    items: ['Exploración visual mediante cuadrícula de miniaturas', 'Propiedades de SolidWorks detalladas', 'Descarga con un clic, en PDF para los planos'],
  },
  light: {
    h2: 'Para las empresas que no quieren un *proyecto pesado*',
    p: 'KAD4ALL se instala rápidamente en su entorno actual. Lo desarrolla un equipo ágil, en contacto directo con el uso real.',
    blocs: [
      { t: 'Una integración sencilla, sin complicaciones', items: ['Sin instalación en los puestos de los usuarios', 'Sin mover ningún archivo', 'Sin modificar su infraestructura', 'Acceso seguro desde un navegador o un smartphone'] },
      { t: 'Una solución centrada en el uso', items: ['Plazo de puesta en marcha muy corto', 'Uso inmediato, sin formación', 'Mantenimiento garantizado', 'Coste controlado'] },
      { t: 'Configurable y evolutiva', items: ['Mejora continua del rendimiento', 'Optimización de la ergonomía', 'Incorporación rápida de nuevas funciones', 'Atención a las necesidades específicas de los clientes'] },
    ],
  },
  next: {
    h2: 'Próximas *novedades*',
    items: ['Visor 3D integrado', 'Cesta y descargas múltiples', 'Juego de planos en PDF'],
  },
  free: {
    h2: 'Pruébelo *gratis*',
    p: 'Descubra la solución con acceso inmediato a nuestro entorno de demostración.',
    open: 'Abrir la demostración',
    ask: 'Hacer una pregunta',
  },
  // Enlace a un artículo, publicado solo en francés
  announce: { t: 'El anuncio del lanzamiento', d: 'KAD4ALL está disponible desde abril de 2026: las funciones en detalle.' },
};

export default d;
