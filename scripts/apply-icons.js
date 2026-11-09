// آیکون برنامه را روی پروژهٔ اندروید (بعد از cap add android) اعمال می‌کند.
const fs = require('fs'), path = require('path');
const from = path.join(__dirname, '..', 'android-res');
const to = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');
if (!fs.existsSync(to)) { console.error('پوشهٔ android پیدا نشد؛ اول npx cap add android'); process.exit(1); }
fs.cpSync(from, to, { recursive: true, force: true });
console.log('Icons applied ->', to);
