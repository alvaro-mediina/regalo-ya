import { useEffect, useRef } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPrice } from "../../data/catalog";
import CatalogIcon from "./CatalogIcon";

export default function CartDrawer({ open, onClose, items, onChangeQuantity }) {
  const dialog = useRef(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  return (
    <dialog ref={dialog} className="cart-drawer" onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === dialog.current) onClose(); }} aria-labelledby="cart-title">
      <div className="cart-panel">
        <div className="cart-heading"><h2 id="cart-title">Mi bolsa</h2><button className="icon-button" onClick={onClose} aria-label="Cerrar bolsa"><X/></button></div>
        {items.length === 0 ? (
          <div className="cart-empty"><ShoppingBag size={46} strokeWidth={1.4}/><h3>Tu bolsa está vacía</h3><p>Encontrá algo especial en el catálogo.</p><button className="button button-primary" onClick={onClose}>Seguir explorando</button></div>
        ) : (
          <>
            <div className="cart-list">{items.map(item => (
              <div key={item.id} className="cart-item">
                <div className={`cart-thumb tone-${item.tone}`}>{item.image ? <img src={item.image} alt=""/> : <CatalogIcon name={item.icon} size={28}/>}</div>
                <div className="cart-info"><h3>{item.name}</h3><p>{formatPrice(item.price)}</p>
                  <div className="quantity"><button onClick={() => onChangeQuantity(item.id, -1)} aria-label={`Reducir cantidad de ${item.name}`}><Minus size={15}/></button><span>{item.quantity}</span><button onClick={() => onChangeQuantity(item.id, 1)} aria-label={`Aumentar cantidad de ${item.name}`}><Plus size={15}/></button></div>
                </div>
                <button className="icon-button" onClick={() => onChangeQuantity(item.id, -item.quantity)} aria-label={`Quitar ${item.name}`}><Trash2 size={19}/></button>
              </div>
            ))}</div>
            <div className="cart-total"><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p>Compra en línea todavía no habilitada.</p><button className="button button-primary" onClick={onClose}>Seguir explorando</button></div>
          </>
        )}
      </div>
    </dialog>
  );
}
