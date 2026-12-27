// وضع التجربة: بيشتغل بس لما config.js يكون فاضي. كل حاجة في الذاكرة وبتتمسح مع القفل
const DB={v:1,p:[],o:[],s:[],e:[],cfg:{ad:'العنوان يتكتب من الإدارة',goal:90000},img:{},code:2000,ono:100,daily:[],users:[{u:'demo',name:'تجربة',role:'owner'}]};
const demoImg=i=>DB.img[i]||'';
(()=>{const m=n=>{const d=new Date();d.setMonth(d.getMonth()+n,1);return d.toLocaleDateString('en-CA').slice(0,7)};
 [['روج مطفي',0,120,'لومي',[['وردي هادي','#d98a94',4],['توتي','#8e2443',6],['نود','#c08a72',1]],14],['تنت خدود وشفايف',0,95,'لومي',[['مرجاني','#e8674f',5],['فوشيا','#c92f6b',3]],20],['مرطب شفايف',0,45,'ديلي',[['','',12]],9],
 ['ماسكرا تكثيف',1,135,'نورا',[['','',7]],2],['آيلاينر سائل',1,80,'نورا',[['أسود','#161416',9],['بني','#5b3a2b',2]],11],['باليت ظلال 9 ألوان',1,260,'لومي',[['','',3]],18],
 ['كونسيلر',2,140,'نورا',[['فاتح','#efd0b5',4],['متوسط','#d9ac86',5],['قمحي','#b9835b',1]],8],['بلاشر بودرة',2,110,'لومي',[['خوخي','#f0a58c',4]],16],['غسول يومي',3,150,'ديلي',[['','',8]],1],['واقي شمس',3,230,'ديلي',[['','',6]],7],['سيروم فيتامين سي',3,280,'ديلي',[['','',0]],10],['ماسك شعر',4,170,'ديلي',[['','',5]],15],['بودي ميست',5,125,'نورا',[['','',4]],22],['طلاء أظافر',6,40,'لومي',[['بينك','#f39ab6',10],['أحمر','#b3132c',8]],25]
 ].forEach(([n,c,p,br,sh,ex],i)=>sh.forEach(([s,hx,q],j)=>DB.p.push({id:`demo-${i}-${j}`,code:++DB.code,n,c,p,cost:Math.round(p*.6),q,img:'',ok:1,del:0,v:++DB.v,br,bc:'622'+String(1e9+i*97+j),sh:s,hx,g:`g${i}`,ex:m(ex)})));
 for(let i=70;i>0;i--){const d=new Date();d.setDate(d.getDate()-i);const s=Math.round(1700+Math.abs(Math.sin(i*2.3))*2100+(d.getDay()===4?1500:0));DB.daily.push({day:d.toLocaleDateString('en-CA'),s,c:Math.round(s*.6),n:Math.round(s/190),e:i%3?90:260})}})();
const dday=()=>{const k=new Date().toLocaleDateString('en-CA');let d=DB.daily.find(x=>x.day===k);if(!d)DB.daily.push(d={day:k,s:0,c:0,n:0,e:0});return d};
const dsale=(id,no,it,d,pay,src,ph,ts)=>{it=it.map(x=>{const p=DB.p.find(p=>p.id===x.id);return{id:p.id,k:p.code,n:nm(p),c:p.c,p:x.p,q:x.q}});const t=it.reduce((a,x)=>a+x.p*x.q,0)-d,y=dday();y.s+=t;y.n++;y.c+=it.reduce((a,x)=>a+DB.p.find(p=>p.id===x.id).cost*x.q,0);DB.s.push({id,no,ts:ts||Date.now(),it,t,d,pay,src,ph:ph||'',u:'تجربة',void:0,v:++DB.v})};
const dq=(i,n)=>{const p=DB.p.find(p=>p.id===i);if(p){p.q+=n;p.v=++DB.v}};
function dop(o){if(o.k==='sale'){o.it.forEach(x=>dq(x.id,-x.q));dsale(o.id,o.no,o.it,o.d||0,o.pay,0,o.ph,o.ts)}
 if(o.k==='void'){const s=DB.s.find(s=>s.id===o.sale);if(!s||s.void)return{ok:0,err:'الفاتورة مرتجعة قبل كده'};s.void=1;s.v=++DB.v;s.it.forEach(x=>dq(x.id,x.q));const y=dday();y.s-=s.t;y.n--}
 if(o.k==='exp'){DB.e.push({id:o.id,ts:o.ts,t:o.t,a:o.a,v:++DB.v});dday().e+=o.a}if(o.k==='adj')dq(o.pid,o.dq);if(o.k==='cfg'){DB.cfg=o.c;DB.v++}
 if(o.k==='prod'){let p=DB.p.find(p=>p.id===o.pid);if(!p)DB.p.push(p={id:o.pid,code:++DB.code,n:'',c:0,p:0,cost:0,q:0,img:'',ok:1,del:0,br:'',bc:'',sh:'',hx:'',g:'',ex:''});Object.assign(p,o.f);p.v=++DB.v}
 if(o.k==='price'){const p=DB.p.find(p=>p.id===o.pid);if(p&&!p.p){p.p=o.p;p.v=++DB.v}}if(o.k==='ost'){const r=DB.o.find(x=>x.id===o.oid),it=JSON.parse(r.it);r.st=o.st;r.v=++DB.v;if(o.st<0)it.forEach(x=>dq(x.id,x.q));if(o.st===3)dsale('w-'+r.id,'W-'+r.no,it,0,o.pay||0,1,r.ph)}return{ok:1}}
async function demo(p,b){await new Promise(r=>setTimeout(r,60));const v=+(p.match(/v=(\d+)/)||[])[1]||0,row=x=>[x.id,x.code,x.n,x.c,x.p,x.ok&&!x.del&&x.p>0&&!expd(x)?Math.max(0,Math.min(9,x.q)):0,x.img,x.br,x.sh,x.hx,x.g,x.ex],C=x=>JSON.parse(JSON.stringify(x));
 if(p==='state')return{setup:false};if(p==='ops')return b.map(dop);if(p.startsWith('sync'))return C({v:DB.v,more:false,cfg:DB.cfg,p:DB.p.filter(x=>x.v>v),o:DB.o.filter(x=>x.v>v),s:DB.s.filter(x=>x.v>v).map(s=>({...s,it:JSON.stringify(s.it)})),e:DB.e.filter(x=>x.v>v)});
 if(p.startsWith('pub/cat'))return C({v:DB.v,cfg:DB.cfg,snap:v?null:DB.p.map(row),d:DB.p.filter(x=>x.v>v).map(row)});
 if(p==='pub/order'){b.it.forEach(x=>dq(x.id,-x.q));const it=b.it.map(x=>{const p=DB.p.find(p=>p.id===x.id);return{id:p.id,k:p.code,n:nm(p),c:p.c,p:p.p,q:x.q}}),t=it.reduce((a,x)=>a+x.p*x.q,0);DB.o.push({id:b.id,no:++DB.ono,ts:Date.now(),name:b.name,ph:b.ph,ad:b.ad,ship:b.ship,note:b.note||'',it:JSON.stringify(it),t,st:0,v:++DB.v});return{ok:1,no:DB.ono,t,st:0}}
 if(p.startsWith('pub/order/')){const o=DB.o.find(o=>o.id===p.slice(10));return o?{no:o.no,st:o.st,t:o.t,ship:o.ship}:{}}
 if(p.startsWith('img')){const n=+p.match(/n=(\d+)/)[1],k='d-'+uid();DB.img[k]='data:image/jpeg;base64,'+b.slice(n);return{img:k}}
 if(p==='report'){dday();const m=new Map;DB.s.filter(s=>!s.void).forEach(s=>s.it.forEach(x=>m.set(x.c,(m.get(x.c)||0)+x.p*x.q)));[21,17,14,19,6,9,5].forEach((x,i)=>m.set(i,(m.get(i)||0)+x*640));return C({today:new Date().toLocaleDateString('en-CA'),daily:DB.daily,cats:[...m].map(([c,s])=>({c,s})),shifts:[],top:[1,8,4,6].map((i,k)=>({pid:DB.p[i].id,q:23-k*5}))})}
 if(p==='users')return DB.users;if(p==='space')return{used:0,max:1,cnt:0,left:9999,req:0,reqMax:1};return{}}
