const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('shell', {
  platform: process.platform,
  version: process.versions.electron,
});
