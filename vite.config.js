import fg from 'fast-glob';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import jigsaw from '@tighten/jigsaw-vite-plugin';

function buildSpritemap() {
  const files = fg.sync('source/_assets/icons/*.svg');
  const symbols = files.map((file) => {
    const name = path.basename(file, '.svg');
    const contents = fs.readFileSync(file, 'utf8');
    const viewBox = contents.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 24 24';
    const inner = contents.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return `<symbol id="sprite-${name}" viewBox="${viewBox}">${inner}</symbol>`;
  });

  fs.mkdirSync('source/assets/build/icons', { recursive: true });
  fs.writeFileSync(
    'source/assets/build/icons/spritemap.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" style="display:none;"><defs>${symbols.join('')}</defs></svg>`
  );
}

function spritemap() {
  return {
    name: 'spritemap',
    buildStart: buildSpritemap,
    writeBundle: buildSpritemap,
  };
}

export default defineConfig({
  plugins: [
    jigsaw({
      input: ['source/_assets/js/main.js', 'source/_assets/sass/main.scss'],
      refresh: true,
    }),
    spritemap(),
  ],
});
