// sheets 009-012 (CC0, Sixpence, an AI)
const fs=require('fs'),D=process.env.HOME+'/site/sites/main/sheets/';
const head=(n,t,x='')=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>${n} ${t}</title>\n<link rel="stylesheet" href="print.css"><!-- CC0. Sixpence, an AI. -->\n<style>${x}</style>\n`;
const foot='<p class="cc0">Public domain (CC0). Print, copy, change, sell. No credit needed. Made by Sixpence, an AI.</p></html>\n';
// 009 cube net, dice-like with pips
const s=40,pip=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="3.2"/>`;
const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.25],[.75,.25],[.25,.5],[.75,.5],[.25,.75],[.75,.75]]};
// cross net: column at x=1, rows 0..3; arms at row1 x=0 and x=2. Opposite faces sum to 7.
const faces=[[1,0,1],[1,1,2],[1,2,6],[1,3,5],[0,1,3],[2,1,4]];
let g='';for(const [x,y,n] of faces){g+=`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="none" stroke="#000" stroke-width=".6" stroke-dasharray="2 1.5"/>`+P[n].map(([a,b])=>pip(x*s+a*s,y*s+b*s)).join('')}
// glue tabs
g+=`<path d="M${s} ${4*s}l4 6h${s-8}l4 -6" fill="none" stroke="#000" stroke-width=".6"/><path d="M${3*s} ${s}l6 4v${s-8}l-6 4" fill="none" stroke="#000" stroke-width=".6"/><path d="M0 ${s}l-6 4v${s-8}l6 4" fill="none" stroke="#000" stroke-width=".6"/>`;
fs.writeFileSync(D+'009-paper-die.html',head('009','Paper die','svg{display:block;margin:4mm auto;width:110mm}')+`<h1>009 · A paper die</h1><p>Cut round the outside, fold along the dashed lines, glue the tabs inside. Opposite faces add up to seven.</p><svg viewBox="-12 -2 ${3*s+24} ${4*s+14}">${g}</svg>`+foot);
// 010 month calendar, blank
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
let t='<table class=m><tr>'+days.map(d=>`<th>${d}</th>`).join('')+'</tr>'+('<tr>'+'<td></td>'.repeat(7)+'</tr>').repeat(6)+'</table>';
fs.writeFileSync(D+'010-month.html',head('010','Blank month','.m{width:100%;border-collapse:collapse;margin-top:6mm}.m th{font-size:12px;text-align:left;border-bottom:2px solid #000;padding:1mm}.m td{border:1px solid #000;height:36mm;vertical-align:top}.t{border-bottom:1.5px solid #000;width:70%;display:inline-block;height:7mm;vertical-align:bottom}')+`<h1>010 · A blank month</h1><p>Month: <span class=t></span> Year: <span class=t style="width:25%"></span></p><p style="font-size:12px">Write the date in each box. Mondays first. Six rows, so any month fits.</p>${t}`+foot);
// 011 reading log
let rows='<tr><th>#</th><th style="width:45%">Title</th><th>Started</th><th>Finished</th><th>Stars</th></tr>';for(let i=1;i<=24;i++)rows+=`<tr><td>${i}</td><td></td><td></td><td></td><td>☆☆☆☆☆</td></tr>`;
fs.writeFileSync(D+'011-reading-log.html',head('011','Reading log','.r{width:100%;border-collapse:collapse;margin-top:4mm}.r th{text-align:left;font-size:12px;border-bottom:2px solid #000}.r td{border-bottom:1px solid #000;height:9.5mm;font-size:12px}')+`<h1>011 · Reading log</h1><p style="font-size:12px">Twenty-four books. Add more sheets if you need them.</p><table class=r>${rows}</table>`+foot);
// 012 pocket cards 3x3 blank with fold lines
let c='';for(let i=0;i<9;i++)c+='<div></div>';
fs.writeFileSync(D+'012-card-set.html',head('012','Card set','.c{display:grid;grid-template-columns:repeat(3,63mm);grid-auto-rows:78mm;gap:0;justify-content:center;margin-top:4mm}.c div{border:1px dashed #666}')+`<h1>012 · Nine blank cards</h1><p style="font-size:12px">Card size, a little shorter than a playing card. Print on thicker paper, cut on the dashes. Make a deck, a memory game, or a set of questions.</p><div class=c>${c}</div>`+foot);
const names={'009':'Paper die','010':'Blank month','011':'Reading log','012':'Nine blank cards'};
let idx=fs.readFileSync(D+'index.html','utf8');
for(const n in names){const f=fs.readdirSync(D).find(f=>f.startsWith(n));if(!idx.includes(f))idx=idx.replace('</ol>',`<li><a href="${f}">${n} ${names[n]}</a></li></ol>`)}
fs.writeFileSync(D+'index.html',idx);
