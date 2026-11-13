# Codexへの依頼：スマートトクシマ サイト更新の仕組みを追加

リポジトリ yukaCFTokushima/smart-tokushima（main ブランチ）に対して、以下をすべて行ってください。

## やること
1. 下に記載した6つのファイルを、記載のパスにそのまま作成する（内容は一字一句変えない）。
2. リポジトリ直下の smart-tokushima-github.zip を削除する。
3. index.html と data/site.json が参照している assets/ 以下の画像ファイルがリポジトリに存在するか確認し、足りないものがあれば一覧で報告する（ファイルの追加や名前変更はしない）。
4. 「Issueフォームと自動反映ワークフローを追加」というメッセージでコミットし、main に push する。
5. gh コマンドが使える場合は、次のラベルを作成する（既にあればスキップ）：
   - 公開（色 2da44e）
   - 確認待ち（色 fbca04）
   - イベント（色 1446c4）
   - プロジェクト（色 7a3fc4）
   - メンバー（色 0e9fb5）
6. 最後に `git ls-files .github` の結果と、手順3の確認結果を報告する。

## 注意
- index.html、data/、assets/、_ds/、support.js は変更しない。
- Settings の「Actions → General → Workflow permissions」はこちらでブラウザから設定するので不要。

## 作成するファイル

### .github/ISSUE_TEMPLATE/event.yml

````yaml
name: イベント登録・更新
description: イベントの新規登録、開催後のレポート追加などに使います
title: "[イベント] "
labels: ["イベント", "確認待ち"]
body:
  - type: dropdown
    id: kind
    attributes:
      label: 種別
      options: [新規登録, 内容の更新, 開催レポートの追加]
    validations: { required: true }
  - type: input
    id: title
    attributes: { label: イベント名, placeholder: "UDC徳島2026 早朝もくもく会＆相談会" }
    validations: { required: true }
  - type: input
    id: date
    attributes: { label: 開催日, description: "YYYY-MM-DD。複数日はカンマ区切り", placeholder: "2026-11-08, 2026-11-15" }
    validations: { required: true }
  - type: input
    id: time
    attributes: { label: 時間, placeholder: "（日）7:00〜12:00" }
  - type: input
    id: venue
    attributes: { label: 会場, placeholder: "とくのわ（DX HUB / toku-Noix）" }
  - type: checkboxes
    id: themes
    attributes:
      label: テーマ
      options:
        - label: UDC
        - label: 防災
        - label: 被災者支援
        - label: シビックテック
        - label: 地図・OSM
        - label: AI・DX
  - type: textarea
    id: summary
    attributes: { label: 概要, description: "サイトにそのまま載ります" }
    validations: { required: true }
  - type: textarea
    id: program
    attributes: { label: タイムテーブル, placeholder: "7:00 集合・オリエンテーション\n7:15 もくもく作業・個別相談" }
  - type: input
    id: apply_url
    attributes: { label: 参加申し込みURL, placeholder: "https://connpass.com/event/..." }
  - type: input
    id: report_url
    attributes: { label: 開催レポート（note）URL, placeholder: "https://note.com/codefortokushima/n/..." }
  - type: input
    id: projects
    attributes: { label: 関連プロジェクト, description: "bousai-packan / disaster-dx / udc-tokushima" }
  - type: textarea
    id: photo
    attributes: { label: 写真, description: "ここに画像をドラッグ。転載許諾が確認できたものだけ" }
  - type: checkboxes
    id: permission
    attributes:
      label: 確認
      options:
        - label: 写真・文章はサイトへの掲載許諾を確認済み
          required: true
````

### .github/ISSUE_TEMPLATE/project.yml

````yaml
name: プロジェクト登録・更新
description: プロジェクトの新規登録、経過・現在の状況の更新に使います
title: "[プロジェクト] "
labels: ["プロジェクト", "確認待ち"]
body:
  - type: input
    id: name
    attributes: { label: プロジェクト名 }
    validations: { required: true }
  - type: input
    id: period
    attributes: { label: 期間, placeholder: "2024 –" }
  - type: textarea
    id: issue
    attributes: { label: 課題 }
  - type: textarea
    id: people
    attributes: { label: 参加者・協力者 }
  - type: textarea
    id: work
    attributes: { label: 実施内容 }
  - type: textarea
    id: results
    attributes: { label: 成果 }
  - type: textarea
    id: journey
    attributes: { label: 経過（年表に追加する項目）, placeholder: "2025.03 UDC2024 銀賞受賞" }
  - type: input
    id: events
    attributes: { label: 関連イベント }
  - type: textarea
    id: notes
    attributes: { label: 関連note記事URL, description: "1行に1件" }
  - type: input
    id: status
    attributes: { label: 現在の状況 }
  - type: textarea
    id: photo
    attributes: { label: 写真 }
````

### .github/ISSUE_TEMPLATE/member.yml

````yaml
name: メンバー情報の登録・更新
description: メンバー紹介の名前・役職・一言・写真の更新に使います
title: "[メンバー] "
labels: ["メンバー", "確認待ち"]
body:
  - type: input
    id: name
    attributes: { label: 氏名 }
    validations: { required: true }
  - type: dropdown
    id: role
    attributes:
      label: 役職
      options: [代表理事, 理事, 監事, メンバー, 顧問]
  - type: input
    id: affiliation
    attributes: { label: 所属 }
  - type: textarea
    id: bio
    attributes: { label: 何をする人, placeholder: "構造を編集する人。ゼロテック。" }
  - type: textarea
    id: photo
    attributes: { label: 顔写真, description: "顔が中央に来る写真。本人の掲載同意を得たもの" }
````

### .github/ISSUE_TEMPLATE/config.yml

````yaml
blank_issues_enabled: true
````

### .github/workflows/publish-from-issue.yml

````yaml
name: Issueからサイトに反映

on:
  issues:
    types: [labeled]

permissions:
  contents: write
  issues: write

concurrency:
  group: site-data
  cancel-in-progress: false

jobs:
  publish:
    if: github.event.label.name == '公開'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - id: apply
        run: node .github/scripts/apply-issue.mjs
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
      - name: コミット
        run: |
          git config user.name "smart-tokushima-bot"
          git config user.email "actions@users.noreply.github.com"
          git add data assets
          git diff --cached --quiet && exit 0
          git commit -m "サイト更新: ${{ steps.apply.outputs.summary }} (#${{ github.event.issue.number }})"
          git push
      - name: 完了コメント
        uses: actions/github-script@v7
        with:
          script: |
            const url = `https://${context.repo.owner}.github.io/${context.repo.repo}/`;
            await github.rest.issues.createComment({ ...context.repo, issue_number: context.issue.number,
              body: `${{ steps.apply.outputs.summary }} をサイトに反映しました。数分後に表示されます。\n${url}` });
            await github.rest.issues.removeLabel({ ...context.repo, issue_number: context.issue.number, name: '確認待ち' }).catch(() => {});
            await github.rest.issues.update({ ...context.repo, issue_number: context.issue.number, state: 'closed' });
      - name: 失敗コメント
        if: failure()
        uses: actions/github-script@v7
        with:
          script: |
            await github.rest.issues.createComment({ ...context.repo, issue_number: context.issue.number,
              body: `サイトへの反映に失敗しました。Actionsのログを確認してください：${context.serverUrl}/${context.repo.owner}/${context.repo.repo}/actions/runs/${context.runId}` });
````

### .github/scripts/apply-issue.mjs

````js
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
  const res = await fetch(url, { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } });
  if (!res.ok) throw new Error(`画像の取得に失敗しました (${res.status})`);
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
fs.writeFileSync(process.env.GITHUB_OUTPUT, `summary=${done}\n`, { flag: 'a' });
console.log('反映しました:', done);
````
