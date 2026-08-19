import { autoUpdater } from 'electron-updater';export class AppUpdater{async check(){autoUpdater.autoDownload=false;await autoUpdater.checkForUpdates()}}
