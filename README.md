# 📚 Kanbun Studio
Kanbun Studio は、漢文の問題作成・編集を行うための  
Electron + React + TypeScript + Vite ベースのデスクトップアプリです。

- 原文（漢文）
- 書き下し文
- 現代語訳
- 文法説明
- 読解問題・選択式問題
- 自動生成機能（将来的にAI連携）

などを行える漢文教材制作ツールを目指しています。

---

## 🚀 Features

- ⚡ Electron + Vite による高速起動
- 🧩 React + TypeScript で柔軟なUI構築
- 🗂 完全ローカル動作（教材データはPC内に保存）
- 💾 JSON形式で問題データを保存予定
- 🎨 UIライブラリ（Joy UI / MUI）導入予定
- 🤖 将来的にAIによる問題生成機能を搭載予定

---

## 🏗 Tech Stack

| Layer          | Technology                    |
|----------------|-------------------------------|
| Main Process   | Electron / TypeScript / esbuild |
| Renderer       | React / TypeScript / Vite     |
| Language       | TypeScript                    |
| Package Manager| Yarn                           |
| UI Library     | (予定) MUI / Joy UI           |

---

## 📁 Directory Structure

kanbun_studio/
  src/
    main/
      main.ts
    renderer/
      index.html
      main.tsx
      App.tsx
  dist/
  esbuild.main.js
  vite.config.ts
  tsconfig.json
  package.json
  README.md

---

## 🔧 Setup

### 1. Install dependencies

yarn

---

## 🛠 Development

開発モードで起動：

yarn dev

実行内容：
- vite が React のホットリロードを起動
- esbuild が src/main/main.ts を dist/main.js に変換
- Electron が dist/main.js を読み込んで起動

ブラウザではなく **Electron ウィンドウで React が動作**します。

---

## 📦 Build

yarn build

- Vite が renderer をビルド
- esbuild が main をビルド
- 生成物は dist/ に配置されます

---

## ▶ Run (production mode)

yarn start

dist/main.js を利用して Electron を起動します。

---

## 🧪 To Do

- [ ] UI レイアウト設計（教材入力画面）
- [ ] 問題データの保存 / 読み込み (JSON)
- [ ] 設問テンプレート（選択式・書き下し・書き換え等）
- [ ] AI による問題自動生成
- [ ] ダーク / ライトテーマ切り替え

---

## 📄 License

For personal/private use only.  
© 2025 coiai

---

## ✨ Author

coiai  
XR / Web / AI / App Developer  
https://coiai.net