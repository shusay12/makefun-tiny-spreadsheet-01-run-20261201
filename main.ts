import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const EV={e:'#VALUE!'},ED={e:'#DIV/0!'},EU={e:'#NUM!'},ER={e:'#REF!'},EA={e:'#N/A'},EC={e:'#CIRC!'},EM={e:'#NAME?'};
const K=v=>v&&v.e,F=Math.floor,fin=x=>Number.isFinite(x)?x:EU;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(typeof v!='string')return typeof v=='number'?v:v==null?0:K(v)?v:v?1:0;const m=NT.exec(v);return m?Number(m[1])/(m[2]?100:1):EV}
function S(v){if(typeof v=='string')return v;if(v==null)return'';if(K(v))return v;return typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)}
function B(v){if(typeof v!='string')return typeof v=='boolean'?v:K(v)?v:v==null?false:v!=0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??EV}
const ky=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];
function Y(a,b){if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=ky(a),y=ky(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)}
const W=v=>K(v)?v:Math.trunc(v);
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function H(s){const M=new Map(),J=[];
for(const m of s.matchAll(/([A-Z]\d+)\t([^\n]*)/g)){const f=m[1],w=m[2],[c,r]=at(f),x={c,r,f};if(w[0]=='='){x.a=A(w.slice(1));J.push(x)}else x.v=w[0]=="'"?w.slice(1):w=='TRUE'?true:w=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(w)?+w:w;M.set(r*32+c,x)}
function A(s){const t=[...s.matchAll(X)];let i=0;const D=[];
const o=v=>t[i]&&t[i][5]==v;
const b=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5])){const x=t[i++][5],r=n(),l=a;a=()=>bn(x,l(),r())}return a};
const r=()=>{const g=t[i++];
if(g[1])return()=>+g[1];
if(g[2])return()=>g[2].slice(1,-1).replaceAll('""','"');
if(g[3]){const[q,z]=g[3].replaceAll('$','').split(':'),a=at(q),c=z==null?a:at(z),w=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],y=z==null?()=>v(a[0],a[1]):()=>EV;y.q=w;D.push(w);return y}
if(g[4]){const w=g[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(k());while(o(',')){i++;a.push(k())}}i++;return()=>(FN[w]||(_=>EM))(a)}return w=='TRUE'?()=>true:w=='FALSE'?()=>false:()=>EM}
const x=k();i++;return x};
const u=()=>{let a;if(o('-')||o('+')){const p=t[i++][5],w=u();a=()=>{const x=w();if(p=='+')return x;const n=N(x);return K(n)?n:-n||0}}else a=r();while(o('%')){i++;const l=a;a=()=>{const x=N(l());return K(x)?x:x/100}}return a};
const k=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<=<>=>');
const y=k();y.d=D;return y}
const Z=[...M.values()].filter(x=>x.a),d=new Map();
const L=x=>{let g=d.get(x);if(g)return g;g=new Set();for(const n of x.a.d)for(const y of Z)if(y.c>=n[0]&&y.c<=n[2]&&y.r>=n[1]&&y.r<=n[3])g.add(y);g=[...g];d.set(x,g);return g};
const Ci=new Set();
const rc=(f,x,s)=>{for(const y of L(x)){if(y==f)return 1;if(!s.has(y)){s.add(y);if(rc(f,y,s))return 1}}return 0};
for(const f of Z)if(rc(f,f,new Set([f])))Ci.add(f);
const v=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Ci.has(x))return EC;if(x.v===undefined){x.v=x.a();if(x.v==null)x.v=0}return x.v};
const C=n=>{const o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[0];c<=n[2];c++)o.push(v(c,r));return o};
const ac=(a,l,h)=>a.length<l||a.length>h;
const n2=a=>{const o=[];for(const x of a){const g=x.q;if(g){for(const w of C(g)){if(K(w))return w;if(typeof w=='number')o.push(w)}}else{const w=N(x());if(K(w))return w;o.push(w)}}return o};
const su=a=>{const x=n2(a);return K(x)?x:[x.reduce((s,y)=>s+y,0),x.length]};
const mm=(a,h)=>{const x=n2(a);if(K(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const lk=(w,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!=typeof w)continue;const o=Y(x,w);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{if(ac(a,1,2))return EV;const t=S(a[0]());if(K(t))return t;const n=a.length==2?W(N(a[1]())):1;if(K(n))return n;if(n<0)return EV;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ac(a,1,1))return EV;let n=N(a[0]());if(K(n))return n;n=F(n);if(n<61||n>2958465)return EU;const t=new Date((n-25569)*864e5);return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()};
const FN={
SUM:a=>{const s=su(a);return K(s)?s:fin(s[0])},
AVERAGE:a=>{const s=su(a);return K(s)?s:s[1]?fin(s[0]/s[1]):ED},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const g=x.q;if(g){for(const w of C(g))if(typeof w=='number')n++;continue}const w=x();if(typeof w=='number')n++;else if(typeof w=='boolean'||(typeof w=='string'&&!K(N(w))))n++}return n},
IF:a=>{if(ac(a,2,3))return EV;const c=B(a[0]());if(K(c))return c;if(c)return a[1]();return a.length==3?a[2]():false},
VLOOKUP:a=>{if(ac(a,3,4))return EV;const w=a[0]();if(K(w))return w;if(w==null)return EA;const g=a[1].q;if(!g)return EV;const c=W(N(a[2]()));if(K(c))return c;const p=a.length==4?B(a[3]()):true;if(K(p))return p;if(c<1)return EV;if(c>g[2]-g[0]+1)return ER;const k=lk(w,C([g[0],g[1],g[0],g[3]]),p?1:0);if(k<0)return EA;return v(g[0]+c-1,g[1]+k)},
INDEX:a=>{if(ac(a,2,3))return EV;const g=a[0].q;if(!g)return EV;let r=W(N(a[1]()));if(K(r))return r;let c=a.length==3?W(N(a[2]())):1;if(K(c))return c;if(a.length<3&&g[1]==g[3]&&g[2]>g[0]){c=r;r=1}if(r<1||c<1)return EV;if(r>g[3]-g[1]+1||c>g[2]-g[0]+1)return ER;return v(g[0]+c-1,g[1]+r-1)},
MATCH:a=>{if(ac(a,2,3))return EV;const w=a[0]();if(K(w))return w;if(w==null)return EA;const g=a[1].q;if(!g)return EV;let t=a.length==3?W(N(a[2]())):1;if(K(t))return t;t=Math.sign(t);if(g[1]!=g[3]&&g[0]!=g[2])return EA;const k=lk(w,C(g),t);return k<0?EA:k+1},
CONCAT:a=>{let s='';for(const x of a){const g=x.q;for(const w of g?C(g):[x()]){const t=S(w);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return EV;const t=S(a[0]());return K(t)?t:t.length},
DATE:a=>{if(ac(a,3,3))return EV;const p=a.map(x=>W(N(x())));for(const w of p)if(K(w))return w;const[y,m,d]=p;if(y<1900||y>9999)return EU;const mo=y*12+(m-1),yy=F(mo/12),t=new Date(0);t.setUTCFullYear(yy,mo-yy*12,1);const s=t.getTime()/864e5+(d-1)+25569;if(!(s>=61&&s<=2958465))return EU;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){if(o=='&'){const s=S(a);if(K(s))return s;const t=S(b);return K(t)?t:s+t}
if('<=>'.includes(o[0])){if(K(a))return a;if(K(b))return b;const p=Y(a,b);return{'=':p==0,'<>':p!=0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[o]}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if(o!='^')return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):y==0?ED:fin(x/y);
if(x==0&&y==0)return EU;if(x==0&&y<0)return ED;const p=Math.pow(x,y);return p!=p?EU:fin(p)}
const fm=w=>K(w)?w.e:typeof w=='boolean'?(w?'TRUE':'FALSE'):typeof w=='string'?JSON.stringify(w):''+(w||0);
return J.map(x=>x.f+'\t'+fm(v(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',H(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
