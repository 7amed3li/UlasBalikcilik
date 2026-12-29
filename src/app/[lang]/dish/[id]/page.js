import DishPage, { generateMetadata as baseMetadata } from "@/app/(tr)/dish/[id]/page";
import { menuData } from "@/data/menuData";

export { baseMetadata as generateMetadata };

// Unknown dish slugs are a real 404 in every locale.
export const dynamicParams = false;

export async function generateStaticParams() {
  const langs = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];
  const params = [];
  for (const lang of langs) {
    for (const category of menuData) {
      for (const item of category.items) {
        if (item.id) params.push({ lang, id: item.id });
      }
    }
  }
  return params;
}

export default async function LocalizedDishPage(props) {
  return <DishPage {...props} />;
}
