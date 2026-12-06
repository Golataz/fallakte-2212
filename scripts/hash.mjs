// Erzeugt den SHA-256-Hash für eine Lösung: npm run hash -- "lösung"
import { createHash } from 'node:crypto';
const input = process.argv.slice(2).join(' ').trim().toLowerCase();
if (!input) { console.error('Aufruf: npm run hash -- "lösung"'); process.exit(1); }
console.log(createHash('sha256').update(input, 'utf8').digest('hex'));
