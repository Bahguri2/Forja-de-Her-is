import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
let html = await read('index.html');
const css = await read('css/style.css');
html = html.replace('<link rel="stylesheet" href="css/style.css">', () => '<style>\n' + css + '\n</style>');
for (const [tag, path] of [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)]) {
  const source = await read(path);
  html = html.replace(tag, () => '<script>\n' + source + '\n</script>');
}
await writeFile(new URL('forja-de-herois.html', root), html);
