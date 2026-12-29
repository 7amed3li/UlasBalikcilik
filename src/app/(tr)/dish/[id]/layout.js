import { notFound } from "next/navigation";
import { menuData } from "@/data/menuData";

// Validate before the page streams behind the root loading boundary,
// so an unknown dish is a real 404 instead of a soft-404 200.
export default async function DishLayout({ children, params }) {
  const { id } = await params;
  const exists = menuData.some((cat) => cat.items.some((i) => i.id === id));
  if (!exists) notFound();
  return children;
}
