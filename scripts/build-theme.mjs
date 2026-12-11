// Gera dist/theme.css: o tema (src/theme.css) mais o @source que faz o
// Tailwind do projeto consumidor enxergar as classes usadas pelos componentes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const theme = readFileSync(new URL('../src/theme.css', import.meta.url), 'utf8');
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(
  new URL('../dist/theme.css', import.meta.url),
  `${theme}\n/* Classes dos componentes do Patopolis */\n@source "./index.js";\n`,
);
