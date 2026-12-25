import { Heart, Plus } from "lucide-react";
import { formatPrice } from "../../data/catalog";
import CatalogIcon from "./CatalogIcon";

export default function ProductCard({ product, category, favorite, onFavorite, onAdd }) {
  return (
    <article className="product-card">
      <div className={`product-visual tone-${product.tone}`}>
        {product.image ? (
          // Local image path from public/images, when real catalog photos are available.
          <img src={product.image} alt={product.name} loading="lazy"/>
        ) : (
          <div className="product-placeholder" aria-label="Imagen de producto pendiente"><CatalogIcon name={product.icon} size={65} strokeWidth={1.3}/></div>
        )}
        <button className={`heart-button ${favorite ? "is-favorite" : ""}`} aria-pressed={favorite} aria-label={favorite ? `Quitar ${product.name} de favoritos` : `Añadir ${product.name} a favoritos`} onClick={onFavorite}><Heart size={19} fill={favorite ? "currentColor" : "none"}/></button>
      </div>
      <div className="product-info">
        <div className="product-copy"><p className="product-category">{category}</p><h3>{product.name}</h3><p className="product-price">{formatPrice(product.price)}</p></div>
        <button className="add-button" aria-label={`Agregar ${product.name} a la bolsa`} onClick={onAdd}><Plus size={21}/></button>
      </div>
    </article>
  );
}
