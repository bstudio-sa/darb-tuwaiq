// ينسخ ملفات اللعبة إلى www/ (المجلد الذي يضعه Capacitor داخل تطبيق Android / iOS).
// ويتحقق أن كل ملف يحمّله index.html موجود، وأنه مذكور في قائمة sw.js (للعمل بدون إنترنت).
// الاستخدام: node scripts/build-web.mjs        (بناء)
//            node scripts/build-web.mjs --check (فحص فقط)
import { cpSync, rmSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
const COPY = ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'js', 'vendor', 'fonts', 'icons'];

const html = readFileSync(join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)].map(m => m[1]);
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
const css = readFileSync(join(root, 'css', 'style.css'), 'utf8');
const cssRefs = [...css.matchAll(/url\('\.\.\/([^']+)'\)/g)].map(m => m[1]);
const problems = [];
for (const f of [...refs, ...cssRefs]) {
  if (!existsSync(join(root, f))) problems.push('ملف مفقود: ' + f);
  else if (!sw.includes(`'${f}'`)) problems.push('غير موجود في قائمة sw.js (لن يعمل بدون إنترنت): ' + f);
}
if (/https?:\/\//.test(html.replace(/<meta[^>]*>/g, '').replace(/<!--[\s\S]*?-->/g, ''))) problems.push('index.html يحمّل ملفًا من الإنترنت');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`✓ ${refs.length + cssRefs.length} ملفًا محليًا، وكلها في قائمة العمل بدون إنترنت`);
if (process.argv.includes('--check')) process.exit(0);

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of COPY) cpSync(join(root, f), join(out, f), { recursive: true });
console.log('✓ تم تجهيز www/ — الخطوة التالية: npx cap sync');
