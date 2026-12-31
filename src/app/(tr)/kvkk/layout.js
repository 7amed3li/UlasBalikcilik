import {
  PRIVACY_DESCRIPTIONS,
  PRIVACY_TITLES,
  localizedPageMetadata,
} from "@/data/pageMeta";

export const metadata = localizedPageMetadata({
  slug: "kvkk",
  lang: "tr",
  titles: PRIVACY_TITLES,
  descriptions: PRIVACY_DESCRIPTIONS,
});

export default function SegmentLayout({ children }) {
  return children;
}
