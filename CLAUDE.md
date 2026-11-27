# CLAUDE.md

転職用ポートフォリオサイト。詳細な要件は [docs/requirements.md](docs/requirements.md)、判断の経緯は [docs/production-notes.md](docs/production-notes.md) を参照。ここには実装時に守るべきルールだけを置く。要件確定後や方針変更時はこのファイルも更新する（Cursorのrulesと同様にPDCAで運用）。

## 技術スタック（確定）

- Next.js（App Router）+ TypeScript、`output: "export"` による静的書き出し
- jQuery禁止。HTML/CSSでできることはJSを使わない
- コンテンツ管理：第1弾はリポジトリ内の型付きデータ。将来のmicroCMS移行に備えて、型はmicroCMSの実レスポンス形に合わせる
  - リッチテキストは生HTML文字列として保持
  - 画像は `{ url: string, width: number, height: number }` の形で保持
  - 移行時はデータ取得関数の差し替えのみで済むようにし、コンポーネント側は変更しない
- 画像最適化：`next/image`の自動最適化は静的書き出しでは使えないため`images.unoptimized: true`。第1弾は最適化を見送り、書き出し前に手動でWebP化・リサイズする運用でカバーする
- デザイントークン：CSS変数で管理し、値の書き換えだけで反映させる。FLOCSSの考え方（層の分離）をコンポーネント単位のCSSに適用する
- フォント：Noto Sans JP（`next/font/google`で自己ホスト、サブセットは`japanese`）。Helveticaなど追加の欧文フォントは使わない
- ホスティング：Cloudflare Pages（開発中は`functions/_middleware.js`でBasic認証をかけ、一般公開前に外す。認証情報は環境変数`BASIC_AUTH_USER`/`BASIC_AUTH_PASS`）

## 絶対NG（表現）

- 数秒待たされるローディングアニメーション
- 意味のないパララックス、マウスに追従する独自カーソル
- 3Dの浮遊オブジェクトやぼかした球体
- 汎用的な柔らかいフラットイラスト（図が必要なら仕様書風の線画か自分で撮った写真）

## 第1弾（公開目標：2026年12月中旬、日程は再調整中）のスコープ

- ページ：トップ、実績一覧、ケーススタディ詳細×2、About、お問い合わせ（AI活用ページは第2弾）
- ケーススタディ：携帯キャリアポータル、ゲームファンサイトの2件（家電メーカー案件は第2弾以降）
- 実績一覧のロール別フィルタは含めない
- お問い合わせは外部フォームサービスを利用する（独自実装のフォームは作らない）
- 設計図パネルは簡易版のみ（差し色・文字サイズの調整、CSS変数表示、元に戻すボタン）。注釈モード・コントラスト警告・ダークモードは第2弾
- 設計図パネルの値はsessionStorageで保持し、タブを閉じたらリセットする
- 独自ドメインは不要（第1弾はCloudflare Pagesの無料URLで公開してよい）

## プライバシー

- 個人のSNS（Xなど）は掲載しない。外部リンクはGitHubのみ
- メールアドレスはページに直接書かない
- **Gitのコミットに個人のメールアドレスを使わない**。GitHubのnoreplyアドレス（`<ID>+<username>@users.noreply.github.com`）をこのリポジトリのローカル設定（`git config user.email`、グローバル設定は変更しない）に使う
- 自分で撮った写真はExif（位置情報など）を削除してから使う

## 進め方

- 依頼は一度に一つ。結果を確認してから次に進む
- 設計判断やAIの失敗・修正事例は [docs/production-notes.md](docs/production-notes.md) に記録する（Claude Code自身が気づいた判断もここに追記してよい）
- 品質チェック：コミット前に `npm run lint` / `npm run lint:css` / `npm run format:check` / `npm run typecheck` を通す
