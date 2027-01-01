import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'out';
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';
const required = ['index.html', '404.html', 'docs/index.html', 'docs/documentos/index.html', 'api/search', 'llms.txt', 'llms-full.txt', 'llms-index.txt', 'llms.mdx/docs/documentos', 'og/docs/documentos/image.webp', 'favicon.ico'];
for (const path of required) if (!existsSync(join(root, path))) throw new Error(`Arquivo ausente: ${path}`);
const html = readFileSync(join(root, 'docs/documentos/index.html'), 'utf8');
for (const path of [`${prefix}/docs/`, `${prefix}/og/docs/documentos/image.webp`, `${prefix}/llms.mdx/docs/documentos`]) {
  if (!html.includes(path)) throw new Error(`Referência ausente: ${path}`);
}
const search = JSON.parse(readFileSync(join(root, 'api/search'), 'utf8'));
if (!search.type) throw new Error('Índice de busca inválido');
if (!readdirSync(join(root, '_next/static/media')).some((f) => f.endsWith('.woff2'))) throw new Error('Fonte local ausente');
console.log(`Exportação estática verificada com prefixo ${prefix || '/'}: ${required.length} arquivos.`);
function checkLinks(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) { checkLinks(path); continue; }
    if (!path.endsWith('.html')) continue;
    const data = readFileSync(path, 'utf8');
    for (const match of data.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
      const url = match[1];
      if (url.startsWith('//')) continue;
      if (prefix && !url.startsWith(`${prefix}/`)) throw new Error(`URL sem prefixo: ${url} em ${path}`);
      const relative = decodeURIComponent(url.slice(prefix.length)).replace(/^\/+/, '');
      const target = join(root, relative);
      if (!existsSync(target) && !existsSync(`${target}.html`)) throw new Error(`URL sem arquivo: ${url} em ${path}`);
    }
  }
}
checkLinks(root);
console.log('Links e recursos internos verificados.');
