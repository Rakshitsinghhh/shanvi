const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
for (const n of ['01','02','03','04','11','12']) {
  const name = `practical-${n}`;
  const source = path.join(root, name);
  const target = path.join(root, 'public', name);
  fs.mkdirSync(target, { recursive: true });
  for (const file of fs.readdirSync(source)) {
    if (/\.(html|css|js)$/i.test(file)) fs.copyFileSync(path.join(source,file),path.join(target,file));
  }
}
