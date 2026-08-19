import path from 'node:path';import { z } from 'zod';
export const UrlSchema=z.string().trim().url().refine(v=>['http:','https:'].includes(new URL(v).protocol),'Only HTTP(S) URLs are supported');
export function validateUrl(url:string){return UrlSchema.parse(url)}
export function validateSafePath(p:string){const resolved=path.resolve(p);if(/[\0]/.test(p))throw new Error('Invalid path');return resolved}
export function isLikelyUrl(text:string){try{validateUrl(text);return true}catch{return false}}
