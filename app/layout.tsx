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
      <body className="antialiased">{children}</body>
    </html>
  );
}
