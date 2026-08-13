# プロジェクト概要
スクランブルゴルフツアーのLP（ランディングページ）を
大会データから生成・管理するリポジトリです。

# 応答言語
常に日本語で回答してください。

# LP生成ルール

## ディレクトリ構成
LPは `templates/{年}/{大会スラッグ}/` 配下に1大会1ディレクトリで配置する。
全大会共通のCSS・JS・画像は `templates/{年}/common/` に集約し、各大会ディレクトリからは相対パス（`../common/...`）で参照する。

```
templates/2026/
├── common/                  # 全大会で完全に共通（大会ごとの差分ゼロ）のファイル
│   ├── css/
│   │   └── base.css         # リセット・レイアウト・共通コンポーネントCSS（色/サイズはCSS変数で受け取る）
│   ├── js/
│   │   └── script.js        # ドロワーメニュー開閉など。大会間で差分なし
│   └── img/
│       ├── page_bg.png
│       └── icon_{sns}_white.svg  # 固定ヘッダーのSNSアイコン（fb/instagram/x/youtube/line）
│
└── {slug}/
    ├── index.html
    ├── css/
    │   └── theme.css        # 大会固有のテーマカラー・ボタン位置などの上乗せCSS
    └── img/
        ├── header_logo.svg
        ├── page_deco.png
        ├── 01_head.jpg          # ファーストビュー
        ├── 02_data.jpg          # データセクション（分割時は 02_data_01.jpg / 02_data_02.jpg）
        ├── 03_player.jpg        # 選手紹介セクション（分割時は 03_player_01.jpg / 03_player_02.jpg）
        ├── 04_other.jpg         # その他セクション
        ├── 05_footer.jpg        # フッターセクション
        ├── {color}_button.png   # CTAボタン（大会テーマカラー）
        ├── line_button.png      # LINE登録ボタン
        └── icon_{sns}_{color}.svg  # ドロワーメニュー用SNSアイコン（テーマカラー版）
```

既存の `couple` / `hokkaido` / `mixed` の3テンプレートがこの型に該当する「データ白書系LP」の実例。
`miyazaki` は大会エントリー案内系の別フォーマットで、上記の型には従わない例外として扱う（新規に同系統のLPを作る場合を除き参考にしない）。

## HTML構造（データ白書系LPの型）
`index.html` は以下のセクション構成を持ち、大会ごとに差分のある箇所だけを置き換える。

1. **`<head>`**
   - GTM（`GTM-K8BK5P`）は全大会共通、変更しない
   - `<title>`／`meta description`／`meta keywords`／Twitter Card／OGP を大会名・コース名・キーワードに合わせて書き換える
   - CSSは `../common/css/base.css` → `css/theme.css` の順に読み込む（後者が大会固有のテーマカラー等で上書きする構成）。フォントアイコン・jQueryのCDN読み込みは共通

2. **固定ヘッダー（`.fix_area`）**
   - `.fix_text_head`: 大会名＋開催年、大会トップページへのリンク
   - `.menu_list`: 種目（スクラッチ戦／シニアスクラッチ戦／ダブルペリア戦 等）へのリンク一覧
   - `.sns_area`: SNSアイコン（white版）＋コピーライト表記（共通文言）

3. **ドロワーメニュー（`.drawer_menu`）**
   - 固定ヘッダーと同じ大会名・種目リンクを複製
   - SNSアイコンはテーマカラー版（purple/blue等、大会ごとに色を変える）を使用

4. **メインセクション（`<main>` 内、上から順に固定）**
   - `section.top` … `01_head.jpg` のみ
   - `section.data` … データ画像＋CTAボタン（テーマカラー）＋LINE登録ボタン
   - `section.player` … 選手紹介画像＋CTAボタン＋LINE登録ボタン
   - `section.other` … その他情報画像のみ
   - `section.footer` … フッター画像＋CTAボタン＋LINE登録ボタン
   - CTAボタン・LINE登録ボタンのリンク先URLは全ボタンで共通（大会エントリーURL／LINE友だち追加URL）

5. **`<script src="../common/js/script.js">`**
   - ドロワーメニューの開閉制御のみで大会間の差分なし。`common/js/script.js` を参照するだけで、大会ディレクトリ配下にはコピーを置かない

## 大会ごとに置き換えるパラメータ
新しいLPを生成する際は、以下を「大会データ」として受け取り置換する。

| 項目 | 使用箇所 |
|---|---|
| 大会名・年度 | title, meta各種, OGP, 固定ヘッダー/ドロワーの見出し |
| 大会説明文 | meta description, twitter:description, og:description |
| キーワード | meta keywords |
| 大会トップURL | 見出しリンク、各CTAボタンのリンク先 |
| 種目名＋種目別URL | `.menu_list` / `.drawer_nav` の各項目 |
| LINE登録URL（`liff.line.me/...&lp=xxxx&...`） | SNS一覧のLINEアイコン、各セクションのLINE登録ボタン |
| テーマカラー | ドロワーSNSアイコンの色違い画像、CTAボタン画像・CSSクラス（例: blue/yellow/green） |
| セクション画像（01_head〜05_footer） | `img/` 配下に大会ごとの書き出し画像を配置 |

## 命名・実装ルール
- ディレクトリ名（スラッグ）は英字の大会識別子とする（例: `couple`, `hokkaido`, `mixed`）
- `common/css/base.css` はレイアウト・共通コンポーネントのみを持ち、大会ごとに変わる値（テーマカラー・見出しフォントサイズ）は `var(--theme-color)` 等のCSS変数として参照する。**大会固有の値をハードコードしない**
- `{slug}/css/theme.css` には以下のみを書く。大会ごとに新規作成し、`base.css` 側は変更しない
  - `:root{ --theme-color: #xxxxxx; --header-title-size: 20px; }`
  - `.fix_area .page_deco{...}`（大会ごとに配置プロパティ自体が異なるため共通化していない）
  - CTAボタン・LINEボタンの位置調整（`.data/.player/.footer .button.{color}` 等。ボタン数・クラス名も大会ごとに異なる）
- `common/js/script.js` は全大会で同一内容。編集が必要な場合はこのファイルのみを直し、全LPに反映されることを確認する
- `common/img/` には全大会でバイト単位で同一の画像（`page_bg.png`、固定ヘッダーの白SNSアイコン）のみを置く。大会ごとに1pxでも異なる画像は各`{slug}/img/`に置く
- 画像更新時にキャッシュ対策で `?ver=YYYYMMDD` をパスに付与している箇所がある（例: `02_data.jpg?ver=20260122`）。差し替え時は更新日でクエリを付け替える
- 新規LP追加時は `templates/{年}/{slug}/` に既存の類似テンプレート一式（`index.html`・`css/theme.css`・`img/`）をコピーし、`../common/` は参照のみで複製しない。その上で上表のパラメータを置換する
