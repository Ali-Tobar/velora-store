const server = require("../server");

module.exports = (req, res) => {
  const parsedUrl = new URL(req.url, "http://localhost");
  const routePath = parsedUrl.searchParams.get("__path") || "";
  parsedUrl.searchParams.delete("__path");
  const remainingQuery = parsedUrl.searchParams.toString();

  req.url = `/${routePath}${remainingQuery ? `?${remainingQuery}` : ""}`;
  return server(req, res);
};
