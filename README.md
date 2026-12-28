# Software Value Engineering Japan (SVEJ)

企業・公的組織のソフトウェア投資を、目的・機能・企画・アーキテクチャ・開発方法論・経済性から独立評価するための研究・実践プロジェクトです。

## SVEBOK

- [SVEBOK v0.1 日本語版（Markdown）](SVEBOK_v0.1_ja.md)
- 2026年12月28日、研究草案（調達意思決定バイアスに関する追補を含む）。

## ウェブサイト

GitHub Pages用の静的サイトです。ルートの index.html がトップページ、svebok.html が本文閲覧ページです。閲覧ページはMarkdownファイルを直接読み込むため、文書改訂時にHTMLを再生成する必要はありません。外部のJavaScriptライブラリを使用していません。

GitHub Pagesで公開する場合は、Settings → Pages → Build and deployment から Deploy from a branch を選び、master ブランチの /(root) を指定してください。

ローカル確認：リポジトリのルートで `python3 -m http.server 8000` を実行し、http://localhost:8000/ を開きます。

## 位置づけ

コンサルティングは目的ではなく、方法論の検証・実践のためのフィールドです。SVEBOKは初期研究草案であり、国際規格への適合や実証済み標準を表明するものではありません。

意見・改善提案はGitHub Issuesをご利用ください。公開ライセンスは未決定です。
