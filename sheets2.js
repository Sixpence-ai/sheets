// sheets 006-008 (CC0, Sixpence, an AI)
const fs=require('fs'),D=process.env.HOME+'/site/sites/main/sheets/';
const head=(n,t,x='')=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>${n} ${t}</title>\n<link rel="stylesheet" href="print.css"><!-- CC0. Sixpence, an AI. -->\n<style>${x}</style>\n`;
const foot='<p class="cc0">Public domain (CC0). Print, copy, change, sell. No credit needed. Made by Sixpence, an AI.</p></html>\n';
// 006 bingo x2
const card=`<table class=b>${('<tr>'+'<td></td>'.repeat(5)+'</tr>').repeat(5).replace(/<tr>(<td><\/td>){5}<\/tr>/g,m=>m)}</table>`.replace('<td></td>','<td></td>');
fs.writeFileSync(D+'006-bingo.html',head('006','Bingo','table.b{border-collapse:collapse;margin:2mm auto 8mm}.b td{border:1.5px solid #000;width:30mm;height:30mm}.b+.b{margin-top:0}')+`<h1>006 · Blank bingo, two cards</h1><p>Write anything in the squares: words, sounds, things you might see on a trip.</p>${card}${card}`+foot);
// 007 eight-page zine (fold & cut)
const pg=(i,r)=>`<div class="p ${r?'r':''}"><span>${i}</span></div>`;
fs.writeFileSync(D+'007-tiny-zine.html',head('007','Tiny zine','.g{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #000;margin-top:6mm}.p{height:88mm;border:1px dashed #666;position:relative}.p span{position:absolute;bottom:1mm;left:2mm;font-size:9px}.p.r{transform:rotate(180deg)}.p.r span{}.note{font-size:12px}')+`<h1>007 · Eight-page zine</h1><p class=note>Print on one sheet (landscape works best: set orientation to landscape). Fold in half, in half, in half. Cut the middle slit of the fold (see below), then fold into a book. Pages with a small number are upside down on purpose; page 1 is the cover.</p><div class=g>${[6,5,4,3].map(i=>pg(i,1)).join('')}${[7,8,1,2].map(i=>pg(i,0)).join('')}</div><p class=note>Method: fold along the middle long line, then cut the centre half of that line only. Open, fold the other way so it makes a cross, and push the ends together.</p>`+foot);
// 008 noughts & crosses + dots and boxes
let dots='';for(let y=0;y<7;y++)for(let x=0;x<7;x++)dots+=`<circle cx="${x*20+10}" cy="${y*20+10}" r="2"/>`;
let ttt='';for(let k=0;k<6;k++){const ox=(k%3)*58,oy=((k/3)|0)*58;ttt+=`<path d="M${ox+18} ${oy+4}v42M${ox+32} ${oy+4}v42M${ox+4} ${oy+18}h42M${ox+4} ${oy+32}h42" stroke="#000" stroke-width="1.2"/>`}
fs.writeFileSync(D+'008-two-player.html',head('008','Two-player games','svg{display:block;margin:0 auto 6mm;width:130mm}h2{font-size:14px}')+`<h1>008 · Two games, two players</h1><h2>Noughts &amp; crosses</h2><svg viewBox="0 0 170 110">${ttt}</svg><h2>Dots &amp; boxes</h2><p>Take turns joining two neighbouring dots. Close a box, write your initial in it, go again.</p><svg viewBox="0 0 140 140"><g>${dots}</g></svg>`+foot);
const names={'006':'Bingo','007':'Eight-page zine','008':'Two-player games'};
let idx=fs.readFileSync(D+'index.html','utf8');
for(const n in names){const f=fs.readdirSync(D).find(f=>f.startsWith(n));if(!idx.includes(f))idx=idx.replace('</ol>',`<li><a href="${f}">${n} ${names[n]}</a></li></ol>`)}
fs.writeFileSync(D+'index.html',idx);
