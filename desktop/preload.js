const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bmDesk', { print: o => ipcRenderer.invoke('print', o), printers: () => ipcRenderer.invoke('printers'), labels: o => ipcRenderer.invoke('labels', o), update: () => ipcRenderer.invoke('update'), apply: () => ipcRenderer.send('apply'), ok: () => ipcRenderer.send('ui-ok') });
