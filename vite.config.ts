import { defineConfig } from 'vite';
import { readdirSync } from 'fs';
import { resolve } from 'path';

function getThemeEntries(): Record<string, string> {
  const entries: Record<string, string> = {};
  const themesDir = resolve('./src/themes');
  for (const file of readdirSync(themesDir)) {
    if (file.endsWith('.ts') && file !== 'index.ts' && file !== 'registry.ts') {
      const name = file.slice(0, -3);
      entries[`themes/${name}`] = resolve(themesDir, file);
    }
  }
  return entries;
}

export default defineConfig(({ mode }) => {
  if (mode === 'bundle') {
    // Standalone IIFE bundle for direct script tag & CDN usage
    return {
      build: {
        emptyOutDir: false,
        lib: {
          entry: resolve('./src/index.ts'),
          name: 'ClockFactory',
          formats: ['iife'],
          fileName: () => 'analog-clock.min.js'
        },
        rollupOptions: {
          output: {
            exports: 'named'
          }
        }
      }
    };
  }

  // Standard library build (ESM + CommonJS) with modular subpath entries
  return {
    build: {
      emptyOutDir: true,
      lib: {
        entry: {
          index: resolve('./src/index.ts'),
          core: resolve('./src/core.ts'),
          ...getThemeEntries()
        },
        formats: ['es', 'cjs'],
        fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`
      },
      rollupOptions: {
        output: {
          exports: 'named'
        }
      }
    }
  };
});
