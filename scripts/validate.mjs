import { access, readFile } from 'node:fs/promises';
const required = ['index.html','src/styles/design-system.css','src/styles/app.css','public/robots.txt','public/sitemap.xml','src/ai/README.md'];
await Promise.all(required.map((file) => access(file)));
const html = await readFile('index.html','utf8');
for (const token of ['application/ld+json','og:title','canonical','id="root"']) {
  if (!html.includes(token)) throw new Error(`Missing ${token}`);
}
console.log('Static production assets validated.');
