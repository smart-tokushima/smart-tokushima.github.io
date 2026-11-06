# スマートトクシマ公式サイト

Claude Designのプロジェクトアーカイブをもとに、GitHub Pages向けに整理した公開用データです。

## 公開方法
1. GitHubで `smart-tokushima` リポジトリを作成（公開リポジトリ）
2. このフォルダの全ファイル（index.html, support.js, assets, _ds, .nojekyll）をリポジトリのルートにアップロード
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save
4. `https://<ユーザー名>.github.io/smart-tokushima/` を確認

## 注意
- `support.js` はClaude Design独自の表示ランタイムです。外部CDN（React・Babel）を参照するため、初回表示時にインターネット接続が必要です。
- エクスポート元の動作を保持するため、サーバー側機能やCMSは追加していません。
- `assets/` 内の大きな画像はWebPに圧縮済みです。
- イベントの日時、人物、連絡先や外部リンクは、正式公開前に内容の最終確認をしてください。
