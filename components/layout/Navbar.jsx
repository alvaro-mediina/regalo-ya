import { Search, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { scrollBehavior } from "../../lib/motion";

export default function Navbar({
  categories,
  category,
  setCategory,
  query,
  setQuery,
  count,
  favoritesOnly,
  toggleFavorites,
  openCart,
  browse,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  function selectCategory(id) {
    setCategory(id);
    setMenuOpen(false);
    browse();
  }

  return (
    <header className="site-header">
      <div className="container header-main">
        <button
          className="icon-button mobile-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <button
          className="wordmark"
          onClick={() => {
            setCategory("all");
            setQuery("");
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
          }}
          aria-label="RegaloYa, inicio"
        >
          <div className="wordmark">
            <Image
              src="/images/pp.png"
              alt="RegaloYa"
              width={65}
              height={65}
              priority
              className="brand-logo"
            />
            <span>
              Regalo<span className="brand-blue">Ya!</span>
            </span>
          </div>
        </button>
        <form
          className="search-bar"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            browse();
          }}
        >
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="¿Qué estás buscando?"
            aria-label="Buscar regalos"
          />
          {query && (
            <button
              type="button"
              className="clear-search"
              aria-label="Limpiar búsqueda"
              onClick={() => setQuery("")}
            >
              <X size={17} />
            </button>
          )}
        </form>
        <div className="header-actions">
          <button
            className={`icon-button favorite-nav ${favoritesOnly ? "selected" : ""}`}
            onClick={() => {
              toggleFavorites();
              browse();
            }}
            aria-pressed={favoritesOnly}
            aria-label="Ver favoritos"
          >
            <Heart size={22} fill={favoritesOnly ? "currentColor" : "none"} />
          </button>
          <button
            className="cart-button"
            aria-label={`Abrir bolsa, ${count} productos`}
            onClick={openCart}
          >
            <ShoppingBag size={21} />
            <span className="cart-label">Mi bolsa</span>
            <span className="cart-count">{count}</span>
          </button>
        </div>
      </div>
      <div className={`nav-wrap ${menuOpen ? "nav-open" : ""}`}>
        <nav className="container navigation" aria-label="Categorías">
          <button
            className={category === "all" ? "active" : ""}
            onClick={() => selectCategory("all")}
          >
            Explorar
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => selectCategory(c.id)}
              className={category === c.id ? "active" : ""}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
