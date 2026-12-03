/* TALEMOVE company dashboard + admin prototype (German) */
{
const D = TM.data, ST = TM.store, A = ST.A, H = ST.H, S = TM.S, C = D.COMPANY;
let st = ST.get();
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  euro: '<path d="M17 6.5a7 7 0 1 0 0 11M4 10h9M4 14h9"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', warn: '<path d="M12 4 2.5 20h19zM12 10v4M12 17v.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>', plus: '<path d="M12 5v14M5 12h14"/>', chevL: '<path d="m15 5-7 7 7 7"/>', chevR: '<path d="m9 5 7 7-7 7"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>', send: '<path d="M4 12 20 4l-5 16-3.5-6.5z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', queue: '<path d="M4 6h16M4 12h16M4 18h10"/>', upload: '<path d="M12 15V4M7 9l5-5 5 5M4 20h16"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', refund: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const MARK = c => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 31 A13 13 0 0 1 31 24" fill="none" stroke="#F2A531" stroke-width="5" stroke-linecap="round"/><polygon points="26,22 37,21 32,31" fill="#F2A531"/><circle cx="7" cy="31" r="4" fill="${c}"/></svg>`;
const fmtD = (o, ts) => new Intl.DateTimeFormat('de-DE', o).format(new Date(ts));
const day = ts => fmtD({ day: 'numeric', month: 'short' }, ts);
const hm = (ts, tz) => fmtD({ hour: '2-digit', minute: '2-digit', timeZone: tz }, ts);
const month = ym => fmtD({ month: 'long', year: 'numeric', timeZone: 'UTC' }, new Date(ym + '-01T12:00:00Z'));
const money = n => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const ago = ts => { const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen`; };
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const STL = { submitted: 'Neu', review: 'In Prüfung', interview: 'Gespräch vereinbart', offer: 'Zusage', rejected: 'Absage', withdrawn: 'Zurückgezogen' };
const pill = s => `<span class="pill ${s}">${STL[s]}</span>`;
const jt = j => D.TYPES[j.type].title.de;
const myJobs = () => D.JOBS.filter(j => j.company === C.name);
const myApps = () => H.allApps(st).filter(a => { const j = D.job(a.jobId); return j && j.company === C.name; }).sort((a, b) => b.created - a.created);
const msgs = a => H.msgsFor(st, a.id);

/* student profile, normalised for the dashboard */
const DEsent = { s_intern: 2, s_german: 2, s_why: 2 };
function toGerman(txt) { let out = txt, hit = false; Object.keys(DEsent).forEach(k => { S[k].slice(0, 2).forEach(v => { if (out.includes(v)) { out = out.split(v).join(S[k][2]); hit = true; } }); }); return { text: out, translated: hit && out !== txt }; }
function stu(a) {
  if (a.studentId === 'putri') {
    const P_ = D.STUDENT, d = st.student.docs, lc = d.langcert === 'verified' ? 'verified' : 'review';
    const m = a.motivation ? toGerman(a.motivation) : null;
    return { id: 'putri', name: P_.name, first: P_.first, initials: P_.initials, age: P_.age, town: P_.town, school: P_.school, field: P_.field, german: 'B1', cert: { name: 'telc Deutsch B1', state: lc }, extra: 'Goethe-Zertifikat A2 (geprüft)', grade: P_.grade, internship: P_.internship, skills: P_.skills,
      motiv: m ? m.text : '', motivMT: m && m.translated, lang: 'Englisch',
      docs: [['SMK-Zeugnis (Ijazah)', d.schooldocs], ['Notenübersicht', d.schooldocs], ['Goethe-Zertifikat A2', 'verified'], ['telc Deutsch B1', d.langcert], ['Reisepass', d.passport], ['Lebenslauf und Foto', 'verified']] };
  }
  const o = D.OTHERS[a.studentId];
  return Object.assign({}, o, { motiv: o.motiv, motivMT: true, lang: 'Indonesisch', extra: o.cert.prep || '',
    docs: [['SMK-Zeugnis (Ijazah)', 'verified'], ['Notenübersicht', 'verified']].concat(o.cert.state === 'self' ? [] : [[o.cert.name, 'verified']]).concat([['Reisepass', 'verified'], ['Lebenslauf und Foto', 'verified']]) });
}
function fit(a) {
  const j = D.job(a.jobId), s = stu(a), lvOk = LV.indexOf(s.german) >= LV.indexOf(j.lang);
  return { field: s.field === j.field ? 'ok' : 'no', lang: !lvOk ? 'no' : s.cert.state === 'verified' ? 'ok' : 'warn', docs: s.docs.every(d => d[1] === 'verified') ? 'ok' : 'warn', s, j };
}
const ck = (state, label) => `<span class="ck ${state}">${ic(state === 'ok' ? 'check' : state === 'warn' ? 'clock' : 'x')}${label}</span>`;
const fitChips = a => { const f = fit(a); return `<div class="cks">${ck(f.field, D.FIELDS[f.s.field].de)}${ck(f.lang, 'Deutsch ' + f.s.german + (f.lang === 'warn' ? (f.s.cert.state === 'self' ? ' selbst angegeben' : ' in Prüfung') : ''))}${ck(f.docs, f.docs === 'ok' ? 'Dokumente geprüft' : 'Dokumente in Prüfung')}</div>`; };

/* ui state */
const ui = { mode: location.hash === '#admin' ? 'admin' : 'co', view: location.hash === '#admin' ? 'queue' : 'overview', p: {}, f: { job: 'all', status: 'all', fit: false, level: 'all', cert: false }, modal: null, thread: null, draft: '', onb: 1, pv: 'en', q: null, lastNote: 0,
  form: { type: 'mechatroniker', city: 'Heilbronn', start: '2027-09', seats: 2, lang: 'B1', pay: 1180, perks: ['flat', 'course', 'mentor'], about: 'Familienunternehmen, das Getriebemotoren für Förderanlagen baut. Unsere Azubis arbeiten vom ersten Tag an in echten Projekten mit.' } };
ui.lastNote = st.notes.reduce((m, n) => Math.max(m, n.id), 0);
const $m = document.getElementById('main'), $s = document.getElementById('side'), $t = document.getElementById('toast'), $o = document.getElementById('overlay');
let tt; const toast = m => { $t.textContent = m; $t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $t.classList.remove('on'), 2600); };
const go = (v, p) => { ui.view = v; ui.p = p || {}; render(); $m.scrollTop = 0; };

/* sidebar */
function side() {
  const nNew = myApps().filter(a => a.status === 'submitted').length, nOff = myApps().filter(a => a.status === 'offer').length;
  const unread = myApps().filter(a => { const m = msgs(a); return m.length && m[m.length - 1].from === 'student'; }).length;
  const qn = pendingQueue().length;
  const items = ui.mode === 'co' ? [['overview', 'home', 'Übersicht'], ['jobs', 'brief', 'Stellen'], ['inbox', 'inbox', 'Bewerbungen', nNew], ['messages', 'chat', 'Nachrichten', unread], ['hired', 'route', 'Zusagen', nOff], ['terms', 'euro', 'Konditionen']]
    : [['queue', 'queue', 'Prüfwarteschlange', qn], ['metrics', 'chart', 'Kennzahlen']];
  const act = { applicant: 'inbox', newjob: 'jobs', onboarding: 'overview' }[ui.view] || ui.view;
  $s.innerHTML = `<div class="wm">${MARK('#fff')}TALEMOVE</div>
  ${ui.mode === 'co' ? `<div class="co"><span class="lg">BA</span><div><b>${C.name}</b><small>${ic('shield')}Verifiziert seit ${C.since}</small></div></div>` : `<div class="co"><span class="lg" style="background:var(--acc)">TM</span><div><b>TALEMOVE-Team</b><small style="color:#F2A531">Admin-Bereich</small></div></div>`}
  ${items.map(([k, i, l, n]) => `<button class="nv ${act === k ? 'on' : ''}" data-go="${k}">${ic(i)}${l}${n ? `<span class="bd">${n}</span>` : ''}</button>`).join('')}
  <div class="grow"></div><div class="me"><span class="av">${ui.mode === 'co' ? C.initials : 'LW'}</span><div><b style="font-size:14px">${ui.mode === 'co' ? C.contact : 'Lena Wolff'}</b><small>${ui.mode === 'co' ? C.role : 'Prüfung und Qualität'}</small></div></div>`;
}

/* views */
const V = {};
V.overview = () => {
  const apps = myApps(), act = apps.filter(a => !['rejected', 'withdrawn'].includes(a.status)), c = s => apps.filter(a => a.status === s).length;
  const ints = apps.map(a => ({ a, m: msgs(a).find(m => m.type === 'interview') })).filter(x => x.m && x.a.status === 'interview');
  const neu = apps.filter(a => a.status === 'submitted');
  const tasks = [];
  if (neu.length) tasks.push([`${neu.length} neue Bewerbung${neu.length > 1 ? 'en' : ''} sichten`, 'Im Durchschnitt antworten Betriebe in 3 Tagen.', 'inbox']);
  apps.filter(a => a.status === 'offer').forEach(a => { const j = H.journeyOf(st, a), s = stu(a); if (!j.c1) tasks.push([`Ausbildungsvertrag an ${s.first} senden`, 'Die Unterschrift macht die Provision fällig.', 'hired']); else if (!j.c2) tasks.push([`Vertrag von ${s.first} bei der ${C.ihk} eintragen`, 'Danach startet der TALEMOVE-Partner die Zustimmung der Bundesagentur.', 'hired']); else if (!j.c7) tasks.push([`Anreise von ${s.first} planen`, 'Abholung oder Wegbeschreibung, 1–2 Wochen vor Beginn.', 'hired']); });
  ints.filter(x => x.m.chosen == null).forEach(x => tasks.push([`${stu(x.a).first} hat noch keinen Termin gewählt`, 'Die Einladung wurde gesendet.', 'messages:' + x.a.id]));
  const max = Math.max(1, apps.length);
  const fn = [['Eingegangen', apps.filter(a => a.status !== 'withdrawn').length], ['In Prüfung oder weiter', c('review') + c('interview') + c('offer')], ['Gespräch', c('interview') + c('offer')], ['Zusage', c('offer')]];
  return `<div class="ph"><div><h1>Guten Tag, Herr Brandt</h1><p>${fmtD({ weekday: 'long', day: 'numeric', month: 'long' }, Date.now())} · ${myJobs().length} aktive Ausbildungsstellen in Heilbronn</p></div><button class="b" data-go="newjob">${ic('plus')}Neue Stelle</button></div>
  <div class="kpis"><div class="kpi hl"><small>Neue Bewerbungen</small><b>${c('submitted')}</b><span>noch nicht gesichtet</span></div><div class="kpi"><small>In Prüfung</small><b>${c('review')}</b><span>von Ihnen markiert</span></div><div class="kpi"><small>Gespräche</small><b>${c('interview')}</b><span>vereinbart oder angefragt</span></div><div class="kpi"><small>Zusagen</small><b>${c('offer')}</b><span>von ${myJobs().reduce((s, j) => s + j.seats, 0)} Plätzen</span></div></div>
  <div class="g2"><div class="stack">
   <div class="pn"><h2>Neueste Bewerbungen<button class="b g s" data-go="inbox">Alle ${apps.length} ansehen</button></h2><div class="scroll"><table class="t"><thead><tr><th>Bewerber/in</th><th>Stelle</th><th>Abgleich</th><th>Status</th></tr></thead><tbody>${act.slice(0, 5).map(rowShort).join('')}</tbody></table></div></div>
   <div class="pn"><h2>Ihr Auswahlprozess<small>alle Stellen</small></h2><div class="funnel">${fn.map(([l, n], i) => `<div class="fr ${i === 3 ? 'ac' : ''}"><span>${l}</span><div class="tr"><i style="width:${n / max * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  </div><div class="stack">
   <div class="pn"><h2>Nächste Gespräche</h2>${ints.length ? ints.map(({ a, m }) => { const s = stu(a); return m.chosen == null ? `<div class="li"><span class="dt"><small>offen</small></span><div class="tx"><b>${s.name}</b><small>Wartet auf Terminwahl</small></div></div>` : `<div class="li"><span class="dt"><b>${fmtD({ day: 'numeric', timeZone: 'Europe/Berlin' }, m.slots[m.chosen])}</b><small>${fmtD({ month: 'short', timeZone: 'Europe/Berlin' }, m.slots[m.chosen])}</small></span><div class="tx"><b>${s.name}</b><small>${hm(m.slots[m.chosen], 'Europe/Berlin')} Uhr · bei ${s.first} ${hm(m.slots[m.chosen], 'Asia/Jakarta')} Uhr (WIB)</small></div><button class="b g s" data-act="video">${ic('video')}Beitreten</button></div>`; }).join('') : '<p class="empty">Keine Gespräche geplant.</p>'}</div>
   <div class="pn"><h2>Zu erledigen</h2>${tasks.length ? tasks.map(([b, s, g]) => `<button class="li" style="width:100%;border-left:0;border-right:0;border-bottom:0;background:none;text-align:left" data-go="${g}"><span class="av" style="background:var(--accS)">${ic('check')}</span><div class="tx"><b>${b}</b><small>${s}</small></div>${ic('chevR')}</button>`).join('') : '<p class="empty">Alles erledigt.</p>'}</div>
  </div></div>`;
};
const rowShort = a => { const s = stu(a), j = D.job(a.jobId); return `<tr class="cl ${a.status === 'submitted' ? 'new' : ''}" data-go="applicant:${a.id}"><td><div class="who"><span class="av">${s.initials}</span><div><b>${s.name}</b><small>${ago(a.created)}</small></div></div></td><td>${jt(j)}</td><td>${fitChips(a)}</td><td>${pill(a.status)}</td></tr>`; };
V.jobs = () => `<div class="ph"><div><h1>Ausbildungsstellen</h1><p>Alle Anzeigen werden für Bewerber automatisch ins Indonesische und Englische übersetzt.</p></div><button class="b" data-go="newjob">${ic('plus')}Neue Stelle</button></div>
  <div class="pn"><div class="scroll"><table class="t"><thead><tr><th>Stelle</th><th>Beginn</th><th>Deutsch</th><th class="num">Vergütung</th><th class="num">Plätze</th><th class="num">Bewerbungen</th><th>Status</th></tr></thead><tbody>
  ${myJobs().map(j => { const ap = myApps().filter(a => a.jobId === j.id), nw = ap.filter(a => a.status === 'submitted').length, off = ap.filter(a => a.status === 'offer').length;
    return `<tr class="cl" data-act="jobapps:${j.id}"><td><div class="who"><span class="av" style="border-radius:10px;background:var(--navy);color:#fff">${ic('brief')}</span><div><b>${jt(j)}</b><small>${j.city} · ${D.FIELDS[j.field].de}${j.custom ? ' · neu veröffentlicht' : ''}</small></div></div></td><td>${month(j.start)}</td><td>${j.lang}</td><td class="num">${money(j.pay)}</td><td class="num">${off} / ${j.seats}</td><td class="num"><b>${ap.length}</b>${nw ? ` <span class="pill submitted">${nw} neu</span>` : ''}</td><td><span class="pill offer">Aktiv</span></td></tr>`; }).join('')}</tbody></table></div></div>`;
V.newjob = () => {
  const f = ui.form, ty = D.TYPES[f.type], L = ui.pv;
  return `<button class="crumb" data-go="jobs">${ic('chevL')}Stellen</button><div class="ph"><div><h1>Neue Ausbildungsstelle</h1><p>Fünf Minuten, dann sehen geprüfte Bewerberinnen und Bewerber Ihre Anzeige in der App.</p></div></div>
  <div class="g2"><div class="pn"><div class="fg">
   <label class="fl full"><span>Ausbildungsberuf</span><select id="f-type" class="in">${Object.keys(D.TYPES).map(k => `<option value="${k}" ${k === f.type ? 'selected' : ''}>${D.TYPES[k].title.de} (${D.TYPES[k].years.toLocaleString('de-DE')} Jahre)</option>`).join('')}</select></label>
   <label class="fl"><span>Fachrichtung</span><input class="in" value="${D.FIELDS[ty.field].de}" readonly></label>
   <label class="fl"><span>Standort</span><input id="f-city" class="in" value="${esc(f.city)}"></label>
   <label class="fl"><span>Ausbildungsbeginn</span><select id="f-start" class="in">${['2027-08', '2027-09', '2027-10', '2028-08'].map(m => `<option value="${m}" ${m === f.start ? 'selected' : ''}>${month(m)}</option>`).join('')}</select></label>
   <label class="fl"><span>Anzahl Plätze</span><input id="f-seats" class="in" type="number" min="1" max="20" value="${f.seats}"></label>
   <div class="fl"><span>Benötigtes Deutschniveau</span><div class="segm">${['A2', 'B1', 'B2'].map(l => `<button data-act="flang:${l}" class="${f.lang === l ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <label class="fl"><span>Vergütung 1. Ausbildungsjahr (brutto, Monat)</span><input id="f-pay" class="in" type="number" step="10" value="${f.pay}"></label>
   <div class="fl full"><span>Das bieten Sie</span><div class="perks">${Object.keys(D.PERKS).map(k => `<label><input type="checkbox" data-perk="${k}" ${f.perks.includes(k) ? 'checked' : ''}>${D.PERKS[k].de}</label>`).join('')}</div></div>
   <label class="fl full"><span>Kurzbeschreibung des Betriebs</span><textarea id="f-about" class="in">${esc(f.about)}</textarea></label>
  </div><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px"><button class="b g" data-go="jobs">Abbrechen</button><button class="b" data-act="publish">Stelle veröffentlichen</button></div></div>
  <div class="pv"><div class="pn"><h2>So sehen Bewerber Ihre Anzeige<div class="segm">${[['en', 'EN'], ['id', 'ID']].map(([k, l]) => `<button data-act="pv:${k}" class="${L === k ? 'on' : ''}">${l}</button>`).join('')}</div></h2>
   <div class="mini"><div class="sc"><div class="hero"><svg viewBox="0 0 300 92" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">${[0, 1, 2, 3, 4].map(i => `<circle cx="260" cy="110" r="${30 + i * 28}" fill="none" stroke="#fff" stroke-opacity="${.16 - i * .025}" stroke-width="12"/>`).join('')}</svg></div><div class="lgo">BA</div>
   <div class="bd"><h3>${ty.title[L]}</h3><div style="color:var(--mute)">${C.name} · ${esc(f.city)}</div>
   <div class="fx"><div><small>${L === 'en' ? 'Start' : 'Mulai'}</small><b>${new Intl.DateTimeFormat(L === 'en' ? 'en-GB' : 'id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(f.start + '-01T12:00:00Z'))}</b></div><div><small>${L === 'en' ? 'German level' : 'Level bahasa Jerman'}</small><b>${f.lang}</b></div><div><small>${L === 'en' ? 'Training pay' : 'Gaji pelatihan'}</small><b>${new Intl.NumberFormat(L === 'en' ? 'en-GB' : 'id-ID', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(+f.pay || 0)}</b></div><div><small>${L === 'en' ? 'Duration' : 'Durasi'}</small><b>${ty.years.toLocaleString(L === 'en' ? 'en-GB' : 'id-ID')} ${L === 'en' ? 'years' : 'tahun'}</b></div></div>
   <div class="mtn">${L === 'en' ? 'Machine-translated from German' : 'Diterjemahkan otomatis dari bahasa Jerman'}</div>
   <h4>${L === 'en' ? 'What you will do' : 'Yang akan kamu kerjakan'}</h4><ul>${ty.tasks[L].slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul>
   <h4>${L === 'en' ? 'What we offer' : 'Yang kami tawarkan'}</h4><ul>${f.perks.slice(0, 4).map(k => `<li>${D.PERKS[k][L]}</li>`).join('')}</ul></div>
   <div class="ap">${L === 'en' ? 'Apply with my profile' : 'Lamar dengan profilku'}</div></div></div>
   <p class="note">${ic('info')}Aufgaben und Leistungen werden aus geprüften Vorlagen übersetzt. Ihre Kurzbeschreibung erscheint im Prototyp auf Deutsch.</p></div></div></div>`;
};
V.inbox = () => {
  const f = ui.f, all = myApps();
  const list = all.filter(a => (f.job === 'all' || a.jobId === f.job) && (f.status === 'all' || a.status === f.status) && (!f.fit || fit(a).field === 'ok') && (f.level === 'all' || LV.indexOf(stu(a).german) >= LV.indexOf(f.level)) && (!f.cert || stu(a).cert.state === 'verified'));
  return `<div class="ph"><div><h1>Bewerbungseingang</h1><p>Jede Bewerbung ist mit den Anforderungen der Stelle abgeglichen. Dokumente hat TALEMOVE vorab geprüft.</p></div></div>
  <div class="flt"><select class="sel" id="ff-job" aria-label="Stelle"><option value="all">Alle Stellen</option>${myJobs().map(j => `<option value="${j.id}" ${f.job === j.id ? 'selected' : ''}>${jt(j)}</option>`).join('')}</select>
   <select class="sel" id="ff-status" aria-label="Status"><option value="all">Alle Status</option>${Object.keys(STL).filter(k => k !== 'withdrawn').map(k => `<option value="${k}" ${f.status === k ? 'selected' : ''}>${STL[k]}</option>`).join('')}</select>
   <select class="sel" id="ff-level" aria-label="Deutschniveau"><option value="all">Deutsch: alle</option>${['A2', 'B1', 'B2'].map(l => `<option value="${l}" ${f.level === l ? 'selected' : ''}>Deutsch: mind. ${l}</option>`).join('')}</select>
   <label class="tg"><input type="checkbox" id="ff-fit" ${f.fit ? 'checked' : ''}>Passende Fachrichtung</label><label class="tg"><input type="checkbox" id="ff-cert" ${f.cert ? 'checked' : ''}>Nur geprüfte Sprachzertifikate</label>
   <span class="cnt">${list.length} von ${all.length}</span></div>
  <div class="pn" style="padding:6px 6px"><div class="scroll"><table class="t"><thead><tr><th>Bewerber/in</th><th>Stelle</th><th>Fachrichtung</th><th>Deutsch</th><th>Dokumente</th><th>Eingang</th><th>Status</th></tr></thead><tbody>
  ${list.length ? list.map(a => { const x = fit(a); return `<tr class="cl ${a.status === 'submitted' ? 'new' : ''}" data-go="applicant:${a.id}"><td><div class="who"><span class="av">${x.s.initials}</span><div><b>${x.s.name}</b><small>${x.s.age} Jahre · ${x.s.school}</small></div></div></td><td>${jt(x.j)}</td>
   <td>${ck(x.field, D.FIELDS[x.s.field].de)}</td><td>${ck(x.lang, x.s.german + (x.s.cert.state === 'verified' ? ' geprüft' : x.s.cert.state === 'self' ? ' selbst angegeben' : ' in Prüfung'))}${x.lang === 'no' ? `<small style="display:block;color:var(--mute);font-size:12px;margin-top:3px">gefordert ${x.j.lang}${x.s.extra ? ' · ' + x.s.extra : ''}</small>` : ''}</td><td>${ck(x.docs, x.docs === 'ok' ? 'vollständig' : 'in Prüfung')}</td><td style="white-space:nowrap">${day(a.created)}</td><td>${pill(a.status)}</td></tr>`; }).join('') : `<tr><td colspan="7" class="empty" style="text-align:center;padding:30px">Keine Bewerbungen für diese Filter.</td></tr>`}</tbody></table></div></div>`;
};
V.applicant = () => {
  const a = H.find(st, ui.p.id); if (!a) return V.inbox();
  const x = fit(a), s = x.s, j = x.j, ms = msgs(a), inv = ms.filter(m => m.type === 'interview').pop(), active = !['rejected', 'withdrawn', 'offer'].includes(a.status);
  const btns = [];
  if (a.status === 'submitted') btns.push(`<button class="b g" data-act="review:${a.id}">In Prüfung nehmen</button>`);
  if (['submitted', 'review'].includes(a.status)) btns.push(`<button class="b n" data-act="m-invite:${a.id}">${ic('video')}Zum Gespräch einladen</button>`);
  if (a.status === 'interview') btns.push(`<button class="b" data-act="m-offer:${a.id}">Zusage geben</button>`);
  if (active) btns.push(`<button class="b r" data-act="m-reject:${a.id}">Absage</button>`);
  btns.push(`<button class="b g" data-go="messages:${a.id}">${ic('chat')}Nachricht</button>`);
  const reqRow = (label, need, have, state) => `<div><b>${label}</b><small>Gefordert: ${need} · Vorhanden: ${have}</small></div><div>${ck(state, state === 'ok' ? 'erfüllt' : state === 'warn' ? 'teilweise' : 'nicht erfüllt')}</div>`;
  return `<button class="crumb" data-go="inbox">${ic('chevL')}Bewerbungseingang</button>
  <div class="pn" style="margin-bottom:16px"><div class="hdr"><span class="av lg">${s.initials}</span><div><h1>${s.name}</h1><p style="margin:4px 0 0;color:var(--mute)">${s.age} Jahre · ${s.town} · beworben ${ago(a.created)} auf <b style="color:var(--ink)">${jt(j)}</b></p><div style="margin-top:8px">${pill(a.status)}</div></div><div class="acts">${btns.join('')}</div></div></div>
  <div class="g2"><div class="stack">
   <div class="pn"><h2>Abgleich mit Ihren Anforderungen<small>${jt(j)}</small></h2><div class="req">
    ${reqRow('Fachrichtung', D.FIELDS[j.field].de, `${D.FIELDS[s.field].de} (${D.FIELDS[s.field].smk})`, x.field)}
    ${reqRow('Deutschniveau', j.lang, `${s.german}, ${s.cert.name}${s.cert.state === 'verified' ? ', von TALEMOVE geprüft' : s.cert.state === 'self' ? ', ohne Zertifikat' : ', Zertifikat in Prüfung'}${s.extra && x.lang === 'no' ? ' · ' + s.extra : ''}`, x.lang)}
    ${reqRow('Schulabschluss', 'SMK-Abschluss', `${s.school}, Note ${s.grade}`, 'ok')}
    ${reqRow('Unterlagen', 'vollständig und geprüft', x.docs === 'ok' ? 'alle geprüft' : 'teilweise noch in Prüfung', x.docs)}</div></div>
   <div class="pn"><h2>Profil</h2><dl class="kv"><dt>Schule</dt><dd>${s.school}</dd><dt>Fachrichtung (SMK)</dt><dd>${D.FIELDS[s.field].smk}</dd><dt>Abschlussnote</dt><dd>${s.grade}</dd><dt>Praktikum</dt><dd>${s.internship.co}, ${s.internship.place} · ${s.internship.months} Monate</dd><dt>Sprachen</dt><dd>Deutsch ${s.german} · Indonesisch (Muttersprache)${s.id === 'putri' ? ' · Englisch B1' : ''}</dd><dt>Kenntnisse</dt><dd><div class="tagl">${s.skills.map(k => `<span class="tag">${k}</span>`).join('')}</div></dd></dl></div>
   <div class="pn"><h2>Nachricht zur Bewerbung</h2>${s.motiv ? `<blockquote class="quote">${esc(s.motiv)}</blockquote>${s.motivMT ? `<p class="note">${ic('info')}Automatisch aus dem ${s.lang === 'Englisch' ? 'Englischen' : 'Indonesischen'} übersetzt</p>` : ''}` : '<p class="empty">Keine Nachricht angegeben.</p>'}</div>
  </div><div class="stack">
   <div class="pn"><h2>Dokumente<small>${ic('shield')}geprüft von TALEMOVE</small></h2>${s.docs.map(([n, d]) => `<div class="doc"><span class="fi">${ic('doc')}</span><div class="tx"><b>${n}</b><small>${d === 'verified' ? 'Echtheit geprüft' : 'Prüfung läuft'}</small></div>${d === 'verified' ? ck('ok', 'geprüft') : ck('warn', 'in Prüfung')}<button class="b g s" data-act="docview:${esc(n)}">Ansehen</button></div>`).join('')}</div>
   ${inv ? `<div class="pn"><h2>Video-Gespräch</h2>${inv.chosen == null ? '<p class="empty">Einladung gesendet. Wartet auf Terminwahl.</p>' : `<div class="li" style="padding-top:0"><span class="dt"><b>${fmtD({ day: 'numeric', timeZone: 'Europe/Berlin' }, inv.slots[inv.chosen])}</b><small>${fmtD({ month: 'short', timeZone: 'Europe/Berlin' }, inv.slots[inv.chosen])}</small></span><div class="tx"><b>${hm(inv.slots[inv.chosen], 'Europe/Berlin')} Uhr Deutschland</b><small>${hm(inv.slots[inv.chosen], 'Asia/Jakarta')} Uhr Jakarta (WIB)</small></div><button class="b g s" data-act="video">Beitreten</button></div>`}</div>` : ''}
   <div class="pn"><h2>Verlauf</h2><div class="tl">${a.history.map(h => `<div><b>${h.s === 'submitted' ? 'Bewerbung eingegangen' : STL[h.s]}</b><small>${fmtD({ day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }, h.t)}</small></div>`).join('')}</div></div>
  </div></div>`;
};
V.messages = () => {
  const th = myApps().filter(a => msgs(a).length || a.id === ui.p.id);
  const cur = H.find(st, ui.p.id) || th[0];
  if (!cur) return `<div class="ph"><h1>Nachrichten</h1></div><p class="empty">Noch keine Gespräche.</p>`;
  const s = stu(cur), j = D.job(cur.jobId), ms = msgs(cur);
  const bub = m => {
    if (m.from === 'student') return `<div class="bb st">${esc(m.qkey ? S[m.qkey][2] : m.text)}<div class="mt">${day(m.t)}, ${hm(m.t)} · ${m.qkey ? 'automatisch übersetzt' : 'Originaltext'}</div></div>`;
    const txt = m.key ? fillDe(m, cur) : m.text;
    let h = `<div class="bb co">${esc(txt)}<div class="mt">${day(m.t)}, ${hm(m.t)} · Sie</div></div>`;
    if (m.type === 'interview') h += `<div class="icd"><b>${ic('video')}Terminvorschläge</b>${m.slots.map((x, i) => `<div class="sl ${m.chosen === i ? 'on' : ''}">${fmtD({ weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Berlin' }, x)}, ${hm(x, 'Europe/Berlin')} Uhr <span style="color:var(--mute)">· ${hm(x, 'Asia/Jakarta')} WIB</span>${m.chosen === i ? ' · <b style="display:inline;color:var(--ok)">gewählt</b>' : ''}</div>`).join('')}</div>`;
    return h;
  };
  return `<div class="ph"><div><h1>Nachrichten</h1><p>Sie schreiben auf Deutsch, Bewerber lesen in ihrer Sprache. Nur Sie können ein Gespräch beginnen.</p></div></div>
  <div class="msgw"><div class="thl">${th.map(a => { const x = stu(a), m = msgs(a), l = m[m.length - 1]; return `<button class="th ${a.id === cur.id ? 'on' : ''}" data-go="messages:${a.id}"><span class="av">${x.initials}</span><span class="tx"><b>${x.name}</b><small>${l ? esc(l.from === 'student' ? (l.qkey ? S[l.qkey][2] : l.text) : (l.key ? fillDe(l, a) : l.text)) : 'Neues Gespräch'}</small></span>${l && l.from === 'student' ? '<span class="pill submitted">neu</span>' : ''}</button>`; }).join('')}</div>
   <div class="conv"><div class="ch"><span class="av">${s.initials}</span><div class="tx"><b>${s.name}</b><div style="font-size:13px;color:var(--mute)">${jt(j)} · ${STL[cur.status]}</div></div><button class="b g s" data-go="applicant:${cur.id}">Profil</button>${['submitted', 'review'].includes(cur.status) ? `<button class="b n s" data-act="m-invite:${cur.id}">${ic('video')}Termin vorschlagen</button>` : ''}</div>
   <div class="cb" id="cb">${ms.length ? ms.map(bub).join('') : '<p class="empty" style="text-align:center;margin:auto">Schreiben Sie die erste Nachricht.</p>'}</div>
   <div class="cf"><div class="tpl">${TPL.map((x, i) => `<button data-act="tpl:${i}">${x[0]}</button>`).join('')}</div><div class="row"><textarea id="draft" rows="2" placeholder="Nachricht an ${s.first} schreiben" aria-label="Nachricht">${esc(ui.draft)}</textarea><button class="b" data-act="csend:${cur.id}">${ic('send')}Senden</button></div></div></div></div>`;
};
const TPL = [['Unterlagen nachfordern', 'Hallo {first}, könntest du uns bitte noch dein letztes Praktikumszeugnis hochladen? Vielen Dank!'], ['Anreise klären', 'Hallo {first}, wir holen dich am Flughafen Stuttgart ab. Gib uns bitte Bescheid, sobald dein Flug feststeht.'], ['Danke für die Rückmeldung', 'Vielen Dank für deine Rückmeldung, {first}! Wir melden uns bald bei dir.']];
const fillDe = (m, a) => { const s = stu(a), j = D.job(a.jobId); return D.MSG[m.key].de.split('{first}').join(s.first).split('{contact}').join(j.contact).split('{start}').join(month(j.start)); };
V.hired = () => {
  const off = myApps().filter(a => a.status === 'offer');
  return `<div class="ph"><div><h1>Zusagen</h1><p>Vom Vertrag bis zum ersten Arbeitstag. Dieselbe Checkliste sieht Ihre neue Auszubildende in der App.</p></div></div>
  ${off.length ? `<div class="hire">${off.map(a => { const s = stu(a), j = D.job(a.jobId), jr = H.journeyOf(st, a), n = D.JOURNEY.filter(x => jr[x.key]).length;
    return `<div class="pn"><div class="hdr"><span class="av">${s.initials}</span><div><b style="font-size:17px">${s.name}</b><div style="font-size:13.5px;color:var(--mute)">${jt(j)} · Beginn ${month(j.start)} · ${n} von 9 Schritten erledigt</div></div><div class="acts"><button class="b g s" data-go="messages:${a.id}">${ic('chat')}Nachricht</button><button class="b g s" data-go="applicant:${a.id}">Profil</button></div></div>
    <div class="steps9">${D.JOURNEY.map(x => { const d = !!jr[x.key], mine = x.owner === 'co'; return `<button class="s9 ${d ? 'done' : ''} ${mine ? 'mine' : ''}" ${mine ? `data-act="cstep:${a.id}:${x.key}"` : 'disabled style="cursor:default"'} title="${mine ? 'Ihre Aufgabe: zum Abhaken klicken' : ''}"><span class="o ${x.owner}">${{ you: 'Azubi', co: 'Sie', tm: 'TALEMOVE' }[x.owner]}</span>${x.t.de}${d ? ic('check') : ''}</button>`; }).join('')}</div>
    <p class="note">${ic('info')}Gestrichelte Schritte erledigen Sie. Ein Klick hakt sie ab, die App von ${s.first} aktualisiert sich sofort.</p>
    ${jr.c1 ? `<div class="fee due">${ic('euro')}Provision fällig: Der Ausbildungsvertrag ist unterschrieben. Die Rechnung kommt per E-Mail.</div>` : `<div class="fee wait">${ic('clock')}Provision noch nicht fällig. Sie wird mit der Unterschrift des Ausbildungsvertrags fällig.</div>`}</div>`; }).join('')}</div>` : `<div class="pn"><p class="empty">Noch keine Zusagen. Sobald Sie jemandem zusagen, erscheint hier die gemeinsame Checkliste.</p></div>`}`;
};
const FEE = 3000;
V.terms = () => {
  const off = myApps().filter(a => a.status === 'offer');
  return `<div class="ph"><div><h1>Konditionen</h1><p>Sie zahlen nur für erfolgreiche Vermittlungen. Für Bewerberinnen und Bewerber ist TALEMOVE immer kostenlos.</p></div></div>
  <div class="pn"><div class="g2e"><div><small style="color:var(--mute);font-weight:700">Provision pro Vermittlung</small><div class="big" style="margin:6px 0">${money(FEE)}</div><span class="sample">${ic('info')}Platzhalterbetrag, Preis noch nicht festgelegt</span><p style="color:var(--mute);margin:12px 0 0">Netto, einmalig pro Auszubildender oder Auszubildendem. Keine Grundgebühr, kein Abo, keine Kosten pro Stellenanzeige.</p></div>
  <div><b>Enthalten</b><ul style="margin:8px 0 0;padding-left:18px;color:var(--mute)"><li>Prüfung von Zeugnissen, Sprachzertifikaten und Pass</li><li>Unbegrenzt viele Stellenanzeigen, automatisch übersetzt</li><li>Begleitung bei Zustimmung der Bundesagentur und Visum durch unseren Partner</li><li>Checkliste bis zum ersten Arbeitstag</li></ul></div></div>
  <div class="rules"><div class="rule"><span class="ic">${ic('doc')}</span><b>Fällig bei Vertragsunterschrift</b><p>Die Provision wird fällig, sobald der Ausbildungsvertrag unterschrieben ist.</p></div><div class="rule"><span class="ic">${ic('refund')}</span><b>Visum abgelehnt? Volle Erstattung</b><p>Wird das Visum abgelehnt, erstatten wir die Provision vollständig oder schreiben sie für eine Nachbesetzung gut, ganz wie Sie möchten.</p></div><div class="rule"><span class="ic">${ic('shield')}</span><b>Keine versteckten Kosten</b><p>Bewerber zahlen nichts. So schreibt es § 296 SGB III für die Ausbildungsvermittlung vor.</p></div></div></div>
  <div class="pn" style="margin-top:16px"><h2>Ihre Vermittlungen</h2><div class="scroll"><table class="t"><thead><tr><th>Auszubildende/r</th><th>Stelle</th><th>Ausbildungsvertrag</th><th>Provision</th><th class="num">Betrag</th></tr></thead><tbody>
  ${off.length ? off.map(a => { const s = stu(a), jr = H.journeyOf(st, a); return `<tr><td><div class="who"><span class="av">${s.initials}</span><b>${s.name}</b></div></td><td>${jt(D.job(a.jobId))}</td><td>${jr.c1 ? ck('ok', 'unterschrieben') : ck('warn', 'ausstehend')}</td><td>${jr.c1 ? '<span class="pill submitted">fällig</span>' : '<span class="pill rejected">noch nicht fällig</span>'}</td><td class="num">${money(FEE)}</td></tr>`; }).join('') : '<tr><td colspan="5" class="empty">Noch keine Vermittlungen.</td></tr>'}</tbody></table></div></div>`;
};
V.onboarding = () => {
  const s = ui.onb, steps = ['Unternehmen', 'Ausbildung', 'Konditionen', 'Prüfung'];
  let b = '';
  if (s === 1) b = `<div class="fg"><label class="fl full"><span>Firmenname</span><input class="in" value="${C.name}"></label><label class="fl"><span>Handelsregister</span><input class="in" value="${C.hrb}"></label><label class="fl"><span>Beschäftigte</span><input class="in" value="${C.staff}"></label><label class="fl"><span>Straße und Hausnummer</span><input class="in" value="${C.street}"></label><label class="fl"><span>PLZ und Ort</span><input class="in" value="${C.zip} ${C.city}"></label><label class="fl"><span>Ansprechperson</span><input class="in" value="${C.contact}, ${C.role}"></label><label class="fl"><span>E-Mail</span><input class="in" value="${C.email}"></label></div>`;
  if (s === 2) b = `<div class="fg"><label class="fl"><span>Zuständige Kammer</span><input class="in" value="${C.ihk}"></label><label class="fl"><span>Ausbildungsberufe</span><input class="in" value="Mechatroniker/in, Elektroniker/in, Industriemechaniker/in"></label>
   <div class="fl full"><span>Nachweise</span><div class="stack" style="gap:8px"><div class="up"><span class="fi" style="width:34px;height:40px;border-radius:7px;background:var(--okS);color:var(--ok);display:grid;place-items:center">${ic('check')}</span><div class="tx"><b>Ausbildereignung (AEVO) Thomas Brandt</b><div style="font-size:13px;color:var(--mute)">PDF · hochgeladen</div></div></div><div class="up"><span class="fi" style="width:34px;height:40px;border-radius:7px;background:var(--okS);color:var(--ok);display:grid;place-items:center">${ic('check')}</span><div class="tx"><b>Handelsregisterauszug</b><div style="font-size:13px;color:var(--mute)">PDF · hochgeladen</div></div></div></div></div></div>`;
  if (s === 3) b = `<div class="prev"><b>Provision pro Vermittlung: ${money(FEE)} netto</b> (Platzhalter). Fällig bei Unterschrift des Ausbildungsvertrags. Bei Visumsablehnung volle Erstattung oder Gutschrift für eine Nachbesetzung.</div>
   <label class="chk"><input type="checkbox" checked>Ich akzeptiere die Konditionen und die AGB.</label><label class="chk"><input type="checkbox" checked>Ich schließe den Auftragsverarbeitungsvertrag (DSGVO) ab. Bewerberdaten werden in der EU gespeichert.</label><label class="chk"><input type="checkbox" checked>Ich bestätige, dass wir Auszubildende nach Tarif oder ortsüblich vergüten.</label>`;
  if (s === 4) b = `<div style="text-align:center;padding:20px 0"><span class="av lg" style="margin:0 auto 14px;background:var(--accS)">${ic('clock')}</span><h2 style="margin:0 0 6px">Danke! TALEMOVE prüft Ihr Unternehmen.</h2><p style="color:var(--mute);margin:0 auto;max-width:46ch">Das dauert meist ein bis zwei Werktage. Wir prüfen Handelsregister, Ausbildungsberechtigung und Ansprechperson. Danach können Sie Stellen veröffentlichen.</p></div>`;
  return `<button class="crumb" data-go="overview">${ic('chevL')}Übersicht</button><div class="ph"><div><h1>Registrierung als Ausbildungsbetrieb</h1><p>So hat sich ${C.short} registriert. Nur geprüfte Betriebe erscheinen in der App.</p></div></div>
  <div class="pn ob"><div class="obs">${steps.map((x, i) => `<div class="${i < s ? 'on' : ''}">${i + 1}. ${x}</div>`).join('')}</div>${b}
  <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px">${s > 1 && s < 4 ? '<button class="b g" data-act="onb:-1">Zurück</button>' : ''}${s < 3 ? '<button class="b" data-act="onb:1">Weiter</button>' : s === 3 ? '<button class="b" data-act="onb:1">Zur Prüfung senden</button>' : '<button class="b n" data-go="overview">Zum Dashboard</button>'}</div></div>`;
};

/* admin */
function pendingQueue() {
  const q = [];
  const d = st.student.docs, pend = Object.keys(d).filter(k => d[k] === 'review');
  if (st.student.wizardDone && pend.length) q.push({ id: 'putri', kind: 'student', name: D.STUDENT.name, sub: `${D.STUDENT.school} · ${D.FIELDS.mech.smk}`, items: pend.map(k => ({ langcert: 'telc Deutsch B1', passport: 'Reisepass' })[k] || k), keys: pend, days: 0, live: true });
  D.QUEUE.forEach(x => { if (st.queue[x.id] === 'pending') q.push(x); });
  return q;
}
V.queue = () => {
  const q = pendingQueue(); const cur = q.find(x => x.id === ui.q) || q[0];
  return `<div class="ph"><div><h1>Prüfwarteschlange</h1><p>Jedes Profil und jeder Betrieb wird einmal geprüft, bevor er freigeschaltet wird.</p></div><span class="sample">${q.length} offen · Ziel: unter 2 Werktagen</span></div>
  ${q.length ? `<div class="q"><div>${q.map(x => `<button class="qi ${cur && cur.id === x.id ? 'on' : ''}" data-act="qsel:${x.id}"><span class="av" style="${x.kind === 'company' ? 'border-radius:10px;background:var(--navy);color:#fff' : ''}">${x.kind === 'company' ? ic('brief') : x.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span class="tx"><b>${x.name}</b><small>${x.kind === 'company' ? 'Betrieb' : 'Schüler/in'} · ${x.items.length} Prüfpunkt${x.items.length > 1 ? 'e' : ''} · ${x.days ? `seit ${x.days} Tag${x.days > 1 ? 'en' : ''}` : 'neu'}</small></span>${x.live ? '<span class="pill submitted">live</span>' : ''}</button>`).join('')}</div>
  <div class="pn"><h2>${cur.name}<small>${cur.sub}</small></h2>
   <div class="paper"><b style="font-size:14px">${cur.items[0]}</b><div style="color:var(--mute);margin-top:2px">${cur.kind === 'company' ? 'Amtsgericht · Auszug vom ' + fmtD({ day: 'numeric', month: 'long', year: 'numeric' }, Date.now() - 5 * 864e5) : 'Hochgeladen in der App · PDF'}</div>${[90, 75, 82, 60, 88, 40].map(w => `<div class="ln" style="width:${w}%"></div>`).join('')}<div class="stamp">ECHT-<br>HEITS-<br>PRÜFUNG</div></div>
   <div style="margin-top:12px">${(cur.kind === 'company' ? ['Handelsregister-Eintrag stimmt mit Angaben überein', 'Ausbildungsberechtigung bei der Kammer bestätigt', 'Ansprechperson telefonisch verifiziert'] : ['Name stimmt mit dem Reisepass überein', 'Zertifikatsnummer beim Prüfungsanbieter bestätigt', 'Dokument vollständig und lesbar']).map(c => `<label class="chk"><input type="checkbox" checked>${c}</label>`).join('')}</div>
   <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px"><button class="b r" data-act="qno:${cur.id}">Rückfrage stellen</button><button class="b" data-act="qok:${cur.id}">${ic('check')}${cur.kind === 'company' ? 'Betrieb freischalten' : 'Dokumente freigeben'}</button></div>
   ${cur.live ? `<p class="note">${ic('info')}Putri bekommt nach der Freigabe sofort eine Benachrichtigung in der App.</p>` : ''}</div></div>`
    : `<div class="pn"><p class="empty">Keine offenen Prüfungen. ${st.student.wizardDone ? '' : 'Sobald Putri ihr Profil in der App absendet, erscheint es hier.'}</p></div>`}`;
};
V.metrics = () => {
  const live = H.allApps(st).length, offers = H.allApps(st).filter(a => a.status === 'offer').length;
  const weeks = [3, 5, 4, 8, 11, 9, 14, live + 6];
  const max = Math.max(...weeks), fn = [['Registriert', 186], ['Profil geprüft', 142], ['Beworben', 97], ['Gespräch', 31], ['Zusage', 9 + offers]];
  const fields = [['Mechatronik', 41], ['Elektrotechnik', 27], ['Maschinenbau', 19], ['Gastgewerbe', 13]];
  return `<div class="ph"><div><h1>Kennzahlen der Pilotphase</h1><p>Stand ${fmtD({ day: 'numeric', month: 'long', year: 'numeric' }, Date.now())} · 3 Partner-SMKs · 18 geprüfte Betriebe</p></div><span class="sample">${ic('info')}Beispieldaten für die Demo, keine echten Zahlen</span></div>
  <div class="kpis"><div class="kpi hl"><small>Zusagen</small><b>${9 + offers}</b><span>seit Pilotstart</span></div><div class="kpi"><small>Geprüfte Profile</small><b>142</b><span>von 186 registriert</span></div><div class="kpi"><small>Aktive Stellen</small><b>${D.JOBS.length + 18}</b><span>18 Betriebe</span></div><div class="kpi"><small>Zeit bis zur Prüfung</small><b>1,6 Tage</b><span>Median</span></div><div class="kpi"><small>Antwortzeit Betriebe</small><b>3,1 Tage</b><span>bis zur ersten Nachricht</span></div></div>
  <div class="g2e"><div class="pn"><h2>Bewerbungen pro Woche<small>letzte 8 Wochen</small></h2><div class="bars">${weeks.map((n, i) => `<div><b>${n}</b><i style="height:${n / max * 100}%"></i><small>${i === 7 ? 'diese' : 'KW ' + (42 + i)}</small></div>`).join('')}</div></div>
  <div class="pn"><h2>Vom Profil zur Zusage</h2><div class="funnel">${fn.map(([l, n], i) => `<div class="fr ${i === 4 ? 'ac' : ''}"><span>${l}</span><div class="tr"><i style="width:${n / 186 * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  <div class="pn"><h2>Bewerbungen nach Fachrichtung<small>Anteil in %</small></h2><div class="funnel">${fields.map(([l, n]) => `<div class="fr"><span>${l}</span><div class="tr"><i style="width:${n / 41 * 100}%"></i></div><b>${n}</b></div>`).join('')}</div></div>
  <div class="pn"><h2>Qualität</h2><div class="funnel"><div class="fr ac"><span>Zertifikate echt</span><div class="tr"><i style="width:97%"></i></div><b>97%</b></div><div class="fr"><span>Betriebe freigeschaltet</span><div class="tr"><i style="width:86%"></i></div><b>86%</b></div><div class="fr"><span>Antwortquote</span><div class="tr"><i style="width:92%"></i></div><b>92%</b></div></div></div></div>`;
};

/* modals */
function modal() {
  const m = ui.modal; if (!m) { $o.innerHTML = ''; return; }
  let h = '';
  if (m.kind === 'invite') { const a = H.find(st, m.id), s = stu(a), sl = ST.slots();
    h = `<h3>${s.first} zum Video-Gespräch einladen</h3><p>${s.first} sieht beide Termine in deutscher und indonesischer Zeit und wählt einen aus.</p>
    ${sl.map(x => `<div class="sl">${fmtD({ weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Berlin' }, x)}, ${hm(x, 'Europe/Berlin')} Uhr <span style="color:var(--mute)">· ${hm(x, 'Asia/Jakarta')} Uhr WIB</span></div>`).join('')}
    <div class="prev" style="margin-top:12px">${esc(D.MSG.invite.de)}</div><div class="ft"><button class="b g" data-act="mx">Abbrechen</button><button class="b n" data-act="invite:${a.id}">${ic('send')}Einladung senden</button></div>`; }
  if (m.kind === 'offer') { const a = H.find(st, m.id), s = stu(a);
    h = `<h3>${s.first} eine Zusage geben</h3><div class="prev">${esc(fillDe({ key: 'offer' }, a))}</div>
    <div class="fee due" style="margin-top:12px">${ic('euro')}<span>Die Provision von ${money(FEE)} (Platzhalter) wird erst bei Unterschrift des Ausbildungsvertrags fällig. Bei Visumsablehnung erstatten wir vollständig.</span></div>
    <label class="chk" style="margin-top:8px"><input type="checkbox" id="m-ok">Ich habe die Konditionen gelesen.</label><div class="ft"><button class="b g" data-act="mx">Abbrechen</button><button class="b" id="m-send" data-act="offer:${a.id}" disabled>Zusage senden</button></div>`; }
  if (m.kind === 'reject') { const a = H.find(st, m.id), s = stu(a);
    h = `<h3>Absage an ${s.first}</h3><p>Diese Nachricht wird übersetzt und in der App angezeigt.</p><div class="prev">${esc(fillDe({ key: 'reject' }, a))}</div><div class="ft"><button class="b g" data-act="mx">Abbrechen</button><button class="b r" data-act="reject:${a.id}">Absage senden</button></div>`; }
  if (m.kind === 'doc') h = `<h3>${esc(m.name)}</h3><p>Vorschau im Prototyp</p><div class="paper" style="min-height:300px"><b>${esc(m.name)}</b>${[92, 70, 85, 55, 90, 66, 78, 40].map(w => `<div class="ln" style="width:${w}%"></div>`).join('')}<div class="stamp">GEPRÜFT<br>TALE-<br>MOVE</div></div><div class="ft"><button class="b n" data-act="mx">Schließen</button></div>`;
  $o.innerHTML = `<div class="mo" data-act="mxo"><div class="md" role="dialog" aria-modal="true">${h}</div></div>`;
}

/* render */
function render() {
  side();
  const v = V[ui.view] || V.overview;
  $m.innerHTML = `<div class="wrap">${v()}</div>`;
  modal();
  document.querySelectorAll('.mode button').forEach(b => b.classList.toggle('on', b.dataset.mode === ui.mode));
  const cb = document.getElementById('cb'); if (cb) cb.scrollTop = 1e6;
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-go],[data-mode]'); if (!el) return;
  if (el.dataset.mode) { ui.mode = el.dataset.mode; ui.view = ui.mode === 'co' ? 'overview' : 'queue'; ui.p = {}; return render(); }
  if (el.dataset.go) { const [v, id] = el.dataset.go.split(':'); if (v === 'onboarding') ui.onb = 1; if (v === 'messages' && id) ui.draft = ''; return go(v, id ? { id } : {}); }
  const [a, b, c] = el.dataset.act.split(':');
  if (a === 'mxo' && e.target !== el) return;
  ({
    mx: () => { ui.modal = null; modal(); }, mxo: () => { ui.modal = null; modal(); },
    video: () => toast('Der Video-Call startet in der fertigen Version direkt hier.'),
    jobapps: () => { ui.f.job = b; go('inbox'); },
    review: () => { A.markReview(b); toast('Status „In Prüfung“ gesetzt. Die Bewerberin wurde benachrichtigt.'); },
    'm-invite': () => { ui.modal = { kind: 'invite', id: b }; modal(); }, 'm-offer': () => { ui.modal = { kind: 'offer', id: b }; modal(); }, 'm-reject': () => { ui.modal = { kind: 'reject', id: b }; modal(); },
    invite: () => { ui.modal = null; A.invite(b); toast('Einladung gesendet.'); }, offer: () => { ui.modal = null; A.offer(b); toast('Zusage gesendet. Die Checkliste ist gestartet.'); }, reject: () => { ui.modal = null; A.reject(b); toast('Absage gesendet.'); },
    docview: () => { ui.modal = { kind: 'doc', name: el.dataset.act.slice(8) }; modal(); },
    tpl: () => { const a_ = H.find(st, ui.p.id) || myApps().find(x => msgs(x).length); ui.draft = TPL[+b][1].split('{first}').join(a_ ? stu(a_).first : ''); const d = document.getElementById('draft'); if (d) { d.value = ui.draft; d.focus(); } },
    csend: () => { const d = document.getElementById('draft'); const v = (d ? d.value : ui.draft).trim(); if (!v) return; ui.draft = ''; ui.p = { id: b }; A.companyText(b, v); },
    cstep: () => { A.toggleStep(c, b); }, flang: () => { ui.form.lang = b; render(); }, pv: () => { ui.pv = b; render(); },
    publish: () => { const f = ui.form, ty = D.TYPES[f.type], ab = f.about.trim() || 'Ausbildungsbetrieb in Heilbronn.';
      A.publishJob({ type: f.type, field: ty.field, company: C.name, short: C.short, city: f.city || 'Heilbronn', state: 'Baden-Württemberg', region: 'south', lang: f.lang, start: f.start, pay: +f.pay || 1100, staff: C.staff, perks: f.perks.slice(), contact: C.contact, color: '#13294B', seats: +f.seats || 1, about: { de: ab, en: ab, id: ab } });
      go('jobs'); toast('Stelle veröffentlicht. Sie ist jetzt in der App sichtbar.'); },
    onb: () => { ui.onb = Math.max(1, Math.min(4, ui.onb + +b)); render(); },
    qsel: () => { ui.q = b; render(); },
    qok: () => { if (b === 'putri') A.verifyAll(); else A.queue(b, 'ok'); ui.q = null; toast(b === 'putri' ? 'Freigegeben. Putri wurde benachrichtigt.' : 'Freigeschaltet.'); },
    qno: () => toast('Rückfrage wird in der fertigen Version per App und E-Mail gestellt.'),
    reset: () => { A.reset(); ui.view = ui.mode === 'co' ? 'overview' : 'queue'; ui.p = {}; ui.modal = null; ui.lastNote = 0; toast('Demo zurückgesetzt.'); }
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
  if (id === 'f-pay') { ui.form.pay = e.target.value; const pv = document.querySelector('.pv'); if (pv) { render(); const el = document.getElementById('f-pay'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ui.modal) { ui.modal = null; modal(); } if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'draft') { e.preventDefault(); const b = document.querySelector('[data-act^="csend"]'); b && b.click(); } });

/* live updates from the app */
ST.on(s => {
  st = s;
  const nw = st.notes.filter(n => n.id > ui.lastNote); ui.lastNote = st.notes.reduce((m, n) => Math.max(m, n.id), 0);
  const ap = nw.find(n => n.kind === 'applied'); if (ap) toast('Neue Bewerbung eingegangen: Putri Ayu Lestari');
  const focused = document.activeElement && ['draft', 'f-city', 'f-about', 'f-seats', 'f-pay'].includes(document.activeElement.id);
  if (!focused) render(); else side();
});
/* desktop layout everywhere: scale the 1360px design down to narrower windows */
function fitZoom() {
  const z = Math.min(1, innerWidth / 1360), b = document.body;
  b.style.zoom = z < 1 ? z : ''; b.style.width = z < 1 ? (innerWidth / z) + 'px' : ''; b.style.height = (innerHeight / z) + 'px';
}
addEventListener('resize', fitZoom); fitZoom();
render();
}
