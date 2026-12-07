/** Original inventory and rain assets. All shapes authored here, no image inputs. */
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url),sharp=require('C:/Users/RYZEN 7/AppData/Roaming/npm/node_modules/sharp');
const out=resolve('game/assets/items');mkdirSync(out,{recursive:true});mkdirSync(resolve('game/assets/ui'),{recursive:true});
const p=(d,f,s='#3e5146',w=1.5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const l=(d,c='#a99971',w=1.2)=>p(d,'none',c,w);
const e=(x,y,rx,ry,f,s='#536348',w=1.3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const defs=`<defs><linearGradient id="brass" x2="1" y2=".6"><stop stop-color="#e0ca91"/><stop offset=".4" stop-color="#b5a06d"/><stop offset="1" stop-color="#7a7952"/></linearGradient><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#e8debd"/><stop offset=".6" stop-color="#cbbf98"/><stop offset="1" stop-color="#a99b76"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#ccdac2"/><stop offset=".4" stop-color="#7eaaa4" stop-opacity=".6"/><stop offset="1" stop-color="#416f77"/></linearGradient></defs>`;
const icons={
 letter:p('M16 33L105 26L114 87L23 96Z','url(#paper)','#8c8966',2)+l('M18 36L66 64L104 30M23 91L51 61M109 84L80 59','#a28c66',1.6)+e(68,65,7,8,'#986f58','#9e8961',1),
 brassToken:e(66,65,44,45,'url(#brass)','#9f9463',2)+e(66,65,36,37,'none','#e0c78b',1.5)+p('M66 39L73 56L91 58L77 71L81 90L65 80L49 91L53 72L39 60L58 56Z','none','#897e53',2),
 routeSlip:p('M36 16L93 21L88 36L96 45L89 61L94 77L87 94L91 111L30 106L37 89L31 73L37 58L30 42L37 32Z','url(#paper)','#9b9270',1.8)+p('M49 34L53 42L62 43L55 49L57 58L49 53L41 58L43 49L37 44L46 42Z','#8b8060','none',0)+l('M43 68Q52 58 59 67Q66 56 76 64M43 84Q53 79 63 85T80 84M44 92Q53 87 63 93T80 92','#7e8970',1.9),
 brassKey:e(42,42,21,25,'url(#brass)','#8d885b',2)+e(42,40,10,13,'#49665d','#d6c18a',1.5)+p('M50 61L61 52L105 98L94 108L84 98L92 90L80 79L71 87L62 77L70 69Z','url(#brass)','#888559',1.7),
 clockHand:p('M58 104L64 27L59 22L67 10L74 23L69 28L72 87L91 104L85 111L69 99L67 119L57 118Z','url(#brass)','#8b885a',1.8)+e(66,92,10,10,'url(#brass)','#7b8055',1.5)+e(66,92,4,4,'#3f5b53','#b9ab78',1),
 fuse:p('M19 48L34 42L103 51L111 65L101 84L28 75L18 64Z','#c1c4a6','#7d8c71',1.8)+p('M18 48L33 44L31 73L18 67Z','url(#brass)','#7e875c',1.5)+p('M100 51L113 55L110 83L98 82Z','url(#brass)','#7e875c',1.5)+l('M38 49L90 56M40 68L88 75','#e7dfb9',2)+l('M65 53L56 62L67 65L59 72','#747e61',1.5),
 lensPrism:p('M62 15L109 101L17 107Z','url(#glass)','#c4d2b4',2)+p('M62 15L71 91L109 101Z','#467c85','#9fbdac',1.3)+p('M62 15L17 107L71 91Z','url(#glass)','#c5d5b8',1.5)+l('M62 21L69 86L25 101','#dce4c5',1.6),
};
for(const [id,body]of Object.entries(icons))await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 128 128">${defs}${body}</svg>`)).png().toFile(resolve(out,id+'.png'));
let rain='';let seed=817;for(let i=0;i<36;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let x=seed%256;seed=(Math.imul(seed,1664525)+1013904223)>>>0;let y=seed%256;rain+=`<path d="M${x} ${y}l-4 17" fill="none" stroke="#b5cabb" stroke-width=".9" opacity=".45"/>`;}
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">${rain}</svg>`)).png().toFile(resolve('game/assets/ui/rain.png'));
writeFileSync(resolve(out,'provenance.json'),JSON.stringify({origin:'Original path drawing in art-src/original-objects.mjs',imageInputs:[],ids:Object.keys(icons)},null,2));
console.log('Seven original inventory icons and original rain texture. No image inputs.');
