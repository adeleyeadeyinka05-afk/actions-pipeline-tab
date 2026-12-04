'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'build');
const pkg = require('../package.json');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, 'src'), path.join(OUT, 'src'), { recursive: true });

fs.copyFileSync(path.join(ROOT, 'package.json'), path.join(OUT, 'package.json'));

const info = {
  name: pkg.name,
  version: pkg.version,
  commit: process.env.GITHUB_SHA || 'local',
  runId: process.env.GITHUB_run_ID || 'local',
  builtAt: new Date().toISOString(),
};

fs.writeFileSync(path.join(OUT, 'build-info.json'), JSON.stringify(info, null, 2) + '\n');

console.log(`Build Completed:  ${OUT}`);
console.log(JSON.stringify(info, null, 2));
