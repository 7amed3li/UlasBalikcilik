import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

// Admin keeps the same shell and chrome it had under the old single
// root layout. Owner/developer pages read the auth cookie, so they
// stay dynamic; only the login shell prerenders.
export default function AdminRootLayout({ children }) {
  return <RootShell locale="tr">{children}</RootShell>;
}
