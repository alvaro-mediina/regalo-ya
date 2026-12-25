# 🎁 RegaloYa — Regalos destacados

Complemento para tu página actual de Next.js. Conserva el hero, el navbar, las fuentes y los colores de tu `globals.css`.

## 1. Copiar archivos

Copiá las carpetas `components` y `public` a la raíz de tu aplicación (o adaptalas si usás `src/`). No reemplaces tus carpetas enteras: agregá los archivos nuevos.

## 2. Integrar en app/page.js

Importá el componente junto con el resto:

```jsx
import FeaturedCollections from "../components/home/FeaturedCollections";
```

En tu página actual, inmediatamente después del hero y antes de las categorías, agregá:

```jsx
<Hero onExplore={exploreAll} />

<FeaturedCollections
  onExplore={exploreAll}
  onSelect={(category) => {
    selectCategory(category);
    setQuery("");
    browse();
  }}
/>
```

Mantené el resto de tu página como está. El ejemplo usa las funciones de tu base anterior de RegaloYa. Si cambiaste esas funciones, adaptá los callbacks a tu catálogo actual.

## 3. Fotografías y navegación

Las tres fotografías son ilustrativas y locales, en WebP. Las tarjetas por ahora abren la categoría existente `regalos`, porque el catálogo de ejemplo no tiene filtros separados para cumpleaños, flores y boxes. El segundo argumento del callback `onSelect(category, collectionId)` permite conectarlos cuando agregues esas colecciones reales.

## 4. Estilos

El CSS Module reutiliza las variables existentes de tu archivo global. No hay cambios de tipografía, paleta, ni estilos globales. El hover no desplaza el botón, solo amplía ligeramente la imagen dentro de su recorte y mueve la flecha. En móvil se muestran dos columnas; la animación respeta la preferencia de movimiento reducido.

No requiere dependencias nuevas si tu proyecto ya utiliza Next.js y lucide-react.
