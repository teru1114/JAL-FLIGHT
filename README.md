# JAL搭乗記録 PWA

FOP・LSPを記録・集計するPWA（Progressive Web App）です。

## GitHub Pages での公開手順

1. GitHubで新規リポジトリを作成（Public）
2. `index.html` / `manifest.json` / `sw.js` / `icon-180.png` / `icon-512.png` をアップロードして Commit
3. Settings → Pages → Source: Deploy from a branch / Branch: `main` `/ (root)` を選択して Save
4. 1〜2分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

## iPhoneでのインストール

Safariで公開URLを開く → 共有ボタン →「ホーム画面に追加」

## データについて（重要）

- **個人データ（搭乗記録・収支・JMB番号など）はコードに含まれていません。** 公開されるのはアプリのコードだけです
- データは端末のブラウザ（localStorage）にのみ保存され、サーバーには送信されません
- JMB番号は、ヘッダーの「JMB番号を設定」をタップして入力します（設定後はタップでコピー、長押しで変更）
- 機種変更・新しい端末では、元の端末で **エクスポート** したJSONを、新しい端末で **インポート** してください（JMB番号もJSONに含まれます）
- 定期的にエクスポートしてバックアップを取ってください（端末のデータ消去やブラウザの設定変更で消えることがあります）
- バックアップJSON（`jal-flight-log-backup-*.json`）は個人情報を含むため、**リポジトリにアップロードしないでください**

## 更新方法

`index.html`（必要に応じて `sw.js`）を上書きアップロードするだけです。Service Workerはネットワーク優先のため、次回オンライン起動時に自動更新されます。
