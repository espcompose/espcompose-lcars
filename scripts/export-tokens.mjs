import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const inputPath = path.resolve('tokens/lcars.tokens.json');
const outputDir = path.resolve('dist');
const jsonOut = path.join(outputDir, 'tokens.json');
const cssOut = path.join(outputDir, 'tokens.css');

const flatten = (obj, prefix = []) => {
  const pairs = [];

  for (const [key, value] of Object.entries(obj)) {
    const next = [...prefix, key];
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      pairs.push(...flatten(value, next));
    } else {
      pairs.push([next.join('-'), String(value)]);
    }
  }

  return pairs;
};

const tokens = JSON.parse(await readFile(inputPath, 'utf8'));
const flatTokens = flatten(tokens);
const cssVars = flatTokens.map(([name, value]) => `  --lcars-${name}: ${value};`).join('\n');

await mkdir(outputDir, { recursive: true });
await writeFile(jsonOut, `${JSON.stringify(tokens, null, 2)}\n`);
await writeFile(cssOut, `:root {\n${cssVars}\n}\n`);

console.log(`Exported ${flatTokens.length} tokens`);
console.log(`- ${path.relative(process.cwd(), jsonOut)}`);
console.log(`- ${path.relative(process.cwd(), cssOut)}`);
