#!/usr/bin/env node
/*
 * Wachtwerk Demo-Server
 * - liefert die statische App aus
 * - speichert Dienstplan-Versionen pro Objekt/Monat unter ./archives
 *
 * Start: node server.js  (PORT=8080 optional)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const APP_DIR = __dirname;
const ROOT = path.resolve(__dirname, '..');
const ARCHIVE_ROOT = path.join(APP_DIR, 'archives');
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '127.0.0.1';
const MAX_BODY = 12 * 1024 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const safePart = (v) => String(v || '').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) { reject(new Error('Body too large')); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function archiveDir(siteId, month) {
  return path.join(ARCHIVE_ROOT, safePart(siteId), safePart(month));
}

function readIndex(siteId, month) {
  const file = path.join(archiveDir(siteId, month), 'index.json');
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch (_) {
    return [];
  }
}

function writeIndex(siteId, month, list) {
  const dir = archiveDir(siteId, month);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(list, null, 2));
}

async function handleArchives(req, res, url) {
  if (req.method === 'GET') {
    const siteId = url.searchParams.get('siteId');
    const month = url.searchParams.get('month');
    const version = url.searchParams.get('version');
    if (!siteId || !month) return sendJson(res, 400, { error: 'siteId und month erforderlich' });
    if (version) {
      const n = Number(version);
      if (!Number.isInteger(n) || n < 1) return sendJson(res, 400, { error: 'ungültige version' });
      const file = path.join(archiveDir(siteId, month), `v${n}.json`);
      try {
        return sendJson(res, 200, JSON.parse(fs.readFileSync(file, 'utf8')));
      } catch (_) {
        return sendJson(res, 404, { error: 'Version nicht gefunden' });
      }
    }
    return sendJson(res, 200, { siteId, month, versions: readIndex(siteId, month) });
  }

  if (req.method === 'POST') {
    let payload;
    try {
      payload = JSON.parse(await readBody(req));
    } catch (err) {
      return sendJson(res, 400, { error: 'Ungültiges JSON: ' + err.message });
    }
    const siteId = safePart(payload.siteId);
    const month = safePart(payload.month);
    if (!siteId || !month || !payload.snapshot) return sendJson(res, 400, { error: 'siteId, month und snapshot erforderlich' });
    const list = readIndex(siteId, month);
    const version = list.reduce((max, item) => Math.max(max, Number(item.version) || 0), 0) + 1;
    const createdAt = new Date().toISOString();
    const meta = {
      version,
      siteId,
      siteName: payload.siteName || '',
      month,
      monthLabel: payload.monthLabel || '',
      createdAt,
      createdBy: payload.createdBy || '',
      recipients: Number(payload.recipients) || 0,
      shiftCount: Number(payload.shiftCount) || 0,
      storage: 'server'
    };
    const record = { meta, snapshot: payload.snapshot };
    const dir = archiveDir(siteId, month);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `v${version}.json`), JSON.stringify(record, null, 2));
    list.push(meta);
    writeIndex(siteId, month, list);
    return sendJson(res, 200, { ok: true, version, path: `/archives/${siteId}/${month}/v${version}.json`, meta });
  }

  return sendJson(res, 405, { error: 'Methode nicht erlaubt' });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const filePath = path.join(ROOT, path.normalize(pathname));
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=60'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/api/archives') {
    handleArchives(req, res, url).catch((err) => sendJson(res, 500, { error: err.message }));
    return;
  }
  if (url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, service: 'wachtwerk', archiveRoot: 'archives' });
  }
  serveStatic(req, res, url);
});

server.listen(PORT, HOST, () => {
  console.log(`Wachtwerk server running at http://${HOST}:${PORT}/sicherheitsdienst-web/`);
  console.log(`Archive: ${ARCHIVE_ROOT}`);
});
