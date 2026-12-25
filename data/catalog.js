export const categories = [
  { id: "regalos", name: "Regalos", icon: "gift", color: "cobalt" },
  { id: "accesorios", name: "Accesorios", icon: "watch", color: "ice" },
  { id: "papeleria", name: "Papelería", icon: "notebook", color: "mint" },
  { id: "hogar", name: "Hogar", icon: "home", color: "green" },
];

export const products = [
  { id: 1, name: "Box sorpresa", category: "regalos", price: 15900, icon: "gift", tone: "cobalt", featured: true, image: null },
  { id: 2, name: "Taza Esencial", category: "hogar", price: 8900, icon: "coffee", tone: "ice", featured: true, image: null },
  { id: 3, name: "Cuaderno de ideas", category: "papeleria", price: 7500, icon: "notebook", tone: "mint", featured: true, image: null },
  { id: 4, name: "Bolso Everyday", category: "accesorios", price: 18900, icon: "bag", tone: "green", featured: true, image: null },
  { id: 5, name: "Set de regalo", category: "regalos", price: 24500, icon: "gift", tone: "mint", image: null },
  { id: 6, name: "Botella térmica", category: "hogar", price: 12900, icon: "bottle", tone: "green", image: null },
  { id: 7, name: "Agenda semanal", category: "papeleria", price: 9900, icon: "notebook", tone: "ice", image: null },
  { id: 8, name: "Llavero personalizado", category: "accesorios", price: 4500, icon: "key", tone: "cobalt", image: null },
];

export const formatPrice = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
