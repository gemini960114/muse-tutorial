# Muse 使用教學

用 [VitePress](https://vitepress.dev) 製作的 Meta Muse 個人學習網站。

## 本機執行

```bash
npm install          # 第一次執行
npm run docs:dev     # 開發模式，改檔案即時更新，網址 http://localhost:5173
npm run docs:build   # 輸出靜態網站到 docs/.vitepress/dist
npm run docs:preview # 預覽 build 結果，網址 http://localhost:4173
```

## 目錄結構

```text
docs/
├─ index.md                 首頁（hero + 單元卡片）
├─ guide/
│  ├─ overview.md           課程總覽與事前準備
│  ├─ 01_register.md        單元 01：註冊與入門
│  ├─ 02_advanced.md        單元 02：10 大進階功能
│  ├─ 03_tasks.md           單元 03：實戰：叫 Muse 做事
│  ├─ prompts.md            附錄：指令速查表
│  └─ faq.md                附錄：費用、隱私與常見問題
├─ public/images/
│  ├─ register/             單元 01 截圖（電腦王阿達）
│  ├─ advanced/             單元 02 截圖（電腦王阿達）
│  └─ tasks/                單元 03 截圖（產品先生）
└─ .vitepress/
   ├─ config.mjs            網站標題、導覽列、側欄
   └─ theme/                主題色與截圖樣式
```

新增單元：在 `docs/guide/` 加一個 `.md`，再到 `config.mjs` 的 `units` 陣列加一行。

## 圖片版權

`docs/public/images/` 裡的截圖擷取自各單元標示的原文章，版權屬原作者，僅供個人學習使用。若要公開發佈網站，請先取得授權或換成自己的截圖。
