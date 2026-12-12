(() => {
const C = window.CLUB, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const T = {
 fr: { skip:"Aller au contenu", nCal:"Calendrier", nTeam:"Équipe", nNews:"Actualités", nClub:"Le club", nJoin:"S'inscrire",
  h1:"Le handball de Béni Saf", lead:"Le Raed Riadhi Béni Saf défend les couleurs de la ville. Suivez la saison 2026 / 2027 et venez nous soutenir.",
  seeCal:"Voir le calendrier", join:"Rejoindre le club", calTitle:"Saison 2026 / 2027", all:"Tous", home:"Domicile", away:"Extérieur",
  search:"Chercher un adversaire", teamTitle:"L'équipe", teamIntro:"Touchez un poste sur le terrain pour découvrir son rôle.",
  newsTitle:"Actualités", noNews:"Les nouvelles du club sont publiées sur notre page Facebook.", follow:"Suivre sur Facebook",
  clubTitle:"Le club", clubText:"Le R.R.B.S réunit les jeunes de Béni Saf autour du handball, avec discipline, respect et esprit d'équipe.",
  f1:"année de création", f2:"matchs cette saison", f3:"matchs à domicile", gym:"Salle Yousfi Said, Béni Saf.", mapLink:"Voir sur la carte",
  joinTitle:"Rejoindre le club", joinIntro:"Préparez votre demande, puis envoyez-la au club.", fName:"Nom complet", fAge:"Âge", fTel:"Téléphone", fPos:"Poste souhaité",
  fSend:"Préparer ma demande", any:"Je ne sais pas encore", openFb:"Ouvrir la page Facebook", waShare:"Partager par WhatsApp",
  copied:"Demande copiée. Collez-la dans un message au club : elle n'est pas encore envoyée.", copy:"Copiez ce texte et envoyez-le au club : il n'est pas encore envoyé.",
  rights:"R.R.B.S Handball Béni Saf. Site réalisé par Farouk.", next:"Prochain match", round:"Journée", tbc:"Date à confirmer", live:"Coup d'envoi passé, résultat à venir",
  rest:"R.R.B.S exempt", done:"Saison terminée", d:"jours", h:"heures", m:"min", s:"s", played:"joués", won:"victoires", drawn:"nuls", lost:"défaites",
  rankTitle:"Classement", rankNote:"Calculé à partir des résultats saisis. Les matchs entre les autres équipes sont ajoutés au fur et à mesure.", team:"Équipe", cols:["J","G","N","P","BP","BC","Diff","Pts"],
  cal:"Ajouter à mon agenda", none:"Aucun match ne correspond à cette recherche.", dom:"Domicile", ext:"Extérieur", noPlayers:"L'effectif sera bientôt présenté." },
 ar: { skip:"انتقل إلى المحتوى", nCal:"الرزنامة", nTeam:"الفريق", nNews:"الأخبار", nClub:"النادي", nJoin:"التسجيل",
  h1:"كرة اليد في بني صاف", lead:"الرائد الرياضي بني صاف يدافع عن ألوان المدينة. تابعوا موسم 2026 / 2027 وشجعونا.",
  seeCal:"عرض الرزنامة", join:"انضم إلى النادي", calTitle:"موسم 2026 / 2027", all:"الكل", home:"داخل الديار", away:"خارج الديار",
  search:"ابحث عن منافس", teamTitle:"الفريق", teamIntro:"اضغط على منصب في الملعب لمعرفة دوره.",
  newsTitle:"الأخبار", noNews:"تُنشر أخبار النادي على صفحتنا في فيسبوك.", follow:"تابعونا على فيسبوك",
  clubTitle:"النادي", clubText:"يجمع الرائد الرياضي شباب بني صاف حول كرة اليد بروح الانضباط والاحترام والعمل الجماعي.",
  f1:"سنة التأسيس", f2:"مباراة هذا الموسم", f3:"مباريات داخل الديار", gym:"قاعة يوسفي السعيد، بني صاف.", mapLink:"عرض على الخريطة",
  joinTitle:"انضم إلى النادي", joinIntro:"حضّر طلبك ثم أرسله إلى النادي.", fName:"الاسم الكامل", fAge:"العمر", fTel:"الهاتف", fPos:"المنصب المرغوب",
  fSend:"تحضير الطلب", any:"لم أقرر بعد", openFb:"فتح صفحة فيسبوك", waShare:"مشاركة عبر واتساب",
  copied:"تم نسخ الطلب. ألصقه في رسالة إلى النادي، فهو لم يُرسل بعد.", copy:"انسخ هذا النص وأرسله إلى النادي، فهو لم يُرسل بعد.",
  rights:"الرائد الرياضي بني صاف لكرة اليد. إنجاز فاروق.", next:"المباراة القادمة", round:"الجولة", tbc:"التاريخ يحدد لاحقا", live:"انطلقت المباراة، النتيجة لاحقا",
  rest:"الفريق معفى", done:"انتهى الموسم", d:"أيام", h:"ساعات", m:"دقائق", s:"ثوان", played:"لعبت", won:"فوز", drawn:"تعادل", lost:"خسارة",
  rankTitle:"الترتيب", rankNote:"يُحسب من النتائج المسجلة. تُضاف مباريات الفرق الأخرى تدريجيا.", team:"الفريق", cols:["ل","ف","ت","خ","له","عليه","فارق","نقاط"],
  cal:"أضف إلى التقويم", none:"لا توجد مباراة مطابقة.", dom:"داخل الديار", ext:"خارج الديار", noPlayers:"سيتم تقديم التشكيلة قريبا." }
};
const POS = {
 gb:{x:50,y:10,c:"GB",fr:["Gardien de but","Dernier rempart. Il arrête les tirs et lance les contre-attaques."],ar:["حارس المرمى","آخر خط دفاع، يتصدى للكرات ويطلق الهجمات المرتدة."]},
 ag:{x:8,y:24,c:"ALG",fr:["Ailier gauche","Rapide et adroit, il tire depuis des angles fermés."],ar:["الجناح الأيسر","سريع ودقيق، يسدد من زوايا ضيقة."]},
 ad:{x:92,y:24,c:"ALD",fr:["Ailier droit","Premier parti en contre-attaque, il finit sur le côté droit."],ar:["الجناح الأيمن","أول المنطلقين في المرتدات وينهي من الجهة اليمنى."]},
 pv:{x:50,y:41,c:"PIV",fr:["Pivot","Au cœur de la défense adverse, il bloque et ouvre des espaces."],ar:["لاعب الارتكاز","وسط دفاع المنافس، يحجز ويفتح المساحات."]},
 arg:{x:20,y:70,c:"ARG",fr:["Arrière gauche","Tireur puissant à longue distance."],ar:["الظهير الأيسر","مسدد قوي من بعيد."]},
 dc:{x:50,y:83,c:"DC",fr:["Demi-centre","Le meneur de jeu : il organise l'attaque."],ar:["صانع الألعاب","ينظم الهجوم ويوزع اللعب."]},
 ard:{x:80,y:70,c:"ARD",fr:["Arrière droit","Souvent gaucher, il tire à distance et décale son ailier."],ar:["الظهير الأيمن","غالبا أعسر، يسدد من بعيد ويمرر للجناح."]}
};
let lang = "fr", filter = "all", pos = "dc";
try { lang = localStorage.getItem("rrbs-lang") === "ar" ? "ar" : "fr"; } catch {}
const t = k => T[lang][k];
const when = d => new Date(d).toLocaleString(lang === "ar" ? "ar-DZ" : "fr-FR", { weekday:"long", day:"numeric", month:"long", hour:"2-digit", minute:"2-digit" });
const nextMatch = () => C.matchs.find(m => m.adv && !m.score);
const lg = n => C.logos[n] ? `<img class="tl" src="${C.logos[n]}" alt="" loading="lazy">` : `<span class="tl ph">${esc(n).slice(0,1)}</span>`;
const sides = m => m.dom ? ["R.R.B.S", m.adv] : [m.adv, "R.R.B.S"];

function board() {
  const m = nextMatch();
  if (!m) { $("#next").innerHTML = `<p class="meta">${t("done")}</p>`; return; }
  const [a, b] = sides(m);
  $("#next").innerHTML = `<p class="meta">${t("next")}, ${t("round")} ${m.j}, ${t(m.dom ? "dom" : "ext")}</p>
   <div class="versus"><span>${lg(a)}<bdi>${esc(a)}</bdi></span><em>VS</em><span>${lg(b)}<bdi>${esc(b)}</bdi></span></div><div id="count"></div>`;
  tick();
}
function tick() {
  const m = nextMatch(), el = $("#count"); if (!m || !el) return;
  if (!m.date) { el.textContent = t("tbc"); return; }
  let s = Math.floor((new Date(m.date) - Date.now()) / 1000);
  if (s <= 0) { el.textContent = t("live"); return; }
  const parts = [[Math.floor(s / 86400), "d"], [Math.floor(s / 3600) % 24, "h"], [Math.floor(s / 60) % 60, "m"], [s % 60, "s"]];
  el.innerHTML = `<p>${when(m.date)}</p><div class="clock">${parts.map(([v, k]) => `<div>${String(v).padStart(2, "0")}<small>${t(k)}</small></div>`).join("")}</div>`;
}
function fixtures() {
  const q = $("#search").value.toLowerCase().replace(/[.\s]/g, "");
  const list = C.matchs.filter(m => (filter === "all" || (m.adv && m.dom === (filter === "home")))
    && (!q || (m.adv || "").toLowerCase().replace(/[.\s]/g, "").includes(q)));
  $("#fixtures").innerHTML = list.map(m => {
    if (!m.adv) return `<li class="fx rest"><span class="j">J${m.j}</span><span class="t">${t("rest")}</span></li>`;
    const [a, b] = sides(m), sc = m.score && (m.dom ? m.score : [m.score[1], m.score[0]]);
    return `<li class="fx ${m.dom ? "home" : ""}"><span class="j">J${m.j}</span>
      <span class="t">${lg(a)}<bdi>${esc(a)}</bdi> – <bdi>${esc(b)}</bdi>${lg(b)}<small>${m.date ? when(m.date) : m.score ? "" : t("tbc")}</small></span>
      <span class="tag">${t(m.dom ? "dom" : "ext")}</span>
      ${sc ? `<span class="score">${+sc[0]} – ${+sc[1]}</span>` : m.date ? `<button type="button" class="ics" data-j="${m.j}">${t("cal")}</button>` : ""}</li>`;
  }).join("") || `<li class="empty">${t("none")}</li>`;
  const p = C.matchs.filter(m => m.score), n = f => p.filter(m => f(m.score[0] - m.score[1])).length;
  $("#stats").innerHTML = p.length ? [[p.length, "played"], [n(d => d > 0), "won"], [n(d => d === 0), "drawn"], [n(d => d < 0), "lost"]].map(([v, k]) => `<span><b>${v}</b>${t(k)}</span>`).join("") : "";
}
function rank() {
  const P = C.points, R = {}, row = n => R[n] ??= { n, j:0, g:0, e:0, p:0, bp:0, bc:0, pts:0 };
  C.matchs.filter(m => m.adv).forEach(m => row("R.R.B.S") && row(m.adv));
  const add = (a, b, [x, y]) => { [[a, x, y], [b, y, x]].forEach(([n, f, c]) => { const r = row(n);
    r.j++; r.bp += f; r.bc += c; if (f > c) { r.g++; r.pts += P.v; } else if (f === c) { r.e++; r.pts += P.n; } else { r.p++; r.pts += P.d; } }); };
  C.matchs.filter(m => m.adv && m.score).forEach(m => add(...sides(m), m.dom ? m.score : [m.score[1], m.score[0]]));
  C.autres.forEach(m => add(m.a, m.b, m.score));
  const rows = Object.values(R).sort((x, y) => y.pts - x.pts || (y.bp - y.bc) - (x.bp - x.bc) || y.bp - x.bp);
  $("#rank").innerHTML = `<thead><tr><th>#</th><th>${t("team")}</th>${t("cols").map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>` +
    rows.map((r, i) => `<tr class="${r.n === "R.R.B.S" ? "us" : ""}"><td>${i + 1}</td><th scope="row">${lg(r.n)}<bdi>${esc(r.n)}</bdi></th><td>${r.j}</td><td>${r.g}</td><td>${r.e}</td><td>${r.p}</td><td>${r.bp}</td><td>${r.bc}</td><td>${r.bp - r.bc > 0 ? "+" : ""}${r.bp - r.bc}</td><td><b>${r.pts}</b></td></tr>`).join("") + "</tbody>";
}
function ics(j) {
  const m = C.matchs.find(x => x.j === j), f = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = new Date(m.date), [a, b] = sides(m);
  const body = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RRBS//FR","BEGIN:VEVENT",`UID:rrbs-j${j}-2026`,`DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(start)}`,`DTEND:${f(new Date(+start + 54e5))}`,`SUMMARY:${a} - ${b}`,m.dom ? `LOCATION:${C.salle.replace(/,/g, "\\,")}` : "","END:VEVENT","END:VCALENDAR"].filter(Boolean).join("\r\n");
  const l = document.createElement("a");
  l.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); l.download = `rrbs-j${j}.ics`; l.click();
  setTimeout(() => URL.revokeObjectURL(l.href), 1000);
}
function team() {
  $("#half").innerHTML = `<svg viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M165 0V-8H235V0M65 0A100 100 0 0 0 165 100H235A100 100 0 0 0 335 0"/><path stroke-dasharray="10 8" d="M15 0A150 150 0 0 0 165 150H235A150 150 0 0 0 385 0"/><path d="M190 116H210"/></svg>` +
    Object.entries(POS).map(([k, p]) => `<button type="button" class="pos" data-p="${k}" style="left:${p.x}%;top:${p.y}%" aria-pressed="${k === pos}" aria-label="${p[lang][0]}">${p.c}</button>`).join("");
  role();
  $("#players").innerHTML = C.joueurs.map(p => `<article class="card">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : ""}<b>${esc(p.num)}</b><h3>${esc(p.nom)}</h3><p>${POS[p.poste]?.[lang][0] || ""}</p></article>`).join("")
    || `<p>${t("noPlayers")}</p>`;
}
function role() {
  $$(".pos").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === pos));
  $("#role").innerHTML = `<h3>${POS[pos][lang][0]}</h3><p>${POS[pos][lang][1]}</p>`;
}
function news() {
  $("#news").innerHTML = C.actus.map(a => `<article><small>${esc(a.date)}</small><h3>${esc(a.titre)}</h3><p>${esc(a.texte)}</p>${a.lien ? `<a href="${esc(a.lien)}" target="_blank" rel="noopener">Facebook</a>` : ""}</article>`).join("")
    || `<div class="empty"><p>${t("noNews")}</p><div class="actions"><a class="btn solid" href="${C.facebook}" target="_blank" rel="noopener">${t("follow")}</a></div></div>`;
  $("#gallery").innerHTML = C.galerie.map(g => `<button type="button"><img src="${esc(g.src)}" alt="${esc(g.legende)}" loading="lazy"></button>`).join("");
}
function render() {
  const h = document.documentElement; h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
  $("#lang").textContent = lang === "fr" ? "العربية" : "Français";
  $("#search").placeholder = t("search"); $("#search").setAttribute("aria-label", t("search"));
  $("#poste").innerHTML = `<option value="">${t("any")}</option>` + Object.entries(POS).map(([k, p]) => `<option value="${k}">${p[lang][0]}</option>`).join("");
  $("#sent").hidden = true;
  board(); fixtures(); rank(); team(); news();
}

$("#lang").onclick = () => { lang = lang === "fr" ? "ar" : "fr"; try { localStorage.setItem("rrbs-lang", lang); } catch {} render(); };
const menu = open => { $("#menu").classList.toggle("open", open); $("#burger").setAttribute("aria-expanded", open); };
$("#burger").onclick = () => menu(!$("#menu").classList.contains("open"));
$("#menu").onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
$("#filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; filter = b.dataset.f;
  $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b)); fixtures(); };
$("#search").oninput = fixtures;
$("#fixtures").onclick = e => { const b = e.target.closest(".ics"); if (b) ics(+b.dataset.j); };
$("#half").onclick = e => { const b = e.target.closest(".pos"); if (b) { pos = b.dataset.p; role(); } };
$("#gallery").onclick = e => { const i = e.target.closest("button")?.querySelector("img"); if (!i) return;
  const big = $("#lightbox img"); big.src = i.src; big.alt = i.alt; $("#lightbox").showModal(); };
$("#form").onsubmit = async e => {
  e.preventDefault();
  const d = new FormData(e.target), p = POS[d.get("poste")]?.[lang][0] || t("any");
  const text = [`${t("joinTitle")} R.R.B.S`, `${t("fName")}: ${d.get("nom")}`, `${t("fAge")}: ${d.get("age")}`, `${t("fTel")}: ${d.get("tel")}`, `${t("fPos")}: ${p}`].join("\n");
  $("#msg").value = text; $("#wa").href = "https://wa.me/?text=" + encodeURIComponent(text); $("#sent").hidden = false;
  try { await navigator.clipboard.writeText(text); $("#sentMsg").textContent = t("copied"); }
  catch { $("#sentMsg").textContent = t("copy"); $("#msg").select(); }
};
$$(".fb").forEach(a => a.href = C.facebook);
$("#map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.salle);

$("#ticker").innerHTML = [...new Set(C.matchs.map(m => m.adv).filter(Boolean))].map(n => `<span>R.R.B.S × ${esc(n)}</span>`).join("").repeat(2);
addEventListener("scroll", () => { $(".progress").style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`; }, { passive: true });
if (!calm) {
  $("#next").onpointermove = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); };
  $("#players").onpointermove = e => { const c = e.target.closest(".card"); if (!c) return; const r = c.getBoundingClientRect();
    c.style.transform = `perspective(600px) rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 10}deg)`; };
  $("#players").addEventListener("pointerout", e => { const c = e.target.closest(".card"); if (c) c.style.transform = ""; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
    const to = +e.target.dataset.to, from = to > 2000 ? to - 30 : 0, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 900); e.target.textContent = Math.round(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); }), { threshold: .6 });
  $$(".count").forEach(e => io.observe(e));
}
render(); setInterval(tick, 1000);
})();
