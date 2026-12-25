"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, SearchX } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import CategoryGrid from "../components/home/CategoryGrid";
import ProductCard from "../components/catalog/ProductCard";
import CartDrawer from "../components/catalog/CartDrawer";
import FeaturedCollections from "../components/home/FeaturedCollections";
import { categories, products } from "../data/catalog";
import { useShopStore, updateQuantity, toggleFavorite } from "../lib/store";
import { scrollBehavior } from "../lib/motion";

export default function Home() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const { favorites, cart } = useShopStore();
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const catalog = useRef(null);

  // This effect owns only a timer; loading and saving the cart is handled by
  // the external store, without synchronous setState calls during an effect.
  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 2400);
    return () => clearTimeout(timeout);
  }, [notice]);

  function browse() {
    catalog.current?.scrollIntoView({
      behavior: scrollBehavior(),
      block: "start",
    });
  }

  function selectCategory(id) {
    setCategory(id);
    setFavoritesOnly(false);
    setShowAll(true);
  }

  function exploreAll() {
    selectCategory("all");
    setQuery("");
    browse();
  }

  function addProduct(product) {
    updateQuantity(product.id, 1);
    // A new object resets the toast timer even when adding the same item twice.
    setNotice({ message: `${product.name} se agregó a tu bolsa.` });
  }
  const normalized = query.trim().toLocaleLowerCase("es");
  const visible = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!favoritesOnly || favorites.includes(p.id)) &&
      (showAll ||
        normalized ||
        favoritesOnly ||
        category !== "all" ||
        p.featured) &&
      (!normalized ||
        `${p.name} ${categories.find((c) => c.id === p.category)?.name}`
          .toLocaleLowerCase("es")
          .includes(normalized)),
  );
  const cartItems = products
    .filter((p) => cart[p.id])
    .map((p) => ({ ...p, quantity: cart[p.id] }));
  const count = cartItems.reduce((sum, p) => sum + p.quantity, 0);
  const title = favoritesOnly
    ? "Tus favoritos"
    : normalized
      ? "Resultados de búsqueda"
      : category !== "all"
        ? categories.find((c) => c.id === category)?.name
        : showAll
          ? "Todos los productos"
          : "Nuestros destacados";

  return (
    <>
      <Navbar
        categories={categories}
        category={category}
        setCategory={selectCategory}
        query={query}
        setQuery={setQuery}
        count={count}
        favoritesOnly={favoritesOnly}
        toggleFavorites={() => {
          setFavoritesOnly((f) => !f);
          setCategory("all");
          setQuery("");
        }}
        openCart={() => setCartOpen(true)}
        browse={browse}
      />
      <main className="container main-content">
        <Hero onExplore={exploreAll} />
        <FeaturedCollections
          onExplore={exploreAll}
          onSelect={(category) => {
            selectCategory(category);
            setQuery("");
            browse();
          }}
        />
        <CategoryGrid
          categories={categories}
          selected={category}
          onSelect={(id) => {
            selectCategory(id);
            setQuery("");
            browse();
          }}
        />

        <section
          className="section catalog-section"
          ref={catalog}
          aria-labelledby="catalog-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="catalog-title">{title}</h2>
              {(showAll ||
                normalized ||
                favoritesOnly ||
                category !== "all") && (
                <p className="results-count">
                  {visible.length}{" "}
                  {visible.length === 1 ? "producto" : "productos"}
                </p>
              )}
            </div>
            <button className="text-button" onClick={exploreAll}>
              Ver todos <ArrowUpRight size={17} />
            </button>
          </div>
          {visible.length ? (
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  category={
                    categories.find((c) => c.id === product.category)?.name
                  }
                  favorite={favorites.includes(product.id)}
                  onFavorite={() => toggleFavorite(product.id)}
                  onAdd={() => addProduct(product)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <SearchX size={34} />
              <h3>No hay productos para mostrar</h3>
              <button className="button button-primary" onClick={exploreAll}>
                Ver catálogo completo
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onChangeQuantity={updateQuantity}
      />
      <div className={`toast ${notice ? "toast-visible" : ""}`} role="status">
        {notice?.message}
      </div>
    </>
  );
}
