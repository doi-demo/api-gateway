const http = require("http");

const PORT = process.env.PORT || 3000;
const UPSTREAM_HOST = process.env.UPSTREAM_HOST || "localhost";
const UPSTREAM_PORT = process.env.UPSTREAM_PORT || 4000;

const server = http.createServer((req, res) => {
  const options = {
    hostname: UPSTREAM_HOST,
    port: UPSTREAM_PORT,
    path: req.url,
    method: req.method,
    headers: req.headers,
  };

  const proxy = http.request(options, (upstreamRes) => {
    res.writeHead(upstreamRes.statusCode, upstreamRes.headers);
    upstreamRes.pipe(res);
  });

  proxy.on("error", (err) => {
    res.writeHead(502);
    res.end(`Bad Gateway: ${err.message}`);
  });

  req.pipe(proxy);
});

server.listen(PORT, () => {
  console.log(`API gateway listening on port ${PORT}`);
});
