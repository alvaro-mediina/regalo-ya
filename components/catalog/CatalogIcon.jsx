import { Gift, Watch, NotebookPen, House, Coffee, ShoppingBag, GlassWater, KeyRound } from "lucide-react";

const icons = {
  gift: Gift, watch: Watch, notebook: NotebookPen, home: House,
  coffee: Coffee, bag: ShoppingBag, bottle: GlassWater, key: KeyRound,
};

export default function CatalogIcon({ name, size = 24, ...props }) {
  const Icon = icons[name] || Gift;
  return <Icon size={size} aria-hidden="true" {...props} />;
}
