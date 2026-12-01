import { sitePath } from '../paths';
import { guides } from '../data/documentation';
export function GET({site}:{site?:URL}) {
 const routes=['/','/examples/','/community/','/changelog/',...guides.map(g=>'/docs/'+(g.slug?g.slug+'/':''))];
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+(site?routes.map(p=>'<url><loc>'+new URL(sitePath(p),site)+'</loc></url>').join(''):'')+'</urlset>');
}
