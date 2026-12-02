(async () => {
"use strict";
const TOOL_B64 = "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";
const ID = "fz-abs-overlay";
let helper = null;
if (document.getElementById(ID)) return;
const css = "#" + ID + "{position:fixed;inset:0;z-index:2147483647;background:rgba(20,26,36,.45);display:flex;align-items:center;justify-content:center;font:14px/1.45 'Segoe UI',Arial,sans-serif;color:#18202c}" +
"#" + ID + " .box{background:#fff;border-radius:10px;padding:20px 22px;width:min(420px,92vw);box-shadow:0 12px 40px rgba(0,0,0,.25);display:grid;gap:14px}" +
"#" + ID + " h2{margin:0;font-size:17px}" +
"#" + ID + " label{display:grid;gap:4px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#5f6b7c}" +
"#" + ID + " select,#" + ID + " input{font:inherit;font-size:14px;padding:6px 8px;border:1px solid #8d98a8;border-radius:5px;text-transform:none;letter-spacing:0;color:#18202c;font-weight:400}" +
"#" + ID + " .row{display:flex;gap:10px;justify-content:flex-end}" +
"#" + ID + " button{font:inherit;font-weight:700;padding:8px 16px;border-radius:5px;border:1px solid #1f4f9e;background:#1f4f9e;color:#fff;cursor:pointer}" +
"#" + ID + " button.sec{background:#fff;color:#1f4f9e}" +
"#" + ID + " .msg{font-size:13px;color:#5f6b7c;margin:0}" +
"#" + ID + " .err{color:#b3261e;font-weight:700}";
const ov = document.createElement("div");
ov.id = ID;
ov.innerHTML = "<style>" + css + "</style><div class='box'><h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.9</span></h2><p class='msg' id='fz-msg'>Verbinde mit dem Klassenbuch …</p></div>";
document.body.appendChild(ov);
const box = ov.querySelector(".box");
const close = () => { ov.remove(); if (helper) helper.remove(); };
const fail = (text) => {
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.9</span></h2><p class='msg err'></p><div class='row'><button type='button' class='sec'>Schließen</button></div>";
box.querySelector(".err").textContent = text;
box.querySelector("button").onclick = close;
};
ov.addEventListener("click", e => { if (e.target === ov) close(); });
if (!/(^|\.)webuntis\.com$/i.test(location.hostname)) {
fail("Bitte das Lesezeichen in einem Tab anklicken, in dem WebUntis geöffnet und angemeldet ist.");
return;
}
const readForm = (d, form, mkFd) => {
const kl = d.getElementById("classregReportForm.idklasseId");
const classes = kl ? [...kl.options].filter(o => o.value && o.value !== "-1").map(o => ({ id: o.value, name: o.text.trim() })) : [];
let ranges = [];
try {
const props = [...d.querySelectorAll("[data-dojo-props]")].map(e => e.getAttribute("data-dojo-props")).find(v => v && v.includes("dateRangeOptions"));
ranges = JSON.parse(props.match(/"dateRangeOptions"\s*:\s*(\[[^\[\]]*\])/)[1]);
} catch (e) { ranges = []; }
return {
classes, mkFd,
pick: ranges.filter(r => r.type === "SCHOOLYEAR" || r.type === "CURRENT_SCHOOLYEAR"),
cur: ranges.find(r => r.type === "CURRENT_SCHOOLYEAR"),
date: (ranges.find(r => r.type === "CURRENT_DATE") || {}).startDate,
csrf: (form.querySelector("input[name=_csrf]") || {}).value,
sel: kl && kl.value !== "-1" ? kl.value : ""
};
};
const fetchForm = async () => {
const html = await (await fetch(location.origin + "/WebUntis/classregreportsform.do", { credentials: "include" })).text();
const d = new DOMParser().parseFromString(html, "text/html");
const c = d.querySelector("input[name=_csrf]");
if (!c || !c.form || !d.getElementById("classregReportForm.idklasseId")) return null;
return readForm(d, c.form, () => new FormData(c.form));
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
let home = null;
try { home = await fetchForm(); } catch (e) { home = null; }
if (!home) {
const findForm = (win) => {
try {
const d = win.document;
const csrf = d.querySelector("input[name=_csrf]");
const kl = d.getElementById("classregReportForm.idklasseId");
if (csrf && kl && csrf.form) return { win, d, form: csrf.form, kl };
} catch (e) {  }
for (let i = 0; i < win.frames.length; i++) { const r = findForm(win.frames[i]); if (r) return r; }
return null;
};
let ctx = findForm(window);
if (!ctx) {
helper = document.createElement("iframe");
helper.style.cssText = "position:fixed;width:1200px;height:800px;left:-3000px;top:0;border:0;visibility:hidden";
helper.src = location.origin + "/class-register-reports";
document.body.appendChild(helper);
for (let i = 0; i < 60 && !ctx; i++) { await sleep(500); ctx = helper.contentWindow && findForm(helper.contentWindow); }
} else {
for (let i = 0; i < 20 && ctx.d.readyState !== "complete"; i++) await sleep(250);
}
if (!ctx) { fail("Die Berichte-Seite des Klassenbuchs ließ sich nicht laden. Bist du in WebUntis angemeldet? Alternativ: Klassenbuch → Berichte öffnen und das Lesezeichen erneut anklicken."); return; }
home = readForm(ctx.d, ctx.form, () => new ctx.win.FormData(ctx.form));
}
if (!home.classes.length || !home.pick.length || !home.cur) { fail("Klassen oder Zeiträume wurden im Berichtsformular nicht gefunden. Bist du in WebUntis angemeldet? Möglicherweise hat sich WebUntis geändert."); return; }
let years = [];
try {
const tok = await (await fetch(location.origin + "/WebUntis/api/token/new", { credentials: "include" })).text();
const ys = await (await fetch(location.origin + "/WebUntis/api/rest/view/v1/schoolyears", { credentials: "include", headers: { Authorization: "Bearer " + tok } })).json();
years = ys.map(y => ({ id: y.id, name: String(y.name), start: +String(y.dateRange.start).replace(/-/g, ""), end: +String(y.dateRange.end).replace(/-/g, "") }))
.filter(y => y.id && y.start && /^\d{4}/.test(y.name)).sort((a, b) => b.start - a.start);
} catch (e) { years = []; }
let homeYear = years.find(y => y.start <= home.cur.startDate && home.cur.startDate <= y.end);
if (!homeYear) {
const s0 = Math.floor(home.cur.startDate / 10000);
homeYear = { id: 0, name: s0 + "/" + (s0 + 1), start: home.cur.startDate, end: home.cur.endDate };
years = [homeYear];
}
const short = y => { const m = y.name.match(/^(\d{4})\D+(\d{2,4})/); return m ? m[1] + "/" + m[2].slice(-2) : y.name; };
const yearOf = y => +y.name.slice(0, 4);
const parseYear = v => {
v = String(v).trim().replace(/\s+/g, "");
let m = v.match(/^(\d{4})(?:[\/\-](\d{2}|\d{4}))?$/);
if (m) return m[2] && +m[2].slice(-2) !== (+m[1] + 1) % 100 ? NaN : +m[1];
m = v.match(/^(\d{2})[\/\-](\d{2})$/);
if (m) return +m[2] !== (+m[1] + 1) % 100 ? NaN : 2000 + +m[1];
return NaN;
};
const cal = async (method, params) => {
const r = await fetch(location.origin + "/WebUntis/jsonrpc_web/jsonCalendarService", {
method: "POST", credentials: "include",
headers: { "Content-Type": "application/json", "X-CSRF-TOKEN": home.csrf, "X-Requested-With": "XMLHttpRequest" },
body: JSON.stringify({ id: 1, method, params, jsonrpc: "2.0" })
});
const j = await r.json();
if (!r.ok || j.error) throw new Error("WebUntis hat den Wechsel des Schuljahres abgelehnt.");
};
const switchTo = async y => { await cal("setSchoolyear", [y.id]); await cal("setDate", [y.start]); };
const restore = async () => { try { await cal("setSchoolyear", [homeYear.id]); await cal("setDate", [home.date || homeYear.start]); } catch (e) {  } };
const cache = {};
const loadYear = async y => {
if (y === homeYear) return home;
if (cache[y.id]) return cache[y.id];
await switchTo(y);
try {
const data = await fetchForm();
if (!data) throw new Error("Das Berichtsformular für " + short(y) + " ließ sich nicht laden.");
if (!data.cur || data.cur.startDate < y.start || data.cur.startDate > y.end) throw new Error("WebUntis hat nicht auf das Schuljahr " + short(y) + " umgestellt.");
if (!data.classes.length) throw new Error("Im Schuljahr " + short(y) + " gibt es in WebUntis keine Klassen.");
return (cache[y.id] = data);
} finally { await restore(); }
};
const today = +new Date().toISOString().slice(0, 10).replace(/-/g, "");
const label = r => r.type === "CURRENT_SCHOOLYEAR" ? "Ganzes Schuljahr" : r.name.trim();
const fmt = n => String(n).replace(/^(\d{4})(\d{2})(\d{2})$/, "$3.$2.$1");
let lastCls = "", lastName = "";
try { lastCls = localStorage.getItem("fz-abs-klasse") || ""; lastName = localStorage.getItem("fz-abs-klasse-name") || ""; } catch (e) {}
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.9</span></h2>" +
"<label>Schuljahr<input id='fz-sy' list='fz-sy-list' autocomplete='off' placeholder='z. B. 2024/25' value='" + short(homeYear) + "'></label>" +
"<datalist id='fz-sy-list'>" + years.map(y => "<option value='" + short(y) + "'>").join("") + "</datalist>" +
"<label>Klasse<select id='fz-cls'></select></label>" +
"<label>Zeitraum<select id='fz-rng'></select></label>" +
"<p class='msg' id='fz-msg'></p>" +
"<div class='row'><button type='button' class='sec' id='fz-cancel'>Abbrechen</button><button type='button' id='fz-go'>Übersicht erstellen</button></div>";
const syIn = box.querySelector("#fz-sy"), clsSel = box.querySelector("#fz-cls"), rngSel = box.querySelector("#fz-rng");
const goBtn = box.querySelector("#fz-go"), msg0 = box.querySelector("#fz-msg");
const INFO = "Die Übersicht öffnet sich in einem neuen Tab. Die Daten bleiben in deinem Browser.";
const say = (t, err) => { msg0.className = err ? "msg err" : "msg"; msg0.textContent = t; };
const lock = on => { clsSel.disabled = rngSel.disabled = goBtn.disabled = on; goBtn.style.opacity = on ? ".5" : ""; };
let data = home, year = homeYear;
const fill = () => {
const isHome = year === homeYear;
const byName = data.classes.find(c => c.name === lastName);
const def = (data.classes.find(c => c.id === lastCls) || byName || data.classes.find(c => isHome && c.id === data.sel) || {}).id || "";
clsSel.innerHTML = (def ? "" : "<option value=''>– bitte wählen –</option>") +
data.classes.map(c => "<option value='" + c.id + "'" + (c.id === def ? " selected" : "") + ">" + c.name + "</option>").join("");
let defR = isHome ? data.pick.findIndex(r => r.type === "SCHOOLYEAR" && r.startDate <= today && today <= r.endDate) : -1;
if (defR < 0) defR = data.pick.findIndex(r => r.type === "CURRENT_SCHOOLYEAR");
rngSel.innerHTML = data.pick.map((r, i) => "<option value='" + i + "'" + (i === defR ? " selected" : "") + ">" + label(r) + " (" + fmt(r.startDate) + " – " + fmt(r.endDate) + ")</option>").join("");
};
fill(); say(INFO);
let ticket = 0, pending = null;
const onYear = async () => {
const t = ++ticket;
const n = parseYear(syIn.value);
if (isNaN(n)) { lock(true); say("Bitte das Schuljahr so angeben: 2024/25.", true); return; }
const y = years.find(x => yearOf(x) === n);
if (!y) {
lock(true);
const lo = years[years.length - 1], hi = years[0];
say("Das Schuljahr " + n + "/" + String(n + 1).slice(-2) + " ist in WebUntis nicht vorhanden. " +
(years.length > 1 ? "Verfügbar sind die Schuljahre " + short(lo) + " bis " + short(hi) + "." : "Die Liste der Schuljahre ließ sich nicht lesen; möglich ist nur " + short(homeYear) + "."), true);
return;
}
syIn.value = short(y);
if ((y === year && !goBtn.disabled) || y === pending) { if (y === pending) ticket--; return; }
pending = y;
lock(true); say("Schuljahr " + short(y) + " wird geladen …");
try {
const d = await loadYear(y);
if (t !== ticket) return;
data = d; year = y; fill(); lock(false); say(INFO);
} catch (e) { if (t === ticket) say(e.message, true); }
finally { if (pending === y) pending = null; }
};
let prev = syIn.value;
syIn.addEventListener("focus", () => { prev = syIn.value; syIn.placeholder = prev; syIn.value = ""; });
syIn.addEventListener("blur", () => { if (!syIn.value.trim()) syIn.value = prev; syIn.placeholder = "z. B. 2024/25"; onYear(); });
syIn.addEventListener("change", onYear);
syIn.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); syIn.blur(); } });
box.querySelector("#fz-cancel").onclick = close;
clsSel.focus();
goBtn.onclick = async () => {
const msg = msg0;
const clsId = clsSel.value;
if (!clsId) { say("Bitte eine Klasse wählen.", true); return; }
const rng = data.pick[+rngSel.value];
const ctxData = data, ctxYear = year;
try { localStorage.setItem("fz-abs-klasse", clsId); localStorage.setItem("fz-abs-klasse-name", (data.classes.find(c => c.id === clsId) || {}).name || ""); } catch (e) {}
const out = window.open("", "_blank");
if (!out) { say("Der Browser hat den neuen Tab blockiert. Bitte Pop-ups für WebUntis erlauben und erneut versuchen.", true); return; }
out.document.write("<title>Fehlzeiten werden geladen</title><p style='font:16px Segoe UI,Arial,sans-serif;padding:24px'>Fehlzeiten werden aus WebUntis geladen …</p>");
say("Bericht wird abgerufen …");
lock(true); syIn.disabled = true;
const other = ctxYear !== homeYear;
try {
if (other) await switchTo(ctxYear);
const base = location.origin + "/WebUntis/reports.do?";
const getReport = async (name, r) => {
const p = new URLSearchParams(ctxData.mkFd());
const set = {
name, format: "csv",
klasseOrStudentgroupId: clsId, studentId: "-1",
selectedDateRange: JSON.stringify(r),
withAbsences: "true", withLateness: "true",
allStudents: "true", absStudGroup: "1", studExcuseStatusId: "-1",
rpt_sd: r.startDate, rpt_ed: r.endDate, rpt_syid: r.id, rpt_drdtype: r.type
};
for (const k in set) p.set(k, set[k]);
p.delete("excludeNotCountingAbsences");
let job = null;
for (let i = 0; i < 60 && !job; i++) {
const r2 = await fetch(base + p.toString(), { credentials: "include" });
let j = {};
try { j = await r2.json(); } catch (e) { j = {}; }
if (j.data) { job = j.data; break; }
const busy = (j.errors || []).some(x => String(x.code) === "4");
if (!busy) throw new Error("WebUntis hat den Bericht nicht erzeugt" + (j.errors && j.errors[0] && j.errors[0].title ? ": " + j.errors[0].title : "."));
msg.textContent = "WebUntis erstellt noch einen anderen Bericht, bitte warten …";
await sleep(1500);
}
if (!job || job.error) throw new Error("WebUntis hat den Bericht nicht erzeugt.");
let url = job.finished && job.reportParams ? base + job.reportParams : "";
const t0 = Date.now();
for (let i = 0; i < 160 && !url; i++) {
await sleep(1500);
msg.textContent = "WebUntis erstellt den Bericht … " + Math.round((Date.now() - t0) / 1000) + " s";
let pd = {};
try { pd = (await (await fetch(location.origin + "/WebUntis/api/polling/REPORT", { credentials: "include" })).json()).data || {}; } catch (e) { pd = {}; }
const mine = (pd.pollingJobs || []).find(x => x.data && x.data.reportName === job.reportName);
if (mine && mine.hasJobError) throw new Error("WebUntis konnte den Bericht nicht erstellen.");
if (mine && mine.isJobFinished && mine.data.reportParams) url = base + "msgId=" + mine.data.messageId + "&" + mine.data.reportParams;
else if (!mine && pd.hasRunningJobs === false && i >= 3) throw new Error("WebUntis hat den Bericht nicht fertiggestellt. Bitte noch einmal versuchen.");
}
if (!url) throw new Error("WebUntis braucht für den Bericht zu lange. Bitte einen kürzeren Zeitraum wählen (z. B. ein Halbjahr).");
const fr = await fetch(url, { credentials: "include" });
const buf = await fr.arrayBuffer();
let text;
try { text = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch (e) { text = new TextDecoder("windows-1252").decode(buf); }
return { text, fr };
};
const { text, fr } = await getReport("AbsencePerStudent", rng);
if (!/^\uFEFF?Sch/.test(text)) throw new Error("Die Antwort von WebUntis war kein Fehlzeitenbericht.");
let lessons = null;
try {
msg.textContent = "Unterrichtsstunden werden abgerufen …";
const d0 = new Date(), today = d0.getFullYear() * 10000 + (d0.getMonth() + 1) * 100 + d0.getDate();
const endP = Math.min(rng.endDate, today);
if (endP >= rng.startDate) {
const rP = { name: "", id: -1, type: "CUSTOM", restrictToSchoolyear: true, startDate: rng.startDate, endDate: endP };
let wt;
try { wt = (await getReport("AbsenceWeekOverview", rP)).text; } catch (e) { await sleep(1500); wt = (await getReport("AbsenceWeekOverview", rP)).text; }
const rows = wt.split(/\r?\n/).map(l => l.split("\t"));
const head = rows.find(f => f.includes("Unterrichtsminuten"));
if (head) {
const iL = head.indexOf("Unterrichtsstunden"), iM = head.indexOf("Unterrichtsminuten");
const hm = v => { const m = String(v || "").match(/^(\d+):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : NaN; };
const byId = {}, byName = {};
let cur = null;
for (const f of rows) {
if (f === head || /^\d{8}$/.test(f[0] || "")) continue;
if (f[0] && f[1] && !f[iL]) { cur = { name: f[0].trim(), id: f[1].trim() }; continue; }
if (cur && /^\d+$/.test((f[iL] || "").trim()) && !isNaN(hm(f[iM]))) {
const v = { lessons: +f[iL], minutes: hm(f[iM]) };
byId[cur.id] = v; byName[cur.name] = v; cur = null;
}
}
const fmt8 = n => String(n).replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
if (Object.keys(byId).length) lessons = { from: fmt8(rng.startDate), to: fmt8(endP), byId, byName };
try {
msg.textContent = "Stundenplan wird abgerufen …";
const elId = String(clsId).replace(/\D/g, "");
const hmT = x => Math.floor(x / 100) * 60 + x % 100;
const weeks = [];
const d1 = new Date(Date.UTC(Math.floor(rng.startDate / 10000), Math.floor(rng.startDate / 100) % 100 - 1, rng.startDate % 100, 12));
for (const d = new Date(d1); d.toISOString().slice(0, 10).replace(/-/g, "") <= String(endP); d.setUTCDate(d.getUTCDate() + 7)) weeks.push(d.toISOString().slice(0, 10));
const bySubject = {}, seen = new Set();
for (let i = 0; i < weeks.length; i += 4) {
const part = await Promise.all(weeks.slice(i, i + 4).map(w => fetch(location.origin + "/WebUntis/api/public/timetable/weekly/data?elementType=1&elementId=" + elId + "&date=" + w + "&formatId=1", { credentials: "include" }).then(r => r.json())));
for (const j of part) {
const res = j && j.data && j.data.result && j.data.result.data;
if (!res) throw new Error("Stundenplan nicht lesbar");
const els = {}; (res.elements || []).forEach(e => { els[e.type + ":" + e.id] = e; });
for (const per of (res.elementPeriods[elId] || [])) {
if (per.date < rng.startDate || per.date > endP || per.cellState === "CANCEL" || seen.has(per.id)) continue;
seen.add(per.id);
const sub = (per.elements || []).filter(e => e.type === 3).map(e => (els["3:" + e.id] || {}).name).filter(Boolean).join("/");
if (sub) bySubject[sub] = (bySubject[sub] || 0) + hmT(per.endTime) - hmT(per.startTime);
}
}
}
if (lessons && Object.keys(bySubject).length) lessons.bySubject = bySubject;
} catch (e) {  }
}
}
} catch (e) { lessons = null; }
const disp = fr.headers.get("content-disposition") || "";
const fname = (disp.match(/filename="?([^";]+)"?/) || [])[1] || "AbsencePerStudent.csv";
const raw = Uint8Array.from(atob(TOOL_B64), c => c.charCodeAt(0));
const html = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
out.document.open(); out.document.write(html); out.document.close();
for (let i = 0; i < 100 && typeof out.fzLoadText !== "function"; i++) await sleep(100);
if (typeof out.fzLoadText !== "function") throw new Error("Die Übersicht ließ sich nicht aufbauen.");
out.fzLoadText(text, fname, lessons, { origin: location.origin, classId: String(clsId).replace(/\D/g, ""), year: short(ctxYear), currentYear: !other });
close();
} catch (e) {
try { out.document.body.innerHTML = "<p style='font:16px Segoe UI,Arial,sans-serif;padding:24px;color:#b3261e'>" + String(e.message).replace(/</g, "&lt;") + "</p>"; } catch (x) {}
msg.className = "msg err"; msg.textContent = e.message;
} finally {
if (other) await restore();
lock(false); syIn.disabled = false;
}
};
})();
