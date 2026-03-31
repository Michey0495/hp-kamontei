export function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: https://hp-kamontei.vercel.app/sitemap.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain" },
  });
}
