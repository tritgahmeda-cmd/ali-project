import ar from '../../../resources/locales/ar.json';import en from '../../../resources/locales/en.json';import fr from '../../../resources/locales/fr.json';import es from '../../../resources/locales/es.json';
export const dict={ar,en,fr,es};export type Lang=keyof typeof dict;export const rtl=(l:Lang)=>l==='ar';export function t(l:Lang,k:string){return (dict[l] as any)[k]||(dict.en as any)[k]||k}
