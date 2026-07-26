const jsonServer = require("json-server");
const fs = require("fs");
const path = require("path");

const server = jsonServer.create();

const filePath = path.join("/tmp", "db.json");
if (!fs.existsSync(filePath)) {
  const initialData = fs.readFileSync(path.join(__dirname, "db.json"), "utf-8");
  fs.writeFileSync(filePath, initialData);
}

const router = jsonServer.router(filePath);
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(
  jsonServer.rewriter({
    "/api/*": "/$1",
  })
);
server.use(router);

if (process.env.NODE_ENV !== "production") {
  server.listen(3000, () => {
    console.log("JSON Server is running on port 3000");
  });
}

module.exports = server;