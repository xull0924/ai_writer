import { createServer, request, response } from 'node:http';
import { createReadStream, readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const PORT = 4567;
const STUDIO_PORT = 4569;
const STATIC_DIR = join(process.cwd(), 'src');
const INDEX_HTML = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');

const contentTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.jsx': 'application/javascript',
  '.ts': 'application/typescript',
  '.tsx': 'application/typescript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

const server = createServer(async (req, res) => {
  const path = req.url === '/' ? '/index.html' : req.url;
  
  // API proxy
  if (path.startsWith('/api/')) {
    const apiReq = request({
      hostname: 'localhost',
      port: STUDIO_PORT,
      path: path,
      method: req.method,
      headers: {
        ...req.headers,
        host: `localhost:${STUDIO_PORT}`,
      },
    });
    
    req.pipe(apiReq);
    
    apiReq.on('response', (apiRes) => {
      res.writeHead(apiRes.statusCode, apiRes.headers);
      apiRes.pipe(res);
    });
    
    apiReq.on('error', (e) => {
      res.writeHead(503, { 'Content-Type': 'text/plain' });
      res.end('API server not available');
    });
    
    return;
  }
  
  // Static files
  const filePath = join(STATIC_DIR, path);
  
  if (path === '/index.html' || path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(INDEX_HTML);
    return;
  }
  
  if (!existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
    return;
  }
  
  const ext = extname(filePath);
  const contentType = contentTypes[ext] || 'application/octet-stream';
  
  res.writeHead(200, { 'Content-Type': contentType });
  createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Simple server running on http://localhost:${PORT}`);
});
