/** Original local environment illustration. Authoring dependencies are not shipped. */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const require = createRequire(import.meta.url);
const sharp = require('C:/Users/RYZEN 7/AppData/Roaming/npm/node_modules/sharp');
const OUT = resolve('game/assets/painted');
const SOURCE = resolve('art-src/paintings');
mkdirSync(OUT, {recursive:true});
mkdirSync(SOURCE, {recursive:true});
let seed = 817;
const rand = (a,b) => {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296;};
const pick = a => a[Math.floor(rand(0,a.length))];
const path = (d,fill,stroke='#202d31',w=2,extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const line = (d,c='#9b8d70',w=1.5,extra='') => path(d,'none',c,w,extra);
const rect = (x,y,w,h,fill,stroke='#233036',sw=2,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const ellipse = (x,y,rx,ry,fill,stroke='none',sw=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const group = (x,y,scale,body,extra='') => `<g transform="translate(${x} ${y}) scale(${scale})" ${extra}>${body}</g>`;
const defs = `<defs>
 <linearGradient id="sky" x2=".1" y2="1"><stop stop-color="#142d40"/><stop offset=".57" stop-color="#456571"/><stop offset="1" stop-color="#82918c"/></linearGradient>
 <linearGradient id="sea" x2="0" y2="1"><stop stop-color="#53717a"/><stop offset=".5" stop-color="#244653"/><stop offset="1" stop-color="#18333f"/></linearGradient>
 <linearGradient id="oak" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#a48157"/><stop offset=".35" stop-color="#795a40"/><stop offset="1" stop-color="#3c3932"/></linearGradient>
 <linearGradient id="darkOak" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#755b40"/><stop offset=".46" stop-color="#4d4032"/><stop offset="1" stop-color="#293330"/></linearGradient>
 <linearGradient id="teal" x2="1" y2="1"><stop stop-color="#567578"/><stop offset=".45" stop-color="#34555c"/><stop offset="1" stop-color="#1e3942"/></linearGradient>
 <linearGradient id="brass" x2="1" y2=".3"><stop stop-color="#64553b"/><stop offset=".18" stop-color="#b99a60"/><stop offset=".37" stop-color="#dfc68d"/><stop offset=".56" stop-color="#9e8150"/><stop offset=".84" stop-color="#77633e"/><stop offset="1" stop-color="#ba9d65"/></linearGradient>
 <linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#e2d6b7"/><stop offset=".5" stop-color="#d3c39d"/><stop offset="1" stop-color="#b8a77f"/></linearGradient>
 <linearGradient id="wall" x2="1" y2="1"><stop stop-color="#716b58"/><stop offset=".48" stop-color="#4f5b55"/><stop offset="1" stop-color="#2c4449"/></linearGradient>
 <linearGradient id="stone" x2="1" y2=".6"><stop stop-color="#7d8275"/><stop offset=".5" stop-color="#5b6b68"/><stop offset="1" stop-color="#334c54"/></linearGradient>
 <linearGradient id="glass" x2="1" y2=".8"><stop stop-color="#8bada9" stop-opacity=".83"/><stop offset=".33" stop-color="#c4d4ba" stop-opacity=".56"/><stop offset=".4" stop-color="#617e79" stop-opacity=".65"/><stop offset=".7" stop-color="#355861" stop-opacity=".8"/><stop offset="1" stop-color="#a0b4a3" stop-opacity=".65"/></linearGradient>
 <linearGradient id="window" x2=".7" y2="1"><stop stop-color="#274956"/><stop offset=".6" stop-color="#71918e"/><stop offset="1" stop-color="#526c71"/></linearGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#716b54"/><stop offset=".5" stop-color="#5e604f"/><stop offset="1" stop-color="#34474a"/></linearGradient>
 <linearGradient id="wetwood" x2=".2" y2="1"><stop stop-color="#65746b"/><stop offset=".3" stop-color="#53625b"/><stop offset="1" stop-color="#293d43"/></linearGradient>
 <linearGradient id="red" x2=".8" y2="1"><stop stop-color="#9d6653"/><stop offset=".4" stop-color="#815044"/><stop offset="1" stop-color="#44363a"/></linearGradient>
 <radialGradient id="lamplight"><stop stop-color="#ffe7a4" stop-opacity=".36"/><stop offset=".35" stop-color="#f5c47c" stop-opacity=".16"/><stop offset="1" stop-color="#e5b06c" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade"><stop stop-color="#10252e" stop-opacity="0"/><stop offset=".72" stop-color="#10252e" stop-opacity=".05"/><stop offset="1" stop-color="#10252e" stop-opacity=".38"/></radialGradient>
 <radialGradient id="contact"><stop stop-color="#122125" stop-opacity=".64"/><stop offset="1" stop-color="#122125" stop-opacity="0"/></radialGradient>
 <pattern id="woodgrain" width="163" height="71" patternUnits="userSpaceOnUse"><path d="M0 8Q51 3 163 9M0 26Q72 35 163 25M0 46Q39 40 95 47T163 48M15 62H124" fill="none" stroke="#d0b589" stroke-opacity=".10" stroke-width="1.6"/><path d="M0 15Q73 10 163 16M0 52Q84 58 163 54" fill="none" stroke="#172b30" stroke-opacity=".17" stroke-width="1.3"/></pattern>
 <filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
 <filter id="mist"><feGaussianBlur stdDeviation="20"/></filter>
 <filter id="paper-edge"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="817"/><feDisplacementMap in="SourceGraphic" scale=".7" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;

function grain(x,y,w,h,amount=55,color='#c5b38e',vertical=false) {
 let a='';
 for(let i=0;i<amount;i++){
  const px=rand(x,x+w),py=rand(y,y+h),len=rand(6,42);
  a+=line(vertical?`M${px} ${py}l${rand(-2,2)} ${Math.min(len,y+h-py)}`:`M${px} ${py}l${Math.min(len,x+w-px)} ${rand(-1.1,1.1)}`,color,rand(.4,1.5),`opacity="${rand(.06,.19)}"`);
 }
 return a;
}
function clouds(){
 let a='';
 for(let i=0;i<11;i++){
  const x=rand(-150,1500),y=rand(35,300),width=rand(130,380);
  let d=`M${x} ${y}`;
  for(let j=0;j<7;j++)d+=`q${width*.055} ${rand(-25,2)} ${width*.14} ${rand(-9,9)}`;
  d+=`q${-width*.12} 35 ${-width*.46} 32T${x} ${y}Z`;
  a+=path(d,pick(['#385767','#4f6b77','#627d81']),'none',0,`opacity="${rand(.14,.27)}" filter="url(#soft)"`);
 }
 return a;
}
function paper(x,y,w=82,h=43,rotation=-4) {
 let a=path(`M0 2L${w-3} 0L${w} ${h-2}L2 ${h}Z`,'url(#paper)','#938267',1);
 for(let i=0;i<Math.floor(h/8)-1;i++)a+=line(`M8 ${11+i*7}q${w*.2} -2 ${w*.68-rand(0,w*.18)} -1`,'#6d7768',.8,'opacity=".75"');
 return `<g transform="translate(${x} ${y}) rotate(${rotation})">${a}</g>`;
}
function lantern(x,y,s=.9,hanging=false){
 let a=ellipse(0,22,150,170,'url(#lamplight)');
 if(hanging)a+=line('M0 -110V-20','#202d31',4);
 a+=line('M-10 0C-18-31 18-31 10 0','url(#brass)',3);
 a+=path('M-20 1L20 1L26 10L-26 10Z','url(#darkOak)','#273330',2);
 a+=path('M-17 12H17L20 58H-20Z','#d8b375','#273330',2);
 a+=path('M-10 14H10V55H-10Z','#f7d591','none',0);
 a+=path('M-3 49Q-9 38 0 24Q9 43 4 49Z','#fff0ba','none',0);
 a+=line('M-17 12L-20 58H20L17 12M0 10V58','#8b794f',3);
 a+=path('M-25 60H25L20 68H-20Z','url(#brass)','#273330',2);
 return group(x,y,s,a);
}
function window(x,y,w,h,arched=true,warm=false){
 const arch=arched?w*.34:0;
 let d=`M0 ${h}V${arch}Q0 0 ${w*.5} 0Q${w} 0 ${w} ${arch}V${h}Z`;
 let a=path(d,'url(#darkOak)','#243337',4);
 a+=`<clipPath id="win${x}${y}">${path(`M10 ${h-10}V${arch}Q10 10 ${w*.5} 10Q${w-10} 10 ${w-10} ${arch}V${h-10}Z`,'white','none',0)}</clipPath>`;
 a+=`<g clip-path="url(#win${x}${y})">`+rect(5,6,w-10,h-10,warm?'#d5ad6f':'url(#window)','none',0);
 if(warm)a+=rect(18,16,w*.3,h*.9,'#f2d29a','none',0);
 else{
  a+=path(`M0 ${h*.7}Q${w*.24} ${h*.5} ${w*.4} ${h*.63}T${w} ${h*.59}V${h}H0Z`,'#3b5a64','none',0);
  for(let i=0;i<23;i++){const xx=rand(10,w-10),yy=rand(14,h-25);a+=line(`M${xx} ${yy}l-2 ${rand(12,50)}`,'#d0d9c2',.8,'opacity=".27"');}
 }
 a+='</g>';
 a+=line(`M${w*.5} 9V${h-6}M8 ${h*.43}H${w-8}M8 ${h*.73}H${w-8}`,'#9b8863',5);
 a+=line(`M${w*.5+3} 12V${h-8}M9 ${h*.43+3}H${w-8}`,'#d3bb87',1.3,'opacity=".55"');
 a+=path(`M-9 ${h}H${w+9}L${w+14} ${h+12}H-13Z`,'url(#oak)','#273936',2);
 return group(x,y,1,a);
}
function books(x,y,count=9,s=1){
 let a='',xx=0;
 for(let i=0;i<count;i++){const w=rand(10,20),h=rand(45,79),c=pick(['#52615b','#6a5242','#79564a','#8c7b59','#3d5254']);a+=rect(xx,-h,w,h,c,'#293b3b',1.3,1);a+=line(`M${xx+2} ${-h+7}h${w-4}m0 5h${-w+4}M${xx+3} -10h${w-6}`,'#bca271',1,'opacity=".6"');xx+=w+2;}
 return group(x,y,s,a);
}
function clock(x,y,r,hands=true){
 let a=ellipse(x,y,r+7,r+7,'url(#darkOak)','#273636',3)+ellipse(x,y,r,r,'url(#brass)','#b7a276',2)+ellipse(x,y,r-9,r-9,'url(#paper)','#5e634f',2);
 for(let i=0;i<60;i++){const t=i*Math.PI/30;const length=i%5?3:9;a+=line(`M${x+Math.sin(t)*(r-15)} ${y-Math.cos(t)*(r-15)}l${-Math.sin(t)*length} ${Math.cos(t)*length}`,'#4b5c56',i%5?1:2);}
 if(hands)a+=line(`M${x-r*.42} ${y+r*.24}L${x} ${y}L${x+r*.14} ${y-r*.55}`,'#354a49',4);
 a+=ellipse(x,y,4,4,'#9e6d4a');
 return a;
}
function shell(name,content){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1350" viewBox="0 0 1600 900">${defs}<g filter="url(#paper-edge)">${content}</g><rect width="1600" height="900" fill="url(#shade)"/></svg>`;
}
function harborHouse(x,base,w,h){
 let a=path(`M0 ${-h*.83}L${w*.78} ${-h}L${w} ${-h*.77}V0H0Z`,'url(#wall)','#233944',2);
 a+=path(`M${w*.78} ${-h}L${w} ${-h*.77}V0H${w*.78}Z`,'#344c50','#263a40',2);
 a+=path(`M-16 ${-h*.81}L${w*.34} ${-h-61}L${w*.82} ${-h+1}L${w+15} ${-h*.77}L${w*.77} ${-h*.82}L${w*.34} ${-h-34}Z`,'#2c4350','#1c3340',3);
 for(let i=0;i<8;i++)a+=line(`M${w*.34-i*8} ${-h-50+i*8}l${w*.5} ${h*.19}`,'#627377',1,'opacity=".4"');
 for(let i=0;i<6;i++)a+=line(`M3 ${-h*.71+i*h*.12}H${w*.77}`,'#344b4c',1.6);
 a+=window(w*.12,-h*.69,w*.23,h*.2,false,true)+window(w*.47,-h*.7,w*.22,h*.2,false,rand(0,1)>.35);
 a+=rect(w*.1,-h*.28,w*.25,h*.28,'url(#darkOak)','#233b40',2);
 a+=window(w*.48,-h*.29,w*.26,h*.23,false,true);
 a+=line(`M-2 -4H${w+2}`,'#a58d68',5);
 a+=grain(4,-h*.65,w*.7,h*.6,55,'#c5b183');
 return group(x,base,1,a);
}
function boat(x,y,s,red=false){
 let a=ellipse(75,60,130,15,'url(#contact)');
 a+=path('M-35 2Q60 16 187-1L154 47Q65 70-7 29Z',red?'url(#red)':'url(#darkOak)','#233c46',2);
 a+=line('M-33 2Q63 19 186-1','#c5ad7c',5);
 a+=path('M25 5L35-38L96-43L116 8Z','url(#teal)','#263e45',2);
 a+=path('M40-31H65V-5H34ZM71-32H92L101-7H71Z','#bbaf80','#40544d',2);
 a+=line('M77-43L79-191M79-190L-14 4M79-190L172 3','#82918a',1.5);
 a+=line('M77-42L78-191','#3b4b4b',4);
 a+=line('M79-155L156-107','#6c7b73',2);
 a+=line('M-6 27Q46 44 152 36','#9c7156',3);
 a+=path('M-8 34Q58 53 153 43L148 51Q54 64-4 42Z','#35565e','none',0);
 return group(x,y,s,a);
}
function harbor(){
 seed=817;
 let a=rect(0,0,1600,900,'url(#sky)','none',0);
 a+=clouds();
 a+=path('M0 431L139 382L220 395L359 364L483 417L621 375L812 411L974 355L1146 382L1333 335L1600 373V573H0Z','#4e6871','none',0);
 a+=path('M1000 466L1114 398L1183 402L1242 355L1331 380L1412 360L1600 426V569Z','#3b5861','none',0);
 a+=rect(0,466,1600,434,'url(#sea)','none',0);
 // Small distant beacon, related to the visible headland rather than foreground scale.
 a+=path('M1231 263H1254L1265 402H1220Z','#aab1a0','#53696a',1.2);
 a+=rect(1224,246,37,23,'#4e6267','#6a7d78',1);
 a+=rect(1229,250,26,13,'#ddc48e','none',0);
 a+=path('M1219 246L1242 229L1266 246Z','#354f5a','#49616a',1.2);
 a+=ellipse(1243,257,62,53,'url(#lamplight)');
 a+=path('M1236 257L908 219L887 276Z','#b5c6b4','none',0,'opacity=".07"');
 a+=path('M466 453Q1008 421 1600 449V489Q1044 467 455 488Z','#b5c6b5','none',0,'opacity=".1" filter="url(#mist)"');
 for(let i=0;i<420;i++){
  const y=rand(475,890),x=rand(420,1600),len=rand(4,35)*(y/700);
  a+=line(`M${x} ${y}q${len*.5} 2 ${len} 0`,Math.abs(x-1244)<100?'#b7b38a':pick(['#839d9a','#456976','#74928f']),rand(.5,2),`opacity="${rand(.15,.48)}"`);
 }
 a+=harborHouse(-40,551,255,260)+harborHouse(180,536,210,229)+harborHouse(357,525,181,190)+harborHouse(515,515,114,148);
 a+=path('M0 554L627 506L688 533L0 609Z','#3e4a47','#263f45',3);
 for(let i=0;i<9;i++)a+=line(`M${i*75} 553l6 44`,'#263d43',4);
 a+=boat(1039,547,1.03,true)+boat(780,515,.55)+boat(1408,567,.8);
 a+=line('M1086 563L1180 628M1475 574L1510 674','#8c9682',2);
 // Pier is one continuous, perspective-correct ground plane.
 a+=path('M0 565L944 542L1600 732V900H0Z','url(#wetwood)','#233b41',3);
 const vanish={x:830,y:386};
 for(let x=-1800;x<=3800;x+=153){const t=(563-vanish.y)/(900-vanish.y);a+=line(`M${vanish.x+(x-vanish.x)*t} 563L${x} 900`,'#22383d',2);}
 for(let board=-10;board<22;board++){
  const end=board*117,dy=board%3;
  for(const y of [596+dy*19,721+dy*36]){
   const t=(y-386)/(900-386),x=830+(end-830)*t,w=117*t;
   a+=line(`M${x} ${y}l${w} -1`,'#233a3d',2.1)+line(`M${x+2} ${y+3}l${w-4} -1`,'#b0ab83',1,'opacity=".31"');
   a+=ellipse(x+5,y+6,1.5,1,'#243a3b')+ellipse(x+w-5,y+5,1.5,1,'#243a3b');
  }
 }
 for(let i=0;i<340;i++){const x=rand(0,1600),y=rand(575,900);a+=line(`M${x} ${y}l${rand(5,44)} ${rand(-1,1)}`,pick(['#a7a788','#7a8a7f','#c8b68b','#243d42']),rand(.5,1.5),`opacity="${rand(.15,.36)}"`);}
 a+=path('M14 794Q187 765 313 802T573 804Q303 833 51 836Z','#bda575','none',0,'opacity=".12"');
 for(let i=0;i<65;i++){
  const y=rand(610,874),x=rand(22,300)+(y-610)*.15;
  a+=line(`M${x} ${y}q${rand(6,14)} -2 ${rand(18,48)} -1`,'#dab783',rand(1,3),`opacity="${rand(.07,.21)}"`);
 }
 a+=path('M813 741Q985 720 1123 752Q1038 766 837 760Z','#8db1a8','none',0,'opacity=".14"');
 // Bollards sit at the edge, behind play objects.
 for(const [x,y,s]of [[45,620,1.2],[489,575,.75],[1450,745,1.3],[1541,778,1.4]]){
  a+=group(x,y,s,ellipse(0,42,25,9,'url(#contact)')+path('M-11-39L10-42L14 42L-15 45Z','url(#darkOak)','#243e42',2)+ellipse(-1,-42,13,5,'#858875','#273d40',2)+line('M-13-12H13M-14-7H14M-14-2H14','#a19570',3));
 }
 // Tide notice is a weathered built object with two posts, glass, roof and ground shadow.
 a+=ellipse(329,720,91,18,'url(#contact)');
 a+=group(246,359,1,path('M8 171H22L18 351H2ZM128 169H143L149 350H134Z','url(#darkOak)','#273b3b',2)+path('M-7 0L158-7L155 203L0 213Z','url(#darkOak)','#253d43',3)+path('M6 13L143 6L141 189L13 197Z','url(#brass)','#4a5147',2)+path('M16 24L131 18L129 176L23 184Z','url(#paper)','#a89d79',1.5)+line('M28 45L116 39M31 58L107 52M33 111L110 106M33 122L116 117M36 138L104 134M36 153L112 148','#6b796c',1.7)+path('M64 78L69 67L75 76L87 75L78 84L80 96L69 90L60 97L61 84L52 78Z','#967854','none',0)+path('M-17 1L76-22L170-7L163 5L-16 15Z','url(#wetwood)','#253b42',3)+line('M16 28L31 175','#fcf0c0',2,'opacity=".18"'));
 // Parcel locker has a substantial side and four feet, never pasted onto water.
 a+=ellipse(1025,751,86,18,'url(#contact)');
 a+=group(948,479,1,path('M0 2L132-5L145 250L6 262Z','url(#teal)','#253c40',3)+path('M132-5L154 9L167 245L145 250Z','#25434a','#263b3c',2)+path('M12 20L119 15L131 231L19 240Z','url(#teal)','#a59468',2)+path('M-10 0L128-14L158 0L146 12L-8 14Z','url(#darkOak)','#253b41',3)+line('M38 91L102 86','#192f37',8)+line('M39 86L100 81','#c3ae78',2)+ellipse(82,146,13,14,'url(#brass)','#273d3e',1.7)+ellipse(82,146,7,8,'#1c343d')+path('M10 257L22 256L23 276H10ZM135 246L145 245L150 267H138Z','url(#darkOak)','#273b3b',2)+grain(20,32,96,193,59,'#b1b18a',true));
 // Ferry bell hangs from a physical timber crossbeam on the pier.
 a+=ellipse(1385,765,69,15,'url(#contact)');
 a+=group(1375,356,1,path('M-8 0L10-2L17 397L-5 399Z','url(#darkOak)','#233b3c',3)+path('M-63 18L31 14L34 30L-62 34Z','url(#oak)','#243c3d',2)+line('M-40 32V70','#a79871',3)+path('M-57 113Q-54 72-41 69Q-25 69-23 111L-13 121Q-38 133-67 124Z','url(#brass)','#4b513e',2)+ellipse(-40,121,27,6,'#d3b97c','#776b48',1.5)+ellipse(-40,132,4,6,'#68583e')+line('M-40 137L-43 210','#b5aa81',1.5)+line('M-2 37L-1 378','#a69a72',1.3));
 a+=lantern(180,412,.65);
 a+=ellipse(171,666,137,112,'url(#lamplight)');
 // Irregular rain strokes stay subtle and share the scene's atmospheric depth.
 for(let i=0;i<170;i++){let x=rand(0,1600),y=rand(0,900);a+=line(`M${x} ${y}l-5 ${rand(13,25)}`,'#c2d0bd',.8,`opacity="${rand(.045,.12)}"`);}
 return a;
}

function floor(vx=790,vy=391,base=612,stone=false){
 let a=path(`M0 ${base}L1600 ${base-23}V900H0Z`,stone?'url(#stone)':'url(#floor)','#283b3d',2);
 for(let x=-1800;x<=3500;x+=stone?210:155){const t=(base-vy)/(900-vy);a+=line(`M${vx+(x-vx)*t} ${base}L${x} 900`,'#293e40',stone?2.5:1.7);}
 if(stone){
  for(const y of [622,647,679,719,769,829,899])a+=line(`M0 ${y}L1600 ${y-22}`,'#2b4041',2)+line(`M0 ${y+3}L1600 ${y-19}`,'#b09e77',1,'opacity=".35"');
 }else{
  for(let i=-10;i<23;i++){
   const end=i*155;
   for(const y of [648+(i%3)*26,800+(i%2)*47]){
    const t=(y-vy)/(900-vy),x=vx+(end-vx)*t,w=155*t;
    a+=line(`M${x} ${y}l${w} -2`,'#2a3c3a',2)+line(`M${x+2} ${y+3}l${w-4} -2`,'#c4ab7c',1,'opacity=".29"');
    a+=ellipse(x+7,y+6,1.6,1,'#253a37');
   }
  }
 }
 a+=grain(0,base,1600,900-base,240,'#c0b390');
 return a;
}
function room(){
 let a=rect(0,0,1600,900,'#253d45','none',0);
 a+=path('M0 90L294 163L1318 163L1600 64V623H0Z','url(#wall)','#233a40',2);
 a+=path('M0 90L294 163V618H0Z','#3a4e4b','none',0)+path('M1318 163L1600 64V623L1318 602Z','#31484a','none',0);
 a+=path('M0 0H1600V64L1318 163H294L0 90Z','url(#darkOak)','#20363e',2);
 for(const x of [-300,100,500,900,1300,1800])a+=path(`M${x} 0H${x+31}L${800+(x-800)*.55+24} 163H${800+(x-800)*.55}Z`,'#3a3930','#24383d',2);
 a+=line('M0 94L294 168H1318L1600 67','#a18c64',6)+line('M0 105L294 181H1318L1600 80','#4b4e42',5);
 a+=rect(294,521,1024,92,'url(#darkOak)','#243b3c',2);
 for(let x=306;x<1318;x+=66)a+=rect(x,536,54,62,'#465049','#69715a',1.3,1);
 a+=grain(300,191,1000,320,210,'#d1bf92');
 for(const x of [282,1307])a+=path(`M${x} 168H${x+19}V612H${x-4}Z`,'url(#darkOak)','#2b3d3b',2)+line(`M${x+3} 185V602`,'#a99469',1.6);
 a+=floor();
 return a;
}
function desk(x,y,w=445,h=204){
 let a=ellipse(w*.5,h+19,w*.65,30,'url(#contact)');
 a+=path(`M31 31H53L45 ${h}H23ZM${w-56} 31H${w-32}L${w-17} ${h-8}H${w-42}Z`,'url(#darkOak)','#263934',3);
 a+=path(`M0 0L40-80L${w-49}-88L${w} -5L${w-4} 23L6 33Z`,'url(#oak)','#283b37',3);
 a+=path(`M0 0L${w}-5L${w-4} 23L6 33Z`,'url(#darkOak)','#283a37',2);
 a+=line(`M6 1L${w-7}-4`,'#ccae79',3);
 a+=path(`M52 33L${w-60} 29L${w-58} 102L50 107Z`,'url(#oak)','#263936',2);
 for(let xx=70;xx<w-80;xx+=100){a+=line(`M${xx+79} 33V102`,'#3e4134',1.5);a+=ellipse(xx+42,67,7,4,'url(#brass)','#514f39',1.2);}
 a+=grain(45,-72,w-95,63,60,'#cbb180');
 return group(x,y,1,a);
}
function slots(x,y,cols=6,rows=4,s=.95){
 let a=rect(-15,-16,cols*57+30,rows*64+31,'url(#oak)','#233a3b',4,2);
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const xx=c*57,yy=r*64;
  a+=rect(xx,yy,50,55,'#243b3d','#a58b5c',2);
  if((r+c)%3!==0)a+=paper(xx+4,yy+33,41,14,rand(-5,1));
  a+=rect(xx+14,yy+6,23,7,'url(#brass)','#77734e',.7,1);
 }
 a+=line(`M-12 ${rows*64+19}H${cols*57+16}`,'#c5aa73',3);
 return group(x,y,s,a);
}
function postOffice(){
 seed=818;let a=room();
 a+=window(142,198,259,309,true,false);
 a+=path('M155 513L383 512L1002 898H354Z','#e5d09b','none',0,'opacity=".065"');
 a+=rect(478,223,267,199,'url(#darkOak)','#233a3c',3);
 a+=rect(490,235,243,175,'url(#paper)','#9c8c65',2);
 a+=path('M507 379L533 289L581 309L611 258L648 299L700 271L716 374Z','#8c9b84','none',0);
 a+=line('M519 360Q568 268 606 339T710 300','#975f4b',2);
 a+=line('M513 392H706','#8e977a',1.5);
 a+=clock(843,274,55);
 a+=slots(1029,227,6,4,.95);
 a+=path('M1001 510L1413 499L1447 544L994 558Z','url(#oak)','#273b38',3);
 a+=rect(1011,554,400,56,'url(#darkOak)','#253a37',2);
 a+=desk(544,594,475,162);
 a+=paper(640,541,97,38,-6)+paper(765,544,84,35,4);
 // Three actual recessed sorting wells, where the close inspection takes place.
 for(const x of [740,788,836])a+=ellipse(x,524,18,8,'#243e3f','#af9b6d',2);
 a+=path('M909 527L931 524L931 552L904 555Z','url(#teal)','#263c3b',1.5);
 a+=line('M916 526L919 506','#a89362',4)+ellipse(919,501,10,4,'url(#brass)');
 a+=books(1053,499,9,.68)+paper(1304,507,66,22,-2);
 a+=lantern(598,260,.76,true)+ellipse(711,576,333,257,'url(#lamplight)');
 // Wrapped parcels and mail sacks are grounded along the edge, out of the path.
 a+=group(94,643,1,path('M-36-49Q-10-81 34-57L54 55Q6 77-52 53Z','#82735a','#344641',2)+line('M-36-48Q5-36 35-57M-27-36L-33 35M27-31L39 39','#b4a384',2)+ellipse(3,62,68,13,'url(#contact)'));
 a+=group(1467,615,1,rect(-37,-31,77,62,'url(#oak)','#2c3b38',2)+line('M-35-2H38M0-31V29','#c9bb90',2.4));
 // Side foreground cabinet provides real occlusion while keeping the courier clear.
 a+=path('M0 663L92 643L136 900H0Z','url(#darkOak)','#22393b',3);
 a+=path('M0 657L85 634L105 650L3 680Z','url(#oak)','#283c3b',3);
 return a;
}
function gear(x,y,r){
 let d='';for(let i=0;i<48;i++){const t=i*Math.PI/24,rr=i%4<2?r:r*.85;d+=`${i?'L':'M'}${x+Math.sin(t)*rr} ${y+Math.cos(t)*rr}`;}d+='Z';
 let a=path(d,'url(#brass)','#35443d',1.8)+ellipse(x,y,r*.66,r*.66,'#3b4c46','#c0a26e',1.2);
 for(let i=0;i<6;i++){const t=i*Math.PI/3;a+=line(`M${x} ${y}l${Math.sin(t)*r*.67} ${Math.cos(t)*r*.67}`,'#aa8e5c',5);}
 return a+ellipse(x,y,5,5,'#c5ae7b','#4a503d',1);
}
function clockmaker(){
 seed=819;let a=room();
 a+=window(1107,200,219,279,true,false);
 // Longcase clock is human-scale architecture, with a grounded base.
 a+=ellipse(379,730,106,17,'url(#contact)');
 a+=path('M279 206L300 176H437L459 209L448 704H288Z','url(#darkOak)','#263c3d',3);
 a+=path('M273 211L287 188L449 187L466 211Z','url(#oak)','#2c3c39',2);
 a+=path('M295 405H440L431 664H306Z','url(#teal)','#ad9666',2);
 a+=path('M306 420H427L421 651H315Z','#29494f','#4a615c',1.5);
 a+=line('M369 425V600','url(#brass)',6)+ellipse(368,613,30,32,'url(#brass)','#4d583f',2);
 a+=clock(369,309,76,false)+line('M369 309L334 326','#364c48',5);
 a+=path('M284 692L452 690L464 721L273 725Z','url(#oak)','#293d39',3);
 a+=line('M293 225V393M441 224V394','#c3a775',1.6,'opacity=".5"');
 // Three chimes have an oak rail and hang from solid mechanical fittings.
 a+=rect(638,216,440,25,'url(#oak)','#2b3e39',3,2);
 for(const [x,h]of [[699,134],[848,194],[995,149]]){
  a+=ellipse(x,230,5,5,'url(#brass)','#48513d',1)+line(`M${x} 235V${273}`,'#c6b48b',1.6);
  a+=rect(x-12,273,24,h,'url(#brass)','#5b6046',1.5,5)+ellipse(x,273,11,4,'#d7c591','#6d6c4d',1)+ellipse(x,273+h,11,4,'#6d6a47','#a28b56',1);
 }
 a+=desk(579,596,513,170);
 a+=paper(743,551,98,36,2);
 a+=gear(936,547,25)+gear(983,556,15);
 a+=line('M862 564L911 539','#c6b383',5)+line('M862 564L852 572','#364943',5);
 a+=group(610,552,1,rect(0,-13,40,26,'#725540','#2c3c37',2)+ellipse(19,-13,20,6,'#a98f63','#3e493b',1.5)+line('M15-14L26-36','#a4936a',3));
 // Glass-front cabinet is underneath the right wall shelf, at a real floor level.
 a+=ellipse(1240,756,123,19,'url(#contact)');
 a+=path('M1128 522L1337 513L1350 737L1137 751Z','url(#darkOak)','#2b3c39',3);
 a+=path('M1142 539L1321 530L1331 715L1150 727Z','url(#teal)','#b49c69',2);
 a+=path('M1151 550L1312 542L1320 706L1160 715Z','url(#glass)','#49645e',1.3);
 a+=line('M1232 541L1240 716M1156 626L1314 617','#aa9261',4);
 a+=rect(1220,624,17,23,'url(#brass)','#4d563f',1.5,2)+ellipse(1228,633,3,4,'#263e3d');
 a+=line('M1170 551L1181 703','#d1d5b2',3,'opacity=".27"');
 a+=path('M1121 520L1329 506L1348 519L1133 534Z','url(#oak)','#293e3a',3);
 a+=books(1174,512,6,.54)+clock(1274,465,31);
 // Wall tools are pinned and mechanically legible, rather than decorative floating gears.
 a+=rect(491,257,91,215,'url(#darkOak)','#2c403d',2);
 for(let i=0;i<4;i++)a+=line(`M${507+i*19} 280v${92+i%2*46}`,'#a79b74',3)+ellipse(507+i*19,279,4,4,'#b59b68');
 a+=clock(958,154,27)+clock(540,212,26);
 a+=lantern(594,254,.8,true)+ellipse(790,592,360,260,'url(#lamplight)');
 a+=path('M0 790L151 749L203 900H0Z','url(#darkOak)','#20373b',4)+path('M9 783L143 741L160 755L17 806Z','url(#oak)','#293d39',3);
 a+=gear(83,794,35);
 return a;
}
function machine(x,y,s,red=false){
 let a=ellipse(69,312,95,17,'url(#contact)');
 a+=path('M0 0L124-7L151 45L145 295L-15 305L-11 49Z',red?'url(#red)':'url(#teal)','#253c40',3);
 a+=path('M124-7L150 5L174 48L165 287L145 295L151 45Z','#263e43','#293b3d',2);
 a+=path('M3 15L117 9L129 38L-3 45Z','url(#brass)','#3d4b3e',2);
 a+=path('M4 53L129 49L119 145L3 151Z','#1d343d','#a79163',2);
 a+=path('M15 64L117 60L109 131L15 139Z','url(#glass)','#4e6b62',1);
 a+=path('M25 111L45 84L63 107L80 79L101 108Z','#b1b18c','none',0,'opacity=".53"');
 a+=path('M3 156L125 151L146 183L-15 191Z','url(#darkOak)','#3b4b3e',2);
 a+=ellipse(28,169,8,4,'#b6a875','#3e503e',1.5)+line('M28 169L30 151','#293d3d',4)+ellipse(30,148,5,5,'#925948');
 for(let i=0;i<3;i++)a+=ellipse(73+i*18,168,5,3,i===0?'#a1654b':'#ae9867','#3d4f43',1);
 a+=path('M7 202L126 197L121 279L0 287Z','url(#darkOak)','#7b7a56',2)+rect(60,225,21,29,'url(#brass)','#4c5843',1.5,2)+line('M66 232H75','#263d3c',3);
 a+=line('M-4 45L-7 148M1 208L-2 279','#b6a476',1.5,'opacity=".55"');
 return group(x,y,s,a);
}
function arcade(){
 seed=820;
 let a=room();
 a+=path('M0 193Q132 169 268 204V616H0Z','#374f50','none',0);
 a+=window(144,210,197,286,true,false);
 a+=rect(580,171,487,59,'url(#darkOak)','#2a4040',3);
 a+=line('M605 186H1042M606 211H1042','#a89769',1.5,'opacity=".4"');
 a+=machine(559,290,1.05,true)+machine(771,280,1.09)+machine(992,293,1.02,true);
 // Conduit physically connects the machines to a dry, wall-mounted supply box.
 a+=line('M1178 281H1255V220H1321V307','#192f37',9)+line('M1178 279H1253V218H1321V307','#7a8b7d',3);
 a+=path('M1216 297L1373 288L1381 510L1225 521Z','url(#teal)','#233c3e',3);
 a+=path('M1233 314L1357 307L1363 491L1238 500Z','url(#darkOak)','#b09c71',2);
 for(let i=0;i<3;i++)a+=group(1253+i*37,356-i*2,1,rect(0,0,23,73,'#aab098','#3c544b',1.5,5)+rect(3,17,17,37,'#c3b99b','#68745b',1)+line('M5 12H18M5 59H18','#948564',3));
 a+=ellipse(1302,462,8,8,'#8a5844','#ad9e77',1.5);
 // Shallow, clear water retains tile perspective; no isolated circular pool graphic.
 a+=path('M240 630L1600 607V900H170Z','url(#sea)','#3c5a5c',1.5);
 for(let x=-500;x<2300;x+=170)a+=line(`M${800+(x-800)*.4} 616L${x} 900`,'#8fa79a',1,'opacity=".16"');
 for(const y of [648,690,745,817,898])a+=line(`M204 ${y}L1600 ${y-20}`,'#76968b',1,'opacity=".21"');
 for(const x of [633,847,1064]){
  a+=path(`M${x-48} 626L${x+57} 623L${x+86} 884L${x-65} 885Z`,'#b9a975','none',0,'opacity=".05"');
  for(let i=0;i<52;i++){const y=rand(641,897),px=x+rand(-65,50);a+=line(`M${px} ${y}l${rand(8,46)} ${rand(-1,1)}`,pick(['#d4bf85','#91b2a3','#617f80']),rand(.8,2),`opacity="${rand(.13,.4)}"`);}
 }
 for(let i=0;i<31;i++){const x=rand(400,1500),y=rand(650,880);a+=line(`M${x} ${y}q24 -3 ${rand(30,71)} -1`,'#92b1a2',1,'opacity=".2"');}
 // A raised, dry entrance platform grounds the courier above the tide.
 a+=path('M0 664L330 640L424 900H0Z','url(#wetwood)','#263e42',3);
 for(const y of [684,719,765,823,894])a+=line(`M0 ${y}L${330+(y-640)*.36} ${y-11}`,'#233a3f',2)+line(`M0 ${y+3}L${330+(y-640)*.36} ${y-8}`,'#b1ad85',1,'opacity=".4"');
 a+=line('M333 646L423 900','#acaa81',3,'opacity=".55"');
 a+=lantern(388,360,.63)+ellipse(720,622,300,190,'url(#lamplight)');
 // Damp plaster, climbing salt and a fallen chair tell the room's history quietly.
 a+=path('M1445 193L1484 177L1474 324L1516 366L1474 398L1500 500L1448 557L1430 484L1443 354L1417 305Z','#68766a','none',0,'opacity=".23"');
 a+=line('M1495 739L1553 836M1491 742L1565 719M1510 769L1579 750','#596458',8);
 a+=path('M0 0H53L65 900H0ZM1550 0H1600V900H1576Z','url(#darkOak)','#20343c',4);
 return a;
}
function lighthouse(){
 seed=821;
 let a=rect(0,0,1600,900,'#25414b','none',0);
 a+=path('M0 0H1600V631Q793 578 0 640Z','url(#stone)','#273e44',2);
 // Curved masonry courses keep the round room readable.
 for(const y of [104,181,264,353,444,534,618])a+=line(`M0 ${y+14}Q795 ${y-39} 1600 ${y+8}`,'#344d50',2,'opacity=".65"');
 for(let row=0;row<7;row++)for(let col=0;col<10;col++){
  const x=col*172+(row%2)*83;
  a+=line(`M${x} ${104+row*81}l${rand(-6,6)} 72`,'#3c5554',1.5,'opacity=".55"');
 }
 // Lantern-room windows show the sea; archive stays unmistakably indoors.
 a+=path('M336 109Q818 21 1377 111V367Q825 298 337 378Z','url(#darkOak)','#263d43',4);
 a+=path('M351 122Q818 44 1363 124V350Q827 288 353 360Z','url(#window)','#89977d',2);
 a+=path('M351 303Q828 230 1363 299V351Q826 287 352 360Z','#42636c','none',0);
 for(let x=355;x<1368;x+=145){const edge=Math.abs(x-810)/470;a+=path(`M${x} ${55+edge*60}H${x+9}V${309+edge*48}H${x}Z`,'url(#darkOak)','#52675f',1);}
 a+=line('M348 227Q819 157 1367 224','#85927b',5);
 for(let i=0;i<48;i++){const x=rand(353,1356),y=rand(132,306);a+=line(`M${x} ${y}l-2 ${rand(10,29)}`,'#bfccb4',.75,'opacity=".17"');}
 a+=floor(800,400,631,true);
 a+=path('M0 0L55 67Q832-72 1555 65L1600 0Z','url(#darkOak)','#243b40',4);
 // Real spiral stair: treads attach to a central spindle and curve around it.
 a+=ellipse(123,772,127,22,'url(#contact)');
 a+=path('M127 72L144 71L143 770L124 773Z','url(#darkOak)','#243d40',3);
 for(let i=0;i<12;i++){
  const y=125+i*51,angle=i*.47;
  const front=Math.sin(angle),left=136-115*Math.cos(angle);
  a+=path(`M136 ${y}L${left} ${y+18}L${left+27*front} ${y+31}L144 ${y+11}Z`,'url(#oak)','#2c4240',2);
  const edge=left+27*front;
  a+=line(`M${edge} ${y+23}v-86`,'#465a55',3);
 }
 a+=path('M69 81C-39 195 259 286 107 415S-14 624 65 691','none','#87937d',5);
 // Fresnel optic is cylindrical glass and brass on a substantial pedestal.
 a+=ellipse(510,752,134,28,'url(#contact)');
 a+=path('M473 604L548 604L573 741L449 746Z','url(#darkOak)','#2b413d',3);
 a+=ellipse(511,740,80,14,'url(#brass)','#364a3f',3);
 a+=ellipse(511,605,69,13,'url(#brass)','#475640',2);
 a+=path('M429 312Q511 277 595 310L592 566Q511 596 430 568Z','url(#glass)','#a5ad86',3);
 a+=ellipse(511,312,84,24,'url(#brass)','#506147',2)+ellipse(511,313,71,17,'#496862','#a3ad82',1.5);
 a+=path('M479 345Q510 334 541 345V548H480Z','#efcb80','none',0,'opacity=".56"');
 a+=ellipse(511,448,153,183,'url(#lamplight)');
 for(let i=0;i<15;i++){
  const y=329+i*16;
  a+=path(`M432 ${y}Q511 ${y+31} 593 ${y}L592 ${y+7}Q510 ${y+37} 432 ${y+7}Z`,'url(#glass)','#c2c9a5',1.2);
 }
 a+=ellipse(511,571,84,24,'url(#brass)','#4b5c43',2);
 for(const x of [432,590])a+=path(`M${x-4} 308H${x+4}V577H${x-4}Z`,'url(#brass)','#596045',1);
 a+=line('M457 335V555','#e1e1b7',2,'opacity=".58"');
 // Archive shelves are joined oak cabinetry along the wall, not separate graphics.
 a+=ellipse(1114,774,229,23,'url(#contact)');
 a+=path('M948 366L1285 351L1304 754L948 775Z','url(#darkOak)','#273e3e',3);
 a+=path('M965 385L1268 373L1275 517L965 529Z','#273f40','#aa9063',2);
 a+=books(981,512,16,.77);
 a+=line('M957 539L1288 525','#c2a776',4);
 for(let row=0;row<3;row++)for(let col=0;col<4;col++){
  const x=966+col*77,y=554+row*65-col*2;
  a+=path(`M${x} ${y}L${x+67} ${y-3}L${x+69} ${y+49}L${x} ${y+54}Z`,'url(#oak)','#34443a',2);
  a+=rect(x+20,y+12,28,10,'url(#brass)','#7e7852',1,1)+ellipse(x+34,y+34,5,3,'#baa472','#5b6042',1);
 }
 a+=path('M940 363L1280 346L1295 358L948 381Z','url(#oak)','#30433c',3);
 a+=paper(1014,345,98,32,-3);
 a+=lantern(747,172,.76,true)+ellipse(925,601,310,270,'url(#lamplight)');
 // Window light and a chair partly in front of archive establish occlusion and depth.
 a+=path('M434 624L609 624L927 900H501Z','#d4c18e','none',0,'opacity=".06"');
 a+=group(1515,722,1,path('M-45-79L13-83L25 0L-30 9Z','url(#darkOak)','#243e3e',3)+line('M-38-68L-30-7M-16-71L-8-12M5-73L12-12','#ad9b70',3)+path('M-36 12L22 2L48 34L-20 47Z','url(#oak)','#30443c',3)+line('M-22 45L-35 132M40 33L57 117','#4c5142',7)+path('M-18 7L3-1L27 8L20 49L2 79L-9 72L-2 41Z','url(#red)','#4b433c',1.5));
 return a;
}

async function render(name,body){
 const svg=shell(name,body);
 writeFileSync(resolve(SOURCE,name+'.svg'),svg);
 const png=await sharp(Buffer.from(svg)).png().toBuffer();
 const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
 // Low-amplitude pigment granulation, never blur/upscale a small reference image.
 for(let i=0;i<data.length;i+=3){
  const x=(i/3)%info.width,y=Math.floor(i/3/info.width);
  const texture=(rand(0,1)-.5)*3.1+Math.sin(x*.68+y*.27)*.42;
  for(let c=0;c<3;c++)data[i+c]=Math.max(0,Math.min(255,data[i+c]+texture));
 }
 await sharp(data,{raw:info}).webp({quality:91,effort:6}).toFile(resolve(OUT,name+'.webp'));
 await sharp(data,{raw:info}).png().toFile(resolve(SOURCE,name+'-underpainting.png'));
 console.log(name,info.width,info.height);
}
for(const [name,draw]of Object.entries({harbor, 'post-office':postOffice, clockmaker, arcade, lighthouse}))await render(name,draw());
writeFileSync(resolve(SOURCE,'local-provenance.json'),JSON.stringify({
 origin:'Original locally authored scene geometry, painted color layers, material strokes and seeded pigment grain; no downloaded images or model output.',
 source:'art-src/coastal-world.mjs',canvas:[2400,1350],viewBox:[1600,900],
 sharedPalette:['#142d40','#244653','#795a40','#dfc68d','#d3c39d','#815044'],
 note:'Illustrated local alternative after both configured image services rejected generation. Not described as newly generated or manually brush-painted artwork.',
},null,2));
