module.exports = {
  appId: 'com.phungnlg.threestores',
  productName: 'ThreeStores',
  directories: {
    output: 'release',
  },
  files: ['electron/**/*', 'dist/**/*'],
  win: {
    target: ['appx'],
    icon: 'electron/assets/icon.ico',
  },
  appx: {
    applicationId: 'ThreeStores',
    publisher: 'CN=00000000-0000-0000-0000-000000000000',
    publisherDisplayName: 'Phung Nguyen',
    identityName: '00000PhungNguyen.ThreeStores',
    backgroundColor: 'transparent',
    showNameOnTiles: true,
    addAutoLaunchExtension: false,
    languages: ['en-US'],
  },
  mac: { identity: null },
};
