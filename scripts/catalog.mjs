import fs from 'node:fs';
const items = JSON.parse(fs.readFileSync(new URL('../registry/components.json', import.meta.url)));
for (const item of items) console.log(`${item.category.padEnd(14)} ${item.id.padEnd(24)} ${item.status}`);
