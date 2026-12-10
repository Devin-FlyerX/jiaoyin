const fs = require('fs');
const path = require('path');

const here = __dirname;
const root = path.join(here, '..');
const read = name => fs.readFileSync(path.join(here, name), 'utf8');

const parts = ['part1', 'part2', 'part3', 'part4'].map(n => read(n + '.html'));
const geo = read('geo.js').replace(/^const GEO=/, '').replace(/;\s*$/, '');
const font = fs.readFileSync(path.join(here, 'wenkai-sub.woff2')).toString('base64');

let html = parts.join('\n');
if (!html.includes('__GEO_JSON__')) throw new Error('geo placeholder missing');
if (!html.includes('__FONT_B64__')) throw new Error('font placeholder missing');
html = html.replace('__FONT_B64__', font).replace('__GEO_JSON__', geo);
if (html.includes('__GEO_JSON__') || html.includes('__FONT_B64__')) throw new Error('duplicate placeholder');

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('built index.html', (html.length / 1024).toFixed(1) + 'KB');
