// Builds docs/ from text.mjs and style.css: node site/build.mjs
import fs from "node:fs"; import path from "node:path"; import { id, en } from "./text.mjs"; import * as priv from "./privacy.mjs";
const root = path.resolve(import.meta.dirname, ".."), docs = path.join(root, "docs");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "site/config.json")));
const site = `https://${cfg.user}.github.io/jammeja/`, repo = `https://github.com/${cfg.user}/jammeja`;
const apk = `${repo}/releases/latest/download/JamMeja.apk`;
const fill = (s, t) => s.replaceAll("{v}", cfg.version).replaceAll("{mb}", t.lang === "id" ? cfg.mb.replace(".", ",") : cfg.mb).replaceAll("{sha}", cfg.sha256);
const esc = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const css = fs.readFileSync(path.join(root, "site/style.css"), "utf8");
const write = (p, s) => { p = path.join(docs, p); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
write("style.css", css);

const head = (t, up, p, title, desc, alt, extra = "") => `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site}${p}">
<link rel="alternate" hreflang="id" href="${site}${alt.id}">
<link rel="alternate" hreflang="en" href="${site}${alt.en}">
<link rel="alternate" hreflang="x-default" href="${site}${alt.en}">
<meta property="og:type" content="website"><meta property="og:site_name" content="JamMeja"><meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${site}${p}"><meta property="og:image" content="${site}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b0c0d">
${cfg.searchConsole ? `<meta name="google-site-verification" content="${cfg.searchConsole}">\n` : ""}<link rel="icon" href="${up}icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}icon-192.png">
<link rel="preload" href="${up}fonts/barlow-semi-condensed-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
${extra}</head>
<body>
`;
const foot = (t, up) => `<footer><b>JamMeja</b><a href="${up}${t.privacy}">${t.footPrivacy}</a><a href="${repo}/issues">${t.footIssue}</a><a href="https://open-meteo.com/">${t.footSource}</a></footer>
</body>
</html>
`;
const shot = (up, t, n, alt, w = 1600, h = 960, lazy = true) => `<div class="shot"><img src="${up}img/${n}${t.lang === "en" ? "-en" : ""}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}></div>`;

for (const t of [id, en]) {
  const up = t.path ? "../" : "", F = s => fill(s, t);
  const ld = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "JamMeja", operatingSystem: "Android 10+", applicationCategory: "UtilitiesApplication",
    description: t.desc, softwareVersion: cfg.version, downloadUrl: apk, url: site + t.path, image: site + "og.png", inLanguage: ["id", "en"], offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" } };
  write(t.path + "index.html", head(t, up, t.path, t.title, t.desc, { id: "", en: "en/" }, `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`) + `<a class="skip" href="#isi">${t.skip}</a>
<div class="hero">
<header class="top"><a class="brand" href="${up}${t.path}">JamMeja</a><nav><a href="#pasang">${t.navInstall}</a><a href="#tanya">${t.navFaq}</a><a class="keep" href="${up}${t.other}" lang="${t.lang === "id" ? "en" : "id"}" hreflang="${t.lang === "id" ? "en" : "id"}">${t.otherLang}</a></nav></header>
<div class="stand" aria-hidden="true"><div class="date" id="date">&nbsp;</div><div class="time" id="time"><i>1</i><i>0</i><i>:</i><i>0</i><i>8</i></div></div>
<div class="offer"><div><h1>${t.h1}</h1><p>${t.sub}</p></div>
<div class="get"><div><a class="btn" href="${apk}">${t.btn}</a><small class="meta">${F(t.meta)}</small><small class="meta scan">${t.qr}</small></div><div class="qr"><img src="${up}img/qr.svg" width="126" height="126" alt=""></div></div></div>
</div>
<main id="isi">
<section class="part duo flip"><div><h2>${t.deskH}</h2><p class="lead">${t.deskP}</p></div>${shot(up, t, "jam", t.deskAlt)}</section>
<section class="part"><h2>${t.themesH}</h2><p class="lead">${t.themesP}</p><ul class="themes">${t.themes.map(([n, a, b]) => `<li>${shot(up, t, n, a)}<h3>${a}</h3><p>${b}</p></li>`).join("")}</ul></section>
<section class="part duo"><div><h2>${t.nightH}</h2><p class="lead">${t.nightP}</p></div>${shot(up, t, "malam", t.nightAlt)}</section>
<section class="part white duo flip"><div><h2>${t.alarmH}</h2><p class="lead">${t.alarmP}</p></div>${shot(up, t, "alarm", t.alarmAlt)}</section>
<section class="part duo"><div><h2>${t.timerH}</h2><p class="lead">${t.timerP}</p></div>${shot(up, t, "timer", t.timerAlt)}</section>
<section class="part duo flip"><div><h2>${t.prayerH}</h2><p class="lead">${t.prayerP}</p></div>${shot(up, t, "sholat", t.prayerAlt)}</section>
<section class="part"><h2>${t.factsH}</h2><dl class="facts">${t.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>
<section class="part" id="pasang"><h2>${t.instH}</h2><ol class="steps">${t.steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol><a class="btn" href="${apk}">${t.btn}</a></section>
<section class="part ask" id="tanya"><h2>${t.faqH}</h2><div class="faq">${t.faq.map(([a, b]) => `<details><summary>${a}</summary><p>${F(b)}</p></details>`).join("")}</div></section>
</main>
<script>
(function(){var d=document.getElementById("date"),c=document.getElementById("time").children;
function tick(){var n=new Date,h=n.getHours(),m=n.getMinutes(),s=(h<10?"0":"")+h+":"+(m<10?"0":"")+m;
for(var i=0;i<5;i++)c[i].textContent=s[i];
d.textContent=n.toLocaleDateString("${t.lang === "id" ? "id-ID" : "en-GB"}",{weekday:"long",day:"numeric",month:"long"});
d.className="date"+(n.getDay()%6?"":" red");setTimeout(tick,60050-n%60000)}
tick();document.addEventListener("visibilitychange",function(){if(!document.hidden)tick()})})();
</script>
` + foot(t, up));
}
for (const t of [id, en]) {
  const q = priv[t.lang], up = "../".repeat(t.privacy.split("/").length - 1), o = t.lang === "id" ? en : id;
  write(t.privacy + "index.html", head(t, up, t.privacy, q.title, q.desc, { id: "privasi/", en: "en/privacy/" }) + `<header class="top"><a class="brand" href="${up}${t.path}">JamMeja</a><nav><a class="keep" href="${up}${o.privacy}" lang="${o.lang}" hreflang="${o.lang}">${t.otherLang}</a></nav></header>
<main class="doc"><h1>${q.h1}</h1><p>${q.date}</p>${q.body.replaceAll("{repo}", repo)}</main>
` + foot(t, up));
}
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "en/", "privasi/", "en/privacy/"].map(p => `<url><loc>${site}${p}</loc></url>`).join("")}</urlset>\n`);
// The app's updater reads this. Written only once a real APK has been hashed into config.json.
if (/^[0-9a-f]{64}$/.test(cfg.sha256)) write("latest.json", JSON.stringify({ versionCode: cfg.versionCode, versionName: cfg.version, minSdk: 29, size: cfg.size, sha256: cfg.sha256, url: `${repo}/releases/download/v${cfg.version}/JamMeja.apk`, notes: cfg.notes }, null, 2) + "\n");
console.log("built for", site);
