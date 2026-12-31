import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

// Admin is authenticated and configuration-dependent. Never prerender
// it, so a build without Supabase env vars cannot fail on this route.
export const dynamic = "force-dynamic";

// Admin keeps the same shell and chrome it had under the old single
// root layout. Owner/developer pages read the auth cookie, so they
// stay dynamic; only the login shell prerenders.
export default function AdminRootLayout({ children }) {
  return <RootShell locale="tr" isAdmin>{children}</RootShell>;
}
