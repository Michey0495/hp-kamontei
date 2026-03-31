export function GET() {
  return Response.json({
    name: "かもん亭 HP",
    description:
      "高知市はりまや町の居酒屋かもん亭の公式ホームページ。店舗情報、メニュー、アクセス情報を提供。",
    url: "https://hp-kamontei.vercel.app",
    provider: {
      organization: "EZOAI",
      url: "https://ezoai.jp",
    },
    version: "1.0.0",
    capabilities: {
      streaming: false,
      pushNotifications: false,
    },
    skills: [
      {
        id: "shop-info",
        name: "店舗情報取得",
        description: "かもん亭の店舗情報（住所、電話、営業時間等）を取得",
      },
      {
        id: "menu-info",
        name: "メニュー情報取得",
        description: "かもん亭のメニュー情報（名物料理、価格等）を取得",
      },
    ],
    defaultInputModes: ["text"],
    defaultOutputModes: ["text"],
  });
}
