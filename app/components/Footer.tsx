"use client";

export default function Footer() {
  return (
    <footer className="relative py-16 border-t" style={{ borderColor: "rgba(201,169,110,0.1)" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <p
              className="text-2xl font-bold tracking-wider mb-1"
              style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
            >
              かもん亭
            </p>
            <p
              className="text-xs tracking-[0.4em] opacity-30"
              style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
            >
              KAMON-TEI
            </p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-sm opacity-50" style={{ fontFamily: "var(--font-gothic)" }}>
              高知県高知市はりまや町2-3-13
            </p>
            <p className="text-sm opacity-50" style={{ fontFamily: "var(--font-gothic)" }}>
              TEL{" "}
              <a href="tel:0888850855" className="hover:opacity-80 transition-opacity">
                088-885-0855
              </a>
            </p>
            <p className="text-sm opacity-50" style={{ fontFamily: "var(--font-gothic)" }}>
              月・水〜日 18:30〜01:00 ／ 火曜定休
            </p>
          </div>

          <div className="w-12 h-px bg-kin opacity-15" />

          <p className="text-xs opacity-30" style={{ fontFamily: "var(--font-gothic)" }}>
            本サイトは
            <a
              href="https://ezoai.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80 transition-opacity"
            >
              EZOAI
            </a>
            によるデモ制作です
          </p>

          <p className="text-[10px] opacity-20" style={{ fontFamily: "var(--font-gothic)" }}>
            ※掲載写真はイメージです。実際の料理・店内とは異なります。
          </p>

          <p className="text-[10px] opacity-20" style={{ fontFamily: "var(--font-gothic)" }}>
            &copy; かもん亭
          </p>
        </div>
      </div>
    </footer>
  );
}
