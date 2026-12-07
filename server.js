// The smallest possible app: one page and a health check. No dependencies.
const http = require("http");
const port = process.env.PORT || 3000;
const env = process.env.INFRA_ENV || "local";
const greeting = process.env.GREETING || "(GREETING is not set)";
// Never print a secret: only whether it arrived.
const secret = process.env.SECRET_TOKEN ? `set (${process.env.SECRET_TOKEN.length} characters)` : "not set";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

http.createServer((req, res) => {
  if (req.url === "/health") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><title>hello-infra</title>
<body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">
<h1>Hello from hello-infra</h1>
<p>Environment: <b>${esc(env)}</b></p>
<p>GREETING: <b>${esc(greeting)}</b></p>
<p>SECRET_TOKEN: <b>${secret}</b></p>
<p>Deployed by the infra control plane.</p>
</body>`);
}).listen(port, () => console.log(`listening on ${port} (${env})`));
