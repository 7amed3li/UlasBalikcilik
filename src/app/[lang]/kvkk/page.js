import PrivacyPage from "@/components/PrivacyPage";
import {
  PRIVACY_DESCRIPTIONS,
  PRIVACY_TITLES,
  localizedPageMetadata,
} from "@/data/pageMeta";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return localizedPageMetadata({
    slug: "kvkk",
    lang,
    titles: PRIVACY_TITLES,
    descriptions: PRIVACY_DESCRIPTIONS,
  });
}

export default async function LocalizedPrivacyPage({ params }) {
  const { lang } = await params;
  return <PrivacyPage lang={lang} />;
}
