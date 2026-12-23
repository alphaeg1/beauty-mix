const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bmDesk', { print: o => ipcRenderer.invoke('print', o), printers: () => ipcRenderer.invoke('printers') });
