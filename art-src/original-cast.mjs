/** Original character drawing. No image inputs, tracing, cropping or reference sampling. */
import { createRequire } from 'node:module';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const sharp=require('C:/Users/RYZEN 7/AppData/Roaming/npm/node_modules/sharp');
const out=resolve('game/assets/integrated'),source=resolve('art-src/paintings');
mkdirSync(out,{recursive:true});mkdirSync(source,{recursive:true});
const p=(d,f,s='#33423e',w=1.9)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const l=(d,c='#ad9b73',w=1.3)=>p(d,'none',c,w);
const e=(x,y,rx,ry,f,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const defs=`<defs>
<linearGradient id="coat" x2="1" y2=".5"><stop stop-color="#b0956b"/><stop offset=".3" stop-color="#856b4f"/><stop offset=".72" stop-color="#605240"/><stop offset="1" stop-color="#39483f"/></linearGradient>
<linearGradient id="edge" x2=".8" y2="1"><stop stop-color="#c1a277"/><stop offset=".5" stop-color="#8c7452"/><stop offset="1" stop-color="#5a5642"/></linearGradient>
<linearGradient id="teal" x2="1" y2="1"><stop stop-color="#738d82"/><stop offset=".4" stop-color="#47645e"/><stop offset="1" stop-color="#2c464a"/></linearGradient>
<linearGradient id="skin" x2="1" y2=".3"><stop stop-color="#e1c59c"/><stop offset=".37" stop-color="#c7a881"/><stop offset=".75" stop-color="#b38e6e"/><stop offset="1" stop-color="#8c7960"/></linearGradient>
<linearGradient id="hair" x2=".8" y2="1"><stop stop-color="#8d7b5d"/><stop offset=".3" stop-color="#5c5544"/><stop offset="1" stop-color="#303f3b"/></linearGradient>
<linearGradient id="leather" x2="1" y2="1"><stop stop-color="#aa8558"/><stop offset=".4" stop-color="#806442"/><stop offset="1" stop-color="#494b3c"/></linearGradient>
<linearGradient id="red" x2="1" y2="1"><stop stop-color="#a57760"/><stop offset=".5" stop-color="#825a4c"/><stop offset="1" stop-color="#51453f"/></linearGradient>
<linearGradient id="trouser" x2="1" y2="0"><stop stop-color="#566762"/><stop offset=".45" stop-color="#6d766a"/><stop offset="1" stop-color="#344b4b"/></linearGradient>
<linearGradient id="brass" x2="1" y2=".1"><stop stop-color="#7b724d"/><stop offset=".3" stop-color="#d0b57f"/><stop offset=".65" stop-color="#9a8758"/><stop offset="1" stop-color="#d8c291"/></linearGradient>
<radialGradient id="lamp"><stop stop-color="#f6df9d"/><stop offset="1" stop-color="#c2a46b"/></radialGradient>
</defs>`;
function face(woman=false){
 const dx=woman?-4:0;
 let a=p('M147 117L145 157L174 174L191 151L186 113Z','url(#skin)');
 if(woman)a+=p('M128 60Q144 27 177 34Q216 43 211 90L215 159L191 173L131 161L115 128Z','url(#hair)');
 a+=p(`M${137+dx} 67Q151 47 ${179+dx} 58Q201 65 202 90L198 118L188 137L169 148L149 139L137 116Z`,'url(#skin)','#726a50',1.5);
 a+=p('M138 91Q126 82 125 99Q126 115 141 117L145 108Z','url(#skin)','#887958',1.1);
 a+=p(woman?'M128 85Q125 53 149 43Q180 28 205 57L212 87L198 98L190 69Q171 76 157 65L143 90L137 112L130 108Z':'M128 86Q116 61 134 43Q145 31 160 38Q174 22 190 38Q213 40 214 64L207 87L198 95L193 71Q182 79 168 69Q156 81 140 80L137 103L131 102Z','url(#hair)','#39473c',1.6);
 a+=l(woman?'M134 68Q153 39 176 44M148 75L165 60M193 56L200 73':'M132 57Q148 39 164 47M157 52Q179 33 193 49M176 60L194 54','#ae9b73',1.2);
 a+=l('M148 95Q156 90 164 94M180 93Q188 91 195 95','#695d46',2);
 // Small, naturally proportioned eyes, with an upper lid rather than large white ovals.
 a+=p('M149 101Q156 97 164 101L159 104L151 103Z','#b6b59a','#687057',.8);
 a+=p('M180 100Q187 97 194 101L189 104L182 103Z','#b6b59a','#687057',.8);
 a+=e(158,101,1.8,2,'#344a42')+e(189,101,1.7,2,'#344a42');
 a+=l('M174 101L170 116L177 118L180 116','#977c5d',1.1)+l('M161 130Q173 133 184 127',woman?'#966d59':'#826d54',1.5);
 a+=l('M163 140L177 139','#d6b68b',1.2)+l('M145 113L151 121M188 114L185 121','#ad8c68',.8);
 return a;
}
function boot(x,y,right=false){
 return `<g transform="translate(${x} ${y})">`+p(right?'M-13-50L14-52L18-16L43-5L46 10L-18 12L-23 1Z':'M-16-49L13-48L12-14L-14-1L-25 9L-53 9L-53-3L-24-22Z','url(#leather)','#33463e',2)+l(right?'M-14 8H42M-6-34L13-35M-7-27L14-27M-7-20H15':'M-49 6H10M-14-35L10-31M-16-28L10-24M-18-20L9-18','#ad9c73',1.1)+'</g>';
}
function lamp(x,y){return `<g transform="translate(${x} ${y})">`+l('M-7 0C-17-25 16-27 11 0','url(#brass)',2.5)+p('M-16 0H20L24 8H-20Z','url(#brass)','#566044',1.4)+p('M-14 9H17L20 57H-17Z','url(#lamp)','#5b6548',1.4)+l('M-12 10V57M16 10L19 57M1 10V57','#97875a',2.3)+p('M-21 57H24L20 65H-18Z','url(#brass)','#536044',1.3)+e(2,42,4,8,'#f7e8b3')+'</g>';}
function courier(pose='',phase=0){
 const walk=pose==='walk',step=walk?Math.sin(phase)*11:0;
 let a='';
 a+=p(`M153 435L193 437L203 586L${202+step} 750L${172+step} 758L164 600L141 512Z`,'url(#trouser)');
 a+=boot(184+step,796,true);
 a+=p(`M117 432L157 435L159 578L${134-step} 752L${105-step} 748L118 574L106 481Z`,'url(#trouser)');
 a+=boot(119-step,796);
 a+=l('M127 510L135 570L119 695M177 522L181 589L184 695','#a0a28a',1);
 a+=p('M135 159Q109 155 92 179L86 293L81 466L62 672Q93 692 132 682L166 491L200 674L242 660L220 452L219 276L214 183L185 157Z','url(#coat)','#34483e',2.2);
 a+=p('M135 168L173 181L194 164L191 425L159 450L124 421Z','url(#teal)','#4f5d49',1.4);
 a+=p('M126 158L100 183L127 231L137 216L151 269L145 195Z','url(#edge)','#5c6048',1.5);
 a+=p('M190 159L214 183L198 229L188 217L166 267L176 188Z','url(#edge)','#5c6048',1.5);
 a+=p('M136 151L162 163L189 150L197 168L170 188L140 175Z','url(#red)','#5f5b44',1.4);
 a+=p('M163 182L181 179L174 246L159 267L150 247Z','url(#red)','#615b44',1.1);
 a+=l('M143 164L166 176L188 162M160 200L174 197M158 214L171 211','#ba9878',1.2);
 a+=p('M119 418L194 414L198 434L118 438Z','url(#leather)','#4b5540',1.3)+p('M151 416H174V436H151Z','url(#brass)','#576248',1)+p('M156 420H169V431H156Z','#6c694a','#9a8d61',.6);
 a+=p('M90 199Q73 206 69 233L60 352L82 468L108 459L88 350L111 237Z','url(#coat)','#3a4c40',2);
 a+=l('M86 228L75 347L94 438M93 255L86 336','#b19b70',1.5);
 a+=p('M83 457L106 452L112 474L105 497L94 501L82 487Z','url(#skin)','#7f7958',1.2)+l('M89 474L95 490M95 472L101 488M102 470L107 480','#9f8963',.9);
 a+=p('M195 179L207 188L98 490L85 482Z','url(#leather)','#6b6949',1.4)+l('M201 189L92 481','#c5af7e',1.5);
 a+=p('M66 462Q67 449 83 448L130 454Q142 458 143 473L138 554Q100 567 61 551Z','url(#leather)','#43513d',2);
 a+=p('M65 459L143 465L137 500L105 511L63 496Z','url(#edge)','#5c5e43',1.4)+l('M71 466L134 471L130 494L104 502L71 491','#c5ae78',1.2)+p('M99 496H113V518H99Z','url(#brass)','#5b6646',1);
 const reaches=pose==='use'||pose==='inspect'||pose==='read_letter'||pose==='lantern';
 if(reaches){
  const high=pose==='lantern';
  a+=p(high?'M210 185Q232 189 233 217L229 302L275 255L291 272L240 342Q225 354 208 337L191 237Z':'M210 185Q231 189 236 220L227 335L283 352L279 376L203 360Q190 354 191 333L191 236Z','url(#coat)','#3a4c40',2);
  a+=p(high?'M276 253L285 244L298 246L308 258L303 275L287 279Z':'M279 349L290 345L307 350L312 361L302 372L281 374Z','url(#skin)','#7c7858',1.2);
  if(pose==='read_letter')a+=p('M250 325L307 332L302 371L244 363Z','#d7c9a5','#9b9773',1.4)+l('M253 331L275 349L304 337','#ae9571',1);
  else a+=lamp(high?298:304,high?274:373);
 }else{
  a+=p('M211 187Q231 195 236 223L244 356L253 493L229 499L216 369L195 242Z','url(#coat)','#3a4c40',2);
  a+=p('M230 490L254 486L264 503L261 523L249 531L235 520Z','url(#skin)','#7b7857',1.2)+l('M238 503L245 520M245 500L252 517M252 501L258 513','#9e8861',.9);
  a+=lamp(255,529);
 }
 a+=l('M99 278L95 402M104 522L82 660M126 544L113 661M188 470L215 648M220 357L230 464M187 290L191 379','#b6a47a',1.4);
 a+=l('M112 572L96 657M206 521L226 645M91 300L80 345M211 249L223 332','#516048',2);
 for(const [x,y]of [[164,310],[162,351],[159,389],[149,476],[140,519]])a+=e(x,y,2.2,3,'#b4a373','#5e6548',.7);
 a+=face();
 return a;
}
function elena(){
 let a=p('M117 631L210 629L215 766Q165 788 106 767Z','url(#leather)','#34473f',2);
 a+=p('M127 751L153 751L150 790H124ZM183 751L208 749L212 790H187Z','url(#trouser)','#3d4f43',1.5);
 a+=boot(137,796)+boot(197,796,true);
 a+=p('M140 160Q111 159 96 186L89 310L90 455L68 691Q124 716 167 692L180 502L207 697L248 681L222 448L226 296L218 184L188 158Z','url(#teal)','#34483f',2.2);
 a+=p('M140 160L164 179L188 157L193 246L166 277L136 245Z','#cabd98','#63725c',1.3);
 a+=p('M134 164L105 189L131 233L145 221L158 277L153 191Z','url(#teal)','#586c57',1.5)+p('M191 162L217 185L195 231L183 222L167 277L174 190Z','url(#teal)','#586c57',1.5);
 a+=p('M145 155L168 164L187 153L192 169L171 183L149 174Z','url(#red)','#666349',1.2);
 a+=p('M100 187Q82 192 77 220L68 350L89 475L110 466L94 349L119 220Z','url(#teal)','#3c5346',2);
 a+=p('M90 463L110 458L118 481L110 502L98 505L87 489Z','url(#skin)','#7f7e5d',1.2);
 a+=p('M215 187Q235 192 237 222L233 337L215 401L195 392L211 328L199 226Z','url(#teal)','#3b5345',2);
 a+=p('M195 389L216 395L214 415L199 431L186 425L186 405Z','url(#skin)','#7d7c5b',1.2);
 a+=p('M179 402L216 409L211 509L175 501Z','url(#leather)','#3f5344',2)+l('M183 413L209 419L205 497','#c4b17e',1.2);
 a+=p('M105 418L208 415L210 432L103 438Z','url(#leather)','#4b5b45',1.3)+p('M152 418H173V435H152Z','url(#brass)','#62734e',1);
 a+=l('M108 497L84 677M132 523L117 688M198 517L222 680M94 232L82 345M218 234L222 328','#9db092',1.4);
 for(const y of [296,336,377,470,514])a+=e(165-(y>430?9:0),y,2.2,3,'#beae7c','#60704b',.7);
 a+=face(true);
 a+=p('M125 55Q127 20 164 18Q195 19 207 51L207 62L125 66Z','url(#red)','#555a43',1.8)+p('M111 62Q165 43 223 55L226 66Q168 61 112 75Z','url(#red)','#596146',1.7)+l('M131 44Q161 33 201 44','#b59772',1.3);
 return a;
}
function svg(body,portrait=false){return `<svg xmlns="http://www.w3.org/2000/svg" width="${portrait?300:420}" height="${portrait?380:980}" viewBox="${portrait?'111 24 116 147':'0 0 340 816'}">${defs}${body}</svg>`;}
async function render(name,body){
 const text=svg(body);writeFileSync(resolve(source,name+'-original.svg'),text);
 await sharp(Buffer.from(text)).png().toFile(resolve(out,name+'.png'));
}
await render('courier',courier());await render('elena',elena());
for(const pose of ['inspect','use','read_letter','lantern','startled','relieved'])await render('courier-'+pose,courier(pose));
for(let i=0;i<6;i++)await render(`courier-walk-${String(i).padStart(2,'0')}`,courier('walk',i*Math.PI/3));
for(const [name,body]of [['courier',courier()],['elena',elena()]])await sharp(Buffer.from(svg(body,true))).flatten({background:'#3c4a46'}).png().toFile(resolve(out,name+'-portrait.png'));
writeFileSync(resolve(out,'manifest.json'),JSON.stringify({origin:'Wholly original path drawing in art-src/original-cast.mjs; no reference-image input.',canvas:[420,980],viewBox:[0,0,340,816],footAnchor:[.5,1],portraits:'Same original body model, closer camera',frames:6,interiorOpacity:1},null,2));
console.log('Original cast: 14 body/pose frames and two model-consistent portraits. No image inputs.');
