import { examples } from '../../data/examples.json';
export function getStaticPaths() {
 return examples.flatMap(ex => Object.entries({json:JSON.stringify(ex.json,null,2),markdown:ex.markdown,ai:ex.ai,summary:ex.summary}).map(([format,body])=>({params:{slug:ex.id+'-'+format},props:{body}})));
}
export function GET({props}:{props:{body:string}}){return new Response(props.body, {headers:{'Content-Type':'text/plain; charset=utf-8'}})}
