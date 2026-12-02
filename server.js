// Zero-dependency Node server: serves the website and saves quotation requests to data/enquiries.json
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 3000, ROOT = __dirname, DATA = path.join(ROOT, "data", "enquiries.json");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
fs.mkdirSync(path.dirname(DATA), { recursive: true });
http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/enquiries") {
    let body = ""; req.on("data", c => { body += c; if (body.length > 20000) req.destroy(); });
    return req.on("end", () => {
      try {
        const d = JSON.parse(body), v = k => String(d[k] || "").slice(0, 2000).trim();
        const rec = { name: v("name"), phone: v("phone"), job: v("job"), place: v("place"), details: v("details"), at: new Date().toISOString() };
        if (!rec.name || !rec.phone) throw 0;
        const all = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA)) : []; all.push(rec);
        fs.writeFileSync(DATA, JSON.stringify(all, null, 2));
        res.writeHead(201, { "Content-Type": "application/json" }); res.end('{"ok":true}');
      } catch { res.writeHead(400); res.end('{"ok":false}'); }
    });
  }
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || /^\/(server\.js|package\.json|data)/.test(p) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("Not found"); }
  const size = fs.statSync(f).size, type = TYPES[path.extname(f)] || "application/octet-stream", range = req.headers.range;
  if (range) { // lets the video seek
    const [a, b] = range.replace("bytes=", "").split("-"), start = +a || 0, end = b ? +b : size - 1;
    res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
    return fs.createReadStream(f, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" }); fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log("Extra Care Contractors running at http://localhost:" + PORT));
