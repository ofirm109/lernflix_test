// מוסיף לכל קישור לקובץ CSS/JS בדפי ה-HTML גרסה לפי תוכן הקובץ (style.css?v=abc123).
// כך דפדפן לא יכול לשלב JS חדש עם CSS ישן מהמטמון אחרי עדכון באתר.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ver = (f) => createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 10);

// הספרייה לייצוא לאקסל נטענת מתוך host.js – מסמנים גם אותה
const exportV = ver('js/export.js');
const hostJs = readFileSync('js/host.js', 'utf8').replace(/js\/export\.js(\?v=\w+)?/g, `js/export.js?v=${exportV}`);
writeFileSync('js/host.js', hostJs);

for (const page of ['index.html', 'host.html', 'editor.html']) {
  const html = readFileSync(page, 'utf8').replace(/(href|src)="((?:css|js)\/[\w.-]+\.(?:css|js)|config\.js)(?:\?v=\w+)?"/g,
    (m, attr, file) => `${attr}="${file}?v=${ver(file)}"`);
  writeFileSync(page, html);
}
console.log('stamped:', ['css/style.css', 'config.js', 'js/host.js', 'js/player.js', 'js/editor.js', 'js/export.js'].map((f) => `${f}=${ver(f)}`).join(' '));
