import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./FeaturedCollections.module.css";

const collections = [
  {
    id: "boxes",
    category: "regalos",
    title: "Boxes sorpresa",
    description: "Listos para regalar",
    image: "/images/destacados/boxes.webp",
  },
  {
    id: "cumpleanos",
    category: "regalos",
    title: "Cumpleaños",
    description: "Detalles para celebrar",
    image: "/images/destacados/cumpleanos.webp",
  },
  {
    id: "flores",
    category: "regalos",
    title: "Flores y un detalle",
    description: "Para momentos especiales",
    image: "/images/destacados/flores.webp",
  },
];

export default function FeaturedCollections({ onExplore, onSelect }) {
  return (
    <section className="section" aria-labelledby="featured-collections-title">
      <div className="section-heading">
        <h2 id="featured-collections-title">Regalos destacados</h2>
        <button type="button" className="text-button" onClick={onExplore}>
          Ver catálogo <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.grid}>
        {collections.map((collection) => (
          <button
            type="button"
            key={collection.id}
            className={styles.card}
            onClick={() => onSelect ? onSelect(collection.category, collection.id) : onExplore()}
          >
            <span className={styles.visual}>
              <Image
                fill
                src={collection.image}
                alt=""
                sizes="(max-width: 600px) 45vw, (max-width: 1384px) 31vw, 440px"
                className={styles.image}
              />
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={21} strokeWidth={2} />
              </span>
            </span>

            <span className={styles.info}>
              <strong className={styles.title}>{collection.title}</strong>
              <span className={styles.description}>{collection.description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
