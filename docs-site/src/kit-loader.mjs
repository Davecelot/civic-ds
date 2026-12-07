import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

// Kit stories are written for Vite: they import their stylesheet and brand SVGs with ?raw.
// Node strips the TypeScript itself; these hooks stand in for the two Vite features.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('.css')) return { url: 'data:text/javascript,', shortCircuit: true };
    if (specifier.endsWith('?raw')) {
      const { url } = next(specifier.slice(0, -4), context);
      return { url: `${url}?raw`, shortCircuit: true };
    }
    // Bundler resolution: a kit's extensionless relative import of a sibling TypeScript module.
    if (specifier.startsWith('.') && !/\.\w+$/.test(specifier) && context.parentURL?.endsWith('.ts')) {
      return next(`${specifier}.ts`, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith('?raw')) {
      const text = readFileSync(fileURLToPath(url.slice(0, -4)), 'utf8');
      return { format: 'module', source: `export default ${JSON.stringify(text)};`, shortCircuit: true };
    }
    return next(url, context);
  },
});

export async function loadKit(file) {
  return import(new URL(`../../src/patterns/${file}`, import.meta.url).href);
}
