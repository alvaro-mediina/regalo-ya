import { ArrowUpRight } from "lucide-react";
import CatalogIcon from "../catalog/CatalogIcon";

export default function CategoryGrid({ categories, selected, onSelect }) {
  return (
    <section className="section category-section" aria-labelledby="categories-title">
      <div className="section-heading"><h2 id="categories-title">Explorá por categoría</h2></div>
      <div className="category-grid">
        {categories.map((category) => (
          <button className={`category-card tone-${category.color} ${selected === category.id ? "category-active" : ""}`} key={category.id} onClick={() => onSelect(category.id)} aria-pressed={selected === category.id}>
            <CatalogIcon name={category.icon} size={31} strokeWidth={1.8}/>
            <div><span>{category.name}</span><ArrowUpRight size={19}/></div>
          </button>
        ))}
      </div>
    </section>
  );
}
