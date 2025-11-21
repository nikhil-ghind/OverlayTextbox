const { app, BrowserWindow, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const Store = require('electron-store');

// Initialize settings store with defaults
const store = new Store({
  defaults: {
    hotkey: 'CommandOrControl+Shift+E',
    focusHotkey: 'CommandOrControl+Shift+D',
    theme: 'light',
    server: 'https://etherpad.wikimedia.org',
    opacity: 100,
    contentProtection: true,
    windowBounds: { width: 600, height: 400, x: undefined, y: undefined }
  }
});

let mainWindow = null;

function createWindow() {
  const settings = store.store;
  const bounds = settings.windowBounds;

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    x: bounds.x,
    y: bounds.y,
    skipTaskbar: true, // Hide from taskbar/dock
    frame: false, // Hide window frame/toolbar
    icon: path.join(__dirname, 'icon.png'), // Set app icon
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Set window to highest level to stay above full-screen apps (like Zoom in presentation mode)
  // Using 'screen-saver' level instead of default 'floating' level
  mainWindow.setAlwaysOnTop(true, 'screen-saver');

  // Apply settings
  mainWindow.setContentProtection(settings.contentProtection);
  mainWindow.setOpacity(settings.opacity / 100);

  mainWindow.loadFile('index.html');

  // Open DevTools in development (optional)
  // mainWindow.webContents.openDevTools();

  // Prevent window close, hide instead
  mainWindow.on('close', (event) => {
    event.preventDefault();
    mainWindow.hide();
  });

  // Save window bounds on resize/move
  mainWindow.on('resize', saveWindowBounds);
  mainWindow.on('move', saveWindowBounds);
}

function saveWindowBounds() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    const bounds = mainWindow.getBounds();
    store.set('windowBounds', bounds);
  }
}

function registerGlobalHotkeys() {
  const hotkey = store.get('hotkey');
  const focusHotkey = store.get('focusHotkey');

  // Unregister all previous global shortcuts
  globalShortcut.unregisterAll();

  // Register toggle visibility hotkey
  if (hotkey) {
    const registered = globalShortcut.register(hotkey, () => {
      if (mainWindow) {
        if (mainWindow.isVisible()) {
          mainWindow.hide();
        } else {
          mainWindow.show();
          mainWindow.focus(); // Bring window to front when showing
        }
      }
    });

    if (!registered) {
      console.error('Global shortcut registration failed for:', hotkey);
    } else {
      console.log('Global shortcut registered:', hotkey);
    }
  }

  // Register focus hotkey
  if (focusHotkey) {
    const registeredFocus = globalShortcut.register(focusHotkey, () => {
      if (mainWindow) {
        if (!mainWindow.isVisible()) {
          mainWindow.show();
        }
        mainWindow.focus();
      }
    });

    if (!registeredFocus) {
      console.error('Global focus shortcut registration failed for:', focusHotkey);
    } else {
      console.log('Global focus shortcut registered:', focusHotkey);
    }
  }
}

// IPC Handlers
ipcMain.handle('get-settings', () => {
  return store.store;
});

ipcMain.handle('save-settings', (event, newSettings) => {
  // Update store
  Object.keys(newSettings).forEach(key => {
    store.set(key, newSettings[key]);
  });

  // Apply settings immediately
  if (newSettings.opacity !== undefined) {
    mainWindow.setOpacity(newSettings.opacity / 100);
  }

  if (newSettings.contentProtection !== undefined) {
    mainWindow.setContentProtection(newSettings.contentProtection);
  }

  if (newSettings.hotkey !== undefined || newSettings.focusHotkey !== undefined) {
    registerGlobalHotkeys();
  }

  return { success: true };
});

ipcMain.handle('hide-window', () => {
  mainWindow.hide();
  return { success: true };
});

ipcMain.handle('quit-app', () => {
  // Clean up global shortcuts
  globalShortcut.unregisterAll();

  // Close all windows
  BrowserWindow.getAllWindows().forEach(window => {
    window.destroy();
  });

  // Quit the application
  app.quit();
});

app.whenReady().then(() => {
  createWindow();

  // Register global hotkey after window is ready
  registerGlobalHotkeys();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
      registerGlobalHotkeys();
    } else if (mainWindow) {
      mainWindow.show();
    }
  });
});

// Cleanup global shortcuts on quit
app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// Don't quit on window close (we're hiding instead)
app.on('window-all-closed', function () {
  // Keep app running even when all windows are closed
  // Users can quit via system tray or task manager
});
