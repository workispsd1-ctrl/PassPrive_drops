// Local preview server for .dc.html artboards.
// usage: node serve.js <rootDirContaining project/> <port>
// /support.js -> design runtime; /_blob/<id> -> file mapped in blobs/map.json; everything else static from <root>/project
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2]); const port = +process.argv[3] || 4600;
const S = '<scratch>';
const RUNTIME = S + '/artifact-files/c16ac92b-f9c3-4ee8-aedb-d44b17e1980b/artifact-type/dc-runtime.js';
const MAP = S + '/blobs/map.json';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  let f;
  if (u.endsWith('/support.js')) f = RUNTIME;
  else if (u.startsWith('/_blob/')) { let map = {}; try { map = JSON.parse(fs.readFileSync(MAP, 'utf8')); } catch (e) {} f = map[u.slice(7)] || map[u]; }
  else f = path.join(root, 'project', u);
  if (!f || !f.startsWith('/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404 ' + u); }
  res.writeHead(200, { 'content-type': types[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('serving', root, 'on', port));
