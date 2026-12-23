const PUBLIC_CORS_PATHS = new Set([
  "/agent-manifest.json",
  "/scheme_saathi.network.json",
  "/links.json",
  "/agent-mcp.json",
  "/.well-known/nsdeploy.json",
  "/.well-known/nsdeploy-agent.json",
]);

const SANDBOX_CSP = "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'";
// Note: 'unsafe-inline' in style-src is the smallest relaxation needed for the
// unmodified browser runtime's inline theme variable (--ns-primary) and chat UI styling.
// Partner origin is allowed in connect-src and frame-src for the cross-origin bridge.
// https://api.otari.ai is allowed in connect-src for the default LLM router.
// blob: is allowed in worker-src for the runtime sandbox worker.
const PAGE_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.otari.ai https://eu.api.otari.ai https://openrouter.ai https://api.openai.com https://scheme-saathi-desk.scheme-saathi.workers.dev",
  "frame-src https://scheme-saathi-desk.scheme-saathi.workers.dev",
  "worker-src 'self' blob:",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname === "" ? "/" : url.pathname;

    let targetUrl = request.url;
    if (pathname === "/") {
      const idx = new URL("/index.html", url.origin);
      targetUrl = idx.toString();
    }

    let res = await env.ASSETS.fetch(new Request(targetUrl, request));
    if (res.status === 404 && !pathname.startsWith("/runtime/") && !pathname.startsWith("/bridge/")) {
      const notFoundUrl = new URL("/404.html", url.origin);
      const nf = await env.ASSETS.fetch(new Request(notFoundUrl.toString(), request));
      if (nf.ok) {
        res = new Response(nf.body, { status: 404, headers: nf.headers });
      }
    }

    const headers = new Headers(res.headers);
    if (PUBLIC_CORS_PATHS.has(pathname)) {
      headers.set("Access-Control-Allow-Origin", "*");
    }
    if (pathname === "/runtime/sandbox-worker.js") {
      headers.set("Content-Security-Policy", SANDBOX_CSP);
    }

    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");

    if (pathname.startsWith("/bridge/")) {
      // Never send X-Frame-Options or frame-ancestors on bridge/: callers load it in a hidden frame.
      headers.delete("X-Frame-Options");
    } else if (headers.get("content-type")?.includes("text/html")) {
      headers.set("X-Frame-Options", "DENY");
      headers.set("Content-Security-Policy", PAGE_CSP);
    }

    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};
