"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1920&h=1080&fit=crop&q=80"
          alt="イメージ写真"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center 70%, rgba(201,169,110,0.08) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        <div style={{ animation: "hero-fade-in 1.2s ease-out 0.3s both" }}>
          <p
            className="text-sm md:text-base tracking-[0.5em] mb-8 opacity-50"
            style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
          >
            高知 はりまや町
          </p>
          <h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-mincho)",
              color: "#F0E6D3",
              letterSpacing: "0.15em",
            }}
          >
            かもん亭
          </h1>
          <p
            className="text-xs md:text-sm tracking-[0.6em] opacity-30"
            style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
          >
            KAMON-TEI
          </p>
        </div>

        <div
          className="mt-6 mx-auto"
          style={{
            animation: "hero-line-grow 0.8s ease-out 1s both",
            width: "60px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
          }}
        />

        <div style={{ animation: "hero-fade-in 1.2s ease-out 1.2s both" }}>
          <p
            className="mt-10 text-lg md:text-xl tracking-[0.15em] leading-relaxed opacity-70"
            style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
          >
            土佐の恵み、一皿に。
          </p>
        </div>

        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30"
          style={{ animation: "float-up 1s ease-out 2s both" }}
        >
          <span
            className="text-[10px] tracking-[0.4em]"
            style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
          >
            SCROLL
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-kin to-transparent" />
        </div>
      </div>
    </section>
  );
}
