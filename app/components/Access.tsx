"use client";

export default function Access() {
  return (
    <section id="access" className="relative py-32 md:py-40 mt-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.5em] mb-4 opacity-40"
            style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
          >
            店舗情報
          </p>
          <div className="gold-line" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          <div className="reveal space-y-10">
            <div>
              <h3
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{
                  fontFamily: "var(--font-mincho)",
                  color: "#F0E6D3",
                  letterSpacing: "0.1em",
                }}
              >
                かもん亭
              </h3>
              <p
                className="text-xs tracking-[0.4em] opacity-30"
                style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
              >
                KAMON-TEI
              </p>
            </div>

            <div className="space-y-6">
              <InfoItem label="所在地" value="高知県高知市はりまや町2-3-13" />
              <InfoItem label="電話" value="088-885-0855" isPhone />
              <InfoItem label="営業時間" value="月・水〜日 18:30〜01:00" />
              <InfoItem label="定休日" value="火曜日（月1回不定休あり）" />
              <InfoItem label="席数" value="15席（カウンター・掘りごたつ）" />
              <InfoItem label="最寄駅" value="蓮池町通駅 徒歩約1分" />
              <InfoItem label="予算目安" value="¥5,000〜¥6,000" />
            </div>

            <a
              href="tel:0888850855"
              className="reveal reveal-delay-2 inline-flex items-center gap-3 px-8 py-4 border rounded-sm transition-all duration-300 hover:bg-kin/10 group"
              style={{
                borderColor: "rgba(201,169,110,0.3)",
                fontFamily: "var(--font-mincho)",
                color: "#C9A96E",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-transform group-hover:scale-110"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span className="text-lg tracking-wider">ご予約・お問合せ</span>
            </a>
          </div>

          <div className="reveal reveal-delay-1">
            <div
              className="w-full aspect-square md:aspect-auto md:h-full min-h-[400px] rounded-sm overflow-hidden"
              style={{ border: "1px solid rgba(201,169,110,0.15)" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1655.3!2d133.5437!3d33.5594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x354e18ed7d5a4ccf%3A0x5b7b0c5e6f8a9d2e!2z6auY55-l55yM6auY55-l5biC44Gv44KK44G-44KE55S6Mi0zLTEz!5e0!3m2!1sja!2sjp!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.3) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="かもん亭 所在地"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({
  label,
  value,
  isPhone = false,
}: {
  label: string;
  value: string;
  isPhone?: boolean;
}) {
  return (
    <div className="flex gap-6 items-baseline">
      <span
        className="text-xs tracking-[0.2em] opacity-40 whitespace-nowrap min-w-[5em]"
        style={{ fontFamily: "var(--font-mincho)", color: "#C9A96E" }}
      >
        {label}
      </span>
      {isPhone ? (
        <a
          href="tel:0888850855"
          className="text-base md:text-lg tracking-wider transition-colors hover:text-kin-bright"
          style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
        >
          {value}
        </a>
      ) : (
        <span
          className="text-base md:text-lg tracking-wider"
          style={{ fontFamily: "var(--font-mincho)", color: "#F0E6D3" }}
        >
          {value}
        </span>
      )}
    </div>
  );
}
