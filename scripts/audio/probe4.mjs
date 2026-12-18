// Is mp3quran's Ayman Suwayd (ayman-rushdi-swaid/r1, "muallim") the same recording as Islamic Network's
// ar.aymanswoaid? Compare each ayah's length: Islamic Network's own file (ffprobe) against mp3quran's ayah timings.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const UA = 'AdhanHomeBot/1.0 (+https://github.com/Hanunu662/adhan-home-app)';
const get = async (u) => (await fetch(u, { headers: { 'User-Agent': UA } })).json();
const dur = (url) => { try { return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', url], { timeout: 60000 }).toString().trim()); } catch (e) { return -1; } };
const out = {};
for (const s of [1, 112, 113, 114, 97, 2]) {
  const v4 = (await get(`https://api.mp3quran.net/v4/recitations/ayman-rushdi-swaid/r1/surahs/${s}/ayah-timings`)).data.ayahs.filter((a) => a[0] >= 1);
  const ina = (await get(`https://api.alquran.cloud/v1/surah/${s}/ar.aymanswoaid`)).data.ayahs;
  const rows = [];
  for (let k = 0; k < Math.min(ina.length, s === 2 ? 6 : 99); k++) {
    const a = v4[k]; const d4 = a ? (a[2] - a[1]) / 1000 : null; const di = dur(ina[k].audio);
    rows.push({ n: k + 1, mp3quran: d4 && +d4.toFixed(2), islamicNetwork: +di.toFixed(2), diff: d4 && +(di - d4).toFixed(2) });
  }
  out[s] = rows;
}
mkdirSync('docs/audio', { recursive: true });
writeFileSync('docs/audio/probe4.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
