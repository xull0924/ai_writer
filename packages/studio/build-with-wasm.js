import * as esbuild from 'esbuild-wasm';
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

async function build() {
  await esbuild.initialize({
    wasmURL: 'https://unpkg.com/esbuild-wasm@0.28.0/esbuild.wasm',
  });

  const result = await esbuild.build({
    entryPoints: ['src/main.tsx'],
    bundle: true,
    outfile: 'dist/assets/index.js',
    sourcemap: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    loader: {
      '.ts': 'tsx',
      '.tsx': 'tsx',
    },
    resolveExtensions: ['.tsx', '.ts', '.js', '.jsx'],
    alias: {
      '@': join(process.cwd(), 'src'),
    },
  });

  console.log('Build completed successfully');
  console.log(result);
}

// Ensure dist/assets directory exists
if (!existsSync('dist')) mkdirSync('dist', { recursive: true });
if (!existsSync('dist/assets')) mkdirSync('dist/assets', { recursive: true });

build().catch(e => {
  console.error('Build failed:', e);
  process.exit(1);
});
