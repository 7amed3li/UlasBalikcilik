import {
  RESERVATION_DESCRIPTIONS,
  RESERVATION_TITLES,
  localizedPageMetadata,
} from "@/data/pageMeta";

export const metadata = localizedPageMetadata({
  slug: "reservation",
  lang: "tr",
  titles: RESERVATION_TITLES,
  descriptions: RESERVATION_DESCRIPTIONS,
});

export default function SegmentLayout({ children }) {
  return children;
}
