const path = require("node:path");
const jsonServer = require("json-server");
const auth = require("json-server-auth");

const port = Number(process.env.PORT) || 5005;
// Point DB_FILE at another file (for example a throwaway copy) when testing.
const dbFile = path.resolve(__dirname, process.env.DB_FILE || "db.json");

const server = jsonServer.create();
const router = jsonServer.router(dbFile);

// json-server-auth reads the lowdb instance from the app.
server.db = router.db;

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

// Public endpoint for the sign-up form that only answers "is this email taken?".
// It replaces the old unauthenticated GET /users?email= lookup, which exposed
// every user record, including the password hash.
server.get("/check-email", (req, res) => {
  const email = String(req.query.email || "")
    .trim()
    .toLowerCase();

  if (!email) {
    res.status(400).jsonp("Email is required");
    return;
  }

  const users = router.db.get("users").value() || [];
  const isTaken = users.some(
    (user) => String(user.email || "").toLowerCase() === email,
  );

  res.jsonp({ available: !isTaken });
});

// 640 => reads require a token, writes must reference the token owner.
// 600 => full ownership protection (users have no userId field to check).
// 444 => read-only, so the storefront can never modify the catalog.
server.use(
  auth.rewriter({
    wishlist: 640,
    orders: 640,
    users: 600,
    products: 444,
    categories: 444,
  }),
);
server.use(auth);

// The ownership guards check whether the token owner has any row in the
// collection, not the rows the query returns. Scope private reads here so a
// signed-in user can only read their own wishlist and orders.
server.use((req, res, next) => {
  if (req.method !== "GET") {
    next();
    return;
  }

  const match = req.path.match(/^\/(wishlist|orders)(?:\/(\d+))?$/);
  if (!match) {
    next();
    return;
  }

  if (!req.claims) {
    res.status(401).jsonp("Missing authorization header");
    return;
  }

  const [, resource, id] = match;
  const ownerId = String(req.claims.sub);

  if (id) {
    const record = router.db.get(resource).getById(id).value();
    if (!record || String(record.userId) !== ownerId) {
      res.status(403).jsonp("Forbidden: this record belongs to another user");
      return;
    }
    next();
    return;
  }

  if (String(req.query.userId) !== ownerId) {
    res.status(403).jsonp("Forbidden: userId must match the signed-in user");
    return;
  }

  next();
});

server.use(router);

server.listen(port, () => {
  console.log(`Velora mock API running at http://localhost:${port}`);
});
