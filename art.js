// KV „The Ace Card": znak, karta i układy. Wszystko jako SVG.
const C={bordo:"#4A060B",red:"#820807",krem:"#EEEBE1",black:"#000",white:"#fff"};
const BOD="'Cyrillic Bodoni','Bodoni Moda',Didot,serif",MAN="Manrope,sans-serif",POP="Poppins,sans-serif";
const SUIT={
karo:"M0-100Q28-38 74 0Q28 38 0 100Q-28 38-74 0Q-28-38 0-100z",
kier:"M0 92C-22 52-88 18-88-34C-88-92-22-104 0-52C22-104 88-92 88-34C88 18 22 52 0 92z",
pik:"M0-98C22-56 90-22 90 24C90 66 38 74 14 44Q16 76 38 94H-38Q-16 76-14 44C-38 74-90 66-90 24C-90-22-22-56 0-98z"};
// zwykłe karo z karty
const sign=(x,y,s,f=C.red,bg=C.krem,k="karo")=>`<g transform="translate(${x} ${y}) scale(${s/100})"><path d="${SUIT[k]}" fill="${f}"/></g>`;
const idx=(x,y,s,f,bg,k,l="A")=>`<text x="${x}" y="${y}" font-family="${BOD}" font-size="${s}" style="font-variation-settings:'opsz' 11" fill="${f}" text-anchor="middle">${l}</text>${sign(x,y+s*.42,s*.27,f,bg,k)}`;
// karta 640×900, środek w (0,0)
const card=(x,y,r=0,z=1,{f=C.red,bg=C.krem,k="karo",mid=true,l="A",inner=""}={})=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})"><rect x="-320" y="-450" width="640" height="900" rx="42" fill="${bg}"/>${idx(-248,-322,118,f,bg,k,l)}<g transform="rotate(180)">${idx(-248,-322,118,f,bg,k,l)}</g>${mid?sign(0,0,170,f,bg,k):""}${inner}</g>`;
const back=(x,y,r=0,z=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})"><rect x="-320" y="-450" width="640" height="900" rx="42" fill="${C.red}"/><rect x="-286" y="-416" width="572" height="832" rx="22" fill="none" stroke="${C.krem}" stroke-width="3"/>${[-1,0,1].map(c=>[-2,-1,0,1,2].map(v=>sign(c*170,v*158,54,C.krem,C.red)).join("")).join("")}</g>`;
const shade=(x,y,r,z)=>`<rect transform="translate(${x} ${y}) rotate(${r}) scale(${z})" x="-320" y="-450" width="640" height="900" rx="42" fill="#000" opacity=".38"/>`;
const IMG=(typeof IMGBASE==="string"?IMGBASE:"img/")+"ania.webp";
const ania=(x,y,w)=>`<image href="${IMG}" x="${x}" y="${y}" width="${w}" height="${w*2/3}"/>`;
const caps=(x,y,s,t,f=C.krem,a="start",ls=.2)=>`<text x="${x}" y="${y}" font-family="${MAN}" font-weight="600" font-size="${s}" letter-spacing="${s*ls}" fill="${f}" text-anchor="${a}">${t.toUpperCase()}</text>`;
const bod=(x,y,s,t,f=C.krem,a="start")=>`<text x="${x}" y="${y}" font-family="${BOD}" font-size="${s}" style="font-variation-settings:'opsz' 26" letter-spacing="${-s*.015}" fill="${f}" text-anchor="${a}">${t}</text>`;
const AS=`<tspan font-style="italic">as</tspan>`;
const svg=(w,h,b,bg=C.bordo,t="")=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t}"><rect width="${w}" height="${h}" fill="${bg}"/>${b}</svg>`;
const ART={
kv16:()=>svg(1920,1080,back(1420,500,-9,1.04)+shade(1392,534,5,1.04)+card(1370,510,5,1.04,{mid:false})+ania(690,266,1221)+bod(110,440,168,`Twój ${AS}`)+bod(110,612,168,"w kieszeni.")+caps(116,712,27,"Wideo, social media, grafika")+caps(116,958,24,"Anna Sychla"),C.bordo,"KV poziome: Twój as w kieszeni"),
kv45:()=>svg(1080,1350,back(610,890,-9,.9)+shade(580,945,6,.9)+card(560,920,6,.9,{mid:false})+ania(-20,622,1092)+bod(70,200,150,`Twój ${AS}`)+bod(70,345,150,"w kieszeni."),C.bordo,"KV pionowe 4:5"),
story:()=>svg(1080,1920,back(610,1060,-10,1.12)+shade(565,1130,5,1.12)+card(540,1090,5,1.12,{mid:false})+ania(-130,1068,1278)+bod(540,300,170,`Twój ${AS}`,C.krem,"middle")+bod(540,462,170,"w kieszeni.",C.krem,"middle"),C.bordo,"KV relacja 9:16"),
outro:()=>svg(1080,1920,shade(560,900,-5,1.06)+card(540,860,-5,1.06)+caps(540,1520,34,"Anna Sychla",C.krem,"middle")+`<text x="540" y="1590" font-family="${POP}" font-weight="300" font-size="40" fill="${C.krem}" text-anchor="middle">@annasychla</text>`,C.bordo,"Outro rolki"),
cover:(a="Widzę to,",b="czego inni",c="nie widzą",n="Oko do detali")=>svg(1080,1920,sign(790,1610,470,C.red,C.krem)+idx(150,330,190,C.red,C.krem)+bod(90,810,164,a,C.bordo)+bod(90,970,164,b,C.bordo)+bod(90,1130,164,`<tspan font-style="italic">${c}</tspan>`,C.bordo)+caps(98,1240,34,n,C.bordo),C.krem,"Okładka rolki"),
biz:()=>svg(1050,600,idx(120,150,104,C.red,C.krem)+`<g transform="rotate(180 525 300)">${idx(120,150,104,C.red,C.krem)}</g>`+bod(525,300,86,"Anna Sychla",C.bordo,"middle")+caps(525,362,21,"Wideo, social media, grafika",C.bordo,"middle"),C.krem,"Wizytówka przód"),
bizb:()=>svg(1050,600,[...Array(7).keys()].map(c=>[0,1,2,3].map(v=>sign(75+c*150,75+v*150,42,C.krem,C.red)).join("")).join(""),C.red,"Wizytówka tył")};
