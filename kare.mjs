import { bundle } from "@remotion/bundler"; import { openBrowser, renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs";
const [girdi, olcek, liste, tur = "jpeg"] = process.argv.slice(2); fs.mkdirSync("out", { recursive: true }); fs.mkdirSync("bos", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve(girdi), publicDir: path.resolve("bos") }); const k = liste.split(",").map(Number); const n = 3;
await Promise.all([...Array(n)].map(async (_, w) => { const b = await openBrowser("chrome"); const composition = await selectComposition({ serveUrl, id: "Film", puppeteerInstance: b });
  for (let i = w; i < k.length; i += n) await renderStill({ composition, serveUrl, frame: k[i], output: `out/${String(i).padStart(3, "0")}.${tur}`, imageFormat: tur, ...(tur === "jpeg" ? { jpegQuality: 88 } : {}), scale: Number(olcek), puppeteerInstance: b }); await b.close({ silent: true }); }));
process.exit(0);
