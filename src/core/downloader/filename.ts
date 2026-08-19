const reserved=/[<>:"/\\|?*\x00-\x1F]/g;export function sanitizeFilename(name:string){return name.replace(reserved,'_').replace(/\s+/g,' ').replace(/[. ]+$/,'').slice(0,180)||'download'}
