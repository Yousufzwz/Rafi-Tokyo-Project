const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function getComponent(name, params = {}) {
  const compPath = path.join(__dirname, 'components', `${name}.html`);
  if (!fs.existsSync(compPath)) return '';
  let content = fs.readFileSync(compPath, 'utf8');
  const active = params.active || '';
  ['about', 'youtube', 'merch', 'tips', 'maps'].forEach(key => {
    const regex = new RegExp(`{{active_${key}}}`, 'g');
    content = content.replace(regex, active === key ? 'active' : '');
  });
  return content;
}

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';

  const filePath = path.join(__dirname, reqPath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`, 'utf-8');
      }
      return;
    }

    if (ext === '.html') {
      let html = content.toString('utf8');
      html = html.replace(/<site-header\s+active="([^"]*)"><\/site-header>/gi, (match, active) => getComponent('header', { active }));
      html = html.replace(/<site-header><\/site-header>/gi, () => getComponent('header'));
      html = html.replace(/<site-footer><\/site-footer>/gi, () => getComponent('footer'));
      html = html.replace(/<site-modals><\/site-modals>/gi, () => getComponent('modals'));
      html = html.replace(/<!--\s*@include\s+header(?:\s+active="([^"]*)")?\s*-->/gi, (match, active) => getComponent('header', { active: active || '' }));
      html = html.replace(/<!--\s*@include\s+footer\s*-->/gi, () => getComponent('footer'));
      html = html.replace(/<!--\s*@include\s+modals\s*-->/gi, () => getComponent('modals'));

      res.writeHead(200, { 'Content-Type': contentType });
      res.end(html, 'utf-8');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/ with component partial support.`);
});
