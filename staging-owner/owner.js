// Adhanest owner dashboard (Hannan, 22 Dec 2026). A static page with no numbers in it: after an admin signs in it
// asks the server for them (owner_dashboard() and owner_facts(), both admin-only). If the live database doesn't have
// those yet (the change waits for Hannan's OK), it shows what the admin already can read today (admin_costs(),
// the weekly mosque report, claims, subscriptions) and says what's waiting.
// ?db=staging reads the staging copy instead (for testing).

const CONFIG = {
  production: { url: 'https://abtiudomhnrahbpgsrom.supabase.co', key: 'sb_publishable_l3S4H3AUPVn1ZUdTMJhQDA_SC-8un-6', label: 'Live app data' },
  staging: { url: 'https://umnxdxbecuhqxfoxgxow.supabase.co', key: 'sb_publishable_eXzAjUbw8ykmG9_0YwH5Dg_VPbx2oLi', label: 'Staging copy' },
};
const params = new URLSearchParams(location.search);
const DB = params.get('db') === 'staging' ? 'staging' : 'production';
const cfg = CONFIG[DB];
// The private preview (window.OWNER_PREVIEW) has no sign-in and doesn't load supabase-js.
const sb = window.OWNER_PREVIEW ? null : window.supabase.createClient(cfg.url, cfg.key, {
  auth: { storageKey: `adhanest-owner-${DB}`, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
});
const TZ = 'America/Toronto';
const $ = (id) => document.getElementById(id);

// ---------- safe HTML ----------
class Raw { constructor(s) { this.s = s; } }
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ESC[c]);
function put(v) {
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(put).join('');
  if (v === null || v === undefined || v === false) return '';
  return esc(v);
}
function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => { out += s; if (i < vals.length) out += put(vals[i]); });
  return new Raw(out);
}
const safeUrl = (u) => (/^https:\/\//.test(String(u || '')) ? String(u) : null);
const link = (u, text) => { const s = safeUrl(u); return s ? html`<a href="${s}" target="_blank" rel="noopener noreferrer">${text}</a>` : html`${text}`; };

// ---------- formatting ----------
const nf = new Intl.NumberFormat('en-CA');
const n = (v) => (v === null || v === undefined || Number.isNaN(Number(v)) ? '-' : nf.format(Number(v)));
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const mb = (bytes) => (bytes == null ? '-' : `${nf.format(Math.round(bytes / 1048576))} MB`);
function money(amount, currency, digits) {
  if (amount === null || amount === undefined) return '-';
  try {
    const frac = digits ?? (Number(amount) % 1 ? 2 : 0);
    return new Intl.NumberFormat('en-CA', { style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: frac, maximumFractionDigits: frac }).format(amount);
  } catch { return `${currency} ${amount}`; }
}
const cad = (v) => (v === null || v === undefined ? '-' : `$${nf.format(Math.round(v))}`);
function when(ts) {
  if (!ts) return '-';
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return String(ts);
  return d.toLocaleString('en-CA', { timeZone: TZ, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
function ago(ts) {
  if (!ts) return 'never';
  const s = (Date.now() - new Date(ts).getTime()) / 1000;
  if (s < 90) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400 * 2) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} days ago`;
}
const dateOnly = (ts) => (ts ? new Date(ts).toLocaleDateString('en-CA', { timeZone: TZ, month: 'short', day: 'numeric' }) : '-');
const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// ---------- small pieces ----------
const has = (s) => s && typeof s === 'object' && !s.missing && !s.waiting;
function tile(label, value, note, opts = {}) {
  return html`<div class="tile${opts.waiting ? ' waiting' : ''}"><span class="label">${label}</span><span class="value">${value}${opts.unit ? html`<small>${opts.unit}</small>` : ''}</span>${note ? html`<span class="note">${note}</span>` : ''}</div>`;
}
function meter(label, used, limit, note) {
  const p = Math.min(100, pct(used, limit));
  const cls = p >= 90 ? 'bad' : p >= 75 ? 'warn' : '';
  return html`<div class="meter"><div class="meter-top"><span>${label}</span><span class="num">${p}%</span></div>
    <div class="meter-bar" role="img" aria-label="${label}: ${p}% used"><span class="${cls}" style="width:${p}%"></span></div>${note ? html`<div class="faint">${note}</div>` : ''}</div>`;
}
function status(kind, text) { return html`<span class="status ${kind}">${text}</span>`; }
function why(sec) {
  if (!sec) return 'Not available.';
  if (sec.waiting === 'preview') return 'Live numbers show on the real dashboard after you sign in. This preview only has the parts that come from the repo.';
  if (sec.waiting === 'migration') return 'Switches on once you approve the dashboard\'s database change on the live app.';
  if (sec.waiting === 'facts') return 'Comes from the repo with the next facts upload (the owner-facts workflow on GitHub). The private preview has it meanwhile.';
  if (sec.missing) return 'This database doesn\'t have it.';
  return '';
}
const wait = (sec) => html`<div class="notice warn">${why(sec)}</div>`;
function table(head, rows, opts = {}) {
  return html`<div class="table-wrap"><table class="${head.length >= 5 ? 'wide' : ''}">${opts.caption ? html`<caption class="sr-only">${opts.caption}</caption>` : ''}
    <thead><tr>${head.map((h, i) => html`<th scope="col" class="${(opts.numeric || []).includes(i) ? 'n' : ''}">${h}</th>`)}</tr></thead>
    <tbody>${rows.map((r) => html`<tr class="${r.cls || ''}">${(r.cells || r).map((c, i) => html`<td class="${(opts.numeric || []).includes(i) ? 'n' : ''}">${c}</td>`)}</tr>`)}</tbody></table></div>`;
}

// 30 bars, one series (no legend), hover or tap for the value, a table view under it.
function bars(series, label) {
  if (!Array.isArray(series) || !series.length) return html`<p class="faint">No data yet.</p>`;
  const W = 600, H = 120, gap = 4, bw = (W - gap * (series.length - 1)) / series.length;
  const max = Math.max(1, ...series.map((s) => Number(s.n) || 0));
  const rects = series.map((s, i) => {
    const v = Number(s.n) || 0, h = v ? Math.max(2, (v / max) * (H - 6)) : 0, x = i * (bw + gap);
    return html`${h ? html`<rect x="${x.toFixed(1)}" y="${(H - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" class="bar"></rect>` : ''}<rect class="hit" x="${(x - gap / 2).toFixed(1)}" y="0" width="${(bw + gap).toFixed(1)}" height="${H}" data-tip="${day(s.day)}: ${n(v)}"></rect>`;
  });
  return html`<div class="chart"><svg viewBox="0 0 ${W} ${H + 2}" preserveAspectRatio="none" role="img" aria-label="${label}, last ${series.length} days, highest ${n(max)}">
      <line class="base" x1="0" y1="${H + 1}" x2="${W}" y2="${H + 1}"></line>${rects}</svg>
    <div class="meter-top faint"><span>${day(series[0].day)}</span><span>highest ${n(max)}</span><span>${day(series[series.length - 1].day)}</span></div>
    <div class="tip" hidden></div></div>
    <details class="more"><summary>Show the numbers</summary>${table(['Day', label], series.slice().reverse().map((s) => [day(s.day), n(s.n)]), { numeric: [1] })}</details>`;
}
function hbars(items, fmtv) {
  const max = Math.max(1, ...items.map((i) => i.v));
  return html`<div class="hbars">${items.map((i) => html`<div class="hbar ${i.cls || ''}"><span class="name" title="${i.name}">${i.name}</span><span class="bar" style="width:${Math.max(0.5, (100 * i.v) / max).toFixed(1)}%"></span><span class="num">${fmtv(i.v)}</span></div>`)}</div>`;
}

// ---------- data ----------
const isDenied = (e) => e && (e.code === '42501' || /admins only|permission denied/i.test(e.message || ''));
const isMissing = (e) => e && (e.code === 'PGRST202' || e.code === '42883' || /could not find the function|does not exist/i.test(e.message || ''));

async function fallback() {
  // What an admin can already read on the live database without the dashboard's change.
  const dash = { generated_at: new Date().toISOString(), fallback: true };
  const [costs, claims, admins, subs, plans, report] = await Promise.all([
    sb.rpc('admin_costs'),
    sb.from('mosque_claims').select('status, created_at'),
    sb.from('mosque_admins').select('mosque_id'),
    sb.from('subscriptions').select('plan_id, status, test_mode, provider'),
    sb.from('plans').select('id, name, active, price_cents, currency, interval'),
    sb.from('mosque_audit_reports').select('week_start, created_at, report').order('week_start', { ascending: false }).limit(1),
  ]);
  const W = { waiting: 'migration' };
  if (!costs.error && costs.data) {
    const c = costs.data;
    const byDay = {}; const trial = {};
    for (const r of c.usage_by_day || []) { if (r.metric === 'app_open') byDay[r.day] = r.n; if (r.metric === 'trial_start') trial[r.day] = r.n; }
    const days = [];
    for (let i = 29; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10); days.push({ day: d, n: byDay[d] || 0 }); }
    const last7 = days.slice(-7).map((x) => x.n);
    dash.opens = { today: days[29].n, yesterday: days[28].n, d7_avg: Math.round((last7.reduce((a, b) => a + b, 0) / 7) * 10) / 10, d7_max: Math.max(...last7),
      d30_avg: Math.round((days.reduce((a, b) => a + b.n, 0) / 30) * 10) / 10, d30_max: Math.max(...days.map((x) => x.n)), by_day: days };
    dash.accounts = { total: c.accounts, partial: true };
    dash.size = { database_bytes: c.database_bytes, storage_bytes: c.storage_bytes, limits: { plan: 'Supabase Free', database_bytes: 500 * 1048576, storage_bytes: 1073741824, egress_gb_month: 5, checked: '2026-12-22', source: 'https://supabase.com/pricing' }, partial: true };
  } else { dash.opens = W; dash.accounts = W; dash.size = W; }
  dash.signups = W; dash.trials = W; dash.upkeep = W; dash.job_runs = W;
  if (!claims.error) {
    const rows = claims.data || [];
    dash.mosques = { claims_total: rows.length, claims_pending: rows.filter((r) => r.status === 'pending').length, claims_approved: rows.filter((r) => r.status === 'approved').length,
      claims_rejected: rows.filter((r) => !['pending', 'approved'].includes(r.status)).length, claims_7d: rows.filter((r) => Date.now() - new Date(r.created_at) < 7 * 86400000).length,
      claimed_mosques: admins.error ? null : new Set((admins.data || []).map((a) => a.mosque_id)).size, partial: true };
  } else dash.mosques = W;
  if (!subs.error) {
    const rows = subs.data || []; const live = (p) => rows.filter((r) => !r.test_mode && ['trialing', 'active', 'past_due'].includes(r.status) && r.plan_id.startsWith(p)).length;
    const test = (p) => rows.filter((r) => r.test_mode && ['trialing', 'active', 'past_due'].includes(r.status) && r.plan_id.startsWith(p)).length;
    dash.plans = { plus: live('plus'), family: live('family'), plus_test: test('plus'), family_test: test('family'), past_due: rows.filter((r) => !r.test_mode && r.status === 'past_due').length, catalog: plans.data || [], rows: [] };
  } else dash.plans = W;
  const rep = !report.error && report.data && report.data[0];
  if (rep) {
    const r = rep.report || {};
    dash.coverage = { computed_at: rep.created_at, from_weekly_report: rep.week_start, coverage: r.coverage || null, total_mosques: r.total_mosques, with_iqamah: r.with_iqamah, with_jumuah: r.with_jumuah,
      with_iqamah_from_mosque_or_website: r.with_iqamah_from_mosque_or_website, times_changed_7d: r.times_changed_7d, timetables_updated_7d: r.timetables_updated_7d, websites_never_read: r.websites_never_read,
      top_countries: (r.coverage_by_country || []).slice(0, 12) };
    const jobs = r.scheduled_jobs || [];
    dash.cron = { from_weekly_report: rep.week_start, jobs: jobs.length, failed_7d: jobs.reduce((a, j) => a + (j.failed || 0), 0), failed_24h: null, runs_24h: null,
      by_job: jobs.map((j) => ({ job: j.job, last_run: j.last_run, ok_7d: j.ok, failed_7d: j.failed, last_status: j.failed ? 'failed' : j.last_run ? 'succeeded' : null })).sort((a, b) => (b.failed_7d || 0) - (a.failed_7d || 0)) };
  } else { dash.coverage = W; dash.cron = W; }
  return dash;
}

async function load() {
  const [d, f] = await Promise.all([sb.rpc('owner_dashboard'), sb.rpc('owner_facts')]);
  if (isDenied(d.error)) return { denied: true };
  let dash; let mode = 'full';
  if (d.error && isMissing(d.error)) { dash = await fallback(); mode = 'fallback'; }
  else if (d.error) throw d.error;
  else dash = d.data;
  let facts = {}; let factsState = 'ok';
  if (f.error) factsState = isMissing(f.error) ? 'missing' : 'error';
  else facts = f.data || {};
  // Nothing sent from the repo yet (GitHub Actions can't run): load the facts bundled into the server function.
  if (factsState === 'ok' && !Object.keys(facts).length && (await refreshFacts()) === 'ok') {
    const again = await sb.rpc('owner_facts');
    if (!again.error) facts = again.data || {};
  }
  // Billing switch (Stripe test mode) and mosques on a paid plan, where the database has them.
  const [billing, msubs] = await Promise.all([
    fetch(`${cfg.url}/functions/v1/billing/status`).then((r) => r.json()).catch(() => null),
    sb.from('mosque_subscriptions').select('plan_id, status, test_mode'),
  ]);
  dash.billing = billing;
  if (!msubs.error && has(dash.mosques)) {
    const live = (msubs.data || []).filter((m) => ['trialing', 'active', 'past_due'].includes(m.status));
    dash.mosques.paying = live.filter((m) => !m.test_mode).length;
    dash.mosques.paying_test = live.filter((m) => m.test_mode).length;
  }
  return { dash, facts, mode, factsState };
}
async function refreshFacts() {
  try {
    const { data } = await sb.auth.getSession();
    const r = await fetch(`${cfg.url}/functions/v1/owner-facts/refresh`, { method: 'POST', headers: { Authorization: `Bearer ${data.session?.access_token}`, apikey: cfg.key, 'Content-Type': 'application/json' }, body: '{}' });
    return r.ok ? 'ok' : r.status === 404 ? 'none' : 'error';
  } catch { return 'error'; }
}
const fact = (S, key) => (S.facts[key] && S.facts[key].data) || null;
const factWait = (S) => ({ waiting: 'facts' });

// ---------- sections ----------
const SECTIONS = [
  { id: 'today', title: 'Today', render: renderToday },
  { id: 'users', title: 'Users', render: renderUsers },
  { id: 'plans', title: 'Trials and plans', render: renderPlans },
  { id: 'mosques', title: 'Mosques', render: renderMosques },
  { id: 'outreach', title: 'Outreach', render: renderOutreach },
  { id: 'costs', title: 'Credits and room', render: renderCosts },
  { id: 'jobs', title: 'Scheduled jobs', render: renderJobs },
  { id: 'progress', title: 'Progress', render: renderProgress },
  { id: 'market', title: 'Market', render: renderMarket },
  { id: 'pricing', title: 'Pricing', render: renderPricing },
  { id: 'business', title: 'Business plan', render: renderBusiness },
];

function renderToday(S) {
  const d = S.dash; const o = d.opens, a = d.accounts, su = d.signups, t = d.trials, p = d.plans, m = d.mosques, cv = d.coverage, cr = d.cron, sz = d.size;
  const out = fact(S, 'outreach'), el = fact(S, 'elevenlabs'), ck = fact(S, 'checklist');
  const iq = has(cv) ? (cv.coverage && cv.coverage.mosque_published_iqamah != null ? cv.coverage.mosque_published_iqamah : cv.with_iqamah) : null;
  const tiles = [
    has(o) ? tile('Opened the app today', n(o.today), `devices, counted once a day each. 7-day average ${n(o.d7_avg)}`) : tile('Opened the app today', 'Waiting', why(o), { waiting: true }),
    has(a) && !a.partial ? tile('Signed-in people active, 7 days', n(a.active_7d), `of ${n(a.total)} accounts`) : tile('Accounts', has(a) ? n(a.total) : 'Waiting', has(a) ? 'Active counts switch on with the database change' : why(a), { waiting: !has(a) }),
    has(su) ? tile('New sign-ups, 7 days', n(su.d7), `30 days: ${n(su.d30)}`) : tile('New sign-ups', 'Waiting', why(su), { waiting: true }),
    has(t) ? tile('Trials started, 7 days', n(t.started_7d), `ending in the next 7 days: ${n(t.ending_next_7d)}`) : tile('Trials started', 'Waiting', why(t), { waiting: true }),
    has(p) ? tile('Plus and Family', n((p.plus || 0) + (p.family || 0)), `real subscriptions (billing is off). Test mode: ${n((p.plus_test || 0) + (p.family_test || 0))}`) : tile('Plus and Family', 'Waiting', why(p), { waiting: true }),
    has(m) ? tile('Claimed mosques', n(m.claimed_mosques), `claims waiting: ${n(m.claims_pending)}`) : tile('Claimed mosques', 'Waiting', why(m), { waiting: true }),
    iq != null ? tile('Mosques with their own iqamah times', n(iq), `of ${n(cv.coverage ? cv.coverage.unique_mosques : cv.total_mosques)} mosques`) : tile('Mosque coverage', 'Waiting', why(cv), { waiting: true }),
    out && out.available ? tile('Outreach emails sent', n(out.sent), `replies ${n(out.replies)}, opt-outs ${n(out.opt_outs)}`) : tile('Outreach emails sent', out ? 'No log yet' : 'Waiting', out ? out.note : why(factWait(S)), { waiting: true }),
    el && el.available ? tile('ElevenLabs credits left', n(el.credits_left), `of ${n(el.credits_limit)}, resets ${dateOnly(el.resets_at)}; checked ${el.checked}`) : tile('ElevenLabs credits', 'Waiting', why(factWait(S)), { waiting: true }),
    has(sz) ? tile('Database used', `${pct(sz.database_bytes, sz.limits.database_bytes)}%`, `${mb(sz.database_bytes)} of ${mb(sz.limits.database_bytes)} (free plan)`) : tile('Database used', 'Waiting', why(sz), { waiting: true }),
    has(cr) ? tile('Failed scheduled jobs', n(cr.failed_24h ?? cr.failed_7d), cr.failed_24h != null ? `last 24 hours. Last 7 days: ${n(cr.failed_7d)}` : `in the week of ${cr.from_weekly_report}`) : tile('Failed scheduled jobs', 'Waiting', why(cr), { waiting: true }),
    ck ? tile('Launch checklist done', `${pct(ck.done, ck.total)}%`, `${n(ck.done)} done, ${n(ck.open)} open`) : tile('Launch checklist', 'Waiting', why(factWait(S)), { waiting: true }),
  ];
  return html`<div class="grid tiles">${tiles}</div>`;
}

function renderUsers(S) {
  const o = S.dash.opens, a = S.dash.accounts, su = S.dash.signups;
  return html`<div class="grid two">
    <div class="card"><h3>Devices that opened the app</h3>
      ${has(o) ? html`<dl class="kv" style="margin-top:10px"><dt>Today</dt><dd>${n(o.today)}</dd><dt>Yesterday</dt><dd>${n(o.yesterday)}</dd>
        <dt>Last 7 days, a day</dt><dd>average ${n(o.d7_avg)}, highest ${n(o.d7_max)}</dd><dt>Last 30 days, a day</dt><dd>average ${n(o.d30_avg)}, highest ${n(o.d30_max)}</dd></dl>
        ${bars(o.by_day, 'Devices')}
        <p class="faint">Each device counts once a day and nothing identifies it, so the same phone on two days counts twice: these are daily figures, not unique people. Days are in UTC.</p>` : wait(o)}
    </div>
    <div class="card"><h3>Accounts</h3>
      ${has(a) ? html`<dl class="kv" style="margin-top:10px"><dt>Signed-in accounts</dt><dd>${n(a.total)}</dd>
        ${a.partial ? '' : html`<dt>Email confirmed</dt><dd>${n(a.confirmed)}</dd><dt>Active today</dt><dd>${n(a.active_1d)}</dd><dt>Active, 7 days</dt><dd>${n(a.active_7d)}</dd>
        <dt>Active, 30 days</dt><dd>${n(a.active_30d)}</dd><dt>Quiet sign-ins (no account, speakers)</dt><dd>${n(a.anonymous)}</dd>`}</dl>
        ${a.partial ? wait({ waiting: 'migration' }) : html`<p class="faint">"Active" means the app refreshed that person's sign-in in that time (it does while it's open). Most people use Adhanest without an account, so the device counts on the left are the bigger picture.</p>`}` : wait(a)}
      <h3 style="margin-top:18px">New sign-ups</h3>
      ${has(su) ? html`<dl class="kv" style="margin-top:10px"><dt>Last 24 hours</dt><dd>${n(su.d1)}</dd><dt>Last 7 days</dt><dd>${n(su.d7)}</dd><dt>Last 30 days</dt><dd>${n(su.d30)}</dd></dl>${bars(su.by_day, 'Sign-ups')}` : wait(su)}
    </div></div>`;
}

function renderPlans(S) {
  const t = S.dash.trials, p = S.dash.plans;
  const rows = has(p) ? (p.rows || []).map((r) => [r.plan, r.status, r.test_mode ? html`<span class="pill gold">test</span>` : html`<span class="pill green">real</span>`, r.provider, n(r.n)]) : [];
  return html`<div class="grid two">
    <div class="card"><h3>30-day trials</h3>
      ${has(t) ? html`<dl class="kv" style="margin-top:10px"><dt>Started today</dt><dd>${n(t.started_today)}</dd><dt>Started, 7 days</dt><dd>${n(t.started_7d)}</dd><dt>Started, 30 days</dt><dd>${n(t.started_30d)}</dd>
        <dt>Ending in the next 7 days</dt><dd>${n(t.ending_next_7d)}</dd><dt>Ended in the last 7 days</dt><dd>${n(t.ended_last_7d)}</dd></dl>
        <p class="faint">The trial lives on each phone, so the app sends an anonymous count the day a trial starts (from the next app release${t.counting_since ? `; counting since ${t.counting_since}` : ''}). Endings are worked out from those start days.</p>` : wait(t)}
    </div>
    <div class="card"><h3>Free, Plus and Family</h3>
      ${has(p) ? html`<dl class="kv" style="margin-top:10px"><dt>Plus (real)</dt><dd>${n(p.plus)}</dd><dt>Family (real)</dt><dd>${n(p.family)}</dd><dt>Payment failed, waiting</dt><dd>${n(p.past_due)}</dd>
        <dt>Plus in Stripe test mode</dt><dd>${n(p.plus_test)}</dd><dt>Family in Stripe test mode</dt><dd>${n(p.family_test)}</dd></dl>
        <p class="faint">Live billing is off until you approve the launch, so everyone is on Free (with the trial). Test-mode rows come from Stripe test payments only.</p>
        ${rows.length ? table(['Plan', 'Status', 'Kind', 'Through', 'People'], rows, { numeric: [4] }) : ''}
        ${p.catalog && p.catalog.length ? html`<p class="faint">Plans in the database: ${p.catalog.map((c) => `${c.name}${c.active ? '' : ' (not on sale)'}`).join(', ')}.</p>` : ''}` : wait(p)}
    </div></div>
    <div class="card" style="margin-top:12px"><h3>Billing (Stripe test mode)</h3>
      ${S.dash.billing ? (S.dash.billing.on ? html`<p>${status('warn', 'Test mode is on')} Payments only with Stripe's test cards; nobody can be charged.</p>
          <button class="btn btn-ghost" type="button" id="billing-setup">Create the test products and prices</button><div id="billing-out" role="status" aria-live="polite"></div>`
        : html`<p>${status('idle', 'Off')} ${S.dash.billing.why || 'billing is off'}. Turning test mode on needs your Stripe account and its test keys (docs/STRIPE_SETUP.md).</p>`)
      : html`<p class="faint">The billing function didn't answer.</p>`}
    </div>`;
}

function renderMosques(S) {
  const m = S.dash.mosques, cv = S.dash.coverage;
  const c = has(cv) && cv.coverage;
  return html`<div class="grid two">
    <div class="card"><h3>Mosques on Adhanest</h3>
      ${has(m) ? html`<dl class="kv" style="margin-top:10px"><dt>Claimed (have an admin)</dt><dd>${n(m.claimed_mosques)}</dd><dt>Mosque admins</dt><dd>${n(m.mosque_admins)}</dd>
        <dt>Claims, all time</dt><dd>${n(m.claims_total)}</dd><dt>Waiting for a check</dt><dd>${n(m.claims_pending)}</dd><dt>Approved</dt><dd>${n(m.claims_approved)}</dd><dt>Turned down</dt><dd>${n(m.claims_rejected)}</dd>
        <dt>New claims, 7 days</dt><dd>${n(m.claims_7d)}</dd>${m.paying != null ? html`<dt>On a paid mosque plan</dt><dd>${n(m.paying)}${m.paying_test ? ` (+${n(m.paying_test)} test)` : ''}</dd>` : ''}${m.follows != null ? html`<dt>People following a mosque</dt><dd>${n(m.follows)}</dd><dt>Mosques followed</dt><dd>${n(m.followed_mosques)}</dd>` : ''}
        ${m.announcements_30d != null ? html`<dt>Announcements, 30 days</dt><dd>${n(m.announcements_30d)}</dd>` : ''}</dl>
        ${m.partial ? html`<p class="faint">Followers and announcements switch on with the database change.</p>` : ''}` : wait(m)}
    </div>
    <div class="card"><h3>Coverage</h3>
      ${has(cv) ? html`${c ? html`<dl class="kv" style="margin-top:10px"><dt>Mosques (each counted once)</dt><dd>${n(c.unique_mosques)}</dd><dt>Iqamah from the mosque or its website</dt><dd>${n(c.mosque_published_iqamah)}</dd>
          <dt>Iqamah from other apps only</dt><dd>${n(c.third_party_iqamah_only)}</dd><dt>Calculated times only</dt><dd>${n(c.calculated_only)}</dd><dt>Checked Jumu'ah times</dt><dd>${n(c.verified_jumuah)}</dd>
          <dt>Timetables current</dt><dd>${n(c.current_timetables)}</dd><dt>Timetables out of date</dt><dd>${n(c.outdated_timetables)}</dd></dl>`
        : html`<dl class="kv" style="margin-top:10px"><dt>Mosques in the directory</dt><dd>${n(cv.total_mosques)}</dd><dt>With iqamah times</dt><dd>${n(cv.with_iqamah)}</dd><dt>From the mosque or its website</dt><dd>${n(cv.with_iqamah_from_mosque_or_website)}</dd><dt>With Jumu'ah</dt><dd>${n(cv.with_jumuah)}</dd></dl>`}
        <dl class="kv" style="margin-top:10px"><dt>Times changed, 7 days</dt><dd>${n(cv.times_changed_7d)}</dd><dt>Timetables read again, 7 days</dt><dd>${n(cv.timetables_updated_7d)}</dd><dt>Websites not read yet</dt><dd>${n(cv.websites_never_read)}</dd></dl>
        <p class="faint">${cv.from_weekly_report ? `From the weekly report of ${cv.from_weekly_report}.` : 'The mosque_coverage() numbers as the scheduled count last worked them out'} (${when(cv.computed_at)}).</p>
        ${cv.top_countries && cv.top_countries.length ? html`<details class="more"><summary>Biggest countries</summary>${table(['Country', 'Mosques', 'With iqamah'], cv.top_countries.map((r) => [r.country, n(r.mosques), n(r.with_iqamah)]), { numeric: [1, 2] })}</details>` : ''}` : wait(cv)}
    </div></div>`;
}

function renderOutreach(S) {
  const o = fact(S, 'outreach');
  if (!o) return html`<div class="card">${wait(factWait(S))}</div>`;
  if (!o.available) return html`<div class="card"><p>${o.note}</p><p class="faint">The weekly batch of 10 to 20 mosque emails is shown to you in chat and sent only after you say "send". Counts appear here from docs/outreach once the mosques session logs them.</p></div>`;
  const weeks = Object.entries(o.by_week || {}).map(([k, v]) => ({ name: k, v }));
  return html`<div class="grid tiles">${[tile('Emails sent', n(o.sent)), tile('Replies', n(o.replies), o.sent ? `${pct(o.replies, o.sent)}% of sent` : ''), tile('Opt-outs', n(o.opt_outs)), tile('Waiting for your "send"', n(o.waiting_for_send))]}</div>
    ${weeks.length ? html`<div class="card" style="margin-top:12px"><h3>Sent by week</h3>${hbars(weeks, n)}</div>` : ''}
    <p class="faint">From ${n(o.files.length)} file(s) in docs/outreach. Counts only, never addresses.${o.bounced ? ` Bounced: ${n(o.bounced)}.` : ''}</p>`;
}

function renderCosts(S) {
  const el = fact(S, 'elevenlabs'), sz = S.dash.size;
  return html`<div class="grid two">
    <div class="card"><h3>ElevenLabs credits</h3>
      ${el && el.available ? html`${meter('Credits used this month', el.credits_used, el.credits_limit, `${n(el.credits_left)} left of ${n(el.credits_limit)}; resets ${dateOnly(el.resets_at)}`)}
        <p class="faint">${el.plan}. Typed in by hand on ${el.checked} (${el.source}). ${el.note || ''}</p>` : wait(factWait(S))}
    </div>
    <div class="card"><h3>Room on the free plan</h3>
      ${has(sz) ? html`${meter('Database', sz.database_bytes, sz.limits.database_bytes, `${mb(sz.database_bytes)} of ${mb(sz.limits.database_bytes)}`)}
        ${meter('File storage', sz.storage_bytes, sz.limits.storage_bytes, `${mb(sz.storage_bytes)} of ${mb(sz.limits.storage_bytes)}${sz.storage_files != null ? `, ${n(sz.storage_files)} files` : ''}`)}
        <p class="faint">${sz.limits.plan}: 500 MB database, 1 GB files, ${sz.limits.egress_gb_month} GB downloads a month (downloads can't be read from the database). Limits checked ${sz.limits.checked} on ${link(sz.limits.source, 'supabase.com/pricing')}.</p>
        ${sz.biggest_tables && sz.biggest_tables.length ? html`<details class="more"><summary>Biggest tables and folders</summary>${table(['Table', 'Size'], sz.biggest_tables.map((t) => [t.table, mb(t.bytes)]), { numeric: [1] })}
          ${sz.by_bucket && sz.by_bucket.length ? html`<div style="margin-top:8px">${table(['Storage folder', 'Size', 'Files'], sz.by_bucket.map((b) => [b.bucket, mb(b.bytes), n(b.files)]), { numeric: [1, 2] })}</div>` : ''}</details>` : ''}` : wait(sz)}
    </div></div>`;
}

function renderJobs(S) {
  const cr = S.dash.cron, up = S.dash.upkeep, jr = S.dash.job_runs;
  if (!has(cr)) return html`<div class="card">${wait(cr)}</div>`;
  const kind = (j) => (j.failed_24h ? 'bad' : j.last_status === 'failed' ? 'bad' : j.failed_7d ? 'warn' : j.last_run ? 'good' : 'idle');
  const label = (j) => ({ bad: 'Failing', warn: 'Failed this week', good: 'OK', idle: 'Not run yet' })[kind(j)];
  const rows = (cr.by_job || []).map((j) => [status(kind(j), label(j)), html`<strong>${j.job}</strong>${j.schedule ? html`<div class="cell-note">${j.schedule}</div>` : ''}`, j.last_run ? html`${ago(j.last_run)}<div class="cell-note">${when(j.last_run)}</div>` : 'never', n(j.ok_7d), n(j.failed_7d), j.last_error ? html`<span class="cell-note">${j.last_error}</span>` : '']);
  return html`<div class="grid tiles">${[tile('Jobs', n(cr.jobs), cr.active != null ? `${n(cr.active)} switched on` : ''), tile('Failed, 24 hours', n(cr.failed_24h)), tile('Failed, 7 days', n(cr.failed_7d)), tile('Runs, 24 hours', n(cr.runs_24h))]}</div>
    <div style="margin-top:12px">${table(['Health', 'Job', 'Last run', 'OK (7 days)', 'Failed (7 days)', 'Latest error'], rows, { numeric: [3, 4] })}</div>
    ${cr.from_weekly_report ? html`<p class="faint">From the weekly mosque report of ${cr.from_weekly_report}; live job health switches on with the database change.</p>` : ''}
    <div class="grid two" style="margin-top:12px">
      <div class="card"><h3>Upkeep log</h3>${has(up) && Array.isArray(up) ? (up.length ? table(['Job', 'Last ran', 'Runs, 7 days'], up.map((u) => [u.job, html`${ago(u.last_ran)}<div class="cell-note">${when(u.last_ran)}</div>`, n(u.runs_7d)]), { numeric: [2] }) : html`<p class="faint">Nothing logged yet.</p>`) : wait(up)}</div>
      <div class="card"><h3>Job run log</h3>${has(jr) ? html`<dl class="kv" style="margin-top:10px"><dt>Runs, 7 days</dt><dd>${n(jr.runs_7d)}</dd><dt>Failed, 7 days</dt><dd>${n(jr.failed_7d)}</dd></dl>
        ${(jr.failing || []).length ? table(['Job', 'Failed', 'Last'], jr.failing.map((f) => [f.job, n(f.failed), when(f.last)]), { numeric: [1] }) : ''}` : wait(jr)}</div>
    </div>`;
}

function renderProgress(S) {
  const ck = fact(S, 'checklist'), cl = fact(S, 'changelog');
  if (!ck && !cl) return html`<div class="card">${wait(factWait(S))}</div>`;
  const busiest = ck ? ck.sections.filter((s) => s.open).sort((a, b) => b.open - a.open).slice(0, 8) : [];
  return html`<div class="grid two">
    <div class="card"><h3>Launch checklist</h3>${ck ? html`${meter('Done', ck.done, ck.total, `${n(ck.done)} done, ${n(ck.open)} open, of ${n(ck.total)} (LAUNCH-CHECKLIST.md)`)}
      ${ck.latest_section ? html`<h3 style="margin-top:14px;font-size:1.05rem">${ck.latest_section.title}</h3><p class="faint">${n(ck.latest_section.done)} done, ${n(ck.latest_section.open)} open</p>
        ${ck.latest_section.open_items.length ? html`<ul class="plain">${ck.latest_section.open_items.map((i) => html`<li>${i}</li>`)}</ul>` : ''}` : ''}
      ${busiest.length ? html`<details class="more"><summary>Sections with the most left</summary>${table(['Section', 'Open', 'Done'], busiest.map((s) => [s.title, n(s.open), n(s.done)]), { numeric: [1, 2] })}</details>` : ''}` : wait(factWait(S))}</div>
    <div class="card"><h3>Latest update</h3>${cl ? html`${cl.next ? html`<p><strong>${cl.next.title}</strong></p><ul class="plain">${cl.next.bullets.slice(0, 7).map((b) => html`<li>${b}</li>`)}</ul>${cl.next.more || cl.next.bullets.length > 7 ? html`<p class="faint">and more in docs/CHANGELOG.md</p>` : ''}` : ''}
      ${cl.latest_release ? html`<p class="faint" style="margin-top:10px">Last release: ${cl.latest_release.title}</p>` : ''}` : wait(factWait(S))}</div></div>`;
}

const MARKET = { seg: 'consumer', cc: 'CA' };
function renderMarket(S) {
  const mk = fact(S, 'market');
  if (!mk) return html`<div class="card">${wait(factWait(S))}</div>`;
  const segs = [['consumer', 'Consumer apps'], ['kids', 'Kids apps'], ['mosque', 'Mosque products']];
  const ccs = mk.storefronts || ['CA', 'US', 'GB', 'PK', 'AE', 'SA'];
  const filters = html`<div class="filters"><label class="sr-only" for="mk-seg">Kind</label><select id="mk-seg">${segs.map(([v, l]) => html`<option value="${v}" ${v === MARKET.seg ? new Raw('selected') : ''}>${l}</option>`)}</select>
    ${MARKET.seg !== 'mosque' ? html`<label class="sr-only" for="mk-cc">Store</label><select id="mk-cc">${ccs.map((c) => html`<option value="${c}" ${c === MARKET.cc ? new Raw('selected') : ''}>${c} store</option>`)}</select>` : ''}</div>`;
  const apps = mk.apps.filter((a) => a.segment === MARKET.seg);
  let mainTable = '';
  if (MARKET.seg !== 'mosque') {
    const rows = mk.main_plans.filter((r) => r.segment === MARKET.seg && r.country === MARKET.cc).sort((a, b) => ((a.year_cad || [9e9])[0]) - ((b.year_cad || [9e9])[0]));
    const range = (r, k) => (r[k] ? (r[k][0] === r[k][1] ? money(r[k][0], r.currency) : `${money(r[k][0], r.currency)} to ${money(r[k][1], r.currency)}`) : '-');
    mainTable = rows.length ? table(['App', 'Yearly', 'Monthly', 'Family', 'Yearly in CAD', 'Checked'], rows.map((r) => [r.name, range(r, 'year'), range(r, 'month'), range(r, 'family'),
      r.year_cad ? `about ${cad(r.year_cad[0])}` : '-', html`${(r.sources || []).slice(0, 2).map((s, i) => html`${i ? ', ' : ''}${link(s.url, s.checked)}`)}`]), { numeric: [1, 2, 3, 4] })
      : html`<p class="faint">No main plans found in this store for these apps.</p>`;
  }
  const appCard = (a) => {
    const prices = (a.prices || []).filter((p) => MARKET.seg === 'mosque' || p.country === MARKET.cc);
    return html`<details class="app"><summary><span><strong>${a.name}</strong>${a.maker ? html` <span class="faint">by ${a.maker}</span>` : ''}</span><span class="pill">${prices.length} prices</span></summary><div>
      ${a.what ? html`<p>${a.what}</p>` : ''}
      <dl class="kv">${a.paid_tier ? html`<dt>Paid tier</dt><dd>${a.paid_tier}</dd>` : ''}<dt>Free trial</dt><dd>${(a.free_trial && a.free_trial.value) || 'not stated'}</dd>
        ${MARKET.seg !== 'mosque' ? html`<dt>Family plan</dt><dd>${a.family_plan && a.family_plan.value ? 'yes' : 'not seen'}</dd>` : html`<dt>Nonprofit price</dt><dd>${(a.nonprofit && a.nonprofit.value) || 'not seen'}</dd>`}</dl>
      ${a.family_plan && a.family_plan.value ? html`<p class="faint">Family: ${a.family_plan.value} ${link(a.family_plan.source, '(source)')}</p>` : ''}
      ${prices.length ? table(['Item as the page names it', 'Period', 'Price', 'Source and date'], prices.map((p) => [p.label, p.period, money(p.amount, p.currency), link(p.source, p.checked)]), { numeric: [2] }) : html`<p class="faint">No prices for this store.</p>`}
      ${(a.deals || []).length ? html`<p style="margin-top:10px"><strong>Deals</strong></p><ul class="plain">${a.deals.map((d) => html`<li>${d.text} ${link(d.source, `(${d.checked})`)}</li>`)}</ul>` : ''}
      ${a.free_trial && a.free_trial.source ? html`<p class="faint">Trial source: ${link(a.free_trial.source, a.free_trial.checked || 'page')}</p>` : ''}
      ${(a.missing || []).length ? html`<p class="faint">Couldn't find: ${a.missing.join('; ')}</p>` : ''}
      ${a.notes ? html`<p class="faint">${a.notes}</p>` : ''}</div></details>`;
  };
  return html`${filters}
    ${MARKET.seg !== 'mosque' ? html`<div class="card"><h3>Main plans in the ${MARKET.cc} store</h3><p class="faint">Each app's main yearly and monthly plan, picked by the item's name on its App Store page (pages also list old and intro prices; every item is under the app below). CAD values use the ${mk.generated} exchange rates, for comparison only.</p>${mainTable}</div>` : html`<div class="card"><h3>Mosque products</h3><p class="faint">Prices from each vendor's own page (or a directory where the vendor hides them), with the date checked. "$" prices are recorded as USD.</p></div>`}
    ${mk.compact ? html`<p class="faint" style="margin-top:10px">${MARKET.seg === 'mosque' ? 'Mosque product prices' : 'The full list of each app\'s store items'} come with the next full facts upload (GitHub Actions). The private preview has them meanwhile.</p>` : ''}
    <div style="margin-top:10px">${apps.map(appCard)}</div>
    <p class="faint">Collected ${mk.generated} from App Store and vendor pages. Google Play doesn't show prices on the web. Refresh: docs/market/README.md.</p>`;
}

function renderPricing(S) {
  const pr = fact(S, 'pricing'), mk = fact(S, 'market');
  if (!pr) return html`<div class="card">${wait(factWait(S))}</div>`;
  const cmp = pr.compare_20_month_vs_25_year;
  const yearly = cmp.yearly_plans.map((p) => ({ name: p.app.replace(/ \(.*\)$/, ''), v: p.cad }));
  yearly.push({ name: 'Adhanest Plus (proposal)', v: 24.99, cls: 'ours' }, { name: 'CAD 20 a month = 240 a year', v: 240, cls: 'marker' });
  yearly.sort((a, b) => a.v - b.v);
  const c = pr.consumer;
  const rows = c.countries.map((x) => ({ cells: [html`<strong>${x.name}</strong>`, money(x.plus_year, x.currency), money(x.plus_month, x.currency), money(x.family_year, x.currency), cad(x.cad.plus_year),
    x.cheapest_competitor_year ? html`${money(x.cheapest_competitor_year.amount, x.cheapest_competitor_year.currency)}<div class="cell-note">${x.cheapest_competitor_year.app.replace(/ \(.*\)$/, '')}</div>` : html`<span class="cell-note">not collected</span>`,
  ] }));
  const mo = pr.mosque;
  return html`<div class="banner"><strong>Proposal, not approved.</strong> ${pr.status}</div>
    <div class="grid two">
      <div class="card"><h3>CAD 25 a year or CAD 20 a month?</h3><p>${cmp.recommendation}</p>${hbars(yearly, (v) => cad(v))}
        <p class="faint">${cmp.cad_25_year.note} ${cmp.cad_20_month.note}</p><p class="faint">${cmp.store}. Yearly prices in CAD.</p></div>
      <div class="card"><h3>Decisions for you</h3><ul class="plain">${pr.questions_for_hannan.map((q) => html`<li>${q}</li>`)}</ul>
        <h3 style="margin-top:14px">Founding price</h3><p>${c.launch_offer.what}</p><p class="faint">${c.launch_offer.why}</p>
        <h3 style="margin-top:14px">Trial</h3><p>${c.trial}</p></div>
    </div>
    <div class="card" style="margin-top:12px"><h3>Plus and Family by country</h3><p class="faint">Family covers up to ${c.family_seats} people. ${c.monthly_vs_yearly}</p>
      ${table(['Country', 'Plus yearly', 'Plus monthly', 'Family yearly', 'Plus yearly in CAD', 'Cheapest competitor, yearly'], rows, { numeric: [1, 2, 3, 4] })}
      <details class="more"><summary>Why each price</summary><ul class="plain">${c.countries.map((x) => html`<li><strong>${x.name}:</strong> ${x.why}</li>`)}</ul></details>
      <p class="faint">${pr.method.join(' ')}</p>
      ${pr.app_today && (pr.app_today.differences || []).length ? html`<details class="more"><summary>Differences from the prices in the app today</summary><ul class="plain">${pr.app_today.differences.map((d) => html`<li>${d}</li>`)}</ul><p class="faint">${pr.app_today.note}</p></details>` : ''}</div>
    <div class="grid two" style="margin-top:12px">
      <div class="card"><h3>Mosque plans (${mo.currency})</h3>${table(['Plan', 'Monthly', 'Yearly', 'What it includes'], mo.plans.map((p) => [html`<strong>${p.name}</strong>`, p.month ? money(p.month, mo.currency) : 'free', p.year ? money(p.year, mo.currency) : 'free', html`<span class="cell-note">${p.what}</span>`]), { numeric: [1, 2] })}
        <p class="faint">${mo.yearly} ${mo.sold}</p><ul class="plain">${mo.nonprofit.map((x) => html`<li>${x}</li>`)}</ul><p class="faint">${mo.local}</p><p class="faint">Others: ${mo.compare}</p></div>
      <div class="card"><h3>Apple, Google and Stripe</h3><ul class="plain">${pr.stores_and_fees.map((x) => html`<li>${x}</li>`)}</ul></div>
    </div>`;
}

function renderBusiness(S) {
  const b = fact(S, 'business');
  if (!b) return html`<div class="card">${wait(factWait(S))}</div>`;
  const sc = b.scenarios || {};
  const tbl = (rows, key) => table([key === 'users' ? 'Paying people' : 'Paying mosques', 'Gross a year', 'Fees', 'Running costs', 'Profit a year', 'Profit a month'],
    rows.map((r) => [n(r[key]), cad(r.gross), cad(r.fees), cad(r.costs), cad(r.profit), cad(r.profit_month)]), { numeric: [0, 1, 2, 3, 4, 5] });
  const mdTable = (t) => (t && t.length > 1 ? table(t[0], t.slice(1)) : '');
  const costRows = (sc.users || []).length ? Object.keys(sc.users[0].cost_items_month).map((k) => [k, ...sc.users.map((r) => cad(r.cost_items_month[k]))]) : [];
  return html`<div class="banner"><strong>Projections, not expected income.</strong> Worked out from the proposed prices and the assumptions listed (full plan: ${b.file}).</div>
    <div class="grid tiles">${[tile('Break-even, people', n(sc.break_even && sc.break_even.paying_users_alone), 'paying people on their own'), tile('Break-even, mosques', n(sc.break_even && sc.break_even.paying_mosques_alone), 'paying mosques on their own'),
      tile('Per paying person', cad(sc.per_paying_user_year && sc.per_paying_user_year.net), `a year after fees (gross ${cad(sc.per_paying_user_year && sc.per_paying_user_year.gross)})`),
      tile('Per paying mosque', cad(sc.per_paying_mosque_year && sc.per_paying_mosque_year.net), `a year after fees (gross ${cad(sc.per_paying_mosque_year && sc.per_paying_mosque_year.gross)})`)]}</div>
    <div class="card" style="margin-top:12px"><h3>Paying people (CAD)</h3>${tbl(sc.users || [], 'users')}<h3 style="margin-top:14px">Paying mosques (CAD)</h3>${tbl(sc.mosques || [], 'mosques')}
      <p class="faint">Running costs with nobody paying: about ${cad(sc.base_costs_year)} a year. USD converted at ${sc.usd_to_cad} (${sc.fx_date}).</p>
      ${costRows.length ? html`<details class="more"><summary>Running costs a month by size</summary>${table(['Cost', ...sc.users.map((r) => `${n(r.users)} paying`)], costRows, { numeric: [1, 2, 3, 4, 5] })}</details>` : ''}
      <details class="more"><summary>Assumptions and what's left out</summary><ul class="plain">${Object.entries(sc.assumptions || {}).filter(([k, v]) => /note$/.test(k) || typeof v === 'string').map(([, v]) => html`<li>${v}</li>`)}</ul>
        <p class="faint">Not included: ${(sc.not_included || []).join('; ')}.</p></details></div>
    <div class="grid two" style="margin-top:12px">
      <div class="card"><h3>Who pays</h3>${mdTable(b.customers)}</div>
      <div class="card"><h3>Positioning</h3><ul class="plain">${(b.positioning || []).map((x) => html`<li>${x}</li>`)}</ul></div>
    </div>
    <div class="card" style="margin-top:12px"><h3>What each plan includes</h3>${mdTable(b.features)}</div>
    <div class="grid two" style="margin-top:12px">
      <div class="card"><h3>Getting people in</h3><ul class="plain">${(b.acquisition || []).map((x) => html`<li>${x}</li>`)}</ul></div>
      <div class="card"><h3>Risks</h3><ul class="plain">${(b.risks || []).map((x) => html`<li>${x}</li>`)}</ul><h3 style="margin-top:14px">Next steps</h3><ul class="plain">${(b.next_steps || []).map((x) => html`<li>${x}</li>`)}</ul></div>
    </div>`;
}

// ---------- page ----------
let STATE = null;
function show(view) {
  $('view-signin').hidden = view !== 'signin';
  $('view-app').hidden = view !== 'app';
  $('hero-actions').hidden = view !== 'app';
}
function renderAll() {
  const S = STATE;
  const notes = [];
  if (S.mode === 'fallback') notes.push(html`<div class="notice warn">Some numbers are waiting for the dashboard's database change on the live app (it needs your OK). Until then this shows what your admin account can already read.</div>`);
  if (S.factsState === 'error') notes.push(html`<div class="notice bad">The repo facts couldn't be loaded. Try Refresh.</div>`);
  $('content').innerHTML = put(html`${notes}${SECTIONS.map((s) => html`<section class="block" id="${s.id}" aria-labelledby="h-${s.id}"><div class="block-head"><h2 id="h-${s.id}">${s.title}</h2></div><div data-sec="${s.id}">${s.render(S)}</div></section>`)}`);
  $('nav-list').innerHTML = put(SECTIONS.map((s) => html`<li><a href="#${s.id}">${s.title}</a></li>`));
  const fu = Object.entries(S.facts || {}).map(([k, v]) => `${k} ${when(v.updated_at)}`).join(', ');
  const build = fact(S, 'build');
  $('footer').innerHTML = put(html`<p>${cfg.label}. Numbers worked out ${when(S.dash.generated_at)} (Toronto time).${fu ? ` Repo facts sent: ${fu}.` : ''}${build ? ` From commit ${build.commit}.` : ''}</p>
    <p><button class="btn btn-ghost" type="button" id="facts-refresh">Load the latest repo facts</button></p>
    <p>Counts only: no names, emails or addresses are shown here. Fonts: Fraunces and Figtree (SIL Open Font License). Uses supabase-js (MIT).</p>`);
  $('hero-sub').textContent = `Updated ${when(S.dash.generated_at)}`;
  watchNav();
}
function rerender(id) {
  const box = document.querySelector(`[data-sec="${id}"]`);
  const s = SECTIONS.find((x) => x.id === id);
  if (box && s) box.innerHTML = put(s.render(STATE));
}
let observer = null;
function watchNav() {
  if (observer) observer.disconnect();
  const links = [...document.querySelectorAll('#nav-list a')];
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}` ? 'true' : 'false'));
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('section.block').forEach((s) => observer.observe(s));
}

async function refresh() {
  $('loading').hidden = false;
  $('refresh').disabled = true;
  try {
    const S = await load();
    if (S.denied) {
      $('content').innerHTML = put(html`<div class="card"><h2>Not an admin account</h2><p>This account is signed in but isn't on the admin list, so the server won't show any numbers. Sign out and use your admin email.</p></div>`);
      $('nav-list').innerHTML = '';
      return;
    }
    STATE = S;
    renderAll();
  } catch (e) {
    $('content').innerHTML = put(html`<div class="notice bad">Couldn't load the numbers (${e.message || e.code || 'error'}). Try Refresh.</div>`);
  } finally {
    $('loading').hidden = true;
    $('refresh').disabled = false;
  }
}

function msg(kind, text) { $('signin-msg').innerHTML = text ? put(html`<div class="notice ${kind}">${text}</div>`) : ''; }
const here = () => location.origin + location.pathname + (DB === 'staging' ? '?db=staging' : '');

$('form-password').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const email = $('email').value.trim(), password = $('password').value;
  if (!password) return msg('warn', 'Type your password, or use the email link.');
  $('btn-password').disabled = true;
  const { error } = await sb.auth.signInWithPassword({ email, password });
  $('btn-password').disabled = false;
  $('password').value = '';
  if (error) msg('bad', /invalid/i.test(error.message) ? 'That email and password didn\'t match. If you sign in to Adhanest with Google, use the Google button or the email link.' : error.message);
});
$('btn-link').addEventListener('click', async () => {
  const email = $('email').value.trim();
  if (!email) return msg('warn', 'Type your email first.');
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: here(), shouldCreateUser: false } });
  msg(error ? 'bad' : 'info', error ? error.message : 'Check your email for the sign-in link. Open it on this device.');
});
$('btn-google').addEventListener('click', async () => {
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: here() } });
  if (error) msg('bad', error.message);
});
$('signout').addEventListener('click', async () => { await sb.auth.signOut(); STATE = null; $('content').innerHTML = ''; show('signin'); });
$('refresh').addEventListener('click', refresh);
document.addEventListener('click', async (e) => {
  if (e.target.id !== 'facts-refresh') return;
  e.target.disabled = true;
  const done = await refreshFacts();
  e.target.textContent = done === 'ok' ? 'Loaded' : done === 'none' ? 'Nothing new to load' : 'Couldn\'t load them';
  if (done === 'ok') refresh();
});
document.addEventListener('click', async (e) => {
  if (e.target.id !== 'billing-setup') return;
  e.target.disabled = true;
  const out = $('billing-out');
  const { data } = await sb.auth.getSession();
  try {
    const r = await fetch(`${cfg.url}/functions/v1/billing/setup`, { method: 'POST', headers: { Authorization: `Bearer ${data.session?.access_token}`, apikey: cfg.key, 'Content-Type': 'application/json' }, body: '{}' });
    const j = await r.json();
    out.innerHTML = put(html`<div class="notice ${r.ok ? 'info' : 'bad'}">${r.ok ? `Done: ${(j.made || []).length} made, ${(j.kept || []).length} already there.` : j.error || 'Stripe said no.'}</div>`);
  } catch (err) {
    out.innerHTML = put(html`<div class="notice bad">${err.message}</div>`);
  } finally { e.target.disabled = false; }
});
$('db-chip').textContent = cfg.label;
if (DB === 'staging') $('db-chip').classList.add('staging');

document.addEventListener('change', (e) => {
  if (e.target.id === 'mk-seg') { MARKET.seg = e.target.value; rerender('market'); }
  if (e.target.id === 'mk-cc') { MARKET.cc = e.target.value; rerender('market'); }
});
// Chart values on hover or tap.
function tipAt(e) {
  const hit = e.target.closest && e.target.closest('rect.hit');
  document.querySelectorAll('.chart .tip').forEach((t) => { if (!hit || !t.parentElement.contains(hit)) t.hidden = true; });
  if (!hit) return;
  const chart = hit.closest('.chart'), tip = chart.querySelector('.tip'), box = chart.getBoundingClientRect(), r = hit.getBoundingClientRect();
  tip.textContent = hit.dataset.tip;
  tip.style.left = `${r.left - box.left + r.width / 2}px`;
  tip.style.top = `${Math.max(14, r.top - box.top + 6)}px`;
  tip.hidden = false;
}
document.addEventListener('pointermove', tipAt);
document.addEventListener('pointerdown', tipAt);

let started = false;
if (window.OWNER_PREVIEW) {
  // A private preview of the repo sections (market, pricing, business, progress), built by
  // tools/owner/build_page.py --preview. Never published to the public site.
  const P = { waiting: 'preview' };
  STATE = { dash: { generated_at: window.OWNER_PREVIEW.build?.updated_at, opens: P, accounts: P, signups: P, trials: P, plans: P, mosques: P, coverage: P, cron: P, upkeep: P, job_runs: P, size: P, billing: null },
    facts: window.OWNER_PREVIEW, mode: 'preview', factsState: 'ok' };
  show('app');
  $('hero-actions').hidden = true;
  $('loading').hidden = true;
  renderAll();
  $('hero-sub').textContent = 'Preview of the repo sections. Sign in on the dashboard link for live numbers.';
} else sb.auth.onAuthStateChange((event, session) => {
  if (session && !started) { started = true; show('app'); refresh(); }
  if (!session) { started = false; show('signin'); }
});
if (!window.OWNER_PREVIEW) sb.auth.getSession().then(({ data }) => { if (!data.session) show('signin'); });
