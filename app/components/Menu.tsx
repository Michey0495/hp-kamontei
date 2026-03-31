"use client";

import Image from "next/image";

const MENU_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
  {
    src: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
  {
    src: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=640&h=640&fit=crop&q=80",
    alt: "イメージ写真",
  },
];

interface MenuItem {
  name: string;
  price: string;
}

interface MenuCategory {
  title: string;
  titleEn: string;
  items: MenuItem[];
}

const MENU_DATA: MenuCategory[] = [
  {
    title: "名物",
    titleEn: "SIGNATURE",
    items: [
      { name: "塩タタキ", price: "1,500" },
      { name: "土佐黒牛藁焼き", price: "1,800" },
      { name: "ウツボの唐揚げ", price: "950" },
      { name: "フルーツトマト白和え", price: "750" },
    ],
  },
  {
    title: "一品料理",
    titleEn: "A LA CARTE",
    items: [
      { name: "本日のお造り", price: "時価" },
      { name: "地魚の煮付け", price: "時価" },
      { name: "季節の天ぷら", price: "時価" },
      { name: "土佐の珍味盛り合わせ", price: "時価" },
    ],
  },
  {
    title: "お酒",
    titleEn: "DRINK",
    items: [
      { name: "生ビール", price: "600" },
      { name: "土佐の地酒（各種）", price: "700〜" },
      { name: "焼酎", price: "600〜" },
      { name: "ハイボール", price: "550" },
      { name: "ソフトドリンク", price: "400〜" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="relative py-32 md:py-40">
      <div
        className="relative"
        style={{ backgroundColor: "#0f0e0b" }}
      >
        <div
          className="absolute -top-24 left-0 right-0 h-24"
          style={{
            background: "linear-gradient(to bottom, #0a0a0a, #0f0e0b)",
          }}
        />

        <div className="max-w-3xl mx-auto px-6 py-20 md:py-28">
          <div className="reveal text-center mb-20">
            <p
              className="text-xs tracking-[0.5em] mb-3 opacity-40"
              style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
            >
              お品書き
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{
                fontFamily: "var(--font-mincho)",
                color: "#F0E6D3",
                letterSpacing: "0.1em",
              }}
            >
              品書
            </h2>
            <div className="gold-line" />
          </div>

          <div className="grid grid-cols-3 gap-3 mb-16">
            {MENU_PHOTOS.map((photo) => (
              <div key={photo.src} className="reveal relative aspect-square rounded overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 33vw, 200px"
                />
                <div className="absolute inset-0 border border-kin/10 rounded" />
              </div>
            ))}
          </div>

          <div className="space-y-16">
            {MENU_DATA.map((category, catIdx) => (
              <div key={category.title} className="reveal" style={{ transitionDelay: `${catIdx * 0.15}s` }}>
                <div className="flex items-end gap-4 mb-6">
                  <h3
                    className="text-2xl md:text-3xl font-semibold"
                    style={{
                      fontFamily: "var(--font-mincho)",
                      color: "#F0E6D3",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {category.title}
                  </h3>
                  <span
                    className="text-[10px] tracking-[0.3em] pb-1 opacity-20"
                    style={{ fontFamily: "var(--font-gothic)", color: "#C9A96E" }}
                  >
                    {category.titleEn}
                  </span>
                </div>

                <div
                  className="w-full h-px mb-6"
                  style={{
                    background: "linear-gradient(90deg, #C9A96E, transparent)",
                    opacity: 0.2,
                  }}
                />

                <ul className="space-y-0">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="menu-row flex items-center justify-between py-3 px-3 rounded"
                    >
                      <span
                        className="text-base md:text-lg tracking-wider"
                        style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="text-sm tracking-wider opacity-60 whitespace-nowrap ml-4"
                        style={{ fontFamily: "var(--font-gothic)", color: "#C9A96E" }}
                      >
                        {item.price === "時価" ? item.price : `¥${item.price}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="reveal mt-16 text-center space-y-2">
            <p
              className="text-sm opacity-40"
              style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
            >
              ※ 仕入れ状況により内容が変わる場合がございます
            </p>
            <p
              className="text-sm opacity-40"
              style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
            >
              ※ 表示価格は税込です
            </p>
          </div>
        </div>

        <div
          className="absolute -bottom-24 left-0 right-0 h-24"
          style={{
            background: "linear-gradient(to top, #0a0a0a, #0f0e0b)",
          }}
        />
      </div>
    </section>
  );
}
