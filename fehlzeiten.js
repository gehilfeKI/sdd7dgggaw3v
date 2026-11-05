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
ov.innerHTML = "<style>" + css + "</style><div class='box'><h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.7</span></h2><p class='msg' id='fz-msg'>Verbinde mit dem Klassenbuch …</p></div>";
document.body.appendChild(ov);
const box = ov.querySelector(".box");
const close = () => { ov.remove(); if (helper) helper.remove(); };
const fail = (text) => {
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.7</span></h2><p class='msg err'></p><div class='row'><button type='button' class='sec'>Schließen</button></div>";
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
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.7</span></h2>" +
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
out.fzLoadText(text, fname, lessons);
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
