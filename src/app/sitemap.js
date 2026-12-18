import { menuData } from "@/data/menuData";
import { GUIDE_SLUGS } from "@/data/guideLinks";

export default async function sitemap() {
  const baseUrl = "https://www.ulasbalikcilik.com";
  const currentDate = new Date();
  const locales = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh"];

  const pages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/menu`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/siparis`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/branches`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  locales
    .filter((loc) => loc !== "tr")
    .forEach((loc) => {
      pages.push(
        {
          url: `${baseUrl}/${loc}`,
          lastModified: currentDate,
          changeFrequency: "daily",
          priority: 0.9,
        },
        {
          url: `${baseUrl}/${loc}/menu`,
          lastModified: currentDate,
          changeFrequency: "daily",
          priority: 0.9,
        },
        {
          url: `${baseUrl}/${loc}/siparis`,
          lastModified: currentDate,
          changeFrequency: "daily",
          priority: 0.9,
        },
        {
          url: `${baseUrl}/${loc}/about`,
          lastModified: currentDate,
          changeFrequency: "monthly",
          priority: 0.75,
        },
        {
          url: `${baseUrl}/${loc}/contact`,
          lastModified: currentDate,
          changeFrequency: "monthly",
          priority: 0.8,
        },
        {
          url: `${baseUrl}/${loc}/branches`,
          lastModified: currentDate,
          changeFrequency: "monthly",
          priority: 0.8,
        }
      );
    });

  locales.forEach((loc) => {
    GUIDE_SLUGS.forEach((slug) => {
      pages.push({
        url: `${baseUrl}/${loc}/guide/${slug}`,
        lastModified: currentDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  menuData.forEach((cat) => {
    (cat.items || []).forEach((item) => {
      if (item?.id) {
        pages.push({
          url: `${baseUrl}/dish/${item.id}`,
          lastModified: currentDate,
          changeFrequency: "weekly",
          priority: 0.75,
        });
        locales
          .filter((loc) => loc !== "tr")
          .forEach((loc) => {
            pages.push({
              url: `${baseUrl}/${loc}/dish/${item.id}`,
              lastModified: currentDate,
              changeFrequency: "weekly",
              priority: 0.7,
            });
          });
      }
    });
  });

  return pages;
}
