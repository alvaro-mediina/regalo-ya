# 🎁 RegaloYa — Base Next.js

Una base visual y funcional de catálogo en español, con identidad Cobalto Luminoso.

## Integración en tu proyecto existente

1. Hacé una copia de seguridad de los archivos existentes.
2. Copiá el contenido de estas carpetas en la raíz de tu proyecto Next.js (si usás `src/app`, copiá `app`, `components` y `data` dentro de `src/`; `public/` queda en la raíz).
3. Si ya personalizaste el layout o globals.css, integrá los cambios en lugar de reemplazarlos sin revisar.
4. Instalá el único paquete adicional:
   
   ```bash
   npm install lucide-react
   # o pnpm add lucide-react
   ```

5. Iniciá el proyecto con `npm run dev` o `pnpm dev`.

La base usa **JavaScript/JSX**, App Router y CSS propio, sin TypeScript ni dependencia de Tailwind. Si tu proyecto ya tiene Tailwind, conservá su importación en globals.css.

## Estructura

- `app/`: layout, página y variables de diseño.
- `components/layout/`: encabezado, navegación y pie.
- `components/home/`: banner y categorías.
- `components/catalog/`: productos, iconos y bolsa.
- `data/catalog.js`: categorías, catálogo de demostración y formato de precios.
- `public/images/`: destino para fotografías reales.

## Qué funciona

- Navegación por categorías, buscador por nombre/categoría y catálogo completo.
- Favoritos, bolsa, cantidades, subtotal y persistencia local.
- Diseño responsive, transiciones CSS y movimiento reducido.
- Tipografías Outfit y Plus Jakarta Sans mediante next/font/google.

## Qué personalizar

Los productos, precios y categorías son ejemplos ficticios. El banner es una ilustración CSS provisional y las tarjetas usan iconos hasta que incorpores fotografías.

Colocá las fotografías en `public/images/`, y modificá la propiedad `image` en `data/catalog.js` (por ejemplo: `image: "/images/taza.jpg"`). Los elementos sin imagen seguirán usando el icono provisional.

No incluye pagos, stock, cuentas, backend ni checkout. Los datos y la bolsa están en el navegador. Para pagos y pedidos reales, se necesita una integración y validación en servidor.

## Diseño

Cobalto #2354FF · azul vivo #1269EC · hielo #E0E9FF · superficie #F4F7FF · texto #10234B · blanco #FFFFFF.

Modificá estos valores en `:root` dentro de `app/globals.css`.

## Actualización: Cobalto + verde menta

- Solo se cargan Outfit y Plus Jakarta Sans.
- Paleta secundaria: verde #23786D, menta #E3F4F0 y acento luminoso #79E1BC.
- Persistencia con `useSyncExternalStore` en `lib/store.js`; conserva la clave anterior de localStorage.
- Transiciones de categorías y productos sin bloqueo por animation-fill-mode, apertura y cierre del diálogo, menor movimiento y bloqueo del scroll del fondo.
- Copiá también `lib/` a tu proyecto (o a `src/lib/` con estructura src).
