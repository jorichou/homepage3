(async()=>{
const page=figma.currentPage,by=n=>page.children.find(c=>c.name===n),vars=await figma.variables.getLocalVariablesAsync(),rgb=h=>figma.util.rgb(h),paint=(k='ink',opacity=1)=>[figma.variables.setBoundVariableForPaint({type:'SOLID',color:rgb('#212121'),opacity},'color',vars.find(v=>v.name===k))];
const font=(jp,b)=>({family:jp?'Noto Sans JP':'Inter',style:b?'Bold':'Regular'});for(let j of [0,1])for(let b of [0,1])await figma.loadFontAsync(font(j,b))
function place(p,n,x,y,w,h){p.appendChild(n);n.x=x;n.y=y;if(w)n.resize(w,h);return n}
function box(p,name,x,y,w,h,bg='',r=0,stroke=0){let n=place(p,figma.createFrame(),x,y,w,h);n.name=name;n.fills=bg?paint(bg):[];n.cornerRadius=r;if(stroke)n.strokes=paint('ink',stroke);n.clipsContent=false;return n}
function txt(p,s,x,y,z=16,b=0,w=0,k='ink',o=1){let t=place(p,figma.createText(),x,y);t.fontName=font(0,b);t.fontSize=z;t.characters=s;t.name=s.slice(0,32);for(let m of s.matchAll(/[^\x00-\x7f]+/g))t.setRangeFontName(m.index,m.index+m[0].length,font(1,b));t.lineHeight={unit:'PIXELS',value:Math.ceil(z*(w?1.8:1.35))};t.fills=paint(k,o);if(w){t.textAutoResize='HEIGHT';t.resize(w,t.height)}return t}
function row(p,n,x,y,w,g=12,vertical=false){let a=box(p,n,x,y,w,10);a.layoutMode=vertical?'VERTICAL':'HORIZONTAL';a.primaryAxisSizingMode=vertical?'AUTO':'FIXED';a.counterAxisSizingMode=vertical?'FIXED':'AUTO';a.itemSpacing=g;if(!vertical)a.counterAxisAlignItems='CENTER';return a}
function comp(name,x,y,w,h){let a=place(page,figma.createComponent(),x,y,w,h);a.name=name;a.fills=[];return a}
function inst(p,n,x,y,w,h){let a=by(n).createInstance();place(p,a,x,y);if(w&&h)a.resize(w,h);else if(w)a.rescale(w/a.width);return a}
function img(p,i,x,y,w,h){let a=inst(p,'Media / '+i,x,y,w,h);a.cornerRadius=8;return a}
function line(p,x,y,w,h=1){let n=box(p,'Divider',x,y,w,h,'ink');n.opacity=.22;return n}
function icon(p,d,x,y,z=24,k='ink'){let n=figma.createNodeFromSvg('<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="'+d+'" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>');place(p,n,x,y);n.rescale(z/24);n.children[0].strokes=paint(k);n.name='Icon';return n}
const arrow='M4 12H20M14 6L20 12L14 18',out='M5 19L19 5M6 5H19V18',moon='M21 13A9 9 0 1 1 11 3A8 8 0 0 0 21 13Z'
const works=['Reference Maker','Home Page ver.2','JSIK2026','CSSJ2026'],dates=['2026/12/06','2026/09/17','2026/06/06','2026/04/03'],research=['コミュニティQ&Aにおける外部参照の特徴','回答の根拠として使われるウェブサイト','質問のカテゴリと引用先の関係','オンラインの情報探索とリンクの役割'],desc=['回答者がどのような情報源を選び、共有しているのかを分析しました。','回答に含まれるURLをドメインごとに分類し、参照先の傾向を調べました。','カテゴリによって情報源の選び方に違いがあるかを比較しました。','質問から回答までの過程で、外部リンクが果たす役割を整理しました。'],blogs=['My Best of 2026','AtCoder 参加記  ABC487','AtCoder 参加記  ABC486','計算社会科学会に参加しました'],nav=['Works','Research','About','Blog']
function tag(p,s,on=false){let t=txt(p,s,14,6,13,0,0,on?'paper':'ink');let a=box(p,s,0,0,t.width+28,30,on?'ink':'',15,1);place(a,t,14,6);return a}
function more(p,x,y,s='View All'){let a=row(p,s,x,y,110,8);txt(a,s,0,0,16,1);icon(a,arrow,0,0,22)}
function links(p,x,y,w,m,full){let list=full?['Instagram','Facebook','LinkedIn','GitHub','Kaggle','AtCoder','researchmap']:['Instagram','AtCoder','LinkedIn','GitHub'];let cols=m||full?2:4,cw=(w-24*(cols-1))/cols;list.forEach((s,i)=>{let a=box(p,s,x+i%cols*(cw+24),y+Math.floor(i/cols)*68,cw,60);txt(a,s,0,16,m?16:19,1);icon(a,out,cw-22,17,20);line(a,0,58,cw)});return Math.ceil(list.length/cols)*68}

function screen(i,name,m){let W=m?390:1280,x=m?24:100,w=W-2*x,p=box(page,(i+1+'').padStart(2,'0')+' / '+name+' / '+W,1800+i*2100+(m?1400:0),500,W,1000,'paper');p.clipsContent=true;let head=inst(p,'Header / '+W,0,0);for(let t of head.findAll(n=>n.type==='TEXT'&&n.characters===name.split(' ')[0]))t.fills=paint('ume');if(i)txt(p,'Top   /   '+name.replace(' Detail','   /   '+(name.startsWith('Works')?works[0]:name.startsWith('Blog')?blogs[0]:'外部参照の特徴')),x,m?90:120,13,0,0,'ink',.65);return {p,W,w,x}}
function finish(p,y){let t=txt(p,'© 2026 Ryosuke',0,y+70,13);t.x=p.width-t.width-(p.width===390?24:64);p.resize(p.width,y+130)}
const svgs=["<?xml version=\"1.0\" encoding=\"utf-8\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg version=\"1.1\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:cc=\"http://web.resource.org/cc/\" xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:svg=\"http://www.w3.org/2000/svg\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" width=\"110px\" height=\"110px\" viewBox=\"0.21 -0.077 110 110\" enable-background=\"new 0.21 -0.077 110 110\" xml:space=\"preserve\"><linearGradient id=\"SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"63.8159\" y1=\"56.6829\" x2=\"118.4934\" y2=\"1.8225\" gradientTransform=\"matrix(1 0 0 -1 -53.2974 66.4321)\"> <stop offset=\"0\" style=\"stop-color:#387EB8\"/> <stop offset=\"1\" style=\"stop-color:#366994\"/></linearGradient><path fill=\"url(#SVGID_1_)\" d=\"M55.023-0.077c-25.971,0-26.25,10.081-26.25,12.156c0,3.148,0,12.594,0,12.594h26.75v3.781 c0,0-27.852,0-37.375,0c-7.949,0-17.938,4.833-17.938,26.25c0,19.673,7.792,27.281,15.656,27.281c2.335,0,9.344,0,9.344,0 s0-9.765,0-13.125c0-5.491,2.721-15.656,15.406-15.656c15.91,0,19.971,0,26.531,0c3.902,0,14.906-1.696,14.906-14.406 c0-13.452,0-17.89,0-24.219C82.054,11.426,81.515-0.077,55.023-0.077z M40.273,8.392c2.662,0,4.813,2.15,4.813,4.813 c0,2.661-2.151,4.813-4.813,4.813s-4.813-2.151-4.813-4.813C35.46,10.542,37.611,8.392,40.273,8.392z\"/><linearGradient id=\"SVGID_2_\" gradientUnits=\"userSpaceOnUse\" x1=\"97.0444\" y1=\"21.6321\" x2=\"155.6665\" y2=\"-34.5308\" gradientTransform=\"matrix(1 0 0 -1 -53.2974 66.4321)\"> <stop offset=\"0\" style=\"stop-color:#FFE052\"/> <stop offset=\"1\" style=\"stop-color:#FFC331\"/></linearGradient><path fill=\"url(#SVGID_2_)\" d=\"M55.397,109.923c25.959,0,26.282-10.271,26.282-12.156c0-3.148,0-12.594,0-12.594H54.897v-3.781 c0,0,28.032,0,37.375,0c8.009,0,17.938-4.954,17.938-26.25c0-23.322-10.538-27.281-15.656-27.281c-2.336,0-9.344,0-9.344,0 s0,10.216,0,13.125c0,5.491-2.631,15.656-15.406,15.656c-15.91,0-19.476,0-26.532,0c-3.892,0-14.906,1.896-14.906,14.406 c0,14.475,0,18.265,0,24.219C28.366,100.497,31.562,109.923,55.397,109.923z M70.148,101.454c-2.662,0-4.813-2.151-4.813-4.813 s2.15-4.813,4.813-4.813c2.661,0,4.813,2.151,4.813,4.813S72.809,101.454,70.148,101.454z\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1000\" height=\"1000\" viewBox=\"0 0 1000 1000\" role=\"img\" aria-labelledby=\"css-logo-title css-logo-description\">\n  <title id=\"css-logo-title\">CSS Logo</title>\n  <desc id=\"css-logo-description\">A purple square with rounded corners and the letters CSS inside in white</desc>\n  <path id=\"bg\" fill=\"#639\" d=\"M0 0H840A160 160 0 0 1 1000 160V840A160 160 0 0 1 840 1000H160A160 160 0 0 1 0 840V0Z\" />\n  <path id=\"fg\" fill=\"#fff\" d=\"m358.1,920c-64.23-.06-103.86-36.23-103.1-102.79,0,0,0-168.39,0-168.39,0-33.74,9.88-59.4,29.64-76.96,35.49-34.19,117.83-36.27,152.59.52,21.42,18.89,29.5,57.48,27.58,93.49h-73.72c.56-14.15-.19-35.58-8.51-43.65-10.81-14.63-39.36-12.91-46.91,2.32-4.64,8.26-6.96,20.49-6.96,36.67v146.18c0,30.65,10.65,46.15,31.96,46.49,9.96,0,17.53-3.62,22.68-10.85,7.19-8.58,8.31-27.58,7.73-41.32h73.72c5.04,70.07-36.32,119.16-106.71,118.29Zm234.04,0c-71.17.98-103.01-49.66-101.04-118.29h69.59c-1.93,29.92,8.35,57.17,32.99,55.27,10.99,0,18.73-3.44,23.2-10.33,8.5-12.59,10.09-48.95-2.06-63.02-8.49-13.55-39.03-25.51-55.16-33.57-23.03-11.02-39.61-24.1-49.75-39.26-22.87-33.64-20.75-107.48,11.34-137.4,31.18-36.92,112.61-38.62,143.82-.77,19.25,19.51,27.66,57.9,26.03,93.23h-67.02c.57-14.52-.8-37.95-6.44-46.49-3.95-7.23-11.43-10.85-22.42-10.85-19.59,0-29.38,11.71-29.38,35.12.21,24.86,9.9,35.06,32.48,45.45,29.24,11.36,66.42,30.76,79.9,54.24,40.2,71.54,12.62,180.82-86.09,176.65Zm224.76,0c-71.17.98-103.01-49.66-101.04-118.29h69.59c-1.93,29.92,8.35,57.17,32.99,55.27,10.99,0,18.73-3.44,23.2-10.33,8.5-12.59,10.09-48.95-2.06-63.02-8.49-13.55-39.03-25.51-55.16-33.57-23.03-11.02-39.61-24.1-49.75-39.26-22.87-33.64-20.75-107.48,11.34-137.4,31.18-36.92,112.61-38.62,143.82-.77,19.25,19.51,27.66,57.9,26.03,93.23h-67.02c.57-14.52-.8-37.95-6.44-46.49-3.95-7.23-11.43-10.85-22.42-10.85-19.59,0-29.38,11.71-29.38,35.12.21,24.86,9.9,35.06,32.48,45.45,29.24,11.36,66.42,30.76,79.9,54.24,40.2,71.54,12.62,180.82-86.09,176.65Z\" />\n</svg>\n","<svg width=\"85\" height=\"107\" viewBox=\"0 0 85 107\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M27.5893 91.1365C22.7555 86.7178 21.3443 77.4335 23.3583 70.7072C26.8503 74.948 31.6888 76.2914 36.7005 77.0497C44.4374 78.2199 52.0358 77.7822 59.2231 74.2459C60.0453 73.841 60.8052 73.3027 61.7036 72.7574C62.378 74.714 62.5535 76.6892 62.3179 78.6996C61.7452 83.5957 59.3086 87.3778 55.4332 90.2448C53.8835 91.3916 52.2437 92.4167 50.6432 93.4979C45.7262 96.8213 44.3959 100.718 46.2435 106.386C46.2874 106.525 46.3267 106.663 46.426 107C43.9155 105.876 42.0817 104.24 40.6844 102.089C39.2086 99.8193 38.5065 97.3081 38.4696 94.5909C38.4511 93.2686 38.4511 91.9345 38.2733 90.6309C37.8391 87.4527 36.3471 86.0297 33.5364 85.9478C30.6518 85.8636 28.37 87.6469 27.7649 90.4554C27.7187 90.6707 27.6517 90.8837 27.5847 91.1341L27.5893 91.1365Z\" fill=\"#17191E\"/>\n<path d=\"M0 69.5866C0 69.5866 14.3139 62.6137 28.6678 62.6137L39.4901 29.1204C39.8953 27.5007 41.0783 26.3999 42.4139 26.3999C43.7495 26.3999 44.9325 27.5007 45.3377 29.1204L56.1601 62.6137C73.1601 62.6137 84.8278 69.5866 84.8278 69.5866C84.8278 69.5866 60.5145 3.35233 60.467 3.21944C59.7692 1.2612 58.5911 0 57.0029 0H27.8274C26.2392 0 25.1087 1.2612 24.3634 3.21944C24.3108 3.34983 0 69.5866 0 69.5866Z\" fill=\"#17191E\"/>\n</svg>\n","<svg id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 300\" width=\"1667\" height=\"2500\"><style>.st0{fill:#0acf83}.st1{fill:#a259ff}.st2{fill:#f24e1e}.st3{fill:#ff7262}.st4{fill:#1abcfe}</style><title>Figma.logo</title><desc>Created using Figma</desc><path id=\"path0_fill\" class=\"st0\" d=\"M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50z\"/><path id=\"path1_fill\" class=\"st1\" d=\"M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50z\"/><path id=\"path1_fill_1_\" class=\"st2\" d=\"M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50z\"/><path id=\"path2_fill\" class=\"st3\" d=\"M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50V0z\"/><path id=\"path3_fill\" class=\"st4\" d=\"M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50z\"/></svg>","<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<!-- Generator: Adobe Illustrator 16.0.4, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n\t width=\"306px\" height=\"344.35px\" viewBox=\"0 0 306 344.35\" enable-background=\"new 0 0 306 344.35\" xml:space=\"preserve\">\n<path fill=\"#00599C\" d=\"M302.107,258.262c2.401-4.159,3.893-8.845,3.893-13.053V99.14c0-4.208-1.49-8.893-3.892-13.052L153,172.175\n\tL302.107,258.262z\"/>\n<path fill=\"#004482\" d=\"M166.25,341.193l126.5-73.034c3.644-2.104,6.956-5.737,9.357-9.897L153,172.175L3.893,258.263\n\tc2.401,4.159,5.714,7.793,9.357,9.896l126.5,73.034C147.037,345.401,158.963,345.401,166.25,341.193z\"/>\n<path fill=\"#659AD2\" d=\"M302.108,86.087c-2.402-4.16-5.715-7.793-9.358-9.897L166.25,3.156c-7.287-4.208-19.213-4.208-26.5,0\n\tL13.25,76.19C5.962,80.397,0,90.725,0,99.14v146.069c0,4.208,1.491,8.894,3.893,13.053L153,172.175L302.108,86.087z\"/>\n<g>\n\t<path fill=\"#FFFFFF\" d=\"M153,274.175c-56.243,0-102-45.757-102-102s45.757-102,102-102c36.292,0,70.139,19.53,88.331,50.968\n\t\tl-44.143,25.544c-9.105-15.736-26.038-25.512-44.188-25.512c-28.122,0-51,22.878-51,51c0,28.121,22.878,51,51,51\n\t\tc18.152,0,35.085-9.776,44.191-25.515l44.143,25.543C223.142,254.644,189.294,274.175,153,274.175z\"/>\n</g>\n<g>\n\t<polygon fill=\"#FFFFFF\" points=\"255,166.508 243.666,166.508 243.666,155.175 232.334,155.175 232.334,166.508 221,166.508 \n\t\t221,177.841 232.334,177.841 232.334,189.175 243.666,189.175 243.666,177.841 255,177.841 \t\"/>\n</g>\n<g>\n\t<polygon fill=\"#FFFFFF\" points=\"297.5,166.508 286.166,166.508 286.166,155.175 274.834,155.175 274.834,166.508 263.5,166.508 \n\t\t263.5,177.841 274.834,177.841 274.834,189.175 286.166,189.175 286.166,177.841 297.5,177.841 \t\"/>\n</g>\n</svg>\n"]
if(!by('Brand / Ryosuke')||!by('Media / 7'))throw Error('Home Page Ver.3 の Page 1 で実行してください。')
const created=[]
for(let m of [0,1]){
let W=m?390:1280, key='06 / About / '+W
let p=by(key)
if(!p){
p=screen(5,'About',m).p;created.push(p)
let x=m?24:100,y=m?145:200,w=m?342:700
let a=box(p,'Profile',x,y,m?342:320,380)
inst(a,'Brand / Ryosuke',0,0,108)
txt(a,'Ryosuke',0,124,34,1)
txt(a,'University student',0,180,15,1,0,'ume')
txt(a,'データ分析と機械学習を学ぶ大学生です。コミュニティQ&Aの研究をしながら、Webアプリを作っています。',0,222,15,0,m?338:300)
if(m)y+=390;else{line(p,436,y,1,1550);x=480}
function heading(s){txt(p,s,x,y,m?29:36,1,0,'ume');y+=75}
heading('Certification')
line(p,x+5,y+9,1,115)
;['基本情報技術者試験 合格','TOEIC L&R  620点','普通自動車第一種運転免許'].forEach((s,i)=>{box(p,'Point',x,y+6,11,11,'ume',6);txt(p,['2025/04','2024/07','2023/09'][i],x+25,y,14);txt(p,s,x+106,y,15,1);y+=56})
y+=40
for(let j of [0,1]){
heading(j?'Learning':'Skills')
let list=j?['C++','TypeScript']:['Python','HTML / CSS','Astro','Figma']
list.forEach((s,i)=>{let k='Tech / '+s
if(!by(k)){let c=comp(k,4300+(i+j*4)*158,-500,144,126);c.strokes=paint('ink',.65);c.cornerRadius=10
if(s==='TypeScript')txt(c,'TS',49,21,32,1);else{let v=figma.createNodeFromSvg(svgs[j?4:i]);v.rescale(44/Math.max(v.width,v.height));place(c,v,(144-v.width)/2,22)}
let t=txt(c,s,0,85,14,1);t.x=(144-t.width)/2}
inst(p,k,x+i%(m?2:4)*(m?164:170),y+Math.floor(i/(m?2:4))*144)})
y+=Math.ceil(list.length/(m?2:4))*144+56}
heading('Favorite')
let g=box(p,'Gallery',x,y,w,m?395:270);g.clipsContent=true
;['旅の記録','街歩き','写真','競技プログラミング'].forEach((s,i)=>{let cw=m?146:205,c=box(g,s,12+(m?i%2:i)*(cw+18),(m?34+Math.floor(i/2)*178:56)-i*5,cw,m?146:180,'paper',10,.45);img(c,[5,6,7,4][i],0,0,cw,c.height-46);txt(c,s,12,c.height-35,13,1);c.rotation=5})
y+=g.height+56;heading('Links');y+=links(p,x,y,w,m,true);finish(p,y)}
let title='09 / Favorite / '+W
if(!by(title)){
let a=box(page,title,18600+(m?1400:0),500,W,m?844:900,'paper');created.push(a);a.clipsContent=true
let bg=p.clone();place(a,bg,0,m?-1510:-880);box(a,'Filter',0,0,W,a.height,'paper').opacity=.93
icon(a,'M4 4L20 20M20 4L4 20',W-62,32,28)
img(a,5,m?24:120,m?118:225,m?342:510,m?250:440)
let x=m?24:704,y=m?410:300
txt(a,'Photography    /    Ryosuke',x,y,15,1,0,'ume');txt(a,'旅の記録',x,y+40,36,1)
txt(a,'知らない街を歩いて、ふと足を止めた場所で写真を撮ります。見返すと、その日の空気や道の静けさまで思い出せるところが好きです。',x,y+120,16,0,m?342:420)
more(a,x,y+270,'Instagram')}
}
if(!by('10 / Menu / 390')){
let a=box(page,'10 / Menu / 390',20500,500,390,844,'paper');created.push(a)
txt(a,'Ryosuke',24,21,21,1);icon(a,moon,290,24);icon(a,'M4 4L20 20M20 4L4 20',342,24)
nav.forEach((s,i)=>{txt(a,s,32,180+i*94,38,1);icon(a,arrow,326,196+i*94);line(a,32,254+i*94,326)})
txt(a,'JA    /    EN',32,637,18,1)}
for(let W of [1280,390]){
let name='11 / Dark / '+W
if(by(name))continue
let a=by('01 / Top / '+W).clone();a.name=name;a.x=22000+(W===390?1400:0);a.y=500;created.push(a)
for(let n of [a,...a.findAll(()=>true)]){
for(let key of ['fills','strokes']){
if(!Array.isArray(n[key]))continue
let changed=false
let paints=n[key].map(f=>{
if(f.type!=='SOLID'||!f.boundVariables||!f.boundVariables.color)return f
let v=vars.find(v=>v.id===f.boundVariables.color.id)
let other=v&&({ink:'light',paper:'night',ume:'blossom'})[v.name]
if(!other)return f
changed=true
return figma.variables.setBoundVariableForPaint(f,'color',vars.find(v=>v.name===other))})
if(changed)n[key]=paints
}}}
if(created.length)figma.viewport.scrollAndZoomIntoView([created[0]])
figma.closePlugin(created.length+' 画面を追加しました。')
})().catch(err=>figma.closePlugin(String(err)))
