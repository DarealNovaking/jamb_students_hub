interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);

    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
    if (url.pathname === "/api/health") return json({ ok: true, service: "jamb-match-hub-api" });

    try {
      if (url.pathname === "/api/institutions") {
        const { results } = await env.DB.prepare(
          "SELECT id, name, aliases, institution_type, state, official_website FROM institutions WHERE is_published = 1 ORDER BY name"
        ).all();
        return json({ data: results });
      }
      if (url.pathname === "/api/updates") {
        const { results } = await env.DB.prepare(
          "SELECT id, headline, issuer, category, summary, source_url, published_at, applicable_cycle, deadline, last_checked_at, status FROM admission_updates WHERE is_published = 1 AND status = 'current' ORDER BY published_at DESC LIMIT 30"
        ).all();
        return json({ data: results });
      }
      return json({ error: "Not found" }, 404);
    } catch {
      return json({ error: "The service is not ready yet. Please try again later." }, 503);
    }
  }
};