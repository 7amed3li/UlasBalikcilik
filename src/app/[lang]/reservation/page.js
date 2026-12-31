import ReservationPage from "@/components/ReservationPage";
import {
  RESERVATION_DESCRIPTIONS,
  RESERVATION_TITLES,
  localizedPageMetadata,
} from "@/data/pageMeta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return localizedPageMetadata({
    slug: "reservation",
    lang,
    titles: RESERVATION_TITLES,
    descriptions: RESERVATION_DESCRIPTIONS,
  });
}

export default async function LocalizedReservationPage({ params }) {
  const { lang } = await params;
  return <ReservationPage lang={lang} />;
}
