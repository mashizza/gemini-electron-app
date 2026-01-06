const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  sendPrompt: (prompt) => ipcRenderer.invoke('send-prompt', prompt),
  checkApiStatus: () => ipcRenderer.invoke('check-api-status')
});
