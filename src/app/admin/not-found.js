import NotFoundContent from "@/components/NotFoundContent";
import { notFoundMetadata } from "@/lib/notFoundMeta";

export function generateMetadata() {
  return notFoundMetadata("tr");
}

export default function NotFound() {
  return <NotFoundContent initialLang="tr" />;
}
