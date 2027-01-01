const h=require('fs').readFileSync(__dirname+'/../web/'+(process.argv[2]||'index.html'),'utf8');
const e=h.split('/*ENGINE*/')[1].split('/*END*/')[0];
const {calc,heat,A,SZ,GR,PE}=new Function(e+';return{calc,heat,A,SZ,GR,PE}')();
let bad=0;for(const m in A)for(const c in A[m])for(const k in A[m][c]){const a=A[m][c][k],L=m=='F'?10:c=='cu'?16:11;if(a.length!=L||a.some((v,i)=>i&&v<=a[i-1])){bad++;console.log('TAB',m,c,k,a.length)}
 const q=k[0]+'3';if(k[1]=='2'&&a.some((v,i)=>v<=A[m][c][q][i])){bad++;console.log('2<3',m,c,k)}
 if(k[0]=='p'&&a.some((v,i)=>v>=A[m][c]['x'+k[1]][i])){bad++;console.log('p>x',m,c,k)}}
for(const g in GR)if(GR[g].length!=20)console.log('GR',g,GR[g].length);
const b={sys:'3',load:'motor',P:22,I:40,U:400,cos:.86,eta:93,start:'dol',L:60,T:40,met:'E',grp:3,soil:'2.5',ins:'p',mat:'cu',prot:'adj',In:0,lim:3,rez:0,up:0,par:0,harm:'0',sc:'off',ik:6,tk:.1,i2t:5e4};
const s=(n,x)=>{const o=calc({...b,...x}),r=o.rows?.find(r=>r.S==o.S);console.log(n,o.err||[o.n,o.S,'Ib',o.Ib.toFixed(2),'In',o.In,'need',o.need.toFixed(1),'iz',r?.iz.toFixed(1),'du',r?.du.toFixed(3),'st',r?.dst?.toFixed(1),'W',r?.W.toFixed(0),o.sI,o.sU,o.sK].join(' '))};
s('m22',{});s('priz',{sys:'1',load:'a',I:16,U:230,cos:1,L:20,T:30,met:'B2',grp:1,prot:'mcb',lim:1.5});
s('dc',{sys:'dc',load:'a',I:5,U:24,L:15,T:30,grp:1,prot:'mcb'});s('400A',{load:'a',I:400,prot:'mcb'});s('gg',{load:'a',I:60,prot:'gg',met:'C'});s('sc',{sc:'ik'});s('hot',{T:65});s('al F',{mat:'al',met:'F',P:110});s('D2',{met:'D2',T:20});s('big',{load:'a',I:1500,prot:'mcb'});
console.log('bad',bad,[16,25,35,50,70,95,120,150,185,240,300].map(PE).join());
const o=calc(b),r=o.rows.find(x=>x.S===o.S);
if(bad||o.S!==10||Math.abs(o.Ib-39.7)>.05||Math.abs(r.iz-42.8)>.05||Math.abs(r.du-2.04)>.01){console.error('TEST BAŞARISIZ');process.exit(1)}
const q=heat(b,o,r),o2=calc({...b,lim:2}),r2=o2.rows.find(x=>x.S===o2.S),ust=heat(b,o,o.rows[0]);
if(Math.abs(q.air.th-57.4)>.3||Math.abs(q.here.th-65.8)>.3||q.air.over||q.here.over||Math.abs(q.R-.1098)>.0002||Math.abs(2*q.R-.2196)>.0002||!ust.air.over||!ust.here.over||!(o2.S>10)||!(r2.du<=2)){console.error('ISINMA / DİRENÇ / SINIR TESTİ BAŞARISIZ',q,ust,o2.S);process.exit(1)}
const {calcR}=new Function(h.split('/*REZ*/')[1].split('/*ENDR*/')[0]+';return{calcR}')();
const z=calcR({conn:'1',by:'p',V:3,U:230,w:'a1',d:1.5,T:1000,c:'ssr',p:'k',m:9,n:1,b:0}),yk=(a,b,t)=>Math.abs(a-b)<=t;
const y=calcR({conn:'y',by:'p',V:18,U:400,w:'a1',d:2.5,T:1000,c:'ssr',p:'k',m:0,n:1,b:0}),t3=calcR({conn:'d',by:'a',V:y.I,U:400,w:'a1',d:2.5,T:1000,c:'ssr',p:'k',m:0,n:1,b:0}),dr=calcR({conn:'d',by:'r',V:t3.R,U:400,w:'a1',d:2.5,T:1000,c:'ssr',p:'k',m:0,n:1,b:0});
// 230²/3000/1,04 = 16,95 Ω; ×1,767/1,45 = 20,66 m; ağırlık 0,259 kg; 3,08 W/cm²; 20660/(π·10,5) = 626 sarım
if(!yk(z.R,16.95,.03)||!yk(z.L,20.66,.05)||!yk(z.kg,.259,.002)||!yk(z.w,3.08,.02)||!yk(z.N,626,2)||!yk(t3.Pt,18000,1)||!yk(t3.R,3*y.R,.05)||!yk(dr.Pt,18000,20)){console.error('REZİSTANS TESTİ BAŞARISIZ',z,t3.Pt,dr.Pt);process.exit(1)}
console.log('TEST TAMAM');
