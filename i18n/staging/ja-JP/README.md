# ja-JP — 日本語（日本）

**状態:** `complete` — 2,963 / 2,963 キー（100%）。

- 実行時カタログ: `i18n/locales/ja-JP.js`
- 85.02% 時点までの翻訳: `batch-00-translations-through-85.json`
- 残り444件の完成バッチ: `batch-19-evolution-completion.json`
- 全キーの監査用フラットカタログ: `catalog-flat.json`
- 全キーのCSV: `curadoria-final.csv`
- 用語集: `TERMS.md`

日本語は独立した ja-JP ロケールとして実装しました。zh-CN/zh-TW や ko-KR の文を機械的に流用していません。既存の日本語訳はユーザー承認前の ja-JP staging を維持し、最終444キーを追記して完成版を構築しました。

## 検証

- 全2,963キーの存在・非空確認
- プレースホルダーと数値・記号の保持
- `Intl.PluralRules("ja-JP")` に対応する `other` 形式
- 日本語書名の整合性と参照節の保持
- Noto Sans JP のローカル読込と DotGothic16 の適用範囲
- Chromium 上のスプラッシュ、言語選択、スキン画面

Android ビルドおよび実機テストはこの工程の対象外です。
