import { app, BrowserWindow } from 'electron';
import * as path from 'path';

const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      // 必要になったら preload.ts もここに
      // preload: path.join(__dirname, 'preload.js'),
    },
  });

  if (isDev) {
    // 開発中は Vite の dev サーバーに接続
    win.loadURL('http://localhost:5173');
    win.webContents.openDevTools();
  } else {
    // 本番ビルドしたら dist/renderer の index.html を読む
    win.loadFile(path.join(__dirname, '../renderer/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});