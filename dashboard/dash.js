/* TALEMOVE company dashboard + admin prototype (German / English) */
{
const D = TM.data, ST = TM.store, A = ST.A, H = ST.H, S = TM.S, C = D.COMPANY;
let st = ST.get();
const LKEY = 'talemove-dash-lang';
const ui = { lang: (() => { try { return localStorage.getItem(LKEY) || 'de'; } catch (e) { return 'de'; } })() };
const en = () => ui.lang === 'en';
const T = (de, e) => en() ? e : de;
const LOC = () => en() ? 'en-GB' : 'de-DE';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  euro: '<path d="M17 6.5a7 7 0 1 0 0 11M4 10h9M4 14h9"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>', plus: '<path d="M12 5v14M5 12h14"/>', chevL: '<path d="m15 5-7 7 7 7"/>', chevR: '<path d="m9 5 7 7-7 7"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>', send: '<path d="M4 12 20 4l-5 16-3.5-6.5z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', queue: '<path d="M4 6h16M4 12h16M4 18h10"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', refund: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const MARK = c => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 31 A13 13 0 0 1 31 24" fill="none" stroke="#F2A531" stroke-width="5" stroke-linecap="round"/><polygon points="26,22 37,21 32,31" fill="#F2A531"/><circle cx="7" cy="31" r="4" fill="${c}"/></svg>`;
const fmtD = (o, ts) => new Intl.DateTimeFormat(LOC(), o).format(new Date(ts));
const day = ts => fmtD({ day: 'numeric', month: 'short' }, ts);
const hm = (ts, tz) => fmtD({ hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }, ts);
const month = ym => fmtD({ month: 'long', year: 'numeric', timeZone: 'UTC' }, new Date(ym + '-01T12:00:00Z'));
const money = n => new Intl.NumberFormat(LOC(), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const num = x => en() ? String(x).replace(',', '.') : String(x);
const ago = ts => { const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? T('heute', 'today') : d === 1 ? T('gestern', 'yesterday') : T(`vor ${d} Tagen`, `${d} days ago`); };
const oclock = t => T(`${t} Uhr`, t);
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const STL = { submitted: ['Neu', 'New'], review: ['In Prüfung', 'In review'], interview: ['Gespräch vereinbart', 'Interview'], offer: ['Zusage', 'Offer'], rejected: ['Absage', 'Rejected'], withdrawn: ['Zurückgezogen', 'Withdrawn'] };
const stl = s => T(STL[s][0], STL[s][1]);
const pill = s => `<span class="pill ${s}">${stl(s)}</span>`;
const jt = j => D.TYPES[j.type].title[en() ? 'en' : 'de'];
const fld = f => D.FIELDS[f][en() ? 'en' : 'de'];
const SKILL = { 'SPS / PLC': 'PLC', 'Robotik (Grundlagen)': 'Robotics (basics)', 'Pneumatik': 'Pneumatics', 'Elektrische Messtechnik': 'Electrical measurement', 'Schaltschrankbau': 'Control cabinet building', 'VDE-Messungen': 'VDE safety testing', 'Elektroinstallation': 'Electrical installation', 'Photovoltaik': 'Photovoltaics', 'Englisch B2': 'English B2', 'Drehen': 'Turning', 'Fräsen': 'Milling', 'Schweißen': 'Welding', 'Schweißen (Grundlagen)': 'Welding (basics)', 'Hydraulik': 'Hydraulics', 'Technisches Zeichnen': 'Technical drawing', 'Messtechnik': 'Measurement', 'Löten': 'Soldering' };
const skill = k => en() ? (SKILL[k] || k) : k;
const DOCN = { zeugnis: ['SMK-Zeugnis (Ijazah)', 'SMK diploma (Ijazah)'], noten: ['Notenübersicht', 'Transcript of grades'], pass: ['Reisepass', 'Passport'], cv: ['Lebenslauf und Foto', 'CV and photo'] };
const docn = k => DOCN[k] ? T(DOCN[k][0], DOCN[k][1]) : k;
const QEN = { q_uferlicht: { sub: 'Konstanz · Hotel · 70 employees', items: ['Commercial register extract', 'Proof of training authorisation (IHK)', 'Contact person verified'] }, q_rizal: { sub: 'SMK Bina Mandiri Semarang · Teknik Elektro', items: ['Passport', 'telc Deutsch B1'] } };
const myJobs = () => D.JOBS.filter(j => j.company === C.name);
const myApps = () => H.allApps(st).filter(a => { const j = D.job(a.jobId); return j && j.company === C.name; }).sort((a, b) => b.created - a.created);
const msgs = a => H.msgsFor(st, a.id);

/* translate the known sentences of Putri's motivation into the dashboard language */
function translateKnown(txt) { const ti = en() ? 0 : 2; let out = txt; ['s_intern', 's_german', 's_why'].forEach(k => { S[k].forEach((v, i) => { if (i !== ti && out.includes(v)) out = out.split(v).join(S[k][ti]); }); }); return { text: out, translated: out !== txt }; }
function stu(a) {
  if (a.studentId === 'putri') {
    const P_ = D.STUDENT, d = st.student.docs, lc = d.langcert === 'verified' ? 'verified' : 'review';
    const m = a.motivation ? translateKnown(a.motivation) : null;
    return { id: 'putri', name: P_.name, first: P_.first, initials: P_.initials, age: P_.age, town: P_.town, school: P_.school, field: P_.field, german: 'B1', cert: { name: 'telc Deutsch B1', state: lc }, extra: '', grade: P_.grade, internship: P_.internship, skills: P_.skills,
      motiv: m ? m.text : '', motivMT: m && m.translated, english: true,
      docs: [['zeugnis', d.schooldocs], ['noten', d.schooldocs], ['Goethe-Zertifikat A2', 'verified'], ['telc Deutsch B1', d.langcert], ['pass', d.passport], ['cv', 'verified']] };
  }
  const o = D.OTHERS[a.studentId];
  return Object.assign({}, o, { motiv: en() ? o.motivEn : o.motiv, motivMT: true, extra: o.cert.prep ? T(o.cert.prep, 'B1 exam in February 2027') : '',
    docs: [['zeugnis', 'verified'], ['noten', 'verified']].concat(o.cert.state === 'self' ? [] : [[o.cert.name, 'verified']]).concat([['pass', 'verified'], ['cv', 'verified']]) });
}
const certName = s => s.cert.state === 'self' ? T('B1 (selbst angegeben)', 'B1 (self-reported)') : s.cert.name;
function fit(a) {
  const j = D.job(a.jobId), s = stu(a), lvOk = LV.indexOf(s.german) >= LV.indexOf(j.lang);
  return { field: s.field === j.field ? 'ok' : 'no', lang: !lvOk ? 'no' : s.cert.state === 'verified' ? 'ok' : 'warn', docs: s.docs.every(d => d[1] === 'verified') ? 'ok' : 'warn', s, j };
}
const ck = (state, label) => `<span class="ck ${state}">${ic(state === 'ok' ? 'check' : state === 'warn' ? 'clock' : 'x')}${label}</span>`;
const langLabel = s => s.german + (s.cert.state === 'verified' ? T(' geprüft', ' verified') : s.cert.state === 'self' ? T(' selbst angegeben', ' self-reported') : T(' in Prüfung', ' in review'));
const fitChips = a => { const f = fit(a); return `<div class="cks">${ck(f.field, fld(f.s.field))}${ck(f.lang, T('Deutsch ', 'German ') + langLabel(f.s))}${ck(f.docs, f.docs === 'ok' ? T('Dokumente geprüft', 'Documents verified') : T('Dokumente in Prüfung', 'Documents in review'))}</div>`; };

/* ui state */
Object.assign(ui, { mode: location.hash === '#admin' ? 'admin' : 'co', view: location.hash === '#admin' ? 'queue' : 'overview', p: {}, f: { job: 'all', status: 'all', fit: false, level: 'all', cert: false }, modal: null, draft: '', onb: 1, pv: 'en', q: null, lastNote: 0,
  form: { type: 'mechatroniker', city: 'Heilbronn', start: '2027-09', seats: 2, lang: 'B1', pay: 1180, perks: ['flat', 'course', 'mentor'], about: '' } });
ui.lastNote = st.notes.reduce((m, n) => Math.max(m, n.id), 0);
const ABOUT = ['Familienunternehmen, das Getriebemotoren für Förderanlagen baut. Unsere Azubis arbeiten vom ersten Tag an in echten Projekten mit.', 'Family business building gear motors for conveyor systems. Our apprentices work on real projects from day one.'];
const $m = document.getElementById('main'), $s = document.getElementById('side'), $t = document.getElementById('toast'), $o = document.getElementById('overlay'), $b = document.getElementById('pbar');
let tt; const toast = m => { $t.textContent = m; $t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $t.classList.remove('on'), 2600); };
const go = (v, p) => { ui.view = v; ui.p = p || {}; render(); $m.scrollTop = 0; };

/* presenter bar and sidebar */
function bar() {
  document.documentElement.lang = ui.lang;
  document.title = T('TALEMOVE Unternehmens-Dashboard', 'TALEMOVE Company Dashboard');
  $b.innerHTML = `<b>${T('TALEMOVE Prototyp', 'TALEMOVE prototype')}</b><span>${T('Ansicht:', 'View:')}</span>
  <div class="mode" role="group" aria-label="${T('Ansicht', 'View')}"><button data-mode="co" class="${ui.mode === 'co' ? 'on' : ''}">${T('Betrieb', 'Company')}</button><button data-mode="admin" class="${ui.mode === 'admin' ? 'on' : ''}">${T('TALEMOVE-Admin', 'TALEMOVE admin')}</button></div>
  <div class="mode" role="group" aria-label="${T('Sprache', 'Language')}"><button data-lang="de" class="${en() ? '' : 'on'}">DE</button><button data-lang="en" class="${en() ? 'on' : ''}">EN</button></div>
  <span class="sp"></span><button class="l" data-go="onboarding">${T('Registrierung eines Betriebs ansehen', 'See company registration')}</button><a href="../app/">${T('Zur Studierenden-App', 'Go to the student app')}</a><button class="l" data-act="reset">${T('Demo zurücksetzen', 'Reset demo')}</button>`;
}
function side() {
  const nNew = myApps().filter(a => a.status === 'submitted').length, nOff = myApps().filter(a => a.status === 'offer').length;
  const unread = myApps().filter(a => { const m = msgs(a); return m.length && m[m.length - 1].from === 'student'; }).length;
  const qn = pendingQueue().length;
  const items = ui.mode === 'co' ? [['overview', 'home', T('Übersicht', 'Overview')], ['jobs', 'brief', T('Stellen', 'Vacancies')], ['inbox', 'inbox', T('Bewerbungen', 'Applications'), nNew], ['messages', 'chat', T('Nachrichten', 'Messages'), unread], ['hired', 'route', T('Zusagen', 'Offers'), nOff], ['terms', 'euro', T('Konditionen', 'Conditions')]]
    : [['queue', 'queue', T('Prüfwarteschlange', 'Review queue'), qn], ['metrics', 'chart', T('Kennzahlen', 'Key figures')]];
  const act = { applicant: 'inbox', newjob: 'jobs', onboarding: 'overview' }[ui.view] || ui.view;
  $s.innerHTML = `<div class="wm">${MARK('#fff')}TALEMOVE</div>
  ${ui.mode === 'co' ? `<div class="co"><span class="lg">BA</span><div><b>${C.name}</b><small>${ic('shield')}${T('Verifiziert seit ' + C.since, 'Verified since October 2026')}</small></div></div>` : `<div class="co"><span class="lg" style="background:var(--acc)">TM</span><div><b>${T('TALEMOVE-Team', 'TALEMOVE team')}</b><small style="color:#F2A531">${T('Admin-Bereich', 'Admin back office')}</small></div></div>`}
  ${items.map(([k, i, l, n]) => `<button class="nv ${act === k ? 'on' : ''}" data-go="${k}">${ic(i)}${l}${n ? `<span class="bd">${n}</span>` : ''}</button>`).join('')}
  <div class="grow"></div><div class="me"><span class="av">${ui.mode === 'co' ? C.initials : 'LW'}</span><div><b style="font-size:14px">${ui.mode === 'co' ? C.contact : 'Lena Wolff'}</b><small>${ui.mode === 'co' ? T(C.role, 'Head of Training') : T('Prüfung und Qualität', 'Verification and quality')}</small></div></div>`;
}

/* views */
const V = {};
V.overview = () => {
  const apps = myApps(), act = apps.filter(a => !['rejected', 'withdrawn'].includes(a.status)), c = s => apps.filter(a => a.status === s).length;
  const ints = apps.map(a => ({ a, m: msgs(a).find(m => m.type === 'interview') })).filter(x => x.m && x.a.status === 'interview');
  const neu = apps.filter(a => a.status === 'submitted'), tasks = [];
  if (neu.length) tasks.push([T(`${neu.length} neue Bewerbung${neu.length > 1 ? 'en' : ''} sichten`, `Review ${neu.length} new application${neu.length > 1 ? 's' : ''}`), T('Im Durchschnitt antworten Betriebe in 3 Tagen.', 'On average, companies answer within 3 days.'), 'inbox']);
  apps.filter(a => a.status === 'offer').forEach(a => { const j = H.journeyOf(st, a), s = stu(a);
    if (!j.c1) tasks.push([T(`Ausbildungsvertrag an ${s.first} senden`, `Send the apprenticeship contract to ${s.first}`), T('Die Unterschrift macht die Provision fällig.', 'The commission becomes due when it is signed.'), 'hired']);
    else if (!j.c2) tasks.push([T(`Vertrag von ${s.first} bei der ${C.ihk} eintragen`, `Register ${s.first}’s contract with the ${C.ihk}`), T('Danach startet der TALEMOVE-Partner die Zustimmung der Bundesagentur.', 'Then the TALEMOVE partner requests the approval of the Federal Employment Agency.'), 'hired']);
    else if (!j.c7) tasks.push([T(`Anreise von ${s.first} planen`, `Plan ${s.first}’s arrival`), T('Abholung oder Wegbeschreibung, 1–2 Wochen vor Beginn.', 'Pick-up or directions, 1–2 weeks before the start.'), 'hired']); });
  ints.filter(x => x.m.chosen == null).forEach(x => tasks.push([T(`${stu(x.a).first} hat noch keinen Termin gewählt`, `${stu(x.a).first} has not chosen a time yet`), T('Die Einladung wurde gesendet.', 'The invitation has been sent.'), 'messages:' + x.a.id]));
  const max = Math.max(1, apps.length);
  const fn = [[T('Eingegangen', 'Received'), apps.filter(a => a.status !== 'withdrawn').length], [T('In Prüfung oder weiter', 'In review or further'), c('review') + c('interview') + c('offer')], [T('Gespräch', 'Interview'), c('interview') + c('offer')], [T('Zusage', 'Offer'), c('offer')]];
  return `<div class="ph"><div><h1>${T('Guten Tag, Herr Brandt', 'Good morning, Mr Brandt')}</h1><p>${fmtD({ weekday: 'long', day: 'numeric', month: 'long' }, Date.now())} · ${T(`${myJobs().length} aktive Ausbildungsstellen in Heilbronn`, `${myJobs().length} active apprenticeship vacancies in Heilbronn`)}</p></div><button class="b" data-go="newjob">${ic('plus')}${T('Neue Stelle', 'New vacancy')}</button></div>
  <div class="kpis"><div class="kpi hl"><small>${T('Neue Bewerbungen', 'New applications')}</small><b>${c('submitted')}</b><span>${T('noch nicht gesichtet', 'not reviewed yet')}</span></div><div class="kpi"><small>${T('In Prüfung', 'In review')}</small><b>${c('review')}</b><span>${T('von Ihnen markiert', 'marked by you')}</span></div><div class="kpi"><small>${T('Gespräche', 'Interviews')}</small><b>${c('interview')}</b><span>${T('vereinbart oder angefragt', 'scheduled or requested')}</span></div><div class="kpi"><small>${T('Zusagen', 'Offers')}</small><b>${c('offer')}</b><span>${T(`von ${myJobs().reduce((s, j) => s + j.seats, 0)} Plätzen`, `of ${myJobs().reduce((s, j) => s + j.seats, 0)} places`)}</span></div></div>
  <div class="g2"><div class="stack">
   <div class="pn"><h2>${T('Neueste Bewerbungen', 'Latest applications')}<button class="b g s" data-go="inbox">${T(`Alle ${apps.length} ansehen`, `See all ${apps.length}`)}</button></h2><div class="scroll"><table class="t"><thead><tr><th>${T('Bewerber/in', 'Applicant')}</th><th>${T('Stelle', 'Vacancy')}</th><th>${T('Abgleich', 'Match')}</th><th>Status</th></tr></thead><tbody>${act.slice(0, 5).map(rowShort).join('')}</tbody></table></div></div>
   <div class="pn"><h2>${T('Ihr Auswahlprozess', 'Your selection process')}<small>${T('alle Stellen', 'all vacancies')}</small></h2><div class="funnel">${fn.map(([l, n], i) => `<div class="fr ${i === 3 ? 'ac' : ''}"><span>${l}</span><div class="tr"><i style="width:${n / max * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  </div><div class="stack">
   <div class="pn"><h2>${T('Nächste Gespräche', 'Upcoming interviews')}</h2>${ints.length ? ints.map(({ a, m }) => { const s = stu(a); return m.chosen == null ? `<div class="li"><span class="dt"><small>${T('offen', 'open')}</small></span><div class="tx"><b>${s.name}</b><small>${T('Wartet auf Terminwahl', 'Waiting for a time')}</small></div></div>` : `<div class="li"><span class="dt"><b>${fmtD({ day: 'numeric', timeZone: 'Europe/Berlin' }, m.slots[m.chosen])}</b><small>${fmtD({ month: 'short', timeZone: 'Europe/Berlin' }, m.slots[m.chosen])}</small></span><div class="tx"><b>${s.name}</b><small>${oclock(hm(m.slots[m.chosen], 'Europe/Berlin'))} · ${T(`bei ${s.first}`, `for ${s.first}`)} ${oclock(hm(m.slots[m.chosen], 'Asia/Jakarta'))} (WIB)</small></div><button class="b g s" data-act="video">${ic('video')}${T('Beitreten', 'Join')}</button></div>`; }).join('') : `<p class="empty">${T('Keine Gespräche geplant.', 'No interviews planned.')}</p>`}</div>
   <div class="pn"><h2>${T('Zu erledigen', 'To do')}</h2>${tasks.length ? tasks.map(([b, s, g]) => `<button class="li" style="width:100%;border-left:0;border-right:0;border-bottom:0;background:none;text-align:left" data-go="${g}"><span class="av" style="background:var(--accS)">${ic('check')}</span><div class="tx"><b>${b}</b><small>${s}</small></div>${ic('chevR')}</button>`).join('') : `<p class="empty">${T('Alles erledigt.', 'All done.')}</p>`}</div>
  </div></div>`;
};
const rowShort = a => { const s = stu(a), j = D.job(a.jobId); return `<tr class="cl ${a.status === 'submitted' ? 'new' : ''}" data-go="applicant:${a.id}"><td><div class="who"><span class="av">${s.initials}</span><div><b>${s.name}</b><small>${ago(a.created)}</small></div></div></td><td>${jt(j)}</td><td>${fitChips(a)}</td><td>${pill(a.status)}</td></tr>`; };
V.jobs = () => `<div class="ph"><div><h1>${T('Ausbildungsstellen', 'Apprenticeship vacancies')}</h1><p>${T('Alle Anzeigen werden für Bewerber automatisch ins Indonesische und Englische übersetzt.', 'All vacancies are translated automatically into Indonesian and English for applicants.')}</p></div><button class="b" data-go="newjob">${ic('plus')}${T('Neue Stelle', 'New vacancy')}</button></div>
  <div class="pn"><div class="scroll"><table class="t"><thead><tr><th>${T('Stelle', 'Vacancy')}</th><th>${T('Beginn', 'Start')}</th><th>${T('Deutsch', 'German')}</th><th class="num">${T('Vergütung', 'Training pay')}</th><th class="num">${T('Plätze', 'Places')}</th><th class="num">${T('Bewerbungen', 'Applications')}</th><th>Status</th></tr></thead><tbody>
  ${myJobs().map(j => { const ap = myApps().filter(a => a.jobId === j.id), nw = ap.filter(a => a.status === 'submitted').length, off = ap.filter(a => a.status === 'offer').length;
    return `<tr class="cl" data-act="jobapps:${j.id}"><td><div class="who"><span class="av" style="border-radius:10px;background:var(--navy);color:#fff">${ic('brief')}</span><div><b>${jt(j)}</b><small>${j.city} · ${fld(j.field)}${j.custom ? T(' · neu veröffentlicht', ' · just published') : ''}</small></div></div></td><td>${month(j.start)}</td><td>${j.lang}</td><td class="num">${money(j.pay)}</td><td class="num">${off} / ${j.seats}</td><td class="num"><b>${ap.length}</b>${nw ? ` <span class="pill submitted">${nw} ${T('neu', 'new')}</span>` : ''}</td><td><span class="pill offer">${T('Aktiv', 'Active')}</span></td></tr>`; }).join('')}</tbody></table></div></div>`;
V.newjob = () => {
  const f = ui.form, ty = D.TYPES[f.type], L = ui.pv, about = f.about || ABOUT[en() ? 1 : 0];
  return `<button class="crumb" data-go="jobs">${ic('chevL')}${T('Stellen', 'Vacancies')}</button><div class="ph"><div><h1>${T('Neue Ausbildungsstelle', 'New apprenticeship vacancy')}</h1><p>${T('Fünf Minuten, dann sehen geprüfte Bewerberinnen und Bewerber Ihre Anzeige in der App.', 'Five minutes, and verified applicants can see your vacancy in the app.')}</p></div></div>
  <div class="g2"><div class="pn"><div class="fg">
   <label class="fl full"><span>${T('Ausbildungsberuf', 'Occupation')}</span><select id="f-type" class="in">${Object.keys(D.TYPES).map(k => `<option value="${k}" ${k === f.type ? 'selected' : ''}>${D.TYPES[k].title[en() ? 'en' : 'de']} (${D.TYPES[k].years.toLocaleString(LOC())} ${T('Jahre', 'years')})</option>`).join('')}</select></label>
   <label class="fl"><span>${T('Fachrichtung', 'Field')}</span><input class="in" value="${fld(ty.field)}" readonly></label>
   <label class="fl"><span>${T('Standort', 'Location')}</span><input id="f-city" class="in" value="${esc(f.city)}"></label>
   <label class="fl"><span>${T('Ausbildungsbeginn', 'Start date')}</span><select id="f-start" class="in">${['2027-08', '2027-09', '2027-10', '2028-08'].map(m => `<option value="${m}" ${m === f.start ? 'selected' : ''}>${month(m)}</option>`).join('')}</select></label>
   <label class="fl"><span>${T('Anzahl Plätze', 'Number of places')}</span><input id="f-seats" class="in" type="number" min="1" max="20" value="${f.seats}"></label>
   <div class="fl"><span>${T('Benötigtes Deutschniveau', 'Required German level')}</span><div class="segm">${['A2', 'B1', 'B2'].map(l => `<button data-act="flang:${l}" class="${f.lang === l ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <label class="fl"><span>${T('Vergütung 1. Ausbildungsjahr (brutto, Monat)', 'Training pay, year 1 (gross, per month)')}</span><input id="f-pay" class="in" type="number" step="10" value="${f.pay}"></label>
   <div class="fl full"><span>${T('Das bieten Sie', 'What you offer')}</span><div class="perks">${Object.keys(D.PERKS).map(k => `<label><input type="checkbox" data-perk="${k}" ${f.perks.includes(k) ? 'checked' : ''}>${D.PERKS[k][en() ? 'en' : 'de']}</label>`).join('')}</div></div>
   <label class="fl full"><span>${T('Kurzbeschreibung des Betriebs', 'Short description of the company')}</span><textarea id="f-about" class="in">${esc(about)}</textarea></label>
  </div><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px"><button class="b g" data-go="jobs">${T('Abbrechen', 'Cancel')}</button><button class="b" data-act="publish">${T('Stelle veröffentlichen', 'Publish vacancy')}</button></div></div>
  <div class="pv"><div class="pn"><h2>${T('So sehen Bewerber Ihre Anzeige', 'How applicants see your vacancy')}<div class="segm">${[['en', 'EN'], ['id', 'ID']].map(([k, l]) => `<button data-act="pv:${k}" class="${L === k ? 'on' : ''}">${l}</button>`).join('')}</div></h2>
   <div class="mini"><div class="sc"><div class="hero"><svg viewBox="0 0 300 92" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">${[0, 1, 2, 3, 4].map(i => `<circle cx="260" cy="110" r="${30 + i * 28}" fill="none" stroke="#fff" stroke-opacity="${.16 - i * .025}" stroke-width="12"/>`).join('')}</svg></div><div class="lgo">BA</div>
   <div class="bd"><h3>${ty.title[L]}</h3><div style="color:var(--mute)">${C.name} · ${esc(f.city)}</div>
   <div class="fx"><div><small>${L === 'en' ? 'Start' : 'Mulai'}</small><b>${new Intl.DateTimeFormat(L === 'en' ? 'en-GB' : 'id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(f.start + '-01T12:00:00Z'))}</b></div><div><small>${L === 'en' ? 'German level' : 'Level bahasa Jerman'}</small><b>${f.lang}</b></div><div><small>${L === 'en' ? 'Training pay' : 'Gaji pelatihan'}</small><b>${new Intl.NumberFormat(L === 'en' ? 'en-GB' : 'id-ID', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(+f.pay || 0)}</b></div><div><small>${L === 'en' ? 'Duration' : 'Durasi'}</small><b>${ty.years.toLocaleString(L === 'en' ? 'en-GB' : 'id-ID')} ${L === 'en' ? 'years' : 'tahun'}</b></div></div>
   <div class="mtn">${L === 'en' ? 'Machine-translated from German' : 'Diterjemahkan otomatis dari bahasa Jerman'}</div>
   <h4>${L === 'en' ? 'What you will do' : 'Yang akan kamu kerjakan'}</h4><ul>${ty.tasks[L].slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>${L === 'en' ? 'What we offer' : 'Yang kami tawarkan'}</h4><ul>${f.perks.slice(0, 4).map(k => `<li>${D.PERKS[k][L]}</li>`).join('')}</ul></div>
   <div class="ap">${L === 'en' ? 'Apply with my profile' : 'Lamar dengan profilku'}</div></div></div>
   <p class="note">${ic('info')}${T('Aufgaben und Leistungen werden aus geprüften Vorlagen übersetzt. Ihre Kurzbeschreibung erscheint im Prototyp in der Sprache, in der Sie sie schreiben.', 'Tasks and benefits are translated from reviewed templates. In the prototype, your short description appears in the language you write it in.')}</p></div></div></div>`;
};
V.inbox = () => {
  const f = ui.f, all = myApps();
  const list = all.filter(a => (f.job === 'all' || a.jobId === f.job) && (f.status === 'all' || a.status === f.status) && (!f.fit || fit(a).field === 'ok') && (f.level === 'all' || LV.indexOf(stu(a).german) >= LV.indexOf(f.level)) && (!f.cert || stu(a).cert.state === 'verified'));
  return `<div class="ph"><div><h1>${T('Bewerbungseingang', 'Applicant inbox')}</h1><p>${T('Jede Bewerbung ist mit den Anforderungen der Stelle abgeglichen. Dokumente hat TALEMOVE vorab geprüft.', 'Every application is checked against the requirements of the vacancy. TALEMOVE has verified the documents in advance.')}</p></div></div>
  <div class="flt"><select class="sel" id="ff-job" aria-label="${T('Stelle', 'Vacancy')}"><option value="all">${T('Alle Stellen', 'All vacancies')}</option>${myJobs().map(j => `<option value="${j.id}" ${f.job === j.id ? 'selected' : ''}>${jt(j)}</option>`).join('')}</select>
   <select class="sel" id="ff-status" aria-label="Status"><option value="all">${T('Alle Status', 'All statuses')}</option>${Object.keys(STL).filter(k => k !== 'withdrawn').map(k => `<option value="${k}" ${f.status === k ? 'selected' : ''}>${stl(k)}</option>`).join('')}</select>
   <select class="sel" id="ff-level" aria-label="${T('Deutschniveau', 'German level')}"><option value="all">${T('Deutsch: alle', 'German: all')}</option>${['A2', 'B1', 'B2'].map(l => `<option value="${l}" ${f.level === l ? 'selected' : ''}>${T('Deutsch: mind. ', 'German: at least ')}${l}</option>`).join('')}</select>
   <label class="tg"><input type="checkbox" id="ff-fit" ${f.fit ? 'checked' : ''}>${T('Passende Fachrichtung', 'Matching field')}</label><label class="tg"><input type="checkbox" id="ff-cert" ${f.cert ? 'checked' : ''}>${T('Nur geprüfte Sprachzertifikate', 'Verified language certificates only')}</label>
   <span class="cnt">${T(`${list.length} von ${all.length}`, `${list.length} of ${all.length}`)}</span></div>
  <div class="pn" style="padding:6px 6px"><div class="scroll"><table class="t"><thead><tr><th>${T('Bewerber/in', 'Applicant')}</th><th>${T('Stelle', 'Vacancy')}</th><th>${T('Fachrichtung', 'Field')}</th><th>${T('Deutsch', 'German')}</th><th>${T('Dokumente', 'Documents')}</th><th>${T('Eingang', 'Received')}</th><th>Status</th></tr></thead><tbody>
  ${list.length ? list.map(a => { const x = fit(a); return `<tr class="cl ${a.status === 'submitted' ? 'new' : ''}" data-go="applicant:${a.id}"><td><div class="who"><span class="av">${x.s.initials}</span><div><b>${x.s.name}</b><small>${T(`${x.s.age} Jahre`, `${x.s.age} years`)} · ${x.s.school}</small></div></div></td><td>${jt(x.j)}</td>
   <td>${ck(x.field, fld(x.s.field))}</td><td>${ck(x.lang, langLabel(x.s))}${x.lang === 'no' ? `<small style="display:block;color:var(--mute);font-size:12px;margin-top:3px">${T('gefordert', 'required')} ${x.j.lang}${x.s.extra ? ' · ' + x.s.extra : ''}</small>` : ''}</td><td>${ck(x.docs, x.docs === 'ok' ? T('vollständig', 'complete') : T('in Prüfung', 'in review'))}</td><td style="white-space:nowrap">${day(a.created)}</td><td>${pill(a.status)}</td></tr>`; }).join('') : `<tr><td colspan="7" class="empty" style="text-align:center;padding:30px">${T('Keine Bewerbungen für diese Filter.', 'No applications for these filters.')}</td></tr>`}</tbody></table></div></div>`;
};
V.applicant = () => {
  const a = H.find(st, ui.p.id); if (!a) return V.inbox();
  const x = fit(a), s = x.s, j = x.j, ms = msgs(a), inv = ms.filter(m => m.type === 'interview').pop(), active = !['rejected', 'withdrawn', 'offer'].includes(a.status);
  const btns = [];
  if (a.status === 'submitted') btns.push(`<button class="b g" data-act="review:${a.id}">${T('In Prüfung nehmen', 'Mark as in review')}</button>`);
  if (['submitted', 'review'].includes(a.status)) btns.push(`<button class="b n" data-act="m-invite:${a.id}">${ic('video')}${T('Zum Gespräch einladen', 'Invite to interview')}</button>`);
  if (a.status === 'interview') btns.push(`<button class="b" data-act="m-offer:${a.id}">${T('Zusage geben', 'Make an offer')}</button>`);
  if (active) btns.push(`<button class="b r" data-act="m-reject:${a.id}">${T('Absage', 'Reject')}</button>`);
  btns.push(`<button class="b g" data-go="messages:${a.id}">${ic('chat')}${T('Nachricht', 'Message')}</button>`);
  const res = st_ => st_ === 'ok' ? T('erfüllt', 'fulfilled') : st_ === 'warn' ? T('teilweise', 'partly') : T('nicht erfüllt', 'not fulfilled');
  const reqRow = (label, need, have, state) => `<div><b>${label}</b><small>${T('Gefordert', 'Required')}: ${need} · ${T('Vorhanden', 'Candidate')}: ${have}</small></div><div>${ck(state, res(state))}</div>`;
  const certTxt = s.cert.state === 'verified' ? T(', von TALEMOVE geprüft', ', verified by TALEMOVE') : s.cert.state === 'self' ? T(', ohne Zertifikat', ', no certificate') : T(', Zertifikat in Prüfung', ', certificate in review');
  const mtFrom = s.english ? T('Englischen', 'English') : T('Indonesischen', 'Indonesian');
  return `<button class="crumb" data-go="inbox">${ic('chevL')}${T('Bewerbungseingang', 'Applicant inbox')}</button>
  <div class="pn" style="margin-bottom:16px"><div class="hdr"><span class="av lg">${s.initials}</span><div><h1>${s.name}</h1><p style="margin:4px 0 0;color:var(--mute)">${T(`${s.age} Jahre`, `${s.age} years`)} · ${s.town} · ${T('beworben', 'applied')} ${ago(a.created)} ${T('auf', 'for')} <b style="color:var(--ink)">${jt(j)}</b></p><div style="margin-top:8px">${pill(a.status)}</div></div><div class="acts">${btns.join('')}</div></div></div>
  <div class="g2"><div class="stack">
   <div class="pn"><h2>${T('Abgleich mit Ihren Anforderungen', 'Check against your requirements')}<small>${jt(j)}</small></h2><div class="req">
    ${reqRow(T('Fachrichtung', 'Field'), fld(j.field), `${fld(s.field)} (${D.FIELDS[s.field].smk})`, x.field)}
    ${reqRow(T('Deutschniveau', 'German level'), j.lang, `${s.german}, ${certName(s)}${s.cert.state === 'self' ? '' : certTxt}${s.extra && x.lang === 'no' ? ' · ' + s.extra : ''}`, x.lang)}
    ${reqRow(T('Schulabschluss', 'School leaving certificate'), T('SMK-Abschluss', 'SMK diploma'), `${s.school}, ${T('Note', 'grade')} ${num(s.grade)}`, 'ok')}
    ${reqRow(T('Unterlagen', 'Documents'), T('vollständig und geprüft', 'complete and verified'), x.docs === 'ok' ? T('alle geprüft', 'all verified') : T('teilweise noch in Prüfung', 'partly still in review'), x.docs)}</div></div>
   <div class="pn"><h2>${T('Profil', 'Profile')}</h2><dl class="kv"><dt>${T('Schule', 'School')}</dt><dd>${s.school}</dd><dt>${T('Fachrichtung (SMK)', 'Field (SMK)')}</dt><dd>${D.FIELDS[s.field].smk}</dd><dt>${T('Abschlussnote', 'Final grade')}</dt><dd>${num(s.grade)}</dd><dt>${T('Praktikum', 'Internship')}</dt><dd>${s.internship.co}, ${s.internship.place} · ${T(`${s.internship.months} Monate`, `${s.internship.months} months`)}</dd><dt>${T('Sprachen', 'Languages')}</dt><dd>${T('Deutsch', 'German')} ${s.german} · ${T('Indonesisch (Muttersprache)', 'Indonesian (native)')}${s.id === 'putri' ? T(' · Englisch B1', ' · English B1') : ''}</dd><dt>${T('Kenntnisse', 'Skills')}</dt><dd><div class="tagl">${s.skills.map(k => `<span class="tag">${skill(k)}</span>`).join('')}</div></dd></dl></div>
   <div class="pn"><h2>${T('Nachricht zur Bewerbung', 'Message with the application')}</h2>${s.motiv ? `<blockquote class="quote">${esc(s.motiv)}</blockquote>${s.motivMT ? `<p class="note">${ic('info')}${T(`Automatisch aus dem ${mtFrom} übersetzt`, `Automatically translated from ${mtFrom}`)}</p>` : ''}` : `<p class="empty">${T('Keine Nachricht angegeben.', 'No message added.')}</p>`}</div>
  </div><div class="stack">
   <div class="pn"><h2>${T('Dokumente', 'Documents')}<small>${ic('shield')}${T('geprüft von TALEMOVE', 'verified by TALEMOVE')}</small></h2>${s.docs.map(([n, d]) => `<div class="doc"><span class="fi">${ic('doc')}</span><div class="tx"><b>${docn(n)}</b><small>${d === 'verified' ? T('Echtheit geprüft', 'Authenticity verified') : T('Prüfung läuft', 'Verification in progress')}</small></div>${d === 'verified' ? ck('ok', T('geprüft', 'verified')) : ck('warn', T('in Prüfung', 'in review'))}<button class="b g s" data-act="docview:${esc(n)}">${T('Ansehen', 'View')}</button></div>`).join('')}</div>
   ${inv ? `<div class="pn"><h2>${T('Video-Gespräch', 'Video interview')}</h2>${inv.chosen == null ? `<p class="empty">${T('Einladung gesendet. Wartet auf Terminwahl.', 'Invitation sent. Waiting for the candidate to choose a time.')}</p>` : `<div class="li" style="padding-top:0"><span class="dt"><b>${fmtD({ day: 'numeric', timeZone: 'Europe/Berlin' }, inv.slots[inv.chosen])}</b><small>${fmtD({ month: 'short', timeZone: 'Europe/Berlin' }, inv.slots[inv.chosen])}</small></span><div class="tx"><b>${oclock(hm(inv.slots[inv.chosen], 'Europe/Berlin'))} ${T('Deutschland', 'Germany')}</b><small>${oclock(hm(inv.slots[inv.chosen], 'Asia/Jakarta'))} Jakarta (WIB)</small></div><button class="b g s" data-act="video">${T('Beitreten', 'Join')}</button></div>`}</div>` : ''}
   <div class="pn"><h2>${T('Verlauf', 'History')}</h2><div class="tl">${a.history.map(h => `<div><b>${h.s === 'submitted' ? T('Bewerbung eingegangen', 'Application received') : stl(h.s)}</b><small>${fmtD({ day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false }, h.t)}</small></div>`).join('')}</div></div>
  </div></div>`;
};
const companyText = (m, a) => { const s = stu(a), j = D.job(a.jobId); return D.MSG[m.key][en() ? 'en' : 'de'].split('{first}').join(s.first).split('{contact}').join(j.contact).split('{start}').join(month(j.start)); };
const studentText = m => m.qkey ? S[m.qkey][en() ? 0 : 2] : m.text;
V.messages = () => {
  const th = myApps().filter(a => msgs(a).length || a.id === ui.p.id);
  const cur = H.find(st, ui.p.id) || th[0];
  if (!cur) return `<div class="ph"><h1>${T('Nachrichten', 'Messages')}</h1></div><p class="empty">${T('Noch keine Gespräche.', 'No conversations yet.')}</p>`;
  const s = stu(cur), j = D.job(cur.jobId), ms = msgs(cur);
  const bub = m => {
    if (m.from === 'student') return `<div class="bb st">${esc(studentText(m))}<div class="mt">${day(m.t)}, ${hm(m.t)} · ${m.qkey ? T('automatisch übersetzt', 'automatically translated') : T('Originaltext', 'original text')}</div></div>`;
    let h = `<div class="bb co">${esc(m.key ? companyText(m, cur) : (en() && m.textEn) || m.text)}<div class="mt">${day(m.t)}, ${hm(m.t)} · ${T('Sie', 'You')}</div></div>`;
    if (m.type === 'interview') h += `<div class="icd"><b>${ic('video')}${T('Terminvorschläge', 'Proposed times')}</b>${m.slots.map((x, i) => `<div class="sl ${m.chosen === i ? 'on' : ''}">${fmtD({ weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Berlin' }, x)}, ${oclock(hm(x, 'Europe/Berlin'))} <span style="color:var(--mute)">· ${hm(x, 'Asia/Jakarta')} WIB</span>${m.chosen === i ? ` · <b style="display:inline;color:var(--ok)">${T('gewählt', 'chosen')}</b>` : ''}</div>`).join('')}</div>`;
    return h;
  };
  return `<div class="ph"><div><h1>${T('Nachrichten', 'Messages')}</h1><p>${T('Sie schreiben auf Deutsch, Bewerber lesen in ihrer Sprache. Nur Sie können ein Gespräch beginnen.', 'You write in your language, applicants read in theirs. Only you can start a conversation.')}</p></div></div>
  <div class="msgw"><div class="thl">${th.map(a => { const x = stu(a), m = msgs(a), l = m[m.length - 1]; return `<button class="th ${a.id === cur.id ? 'on' : ''}" data-go="messages:${a.id}"><span class="av">${x.initials}</span><span class="tx"><b>${x.name}</b><small>${l ? esc(l.from === 'student' ? studentText(l) : (l.key ? companyText(l, a) : (en() && l.textEn) || l.text)) : T('Neues Gespräch', 'New conversation')}</small></span>${l && l.from === 'student' ? `<span class="pill submitted">${T('neu', 'new')}</span>` : ''}</button>`; }).join('')}</div>
   <div class="conv"><div class="ch"><span class="av">${s.initials}</span><div class="tx"><b>${s.name}</b><div style="font-size:13px;color:var(--mute)">${jt(j)} · ${stl(cur.status)}</div></div><button class="b g s" data-go="applicant:${cur.id}">${T('Profil', 'Profile')}</button>${['submitted', 'review'].includes(cur.status) ? `<button class="b n s" data-act="m-invite:${cur.id}">${ic('video')}${T('Termin vorschlagen', 'Propose a time')}</button>` : ''}</div>
   <div class="cb" id="cb">${ms.length ? ms.map(bub).join('') : `<p class="empty" style="text-align:center;margin:auto">${T('Schreiben Sie die erste Nachricht.', 'Write the first message.')}</p>`}</div>
   <div class="cf"><div class="tpl">${TPL.map((x, i) => `<button data-act="tpl:${i}">${en() ? x[2] : x[0]}</button>`).join('')}</div><div class="row"><textarea id="draft" rows="2" placeholder="${T(`Nachricht an ${s.first} schreiben`, `Write a message to ${s.first}`)}" aria-label="${T('Nachricht', 'Message')}">${esc(ui.draft)}</textarea><button class="b" data-act="csend:${cur.id}">${ic('send')}${T('Senden', 'Send')}</button></div></div></div></div>`;
};
const TPL = [
  ['Unterlagen nachfordern', 'Hallo {first}, könntest du uns bitte noch dein letztes Praktikumszeugnis hochladen? Vielen Dank!', 'Request documents', 'Hello {first}, could you please upload your latest internship reference? Thank you!'],
  ['Anreise klären', 'Hallo {first}, wir holen dich am Flughafen Stuttgart ab. Gib uns bitte Bescheid, sobald dein Flug feststeht.', 'Arrange arrival', 'Hello {first}, we will pick you up at Stuttgart airport. Please let us know as soon as your flight is booked.'],
  ['Danke für die Rückmeldung', 'Vielen Dank für deine Rückmeldung, {first}! Wir melden uns bald bei dir.', 'Thanks for the reply', 'Thank you for your reply, {first}! We will get back to you soon.']];
V.hired = () => {
  const off = myApps().filter(a => a.status === 'offer');
  return `<div class="ph"><div><h1>${T('Zusagen', 'Offers')}</h1><p>${T('Vom Vertrag bis zum ersten Arbeitstag. Dieselbe Checkliste sieht Ihre neue Auszubildende in der App.', 'From the contract to the first working day. Your new apprentice sees the same checklist in the app.')}</p></div></div>
  ${off.length ? `<div class="hire">${off.map(a => { const s = stu(a), j = D.job(a.jobId), jr = H.journeyOf(st, a), n = D.JOURNEY.filter(x => jr[x.key]).length;
    return `<div class="pn"><div class="hdr"><span class="av">${s.initials}</span><div><b style="font-size:17px">${s.name}</b><div style="font-size:13.5px;color:var(--mute)">${jt(j)} · ${T('Beginn', 'Start')} ${month(j.start)} · ${T(`${n} von 9 Schritten erledigt`, `${n} of 9 steps done`)}</div></div><div class="acts"><button class="b g s" data-go="messages:${a.id}">${ic('chat')}${T('Nachricht', 'Message')}</button><button class="b g s" data-go="applicant:${a.id}">${T('Profil', 'Profile')}</button></div></div>
    <div class="steps9">${D.JOURNEY.map(x => { const d = !!jr[x.key], mine = x.owner === 'co'; return `<button class="s9 ${d ? 'done' : ''} ${mine ? 'mine' : ''}" ${mine ? `data-act="cstep:${a.id}:${x.key}"` : 'disabled style="cursor:default"'} title="${mine ? T('Ihre Aufgabe: zum Abhaken klicken', 'Your task: click to tick off') : ''}"><span class="o ${x.owner}">${{ you: T('Azubi', 'Apprentice'), co: T('Sie', 'You'), tm: 'TALEMOVE' }[x.owner]}</span>${x.t[en() ? 'en' : 'de']}${d ? ic('check') : ''}</button>`; }).join('')}</div>
    <p class="note">${ic('info')}${T(`Gestrichelte Schritte erledigen Sie. Ein Klick hakt sie ab, die App von ${s.first} aktualisiert sich sofort.`, `Dashed steps are your tasks. One click ticks them off, and ${s.first}’s app updates immediately.`)}</p>
    ${jr.c1 ? `<div class="fee due">${ic('euro')}${T('Provision fällig: Der Ausbildungsvertrag ist unterschrieben. Die Rechnung kommt per E-Mail.', 'Commission due: the apprenticeship contract has been signed. The invoice will be sent by e-mail.')}</div>` : `<div class="fee wait">${ic('clock')}${T('Provision noch nicht fällig. Sie wird mit der Unterschrift des Ausbildungsvertrags fällig.', 'Commission not due yet. It becomes due when the apprenticeship contract is signed.')}</div>`}</div>`; }).join('')}</div>` : `<div class="pn"><p class="empty">${T('Noch keine Zusagen. Sobald Sie jemandem zusagen, erscheint hier die gemeinsame Checkliste.', 'No offers yet. As soon as you make an offer, the shared checklist appears here.')}</p></div>`}`;
};
const FEE = 3000;
V.terms = () => {
  const off = myApps().filter(a => a.status === 'offer');
  return `<div class="ph"><div><h1>${T('Konditionen', 'Conditions')}</h1><p>${T('Sie zahlen nur für erfolgreiche Vermittlungen. Für Bewerberinnen und Bewerber ist TALEMOVE immer kostenlos.', 'You only pay for successful placements. TALEMOVE is always free for applicants.')}</p></div></div>
  <div class="pn"><div class="g2e"><div><small style="color:var(--mute);font-weight:700">${T('Provision pro Vermittlung', 'Commission per placement')}</small><div class="big" style="margin:6px 0">${money(FEE)}</div><span class="sample">${ic('info')}${T('Platzhalterbetrag, Preis noch nicht festgelegt', 'Placeholder amount, price not decided yet')}</span><p style="color:var(--mute);margin:12px 0 0">${T('Netto, einmalig pro Auszubildender oder Auszubildendem. Keine Grundgebühr, kein Abo, keine Kosten pro Stellenanzeige.', 'Net, once per apprentice. No base fee, no subscription, no cost per vacancy.')}</p></div>
  <div><b>${T('Enthalten', 'Included')}</b><ul style="margin:8px 0 0;padding-left:18px;color:var(--mute)"><li>${T('Prüfung von Zeugnissen, Sprachzertifikaten und Pass', 'Verification of diplomas, language certificates and passport')}</li><li>${T('Unbegrenzt viele Stellenanzeigen, automatisch übersetzt', 'Unlimited vacancies, translated automatically')}</li><li>${T('Begleitung bei Zustimmung der Bundesagentur und Visum durch unseren Partner', 'Support with the Federal Employment Agency approval and the visa by our partner')}</li><li>${T('Checkliste bis zum ersten Arbeitstag', 'Checklist up to the first working day')}</li></ul></div></div>
  <div class="rules"><div class="rule"><span class="ic">${ic('doc')}</span><b>${T('Fällig bei Vertragsunterschrift', 'Due when the contract is signed')}</b><p>${T('Die Provision wird fällig, sobald der Ausbildungsvertrag unterschrieben ist.', 'The commission becomes due as soon as the apprenticeship contract is signed.')}</p></div><div class="rule"><span class="ic">${ic('refund')}</span><b>${T('Visum abgelehnt? Volle Erstattung', 'Visa refused? Full refund')}</b><p>${T('Wird das Visum abgelehnt, erstatten wir die Provision vollständig oder schreiben sie für eine Nachbesetzung gut, ganz wie Sie möchten.', 'If the visa is refused, we refund the commission in full or credit it for a replacement, whichever you prefer.')}</p></div><div class="rule"><span class="ic">${ic('shield')}</span><b>${T('Keine versteckten Kosten', 'No hidden costs')}</b><p>${T('Bewerber zahlen nichts. So schreibt es § 296 SGB III für die Ausbildungsvermittlung vor.', 'Applicants pay nothing, as required for apprenticeship placement by § 296 of the German Social Code III.')}</p></div></div></div>
  <div class="pn" style="margin-top:16px"><h2>${T('Ihre Vermittlungen', 'Your placements')}</h2><div class="scroll"><table class="t"><thead><tr><th>${T('Auszubildende/r', 'Apprentice')}</th><th>${T('Stelle', 'Vacancy')}</th><th>${T('Ausbildungsvertrag', 'Apprenticeship contract')}</th><th>${T('Provision', 'Commission')}</th><th class="num">${T('Betrag', 'Amount')}</th></tr></thead><tbody>
  ${off.length ? off.map(a => { const s = stu(a), jr = H.journeyOf(st, a); return `<tr><td><div class="who"><span class="av">${s.initials}</span><b>${s.name}</b></div></td><td>${jt(D.job(a.jobId))}</td><td>${jr.c1 ? ck('ok', T('unterschrieben', 'signed')) : ck('warn', T('ausstehend', 'pending'))}</td><td>${jr.c1 ? `<span class="pill submitted">${T('fällig', 'due')}</span>` : `<span class="pill rejected">${T('noch nicht fällig', 'not due yet')}</span>`}</td><td class="num">${money(FEE)}</td></tr>`; }).join('') : `<tr><td colspan="5" class="empty">${T('Noch keine Vermittlungen.', 'No placements yet.')}</td></tr>`}</tbody></table></div></div>`;
};
V.onboarding = () => {
  const s = ui.onb, steps = [T('Unternehmen', 'Company'), T('Ausbildung', 'Training'), T('Konditionen', 'Conditions'), T('Prüfung', 'Verification')];
  const up = t => `<div class="up"><span class="fi" style="width:34px;height:40px;border-radius:7px;background:var(--okS);color:var(--ok);display:grid;place-items:center">${ic('check')}</span><div class="tx"><b>${t}</b><div style="font-size:13px;color:var(--mute)">${T('PDF · hochgeladen', 'PDF · uploaded')}</div></div></div>`;
  let b = '';
  if (s === 1) b = `<div class="fg"><label class="fl full"><span>${T('Firmenname', 'Company name')}</span><input class="in" value="${C.name}"></label><label class="fl"><span>${T('Handelsregister', 'Commercial register')}</span><input class="in" value="${C.hrb}"></label><label class="fl"><span>${T('Beschäftigte', 'Employees')}</span><input class="in" value="${C.staff}"></label><label class="fl"><span>${T('Straße und Hausnummer', 'Street and number')}</span><input class="in" value="${C.street}"></label><label class="fl"><span>${T('PLZ und Ort', 'Postcode and city')}</span><input class="in" value="${C.zip} ${C.city}"></label><label class="fl"><span>${T('Ansprechperson', 'Contact person')}</span><input class="in" value="${C.contact}, ${T(C.role, 'Head of Training')}"></label><label class="fl"><span>${T('E-Mail', 'E-mail')}</span><input class="in" value="${C.email}"></label></div>`;
  if (s === 2) b = `<div class="fg"><label class="fl"><span>${T('Zuständige Kammer', 'Responsible chamber')}</span><input class="in" value="${C.ihk}"></label><label class="fl"><span>${T('Ausbildungsberufe', 'Occupations')}</span><input class="in" value="${T('Mechatroniker/in, Elektroniker/in, Industriemechaniker/in', 'Mechatronics technician, electronics technician, industrial mechanic')}"></label>
   <div class="fl full"><span>${T('Nachweise', 'Proofs')}</span><div class="stack" style="gap:8px">${up(T('Ausbildereignung (AEVO) Thomas Brandt', 'Trainer qualification (AEVO) Thomas Brandt'))}${up(T('Handelsregisterauszug', 'Commercial register extract'))}</div></div></div>`;
  if (s === 3) b = `<div class="prev">${T(`<b>Provision pro Vermittlung: ${money(FEE)} netto</b> (Platzhalter). Fällig bei Unterschrift des Ausbildungsvertrags. Bei Visumsablehnung volle Erstattung oder Gutschrift für eine Nachbesetzung.`, `<b>Commission per placement: ${money(FEE)} net</b> (placeholder). Due when the apprenticeship contract is signed. Full refund or credit for a replacement if the visa is refused.`)}</div>
   <label class="chk"><input type="checkbox" checked>${T('Ich akzeptiere die Konditionen und die AGB.', 'I accept the conditions and the terms of use.')}</label><label class="chk"><input type="checkbox" checked>${T('Ich schließe den Auftragsverarbeitungsvertrag (DSGVO) ab. Bewerberdaten werden in der EU gespeichert.', 'I conclude the data processing agreement (GDPR). Applicant data is stored in the EU.')}</label><label class="chk"><input type="checkbox" checked>${T('Ich bestätige, dass wir Auszubildende nach Tarif oder ortsüblich vergüten.', 'I confirm that we pay apprentices according to the collective agreement or the local standard.')}</label>`;
  if (s === 4) b = `<div style="text-align:center;padding:20px 0"><span class="av lg" style="margin:0 auto 14px;background:var(--accS)">${ic('clock')}</span><h2 style="margin:0 0 6px">${T('Danke! TALEMOVE prüft Ihr Unternehmen.', 'Thank you! TALEMOVE is verifying your company.')}</h2><p style="color:var(--mute);margin:0 auto;max-width:46ch">${T('Das dauert meist ein bis zwei Werktage. Wir prüfen Handelsregister, Ausbildungsberechtigung und Ansprechperson. Danach können Sie Stellen veröffentlichen.', 'This usually takes one to two working days. We check the commercial register, the training authorisation and the contact person. After that you can publish vacancies.')}</p></div>`;
  return `<button class="crumb" data-go="overview">${ic('chevL')}${T('Übersicht', 'Overview')}</button><div class="ph"><div><h1>${T('Registrierung als Ausbildungsbetrieb', 'Registration as a training company')}</h1><p>${T(`So hat sich ${C.short} registriert. Nur geprüfte Betriebe erscheinen in der App.`, `This is how ${C.short} registered. Only verified companies appear in the app.`)}</p></div></div>
  <div class="pn ob"><div class="obs">${steps.map((x, i) => `<div class="${i < s ? 'on' : ''}">${i + 1}. ${x}</div>`).join('')}</div>${b}
  <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px">${s > 1 && s < 4 ? `<button class="b g" data-act="onb:-1">${T('Zurück', 'Back')}</button>` : ''}${s < 3 ? `<button class="b" data-act="onb:1">${T('Weiter', 'Next')}</button>` : s === 3 ? `<button class="b" data-act="onb:1">${T('Zur Prüfung senden', 'Send for verification')}</button>` : `<button class="b n" data-go="overview">${T('Zum Dashboard', 'Go to the dashboard')}</button>`}</div></div>`;
};

/* admin */
function pendingQueue() {
  const q = [], d = st.student.docs, pend = Object.keys(d).filter(k => d[k] === 'review');
  if (st.student.wizardDone && pend.length) q.push({ id: 'putri', kind: 'student', name: D.STUDENT.name, sub: `${D.STUDENT.school} · ${D.FIELDS.mech.smk}`, items: pend.map(k => ({ langcert: 'telc Deutsch B1', passport: T('Reisepass', 'Passport') })[k] || k), days: 0, live: true });
  D.QUEUE.forEach(x => { if (st.queue[x.id] === 'pending') q.push(en() && QEN[x.id] ? Object.assign({}, x, QEN[x.id]) : x); });
  return q;
}
V.queue = () => {
  const q = pendingQueue(), cur = q.find(x => x.id === ui.q) || q[0];
  const since = x => x.days ? T(`seit ${x.days} Tag${x.days > 1 ? 'en' : ''}`, `${x.days} day${x.days > 1 ? 's' : ''} waiting`) : T('neu', 'new');
  return `<div class="ph"><div><h1>${T('Prüfwarteschlange', 'Review queue')}</h1><p>${T('Jedes Profil und jeder Betrieb wird einmal geprüft, bevor er freigeschaltet wird.', 'Every profile and every company is verified once before it is activated.')}</p></div><span class="sample">${T(`${q.length} offen · Ziel: unter 2 Werktagen`, `${q.length} open · target: under 2 working days`)}</span></div>
  ${q.length ? `<div class="q"><div>${q.map(x => `<button class="qi ${cur && cur.id === x.id ? 'on' : ''}" data-act="qsel:${x.id}"><span class="av" style="${x.kind === 'company' ? 'border-radius:10px;background:var(--navy);color:#fff' : ''}">${x.kind === 'company' ? ic('brief') : x.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span class="tx"><b>${x.name}</b><small>${x.kind === 'company' ? T('Betrieb', 'Company') : T('Schüler/in', 'Student')} · ${T(`${x.items.length} Prüfpunkt${x.items.length > 1 ? 'e' : ''}`, `${x.items.length} item${x.items.length > 1 ? 's' : ''}`)} · ${since(x)}</small></span>${x.live ? '<span class="pill submitted">live</span>' : ''}</button>`).join('')}</div>
  <div class="pn"><h2>${cur.name}<small>${cur.sub}</small></h2>
   <div class="paper"><b style="font-size:14px">${cur.items[0]}</b><div style="color:var(--mute);margin-top:2px">${cur.kind === 'company' ? T('Amtsgericht · Auszug vom ', 'Local court · extract of ') + fmtD({ day: 'numeric', month: 'long', year: 'numeric' }, Date.now() - 5 * 864e5) : T('Hochgeladen in der App · PDF', 'Uploaded in the app · PDF')}</div>${[90, 75, 82, 60, 88, 40].map(w => `<div class="ln" style="width:${w}%"></div>`).join('')}<div class="stamp">${T('ECHT-<br>HEITS-<br>PRÜFUNG', 'AUTHEN-<br>TICITY<br>CHECK')}</div></div>
   <div style="margin-top:12px">${(cur.kind === 'company' ? [T('Handelsregister-Eintrag stimmt mit Angaben überein', 'Commercial register entry matches the details'), T('Ausbildungsberechtigung bei der Kammer bestätigt', 'Training authorisation confirmed by the chamber'), T('Ansprechperson telefonisch verifiziert', 'Contact person verified by phone')] : [T('Name stimmt mit dem Reisepass überein', 'Name matches the passport'), T('Zertifikatsnummer beim Prüfungsanbieter bestätigt', 'Certificate number confirmed by the exam provider'), T('Dokument vollständig und lesbar', 'Document complete and readable')]).map(c => `<label class="chk"><input type="checkbox" checked>${c}</label>`).join('')}</div>
   <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px"><button class="b r" data-act="qno:${cur.id}">${T('Rückfrage stellen', 'Ask for clarification')}</button><button class="b" data-act="qok:${cur.id}">${ic('check')}${cur.kind === 'company' ? T('Betrieb freischalten', 'Activate company') : T('Dokumente freigeben', 'Approve documents')}</button></div>
   ${cur.live ? `<p class="note">${ic('info')}${T('Putri bekommt nach der Freigabe sofort eine Benachrichtigung in der App.', 'Putri receives a notification in the app immediately after approval.')}</p>` : ''}</div></div>`
    : `<div class="pn"><p class="empty">${T('Keine offenen Prüfungen.', 'No open reviews.')} ${st.student.wizardDone ? '' : T('Sobald Putri ihr Profil in der App absendet, erscheint es hier.', 'As soon as Putri submits her profile in the app, it appears here.')}</p></div>`}`;
};
V.metrics = () => {
  const live = H.allApps(st).length, offers = H.allApps(st).filter(a => a.status === 'offer').length;
  const weeks = [3, 5, 4, 8, 11, 9, 14, live + 6], max = Math.max(...weeks);
  const fn = [[T('Registriert', 'Registered'), 186], [T('Profil geprüft', 'Profile verified'), 142], [T('Beworben', 'Applied'), 97], [T('Gespräch', 'Interview'), 31], [T('Zusage', 'Offer'), 9 + offers]];
  const fields = [[fld('mech'), 41], [fld('elec'), 27], [fld('mecheng'), 19], [fld('hosp'), 13]];
  return `<div class="ph"><div><h1>${T('Kennzahlen der Pilotphase', 'Key figures of the pilot phase')}</h1><p>${T('Stand', 'As of')} ${fmtD({ day: 'numeric', month: 'long', year: 'numeric' }, Date.now())} · ${T('3 Partner-SMKs · 18 geprüfte Betriebe', '3 partner SMKs · 18 verified companies')}</p></div><span class="sample">${ic('info')}${T('Beispieldaten für die Demo, keine echten Zahlen', 'Sample data for the demo, not real figures')}</span></div>
  <div class="kpis"><div class="kpi hl"><small>${T('Zusagen', 'Offers')}</small><b>${9 + offers}</b><span>${T('seit Pilotstart', 'since pilot start')}</span></div><div class="kpi"><small>${T('Geprüfte Profile', 'Verified profiles')}</small><b>142</b><span>${T('von 186 registriert', 'of 186 registered')}</span></div><div class="kpi"><small>${T('Aktive Stellen', 'Active vacancies')}</small><b>${D.JOBS.length + 18}</b><span>${T('18 Betriebe', '18 companies')}</span></div><div class="kpi"><small>${T('Zeit bis zur Prüfung', 'Time to verification')}</small><b>${T('1,6 Tage', '1.6 days')}</b><span>Median</span></div><div class="kpi"><small>${T('Antwortzeit Betriebe', 'Company response time')}</small><b>${T('3,1 Tage', '3.1 days')}</b><span>${T('bis zur ersten Nachricht', 'until the first message')}</span></div></div>
  <div class="g2e"><div class="pn"><h2>${T('Bewerbungen pro Woche', 'Applications per week')}<small>${T('letzte 8 Wochen', 'last 8 weeks')}</small></h2><div class="bars">${weeks.map((n, i) => `<div><b>${n}</b><i style="height:${n / max * 100}%"></i><small>${i === 7 ? T('diese', 'this') : T('KW ', 'Wk ') + (42 + i)}</small></div>`).join('')}</div></div>
  <div class="pn"><h2>${T('Vom Profil zur Zusage', 'From profile to offer')}</h2><div class="funnel">${fn.map(([l, n], i) => `<div class="fr ${i === 4 ? 'ac' : ''}"><span>${l}</span><div class="tr"><i style="width:${n / 186 * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  <div class="pn"><h2>${T('Bewerbungen nach Fachrichtung', 'Applications by field')}<small>${T('Anteil in %', 'share in %')}</small></h2><div class="funnel">${fields.map(([l, n]) => `<div class="fr"><span>${l}</span><div class="tr"><i style="width:${n / 41 * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  <div class="pn"><h2>${T('Qualität', 'Quality')}</h2><div class="funnel"><div class="fr ac"><span>${T('Zertifikate echt', 'Certificates genuine')}</span><div class="tr"><i style="width:97%"></i></div><b>97%</b></div><div class="fr"><span>${T('Betriebe freigeschaltet', 'Companies activated')}</span><div class="tr"><i style="width:86%"></i></div><b>86%</b></div><div class="fr"><span>${T('Antwortquote', 'Response rate')}</span><div class="tr"><i style="width:92%"></i></div><b>92%</b></div></div></div></div>`;
};

/* modals */
function modal() {
  const m = ui.modal; if (!m) { $o.innerHTML = ''; return; }
  let h = '';
  if (m.kind === 'invite') { const a = H.find(st, m.id), s = stu(a), sl = ST.slots();
    h = `<h3>${T(`${s.first} zum Video-Gespräch einladen`, `Invite ${s.first} to a video interview`)}</h3><p>${T(`${s.first} sieht beide Termine in deutscher und indonesischer Zeit und wählt einen aus.`, `${s.first} sees both times in German and Indonesian time and chooses one.`)}</p>
    ${sl.map(x => `<div class="sl">${fmtD({ weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Berlin' }, x)}, ${oclock(hm(x, 'Europe/Berlin'))} <span style="color:var(--mute)">· ${oclock(hm(x, 'Asia/Jakarta'))} WIB</span></div>`).join('')}
    <div class="prev" style="margin-top:12px">${esc(D.MSG.invite[en() ? 'en' : 'de'])}</div><div class="ft"><button class="b g" data-act="mx">${T('Abbrechen', 'Cancel')}</button><button class="b n" data-act="invite:${a.id}">${ic('send')}${T('Einladung senden', 'Send invitation')}</button></div>`; }
  if (m.kind === 'offer') { const a = H.find(st, m.id), s = stu(a);
    h = `<h3>${T(`${s.first} eine Zusage geben`, `Make ${s.first} an offer`)}</h3><div class="prev">${esc(companyText({ key: 'offer' }, a))}</div>
    <div class="fee due" style="margin-top:12px">${ic('euro')}<span>${T(`Die Provision von ${money(FEE)} (Platzhalter) wird erst bei Unterschrift des Ausbildungsvertrags fällig. Bei Visumsablehnung erstatten wir vollständig.`, `The commission of ${money(FEE)} (placeholder) only becomes due when the apprenticeship contract is signed. If the visa is refused, we refund it in full.`)}</span></div>
    <label class="chk" style="margin-top:8px"><input type="checkbox" id="m-ok">${T('Ich habe die Konditionen gelesen.', 'I have read the conditions.')}</label><div class="ft"><button class="b g" data-act="mx">${T('Abbrechen', 'Cancel')}</button><button class="b" id="m-send" data-act="offer:${a.id}" disabled>${T('Zusage senden', 'Send offer')}</button></div>`; }
  if (m.kind === 'reject') { const a = H.find(st, m.id), s = stu(a);
    h = `<h3>${T(`Absage an ${s.first}`, `Reject ${s.first}`)}</h3><p>${T('Diese Nachricht wird übersetzt und in der App angezeigt.', 'This message is translated and shown in the app.')}</p><div class="prev">${esc(companyText({ key: 'reject' }, a))}</div><div class="ft"><button class="b g" data-act="mx">${T('Abbrechen', 'Cancel')}</button><button class="b r" data-act="reject:${a.id}">${T('Absage senden', 'Send rejection')}</button></div>`; }
  if (m.kind === 'doc') h = `<h3>${esc(docn(m.name))}</h3><p>${T('Vorschau im Prototyp', 'Preview in the prototype')}</p><div class="paper" style="min-height:300px"><b>${esc(docn(m.name))}</b>${[92, 70, 85, 55, 90, 66, 78, 40].map(w => `<div class="ln" style="width:${w}%"></div>`).join('')}<div class="stamp">${T('GEPRÜFT<br>TALE-<br>MOVE', 'VERIFIED<br>TALE-<br>MOVE')}</div></div><div class="ft"><button class="b n" data-act="mx">${T('Schließen', 'Close')}</button></div>`;
  $o.innerHTML = `<div class="mo" data-act="mxo"><div class="md" role="dialog" aria-modal="true">${h}</div></div>`;
}

/* render */
function render() {
  bar(); side();
  $m.innerHTML = `<div class="wrap">${(V[ui.view] || V.overview)()}</div>`;
  modal();
  const cb = document.getElementById('cb'); if (cb) cb.scrollTop = 1e6;
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-go],[data-mode],[data-lang]'); if (!el) return;
  if (el.dataset.lang) { ui.lang = el.dataset.lang; try { localStorage.setItem(LKEY, ui.lang); } catch (er) {} return render(); }
  if (el.dataset.mode) { ui.mode = el.dataset.mode; ui.view = ui.mode === 'co' ? 'overview' : 'queue'; ui.p = {}; return render(); }
  if (el.dataset.go) { const [v, id] = el.dataset.go.split(':'); if (v === 'onboarding') ui.onb = 1; if (v === 'messages' && id) ui.draft = ''; return go(v, id ? { id } : {}); }
  const [a, b, c] = el.dataset.act.split(':');
  if (a === 'mxo' && e.target !== el) return;
  ({
    mx: () => { ui.modal = null; modal(); }, mxo: () => { ui.modal = null; modal(); },
    video: () => toast(T('Der Video-Call startet in der fertigen Version direkt hier.', 'In the finished product, the video call starts right here.')),
    jobapps: () => { ui.f.job = b; go('inbox'); },
    review: () => { A.markReview(b); toast(T('Status „In Prüfung“ gesetzt. Die Bewerberin wurde benachrichtigt.', 'Status set to “In review”. The applicant has been notified.')); },
    'm-invite': () => { ui.modal = { kind: 'invite', id: b }; modal(); }, 'm-offer': () => { ui.modal = { kind: 'offer', id: b }; modal(); }, 'm-reject': () => { ui.modal = { kind: 'reject', id: b }; modal(); },
    invite: () => { ui.modal = null; A.invite(b); toast(T('Einladung gesendet.', 'Invitation sent.')); }, offer: () => { ui.modal = null; A.offer(b); toast(T('Zusage gesendet. Die Checkliste ist gestartet.', 'Offer sent. The checklist has started.')); }, reject: () => { ui.modal = null; A.reject(b); toast(T('Absage gesendet.', 'Rejection sent.')); },
    docview: () => { ui.modal = { kind: 'doc', name: el.dataset.act.slice(8) }; modal(); },
    tpl: () => { const a_ = H.find(st, ui.p.id) || myApps().find(x => msgs(x).length); ui.draft = TPL[+b][en() ? 3 : 1].split('{first}').join(a_ ? stu(a_).first : ''); const d = document.getElementById('draft'); if (d) { d.value = ui.draft; d.focus(); } },
    csend: () => { const d = document.getElementById('draft'); const v = (d ? d.value : ui.draft).trim(); if (!v) return; ui.draft = ''; ui.p = { id: b }; A.companyText(b, v); },
    cstep: () => { A.toggleStep(c, b); }, flang: () => { ui.form.lang = b; render(); }, pv: () => { ui.pv = b; render(); },
    publish: () => { const f = ui.form, ty = D.TYPES[f.type], ab = (f.about || ABOUT[en() ? 1 : 0]).trim();
      A.publishJob({ type: f.type, field: ty.field, company: C.name, short: C.short, city: f.city || 'Heilbronn', state: 'Baden-Württemberg', region: 'south', lang: f.lang, start: f.start, pay: +f.pay || 1100, staff: C.staff, perks: f.perks.slice(), contact: C.contact, color: '#13294B', seats: +f.seats || 1, about: { de: ab, en: ab, id: ab } });
      go('jobs'); toast(T('Stelle veröffentlicht. Sie ist jetzt in der App sichtbar.', 'Vacancy published. It is now visible in the app.')); },
    onb: () => { ui.onb = Math.max(1, Math.min(4, ui.onb + +b)); render(); },
    qsel: () => { ui.q = b; render(); },
    qok: () => { if (b === 'putri') A.verifyAll(); else A.queue(b, 'ok'); ui.q = null; toast(b === 'putri' ? T('Freigegeben. Putri wurde benachrichtigt.', 'Approved. Putri has been notified.') : T('Freigeschaltet.', 'Activated.')); },
    qno: () => toast(T('Rückfrage wird in der fertigen Version per App und E-Mail gestellt.', 'In the finished product, the clarification request is sent by app and e-mail.')),
    reset: () => { A.reset(); ui.view = ui.mode === 'co' ? 'overview' : 'queue'; ui.p = {}; ui.modal = null; ui.lastNote = 0; toast(T('Demo zurückgesetzt.', 'Demo reset.')); }
  }[a] || (() => {}))();
});
document.addEventListener('change', e => {
  const id = e.target.id, f = ui.f;
  if (id === 'ff-job') f.job = e.target.value; else if (id === 'ff-status') f.status = e.target.value; else if (id === 'ff-level') f.level = e.target.value; else if (id === 'ff-fit') f.fit = e.target.checked; else if (id === 'ff-cert') f.cert = e.target.checked;
  else if (id === 'f-type') { ui.form.type = e.target.value; } else if (id === 'f-start') ui.form.start = e.target.value;
  else if (e.target.dataset.perk) { const k = e.target.dataset.perk, p = ui.form.perks; e.target.checked ? p.includes(k) || p.push(k) : p.splice(p.indexOf(k), 1); }
  else if (id === 'm-ok') { document.getElementById('m-send').disabled = !e.target.checked; return; }
  else return;
  render();
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'draft') ui.draft = e.target.value;
  if (id === 'f-city') ui.form.city = e.target.value; if (id === 'f-seats') ui.form.seats = e.target.value; if (id === 'f-about') ui.form.about = e.target.value;
  if (id === 'f-pay') { ui.form.pay = e.target.value; render(); const el = document.getElementById('f-pay'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ui.modal) { ui.modal = null; modal(); } if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'draft') { e.preventDefault(); const bt = document.querySelector('[data-act^="csend"]'); bt && bt.click(); } });

/* live updates from the app */
ST.on(s => {
  st = s;
  const nw = st.notes.filter(n => n.id > ui.lastNote); ui.lastNote = st.notes.reduce((m, n) => Math.max(m, n.id), 0);
  if (nw.find(n => n.kind === 'applied')) toast(T('Neue Bewerbung eingegangen: Putri Ayu Lestari', 'New application received: Putri Ayu Lestari'));
  const focused = document.activeElement && ['draft', 'f-city', 'f-about', 'f-seats', 'f-pay'].includes(document.activeElement.id);
  if (!focused) render(); else side();
});
/* desktop layout everywhere: scale the 1360px design down to narrower windows */
function fitZoom() {
  const z = Math.min(1, innerWidth / 1360), bd = document.body;
  bd.style.zoom = z < 1 ? z : ''; bd.style.width = z < 1 ? (innerWidth / z) + 'px' : ''; bd.style.height = (innerHeight / z) + 'px';
}
addEventListener('resize', fitZoom); fitZoom();
render();
}
