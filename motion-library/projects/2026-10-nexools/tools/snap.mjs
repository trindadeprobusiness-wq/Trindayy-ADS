// Prévia rápida: abre a composição e salva quadros em tempos escolhidos (sem renderizar o vídeo).
// uso: node tools/snap.mjs <buildDir> <outDir> <chrome> t1 t2 ...
import puppeteer from "/home/user/Trindayy-ADS/motion-library/engine/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
const [dir, out, exe, ...ts] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: exe, args: ["--no-sandbox", "--allow-file-access-from-files"] });
const p = await b.newPage();
await p.setViewport({ width: 1080, height: 1920 });
const errs = [];
p.on("pageerror", (e) => errs.push(String(e)));
await p.goto("file://" + dir + "/index.html", { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 800));
for (const t of ts) {
  await p.evaluate((t) => { window.__timelines.main.seek(+t, false); }, t);
  await new Promise((r) => setTimeout(r, 60));
  await p.screenshot({ path: `${out}/t${String(t).padStart(6, "0")}.jpg`, type: "jpeg", quality: 70 });
}
console.log(JSON.stringify({ errs }));
await b.close();
