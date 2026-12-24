// PLANTILLA: copia esta carpeta, cámbiale el nombre y sigue los pasos de LEEME.md
export default {
  slug: 'mi-catalogo', // enlace: tusitio.com/mi-catalogo (minúsculas y guiones)
  titulo: 'Mi catálogo',
  vendedora: 'Nombre',
  whatsapp: '', // 52 + 10 dígitos. Vacío: WhatsApp pide escoger el contacto
  whatsappVisible: '',
  confirma: 'Ahí te confirman existencias, pago y entrega.',
  existencias: 'Existencias sujetas a cambio.',
  buscador: 'Busca un producto',
  colores: { principal: '#f5327f', acento: '#ffd23c', oscuro: '#7a0a2a' },
  categorias: { general: 'General' },
  // [clave, nombre, precio, existencias, categoría]
  // Foto: public/catalogos/mi-catalogo/p1.jpg
  productos: [
    ['p1', 'Producto uno', 100, 5, 'general'],
    ['p2', 'Producto dos', 150, 3, 'general'],
  ],
  canales: [
    {
      id: 'tienda',
      nombre: 'Tienda',
      etiqueta: 'compra directa',
      tema: 'principal', // principal, acento u oscuro
      titulo: 'Título grande de la portada',
      texto: 'Una frase que explique qué vendes.',
      boton: 'Ver combos',
      portada: ['p1', 'p2'], // hasta 9 claves
      tituloPaquetes: 'Combos',
      textoPaquetes: 'Productos que van bien juntos.',
      tipoPaquete: 'combo',
      calculadora: false,
      tituloProductos: 'Todos los productos',
      categorias: ['general'],
      paquetes: [{ nombre: 'Combo uno', piezas: { p1: 1, p2: 1 } }],
    },
  ],
};
