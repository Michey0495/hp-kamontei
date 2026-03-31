import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "かもん亭 | 高知はりまや町の地産地消居酒屋",
  description:
    "高知市はりまや町の居酒屋かもん亭。塩タタキ、土佐黒牛藁焼き、ウツボの唐揚げなど土佐の恵みを堪能。食べログ居酒屋WEST百名店選出。蓮池町通駅すぐ。",
  keywords: ["かもん亭", "高知", "居酒屋", "土佐料理", "塩タタキ", "はりまや町", "地産地消"],
  openGraph: {
    title: "かもん亭 | 高知はりまや町の地産地消居酒屋",
    description:
      "土佐の食材にこだわる高知の名店。塩タタキ、土佐黒牛藁焼き、ウツボの唐揚げなど。食べログ居酒屋WEST百名店選出。",
    type: "website",
    locale: "ja_JP",
    url: "https://hp-kamontei.vercel.app",
    images: [
      {
        url: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "かもん亭 - 高知はりまや町の地産地消居酒屋",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "かもん亭 | 高知はりまや町の地産地消居酒屋",
    description:
      "土佐の食材にこだわる高知の名店。塩タタキ、土佐黒牛藁焼き、ウツボの唐揚げなど。食べログ居酒屋WEST百名店選出。",
    images: ["https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1200&h=630&fit=crop&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@400;500;600;700&family=Zen+Maru+Gothic:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "かもん亭",
              image:
                "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1200&h=630&fit=crop&q=80",
              url: "https://hp-kamontei.vercel.app",
              telephone: "088-885-0855",
              address: {
                "@type": "PostalAddress",
                streetAddress: "はりまや町2-3-13",
                addressLocality: "高知市",
                addressRegion: "高知県",
                addressCountry: "JP",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 33.5594,
                longitude: 133.5437,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  opens: "18:30",
                  closes: "01:00",
                },
              ],
              priceRange: "¥5,000〜¥6,000",
              servesCuisine: ["日本料理", "居酒屋", "海鮮"],
              menu: "https://hp-kamontei.vercel.app/#menu",
              acceptsReservations: "True",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
