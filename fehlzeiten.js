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
ov.innerHTML = "<style>" + css + "</style><div class='box'><h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.8</span></h2><p class='msg' id='fz-msg'>Verbinde mit dem Klassenbuch …</p></div>";
document.body.appendChild(ov);
const box = ov.querySelector(".box");
const close = () => { ov.remove(); if (helper) helper.remove(); };
const fail = (text) => {
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.8</span></h2><p class='msg err'></p><div class='row'><button type='button' class='sec'>Schließen</button></div>";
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
box.innerHTML = "<h2>Fehlzeitenübersicht <span style=\"font-size:12px;font-weight:400;color:#5f6b7c\">v1.8</span></h2>" +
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
