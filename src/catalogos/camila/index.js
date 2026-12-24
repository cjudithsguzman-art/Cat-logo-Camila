import productos from './productos.js';

const COSMETICOS = ['rostro', 'ojos', 'labios', 'piel', 'unas', 'cabello', 'accesorios'];
const NOVEDADES = ['mochilas', 'bolsas', 'lapiceras', 'monederos', 'escolar', 'termos', 'fiesta', 'juguetes', 'celular', 'moda', 'hogar'];

// Orden de las claves: c (cosméticos), n (novedades), b (bolsas) y luego por número
const lugar = (id) => 'cnb'.indexOf(id[0]) * 1000 + parseInt(id.slice(1), 10) * 2 + (id.endsWith('b') ? 1 : 0);

export default {
  slug: 'camila', // enlace: tusitio.com/camila
  titulo: 'Catálogo de Camila',
  vendedora: 'Camila',
  whatsapp: '524431063356', // 52 + 10 dígitos, sin espacios
  whatsappVisible: '443 106 3356',
  confirma: 'Ella te confirma existencias, tonos, pago y entrega.',
  existencias: 'Existencias de diciembre de 2026, sujetas a cambio.',
  buscador: 'Busca: labial, Labubu, termo…',
  colores: { principal: '#f5327f', acento: '#ffd23c', oscuro: '#7a0a2a' },
  categorias: {
    rostro: 'Rostro', ojos: 'Ojos y cejas', labios: 'Labios', piel: 'Piel y cuidado', unas: 'Uñas', cabello: 'Cabello', accesorios: 'Brochas y accesorios',
    mochilas: 'Mochilas y loncheras', bolsas: 'Bolsas y maletas', lapiceras: 'Lapiceras', monederos: 'Monederos', escolar: 'Papelería', termos: 'Termos y vasos',
    fiesta: 'Fiesta', juguetes: 'Juguetes y peluches', moda: 'Moda y calzado', hogar: 'Hogar', celular: 'Celular',
  },
  productos,
  // Fotos de 100 en 100: fotos-1, fotos-2, fotos-3 y fotos-4.
  // Aquí va la primera clave de fotos-2, fotos-3 y fotos-4
  carpeta: (id) => `fotos-${1 + ['c52b', 'n47b', 'b40a'].filter((corte) => lugar(id) >= lugar(corte)).length}`,
  // Cada canal es una pestaña con enlace propio: /camila#revendedoras
  canales: [
    {
      id: 'revendedoras',
      nombre: 'Revendedoras',
      etiqueta: 'revendedora', // así aparece en el mensaje de WhatsApp
      tema: 'principal', // principal, acento u oscuro
      titulo: 'Maquillaje para vender entre tus conocidas',
      texto: 'Paquetes ya armados para ofrecer por WhatsApp, Facebook o en persona. Escoge uno, calcula tu ganancia y haz tu pedido.',
      boton: 'Ver paquetes',
      portada: ['c17a', 'c25b', 'c18a', 'c9b', 'c26a', 'c21a', 'c23b', 'c18b', 'c20b'],
      tituloPaquetes: 'Paquetes de maquillaje',
      textoPaquetes: 'Cada paquete trae varias piezas de lo mismo para que surtas a más de una clienta.',
      tipoPaquete: 'paquete',
      calculadora: true, // muestra la barra de ganancia
      tituloProductos: 'Arma tu propio surtido',
      categorias: COSMETICOS,
      paquetes: [
        { nombre: 'Para empezar', piezas: { c6b: 3, c21b: 3, c27a: 6, c9b: 3, c13b: 3 } },
        { nombre: 'Puro labio', piezas: { c26a: 6, c25b: 4, c23a: 4, c23b: 3, c27b: 4 } },
        { nombre: 'Mirada completa', piezas: { c9a: 4, c10a: 4, c12b: 4, c14a: 3, c16a: 3, c58a: 4 } },
        { nombre: 'Rostro parejo', piezas: { c3b: 4, c4b: 4, c7a: 5, c20a: 4, c20b: 4 } },
        { nombre: 'Piel limpia', piezas: { c30a: 4, c31a: 3, c29b: 3, c32a: 5, c30b: 2 } },
        { nombre: 'Surtido grande', piezas: { c2a: 5, c6a: 8, c9a: 6, c26a: 12, c25b: 8, c20b: 6, c4b: 6, c14b: 6 } },
      ],
    },
    {
      id: 'negocios',
      nombre: 'Negocios',
      etiqueta: 'negocio',
      tema: 'acento',
      titulo: 'Surte tu negocio con bolsas, mochilas y novedades',
      texto: 'Lotes para boutiques, tiendas de regalos, papelerías y comerciantes. Pide el lote completo o escoge modelo por modelo.',
      boton: 'Ver lotes',
      portada: ['b9b', 'b6a', 'b14a', 'b22a', 'b4a', 'b39b', 'b27a', 'n49b', 'b10a'],
      tituloPaquetes: 'Lotes para tu mostrador',
      textoPaquetes: 'Armados por tipo de negocio, con piezas que hay en existencia.',
      tipoPaquete: 'lote',
      tituloProductos: 'Escoge por pieza',
      categorias: NOVEDADES,
      paquetes: [
        { nombre: 'Boutique', piezas: { b4a: 2, b5a: 2, b6a: 2, b27a: 2, b31a: 2, b33a: 2 } },
        { nombre: 'Mochilas de personajes', piezas: { b9a: 2, b9b: 2, b10a: 2, b20a: 2, b21b: 2, b24a: 2 } },
        { nombre: 'Papelería', piezas: { n49b: 6, b36a: 5, b28b: 2, n48a: 5, n48b: 4, n46b: 2, n49a: 5, n50a: 6 } },
        { nombre: 'Tienda de regalos', piezas: { n45b: 6, b39b: 6, b40a: 6, n46a: 3, n15b: 5, n53b: 6 } },
        { nombre: 'Maletas de viaje', piezas: { b6b: 2, b7a: 2, b7b: 2 } },
        { nombre: 'Artículos de fiesta', piezas: { n5b: 3, n7b: 5, n4a: 3, n12a: 4, n9b: 4, n11a: 3 } },
      ],
    },
    {
      id: 'para-ti',
      nombre: 'Para ti',
      etiqueta: 'compra directa',
      tema: 'oscuro',
      titulo: 'Date un gusto o llévate el regalo perfecto',
      texto: 'Maquillaje, bolsas, termos y novedades por pieza, más combos listos para estrenar.',
      boton: 'Ver combos',
      portada: ['n16b', 'c18b', 'b5a', 'n43a', 'c35b', 'b16b', 'n19a', 'c25b', 'n24b'],
      tituloPaquetes: 'Combos para estrenar',
      textoPaquetes: 'Una pieza de cada cosa, ya combinada.',
      tipoPaquete: 'combo',
      tituloProductos: 'Todo el catálogo',
      categorias: [...COSMETICOS, ...NOVEDADES],
      paquetes: [
        { nombre: 'Maquillaje de diario', piezas: { c18b: 1, c9b: 1, c25b: 1, c21b: 1 } },
        { nombre: 'Noche de cuidado', piezas: { c30a: 1, c31a: 1, c32a: 1, c30b: 1 } },
        { nombre: 'Para regalar', piezas: { n16b: 1, c35b: 1, n9b: 1 } },
        { nombre: 'Regreso a clases', piezas: { b14a: 1, n49b: 1, n46b: 1, n50a: 2 } },
        { nombre: 'Peinados de niña', piezas: { c46a: 1, c50a: 1, c52a: 1, c49b: 1 } },
        { nombre: '¿Niño o niña?', piezas: { n12a: 2, n11a: 1, n11b: 1 } },
      ],
    },
  ],
};
