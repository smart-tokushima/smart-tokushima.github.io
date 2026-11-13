// 「公開」ラベルが付いたIssueの内容を data/site.json に反映する
import fs from 'node:fs';
import path from 'node:path';

const DATA = 'data/site.json';
const PHOTOS = 'assets/photos';
const MEMBERS = 'assets/members';
const ev = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
const issue = ev.issue;
const labels = issue.labels.map(l => l.name);
const site = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const WD = '日月火水木金土';
const warnings = [];

// Issueフォームの本文を { 見出し: 値 } に分解
function parseForm(body) {
  const out = {};
  const parts = ('\n' + (body || '')).split(/\n### /).slice(1);
  for (const p of parts) {
    const i = p.indexOf('\n');
    const key = p.slice(0, i).trim();
    let val = p.slice(i + 1).trim();
    if (val === '_No response_' || val === 'None') val = '';
    out[key] = val;
  }
  return out;
}
const checked = s => (s || '').split('\n').filter(l => /^- \[[xX]\]/.test(l)).map(l => l.replace(/^- \[[xX]\]\s*/, '').trim());
const lines = s => (s || '').split('\n').map(l => l.trim()).filter(Boolean);
const list = s => (s || '').split(/[,、\s]+/).map(x => x.trim()).filter(Boolean);
const set = (obj, key, val) => { if (val !== undefined && val !== '' && !(Array.isArray(val) && !val.length)) obj[key] = val; };

// 本文中の添付画像をダウンロードして保存
async function saveImage(text, dir, base) {
  const m = (text || '').match(/!\[[^\]]*\]\((https?:[^)\s]+)\)|<img[^>]+src="(https?:[^"]+)"/);
  if (!m) return null;
  const url = m[1] || m[2];
  let res = null;
  for (const headers of [{ Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }, { Authorization: `token ${process.env.GITHUB_TOKEN}` }, {}]) {
    try { const r = await fetch(url, { headers, redirect: 'follow' }); if (r.ok) { res = r; break; } } catch {}
  }
  if (!res) { warnings.push('写真を自動で取り込めませんでした。assets/photos/ にアップロードして、data/site.json の image に指定してください。'); return null; }
  const type = res.headers.get('content-type') || '';
  const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
  const file = `${base}.${ext}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, file), Buffer.from(await res.arrayBuffer()));
  return file;
}

const jp = iso => { const d = new Date(iso + 'T00:00:00+09:00'); return `${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）`; };

async function applyEvent(f) {
  const kind = f['種別'] || '新規登録';
  const title = f['イベント名'];
  let e = site.events.find(x => x.title === title);
  if (kind === '新規登録' && e) throw new Error(`同じ名前のイベントがすでにあります：${title}`);
  if (kind !== '新規登録' && !e) throw new Error(`更新するイベントが見つかりません（イベント名を完全一致で）：${title}`);
  if (!e) { e = { id: `ev-${issue.number}`, title, themes: [], projects: [] }; site.events.push(e); }

  const dates = list(f['開催日']).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort();
  if (dates.length) {
    e.date = dates[0]; e.year = Number(dates[0].slice(0, 4));
    delete e.endDate; delete e.dateText; delete e.dateLong;
    if (dates.length > 1) {
      e.endDate = dates[dates.length - 1];
      e.dateText = dates[0].replace(/-/g, '.') + ' / ' + dates.slice(1).map(x => x.slice(5).replace('-', '.')).join(' / ');
      e.dateLong = `${dates[0].slice(0, 4)}年` + dates.map(jp).join('・');
    }
  }
  set(e, 'time', f['時間']);
  set(e, 'venue', f['会場']);
  set(e, 'themes', checked(f['テーマ']));
  set(e, 'summary', f['概要']);
  const sched = lines(f['タイムテーブル']).map(l => { const m = l.match(/^(\d{1,2}:\d{2})\s*[　\s]\s*(.+)$/); return m ? [m[1], m[2]] : null; }).filter(Boolean);
  set(e, 'schedule', sched);
  set(e, 'applyUrl', f['参加申し込みURL']);
  if (/connpass\.com/.test(f['参加申し込みURL'] || '')) e.pageUrl = f['参加申し込みURL'];
  set(e, 'reportUrl', f['開催レポート（note）URL']);
  const projs = list(f['関連プロジェクト']);
  if (projs.length) {
    e.projects = projs;
    for (const pid of projs) { const p = site.projects.find(x => x.id === pid); if (p && !p.events.includes(e.id)) p.events.push(e.id); }
  }
  const img = await saveImage(f['写真'], PHOTOS, e.id);
  if (img) e.image = `${PHOTOS}/${img}`;
  site.events.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  return `イベント「${title}」`;
}

async function applyProject(f) {
  const name = f['プロジェクト名'];
  let p = site.projects.find(x => x.name === name);
  if (!p) {
    p = { id: `pj-${issue.number}`, name, color: ['blue', 'cyan', 'purple'][site.projects.length % 3], period: '', tagline: '', statusShort: '', lead: '', journey: [], sections: { '課題': null, '参加者・協力者': null, '実施内容': null, '成果': null, '現在の状況': null }, events: [], notes: [] };
    site.projects.push(p);
  }
  set(p, 'period', f['期間']);
  const map = { '課題': '課題', '参加者・協力者': '参加者・協力者', '実施内容': '実施内容', '成果': '成果', '現在の状況': '現在の状況' };
  for (const [k, s] of Object.entries(map)) if (f[k]) p.sections[s] = f[k];
  if (f['現在の状況']) p.statusShort = f['現在の状況'].split(/[。\n]/)[0];
  for (const l of lines(f['経過（年表に追加する項目）'])) {
    const m = l.match(/^([\d.]+)\s+(.+)$/);
    if (m && !p.journey.some(j => j.when === m[1] && j.what === m[2])) p.journey.push({ when: m[1], what: m[2], note: '', y: Number(m[1].slice(0, 4)) });
  }
  p.journey.sort((a, b) => a.when.localeCompare(b.when));
  for (const id of list(f['関連イベント'])) if (!p.events.includes(id)) p.events.push(id);
  for (const url of lines(f['関連note記事URL']).filter(u => /^https?:/.test(u))) if (!p.notes.some(n => n.url === url)) p.notes.push({ title: 'note記事', url });
  const img = await saveImage(f['写真'], PHOTOS, p.id);
  if (img) p.image = `${PHOTOS}/${img}`;
  return `プロジェクト「${name}」`;
}

async function applyMember(f) {
  const name = f['氏名'];
  let m = site.members.find(x => x.name === name);
  if (!m) { m = { id: `member-${site.members.length + 1}`, name, role: 'メンバー', affiliation: '', bio: null, photo: null }; site.members.push(m); }
  set(m, 'role', f['役職']);
  set(m, 'affiliation', f['所属']);
  set(m, 'bio', f['何をする人']);
  const img = await saveImage(f['顔写真'], MEMBERS, m.id);
  if (img) m.photo = { src: img, pos: '50% 30%', size: 'cover' };
  return `メンバー「${name}」`;
}

const f = parseForm(issue.body);
let done;
if (labels.includes('イベント')) done = await applyEvent(f);
else if (labels.includes('プロジェクト')) done = await applyProject(f);
else if (labels.includes('メンバー')) done = await applyMember(f);
else throw new Error('種別ラベル（イベント／プロジェクト／メンバー）がありません');

site.updated = new Date().toISOString().slice(0, 10);
fs.writeFileSync(DATA, JSON.stringify(site, null, 2) + '\n');
fs.writeFileSync(process.env.GITHUB_OUTPUT, `summary=${done}\nwarnings=${warnings.join(' ')}\n`, { flag: 'a' });
console.log('反映しました:', done);
