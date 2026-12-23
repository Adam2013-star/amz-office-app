const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const SITE_URL = 'https://amz-office.amz-business-and-consulting.workers.dev/';
const SITE_HOST = 'amz-office.amz-business-and-consulting.workers.dev';

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 420,
    minHeight: 600,
    title: 'مكتب AMZ للمحاسبة والمراجعة',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadURL(SITE_URL);

  // Open WhatsApp / Gmail / Facebook / Google Maps / phone links in the default browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const u = new URL(url);
      if (u.host === SITE_HOST) return { action: 'allow' };
    } catch {}
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (e, url) => {
    try {
      const u = new URL(url);
      if (u.host === SITE_HOST) return;
    } catch {}
    e.preventDefault();
    shell.openExternal(url);
  });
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
