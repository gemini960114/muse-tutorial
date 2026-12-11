import { defineConfig } from 'vitepress'

const units = [
  { text: '01. 註冊與入門', link: '/guide/01_register' },
  { text: '02. 10 大進階功能', link: '/guide/02_advanced' },
  { text: '03. 實戰：叫 Muse 做事', link: '/guide/03_tasks' },
  { text: '04. 讓 Muse 操作你的瀏覽器', link: '/guide/04_browser_extension' },
]

export default defineConfig({
  lang: 'zh-TW',
  title: 'Muse 使用教學',
  description: 'Meta Muse 個人 AI 代理使用教學：從註冊、進階設定到實戰任務',
  head: [['meta', { name: 'theme-color', content: '#7c3aed' }]],
  // 部署到 GitHub Pages 時由 workflow 設定成 /<repo 名稱>/；本機預設為 /
  base: process.env.VITEPRESS_BASE || '/',
  cleanUrls: false,
  markdown: { codeCopyButtonTitle: '複製指令' },
  lastUpdated: false,
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜尋', buttonAriaLabel: '搜尋' },
          modal: {
            noResultsText: '找不到結果',
            resetButtonTitle: '清除',
            footer: { selectText: '選擇', navigateText: '切換', closeText: '關閉' },
          },
        },
      },
    },
    nav: [
      { text: '首頁', link: '/' },
      { text: '課程總覽', link: '/guide/overview' },
      { text: '四個單元', items: units },
      {
        text: '附錄',
        items: [
          { text: '指令速查表', link: '/guide/prompts' },
          { text: '費用、隱私與常見問題', link: '/guide/faq' },
        ],
      },
    ],
    sidebar: [
      { text: '課程介紹', items: [{ text: '課程總覽與事前準備', link: '/guide/overview' }] },
      { text: '單元', items: units },
      {
        text: '附錄',
        items: [
          { text: '指令速查表', link: '/guide/prompts' },
          { text: '費用、隱私與常見問題', link: '/guide/faq' },
        ],
      },
    ],
    outline: { level: [2, 3], label: '本頁目錄' },
    docFooter: { prev: '上一頁', next: '下一頁' },
    returnToTopLabel: '回到頂端',
    sidebarMenuLabel: '選單',
    darkModeSwitchLabel: '外觀',
    lightModeSwitchTitle: '切換到淺色模式',
    darkModeSwitchTitle: '切換到深色模式',
    footer: {
      message: '個人學習筆記。截圖版權屬原文章作者，出處標示於各單元。',
      copyright: 'Muse 使用教學 · 2026',
    },
  },
})
