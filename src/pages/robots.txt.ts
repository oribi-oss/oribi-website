export function GET({site}:{site?:URL}){return new Response('User-agent: *\nAllow: /\n'+(site?'Sitemap: '+new URL('sitemap.xml',site)+'\n':''))}
