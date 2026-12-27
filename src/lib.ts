import { site } from './config/site'

/** Caminho de arquivo em public/ (funciona no domínio e na prévia). */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, '')

export const wa = (msg = 'Olá! Vim pelo site da Atlas e quero falar sobre um serviço.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`
