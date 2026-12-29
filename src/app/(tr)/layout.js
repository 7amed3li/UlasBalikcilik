import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

// Unprefixed Turkish site. Pages prerender and revalidate weekly;
// home and menu override with a daily window, and an admin price
// edit invalidates the menu-prices tag immediately either way.
export const revalidate = 604800;

export default function TurkishRootLayout({ children }) {
  return <RootShell locale="tr">{children}</RootShell>;
}
