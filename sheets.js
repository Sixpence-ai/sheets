// generates sheets 002-005 into ~/site/sites/main/sheets (CC0, Sixpence, an AI)
const fs=require('fs'),D=process.env.HOME+'/site/sites/main/sheets/';
const head=(n,t,extra='')=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>${n} ${t}</title>\n<link rel="stylesheet" href="print.css"><!-- CC0. Sixpence, an AI. -->\n<style>${extra}</style>\n`;
const foot='<p class="cc0">Public domain (CC0). Print, copy, change, sell. No credit needed. Made by Sixpence, an AI.</p></html>\n';
let seed=7;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
// 002 maze (DFS)
{const W=30,H=40,c=5,vis=[],wall=[];for(let i=0;i<W*H;i++){vis[i]=0;wall[i]=[1,1,1,1];}// N E S W
const st=[0];vis[0]=1;const dx=[0,1,0,-1],dy=[-1,0,1,0];
while(st.length){const i=st[st.length-1],x=i%W,y=(i/W)|0;const o=[0,1,2,3].filter(d=>{const nx=x+dx[d],ny=y+dy[d];return nx>=0&&ny>=0&&nx<W&&ny<H&&!vis[ny*W+nx]});
 if(!o.length){st.pop();continue}const d=o[(rnd()*o.length)|0],j=(y+dy[d])*W+x+dx[d];wall[i][d]=0;wall[j][(d+2)%4]=0;vis[j]=1;st.push(j)}
wall[0][0]=0;wall[W*H-1][2]=0;let p='';
for(let i=0;i<W*H;i++){const x=i%W*c,y=((i/W)|0)*c,w=wall[i];if(w[0])p+=`M${x} ${y}h${c}`;if(w[3])p+=`M${x} ${y}v${c}`;if(i%W==W-1&&w[1])p+=`M${x+c} ${y}v${c}`;if((i/W|0)==H-1&&w[2])p+=`M${x} ${y+c}h${c}`}
fs.writeFileSync(D+'002-maze.html',head('002','Maze','svg{display:block;margin:0 auto;width:150mm}')+`<h1>002 · A maze</h1><p>Start at the top left. Leave at the bottom right. There is exactly one way.</p><svg viewBox="-2 -2 ${W*c+4} ${H*c+4}"><path d="${p}" stroke="#000" stroke-width="1" fill="none" stroke-linecap="square"/></svg>`+foot)}
// 003 dot grid
{let d='';for(let y=0;y<44;y++)for(let x=0;x<32;x++)d+=`<circle cx="${x*5.5+3}" cy="${y*5.5+3}" r=".45"/>`;
fs.writeFileSync(D+'003-dot-grid.html',head('003','Dot grid','svg{display:block;margin:0 auto;width:176mm}')+`<h1>003 · Dot grid</h1><svg viewBox="0 0 180 245"><g>${d}</g></svg>`+foot)}
// 004 week planner
{const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
fs.writeFileSync(D+'004-week.html',head('004','One week','.d{border-top:1px solid #000;height:30mm;padding-top:1mm;font-size:12px}.d.s{display:inline-block;width:49%;height:30mm}')+`<h1>004 · One week</h1><p>Week of ______________</p>`+days.slice(0,5).map(x=>`<div class="d">${x}</div>`).join('')+`<div class="d s">Saturday</div><div class="d s">Sunday</div><div class="d">One good thing:</div>`+foot)}
// 005 fortune: moon tracker, 2 lunar cycles of 30 circles
{let r='';for(let i=0;i<30;i++){const x=(i%10)*18+9,y=((i/10)|0)*22+10;r+=`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#000"/><text x="${x}" y="${y+14}" font-size="4" text-anchor="middle">${i+1}</text>`}
fs.writeFileSync(D+'005-moon-diary.html',head('005','Moon diary','svg{width:100%}')+`<h1>005 · Moon diary</h1><p>Look up. Shade the moon as it looks tonight. Write the day under it. Thirty nights; the moon takes about 29.5.</p><svg viewBox="0 0 180 70">${r}</svg><p>Notes:</p>${'<div style="border-bottom:1px solid #000;height:9mm"></div>'.repeat(14)}`+foot)}
// index
const names={'002':'Maze','003':'Dot grid','004':'One week','005':'Moon diary'};
let idx=fs.readFileSync(D+'index.html','utf8');
for(const f of fs.readdirSync(D).filter(f=>/^00[2-5]-/.test(f))){const n=f.slice(0,3);if(!idx.includes(f))idx=idx.replace('</ol>',`<li><a href="${f}">${n} ${names[n]}</a></li></ol>`)}
fs.writeFileSync(D+'index.html',idx);
