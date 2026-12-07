// The smallest possible app: one page and a health check. No dependencies.
const http = require("http");
const port = process.env.PORT || 3000;
const env = process.env.INFRA_ENV || "local";

http.createServer((req, res) => {
  if (req.url === "/health") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><title>hello-infra</title>
<body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">
<h1>Hello from a pull request preview</h1>
<p>Environment: <b>${env}</b></p>
<p>Deployed by the infra control plane.</p>
</body>`);
}).listen(port, () => console.log(`listening on ${port} (${env})`));
