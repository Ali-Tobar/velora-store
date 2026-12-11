const server = require("../server");

// Vercel routes everything to /api/index, so strip that serverless prefix if it
// ever leaks into the forwarded path. The lookahead keeps real resources such
// as "/apiculture" intact.
const API_PREFIX = /^\/?api(?:\/index)?(?=\/|$)/i;

function stripApiPrefix(value) {
  return value.replace(API_PREFIX, "").replace(/^\/+/, "");
}

function pathnameOf(value) {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) {
    return new URL(value).pathname;
  }
  return new URL(value, "http://localhost").pathname;
}

module.exports = (req, res) => {
  const parsedUrl = new URL(req.url, "http://localhost");

  // 1) Primary: Vercel forwards the matched subpath in the __path query param.
  let routePath = parsedUrl.searchParams.get("__path") || "";

  // 2) Fallback: Vercel may expose the matched path in x-now-route-matches.
  if (!routePath) {
    const matches = req.headers["x-now-route-matches"];
    if (typeof matches === "string" && matches.trim()) {
      const trimmed = matches.trim();
      routePath = trimmed.includes("=")
        ? [...new URLSearchParams(trimmed).values()][0] || ""
        : trimmed;
    }
  }

  // 3) Last resort: derive from the URL Vercel actually routed.
  if (!routePath) {
    routePath = pathnameOf(req.originalUrl || req.url);
  }

  // Remove the /api or /api/index prefix that Vercel adds.
  routePath = stripApiPrefix(routePath);

  // Keep every query parameter except the internal __path marker.
  parsedUrl.searchParams.delete("__path");
  const remainingQuery = parsedUrl.searchParams.toString();

  const target = `/${routePath}${remainingQuery ? `?${remainingQuery}` : ""}`;

  // json-server / json-server-auth read these, so overwrite both. Vercel wraps
  // req.url / req.originalUrl as getter-only properties, so a plain assignment
  // silently fails; redefine them with configurable descriptors instead.
  Object.defineProperty(req, "url", {
    value: target,
    writable: true,
    enumerable: true,
    configurable: true,
  });
  Object.defineProperty(req, "originalUrl", {
    value: target,
    writable: true,
    enumerable: true,
    configurable: true,
  });

  return server(req, res);
};
