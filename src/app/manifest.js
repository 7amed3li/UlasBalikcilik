export default function manifest() {
  return {
    name: "Ulaş Balıkçılık | Cihangir & Maslak 1453",
    short_name: "Ulaş Balık",
    description: "Cihangir ve Maslak 1453 şubelerimizde günlük taze balık, ızgara, tava ve deniz mezeleri.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F9FB",
    theme_color: "#0C96DF",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
