"use client";

import Image from "next/image";

export default function Concept() {
  return (
    <section id="concept" className="relative py-32 md:py-40 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-40"
        style={{
          background: "linear-gradient(to bottom, rgba(10,10,10,1), transparent)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.5em] mb-4 opacity-40"
            style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
          >
            こだわり
          </p>
          <div className="gold-line" />
        </div>

        <div className="space-y-24 md:space-y-32">
          <div className="reveal grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800&h=600&fit=crop&q=80"
                alt="イメージ写真"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-kin/10 rounded" />
            </div>
            <div>
              <h3
                className="text-2xl md:text-3xl font-semibold mb-6 leading-relaxed"
                style={{
                  fontFamily: "var(--font-mincho)",
                  color: "#F0E6D3",
                  letterSpacing: "0.08em",
                }}
              >
                土佐の地が育む、
                <br />
                本物の味わい。
              </h3>
              <p
                className="text-base leading-loose opacity-70"
                style={{ fontFamily: "var(--font-gothic)", color: "#F0E6D3" }}
              >
                高知の豊かな海と山から届く食材を、
                一つひとつ丁寧に仕立てる。
                カツオの塩タタキは藁で豪快に炙り、
                土佐黒牛は藁焼きで旨みを閉じ込める。
                地産地消にこだわり、
                この土地でしか味わえない一皿をお届けします。
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-1 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="md:order-2 relative aspect-[4/3] rounded overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=80"
                alt="イメージ写真"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-kin/10 rounded" />
            </div>
            <div className="md:order-1">
              <h3
                className="text-2xl md:text-3xl font-semibold mb-6 leading-relaxed"
                style={{
                  fontFamily: "var(--font-mincho)",
                  color: "#F0E6D3",
                  letterSpacing: "0.08em",
                }}
              >
                小さな空間で、
                <br />
                大きなおもてなし。
              </h3>
              <p
                className="text-base leading-loose opacity-70"
                style={{ fontFamily: "var(--font-gothic)", color: "#F0E6D3" }}
              >
                カウンター4〜6席と掘りごたつ席。
                全15席の小さな空間だからこそ、
                一組一組に心を込めた料理をお出しできる。
                食べログ居酒屋WEST百名店にも選ばれた味を、
                どうぞ間近でお楽しみください。
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-2 text-center">
            <p
              className="text-2xl md:text-3xl leading-loose tracking-wide"
              style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
            >
              <span
                style={{
                  background: "linear-gradient(transparent 60%, rgba(201,169,110,0.2) 60%)",
                }}
              >
                高知の夜は、ここから始まる。
              </span>
            </p>
          </div>
        </div>

        <div className="reveal mt-28 flex justify-center">
          <div className="flex items-center gap-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-kin opacity-20" />
            <div className="w-1.5 h-1.5 rounded-full bg-kin opacity-30" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-kin opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
