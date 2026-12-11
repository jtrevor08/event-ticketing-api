const http = require("http");
const routes = [
  ...require("./routes/userRoutes"),
  ...require("./routes/eventRoutes"),
  ...require("./routes/ticketRoutes"),
];

function matchRoute(route, method, urlPath) {
  if (route.method !== method) {
    return null;
  }
  const routeParts = route.path.split("/");
  const urlParts = urlPath.split("/");
  if (routeParts.length !== urlParts.length) {
    return null;
  }
  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(":")) {
      params[routeParts[i].slice(1)] = urlParts[i];
    } else if (routeParts[i] !== urlParts[i]) {
      return null;
    }
  }
  return params;
}

function addSendHelper(res) {
  res.send = function (statusCode, data) {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };
}

const server = http.createServer((req, res) => {
  addSendHelper(res);

  let urlPath = req.url.split("?")[0];
  if (urlPath.length > 1 && urlPath.endsWith("/")) {
    urlPath = urlPath.slice(0, -1);
  }

  let rawBody = "";
  req.on("data", (chunk) => {
    rawBody += chunk;
  });

  req.on("end", () => {
    let found = null;
    for (const route of routes) {
      const params = matchRoute(route, req.method, urlPath);
      if (params) {
        found = { route, params };
        break;
      }
    }

    if (!found) {
      return res.send(404, { error: "Route not found" });
    }

    if (found.params.id !== undefined) {
      if (!/^\d+$/.test(found.params.id)) {
        return res.send(400, { error: "id must be a number" });
      }
      found.params.id = Number(found.params.id);
    }

    req.params = found.params;
    req.body = {};
    if (rawBody.trim() !== "") {
      try {
        req.body = JSON.parse(rawBody);
      } catch (err) {
        return res.send(400, { error: "Body must be valid JSON" });
      }
    }

    try {
      found.route.handler(req, res);
    } catch (err) {
      console.log(err);
      res.send(500, { error: "Something went wrong on the server" });
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Event Ticketing API running on http://localhost:" + PORT);
});
