// esbuild.main.js
const { build } = require('esbuild');

build({
  entryPoints: ['src/main/main.ts'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  outfile: 'dist/main.js',
  external: ['electron'],
  sourcemap: true,
}).catch(() => process.exit(1));