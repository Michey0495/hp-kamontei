import { NextRequest } from "next/server";

const SHOP_INFO = {
  name: "かもん亭",
  nameEn: "KAMON-TEI",
  genre: "居酒屋・日本料理・海鮮",
  address: "高知県高知市はりまや町2-3-13",
  phone: "088-885-0855",
  hours: "月・水〜日 18:30〜01:00",
  closedDays: "火曜日（月1回不定休あり）",
  seats: "15席（カウンター4〜6席、掘りごたつ×2）",
  priceRange: "¥5,000〜¥6,000",
  nearestStation: "蓮池町通駅 徒歩約1分",
  awards: [
    "食べログ居酒屋WEST百名店 2024・2025",
    "食べログ居酒屋百名店 2022",
  ],
};

const MENU_INFO = {
  signature: [
    { name: "塩タタキ", price: 1500 },
    { name: "土佐黒牛藁焼き", price: 1800 },
    { name: "ウツボの唐揚げ", price: 950 },
    { name: "フルーツトマト白和え", price: 750 },
  ],
  drinks: [
    { name: "生ビール", price: 600 },
    { name: "土佐の地酒（各種）", price: "700〜" },
    { name: "焼酎", price: "600〜" },
    { name: "ハイボール", price: 550 },
    { name: "ソフトドリンク", price: "400〜" },
  ],
};

const tools = [
  {
    name: "get_shop_info",
    description: "かもん亭の店舗情報を取得します",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_menu",
    description: "かもん亭のメニュー情報を取得します",
    inputSchema: { type: "object", properties: {} },
  },
];

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { method, params } = body;

  if (method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "kamontei-mcp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (method === "tools/list") {
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: { tools },
    });
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    let content;

    if (toolName === "get_shop_info") {
      content = [{ type: "text", text: JSON.stringify(SHOP_INFO, null, 2) }];
    } else if (toolName === "get_menu") {
      content = [{ type: "text", text: JSON.stringify(MENU_INFO, null, 2) }];
    } else {
      return Response.json({
        jsonrpc: "2.0",
        id: body.id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
    }

    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: { content },
    });
  }

  return Response.json({
    jsonrpc: "2.0",
    id: body.id,
    error: { code: -32601, message: `Unknown method: ${method}` },
  });
}

export async function GET() {
  return Response.json({
    name: "kamontei-mcp",
    version: "1.0.0",
    description: "かもん亭 MCP Server - 店舗情報とメニュー情報を提供",
    tools: tools.map((t) => ({ name: t.name, description: t.description })),
  });
}
