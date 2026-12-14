/* TALEMOVE prototype: shared demo state for app, dashboard and admin.
   Kept in localStorage and synced between open views in the same browser. */
window.TM = window.TM || {};
TM.store = (() => {
  const KEY = 'talemove-demo-v2', D = TM.data;
  const now = () => Date.now(), DAY = 864e5;
  function berlinOffset(d) {
    try { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', hour12: false }).formatToParts(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12))); return (+p.find(x => x.type === 'hour').value) - 12; } catch (e) { return 1; }
  }
  // interview slots: next working days, 09:00 and 10:30 Berlin time
  const slots = (from) => {
    const base = new Date(from || now()); base.setUTCHours(0, 0, 0, 0);
    const slot = (days, h, m) => { const d = new Date(base.getTime() + days * DAY); while ([0, 6].includes(d.getUTCDay())) d.setTime(d.getTime() + DAY); d.setUTCHours(h - berlinOffset(d), m); return d.getTime(); };
    return [slot(3, 9, 0), slot(4, 10, 30)];
  };
  const fresh = () => {
    const t = now(), others = D.SEED_APPS.map(([id, sid, jobId, status, ago]) => {
      const c = t - ago * DAY, hist = [{ s: 'submitted', t: c }], ord = ['submitted', 'review', 'interview', 'offer'], k = ord.indexOf(status);
      for (let i = 1; i <= k; i++) hist.push({ s: ord[i], t: c + i * 2 * DAY });
      if (status === 'rejected') hist.push({ s: 'rejected', t: c + 3 * DAY });
      return { id, jobId, studentId: sid, status, motivation: '', history: hist, created: c, journey: status === 'offer' ? { c1: true, c2: true } : {} };
    });
    const msgs = [
      { id: 'mo1', appId: 'o1', from: 'company', key: 'review', t: t - 4 * DAY },
      { id: 'mo3', appId: 'o3', from: 'company', key: 'invite', type: 'interview', slots: slots(t - 2 * DAY), chosen: 1, t: t - 2 * DAY },
      { id: 'mo3b', appId: 'o3', from: 'student', qkey: 'q1', t: t - 2 * DAY + 36e5 },
      { id: 'mo8', appId: 'o8', from: 'company', key: 'offer', type: 'offer', t: t - 15 * DAY },
      { id: 'mo8b', appId: 'o8', from: 'student', qkey: 'q2', t: t - 14 * DAY },
      { id: 'mo8c', appId: 'o8', from: 'company', text: 'Gern! Du bekommst ein möbliertes Zimmer in unserem Azubi-Haus, fünf Minuten vom Werk entfernt. Die Miete ist im ersten Jahr kostenlos.', textEn: 'Of course! You will get a furnished room in our apprentice house, five minutes from the plant. The rent is free in the first year.', t: t - 14 * DAY + 2 * 36e5 }
    ];
    return {
      v: 2, lang: 'en',
      student: { registered: false, wizardDone: false, docs: { personal: 'done', smk: 'verified', schooldocs: 'verified', langcert: 'missing', passport: 'missing', cv: 'done' }, saved: [] },
      apps: [], others, msgs, journey: {}, notes: [], seq: 1, customJobs: [], queue: { q_uferlicht: 'pending', q_rizal: 'pending' }
    };
  };
  let mem = null; const subs = [];
  const syncJobs = s => { for (let i = D.JOBS.length - 1; i >= 0; i--) if (D.JOBS[i].custom && !s.customJobs.find(j => j.id === D.JOBS[i].id)) D.JOBS.splice(i, 1); s.customJobs.forEach(j => { if (!D.JOBS.find(x => x.id === j.id)) D.JOBS.unshift(j); }); };
  const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) return s; } catch (e) {} return null; };
  const write = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  let bc = null; try { bc = new BroadcastChannel(KEY); } catch (e) {}
  const get = () => { if (!mem) { mem = read() || fresh(); syncJobs(mem); } return mem; };
  const emit = () => subs.forEach(f => { try { f(mem); } catch (e) { console.error(e); } });
  const ping = () => { try { bc && bc.postMessage('x'); } catch (e) {} };
  const set = fn => { const s = get(); fn(s); syncJobs(s); write(s); emit(); ping(); };
  const replace = s => { mem = s; syncJobs(s); write(s); emit(); ping(); };
  const reload = () => { mem = read() || fresh(); syncJobs(mem); emit(); };
  if (bc) bc.onmessage = reload;
  window.addEventListener('storage', e => { if (e.key === KEY) reload(); });
  const on = f => subs.push(f);
  const note = (s, kind, appId) => s.notes.push({ id: s.seq++, kind, appId, t: now() });
  const find = (s, id) => s.apps.find(x => x.id === id) || s.others.find(x => x.id === id);

  const A = {
    reset() { replace(fresh()); },
    setLang(l) { set(s => { s.lang = l; }); },
    register() { set(s => { s.student.registered = true; }); },
    upload(key) { set(s => { s.student.docs[key] = 'review'; }); },
    finishWizard() { set(s => { s.student.wizardDone = true; ['langcert', 'passport'].forEach(k => { if (s.student.docs[k] === 'missing') s.student.docs[k] = 'review'; }); }); },
    verifyDoc(key) { set(s => { s.student.docs[key] = 'verified'; if (H.verified(s)) note(s, 'verified'); }); },
    verifyAll() { set(s => { Object.keys(s.student.docs).forEach(k => { s.student.docs[k] = 'verified'; }); note(s, 'verified'); }); },
    skipToVerified() { const s = fresh(); s.lang = get().lang || 'en'; s.student.registered = true; s.student.wizardDone = true; Object.keys(s.student.docs).forEach(k => { s.student.docs[k] = 'verified'; }); s.student.saved = ['j2', 'j8']; replace(s); },
    toggleSave(id) { set(s => { const a = s.student.saved; const i = a.indexOf(id); i < 0 ? a.push(id) : a.splice(i, 1); }); },
    apply(jobId, motivation) { let id; set(s => { id = 'a' + s.seq++; s.apps.push({ id, jobId, studentId: 'putri', status: 'submitted', motivation: motivation || '', history: [{ s: 'submitted', t: now() }], created: now(), journey: {} }); note(s, 'applied', id); }); return id; },
    withdraw(appId) { A.status(appId, 'withdrawn'); },
    status(appId, st) { set(s => { const a = find(s, appId); if (a && a.status !== st) { a.status = st; a.history.push({ s: st, t: now() }); } }); },
    companyMsg(appId, key, extra) { set(s => { if (!find(s, appId)) return; s.msgs.push(Object.assign({ id: 'm' + s.seq++, appId, from: 'company', key, t: now() }, extra || {})); note(s, 'msg', appId); }); },
    companyText(appId, text) { set(s => { s.msgs.push({ id: 'm' + s.seq++, appId, from: 'company', text, t: now() }); note(s, 'msg', appId); }); },
    markReview(appId) { A.status(appId, 'review'); A.companyMsg(appId, 'review'); },
    invite(appId) { A.status(appId, 'interview'); A.companyMsg(appId, 'invite', { type: 'interview', slots: slots(), chosen: null }); },
    chooseSlot(msgId, i) { set(s => { const m = s.msgs.find(x => x.id === msgId); if (m) m.chosen = i; }); },
    offer(appId) { A.status(appId, 'offer'); A.companyMsg(appId, 'offer', { type: 'offer' }); },
    reject(appId) { A.status(appId, 'rejected'); A.companyMsg(appId, 'reject'); },
    studentMsg(appId, text, qkey) { set(s => { s.msgs.push({ id: 'm' + s.seq++, appId, from: 'student', text, qkey, t: now() }); }); },
    toggleStep(key, appId) { set(s => { const a = appId && find(s, appId); const j = a && a.studentId !== 'putri' ? a.journey : s.journey; j[key] = !j[key]; }); },
    publishJob(job) { set(s => { job.id = 'c' + s.seq++; job.custom = true; job.created = now(); s.customJobs.push(job); }); },
    queue(id, v) { set(s => { s.queue[id] = v; }); },
    seenNotes() { set(s => s.notes.forEach(n => { n.seen = true; })); }
  };
  const H = {
    verified: s => Object.values(s.student.docs).every(v => v === 'verified'),
    verifiedCount: s => Object.values(s.student.docs).filter(v => v === 'verified' || v === 'done').length,
    appFor: (s, jobId) => s.apps.filter(a => a.jobId === jobId && a.status !== 'withdrawn').slice(-1)[0],
    latestActive: s => s.apps.filter(a => !['withdrawn', 'rejected'].includes(a.status)).slice(-1)[0],
    offerApp: s => s.apps.find(a => a.status === 'offer'),
    msgsFor: (s, appId) => s.msgs.filter(m => m.appId === appId),
    allApps: s => s.apps.filter(a => a.status !== 'withdrawn').concat(s.others),
    find,
    journeyOf: (s, a) => a.studentId === 'putri' ? s.journey : (a.journey || {})
  };
  return { get, set, on, A, H, reload, slots };
})();
