// Serve a review-mode build with an explicitly listed external image directory.
// Private files never pass through Vite, its asset graph or its public folder.
import { createServer } from 'node:http';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { resolve, relative, isAbsolute, extname, sep } from 'node:path';

const host = '127.0.0.1:5438';
const root = realpathSync('dist-ssr/review');
const privateRoot = realpathSync(process.argv[2]);
const inside = (base, file) => {
    const path = relative(base, file);
    return path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path);
};
if (inside(realpathSync('.'), privateRoot)) throw Error('Choose a private directory outside the repository');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };
const files = new Map();
const data = JSON.parse(readFileSync(resolve(privateRoot, 'review.json'), 'utf8'));
function previewURL(name) {
    if (!/^[a-z0-9-]+\.(jpg|png|webp)$/.test(name)) throw Error('Unexpected review filename');
    const file = realpathSync(resolve(privateRoot, name));
    if (!inside(privateRoot, file)) throw Error('Unexpected review path');
    files.set('/_review/' + name, file);
    return '/_review/' + name;
}
for (const terms of Object.values(data)) {
    for (const record of Object.values(terms)) {
        for (const [name, image] of Object.entries(record.portraits || {})) record.portraits[name] = previewURL(image);
        for (const poster of record.posters || []) poster.src = previewURL(poster.src);
    }
}
const manifest = 'window.__leadershipReview=' + JSON.stringify(data);
createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.headers.host !== host || req.method !== 'GET' ||
        (req.headers.origin && req.headers.origin !== 'http://' + host)) return res.writeHead(403).end();
    try {
        const path = decodeURIComponent(new URL(req.url, 'http://' + host).pathname);
        const send = (type, body) => res.writeHead(200, { 'Content-Type': type }).end(body);
        if (path === '/_review/manifest.js') return send(types['.js'], manifest);
        if (files.has(path)) return send(types[extname(path)], readFileSync(files.get(path)));
        if (path.startsWith('/_review/')) return res.writeHead(404).end();
        if (!extname(path) || path === '/index.html') {
            const html = readFileSync(resolve(root, 'index.html'), 'utf8');
            return send(types['.html'], html.replace('</head>', '<script src="/_review/manifest.js"></script></head>'));
        }
        const file = realpathSync(resolve(root, '.' + path));
        if (inside(root, file) && statSync(file).isFile()) return send(types[extname(file)] || 'application/octet-stream', readFileSync(file));
    } catch { /* Missing file or invalid path. */ }
    res.writeHead(404).end();
}).listen(5438, '127.0.0.1', () => console.log('Review http://' + host));
