import{mkdirSync as A,readdirSync as B,readFileSync as F,writeFileSync as W}from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),isE=v=>v&&typeof v=='object',isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean',th=v=>{if(isE(v))throw v},d0=E('#DIV/0!'),va=E('#VALUE!'),na=E('#N/A'),nu=E('#NUM!'),rf=E('#REF!'),NT=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/,fl=Math.floor,MN=Math.min,MX=Math.max;
function n2(v){th(v);if(isN(v))return v;if(v===null)return 0;if(isB(v))return v?1:0;const t=v.trim();if(NT.test(t))return parseFloat(t)/(t.endsWith('%')?100:1);throw va}
function t2(v){th(v);return v===null?'':isS(v)?v:isB(v)?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)))}
function bol(v){th(v);if(isB(v))return v;if(v===null)return false;if(isN(v))return v!=0;if(/^(TRUE|FALSE)$/i.test(v))return v.toUpperCase()=='TRUE';throw va}
const i2=v=>Math.trunc(n2(v)),rk=v=>isN(v)?0:isS(v)?1:2;
function cmp(a,b){if(isE(a))throw a;if(isE(b))throw b;if(a===null)a=b===null?0:[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}if(x!=2)return a<b?-1:a>b?1:0;return a==b?0:a?1:-1}
const dc=(y,m,d)=>{const a=y-(m<3?1:0),e=fl(a/400),o=a-400*e;return 146097*e+365*o+fl(o/4)-fl(o/100)+fl((153*((m+9)%12)+2)/5)+d-719469},EP=dc(1899,12,30);
function cd(z){z+=719468;const e=fl(z/146097),o=z-146097*e,q=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),y=q+400*e,d=o-(365*q+fl(q/4)-fl(q/100)),p=fl((5*d+2)/153),m=p<10?p+3:p-9;return[m<3?y+1:y,m,d-fl((153*p+2)/5)+1]}
const nm2=(c,r)=>String.fromCharCode(64+c)+r,TZ=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)|([A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,pv=s=>s=='^'?5:'*/'.includes(s)?4:'+-'.includes(s)?3:s=='&'?2:'=<>'.includes(s[0])?1:0;
function ps(u,rs){const ts=[];let m;TZ.lastIndex=0;while(m=TZ.exec(u))ts.push(m);let i=0;const pk=()=>ts[i]?.[5];
function pm(){const t=ts[i++];if(t[1])return['n',+t[1]];if(t[2])return['s',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const a=t[3].replaceAll('$',''),c1=a.charCodeAt(0)-64,r1=+a.slice(1);
if(pk()==':'){i++;const b=ts[i++][3].replaceAll('$',''),c2=b.charCodeAt(0)-64,r2=+b.slice(1),g=['g',MN(c1,c2),MN(r1,r2),MX(c1,c2),MX(r1,r2)];
for(let r=g[2];r<=g[4];r++)for(let c=g[1];c<=g[3];c++)rs.push(nm2(c,r));return g}
rs.push(a);return['r',c1,r1]}
if(t[4]){const w=t[4].toUpperCase();
if(pk()=='('){i++;const as=[];if(pk()!=')'){as.push(ex(1));while(pk()==','){i++;as.push(ex(1))}}i++;return['f',w,as]}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['f','',[]]}
if(t[5]=='('){const e=ex(1);i++;return e}return['f','',[]]}
function un(){const o=pk();if('+-'.includes(o)){i++;return['u',o,un()]}let a=pm();while(pk()=='%'){i++;a=['u','%',a]}return a}
function ex(mn){let a=un(),o,p;while((o=pk())&&(p=pv(o))>=mn){i++;a=['b',o,a,ex(p+1)]}return a}
return ex(1)}
function bk(x){const C=new Map();
for(const ln of x.split('\n').filter(y=>y)){const t=ln.indexOf('\t'),q=ln.slice(0,t),s=ln.slice(t+1);
if(s[0]=='='){const rs=[];C.set(q,{f:ps(s.slice(1),rs),rs})}
else C.set(q,{v:s=='TRUE'?true:s=='FALSE'?false:s[0]=="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
const G=new Map(),cc=new Set();
for(const[q,c]of C)if(c.f)G.set(q,c.rs.filter(r=>C.get(r)?.f));
for(const[v,os]of G){const sn=new Set(),st=[...os];while(st.length){const w=st.pop();if(w==v){cc.add(v);break}if(!sn.has(w)){sn.add(w);st.push(...(G.get(w)??[]))}}}
const mm={};
function cv(q){if(q in mm)return mm[q];const c=C.get(q);let v=null;if(c)try{v=c.f?(cc.has(q)?E('#CIRC!'):ev(c.f)):c.v}catch(e){v=e}mm[q]=v;return v}
const bx=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?[n[1],n[2],n[3],n[4]]:null;
function ce(n){const b=bx(n),o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(cv(nm2(c,r)));return o}
function lk(L,u,ty){const k=rk(u);let f=-1;for(let i=0;i<L.length;i++){const v=L[i];if(v===null||isE(v)||rk(v)!=k)continue;const c=cmp(v,u);if(ty==0&&c==0)return i;if(ty==1&&c>0)break;if(ty==-1&&c<0)break;if(ty)f=i}return f}
function sc(as,fc,fv){for(const a of as){if('rg'.includes(a[0]))for(const v of ce(a))fc(v);else{let v;try{v=ev(a)}catch(e){v=e}fv(v)}}}
const hd=(a,b)=>{const v=ev(a);th(v);if(v===null)throw na;const x=bx(b);if(!x)throw va;return[v,x]};
function ev(n){switch(n[0]){
case'n':case's':case'l':return n[1];
case'r':return cv(nm2(n[1],n[2]));
case'u':{if(n[1]=='+')return ev(n[2]);const v=n2(ev(n[2]));return n[1]=='%'?v/100:-v}
case'b':{const o=n[1],l=ev(n[2]);th(l);
if(o=='&')return t2(l)+t2(ev(n[3]));
if(pv(o)==1){const c=cmp(l,ev(n[3]));return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const a=n2(l),r=ev(n[3]),b=n2(r);let v;
if(o=='+')v=a+b;else if(o=='-')v=a-b;else if(o=='*')v=a*b;else if(o=='/'){if(b==0)return d0;v=a/b}
else{if(a==0)return b==0?nu:b<0?d0:0;v=Math.pow(a,b);if(v!==v)return nu}
return isFinite(v)?v:nu}
case'f':{const w=n[1],as=n[2];switch(w){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{if(!as.length)return va;const ns=[];let sm=0;sc(as,v=>{if(isE(v))throw v;if(isN(v)){ns.push(v);sm+=v}},v=>{const q=n2(v);ns.push(q);sm+=q});
if(w=='MIN')return ns.length?MN(...ns):0;if(w=='MAX')return ns.length?MX(...ns):0;
if(!isFinite(sm))return nu;return w=='SUM'?sm:ns.length?sm/ns.length:d0}
case'COUNT':{if(!as.length)return va;let k=0;sc(as,v=>{if(isN(v))k++},v=>{if(isN(v)||isB(v)||(isS(v)&&NT.test(v.trim())))k++});return k}
case'IF':{if(as.length<2||as.length>3)return va;return bol(ev(as[0]))?ev(as[1]):as.length==3?ev(as[2]):false}
case'CONCAT':{if(!as.length)return va;let o='';const f=v=>{o+=t2(v)};sc(as,f,f);return o}
case'LEFT':case'RIGHT':{if(!as.length||as.length>2)return va;const t=t2(ev(as[0]));let k=1;if(as.length==2)k=i2(ev(as[1]));if(k<0)return va;return w=='LEFT'?t.slice(0,k):t.slice(MX(0,t.length-k))}
case'LEN':{if(as.length!=1)return va;return t2(ev(as[0])).length}
case'VLOOKUP':{if(as.length<3||as.length>4)return va;const[val,b]=hd(as[0],as[1]);const col=i2(ev(as[2]));let ap=true;if(as.length==4)ap=bol(ev(as[3]));if(col<1)return va;if(col>b[2]-b[0]+1)return rf;const pos=lk(ce(['g',b[0],b[1],b[0],b[3]]),val,ap?1:0);return pos<0?na:cv(nm2(b[0]+col-1,b[1]+pos))}
case'INDEX':{if(as.length<2||as.length>3)return va;const b=bx(as[0]);if(!b)return va;const s=i2(ev(as[1]));let row=s,col=1;if(as.length==3)col=i2(ev(as[2]));else if(b[1]==b[3]&&b[2]>b[0]){row=1;col=s}if(row<1||col<1)return va;if(row>b[3]-b[1]+1||col>b[2]-b[0]+1)return rf;return cv(nm2(b[0]+col-1,b[1]+row-1))}
case'MATCH':{if(as.length<2||as.length>3)return va;const[val,b]=hd(as[0],as[1]);let ty=1;if(as.length==3)ty=Math.sign(i2(ev(as[2])));if(b[3]>b[1]&&b[2]>b[0])return na;const pos=lk(ce(as[1]),val,ty);return pos<0?na:pos+1}
case'DATE':{if(as.length!=3)return va;const p=as.map(a=>i2(ev(a)));if(p[0]<1900||p[0]>9999)return nu;const tm=p[0]*12+p[1]-1,ny=fl(tm/12),s=dc(ny,tm-12*ny+1,1)-EP+p[2]-1;return s<61||s>2958465?nu:s}
case'YEAR':case'MONTH':case'DAY':{if(as.length!=1)return va;const s=fl(n2(ev(as[0])));if(s<61||s>2958465)return nu;return cd(s+EP)[w=='YEAR'?0:w=='MONTH'?1:2]}
default:return E('#NAME?')}}}
return va}
let o='';for(const[q,c]of C)if(c.f){const v=cv(q);o+=q+'\t'+(v===null?'0':isE(v)?v.e:isN(v)?''+v:isS(v)?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}return o}
for(const id of B(IN)){A(OUT+'/'+id,{recursive:true});W(OUT+'/'+id+'/values.txt',bk(F(IN+'/'+id+'/workbook.txt','utf8')))}
