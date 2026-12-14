/* TALEMOVE student app prototype */
{
const D = TM.data, ST = TM.store, A = ST.A, H = ST.H, S = TM.S;
Object.assign(S, {
  w_b1: ['Only companies checked by TALEMOVE', 'Hanya perusahaan yang diperiksa TALEMOVE', 'Nur von TALEMOVE geprüfte Betriebe'],
  w_b2: ['One profile for every application', 'Satu profil untuk semua lamaran', 'Ein Profil für alle Bewerbungen'],
  w_b3: ['Free for students, always', 'Gratis untuk siswa, selamanya', 'Für Schüler immer kostenlos'],
  wiz_title: ['Your profile', 'Profilmu', 'Dein Profil'], cv_auto: ['Created from your profile', 'Dibuat dari profilmu', 'Aus deinem Profil erstellt'],
  your_msg: ['Your message', 'Pesanmu', 'Deine Nachricht'], sent_on: ['Sent {d}', 'Dikirim {d}', 'Gesendet am {d}']
});
const LI = { en: 0, id: 1, de: 2 }, LOC = { en: 'en-GB', id: 'id-ID', de: 'de-DE' };
let st = ST.get();
const lang = () => st.lang || 'en';
const t = (k, v) => { const r = S[k]; let s = r ? r[LI[lang()]] : k; if (!s && r) s = r[0]; if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; };
const L = o => o ? (o[lang()] || o.en) : '';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5zM12 6v14.5"/>', bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>',
  bm: '<path d="M6 3h12v18l-6-4.5L6 21z"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevL: '<path d="m15 5-7 7 7 7"/>', chevR: '<path d="m9 5 7 7-7 7"/>', upload: '<path d="M12 15V4M7 9l5-5 5 5M4 20h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  vol: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>', send: '<path d="M4 12 20 4l-5 16-3.5-6.5z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  euro: '<path d="M17 6.5a7 7 0 1 0 0 11M4 10h9M4 14h9"/>', lang: '<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 3-3 7-7 8M13 21l4-10 4 10M14.5 17.5h5"/>',
  sig: '<path d="M4 18h2v-3H4zM9 18h2v-6H9zM14 18h2V9h-2zM19 18h2V6h-2z" fill="currentColor" stroke="none"/>', bat: '<rect x="2" y="7" width="18" height="10" rx="2.5"/><rect x="4" y="9" width="12" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M22 10.5v3"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const MARK = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 31 A13 13 0 0 1 31 24" fill="none" stroke="#F2A531" stroke-width="5" stroke-linecap="round"/><polygon points="26,22 37,21 32,31" fill="#F2A531"/><circle cx="7" cy="31" r="4" fill="currentColor"/></svg>`;

/* formatting */
const fmt = (o, d) => { try { return new Intl.DateTimeFormat(LOC[lang()], o).format(d); } catch (e) { return new Date(d).toDateString(); } };
const month = ym => fmt({ month: 'long', year: 'numeric', timeZone: 'UTC' }, new Date(ym + '-01T12:00:00Z'));
const money = n => new Intl.NumberFormat(LOC[lang()], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const day = ts => fmt({ day: 'numeric', month: 'short' }, new Date(ts));
const hm = (ts, tz) => fmt({ hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }, new Date(ts));
const slotDay = ts => fmt({ weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Berlin' }, new Date(ts));
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const meets = req => LV.indexOf(req) <= LV.indexOf(D.STUDENT.german);
const initials = j => j.company.replace(/GmbH|&|Söhne/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('');
const fieldName = (f, o) => o || lang() === 'de' ? D.FIELDS[f].de : L(D.FIELDS[f]);
const jt = (j, o) => o || lang() === 'de' ? D.TYPES[j.type].title.de : L(D.TYPES[j.type].title);
const fill = (s, v) => { for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; };

/* ui state */
const ui = { stack: [], filt: { q: '', field: 'all', region: 'all', level: 'all' }, orig: false, wStep: 1, uploading: null, motiv: '', appsTab: 'active', gfield: 'mech', morig: {}, read: {}, lastNote: 0, dlg: null, sheet: null, consent: false, notif: true, sentApp: null };
const startStack = () => !st.student.registered ? [{ s: 'welcome' }] : !st.student.wizardDone ? [{ s: 'wizard' }] : [{ s: 'home' }];
ui.stack = startStack();
ui.lastNote = st.notes.reduce((m, n) => Math.max(m, n.id), 0);
st.msgs.forEach(m => { ui.read[m.id] = 1; });

const $app = document.getElementById('app'), $toast = document.getElementById('toast'), $nb = document.getElementById('nb');
const top = () => ui.stack[ui.stack.length - 1];
const go = (s, p) => { ui.stack.push({ s, p: p || {} }); ui.sheet = null; render(true); };
const back = () => { if (ui.stack.length > 1) ui.stack.pop(); ui.sheet = null; render(true); };
const tab = s => { ui.stack = [{ s }]; ui.sheet = null; render(true); };
let toastT; const toast = m => { $toast.textContent = m; $toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $toast.classList.remove('on'), 2200); };

/* pieces */
const hd = (title, o = {}) => `<div class="hd">${o.back ? `<button class="ib" data-act="back" aria-label="Back">${ic('chevL')}</button>` : ''}${o.left || ''}<h1>${title}${o.sub ? `<div class="sub">${o.sub}</div>` : ''}</h1>${o.right || ''}</div>`;
const langSw = () => `<div class="lang" role="group" aria-label="Language">${['id', 'en', 'de'].map(l => `<button data-act="lang:${l}" class="${lang() === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div>`;
const logo = (j, sz) => `<div class="logo" style="background:${j.color}${sz ? `;width:${sz}px;height:${sz}px;font-size:${sz * .36}px;border-radius:${sz * .27}px` : ''}">${initials(j)}</div>`;
const saved = id => st.student.saved.includes(id);
const levelTag = l => `<span class="tag ${meets(l) ? 'a' : ''}">${meets(l) ? ic('check') : ''}${t('german')} ${l}</span>`;
const jc = j => `<div class="jc" role="button" tabindex="0" data-go="job:${j.id}"><div class="top">${logo(j)}<div><b>${jt(j)}</b><small>${esc(j.company)} · ${esc(j.city)}</small></div></div>
  <button class="ib bm ${saved(j.id) ? 'on' : ''}" data-act="save:${j.id}" aria-label="Save">${ic('bm')}</button>
  <div class="tags">${levelTag(j.lang)}<span class="tag">${ic('cal')}${month(j.start)}</span><span class="tag">${money(j.pay)}</span></div></div>`;
const stIc = s => s === 'verified' || s === 'done' ? `<span class="st ok">${ic('check')}</span>` : s === 'review' ? `<span class="st rv">${ic('clock')}</span>` : `<span class="st ms">${ic('upload')}</span>`;
const stTag = s => s === 'verified' ? `<span class="tag ok">${t('verified')}</span>` : s === 'done' ? `<span class="tag ok">${t('complete')}</span>` : s === 'review' ? `<span class="tag rv">${t('in_review')}</span>` : `<span class="tag">${t('missing')}</span>`;
const apTag = s => `<span class="tag ${({ submitted: '', review: 'rv', interview: 'a', offer: 'ok', rejected: 'no', withdrawn: 'no' })[s]}">${t('s_' + s)}</span>`;
const ORDER = ['submitted', 'review', 'interview', 'offer'];
const msgText = (m, orig) => { if (!m.key) return (lang() !== 'de' && !orig && m.textEn) || m.text || ''; const a = st.apps.find(x => x.id === m.appId), j = D.job(a.jobId); return fill((orig || lang() === 'de') ? D.MSG[m.key].de : L(D.MSG[m.key]), { first: D.STUDENT.first, contact: j.contact, start: orig || lang() === 'de' ? new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(j.start + '-01T12:00:00Z')) : month(j.start) }); };
const unread = () => st.msgs.some(m => m.from === 'company' && !ui.read[m.id]);
const docOk = k => ['verified', 'done'].includes(st.student.docs[k]);

function filtered() {
  const f = ui.filt, q = f.q.trim().toLowerCase();
  return D.JOBS.filter(j => (f.field === 'all' || j.field === f.field) && (f.region === 'all' || j.region === f.region) && (f.level === 'all' || LV.indexOf(j.lang) <= LV.indexOf(f.level)) &&
    (!q || [j.company, j.city, j.state, ...Object.values(D.TYPES[j.type].title), ...Object.values(D.FIELDS[j.field])].join(' ').toLowerCase().includes(q)));
}

/* screens */
const SC = {};
SC.welcome = () => {
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647; const dots = []; for (let y = 0; y < 9; y++) for (let x = 0; x < 30; x++) { const dx = x - 15, dy = y - 4; if (rnd() < .55 - Math.hypot(dx / 15, dy / 5) * .35) dots.push(`<circle cx="${x * 11.5 + 6}" cy="${y * 15 + 30}" r="1.6"/>`); }
  return { dark: true, raw: `<div class="sc" style="padding:0">
  <div class="wtop"><div class="wm" style="font-size:20px">${MARK}TALEMOVE</div>
   <svg class="map" viewBox="0 0 346 190" role="img" aria-label="From Bandung to Germany">
    <g fill="#2E4A78">${dots.join('')}</g>
    <path d="M300 150 C 250 20, 110 0, 52 62" fill="none" stroke="#F2A531" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>
    <circle cx="300" cy="150" r="7" fill="#F2A531"/><circle cx="300" cy="150" r="14" fill="none" stroke="#F2A531" opacity=".4"/>
    <circle cx="52" cy="62" r="7" fill="#fff"/><circle cx="52" cy="62" r="14" fill="none" stroke="#fff" opacity=".4"/>
    <g transform="translate(172 44) rotate(-12)"><path d="M-13 0 L13 0 M2 -8 L8 0 L2 8 M-9 -4 L-6 0 L-9 4" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
    <text x="300" y="182" fill="#C9D3E6" font-size="13" font-weight="700" text-anchor="middle">Bandung</text><text x="52" y="96" fill="#C9D3E6" font-size="13" font-weight="700" text-anchor="middle">Heilbronn</text>
   </svg></div>
  <div style="padding:22px 22px 8px"><h1 class="big">${t('welcome_title')}</h1><p class="muted" style="margin:0">${t('welcome_sub')}</p>
   <ul class="ul" style="margin:14px 0 18px">${['w_b1', 'w_b2', 'w_b3'].map(k => `<li>${ic('check')}${t(k)}</li>`).join('')}</ul>
   <div class="small muted" style="font-weight:700;margin-bottom:8px">${t('choose_lang')}</div>
   <div class="seg">${[['id', 'Bahasa Indonesia'], ['en', 'English'], ['de', 'Deutsch']].map(([l, n]) => `<button data-act="lang:${l}" class="${lang() === l ? 'on' : ''}">${n}</button>`).join('')}</div></div></div>
  <div class="ft" style="flex-direction:column;border:0;background:none"><button class="btn" data-go="register">${t('get_started')}</button><button class="lnk" data-act="proto">${t('have_account')}</button></div>` };
};
SC.register = () => ({
  hd: hd(t('reg_title'), { back: true }), body: `<p class="muted" style="margin:0 0 16px">${t('reg_sub')}</p>
  <label class="fld"><span>${t('smk_code')}</span><input id="f-code" class="inp okb" value="${D.STUDENT.code}"><div class="hint">${ic('check')}${D.STUDENT.school} · ${t('code_ok')}</div></label>
  <label class="fld"><span>${t('f_name')}</span><input id="f-name" class="inp" value="${D.STUDENT.name}"></label>
  <label class="fld"><span>${t('f_email')}</span><input id="f-mail" class="inp" type="email" value="${D.STUDENT.email}"></label>
  <label class="fld"><span>${t('f_phone')}</span><input id="f-phone" class="inp" value="${D.STUDENT.phone}"></label>
  <label class="fld"><span>${t('f_pw')}</span><input id="f-pw" class="inp" type="password" value="talemove2027"></label>
  <label class="chk"><input id="consent" type="checkbox" ${ui.consent ? 'checked' : ''}>${t('consent')}</label>`,
  ft: `<button class="btn" data-act="register" ${ui.consent ? '' : 'disabled'}>${t('create_acc')}</button>`
});
const docRow = (key, name, sub, state) => {
  if (ui.uploading === key) return `<div class="doc"><div class="fi">${ic('doc')}</div><div class="tx"><b>${name}</b><small>${t('upload')}…</small></div><span class="spin"></span></div>`;
  if (state === 'missing') return `<button class="doc up" data-act="upload:${key}"><div class="fi">${ic('upload')}</div><div class="tx"><b>${name}</b><small>${t('tap_upload')}</small></div></button>`;
  return `<div class="doc"><div class="fi">${ic('doc')}</div><div class="tx"><b>${name}</b><small>${sub}</small></div>${stTag(state)}</div>`;
};
SC.wizard = () => {
  const s = ui.wStep, P = D.STUDENT, d = st.student.docs;
  const ro = (lbl, v, ok) => `<label class="fld"><span>${lbl}</span><input class="inp ${ok ? 'okb' : ''}" value="${esc(v)}"></label>`;
  let body = `<div class="wsteps">${[1, 2, 3, 4].map(i => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div><h2 style="font-size:22px;margin:16px 0 12px">${t('w' + s)}</h2>`;
  if (s === 1) body += `<div class="banner">${ic('info')}${t('prefilled')}</div>` + ro(t('f_name'), P.name) + ro(t('birth'), fmt({ day: 'numeric', month: 'long', year: 'numeric' }, new Date(P.born + 'T12:00:00'))) + ro(t('town'), P.town) + ro(t('f_email'), P.email) + ro(t('f_phone'), P.phone);
  if (s === 2) body += `<div class="banner">${ic('info')}${t('prefilled')}</div>` + ro(t('school'), P.school, 1) + ro(t('field'), D.FIELDS.mech.smk + ' · ' + fieldName('mech')) + ro(t('grad'), P.grad) + ro(t('grade'), P.grade) + ro(t('intern'), `${P.internship.co}, ${P.internship.place} · ${t('months', { n: P.internship.months })}`);
  if (s === 3) body += `<div class="card list" style="padding:0 14px">
     <div class="li"><div class="tx"><b>${t('indonesian')}</b><small>${t('native')}</small></div></div>
     <div class="li"><div class="tx"><b>${t('english')}</b><small>B1</small></div><span class="tag">${t('self_rated')}</span></div>
     <div class="li"><div class="tx"><b>${t('german')}</b><small>B1</small></div><span class="tag a">${ic('check')}B1</span></div></div>
   <div class="sec" style="margin-top:18px">${t('german')}</div>${docRow('a2', 'Goethe-Zertifikat A2', '2025', 'verified')}${docRow('langcert', t('d_b1'), 'Nov 2026 · PDF', d.langcert)}
   <button class="btn gh sm" data-act="proto" style="margin-top:4px">+ ${t('add_cert')}</button><p class="small muted" style="margin-top:12px">${t('lang_note')}</p>`;
  if (s === 4) body += docRow('dip', t('d_diploma'), t('from_smk'), 'verified') + docRow('tr', t('d_transcript'), t('from_smk'), 'verified') + docRow('passport', t('d_passport'), 'PDF · 2 MB', d.passport) + docRow('cv', t('d_cv'), t('cv_auto'), 'done') + `<div class="banner" style="margin-top:12px">${ic('shield')}${t('privacy_sub')}</div>`;
  return { hd: hd(t('wiz_title'), { sub: t('step_of', { n: s, m: 4 }), right: langSw() }), body,
    ft: `${s > 1 ? `<button class="btn gh sm" data-act="wback">${t('back')}</button>` : ''}<button class="btn" data-act="${s < 4 ? 'wnext' : 'finish'}">${s < 4 ? t('next') : t('finish')}</button>` };
};
SC.status = () => {
  const n = H.verifiedCount(st), ok = H.verified(st), d = st.student.docs;
  const items = [['personal', t('p_personal'), D.STUDENT.name], ['smk', t('p_smk'), t('p_smk_n')], ['schooldocs', t('p_schooldocs'), t('from_smk')], ['langcert', t('p_langcert'), 'telc Deutsch B1'], ['passport', t('p_passport'), 'PDF'], ['cv', t('p_cv'), t('cv_auto')]];
  return { tab: 'home', hd: hd(t('status_title'), { back: ui.stack.length > 1 }), body: `
  <div class="navycard row" style="gap:16px"><div class="ring" style="--p:${n / 6 * 100}"><span>${n}/6</span></div><div><b style="font-size:17px">${t('x_verified', { n, m: 6 })}</b><p class="small" style="margin:4px 0 0;color:#DCE3F0">${ok ? t('status_ok') : t('status_wait')}</p></div></div>
  <div class="card list" style="padding:0 14px;margin-top:12px">${items.map(([k, ti, sub]) => `<div class="li">${stIc(d[k])}<div class="tx"><b>${ti}</b><small>${sub}</small></div>${stTag(d[k])}</div>`).join('')}</div>
  <div class="sec">${t('can_now')}</div>
  <div class="card list" style="padding:0 14px"><div class="li"><span class="st ok">${ic('check')}</span><div class="tx"><b>${t('can_browse')}</b></div></div><div class="li"><span class="st ok">${ic('check')}</span><div class="tx"><b>${t('can_learn')}</b></div></div>
  <div class="li">${ok ? `<span class="st ok">${ic('check')}</span>` : `<span class="st lk">${ic('lock')}</span>`}<div class="tx"><b>${t('can_apply')}</b>${ok ? '' : `<small>${t('after_check')}</small>`}</div></div></div>`,
    ft: `<button class="btn" data-act="tab:jobs">${t('go_jobs')}</button>` };
};
SC.home = () => {
  const ok = H.verified(st), n = H.verifiedCount(st), off = H.offerApp(st), apps = st.apps.filter(a => a.status !== 'withdrawn');
  const g = D.GLOSSARY[D.STUDENT.field], w = g[Math.floor(Date.now() / 864e5) % g.length];
  const ms = D.JOBS.slice().sort((a, b) => (b.field === 'mech') - (a.field === 'mech') || meets(b.lang) - meets(a.lang)).slice(0, 3);
  let b = '';
  if (off) { const j = D.job(off.jobId), done = D.JOURNEY.filter(x => st.journey[x.key]).length;
    b += `<div class="ocard" role="button" tabindex="0" data-go="journey"><small style="color:var(--acc);font-weight:800;position:relative">${esc(j.company)}</small><b style="margin:4px 0 10px">${t('journey')}</b><div class="bar" style="max-width:75%;position:relative"><i style="width:${done / 9 * 100}%"></i></div><small style="display:block;margin-top:6px;color:#DCE3F0;position:relative">${t('steps_done', { n: done, m: 9 })}</small></div>`; }
  b += ok ? `<div class="card row" role="button" tabindex="0" data-go="status" style="margin-top:${off ? 12 : 0}px"><span class="st ok">${ic('shield')}</span><div class="tx" style="flex:1"><b>${t('home_ok')}</b><div class="small muted">${t('home_ok_sub')}</div></div>${ic('chevR')}</div>`
    : `<div class="navycard" role="button" tabindex="0" data-go="status"><div class="row" style="justify-content:space-between"><b>${t('home_review')}</b><span class="small" style="color:#DCE3F0">${t('x_verified', { n, m: 6 })}</span></div><div class="bar" style="margin-top:10px"><i style="width:${n / 6 * 100}%"></i></div><p class="small" style="margin:8px 0 0;color:#DCE3F0">${t('status_wait')}</p></div>`;
  if (apps.length) b += `<div class="sec">${t('your_apps')}<button class="lnk" data-act="tab:applied">${t('see_all')}</button></div><div class="card list" style="padding:0 14px">${apps.slice(-2).reverse().map(a => { const j = D.job(a.jobId); return `<div class="li" role="button" tabindex="0" data-go="application:${a.id}">${logo(j, 38)}<div class="tx"><b>${jt(j)}</b><small>${esc(j.company)}</small></div>${apTag(a.status)}</div>`; }).join('')}</div>`;
  b += `<div class="sec">${t('matches')}<button class="lnk" data-act="tab:jobs">${t('see_all')}</button></div>${ms.map(jc).join('')}`;
  b += `<div class="sec">${t('word_day')}</div><div class="card gl" style="padding:14px"><b><span class="${w[1]}">${w[1]}</span> ${w[0]}</b><small>${lang() === 'id' ? w[3] : w[2]}</small><button class="ib" data-act="speak:${esc((w[1] ? w[1] + ' ' : '') + w[0])}" aria-label="${t('listen')}">${ic('vol')}</button></div>`;
  const fa = D.ARTICLES.find(a => a.id === 'a_german');
  b += `<button class="feat" data-go="article:a_german" style="margin-top:12px">${arcSvg()}<small>${t('cat_german')}</small><b>${L(fa.t)}</b><span class="small" style="color:#DCE3F0">${t('min_read', { n: fa.min })}</span></button>`;
  return { tab: 'home', hd: `<div class="hd"><button class="av" style="width:40px;height:40px;border:0;font-size:14px" data-go="profile" aria-label="${t('prof_title')}">${D.STUDENT.initials}</button><h1>${t('hi', { n: D.STUDENT.first })}<div class="sub">${D.STUDENT.school}</div></h1>${langSw()}</div>`, body: b };
};
const arcSvg = () => `<svg class="arc" viewBox="0 0 100 100" aria-hidden="true"><path d="M15 90 A38 38 0 0 1 85 70" fill="none" stroke="#F2A531" stroke-width="12" stroke-linecap="round"/><polygon points="72,62 98,60 86,86" fill="#F2A531"/></svg>`;
SC.jobs = () => {
  const f = ui.filt, n = (f.region !== 'all') + (f.level !== 'all');
  return { tab: 'jobs', hd: hd(t('jobs_title'), { right: `<button class="ib" data-go="saved" aria-label="${t('saved')}">${ic('bm')}</button>` }), body: `
  <label class="search">${ic('search')}<input id="q" type="search" value="${esc(f.q)}" placeholder="${t('search_ph')}" aria-label="${t('search_ph')}"></label>
  <div class="chips"><button class="chip ${n ? 'on' : ''}" data-act="fsheet">${ic('filter')}${t('filters')}${n ? ' · ' + n : ''}</button>${['all', 'mech', 'elec', 'mecheng', 'hosp'].map(k => `<button class="chip ${f.field === k ? 'on' : ''}" data-act="field:${k}">${k === 'all' ? t('all') : fieldName(k)}</button>`).join('')}</div>
  <div id="res">${results()}</div>` };
};
const results = () => { const r = filtered(); return `<p class="small muted" style="margin:2px 0 10px;font-weight:700">${t('results', { n: r.length })}</p>${r.length ? r.map(jc).join('') : `<div class="card" style="text-align:center;padding:28px"><p class="muted" style="margin:0 0 12px">${t('no_results')}</p><button class="btn gh sm" data-act="freset">${t('reset')}</button></div>`}`; };
SC.saved = () => { const js = st.student.saved.map(D.job); return { tab: 'jobs', hd: hd(t('saved'), { back: true }), body: js.length ? js.map(jc).join('') : `<p class="muted" style="text-align:center;margin-top:40px">${t('no_saved')}</p>` }; };
SC.job = p => {
  const j = D.job(p.id), o = ui.orig, ty = D.TYPES[j.type], LG = o ? 'de' : lang(), ok = H.verified(st), app = H.appFor(st, j.id), fOk = j.field === D.STUDENT.field;
  const pat = Array.from({ length: 7 }, (_, i) => `<circle cx="330" cy="170" r="${40 + i * 34}" fill="none" stroke="#fff" stroke-opacity="${.16 - i * .018}" stroke-width="14"/>`).join('');
  const btn = app ? `<button class="btn nv" data-go="application:${app.id}">${t('applied_btn')}</button>` : ok ? `<button class="btn" data-go="apply:${j.id}">${t('apply_btn')}</button>` : `<button class="btn" data-go="status" style="background:#E9E5DD;color:var(--mute)">${ic('lock')}${t('apply_locked')}</button>`;
  return { tab: 'jobs', raw: `<div class="sc" style="padding:0"><div class="hero" style="background:${j.color}"><svg viewBox="0 0 390 150" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">${pat}</svg>
   <button class="ib l" data-act="back" aria-label="Back">${ic('chevL')}</button><button class="ib r bm ${saved(j.id) ? 'on' : ''}" data-act="save:${j.id}" aria-label="Save">${ic('bm')}</button></div>
   <div style="position:relative;height:0"><div class="logo" style="position:absolute;left:16px;top:-30px;width:60px;height:60px;border-radius:16px;font-size:20px;background:${j.color};border:3px solid var(--bg)">${initials(j)}</div></div>
   <div style="padding:40px 16px 24px"><h1 style="font-size:22px;line-height:1.2;margin:0 0 4px;letter-spacing:-.01em">${jt(j, o)}</h1><p class="muted" style="margin:0">${esc(j.company)} · ${esc(j.city)}, ${esc(j.state)}</p>
   <div class="facts"><div><small>${t('start')}</small><b>${month(j.start)}</b></div><div><small>${t('duration')}</small><b>${t('years', { n: ty.years.toLocaleString(LOC[lang()]) })}</b></div><div><small>${t('pay')}</small><b>${money(j.pay)}</b><small>${t('per_month')}</small></div><div><small>${t('level')}</small><b>${j.lang}</b></div></div>
   ${lang() !== 'de' ? `<div class="mt"><span>${o ? t('orig_on') : t('mt_note')}</span><button data-act="orig">${o ? t('show_trans') : t('show_orig')}</button></div>` : ''}
   <div class="sec">${t('about_co')}</div><p style="margin:0">${j.about[LG]}</p><p class="small muted" style="margin:6px 0 0">${t('staff', { n: j.staff })} · ${fieldName(j.field, o)}</p>
   <div class="sec">${t('you_do')}</div><ul class="ul">${ty.tasks[LG].map(x => `<li>${ic('chevR')}${x}</li>`).join('')}</ul>
   <div class="sec">${t('we_offer')}</div><ul class="ul">${j.perks.map(k => `<li>${ic('check')}${D.PERKS[k][LG]}</li>`).join('')}</ul>
   <div class="sec">${t('your_match')}</div><div class="card"><ul class="ul match">
    <li>${fOk ? ic('check') : `<svg class="i x" viewBox="0 0 24 24">${P.x}</svg>`}${t(fOk ? 'm_field' : 'm_field_no', { f: fieldName(j.field) })}</li>
    <li>${meets(j.lang) ? ic('check') : `<svg class="i x" viewBox="0 0 24 24">${P.x}</svg>`}${t('m_lang', { l: j.lang, m: D.STUDENT.german })}</li>
    <li>${ok ? ic('check') : `<svg class="i" viewBox="0 0 24 24" style="color:#9A6206">${P.clock}</svg>`}${t(ok ? 'm_ver' : 'm_ver_no')}</li></ul></div></div></div>
   <div class="ft">${btn}</div>` };
};
SC.apply = p => {
  const j = D.job(p.id), P_ = D.STUDENT;
  const docs = [t('d_diploma'), t('d_transcript'), 'telc Deutsch B1', 'Goethe A2', t('d_passport'), t('d_cv')];
  return { hd: hd(t('ap_title'), { back: true, sub: esc(j.company) }), body: `
  <div class="sec" style="margin-top:4px">${t('ap_see', { c: esc(j.short) })}</div>
  <div class="card"><div class="row"><div class="av">${P_.initials}</div><div><b>${P_.name}</b><div class="small muted">${t('age', { n: P_.age })} · ${P_.town}</div></div></div>
   <div class="tags" style="margin-top:12px"><span class="tag ok">${ic('check')}${fieldName(P_.field)}</span><span class="tag ok">${ic('check')}${t('german')} B1 · ${t('verified')}</span><span class="tag">${P_.school}</span></div>
   <p class="small" style="margin:12px 0 0"><b>${t('intern')}:</b> ${P_.internship.co}, ${t('months', { n: P_.internship.months })}</p>
   <div style="border-top:1px solid var(--line);margin-top:12px;padding-top:10px"><div class="small muted" style="font-weight:700;margin-bottom:6px">${t('ap_docs', { n: docs.length })}</div><div class="tags">${docs.map(x => `<span class="tag">${ic('doc')}${x}</span>`).join('')}</div></div></div>
  <div class="sec">${t('ap_motiv')}</div><textarea id="motiv" class="inp" placeholder="${t('ap_motiv_ph')}">${esc(ui.motiv)}</textarea>
  <p class="small muted" style="margin:10px 0 6px">${t('ap_help')}</p><div class="tags">${['intern', 'german', 'why'].map(k => `<button class="chip" data-act="addh:${k}">+ ${t('h_' + k)}</button>`).join('')}</div>
  <div class="banner" style="margin:16px 0 0">${ic('shield')}${t('ap_share', { c: esc(j.short) })}</div>`,
    ft: `<button class="btn" data-act="send:${j.id}">${ic('send')}${t('ap_send')}</button>` };
};
SC.done = p => { const a = st.apps.find(x => x.id === p.id), j = D.job(a.jobId);
  return { tab: 'jobs', raw: `<div class="sc" style="text-align:center;padding-top:30px"><div class="okc"><span>${ic('check')}</span></div><h1 class="big">${t('ap_done')}</h1><p class="muted" style="margin:0 auto 22px;max-width:30ch">${t('ap_done_sub', { c: esc(j.short) })}</p>
   <div class="card row" style="text-align:left">${logo(j)}<div class="tx"><b>${jt(j)}</b><div class="small muted">${esc(j.company)} · ${esc(j.city)}</div></div>${apTag(a.status)}</div></div>
   <div class="ft" style="flex-direction:column"><button class="btn" data-act="viewapp:${a.id}">${t('view_app')}</button><button class="btn gh" data-act="tab:jobs">${t('back_jobs')}</button></div>` }; };
SC.applied = () => {
  const act = ui.appsTab === 'active', list = st.apps.filter(a => act ? !['withdrawn', 'rejected'].includes(a.status) : ['withdrawn', 'rejected'].includes(a.status)).reverse();
  return { tab: 'applied', hd: hd(t('apps_title')), body: `<div class="seg" style="margin-bottom:14px"><button class="${act ? 'on' : ''}" data-act="apps:active">${t('active')}</button><button class="${act ? '' : 'on'}" data-act="apps:closed">${t('closed')}</button></div>
  ${list.length ? list.map(a => { const j = D.job(a.jobId), k = ORDER.indexOf(a.status); return `<div class="jc" role="button" tabindex="0" data-go="application:${a.id}"><div class="top" style="padding-right:0">${logo(j)}<div style="flex:1"><b>${jt(j)}</b><small>${esc(j.company)} · ${t('sent_on', { d: day(a.created) })}</small></div></div>
   <div class="row" style="margin-top:12px;justify-content:space-between">${apTag(a.status)}</div>${k >= 0 ? `<div class="steps4">${ORDER.map((_, i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>`; }).join('')
    : `<div style="text-align:center;padding:40px 10px"><span class="st ms" style="width:64px;height:64px;margin:0 auto 14px">${ic('brief')}</span><p class="muted">${act ? t('no_apps') : t('no_closed')}</p>${act ? `<button class="btn sm" data-act="tab:jobs">${t('go_jobs')}</button>` : ''}</div>`}` };
};
SC.application = p => {
  const a = st.apps.find(x => x.id === p.id), j = D.job(a.jobId), k = ORDER.indexOf(a.status), ms = H.msgsFor(st, a.id);
  const when = s => { const h = a.history.filter(x => x.s === s).pop(); return h ? day(h.t) : ''; };
  let tl = ORDER.map((s, i) => { const cls = k < 0 ? (i === 0 ? 'done' : '') : i < k ? 'done' : i === k ? 'done cur' : ''; const lbl = s === 'offer' && k < 3 ? t('decision') : t('s_' + s);
    return `<div class="it ${cls}"><span class="dt">${i <= k ? ic('check') : ''}</span><b>${lbl}</b><small>${t('tl_' + s)}${when(s) ? ' · ' + when(s) : ''}</small></div>`; }).join('');
  if (k < 0) tl += `<div class="it cur"><span class="dt">${ic('x')}</span><b>${t('s_' + a.status)}</b><small>${when(a.status)}</small></div>`;
  return { tab: 'applied', hd: hd(jt(j), { back: true, sub: esc(j.company) }), body: `
  ${a.status === 'offer' ? `<div class="ocard" style="margin-bottom:16px"><b>${t('offer_card', { c: esc(j.short) })}</b><button class="btn sm" style="margin-top:12px;position:relative" data-go="journey">${t('start_journey')}</button></div>` : ''}
  <div class="card row" role="button" tabindex="0" data-go="job:${j.id}" style="margin-bottom:18px">${logo(j)}<div class="tx" style="flex:1"><b>${esc(j.company)}</b><div class="small muted">${esc(j.city)} · ${month(j.start)}</div></div>${ic('chevR')}</div>
  <div class="tl">${tl}</div>
  ${a.motivation ? `<div class="sec">${t('your_msg')}</div><div class="card"><p style="margin:0">${esc(a.motivation)}</p></div>` : ''}
  <div style="display:grid;gap:10px;margin-top:18px">${ms.length ? `<button class="btn nv" data-go="chat:${a.id}">${ic('chat')}${t('open_chat')}</button>` : ''}${k >= 0 && k < 3 ? `<button class="btn gh" data-act="withdraw:${a.id}">${t('withdraw')}</button>` : ''}</div>` };
};
SC.messages = () => {
  const th = st.apps.filter(a => st.msgs.some(m => m.appId === a.id && m.from === 'company'));
  return { tab: 'msgs', hd: hd(t('msgs_title')), body: th.length ? `<div class="list">${th.map(a => { const j = D.job(a.jobId), ms = H.msgsFor(st, a.id), last = ms[ms.length - 1], un = ms.some(m => m.from === 'company' && !ui.read[m.id]);
    return `<button class="li" data-go="chat:${a.id}">${logo(j)}<div class="tx"><b>${esc(j.company)}${un ? ' <span class="tag ok" style="font-size:11px">●</span>' : ''}</b><small style="display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden">${esc(last.from === 'company' ? msgText(last) : last.qkey ? t(last.qkey) : last.text)}</small></div><span class="small muted">${hm(last.t)}</span></button>`; }).join('')}</div>`
    : `<div style="text-align:center;padding:50px 16px"><span class="st ms" style="width:68px;height:68px;margin:0 auto 14px">${ic('chat')}</span><p class="muted">${t('no_msgs')}</p></div>` };
};
SC.chat = p => {
  const a = st.apps.find(x => x.id === p.id), j = D.job(a.jobId), ms = H.msgsFor(st, a.id);
  ms.forEach(m => { ui.read[m.id] = 1; });
  const bub = m => {
    if (m.from === 'student') return `<div class="bub me">${esc(m.qkey ? t(m.qkey) : m.text)}<div class="meta" style="color:#C9D3E6;justify-content:flex-end">${hm(m.t)}</div></div>`;
    const o = ui.morig[m.id];
    let h = `<div class="bub co">${esc(msgText(m, o))}<div class="meta">${hm(m.t)}${lang() !== 'de' && m.key ? ` · ${t('translated')} · <button data-act="morig:${m.id}">${o ? t('hide_orig') : t('orig')}</button>` : ''}</div></div>`;
    if (m.type === 'interview') h += `<div class="icard"><h4>${ic('video')}${t('video_call')}</h4><div class="small muted">${m.chosen == null ? t('pick_slot') : t('confirmed')}</div>
      ${m.slots.map((s, i) => m.chosen != null && m.chosen !== i ? '' : `<button class="slot ${m.chosen === i ? 'on' : ''}" data-act="slot:${m.id}:${i}" ${m.chosen != null ? 'disabled' : ''}><b>${slotDay(s)}</b><small>${hm(s, 'Europe/Berlin')} ${t('germany')} · ${hm(s, 'Asia/Jakarta')} Jakarta (WIB)</small></button>`).join('')}
      ${m.chosen != null ? `<button class="lnk" style="margin-top:10px" data-act="cal">${t('add_cal')}</button>` : ''}</div>`;
    if (m.type === 'offer') h += `<div class="ocard"><small style="color:var(--acc);font-weight:800;position:relative">${t('offer_msg')}</small><b style="margin:4px 0 0">${t('offer_card', { c: esc(j.short) })}</b><button class="btn sm" style="margin-top:12px;position:relative" data-go="journey">${t('open_journey')}</button></div>`;
    return h;
  };
  return { tab: 'msgs', hd: hd(esc(j.company), { back: true, sub: jt(j), left: logo(j, 38) }), body: `<div class="msgs"><span class="daysep">${t('today')}</span>${ms.map(bub).join('')}</div>`,
    ft: `<div style="width:100%"><div class="qr">${['q1', 'q2'].map(k => `<button data-act="qr:${a.id}:${k}">${t(k)}</button>`).join('')}</div><div class="compose"><input id="cin" placeholder="${t('type_msg')}" aria-label="${t('type_msg')}"><button class="send" data-act="csend:${a.id}" aria-label="Send">${ic('send')}</button></div></div>` };
};
SC.journey = () => {
  const off = H.offerApp(st);
  if (!off) return { tab: 'home', hd: hd(t('journey'), { back: ui.stack.length > 1 }), body: `<div style="text-align:center;padding:40px 10px"><span class="st lk" style="width:72px;height:72px;margin:0 auto 16px">${ic('route')}</span><p class="muted">${t('j_locked')}</p><button class="btn sm" data-act="tab:jobs">${t('go_jobs')}</button></div>` };
  const j = D.job(off.jobId), done = D.JOURNEY.filter(x => st.journey[x.key]).length, nx = D.JOURNEY.find(x => !st.journey[x.key]);
  return { tab: 'home', hd: hd(t('journey'), { back: ui.stack.length > 1 }), body: `
  <div class="navycard"><div class="row" style="justify-content:space-between"><b>${t('j_sub', { s: month(j.start), c: esc(j.short) })}</b></div><div class="bar" style="margin-top:12px"><i style="width:${done / 9 * 100}%"></i></div><p class="small" style="margin:8px 0 0;color:#DCE3F0">${t('steps_done', { n: done, m: 9 })}</p></div>
  <div style="margin-top:8px">${D.JOURNEY.map(x => { const d = !!st.journey[x.key], isN = nx && nx.key === x.key;
    return `<div class="jstep ${d ? 'done' : ''} ${isN ? 'nx' : ''}"><button class="cb" data-act="step:${x.key}" aria-label="${d ? t('undo') : t('mark_done')}">${d ? ic('check') : ''}</button><div><b>${L(x.t)}<span class="ownr ${x.owner}">${t('owner_' + x.owner)}</span></b>${isN ? `<small style="color:#9A6206;font-weight:800;font-size:12px">${t('next_step')}</small>` : ''}${!d ? `<p>${L(x.d)}</p>` : ''}${x.guide && !d ? `<button class="lnk" style="margin-top:6px" data-go="article:${x.guide}">${t('read_guide')}</button>` : ''}</div></div>`; }).join('')}</div>` };
};
SC.learn = () => ({ tab: 'learn', hd: hd(t('learn_title')), body: `
  <button class="feat" data-go="article:a_visa">${arcSvg()}<small>${t('featured')}</small><b>${L(D.ARTICLES[0].t)}</b><span class="small" style="color:#DCE3F0">${t('min_read', { n: 4 })}</span></button>
  <div class="card row" role="button" tabindex="0" data-go="glossary" style="margin-top:12px"><span class="st rv" style="width:44px;height:44px">${ic('lang')}</span><div class="tx" style="flex:1"><b>${t('glossary')}</b><div class="small muted">${t('glossary_sub', { n: 10 })}</div></div>${ic('chevR')}</div>
  ${D.CATS.map(c => `<div class="sec">${t('cat_' + c)}</div><div class="card list" style="padding:0 14px">${D.ARTICLES.filter(a => a.cat === c).map(a => `<button class="li" data-go="article:${a.id}"><span class="st ${a.full ? 'rv' : 'ms'}">${ic('doc')}</span><div class="tx"><b>${L(a.t)}</b><small>${t('min_read', { n: a.min })}</small></div>${ic('chevR')}</button>`).join('')}</div>`).join('')}` });
SC.article = p => { const a = D.ARTICLES.find(x => x.id === p.id);
  return { tab: 'learn', hd: hd('', { back: true }), body: `<div class="art"><span class="tag a">${t('cat_' + a.cat)}</span><h2>${L(a.t)}</h2><p class="small muted" style="margin-bottom:14px">${t('min_read', { n: a.min })}</p><p class="lead">${L(a.lead)}</p>
   ${a.full ? L(a.s).map(([h, x]) => `<h3>${h}</h3><p>${x}</p>`).join('') : `<div class="banner" style="margin-top:16px">${ic('info')}${t('full_soon')}</div>`}
   ${a.cat === 'work' ? `<button class="btn gh" style="margin-top:20px" data-go="glossary">${ic('lang')}${t('glossary')}</button>` : ''}
   ${a.cat === 'visa' ? `<p class="small muted" style="margin-top:20px;border-top:1px solid var(--line);padding-top:12px">${t('asof')}</p>` : ''}</div>` }; };
SC.glossary = () => { const g = D.GLOSSARY[ui.gfield];
  return { tab: 'learn', hd: hd(t('glossary'), { back: true }), body: `<div class="chips">${Object.keys(D.FIELDS).map(k => `<button class="chip ${ui.gfield === k ? 'on' : ''}" data-act="gfield:${k}">${fieldName(k)}</button>`).join('')}</div>
   <p class="small muted" style="margin:0 0 4px">${t('art_hint').replace('der', '<b class="der">der</b>').replace('die', '<b class="die">die</b>').replace('das', '<b class="das">das</b>')}</p>
   <div class="list">${g.map(w => `<div class="gl"><b>${w[1] ? `<span class="${w[1]}">${w[1]}</span> ` : ''}${w[0]}</b><small>${lang() === 'id' ? w[3] : lang() === 'de' ? w[2] + ' · ' + w[3] : w[2]}</small><button class="ib" data-act="speak:${esc((w[1] ? w[1] + ' ' : '') + w[0])}" aria-label="${t('listen')}">${ic('vol')}</button></div>`).join('')}</div>` }; };
SC.profile = () => { const P_ = D.STUDENT, d = st.student.docs, n = H.verifiedCount(st);
  const docs = [[t('d_diploma'), d.schooldocs], [t('d_transcript'), d.schooldocs], ['Goethe-Zertifikat A2', 'verified'], ['telc Deutsch B1', d.langcert], [t('d_passport'), d.passport], [t('d_cv'), d.cv]];
  return { tab: 'home', hd: hd(t('prof_title'), { back: true }), body: `
  <div class="card"><div class="row"><div class="av" style="width:60px;height:60px;font-size:20px">${P_.initials}</div><div><b style="font-size:17px">${P_.name}</b><div class="small muted">${t('age', { n: P_.age })} · ${P_.town}</div></div></div>
   <div class="tags" style="margin-top:12px"><span class="tag a">${fieldName(P_.field)}</span><span class="tag">${P_.school}</span></div></div>
  <div class="card row" role="button" tabindex="0" data-go="status" style="margin-top:10px">${H.verified(st) ? `<span class="st ok">${ic('shield')}</span>` : `<span class="st rv">${ic('clock')}</span>`}<div class="tx" style="flex:1"><b>${t('status_title')}</b><div class="small muted">${t('x_verified', { n, m: 6 })}</div></div>${ic('chevR')}</div>
  <div class="sec">${t('my_docs')}</div><div class="card list" style="padding:0 14px">${docs.map(([x, s]) => `<div class="li">${stIc(s)}<div class="tx"><b style="font-size:14px">${x}</b></div>${stTag(s)}</div>`).join('')}</div>
  <div class="sec">${t('languages')}</div><div class="card list" style="padding:0 14px"><div class="li"><div class="tx"><b>${t('german')}</b><small>Goethe A2 · telc B1</small></div><span class="tag ${d.langcert === 'verified' ? 'ok' : 'rv'}">B1 · ${d.langcert === 'verified' ? t('verified') : t('in_review')}</span></div><div class="li"><div class="tx"><b>${t('english')}</b></div><span class="tag">B1 · ${t('self_rated')}</span></div><div class="li"><div class="tx"><b>${t('indonesian')}</b></div><span class="tag">${t('native')}</span></div></div>
  <div class="sec">${t('skills')}</div><div class="tags">${P_.skills.map(x => `<span class="tag">${x}</span>`).join('')}</div>
  <div class="sec">${t('settings')}</div><div class="card"><div class="small muted" style="font-weight:700;margin-bottom:8px">${t('app_lang')}</div><div class="seg">${[['id', 'Indonesia'], ['en', 'English'], ['de', 'Deutsch']].map(([l, x]) => `<button data-act="lang:${l}" class="${lang() === l ? 'on' : ''}">${x}</button>`).join('')}</div>
   <label class="chk" style="margin-top:14px;justify-content:space-between"><b>${t('notif')}</b><input id="notif" type="checkbox" ${ui.notif ? 'checked' : ''}></label></div>
  <div class="card" style="margin-top:10px"><div class="row">${ic('shield')}<b>${t('privacy')}</b></div><p class="small muted" style="margin:6px 0 0">${t('privacy_sub')}</p></div>
  <div class="card list" style="padding:0 14px;margin-top:10px">${['download_data', 'help', 'delete_acc'].map(k => `<button class="li" data-act="proto"><div class="tx"><b style="font-size:14px;${k === 'delete_acc' ? 'color:var(--no)' : ''}">${t(k)}</b></div>${ic('chevR')}</button>`).join('')}</div>` }; };

/* render */
const TABS = [['home', 'home', 'nav_home'], ['jobs', 'search', 'nav_jobs'], ['applied', 'brief', 'nav_applied'], ['msgs', 'chat', 'nav_msgs'], ['learn', 'book', 'nav_learn']];
const TABSCREEN = { home: 'home', jobs: 'jobs', applied: 'applied', msgs: 'messages', learn: 'learn' };
let lastKey = '';
function render(newScreen) {
  const tp = top(), r = SC[tp.s](tp.p || {}), key = tp.s + JSON.stringify(tp.p || {});
  const prev = document.getElementById('sc'), sy = prev && !newScreen && key === lastKey ? prev.scrollTop : 0;
  const sbar = `<div class="sbar ${r.dark ? 'dark' : ''}"><span>9:41</span><span><svg class="i" viewBox="0 0 24 24">${P.sig}</svg><svg class="i" viewBox="0 0 24 24">${P.bat}</svg></span></div>`;
  let h = sbar + `<div class="view">` + (r.raw || `${r.hd || ''}<div class="sc">${r.body}</div>${r.ft ? `<div class="ft">${r.ft}</div>` : ''}`) + `</div>`;
  if (r.tab) h += `<nav class="tabs">${TABS.map(([k, i, l]) => `<button class="${r.tab === k ? 'on' : ''}" data-act="tab:${k}"><span class="pill">${ic(i)}</span>${t(l)}${k === 'msgs' && unread() ? '<span class="dot"></span>' : ''}</button>`).join('')}</nav>`;
  if (ui.sheet === 'filter') { const f = ui.filt, n = filtered().length;
    h += `<div class="shade" data-act="fclose"><div class="sheet" data-stop="1"><div class="grab"></div><h3>${t('filters')}</h3>
    <div class="lbl">${t('region')}</div><div class="chips">${['all', ...Object.keys(D.REGIONS)].map(k => `<button class="chip ${f.region === k ? 'on' : ''}" data-act="fset:region:${k}">${k === 'all' ? t('all') : L(D.REGIONS[k])}</button>`).join('')}</div>
    <div class="lbl">${t('level')}</div><div class="chips">${['all', 'A2', 'B1', 'B2'].map(k => `<button class="chip ${f.level === k ? 'on' : ''}" data-act="fset:level:${k}">${k === 'all' ? t('all') : t('upto', { l: k })}</button>`).join('')}</div>
    <div class="row" style="margin-top:20px"><button class="btn gh sm" data-act="freset">${t('reset')}</button><button class="btn" data-act="fclose">${t('show_n', { n })}</button></div></div></div>`; }
  if (ui.dlg) { const a = st.apps.find(x => x.id === ui.dlg), j = D.job(a.jobId);
    h += `<div class="shade" style="align-items:center"><div class="dlg" role="dialog" aria-modal="true"><h3>${t('withdraw_q', { c: esc(j.short) })}</h3><p>${t('withdraw_sub')}</p><div class="row"><button class="btn gh" data-act="dlgx">${t('cancel')}</button><button class="btn danger" data-act="dlgok">${t('withdraw')}</button></div></div></div>`; }
  $app.innerHTML = h;
  const sc = $app.querySelector('.sc'); if (sc) { sc.id = 'sc'; sc.scrollTop = sy; if (tp.s === 'chat') { const n = st.msgs.length; if (newScreen || n !== ui.msgN) sc.scrollTop = 1e6; ui.msgN = n; } }
  lastKey = key; renderNotes(tp.s);
}

/* events */
$app.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-go]');
  if (!el) return;
  if (el.dataset.go) { const [s, id] = el.dataset.go.split(':'); return go(s, id ? { id } : {}); }
  const [a, b, c] = el.dataset.act.split(':');
  if (el.classList.contains('shade') && e.target !== el) return;
  ({
    back, proto: () => toast(t('not_in_proto')),
    lang: () => { A.setLang(b); }, tab: () => tab(TABSCREEN[b] || b),
    register: () => { A.register(); ui.stack = [{ s: 'wizard' }]; ui.wStep = 1; render(true); },
    wnext: () => { ui.wStep++; render(true); }, wback: () => { ui.wStep--; render(true); },
    upload: () => { ui.uploading = b; render(); setTimeout(() => { ui.uploading = null; A.upload(b); }, 900); },
    finish: () => { A.finishWizard(); ui.stack = [{ s: 'home' }, { s: 'status' }]; render(true); },
    save: () => { const was = saved(b); A.toggleSave(b); toast(was ? t('unsaved_t') : t('saved_t')); },
    field: () => { ui.filt.field = b; render(); }, fsheet: () => { ui.sheet = 'filter'; render(); },
    fset: () => { ui.filt[b] = c; render(); }, fclose: () => { ui.sheet = null; render(); }, freset: () => { Object.assign(ui.filt, { field: 'all', region: 'all', level: 'all', q: '' }); render(); },
    orig: () => { ui.orig = !ui.orig; render(); }, morig: () => { ui.morig[b] = !ui.morig[b]; render(); },
    addh: () => { const m = document.getElementById('motiv'); ui.motiv = ((m ? m.value : ui.motiv).trim() + ' ' + t('s_' + b)).trim(); render(); },
    send: () => { const m = document.getElementById('motiv'); const id = A.apply(b, m ? m.value.trim() : ui.motiv); ui.motiv = ''; ui.stack.pop(); go('done', { id }); },
    viewapp: () => { ui.stack = [{ s: 'applied' }, { s: 'application', p: { id: b } }]; render(true); },
    apps: () => { ui.appsTab = b; render(); },
    withdraw: () => { ui.dlg = b; render(); }, dlgx: () => { ui.dlg = null; render(); }, dlgok: () => { const id = ui.dlg; ui.dlg = null; A.withdraw(id); },
    slot: () => A.chooseSlot(b, +c), cal: () => toast(t('cal_toast')),
    qr: () => A.studentMsg(b, '', c), csend: () => { const i = document.getElementById('cin'); if (i && i.value.trim()) A.studentMsg(b, i.value.trim()); },
    step: () => A.toggleStep(b), gfield: () => { ui.gfield = b; render(); },
    speak: () => { try { const u = new SpeechSynthesisUtterance(el.dataset.act.slice(6)); u.lang = 'de-DE'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (er) { toast(t('listen')); } }
  }[a] || (() => {}))();
});
$app.addEventListener('keydown', e => { if (e.key === 'Enter') { const el = e.target.closest('[data-go]'); if (el && el.getAttribute('role') === 'button') el.click(); if (e.target.id === 'cin') { const b = $app.querySelector('[data-act^="csend"]'); b && b.click(); } } });
$app.addEventListener('input', e => {
  if (e.target.id === 'q') { ui.filt.q = e.target.value; document.getElementById('res').innerHTML = results(); }
  if (e.target.id === 'motiv') ui.motiv = e.target.value;
});
$app.addEventListener('change', e => { if (e.target.id === 'consent') { ui.consent = e.target.checked; render(); } if (e.target.id === 'notif') ui.notif = e.target.checked; });

/* notifications from company / TALEMOVE */
function checkNotes() {
  const nw = st.notes.filter(n => n.id > ui.lastNote); if (!nw.length) return;
  ui.lastNote = Math.max(...nw.map(n => n.id)); const n = nw[nw.length - 1];
  let ti, sub, dest;
  if (n.kind === 'applied') return;
  if (n.kind === 'verified') { ti = t('n_ver'); sub = t('n_ver_b'); dest = 'status'; }
  else { const a = st.apps.find(x => x.id === n.appId); if (!a) return; const j = D.job(a.jobId), m = H.msgsFor(st, a.id).filter(x => x.from === 'company').pop();
    if (!m) return; ti = j.company; sub = m.type === 'interview' ? t('n_invite') : m.type === 'offer' ? t('n_offer') : msgText(m); dest = 'chat:' + a.id; }
  if (!ui.notif) return;
  $nb.innerHTML = `<span class="ap" style="color:#fff">${MARK}</span><span class="tx"><b>${esc(ti)}</b><small>${esc(sub.length > 90 ? sub.slice(0, 88) + '…' : sub)}</small></span><span class="small muted">${t('now')}</span>`;
  $nb.dataset.dest = dest; $nb.classList.add('on'); clearTimeout($nb._t); $nb._t = setTimeout(() => $nb.classList.remove('on'), 5000);
}
$nb.addEventListener('click', () => { $nb.classList.remove('on'); const [s, id] = ($nb.dataset.dest || '').split(':'); if (!s) return; ui.stack = s === 'chat' ? [{ s: 'messages' }, { s, p: { id } }] : [{ s: 'home' }, { s }]; render(true); });

/* presenter notes (German) */
const NOTES = {
  welcome: ['Begrüßung und Sprachwahl', 'Die Demo läuft auf Englisch. Bahasa Indonesia und Deutsch lassen sich jederzeit umschalten, auch oben auf der Startseite.'],
  register: ['Registrierung mit SMK-Code', 'Nur Schülerinnen und Schüler von Partner-SMKs können sich registrieren. Die Schule bestätigt die Zugehörigkeit. Die Einwilligung zum Datenschutz ist Pflicht.'],
  wizard: ['Profil-Assistent', 'Vier kurze Schritte. Vieles ist von der SMK vorausgefüllt. Putri lädt nur Reisepass und B1-Zertifikat selbst hoch.'],
  status: ['Profilstatus', 'Der zentrale Screen: Was ist geprüft, was fehlt, was darf Putri schon. Bewerben geht erst, wenn TALEMOVE alles geprüft hat.'],
  home: ['Startseite', 'Passende Stellen, Stand der Bewerbungen und tägliches Lernen auf einen Blick.'],
  jobs: ['Stellensuche und Filter', 'Filter nach Branche, Region und Deutschniveau. Alle Betriebe sind von TALEMOVE geprüft.'],
  saved: ['Gemerkte Stellen', 'Während der Profilprüfung kann Putri schon Stellen sammeln.'],
  job: ['Stellendetail', 'Maschinell übersetzt, mit Umschalter auf das deutsche Original. Die Checkliste unten zeigt, wie gut Putri passt.'],
  apply: ['Bewerbung bestätigen', 'Vorschau dessen, was der Betrieb sieht. Damit willigt Putri ein, ihre Unterlagen genau mit diesem Betrieb zu teilen.'],
  done: ['Bewerbung gesendet', 'Die Bewerbung liegt jetzt beim Betrieb. Weiter geht es rechts in der Demo-Steuerung.'],
  applied: ['Meine Bewerbungen', 'Ein Status für alle Beteiligten: Eingereicht, In Prüfung, Gespräch, Zusage.'],
  application: ['Bewerbungsdetail', 'Zeitleiste mit allen Schritten. Zurückziehen ist bis zur Zusage jederzeit möglich.'],
  messages: ['Nachrichten', 'Nur Betriebe eröffnen ein Gespräch. So bleibt der Kanal frei von Spam.'],
  chat: ['Gesprächsverlauf', 'Der Betrieb schreibt auf Deutsch, Putri liest übersetzt. Termine erscheinen in deutscher und indonesischer Zeit.'],
  journey: ['Weg nach Deutschland', 'Nach der Zusage begleitet die App bis zum ersten Arbeitstag: Vertrag, Zustimmung der Bundesagentur, Visum, Ankunft.'],
  learn: ['Infohub', 'Leitfäden zu Visum, Leben in Deutschland, Arbeit und Deutschlernen, dazu ein Fachglossar.'],
  article: ['Infohub-Artikel', 'Kurze, geprüfte Leitfäden mit Stand-Datum. Keine Rechtsberatung, sondern Orientierung.'],
  glossary: ['Fachglossar', 'Wichtige Fachwörter je Fachrichtung, mit Artikelfarbe und Aussprache zum Anhören.'],
  profile: ['Profil und Einstellungen', 'Dokumente mit Prüfstatus, Sprachen, Datenschutz. Die Daten liegen in der EU.']
};
function renderNotes(s) { const el = document.getElementById('now'); if (!el) return; const n = NOTES[s] || ['', '']; el.innerHTML = `<small>Gerade zu sehen</small><b>${n[0]}</b><p>${n[1]}</p>`; }

/* demo controls (German, for the presenter) */
const $demo = document.getElementById('demo');
function renderDemo() {
  const a = H.latestActive(st), stx = a && a.status, inv = a && H.msgsFor(st, a.id).find(m => m.type === 'interview');
  const ver = H.verified(st), steps = [
    ['app', 'Putri registriert sich', 'In der App: Los geht’s, Konto erstellen, Profil ausfüllen.', st.student.wizardDone],
    ['tm', 'TALEMOVE prüft das Profil', 'Im Dashboard: Admin-Bereich.', ver, ['verify', 'Dokumente freigeben', st.student.wizardDone && !ver]],
    ['app', 'Putri bewirbt sich', 'Zum Beispiel bei Brennecke Antriebstechnik, Mechatronik.', st.apps.length > 0],
    ['co', 'Betrieb sichtet die Bewerbung', 'Im Dashboard: Bewerbungseingang.', a && ORDER.indexOf(stx) >= 1, ['review', 'Auf „In Prüfung“ setzen', stx === 'submitted']],
    ['co', 'Betrieb lädt zum Gespräch ein', 'Mit zwei Terminvorschlägen.', a && ORDER.indexOf(stx) >= 2, ['invite', 'Einladung senden', stx === 'review' || stx === 'submitted']],
    ['app', 'Putri wählt einen Termin', 'In der App unter Nachrichten.', inv && inv.chosen != null],
    ['co', 'Betrieb sagt zu', 'Provision wird bei Vertragsunterschrift fällig.', stx === 'offer', ['offer', 'Zusage senden', stx === 'interview']],
    ['app', 'Putri startet ihre Checkliste', 'Weg nach Deutschland, Schritt für Schritt.', Object.values(st.journey).some(Boolean)]
  ];
  const cur = steps.findIndex(s => !s[3]);
  $demo.innerHTML = `<h2>Demo-Steuerung</h2><p>Simuliert die Schritte von Betrieb und TALEMOVE. Dasselbe geht im Dashboard: in einem zweiten Tab öffnen, beide bleiben synchron.</p>
  ${steps.map((s, i) => `<div class="dstep ${s[3] ? 'done' : ''} ${i === cur ? 'cur' : ''}"><span class="n">${s[3] ? '✓' : i + 1}</span><div><span class="who ${s[0]}">${({ app: 'App', tm: 'TALEMOVE', co: 'Betrieb' })[s[0]]}</span><b style="display:inline">${s[1]}</b><small>${s[2]}</small>${s[4] ? `<button class="dbtn" data-demo="${s[4][0]}" ${s[4][2] ? '' : 'disabled'}>${s[4][1]}</button>` : ''}</div></div>`).join('')}
  <div class="dfoot"><a class="dlink" href="../dashboard/" target="_blank" rel="noopener">Dashboard in neuem Tab öffnen</a><button data-demo="skip">Zum geprüften Profil springen</button><button data-demo="reset">Demo zurücksetzen</button></div>`;
}
$demo.addEventListener('click', e => {
  const b = e.target.closest('[data-demo]'); if (!b || b.disabled) return; const a = H.latestActive(st);
  ({ verify: () => A.verifyAll(), review: () => a && A.markReview(a.id), invite: () => a && A.invite(a.id), offer: () => a && A.offer(a.id),
     skip: () => { A.skipToVerified(); ui.stack = [{ s: 'home' }]; ui.lastNote = 0; render(true); },
     reset: () => { A.reset(); ui.stack = startStack(); ui.wStep = 1; ui.consent = false; ui.lastNote = 0; ui.read = {}; render(true); } }[b.dataset.demo] || (() => {}))();
});
const dt = document.getElementById('dtoggle'); if (dt) dt.addEventListener('click', () => $demo.classList.toggle('open'));

ST.on(s => {
  st = s;
  if (!st.student.registered && top().s !== 'welcome' && top().s !== 'register') ui.stack = startStack();
  checkNotes(); render(); renderDemo();
});
function fit() { const s = innerWidth <= 520 ? 1 : Math.min(1, (innerHeight - 40) / 860); document.documentElement.style.setProperty('--s', s.toFixed(3)); }
addEventListener('resize', fit); fit();
render(true); renderDemo();
}
