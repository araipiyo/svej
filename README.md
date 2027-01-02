# Software Value Engineering Japan (SVEJ)

企業・公的組織のソフトウェア投資を、目的・機能・企画・アーキテクチャ・開発方法論・経済性から独立評価するための研究・実践プロジェクトです。

## SVEBOK

- [SVEBOK v0.1 日本語版（Markdown）](SVEBOK_v0.1_ja.md)
- 2026年12月28日初版・継続改訂中の研究草案。

## コラム

- [コラム一覧](columns/index.html)
- [生成AIで開発生産性が上がったのに、なぜ委託費用は下がらないのか](columns/ai-procurement.html)（2027年1月2日）
- [1万円の経費に激怒する経営者は、なぜ300億円のシステム開発費を承認するのか](columns/enterprise-it-magic.html)（2027年1月2日）
- [自社製品企業と受託開発企業は、なぜ異なる進化を遂げるのか](columns/product-vs-contract-development.html)（2027年1月2日）
- [ソフトウェア開発費用はなぜ指数的に増大するのか](columns/software-development-cost-complexity.html)（2027年1月2日）

## 活動の構想

- **研究・方法論開発**：SVEBOKを中心とした独立価値評価の知識体系を開発し、実践から検証・改善します。
- **[SVEJ Consulting Services（サービス構想・運営原則）](CONSULTING_SERVICES_ja.md)**：少数の重要案件を選び、ソフトウェア投資評価と、隣接領域としての独立した技術・経営デューデリジェンスを行う構想です。
- **[公共政策提言（研究草案）](PUBLIC_POLICY_ja.md)**：公的ソフトウェア投資に対し、SVEBOKまたは同等の公開方法論に基づく独立評価を既存制度へ組み込むことを提案します。SVEJへの委託を求めるものではありません。

上記のサービス・政策文書は2026年12月29日付の研究草案です。サービスの正式提供開始・受任体制を表明するものではありません。

## ウェブサイト

GitHub Pages用の静的サイトです。ルートの index.html がトップページ、svebok.html が本文閲覧ページです。閲覧ページはMarkdownファイルを直接読み込むため、文書改訂時にHTMLを再生成する必要はありません。外部のJavaScriptライブラリを使用していません。

GitHub Pagesで公開する場合は、Settings → Pages → Build and deployment から Deploy from a branch を選び、master ブランチの /(root) を指定してください。

ローカル確認：リポジトリのルートで `python3 -m http.server 8000` を実行し、http://localhost:8000/ を開きます。

## 位置づけ

コンサルティングは目的ではなく、方法論の検証・実践のためのフィールドです。SVEBOKは初期研究草案であり、国際規格への適合や実証済み標準を表明するものではありません。

意見・改善提案はGitHub Issuesをご利用ください。公開ライセンスは未決定です。
