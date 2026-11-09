'use strict';

const path = require('node:path');
const { build } = require('esbuild');

build({
  entryPoints: [path.join(__dirname, 'theme-sync-entry.js')],
  outfile: path.join(__dirname, '../www/theme-sync.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2019'],
  minify: true,
  legalComments: 'none'
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
