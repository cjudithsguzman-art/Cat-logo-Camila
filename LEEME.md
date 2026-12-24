# Catálogo web (React + Vite)

## 1. Probarlo en tu computadora

1. Instala Node.js versión 22 o más nueva (la opción "LTS") desde https://nodejs.org
2. Descomprime el ZIP y abre la terminal dentro de la carpeta `catalogo-web`.
3. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

4. Ábrelo:

   ```bash
   npm run dev
   ```

   Entra a la dirección que aparece, normalmente http://localhost:5173

5. Antes de publicar, revisa que se construya sin errores:

   ```bash
   npm run build
   ```

## 2. Publicarlo en Vercel

**Opción A: con la terminal**

```bash
npx vercel --prod
```

Inicia sesión cuando lo pida y acepta las opciones sugeridas. Al final te da el enlace público.

**Opción B: con GitHub**

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta, sin `node_modules` ni `dist`.
   GitHub acepta 100 archivos por subida: usa las 4 partes de `para-github.zip`, una por una.
2. En Vercel elige "Add New > Project" e importa el repositorio.
3. Vercel detecta Vite. No cambies nada y presiona "Deploy".

Revisa las condiciones del plan gratis de Vercel (Hobby): está pensado para uso personal, no comercial.

## 3. Enlaces

| Enlace | Qué abre |
|---|---|
| `tusitio.com` | El catálogo principal |
| `tusitio.com/camila` | El catálogo de Camila |
| `tusitio.com/camila#revendedoras` | Canal revendedoras |
| `tusitio.com/camila#negocios` | Canal negocios |
| `tusitio.com/camila#para-ti` | Venta directa |

## 4. Crear otro catálogo sin programar desde cero

1. Copia la carpeta `src/catalogos/_plantilla` y nómbrala, por ejemplo, `src/catalogos/laura`.
2. En su `index.js` cambia `slug: 'laura'`, los textos, colores, WhatsApp, productos y paquetes.
3. Pon las fotos en `public/catalogos/laura/`. Cada foto se llama como la clave del producto: `p1.jpg`, `p2.jpg`.
4. Regístralo en `src/catalogos/index.js`:

   ```js
   import camila from './camila/index.js';
   import laura from './laura/index.js';

   export const catalogos = [camila, laura];
   ```

5. Publica de nuevo. Queda en `tusitio.com/laura`.

No uses como slug `assets`, `catalogos` ni `fuentes`.

## 5. Cambios comunes en el catálogo de Camila

- Precios, nombres y existencias: `src/catalogos/camila/productos.js`
- WhatsApp, textos, colores y paquetes: `src/catalogos/camila/index.js`
- Fotos: `public/catalogos/camila/`, repartidas de 100 en 100 en `fotos-1` a `fotos-4`. Para cambiar una foto, reemplázala en su carpeta con el mismo nombre

Cada paquete usa claves que deben existir en `productos.js`, con cantidades que no pasen de las existencias.

## 6. Estructura

```
catalogo-web/
  index.html            título, descripción e icono
  package.json          dependencias y comandos
  vite.config.js
  vercel.json           rutas para Vercel
  public/
    icono.svg
    fuentes/            tipografías incluidas en el proyecto
    catalogos/camila/   301 fotos en carpetas de 100
  src/
    main.jsx  App.jsx  estilos.css
    catalogos/          un catálogo por carpeta, más la plantilla
    componentes/        portada, paquetes, productos, pedido, detalle
    lib/                pedido, canal activo y utilidades
```
