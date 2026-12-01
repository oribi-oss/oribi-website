import { sitePath } from '../paths';
export function GET({site}:{site?:URL}){return new Response('User-agent: *\nAllow: /\n'+(site?'Sitemap: '+new URL(sitePath('/sitemap.xml'),site)+'\n':''))}
