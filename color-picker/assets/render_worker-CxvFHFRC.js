(function(){"use strict";function lr(e){const r=_.picker_colorchecker_mode(e);var t=de(r[0],r[1]).slice();return _.__wbindgen_free(r[0],r[1]*8,8),t}function vr(e,r,t,n,a){const i=_.picker_evaluate(e,r,t,n,a);var s=de(i[0],i[1]).slice();return _.__wbindgen_free(i[0],i[1]*8,8),s}function pr(e,r,t,n){const a=_.picker_from_rec709_encoded(e,r,t,n);var i=de(a[0],a[1]).slice();return _.__wbindgen_free(a[0],a[1]*8,8),i}function hr(){const e=_.picker_gpu_parameters();var r=De(e[0],e[1]).slice();return _.__wbindgen_free(e[0],e[1]*4,4),r}function dr(e){return _.picker_j_hk_max(e)}function Be(e,r,t,n,a,i){const s=_.picker_render_linear_rows(e,r,t,n,a,i);var u=De(s[0],s[1]).slice();return _.__wbindgen_free(s[0],s[1]*4,4),u}function br(){return{__proto__:null,"./modcam16_color_core_bg.js":{__proto__:null,__wbindgen_init_externref_table:function(){const r=_.__wbindgen_externrefs;r.set(0,void 0),r.set(1024,void 0),r.set(1025,null),r.set(1026,!0),r.set(1027,!1)}}}}function De(e,r){return e=e>>>0,gr().subarray(e/4,e/4+r)}function de(e,r){return e=e>>>0,wr().subarray(e/8,e/8+r)}let te=null;function gr(){return(te===null||te.byteLength===0)&&(te=new Float32Array(_.memory.buffer)),te}let ne=null;function wr(){return(ne===null||ne.byteLength===0)&&(ne=new Float64Array(_.memory.buffer)),ne}let _;function yr(e,r){return _=e.exports,te=null,ne=null,_.__wbindgen_start(),_}async function mr(e,r){if(typeof Response=="function"&&e instanceof Response){if(!e.ok)throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,r)}catch(a){if(t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",a);else throw a}const n=await e.arrayBuffer();return await WebAssembly.instantiate(n,r)}else{const n=await WebAssembly.instantiate(e,r);return n instanceof WebAssembly.Instance?{instance:n,module:e}:n}function t(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}let ae;async function xr(e){return _!==void 0?_:(ae===void 0&&(ae=_r(e),ae.catch(()=>{ae=void 0})),ae)}async function _r(e){e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL(""+new URL("modcam16_color_core_bg-C2Wm1zYn.wasm",self.location.href).href,self.location.href));const r=br();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:n}=await mr(await e,r);return yr(t)}var F=Uint8Array,S=Uint16Array,be=Int32Array,ge=new F([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),we=new F([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ue=new F([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fe=function(e,r){for(var t=new S(31),n=0;n<31;++n)t[n]=r+=1<<e[n-1];for(var a=new be(t[30]),n=1;n<30;++n)for(var i=t[n];i<t[n+1];++i)a[i]=i-t[n]<<5|n;return{b:t,r:a}},Ie=Fe(ge,2),Ar=Ie.b,ye=Ie.r;Ar[28]=258,ye[258]=28;for(var jr=Fe(we,0),Ce=jr.r,me=new S(32768),m=0;m<32768;++m){var X=(m&43690)>>1|(m&21845)<<1;X=(X&52428)>>2|(X&13107)<<2,X=(X&61680)>>4|(X&3855)<<4,me[m]=((X&65280)>>8|(X&255)<<8)>>1}for(var ie=(function(e,r,t){for(var n=e.length,a=0,i=new S(r);a<n;++a)e[a]&&++i[e[a]-1];var s=new S(r);for(a=1;a<r;++a)s[a]=s[a-1]+i[a-1]<<1;var u;if(t){u=new S(1<<r);var c=15-r;for(a=0;a<n;++a)if(e[a])for(var f=a<<4|e[a],o=r-e[a],h=s[e[a]-1]++<<o,l=h|(1<<o)-1;h<=l;++h)u[me[h]>>c]=f}else for(u=new S(n),a=0;a<n;++a)e[a]&&(u[a]=me[s[e[a]-1]++]>>15-e[a]);return u}),H=new F(288),m=0;m<144;++m)H[m]=8;for(var m=144;m<256;++m)H[m]=9;for(var m=256;m<280;++m)H[m]=7;for(var m=280;m<288;++m)H[m]=8;for(var fe=new F(32),m=0;m<32;++m)fe[m]=5;var Mr=ie(H,9,0),Rr=ie(fe,5,0),Le=function(e){return(e+7)/8|0},zr=function(e,r,t){return(t==null||t>e.length)&&(t=e.length),new F(e.subarray(r,t))},N=function(e,r,t){t<<=r&7;var n=r/8|0;e[n]|=t,e[n+1]|=t>>8},se=function(e,r,t){t<<=r&7;var n=r/8|0;e[n]|=t,e[n+1]|=t>>8,e[n+2]|=t>>16},xe=function(e,r){for(var t=[],n=0;n<e.length;++n)e[n]&&t.push({s:n,f:e[n]});var a=t.length,i=t.slice();if(!a)return{t:We,l:0};if(a==1){var s=new F(t[0].s+1);return s[t[0].s]=1,{t:s,l:1}}t.sort(function(k,y){return k.f-y.f}),t.push({s:-1,f:25001});var u=t[0],c=t[1],f=0,o=1,h=2;for(t[0]={s:-1,f:u.f+c.f,l:u,r:c};o!=a-1;)u=t[t[f].f<t[h].f?f++:h++],c=t[f!=o&&t[f].f<t[h].f?f++:h++],t[o++]={s:-1,f:u.f+c.f,l:u,r:c};for(var l=i[0].s,n=1;n<a;++n)i[n].s>l&&(l=i[n].s);var d=new S(l+1),b=_e(t[o-1],d,0);if(b>r){var n=0,v=0,p=b-r,x=1<<p;for(i.sort(function(y,E){return d[E.s]-d[y.s]||y.f-E.f});n<a;++n){var M=i[n].s;if(d[M]>r)v+=x-(1<<b-d[M]),d[M]=r;else break}for(v>>=p;v>0;){var A=i[n].s;d[A]<r?v-=1<<r-d[A]++-1:++n}for(;n>=0&&v;--n){var B=i[n].s;d[B]==r&&(--d[B],++v)}b=r}return{t:new F(d),l:b}},_e=function(e,r,t){return e.s==-1?Math.max(_e(e.l,r,t+1),_e(e.r,r,t+1)):r[e.s]=t},Oe=function(e){for(var r=e.length;r&&!e[--r];);for(var t=new S(++r),n=0,a=e[0],i=1,s=function(c){t[n++]=c},u=1;u<=r;++u)if(e[u]==a&&u!=r)++i;else{if(!a&&i>2){for(;i>138;i-=138)s(32754);i>2&&(s(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(s(a),--i;i>6;i-=6)s(8304);i>2&&(s(i-3<<5|8208),i=0)}for(;i--;)s(a);i=1,a=e[u]}return{c:t.subarray(0,n),n:r}},oe=function(e,r){for(var t=0,n=0;n<r.length;++n)t+=e[n]*r[n];return t},qe=function(e,r,t){var n=t.length,a=Le(r+2);e[a]=n&255,e[a+1]=n>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var i=0;i<n;++i)e[a+i+4]=t[i];return(a+4+n)*8},Ge=function(e,r,t,n,a,i,s,u,c,f,o){N(r,o++,t),++a[256];for(var h=xe(a,15),l=h.t,d=h.l,b=xe(i,15),v=b.t,p=b.l,x=Oe(l),M=x.c,A=x.n,B=Oe(v),k=B.c,y=B.n,E=new S(19),w=0;w<M.length;++w)++E[M[w]&31];for(var w=0;w<k.length;++w)++E[k[w]&31];for(var g=xe(E,7),D=g.t,Z=g.l,U=19;U>4&&!D[Ue[U-1]];--U);var Q=f+5<<3,I=oe(a,H)+oe(i,fe)+s,C=oe(a,l)+oe(i,v)+s+14+3*U+oe(E,D)+2*E[16]+3*E[17]+7*E[18];if(c>=0&&Q<=I&&Q<=C)return qe(r,o,e.subarray(c,c+f));var q,j,L,Y;if(N(r,o,1+(C<I)),o+=2,C<I){q=ie(l,d,0),j=l,L=ie(v,p,0),Y=v;var Te=ie(D,Z,0);N(r,o,A-257),N(r,o+5,y-1),N(r,o+10,U-4),o+=14;for(var w=0;w<U;++w)N(r,o+3*w,D[Ue[w]]);o+=3*U;for(var G=[M,k],ue=0;ue<2;++ue)for(var ee=G[ue],w=0;w<ee.length;++w){var W=ee[w]&31;N(r,o,Te[W]),o+=D[W],W>15&&(N(r,o,ee[w]>>5&127),o+=ee[w]>>12)}}else q=Mr,j=H,L=Rr,Y=fe;for(var w=0;w<u;++w){var R=n[w];if(R>255){var W=R>>18&31;se(r,o,q[W+257]),o+=j[W+257],W>7&&(N(r,o,R>>23&31),o+=ge[W]);var re=R&31;se(r,o,L[re]),o+=Y[re],re>3&&(se(r,o,R>>5&8191),o+=we[re])}else se(r,o,q[R]),o+=j[R]}return se(r,o,q[256]),o+j[256]},kr=new be([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),We=new F(0),Tr=function(e,r,t,n,a,i){var s=i.z||e.length,u=new F(n+s+5*(1+Math.ceil(s/7e3))+a),c=u.subarray(n,u.length-a),f=i.l,o=(i.r||0)&7;if(r){o&&(c[0]=i.r>>3);for(var h=kr[r-1],l=h>>13,d=h&8191,b=(1<<t)-1,v=i.p||new S(32768),p=i.h||new S(b+1),x=Math.ceil(t/3),M=2*x,A=function(Pe){return(e[Pe]^e[Pe+1]<<x^e[Pe+2]<<M)&b},B=new be(25e3),k=new S(288),y=new S(32),E=0,w=0,g=i.i||0,D=0,Z=i.w||0,U=0;g+2<s;++g){var Q=A(g),I=g&32767,C=p[Q];if(v[I]=C,p[Q]=I,Z<=g){var q=s-g;if((E>7e3||D>24576)&&(q>423||!f)){o=Ge(e,c,0,B,k,y,w,D,U,g-U,o),D=E=w=0,U=g;for(var j=0;j<286;++j)k[j]=0;for(var j=0;j<30;++j)y[j]=0}var L=2,Y=0,Te=d,G=I-C&32767;if(q>2&&Q==A(g-G))for(var ue=Math.min(l,q)-1,ee=Math.min(32767,g),W=Math.min(258,q);G<=ee&&--Te&&I!=C;){if(e[g+L]==e[g+L-G]){for(var R=0;R<W&&e[g+R]==e[g+R-G];++R);if(R>L){if(L=R,Y=G,R>ue)break;for(var re=Math.min(G,R-2),or=0,j=0;j<re;++j){var Ee=g-G+j&32767,Hr=v[Ee],cr=Ee-Hr&32767;cr>or&&(or=cr,C=Ee)}}}I=C,C=v[I],G+=I-C&32767}if(Y){B[D++]=268435456|ye[L]<<18|Ce[Y];var ur=ye[L]&31,fr=Ce[Y]&31;w+=ge[ur]+we[fr],++k[257+ur],++y[fr],Z=g+L,++E}else B[D++]=e[g],++k[e[g]]}}for(g=Math.max(g,Z);g<s;++g)B[D++]=e[g],++k[e[g]];o=Ge(e,c,f,B,k,y,w,D,U,g-U,o),f||(i.r=o&7|c[o/8|0]<<3,o-=7,i.h=p,i.p=v,i.i=g,i.w=Z)}else{for(var g=i.w||0;g<s+f;g+=65535){var Se=g+65535;Se>=s&&(c[o/8|0]=f,Se=s),o=qe(c,o+1,e.subarray(g,Se))}i.i=s}return zr(u,0,n+Le(o)+a)},Ne=function(){var e=1,r=0;return{p:function(t){for(var n=e,a=r,i=t.length|0,s=0;s!=i;){for(var u=Math.min(s+2655,i);s<u;++s)a+=n+=t[s];n=(n&65535)+15*(n>>16),a=(a&65535)+15*(a>>16)}e=n,r=a},d:function(){return e%=65521,r%=65521,(e&255)<<24|(e&65280)<<8|(r&255)<<8|r>>8}}},Er=function(e,r,t,n,a){if(!a&&(a={l:1},r.dictionary)){var i=r.dictionary.subarray(-32768),s=new F(i.length+e.length);s.set(i),s.set(e,i.length),e=s,a.w=i.length}return Tr(e,r.level==null?6:r.level,r.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+r.mem,t,n,a)},Ve=function(e,r,t){for(;t;++r)e[r]=t,t>>>=8},Sr=function(e,r){var t=r.level,n=t==0?0:t<6?1:t==9?3:2;if(e[0]=120,e[1]=n<<6|(r.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,r.dictionary){var a=Ne();a.p(r.dictionary),Ve(e,2,a.d())}};function le(e,r){r||(r={});var t=Ne();t.p(e);var n=Er(e,r,r.dictionary?6:2,4);return Sr(n,r),Ve(n,n.length-4,t.d()),n}var Pr=typeof TextDecoder<"u"&&new TextDecoder,Br=0;try{Pr.decode(We,{stream:!0}),Br=1}catch{}const Dr=[1,4,2,0,5,6,7,8],V=256,ve=35,T=e=>new TextEncoder().encode(e);function P(e){const r=new Uint8Array(e.reduce((n,a)=>n+a.length,0));let t=0;for(const n of e)r.set(n,t),t+=n.length;return r}function z(e){const r=new Uint8Array(4);return new DataView(r.buffer).setUint32(0,e),r}const Ur=Uint32Array.from({length:256},(e,r)=>{for(let t=0;t<8;t++)r=r>>>1^(r&1?3988292384:0);return r>>>0});function O(e,r){const t=P([T(e),r]);let n=4294967295;for(const a of t)n=Ur[(n^a)&255]^n>>>8;return P([z(r.length),t,z((n^4294967295)>>>0)])}const Xe=(e,r)=>e.map(t=>r[0].map((n,a)=>t.reduce((i,s,u)=>i+s*r[u][a],0))),Ae=[.9642,1,.8249],Fr=[.3127/.329,1,(1-.3127-.329)/.329],Ye=[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],Ir=[[.9869929055,-.1470542564,.1599626517],[.4323052697,.5183602715,.0492912282],[-.0085286646,.0400428217,.9684866958]],He=e=>Ye.map(r=>r.reduce((t,n,a)=>t+n*e[a],0)),Cr=He(Ae).map((e,r)=>e/He(Fr)[r]),Je=Xe(Ir,Ye.map((e,r)=>e.map(t=>t*Cr[r]))),Lr={srgb:[[.4123907993,.3575843394,.1804807884],[.2126390059,.7151686788,.0721923154],[.0193308187,.1191947798,.9505321522]],p3:[[.4865709486,.2656676932,.1982172852],[.2289745641,.6917385218,.0792869141],[0,.0451133819,1.0439443689]]};function $e(e){return z(Math.round(e*65536)>>>0)}function Ke(e){return P([T("XYZ "),z(0),...e.map($e)])}const Ze=new Map;function Qe(e){const r=Ze.get(e);if(r)return r;const t=T((e==="p3"?"Display P3":"sRGB")+"\0"),n=P([T("desc"),z(0),z(t.length),t,new Uint8Array(78)]),a=new Uint8Array(12+4096*2);a.set(T("curv"));const i=new DataView(a.buffer);i.setUint32(8,4096);for(let v=0;v<4096;v++){const p=v/4095,x=p<=.04045?p/12.92:((p+.055)/1.055)**2.4;i.setUint16(12+v*2,Math.round(x*65535))}const s=Xe(Je,Lr[e]),u=[["desc",n],["cprt",P([T("text"),z(0),T("Public domain standard colorimetry\0")])],["wtpt",Ke(Ae)],["chad",P([T("sf32"),z(0),...Je.flat().map($e)])],...["r","g","b"].map((v,p)=>[v+"XYZ",Ke(s.map(x=>x[p]))]),["rTRC",a],["gTRC",a],["bTRC",a]],c=new Uint8Array(128),f=new DataView(c.buffer);f.setUint32(8,34603008),c.set(T("mntrRGB XYZ "),12),[2026,9,13,0,0,0].forEach((v,p)=>f.setUint16(24+2*p,v)),c.set(T("acsp"),36),f.setUint32(64,1),Ae.forEach((v,p)=>f.setInt32(68+4*p,Math.round(v*65536))),c.set(T("mcHK"),80);const o=[z(u.length)],h=[],l=new Map;let d=132+u.length*12;for(const[v,p]of u){if(!l.has(p)){l.set(p,d);const x=new Uint8Array((4-p.length%4)%4);h.push(p,x),d+=p.length+x.length}o.push(T(v),z(l.get(p)),z(p.length))}f.setUint32(0,d);const b=P([c,...o,...h]);return Ze.set(e,b),b}function Or(e){const t=(Math.max(0,Math.min(1e4,e))/1e4)**(2610/16384);return((3424/4096+2413/128*t)/(1+2392/128*t))**(2523/32)}function er(e,r){if(Number.isFinite(e)||(e=0),r)return Math.round(Or(Math.max(0,Math.min(10,e*2.03))*100)*65535);const t=Math.max(0,Math.min(1,e));return Math.round((t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)*255)}function rr(e){switch(e){case 0:return{hdr:!0,primaries:9};case 1:return{hdr:!1,primaries:1,space:"srgb"};case 2:return{hdr:!0,primaries:12};case 4:return{hdr:!1,primaries:12,space:"p3"};case 5:return{hdr:!1,primaries:1,space:"srgb"};case 6:return{hdr:!1,primaries:12,space:"p3"};case 7:return{hdr:!0,primaries:12};case 8:return{hdr:!0,primaries:9};default:throw new Error(`Unknown view ID ${e}`)}}function qr(e,r,t,n){if(!Number.isInteger(r)||r<1||!Number.isInteger(t)||t<1)throw new RangeError("PNG dimensions must be positive integers.");if(n.length!==r*t*3)throw new RangeError("Linear RGB payload has the wrong length.");const a=rr(e),{hdr:i}=a,s=i?2:1,u=1+r*3*s,c=new Uint8Array(t*u),f=new DataView(c.buffer);for(let l=0;l<t;l++)for(let d=0;d<r;d++)for(let b=0;b<3;b++){const v=er(Number(n[(l*r+d)*3+b]),i),p=l*u+1+(d*3+b)*s;i?f.setUint16(p,v):c[p]=v}const o=P([z(r),z(t),new Uint8Array([i?16:8,2,0,0,0])]),h=[O("IHDR",o)];if(h.push(O("cICP",new Uint8Array([a.primaries,i?16:13,0,1]))),a.space){const l=a.space;h.push(O("iCCP",P([T(l==="srgb"?"sRGB\0":"Display P3\0"),new Uint8Array([0]),le(Qe(l),{level:1})])))}return h.push(O("IDAT",le(c,{level:1})),O("IEND",new Uint8Array)),P([new Uint8Array([137,80,78,71,13,10,26,10]),...h])}function tr(e,r,t,n){if(!Number.isInteger(r)||r<1||!Number.isInteger(t)||t<1)throw new RangeError("PNG dimensions must be positive integers.");if(n.length!==r*t*4)throw new RangeError("Linear RGBA payload has the wrong length.");const a=rr(e),{hdr:i}=a,s=i?2:1,u=1+r*4*s,c=new Uint8Array(t*u),f=new DataView(c.buffer);for(let l=0;l<t;l++)for(let d=0;d<r;d++)for(let b=0;b<4;b++){const v=b===3?Math.round(Math.max(0,Math.min(1,Number(n[(l*r+d)*4+b])))*(i?65535:255)):er(Number(n[(l*r+d)*4+b]),i),p=l*u+1+(d*4+b)*s;i?f.setUint16(p,v):c[p]=v}const o=P([z(r),z(t),new Uint8Array([i?16:8,6,0,0,0])]),h=[O("IHDR",o)];if(h.push(O("cICP",new Uint8Array([a.primaries,i?16:13,0,1]))),a.space){const l=a.space;h.push(O("iCCP",P([T(l==="srgb"?"sRGB\0":"Display P3\0"),new Uint8Array([0]),le(Qe(l),{level:1})])))}return h.push(O("IDAT",le(c,{level:1})),O("IEND",new Uint8Array)),P([new Uint8Array([137,80,78,71,13,10,26,10]),...h])}function Gr(e,r,t,n=!0){const a=new Float32Array(V*V*3),i=Array.from(r,c=>n?Number(c):0),s=Array.from(t,Number),u=[.86,.058,.058];for(let c=0;c<V;c++)for(let f=0;f<V;f++){const o=f>=ve&&f<V-ve&&c>=ve&&c<V-ve,l=o&&!n&&f>=50&&f<206&&c>=50&&c<206&&(Math.abs(f-c)<=4||Math.abs(f+c-255)<=4)?u:o?i:s;a.set(l,(c*V+f)*3)}return qr(e,V,V,a)}const K=8,je=()=>globalThis.GPUBufferUsage??{MAP_READ:1,COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},nr=()=>globalThis.GPUMapMode??{READ:1},Wr=`
struct Settings {
  width: u32,
  height: u32,
  view: u32,
  j_hk: f32,
  reference_white_encoded_as_linear_203: u32,
  source_mode: u32,
}
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> data: array<f32>;
@group(0) @binding(2) var<storage, read_write> output: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read> input_pixels: array<vec4<f32>>;

const HDR203_DIFFUSE_WHITE_SCALE: f32 = 2.03;
const RGB_HDR_PEAK: f32 = 10.0 / HDR203_DIFFUSE_WHITE_SCALE;
const AP1_CUBE_MAX: f32 = 1024.0;
const CUBE_RELATIVE_EPSILON: f32 = 1.0e-6;
// Shared with the CPU/WASM path and Blender Appearance Distribution.
// Saturation is C / |J_A|, with the unit rim representing infinity.
const SATURATION_AXIS_SCALE: f32 = 34.09902169100728 / 75.0;
const PROFILE_STRIDE: u32 = 56u;
const TABLES_OFFSET: u32 = 224u;
const TABLE_STRIDE: u32 = 1815u;

fn clamp3(v: vec3<f32>, lo: f32, hi: f32) -> vec3<f32> { return clamp(v, vec3<f32>(lo), vec3<f32>(hi)); }
fn matData(base: u32, v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(
    data[base] * v.x + data[base + 1u] * v.y + data[base + 2u] * v.z,
    data[base + 3u] * v.x + data[base + 4u] * v.y + data[base + 5u] * v.z,
    data[base + 6u] * v.x + data[base + 7u] * v.y + data[base + 8u] * v.z,
  );
}
fn signPow(v: f32, exponent: f32) -> f32 { return sign(v) * pow(abs(v), exponent); }
fn ap0ToLms(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(.445181042*v.x + .34964928*v.y - .00112973212*v.z, .123734146*v.x + .613643706*v.y + .0563228019*v.z, .0117007261*v.x + .0280607939*v.y + .753939033*v.z);
}
fn acescgToAp0(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(.6954522413574518*v.x + .14067869647029416*v.y + .16386906217225403*v.z, .04479456337203763*v.x + .8596711184564216*v.y + .09553431817154036*v.z, -.005525882558113544*v.x + .004025210305978659*v.y + 1.001500672252135*v.z);
}
fn ap0ToAcescg(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(1.4514393161456653*v.x - .23651074689374019*v.y - .21492856925192524*v.z, -.07655377339602043*v.x + 1.1762296998335731*v.y - .0996759264375522*v.z, .008316148425697719*v.x - .006032449791021028*v.y + .9977163013653233*v.z);
}
fn xyzToRec2020(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(1.716651187971268*v.x - .3556707837763925*v.y - .2533662813736599*v.z, -.666684351832489*v.x + 1.6164812366349388*v.y + .0157685458139111*v.z, .0176398574453108*v.x - .0427706132578085*v.y + .9421031212354739*v.z);
}
fn xyzToP3(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(2.4934969119*v.x - .9313836179*v.y - .4027107845*v.z,
    -.8294889696*v.x + 1.7626640603*v.y + .0236246858*v.z,
    .0358458302*v.x - .0761723893*v.y + .9568845240*v.z);
}
fn xyzToRec709(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(3.2409699419*v.x - 1.5373831776*v.y - .4986107603*v.z,
    -.9692436363*v.x + 1.8759675015*v.y + .0415550574*v.z,
    .0556300797*v.x - .2039769589*v.y + 1.0569715142*v.z);
}
fn xyzD65ToAp1(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(1.6605853265*v.x - .3152955608*v.y - .2415093276*v.z,
    -.6599260632*v.x + 1.6083914694*v.y + .0172985947*v.z,
    .0090025691*v.x - .0035668763*v.y + .9136433128*v.z);
}
fn ap1ToXyzD65(v: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(.6522375419*v.x + .1282361360*v.y + .1699822491*v.z,
    .2676721801*v.x + .6743399888*v.y + .0579878311*v.z,
    -.0053818157*v.x + .0013690602*v.y + 1.0930705063*v.z);
}
fn ap0ToXyzD65(v: vec3<f32>) -> vec3<f32> { return ap1ToXyzD65(ap0ToAcescg(v)); }
fn isRgbView(view: u32) -> bool { return view >= 5u && view <= 8u; }
fn directLinearRgb(xyz: vec3<f32>, view: u32) -> vec3<f32> {
  if (view == 5u) { return xyzToRec709(xyz); }
  if (view == 6u || view == 7u) { return xyzToP3(xyz); }
  return xyzToRec2020(xyz);
}
fn directPeak(view: u32) -> f32 { return select(RGB_HDR_PEAK, 1.0, view == 5u || view == 6u); }
fn directRgb(xyz: vec3<f32>, view: u32) -> vec3<f32> {
  return clamp3(directLinearRgb(xyz, view), 0.0, directPeak(view));
}
fn cubeContains(rgb: vec3<f32>, peak: f32) -> bool {
  let magnitude = abs(rgb);
  let tolerance = CUBE_RELATIVE_EPSILON * max(1.0, max(magnitude.x, max(magnitude.y, magnitude.z)));
  return all(magnitude <= vec3<f32>(3.4028234663852886e38))
    && all(rgb >= vec3<f32>(-tolerance)) && all(rgb <= vec3<f32>(peak + tolerance));
}
fn p(base: u32, index: u32) -> f32 { return data[base + index]; }
fn tableBase(base: u32) -> u32 { return TABLES_OFFSET + u32(p(base, 55u)) * TABLE_STRIDE; }
fn reachSample(hue: f32, base: u32) -> f32 {
  let h = hue - floor(hue / 360.0) * 360.0;
  let i = u32(floor(h)) + 1u;
  let start = tableBase(base);
  let a = data[start + min(i, 362u)];
  let b = data[start + min(i + 1u, 362u)];
  return mix(a, b, fract(h));
}
fn cuspSample(hue: f32, base: u32) -> vec3<f32> {
  let h = hue - floor(hue / 360.0) * 360.0;
  let start = tableBase(base);
  let cusp = start + 363u;
  let hues = cusp + 1089u;
  var probe = i32(floor(h)) + 1;
  var lo = max(probe - 1, 0);
  var hi = min(probe + 2, 361);
  loop {
    if (lo + 1 >= hi) { break; }
    if (h > data[hues + u32(probe)]) { lo = probe; } else { hi = probe; }
    probe = (lo + hi) / 2;
  }
  let lower = u32(hi - 1);
  let upper = u32(hi);
  let t = clamp((h - data[hues + lower]) / (data[hues + upper] - data[hues + lower]), 0.0, 1.0);
  let a = vec3<f32>(data[cusp + lower*3u], data[cusp + lower*3u + 1u], data[cusp + lower*3u + 2u]);
  let b = vec3<f32>(data[cusp + upper*3u], data[cusp + upper*3u + 1u], data[cusp + upper*3u + 2u]);
  return mix(a, b, t);
}
fn rgbToJmh(rgb: vec3<f32>, lmsBase: u32, parameterized: bool) -> vec3<f32> {
  let lms = select(ap0ToLms(rgb), matData(lmsBase + 9u, rgb), parameterized);
  let q = vec3<f32>(signPow(lms.x,.42)/(27.1299992+pow(abs(lms.x),.42)), signPow(lms.y,.42)/(27.1299992+pow(abs(lms.y),.42)), signPow(lms.z,.42)/(27.1299992+pow(abs(lms.z),.42)));
  let a = 20.25881*q.x + 10.129405*q.y + .506470263*q.z;
  let b = 15480.0*q.x - 16887.2734*q.y + 1407.27271*q.z;
  let c = 1720.0*q.x + 1720.0*q.y - 3440.0*q.z;
  if (a <= 0.0) { return vec3<f32>(0.0); }
  var h = degrees(atan2(c, b));
  if (h < 0.0) { h += 360.0; }
  return vec3<f32>(100.0*pow(a,1.13705599), length(vec2<f32>(b,c)), h);
}
fn solveJ(j: f32, m: f32, focus: f32, gain: f32, jMax: f32) -> f32 {
  let ms = m / gain;
  let a = ms / focus;
  if (j < focus) { let b = 1.0-ms; let c = -j; let r = sqrt(max(b*b - 4.0*a*c, 0.0)); return -2.0*c/(b+r); }
  let b = -(1.0+ms+jMax*a); let c = jMax*ms+j; let r = sqrt(max(b*b-4.0*a*c,0.0)); return -2.0*c/(b-r);
}
fn focusGain(j: f32, cuspJ: f32, jMax: f32) -> f32 { let threshold=.7*cuspJ+.3*jMax; if (j > threshold) { let g=log((jMax-threshold)/max(.0001,jMax-j))/log(10.0); return g*g+1.0; } return 1.0; }
fn gamutBoundary(c: vec3<f32>, gammaTop: f32, gammaBottom: f32, jSource: f32, jCusp: f32, slope: f32, jMax: f32) -> f32 {
  let lower=jCusp*pow(jSource/jCusp,gammaBottom)/(c.x/c.y-slope); let upper=c.y*(jMax-jCusp)*pow((jMax-jSource)/(jMax-jCusp),gammaTop)/(slope*c.y+jMax-c.x); let s=.12*c.y; let h=max(s-abs(lower-upper),0.0)/s; return min(lower,upper)-h*h*h*s/6.0;
}
fn toneForward(j:f32,base:u32)->f32 { let a=.0323680267*pow(abs(j)*.00999999978,.879464149); let y=pow(27.1299992*a/(1.0-a),2.38095238); let f=p(base,44u)*pow(y/(y+p(base,43u)),1.14999998); let yts=max(f*f/(f+.0399999991),0.0); let fly=pow(.7937005721*yts,.42); return sign(j)*100.0*pow(fly/(27.1299992+fly)*30.8946857,1.13705599); }
fn toeForward(x:f32,limit:f32,k1In:f32,k2In:f32)->f32 { let k2=max(k2In,.001); let k1=sqrt(k1In*k1In+k2*k2); let k3=(limit+k1)/(limit+k2); if(x>limit){return x;} let value=k3*x-k1; return .5*(value+sqrt(value*value+4.0*k2*k3*x)); }
fn chromaForward(jmh:vec3<f32>,base:u32)->vec3<f32> { let j=jmh.x; let m=jmh.y; let h=jmh.z; let jts=toneForward(j,base); if(m==0.0||j==0.0){return vec3<f32>(jts,0.0,h);} let r=radians(h);let co=cos(r);let si=sin(r);let mn=co*p(base,45u)+(2.0*co*co-1.0)*p(base,46u)+(4.0*co*co*co-3.0*co)*p(base,47u)+si*p(base,48u)+(2.0*co*si)*p(base,49u)+(3.0*si-4.0*si*si*si)*p(base,50u)+p(base,51u);let nj=jts/p(base,36u);let snj=max(1.0-nj,0.0);let limit=pow(nj,.879464149)*reachSample(h,base)/mn;var mcp=m*pow(jts/j,.879464149)/mn;mcp=limit-toeForward(limit-mcp,limit-.001,snj*p(base,53u),sqrt(nj*nj+p(base,54u)));mcp=toeForward(mcp,limit,nj*p(base,52u),snj);return vec3<f32>(jts,mcp*mn,h); }
fn remapForward(m:f32,boundary:f32,reach:f32)->f32 {let ratio=boundary/reach;let proportion=max(ratio,.75);let threshold=proportion*boundary;if(proportion>=1.0||m<=threshold){return m;}let scale=(reach-threshold)/((reach-threshold)/(boundary-threshold)-1.0);let nd=(m-threshold)/scale;return threshold+scale*nd/(1.0+nd);}
fn gamutForward(jmh:vec3<f32>,jx:f32,reachValue:f32,base:u32)->vec3<f32>{let j=jmh.x;let m=jmh.y;let h=jmh.z;let jMax=p(base,36u);if(m<=0.0||j>jMax){return vec3<f32>(j,0.0,h);}let cusp=cuspSample(h,base);let fw=min(1.0,1.3-cusp.x/jMax);let focus=mix(cusp.x,p(base,39u),fw);let gain=p(base,40u)*focusGain(jx,cusp.x,jMax);let js=solveJ(j,m,focus,gain,jMax);let sb=select(jMax-js,js,js<focus);let slope=sb*(js-focus)/(focus*gain);let jc=solveJ(cusp.x,cusp.y,focus,gain,jMax);let boundary=gamutBoundary(cusp,cusp.z,p(base,41u),js,jc,slope,jMax);if(boundary<=0.0){return vec3<f32>(j,0.0,h);}let reach=jMax*pow(js/jMax,.879464149)/(jMax/reachValue-slope);let remapped=remapForward(m,boundary,reach);return vec3<f32>(js+remapped*slope,remapped,h);}
fn jmhToTarget(jmh:vec3<f32>,base:u32)->vec3<f32>{let r=radians(jmh.z);let a=pow(jmh.x*.00999999978,.879464149);let b=jmh.y*cos(r);let c=jmh.y*sin(r);let ra=vec3<f32>(.0323680267*a+2.07657631e-5*b+1.32606210e-5*c,.0323680267*a-4.10250432e-5*b-1.20174373e-5*c,.0323680267*a-1.01296409e-5*b-2.90076074e-4*c);let lim=min(abs(ra),vec3<f32>(.99000001));let lms=sign(ra)*pow(27.1299992*lim/(1.0-lim),vec3<f32>(2.38095236));return matData(base+27u,lms);}
fn profileBase(id: u32) -> u32 { if (id == 1u) { return PROFILE_STRIDE; } if (id == 2u) { return 2u * PROFILE_STRIDE; } if (id == 4u) { return 3u * PROFILE_STRIDE; } return 0u; }
fn forwardAcesAp0(ap0:vec3<f32>,base:u32)->vec3<f32>{let start=rgbToJmh(ap0,base,false);let chroma=chromaForward(start,base);let compressed=gamutForward(chroma,chroma.x,reachSample(start.z,base),base);return clamp3(jmhToTarget(compressed,base),0.0,p(base,37u));}
fn forwardAces(acescg:vec3<f32>,base:u32)->vec3<f32>{return forwardAcesAp0(acescgToAp0(acescg),base);}
fn displayFromXyzD65(xyz: vec3<f32>, view: u32) -> vec3<f32> {
  if (isRgbView(view)) { return directRgb(xyz, view); }
  return forwardAces(xyzD65ToAp1(xyz), profileBase(view));
}
fn imageDisplay(source: vec3<f32>, profile: u32, referenceWhiteEncodedAsLinear203: bool, sourceMode: u32) -> vec3<f32> {
  if (sourceMode == 1u) {
    if (isRgbView(profile)) { return directRgb(ap0ToXyzD65(source), profile); }
    return forwardAcesAp0(source, profileBase(profile));
  }
  let scale = select(1.0, 1.0 / HDR203_DIFFUSE_WHITE_SCALE, referenceWhiteEncodedAsLinear203);
  return displayFromXyzD65(source * scale, profile);
}
fn decodeJhk(j_hk: f32, x: f32, y: f32, radius: f32) -> vec3<f32> {
  let saturation = SATURATION_AXIS_SCALE * radius / sqrt((1.0 - radius) * (1.0 + radius));
  let scaledSaturation = 33.0 * saturation;
  let denominator = sqrt(j_hk * j_hk + scaledSaturation * scaledSaturation) + scaledSaturation;
  var lightness = 0.0;
  if (denominator > 0.0) { lightness = j_hk * j_hk / denominator; }
  let chroma = saturation * lightness;
  var hue = 0.0;
  // Define both vertical axis values explicitly. Some GPU atan2
  // implementations choose the wrong quadrant when a numerator is signed zero.
  if (x != 0.0) { hue = atan2(-x, y); }
  else if (y < 0.0) { hue = 3.141592653589793; }
  let eccentricity = 1.0 - .0582*cos(hue) - .0258*cos(2.0*hue) - .1347*cos(3.0*hue) + .0289*cos(4.0*hue)
    - .1475*sin(hue) - .0308*sin(2.0*hue) + .0385*sin(3.0*hue) + .0096*sin(4.0*hue);
  let colorfulness = chroma * 31.7941491565 / 35.0;
  let opponentRadius = colorfulness / (43.0 * .8 * eccentricity);
  // The rationalized solution already gives J_A and avoids cancellation near the rim.
  let ach = 31.7941491565 * pow(lightness / 100.0, 1.0 / (.525 * 1.79622776602));
  let oa = opponentRadius * cos(hue);
  let ob = opponentRadius * sin(hue);
  let c0 = (460.0*(ach+.305) + 451.0*oa + 288.0*ob) / 1403.0;
  let c1 = (460.0*(ach+.305) - 891.0*oa - 261.0*ob) / 1403.0;
  let c2 = (460.0*(ach+.305) - 220.0*oa - 6300.0*ob) / 1403.0;
  let fl = .466468345005;
  let lower = 400.0 * pow(fl*.26/100.0,.42) / (27.13+pow(fl*.26/100.0,.42));
  let upper = 400.0 * pow(fl*150.0/100.0,.42) / (27.13+pow(fl*150.0/100.0,.42));
  let slope = 1.68 * 27.13 * fl * pow(fl*150.0/100.0,-.58) / pow(27.13+pow(fl*150.0/100.0,.42),2.0);
  let response = vec3<f32>(c0,c1,c2) - vec3<f32>(.1);
  let middle = clamp(response, vec3<f32>(lower), vec3<f32>(upper));
  let mid = 100.0/fl * pow(27.13*middle/(400.0-middle), vec3<f32>(1.0/.42));
  let low = .26*response/lower;
  let up = vec3<f32>(150.0) + (response-vec3<f32>(upper))/slope;
  let cone = select(select(low, mid, response >= vec3<f32>(lower)), up, response >= vec3<f32>(upper));
  let adapted = cone / vec3<f32>(1.0250779612,.9837843319,.9216705823);
  return vec3<f32>(
    1.862067855*adapted.x - 1.011254631*adapted.y + .149186775*adapted.z,
    .387526543*adapted.x + .621447442*adapted.y - .008973985*adapted.z,
    -.015841499*adapted.x - .034122938*adapted.y + 1.049964437*adapted.z,
  ) / 100.0;
}

@compute @workgroup_size(${K}, ${K}) fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  if (id.x >= settings.width || id.y >= settings.height) { return; }
  let x = select(0.0, 2.0*f32(id.x)/f32(max(1u, settings.width-1u))-1.0, settings.width>1u);
  let y = select(0.0, 1.0-2.0*f32(id.y)/f32(max(1u, settings.height-1u)), settings.height>1u);
  let radius = length(vec2<f32>(x,y));
  let index = id.y * settings.width + id.x;
  output[index] = vec4<f32>(0.0);
  if (radius >= 1.0 || !(settings.j_hk >= 0.0)) { return; }
  let xyz = decodeJhk(settings.j_hk, x, y, radius);
  if (isRgbView(settings.view)) {
    let rgb = directLinearRgb(xyz, settings.view);
    let peak = directPeak(settings.view);
    if (cubeContains(rgb, peak)) { output[index] = vec4<f32>(clamp3(rgb, 0.0, peak), 1.0); }
  } else {
    let ap1 = xyzD65ToAp1(xyz);
    if (cubeContains(ap1, AP1_CUBE_MAX)) {
      output[index] = vec4<f32>(forwardAces(ap1, profileBase(settings.view)), 1.0);
    }
  }
}

@compute @workgroup_size(${K}) fn image_main(@builtin(global_invocation_id) id: vec3<u32>) {
  if (id.x >= settings.width) { return; }
  let index = id.x;
  let source = input_pixels[index].xyz;
  let rgb = imageDisplay(source, settings.view, settings.reference_white_encoded_as_linear_203 != 0u, settings.source_mode);
  output[index] = vec4<f32>(rgb, 1.0);
}
`;class Nr{gpu;device;pipeline;imagePipeline;parameters;settings;parametersBytes=0;preparing;constructor(){this.gpu=globalThis.navigator?.gpu}get available(){return!!this.gpu}async prepare(r){if(!this.pipeline){if(this.preparing)return this.preparing;this.preparing=(async()=>{const t=await this.gpu?.requestAdapter();if(!t)throw new Error("WebGPU adapter unavailable");const n=await t.requestDevice(),a=je(),i=n.createShaderModule({code:Wr}),[s,u]=await Promise.all([n.createComputePipelineAsync({layout:"auto",compute:{module:i,entryPoint:"main"}}),n.createComputePipelineAsync({layout:"auto",compute:{module:i,entryPoint:"image_main"}})]);this.parametersBytes=r.byteLength,this.parameters=n.createBuffer({size:this.parametersBytes,usage:a.STORAGE|a.COPY_DST}),this.settings=n.createBuffer({size:24,usage:a.UNIFORM|a.COPY_DST}),n.queue.writeBuffer(this.parameters,0,r.buffer,r.byteOffset,r.byteLength),this.pipeline=s,this.imagePipeline=u,this.device=n})();try{await this.preparing}finally{this.preparing=void 0}}}async render(r,t,n,a,i){await this.prepare(r);const s=this.device,u=je(),c=a*i*16,f=s.createBuffer({size:c,usage:u.STORAGE|u.COPY_SRC}),o=s.createBuffer({size:c,usage:u.COPY_DST|u.MAP_READ}),h=new ArrayBuffer(24),l=new DataView(h);l.setUint32(0,a,!0),l.setUint32(4,i,!0),l.setUint32(8,t,!0),l.setFloat32(12,n,!0),s.queue.writeBuffer(this.settings,0,h);const d=s.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.settings}},{binding:1,resource:{buffer:this.parameters}},{binding:2,resource:{buffer:f}}]}),b=s.createCommandEncoder(),v=b.beginComputePass();v.setPipeline(this.pipeline),v.setBindGroup(0,d),v.dispatchWorkgroups(Math.ceil(a/K),Math.ceil(i/K)),v.end(),b.copyBufferToBuffer(f,0,o,0,c),s.queue.submit([b.finish()]),await o.mapAsync(nr().READ);const p=new Float32Array(o.getMappedRange().slice(0));return o.unmap(),f.destroy(),o.destroy(),p}async renderImage(r,t,n,a,i){if(i.length===0||i.length%3!==0)throw new Error("Invalid image pixel buffer.");await this.prepare(r);const s=this.device,u=je(),c=i.length/3,f=new Float32Array(c*4);for(let y=0;y<c;y+=1)f[y*4]=i[y*3],f[y*4+1]=i[y*3+1],f[y*4+2]=i[y*3+2];const o=f.byteLength,h=c*16,l=s.createBuffer({size:o,usage:u.STORAGE|u.COPY_DST}),d=s.createBuffer({size:h,usage:u.STORAGE|u.COPY_SRC}),b=s.createBuffer({size:h,usage:u.COPY_DST|u.MAP_READ});s.queue.writeBuffer(l,0,f.buffer,f.byteOffset,f.byteLength);const v=new ArrayBuffer(24),p=new DataView(v);p.setUint32(0,c,!0),p.setUint32(4,1,!0),p.setUint32(8,t,!0),p.setUint32(16,a?1:0,!0),p.setUint32(20,n==="scene-reference-aces"?1:0,!0),s.queue.writeBuffer(this.settings,0,v);const x=s.createBindGroup({layout:this.imagePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.settings}},{binding:1,resource:{buffer:this.parameters}},{binding:2,resource:{buffer:d}},{binding:3,resource:{buffer:l}}]}),M=s.createCommandEncoder(),A=M.beginComputePass();A.setPipeline(this.imagePipeline),A.setBindGroup(0,x),A.dispatchWorkgroups(Math.ceil(c/K)),A.end(),M.copyBufferToBuffer(d,0,b,0,h),s.queue.submit([M.finish()]),await b.mapAsync(nr().READ);const B=new Float32Array(b.getMappedRange().slice(0));b.unmap(),l.destroy(),d.destroy(),b.destroy();const k=new Float32Array(c*3);for(let y=0;y<c;y+=1)k.set(B.subarray(y*4,y*4+3),y*3);return k}}const J=self,Me=xr(),$=new Map;let Re,ze=!1;const ar=new Nr,ir=512;let sr,ce,pe,ke=!1;async function Vr(e){if(await Me,$.get("render")!==e.id)return;const r=`${e.profile}:${e.j.toFixed(12)}:${e.width}:${e.height}`;let t=ce?.key===r?ce.pixels:void 0,n=ce?.key===r?ce.renderer:"wasm";if(!t){if(e.width===ir&&e.height===ir&&ar.available)try{sr??=hr(),t=await ar.render(sr,e.profile,e.j,e.width,e.height),n="webgpu"}catch{t=Be(e.profile,e.j,e.width,e.height,0,e.height)}else t=Be(e.profile,e.j,e.width,e.height,0,e.height);ce={key:r,pixels:t,renderer:n}}if($.get("render")!==e.id)return;const a=tr(e.profile,e.width,e.height,t);J.postMessage({...e,kind:"slice",renderer:n,png:a},[a.buffer])}async function Xr(){for(ke=!0;pe;){const e=pe;pe=void 0;try{await Vr(e)}catch{he(e)}}ke=!1}function he(e,r=e.kind){J.postMessage({kind:"worker-error",id:e.id,operation:r,profile:"profile"in e?e.profile:void 0})}async function Yr(){ze=!1;const e=Re;if(e){Re=void 0;try{if(await Me,$.get("evaluate")!==e.id)return;const r=vr(e.profile,e.j,e.x,e.y,e.backgroundJ);J.postMessage({...e,values:r});try{const t=[Math.fround(r[26]),Math.fround(r[27]),Math.fround(r[28])],n=Gr(e.profile,t,r.slice(29,32),r[0]>.5);J.postMessage({...e,kind:"preview",valid:r[0]>.5,rgb:t,png:n},[n.buffer])}catch{he(e,"preview")}}catch{he(e)}}}J.onmessage=({data:e})=>{if(e.kind==="cancel-render"){$.set("render",Math.max($.get("render")??-1,e.id+1));return}if($.set(e.kind,e.id),e.kind==="evaluate"){Re=e,ze||(ze=!0,setTimeout(()=>void Yr(),0));return}Me.then(()=>{if($.get(e.kind)===e.id)if(e.kind==="render")pe=e,ke||Xr();else if(e.kind==="colorchecker"){const r=lr(e.profile),t=1024,n=1024,a=new Float32Array(t*n*4);for(let u=0;u<18;u+=1){const c=u*7;if(r[c+6]<=.5)continue;const f=(r[c+1]+1)/2*(t-1),o=(1-r[c+2])/2*(n-1),h=8,l=Math.max(0,Math.floor(f-h-1)),d=Math.min(t-1,Math.ceil(f+h+1)),b=Math.max(0,Math.floor(o-h-1)),v=Math.min(n-1,Math.ceil(o+h+1));for(let p=b;p<=v;p+=1)for(let x=l;x<=d;x+=1){const M=Math.max(0,Math.min(1,h+.75-Math.hypot(x-f,p-o)));if(M<=0)continue;const A=(p*t+x)*4;a[A]=r[c+3],a[A+1]=r[c+4],a[A+2]=r[c+5],a[A+3]=Math.max(a[A+3],M)}}const i=tr(e.profile,t,n,a),s=Dr.map(u=>[u,dr(u)]);J.postMessage({...e,points:r,jMaxima:s,png:i},[i.buffer])}else e.kind==="set"&&J.postMessage({...e,values:pr(e.profile,e.red,e.green,e.blue)})}).catch(()=>he(e))}})();
