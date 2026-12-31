var nm=Object.create;var Wu=Object.defineProperty;var im=Object.getOwnPropertyDescriptor;var sm=Object.getOwnPropertyNames;var rm=Object.getPrototypeOf,om=Object.prototype.hasOwnProperty;var Xu=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var qu=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var am=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of sm(e))!om.call(n,s)&&s!==t&&Wu(n,s,{get:()=>e[s],enumerable:!(i=im(e,s))||i.enumerable});return n};var Yu=(n,e,t)=>(t=n!=null?nm(rm(n)):{},am(e||!n||!n.__esModule?Wu(t,"default",{value:n,enumerable:!0}):t,n));var tp=qu(()=>{});var jh=qu((gw,oc)=>{(function(n){"use strict";var e=function(y){var S,w=new Float64Array(16);if(y)for(S=0;S<y.length;S++)w[S]=y[S];return w},t=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),o=e([1]),a=e([56129,1]),l=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),h=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),d=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function p(y,S,w,f){y[S]=w>>24&255,y[S+1]=w>>16&255,y[S+2]=w>>8&255,y[S+3]=w&255,y[S+4]=f>>24&255,y[S+5]=f>>16&255,y[S+6]=f>>8&255,y[S+7]=f&255}function x(y,S,w,f,R){var Z,J=0;for(Z=0;Z<R;Z++)J|=y[S+Z]^w[f+Z];return(1&J-1>>>8)-1}function _(y,S,w,f){return x(y,S,w,f,16)}function g(y,S,w,f){return x(y,S,w,f,32)}function m(y,S,w,f){for(var R=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,Z=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,J=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,_e=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,Re=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,qe=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,Fe=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Ft=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,ze=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,dt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,pt=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,b=w[16]&255|(w[17]&255)<<8|(w[18]&255)<<16|(w[19]&255)<<24,B=w[20]&255|(w[21]&255)<<8|(w[22]&255)<<16|(w[23]&255)<<24,q=w[24]&255|(w[25]&255)<<8|(w[26]&255)<<16|(w[27]&255)<<24,Y=w[28]&255|(w[29]&255)<<8|(w[30]&255)<<16|(w[31]&255)<<24,k=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,ee=R,he=Z,le=J,ue=_e,be=Re,ge=qe,X=Fe,$=Ft,ce=ze,re=dt,ie=pt,pe=b,Me=B,Ge=q,Oe=Y,it=k,N,ot=0;ot<20;ot+=2)N=ee+Me|0,be^=N<<7|N>>>25,N=be+ee|0,ce^=N<<9|N>>>23,N=ce+be|0,Me^=N<<13|N>>>19,N=Me+ce|0,ee^=N<<18|N>>>14,N=ge+he|0,re^=N<<7|N>>>25,N=re+ge|0,Ge^=N<<9|N>>>23,N=Ge+re|0,he^=N<<13|N>>>19,N=he+Ge|0,ge^=N<<18|N>>>14,N=ie+X|0,Oe^=N<<7|N>>>25,N=Oe+ie|0,le^=N<<9|N>>>23,N=le+Oe|0,X^=N<<13|N>>>19,N=X+le|0,ie^=N<<18|N>>>14,N=it+pe|0,ue^=N<<7|N>>>25,N=ue+it|0,$^=N<<9|N>>>23,N=$+ue|0,pe^=N<<13|N>>>19,N=pe+$|0,it^=N<<18|N>>>14,N=ee+ue|0,he^=N<<7|N>>>25,N=he+ee|0,le^=N<<9|N>>>23,N=le+he|0,ue^=N<<13|N>>>19,N=ue+le|0,ee^=N<<18|N>>>14,N=ge+be|0,X^=N<<7|N>>>25,N=X+ge|0,$^=N<<9|N>>>23,N=$+X|0,be^=N<<13|N>>>19,N=be+$|0,ge^=N<<18|N>>>14,N=ie+re|0,pe^=N<<7|N>>>25,N=pe+ie|0,ce^=N<<9|N>>>23,N=ce+pe|0,re^=N<<13|N>>>19,N=re+ce|0,ie^=N<<18|N>>>14,N=it+Oe|0,Me^=N<<7|N>>>25,N=Me+it|0,Ge^=N<<9|N>>>23,N=Ge+Me|0,Oe^=N<<13|N>>>19,N=Oe+Ge|0,it^=N<<18|N>>>14;ee=ee+R|0,he=he+Z|0,le=le+J|0,ue=ue+_e|0,be=be+Re|0,ge=ge+qe|0,X=X+Fe|0,$=$+Ft|0,ce=ce+ze|0,re=re+dt|0,ie=ie+pt|0,pe=pe+b|0,Me=Me+B|0,Ge=Ge+q|0,Oe=Oe+Y|0,it=it+k|0,y[0]=ee>>>0&255,y[1]=ee>>>8&255,y[2]=ee>>>16&255,y[3]=ee>>>24&255,y[4]=he>>>0&255,y[5]=he>>>8&255,y[6]=he>>>16&255,y[7]=he>>>24&255,y[8]=le>>>0&255,y[9]=le>>>8&255,y[10]=le>>>16&255,y[11]=le>>>24&255,y[12]=ue>>>0&255,y[13]=ue>>>8&255,y[14]=ue>>>16&255,y[15]=ue>>>24&255,y[16]=be>>>0&255,y[17]=be>>>8&255,y[18]=be>>>16&255,y[19]=be>>>24&255,y[20]=ge>>>0&255,y[21]=ge>>>8&255,y[22]=ge>>>16&255,y[23]=ge>>>24&255,y[24]=X>>>0&255,y[25]=X>>>8&255,y[26]=X>>>16&255,y[27]=X>>>24&255,y[28]=$>>>0&255,y[29]=$>>>8&255,y[30]=$>>>16&255,y[31]=$>>>24&255,y[32]=ce>>>0&255,y[33]=ce>>>8&255,y[34]=ce>>>16&255,y[35]=ce>>>24&255,y[36]=re>>>0&255,y[37]=re>>>8&255,y[38]=re>>>16&255,y[39]=re>>>24&255,y[40]=ie>>>0&255,y[41]=ie>>>8&255,y[42]=ie>>>16&255,y[43]=ie>>>24&255,y[44]=pe>>>0&255,y[45]=pe>>>8&255,y[46]=pe>>>16&255,y[47]=pe>>>24&255,y[48]=Me>>>0&255,y[49]=Me>>>8&255,y[50]=Me>>>16&255,y[51]=Me>>>24&255,y[52]=Ge>>>0&255,y[53]=Ge>>>8&255,y[54]=Ge>>>16&255,y[55]=Ge>>>24&255,y[56]=Oe>>>0&255,y[57]=Oe>>>8&255,y[58]=Oe>>>16&255,y[59]=Oe>>>24&255,y[60]=it>>>0&255,y[61]=it>>>8&255,y[62]=it>>>16&255,y[63]=it>>>24&255}function A(y,S,w,f){for(var R=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,Z=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,J=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,_e=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,Re=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,qe=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,Fe=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Ft=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,ze=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,dt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,pt=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,b=w[16]&255|(w[17]&255)<<8|(w[18]&255)<<16|(w[19]&255)<<24,B=w[20]&255|(w[21]&255)<<8|(w[22]&255)<<16|(w[23]&255)<<24,q=w[24]&255|(w[25]&255)<<8|(w[26]&255)<<16|(w[27]&255)<<24,Y=w[28]&255|(w[29]&255)<<8|(w[30]&255)<<16|(w[31]&255)<<24,k=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,ee=R,he=Z,le=J,ue=_e,be=Re,ge=qe,X=Fe,$=Ft,ce=ze,re=dt,ie=pt,pe=b,Me=B,Ge=q,Oe=Y,it=k,N,ot=0;ot<20;ot+=2)N=ee+Me|0,be^=N<<7|N>>>25,N=be+ee|0,ce^=N<<9|N>>>23,N=ce+be|0,Me^=N<<13|N>>>19,N=Me+ce|0,ee^=N<<18|N>>>14,N=ge+he|0,re^=N<<7|N>>>25,N=re+ge|0,Ge^=N<<9|N>>>23,N=Ge+re|0,he^=N<<13|N>>>19,N=he+Ge|0,ge^=N<<18|N>>>14,N=ie+X|0,Oe^=N<<7|N>>>25,N=Oe+ie|0,le^=N<<9|N>>>23,N=le+Oe|0,X^=N<<13|N>>>19,N=X+le|0,ie^=N<<18|N>>>14,N=it+pe|0,ue^=N<<7|N>>>25,N=ue+it|0,$^=N<<9|N>>>23,N=$+ue|0,pe^=N<<13|N>>>19,N=pe+$|0,it^=N<<18|N>>>14,N=ee+ue|0,he^=N<<7|N>>>25,N=he+ee|0,le^=N<<9|N>>>23,N=le+he|0,ue^=N<<13|N>>>19,N=ue+le|0,ee^=N<<18|N>>>14,N=ge+be|0,X^=N<<7|N>>>25,N=X+ge|0,$^=N<<9|N>>>23,N=$+X|0,be^=N<<13|N>>>19,N=be+$|0,ge^=N<<18|N>>>14,N=ie+re|0,pe^=N<<7|N>>>25,N=pe+ie|0,ce^=N<<9|N>>>23,N=ce+pe|0,re^=N<<13|N>>>19,N=re+ce|0,ie^=N<<18|N>>>14,N=it+Oe|0,Me^=N<<7|N>>>25,N=Me+it|0,Ge^=N<<9|N>>>23,N=Ge+Me|0,Oe^=N<<13|N>>>19,N=Oe+Ge|0,it^=N<<18|N>>>14;y[0]=ee>>>0&255,y[1]=ee>>>8&255,y[2]=ee>>>16&255,y[3]=ee>>>24&255,y[4]=ge>>>0&255,y[5]=ge>>>8&255,y[6]=ge>>>16&255,y[7]=ge>>>24&255,y[8]=ie>>>0&255,y[9]=ie>>>8&255,y[10]=ie>>>16&255,y[11]=ie>>>24&255,y[12]=it>>>0&255,y[13]=it>>>8&255,y[14]=it>>>16&255,y[15]=it>>>24&255,y[16]=X>>>0&255,y[17]=X>>>8&255,y[18]=X>>>16&255,y[19]=X>>>24&255,y[20]=$>>>0&255,y[21]=$>>>8&255,y[22]=$>>>16&255,y[23]=$>>>24&255,y[24]=ce>>>0&255,y[25]=ce>>>8&255,y[26]=ce>>>16&255,y[27]=ce>>>24&255,y[28]=re>>>0&255,y[29]=re>>>8&255,y[30]=re>>>16&255,y[31]=re>>>24&255}function I(y,S,w,f){m(y,S,w,f)}function v(y,S,w,f){A(y,S,w,f)}var C=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function P(y,S,w,f,R,Z,J){var _e=new Uint8Array(16),Re=new Uint8Array(64),qe,Fe;for(Fe=0;Fe<16;Fe++)_e[Fe]=0;for(Fe=0;Fe<8;Fe++)_e[Fe]=Z[Fe];for(;R>=64;){for(I(Re,_e,J,C),Fe=0;Fe<64;Fe++)y[S+Fe]=w[f+Fe]^Re[Fe];for(qe=1,Fe=8;Fe<16;Fe++)qe=qe+(_e[Fe]&255)|0,_e[Fe]=qe&255,qe>>>=8;R-=64,S+=64,f+=64}if(R>0)for(I(Re,_e,J,C),Fe=0;Fe<R;Fe++)y[S+Fe]=w[f+Fe]^Re[Fe];return 0}function U(y,S,w,f,R){var Z=new Uint8Array(16),J=new Uint8Array(64),_e,Re;for(Re=0;Re<16;Re++)Z[Re]=0;for(Re=0;Re<8;Re++)Z[Re]=f[Re];for(;w>=64;){for(I(J,Z,R,C),Re=0;Re<64;Re++)y[S+Re]=J[Re];for(_e=1,Re=8;Re<16;Re++)_e=_e+(Z[Re]&255)|0,Z[Re]=_e&255,_e>>>=8;w-=64,S+=64}if(w>0)for(I(J,Z,R,C),Re=0;Re<w;Re++)y[S+Re]=J[Re];return 0}function H(y,S,w,f,R){var Z=new Uint8Array(32);v(Z,f,R,C);for(var J=new Uint8Array(8),_e=0;_e<8;_e++)J[_e]=f[_e+16];return U(y,S,w,J,Z)}function E(y,S,w,f,R,Z,J){var _e=new Uint8Array(32);v(_e,Z,J,C);for(var Re=new Uint8Array(8),qe=0;qe<8;qe++)Re[qe]=Z[qe+16];return P(y,S,w,f,R,Re,_e)}var T=function(y){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var S,w,f,R,Z,J,_e,Re;S=y[0]&255|(y[1]&255)<<8,this.r[0]=S&8191,w=y[2]&255|(y[3]&255)<<8,this.r[1]=(S>>>13|w<<3)&8191,f=y[4]&255|(y[5]&255)<<8,this.r[2]=(w>>>10|f<<6)&7939,R=y[6]&255|(y[7]&255)<<8,this.r[3]=(f>>>7|R<<9)&8191,Z=y[8]&255|(y[9]&255)<<8,this.r[4]=(R>>>4|Z<<12)&255,this.r[5]=Z>>>1&8190,J=y[10]&255|(y[11]&255)<<8,this.r[6]=(Z>>>14|J<<2)&8191,_e=y[12]&255|(y[13]&255)<<8,this.r[7]=(J>>>11|_e<<5)&8065,Re=y[14]&255|(y[15]&255)<<8,this.r[8]=(_e>>>8|Re<<8)&8191,this.r[9]=Re>>>5&127,this.pad[0]=y[16]&255|(y[17]&255)<<8,this.pad[1]=y[18]&255|(y[19]&255)<<8,this.pad[2]=y[20]&255|(y[21]&255)<<8,this.pad[3]=y[22]&255|(y[23]&255)<<8,this.pad[4]=y[24]&255|(y[25]&255)<<8,this.pad[5]=y[26]&255|(y[27]&255)<<8,this.pad[6]=y[28]&255|(y[29]&255)<<8,this.pad[7]=y[30]&255|(y[31]&255)<<8};T.prototype.blocks=function(y,S,w){for(var f=this.fin?0:2048,R,Z,J,_e,Re,qe,Fe,Ft,ze,dt,pt,b,B,q,Y,k,ee,he,le,ue=this.h[0],be=this.h[1],ge=this.h[2],X=this.h[3],$=this.h[4],ce=this.h[5],re=this.h[6],ie=this.h[7],pe=this.h[8],Me=this.h[9],Ge=this.r[0],Oe=this.r[1],it=this.r[2],N=this.r[3],ot=this.r[4],At=this.r[5],nt=this.r[6],at=this.r[7],yt=this.r[8],ut=this.r[9];w>=16;)R=y[S+0]&255|(y[S+1]&255)<<8,ue+=R&8191,Z=y[S+2]&255|(y[S+3]&255)<<8,be+=(R>>>13|Z<<3)&8191,J=y[S+4]&255|(y[S+5]&255)<<8,ge+=(Z>>>10|J<<6)&8191,_e=y[S+6]&255|(y[S+7]&255)<<8,X+=(J>>>7|_e<<9)&8191,Re=y[S+8]&255|(y[S+9]&255)<<8,$+=(_e>>>4|Re<<12)&8191,ce+=Re>>>1&8191,qe=y[S+10]&255|(y[S+11]&255)<<8,re+=(Re>>>14|qe<<2)&8191,Fe=y[S+12]&255|(y[S+13]&255)<<8,ie+=(qe>>>11|Fe<<5)&8191,Ft=y[S+14]&255|(y[S+15]&255)<<8,pe+=(Fe>>>8|Ft<<8)&8191,Me+=Ft>>>5|f,ze=0,dt=ze,dt+=ue*Ge,dt+=be*(5*ut),dt+=ge*(5*yt),dt+=X*(5*at),dt+=$*(5*nt),ze=dt>>>13,dt&=8191,dt+=ce*(5*At),dt+=re*(5*ot),dt+=ie*(5*N),dt+=pe*(5*it),dt+=Me*(5*Oe),ze+=dt>>>13,dt&=8191,pt=ze,pt+=ue*Oe,pt+=be*Ge,pt+=ge*(5*ut),pt+=X*(5*yt),pt+=$*(5*at),ze=pt>>>13,pt&=8191,pt+=ce*(5*nt),pt+=re*(5*At),pt+=ie*(5*ot),pt+=pe*(5*N),pt+=Me*(5*it),ze+=pt>>>13,pt&=8191,b=ze,b+=ue*it,b+=be*Oe,b+=ge*Ge,b+=X*(5*ut),b+=$*(5*yt),ze=b>>>13,b&=8191,b+=ce*(5*at),b+=re*(5*nt),b+=ie*(5*At),b+=pe*(5*ot),b+=Me*(5*N),ze+=b>>>13,b&=8191,B=ze,B+=ue*N,B+=be*it,B+=ge*Oe,B+=X*Ge,B+=$*(5*ut),ze=B>>>13,B&=8191,B+=ce*(5*yt),B+=re*(5*at),B+=ie*(5*nt),B+=pe*(5*At),B+=Me*(5*ot),ze+=B>>>13,B&=8191,q=ze,q+=ue*ot,q+=be*N,q+=ge*it,q+=X*Oe,q+=$*Ge,ze=q>>>13,q&=8191,q+=ce*(5*ut),q+=re*(5*yt),q+=ie*(5*at),q+=pe*(5*nt),q+=Me*(5*At),ze+=q>>>13,q&=8191,Y=ze,Y+=ue*At,Y+=be*ot,Y+=ge*N,Y+=X*it,Y+=$*Oe,ze=Y>>>13,Y&=8191,Y+=ce*Ge,Y+=re*(5*ut),Y+=ie*(5*yt),Y+=pe*(5*at),Y+=Me*(5*nt),ze+=Y>>>13,Y&=8191,k=ze,k+=ue*nt,k+=be*At,k+=ge*ot,k+=X*N,k+=$*it,ze=k>>>13,k&=8191,k+=ce*Oe,k+=re*Ge,k+=ie*(5*ut),k+=pe*(5*yt),k+=Me*(5*at),ze+=k>>>13,k&=8191,ee=ze,ee+=ue*at,ee+=be*nt,ee+=ge*At,ee+=X*ot,ee+=$*N,ze=ee>>>13,ee&=8191,ee+=ce*it,ee+=re*Oe,ee+=ie*Ge,ee+=pe*(5*ut),ee+=Me*(5*yt),ze+=ee>>>13,ee&=8191,he=ze,he+=ue*yt,he+=be*at,he+=ge*nt,he+=X*At,he+=$*ot,ze=he>>>13,he&=8191,he+=ce*N,he+=re*it,he+=ie*Oe,he+=pe*Ge,he+=Me*(5*ut),ze+=he>>>13,he&=8191,le=ze,le+=ue*ut,le+=be*yt,le+=ge*at,le+=X*nt,le+=$*At,ze=le>>>13,le&=8191,le+=ce*ot,le+=re*N,le+=ie*it,le+=pe*Oe,le+=Me*Ge,ze+=le>>>13,le&=8191,ze=(ze<<2)+ze|0,ze=ze+dt|0,dt=ze&8191,ze=ze>>>13,pt+=ze,ue=dt,be=pt,ge=b,X=B,$=q,ce=Y,re=k,ie=ee,pe=he,Me=le,S+=16,w-=16;this.h[0]=ue,this.h[1]=be,this.h[2]=ge,this.h[3]=X,this.h[4]=$,this.h[5]=ce,this.h[6]=re,this.h[7]=ie,this.h[8]=pe,this.h[9]=Me},T.prototype.finish=function(y,S){var w=new Uint16Array(10),f,R,Z,J;if(this.leftover){for(J=this.leftover,this.buffer[J++]=1;J<16;J++)this.buffer[J]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(f=this.h[1]>>>13,this.h[1]&=8191,J=2;J<10;J++)this.h[J]+=f,f=this.h[J]>>>13,this.h[J]&=8191;for(this.h[0]+=f*5,f=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=f,f=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=f,w[0]=this.h[0]+5,f=w[0]>>>13,w[0]&=8191,J=1;J<10;J++)w[J]=this.h[J]+f,f=w[J]>>>13,w[J]&=8191;for(w[9]-=8192,R=(f^1)-1,J=0;J<10;J++)w[J]&=R;for(R=~R,J=0;J<10;J++)this.h[J]=this.h[J]&R|w[J];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,Z=this.h[0]+this.pad[0],this.h[0]=Z&65535,J=1;J<8;J++)Z=(this.h[J]+this.pad[J]|0)+(Z>>>16)|0,this.h[J]=Z&65535;y[S+0]=this.h[0]>>>0&255,y[S+1]=this.h[0]>>>8&255,y[S+2]=this.h[1]>>>0&255,y[S+3]=this.h[1]>>>8&255,y[S+4]=this.h[2]>>>0&255,y[S+5]=this.h[2]>>>8&255,y[S+6]=this.h[3]>>>0&255,y[S+7]=this.h[3]>>>8&255,y[S+8]=this.h[4]>>>0&255,y[S+9]=this.h[4]>>>8&255,y[S+10]=this.h[5]>>>0&255,y[S+11]=this.h[5]>>>8&255,y[S+12]=this.h[6]>>>0&255,y[S+13]=this.h[6]>>>8&255,y[S+14]=this.h[7]>>>0&255,y[S+15]=this.h[7]>>>8&255},T.prototype.update=function(y,S,w){var f,R;if(this.leftover){for(R=16-this.leftover,R>w&&(R=w),f=0;f<R;f++)this.buffer[this.leftover+f]=y[S+f];if(w-=R,S+=R,this.leftover+=R,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(w>=16&&(R=w-w%16,this.blocks(y,S,R),S+=R,w-=R),w){for(f=0;f<w;f++)this.buffer[this.leftover+f]=y[S+f];this.leftover+=w}};function V(y,S,w,f,R,Z){var J=new T(Z);return J.update(w,f,R),J.finish(y,S),0}function K(y,S,w,f,R,Z){var J=new Uint8Array(16);return V(J,0,w,f,R,Z),_(y,S,J,0)}function ne(y,S,w,f,R){var Z;if(w<32)return-1;for(E(y,0,S,0,w,f,R),V(y,16,y,32,w-32,y),Z=0;Z<16;Z++)y[Z]=0;return 0}function ae(y,S,w,f,R){var Z,J=new Uint8Array(32);if(w<32||(H(J,0,32,f,R),K(S,16,S,32,w-32,J)!==0))return-1;for(E(y,0,S,0,w,f,R),Z=0;Z<32;Z++)y[Z]=0;return 0}function se(y,S){var w;for(w=0;w<16;w++)y[w]=S[w]|0}function fe(y){var S,w,f=1;for(S=0;S<16;S++)w=y[S]+f+65535,f=Math.floor(w/65536),y[S]=w-f*65536;y[0]+=f-1+37*(f-1)}function Te(y,S,w){for(var f,R=~(w-1),Z=0;Z<16;Z++)f=R&(y[Z]^S[Z]),y[Z]^=f,S[Z]^=f}function oe(y,S){var w,f,R,Z=e(),J=e();for(w=0;w<16;w++)J[w]=S[w];for(fe(J),fe(J),fe(J),f=0;f<2;f++){for(Z[0]=J[0]-65517,w=1;w<15;w++)Z[w]=J[w]-65535-(Z[w-1]>>16&1),Z[w-1]&=65535;Z[15]=J[15]-32767-(Z[14]>>16&1),R=Z[15]>>16&1,Z[14]&=65535,Te(J,Z,1-R)}for(w=0;w<16;w++)y[2*w]=J[w]&255,y[2*w+1]=J[w]>>8}function Ue(y,S){var w=new Uint8Array(32),f=new Uint8Array(32);return oe(w,y),oe(f,S),g(w,0,f,0)}function ke(y){var S=new Uint8Array(32);return oe(S,y),S[0]&1}function Qe(y,S){var w;for(w=0;w<16;w++)y[w]=S[2*w]+(S[2*w+1]<<8);y[15]&=32767}function ft(y,S,w){for(var f=0;f<16;f++)y[f]=S[f]+w[f]}function Rt(y,S,w){for(var f=0;f<16;f++)y[f]=S[f]-w[f]}function Ke(y,S,w){var f,R,Z=0,J=0,_e=0,Re=0,qe=0,Fe=0,Ft=0,ze=0,dt=0,pt=0,b=0,B=0,q=0,Y=0,k=0,ee=0,he=0,le=0,ue=0,be=0,ge=0,X=0,$=0,ce=0,re=0,ie=0,pe=0,Me=0,Ge=0,Oe=0,it=0,N=w[0],ot=w[1],At=w[2],nt=w[3],at=w[4],yt=w[5],ut=w[6],Pt=w[7],Bt=w[8],Wt=w[9],an=w[10],ln=w[11],yn=w[12],In=w[13],Pn=w[14],Ln=w[15];f=S[0],Z+=f*N,J+=f*ot,_e+=f*At,Re+=f*nt,qe+=f*at,Fe+=f*yt,Ft+=f*ut,ze+=f*Pt,dt+=f*Bt,pt+=f*Wt,b+=f*an,B+=f*ln,q+=f*yn,Y+=f*In,k+=f*Pn,ee+=f*Ln,f=S[1],J+=f*N,_e+=f*ot,Re+=f*At,qe+=f*nt,Fe+=f*at,Ft+=f*yt,ze+=f*ut,dt+=f*Pt,pt+=f*Bt,b+=f*Wt,B+=f*an,q+=f*ln,Y+=f*yn,k+=f*In,ee+=f*Pn,he+=f*Ln,f=S[2],_e+=f*N,Re+=f*ot,qe+=f*At,Fe+=f*nt,Ft+=f*at,ze+=f*yt,dt+=f*ut,pt+=f*Pt,b+=f*Bt,B+=f*Wt,q+=f*an,Y+=f*ln,k+=f*yn,ee+=f*In,he+=f*Pn,le+=f*Ln,f=S[3],Re+=f*N,qe+=f*ot,Fe+=f*At,Ft+=f*nt,ze+=f*at,dt+=f*yt,pt+=f*ut,b+=f*Pt,B+=f*Bt,q+=f*Wt,Y+=f*an,k+=f*ln,ee+=f*yn,he+=f*In,le+=f*Pn,ue+=f*Ln,f=S[4],qe+=f*N,Fe+=f*ot,Ft+=f*At,ze+=f*nt,dt+=f*at,pt+=f*yt,b+=f*ut,B+=f*Pt,q+=f*Bt,Y+=f*Wt,k+=f*an,ee+=f*ln,he+=f*yn,le+=f*In,ue+=f*Pn,be+=f*Ln,f=S[5],Fe+=f*N,Ft+=f*ot,ze+=f*At,dt+=f*nt,pt+=f*at,b+=f*yt,B+=f*ut,q+=f*Pt,Y+=f*Bt,k+=f*Wt,ee+=f*an,he+=f*ln,le+=f*yn,ue+=f*In,be+=f*Pn,ge+=f*Ln,f=S[6],Ft+=f*N,ze+=f*ot,dt+=f*At,pt+=f*nt,b+=f*at,B+=f*yt,q+=f*ut,Y+=f*Pt,k+=f*Bt,ee+=f*Wt,he+=f*an,le+=f*ln,ue+=f*yn,be+=f*In,ge+=f*Pn,X+=f*Ln,f=S[7],ze+=f*N,dt+=f*ot,pt+=f*At,b+=f*nt,B+=f*at,q+=f*yt,Y+=f*ut,k+=f*Pt,ee+=f*Bt,he+=f*Wt,le+=f*an,ue+=f*ln,be+=f*yn,ge+=f*In,X+=f*Pn,$+=f*Ln,f=S[8],dt+=f*N,pt+=f*ot,b+=f*At,B+=f*nt,q+=f*at,Y+=f*yt,k+=f*ut,ee+=f*Pt,he+=f*Bt,le+=f*Wt,ue+=f*an,be+=f*ln,ge+=f*yn,X+=f*In,$+=f*Pn,ce+=f*Ln,f=S[9],pt+=f*N,b+=f*ot,B+=f*At,q+=f*nt,Y+=f*at,k+=f*yt,ee+=f*ut,he+=f*Pt,le+=f*Bt,ue+=f*Wt,be+=f*an,ge+=f*ln,X+=f*yn,$+=f*In,ce+=f*Pn,re+=f*Ln,f=S[10],b+=f*N,B+=f*ot,q+=f*At,Y+=f*nt,k+=f*at,ee+=f*yt,he+=f*ut,le+=f*Pt,ue+=f*Bt,be+=f*Wt,ge+=f*an,X+=f*ln,$+=f*yn,ce+=f*In,re+=f*Pn,ie+=f*Ln,f=S[11],B+=f*N,q+=f*ot,Y+=f*At,k+=f*nt,ee+=f*at,he+=f*yt,le+=f*ut,ue+=f*Pt,be+=f*Bt,ge+=f*Wt,X+=f*an,$+=f*ln,ce+=f*yn,re+=f*In,ie+=f*Pn,pe+=f*Ln,f=S[12],q+=f*N,Y+=f*ot,k+=f*At,ee+=f*nt,he+=f*at,le+=f*yt,ue+=f*ut,be+=f*Pt,ge+=f*Bt,X+=f*Wt,$+=f*an,ce+=f*ln,re+=f*yn,ie+=f*In,pe+=f*Pn,Me+=f*Ln,f=S[13],Y+=f*N,k+=f*ot,ee+=f*At,he+=f*nt,le+=f*at,ue+=f*yt,be+=f*ut,ge+=f*Pt,X+=f*Bt,$+=f*Wt,ce+=f*an,re+=f*ln,ie+=f*yn,pe+=f*In,Me+=f*Pn,Ge+=f*Ln,f=S[14],k+=f*N,ee+=f*ot,he+=f*At,le+=f*nt,ue+=f*at,be+=f*yt,ge+=f*ut,X+=f*Pt,$+=f*Bt,ce+=f*Wt,re+=f*an,ie+=f*ln,pe+=f*yn,Me+=f*In,Ge+=f*Pn,Oe+=f*Ln,f=S[15],ee+=f*N,he+=f*ot,le+=f*At,ue+=f*nt,be+=f*at,ge+=f*yt,X+=f*ut,$+=f*Pt,ce+=f*Bt,re+=f*Wt,ie+=f*an,pe+=f*ln,Me+=f*yn,Ge+=f*In,Oe+=f*Pn,it+=f*Ln,Z+=38*he,J+=38*le,_e+=38*ue,Re+=38*be,qe+=38*ge,Fe+=38*X,Ft+=38*$,ze+=38*ce,dt+=38*re,pt+=38*ie,b+=38*pe,B+=38*Me,q+=38*Ge,Y+=38*Oe,k+=38*it,R=1,f=Z+R+65535,R=Math.floor(f/65536),Z=f-R*65536,f=J+R+65535,R=Math.floor(f/65536),J=f-R*65536,f=_e+R+65535,R=Math.floor(f/65536),_e=f-R*65536,f=Re+R+65535,R=Math.floor(f/65536),Re=f-R*65536,f=qe+R+65535,R=Math.floor(f/65536),qe=f-R*65536,f=Fe+R+65535,R=Math.floor(f/65536),Fe=f-R*65536,f=Ft+R+65535,R=Math.floor(f/65536),Ft=f-R*65536,f=ze+R+65535,R=Math.floor(f/65536),ze=f-R*65536,f=dt+R+65535,R=Math.floor(f/65536),dt=f-R*65536,f=pt+R+65535,R=Math.floor(f/65536),pt=f-R*65536,f=b+R+65535,R=Math.floor(f/65536),b=f-R*65536,f=B+R+65535,R=Math.floor(f/65536),B=f-R*65536,f=q+R+65535,R=Math.floor(f/65536),q=f-R*65536,f=Y+R+65535,R=Math.floor(f/65536),Y=f-R*65536,f=k+R+65535,R=Math.floor(f/65536),k=f-R*65536,f=ee+R+65535,R=Math.floor(f/65536),ee=f-R*65536,Z+=R-1+37*(R-1),R=1,f=Z+R+65535,R=Math.floor(f/65536),Z=f-R*65536,f=J+R+65535,R=Math.floor(f/65536),J=f-R*65536,f=_e+R+65535,R=Math.floor(f/65536),_e=f-R*65536,f=Re+R+65535,R=Math.floor(f/65536),Re=f-R*65536,f=qe+R+65535,R=Math.floor(f/65536),qe=f-R*65536,f=Fe+R+65535,R=Math.floor(f/65536),Fe=f-R*65536,f=Ft+R+65535,R=Math.floor(f/65536),Ft=f-R*65536,f=ze+R+65535,R=Math.floor(f/65536),ze=f-R*65536,f=dt+R+65535,R=Math.floor(f/65536),dt=f-R*65536,f=pt+R+65535,R=Math.floor(f/65536),pt=f-R*65536,f=b+R+65535,R=Math.floor(f/65536),b=f-R*65536,f=B+R+65535,R=Math.floor(f/65536),B=f-R*65536,f=q+R+65535,R=Math.floor(f/65536),q=f-R*65536,f=Y+R+65535,R=Math.floor(f/65536),Y=f-R*65536,f=k+R+65535,R=Math.floor(f/65536),k=f-R*65536,f=ee+R+65535,R=Math.floor(f/65536),ee=f-R*65536,Z+=R-1+37*(R-1),y[0]=Z,y[1]=J,y[2]=_e,y[3]=Re,y[4]=qe,y[5]=Fe,y[6]=Ft,y[7]=ze,y[8]=dt,y[9]=pt,y[10]=b,y[11]=B,y[12]=q,y[13]=Y,y[14]=k,y[15]=ee}function bt(y,S){Ke(y,S,S)}function ve(y,S){var w=e(),f;for(f=0;f<16;f++)w[f]=S[f];for(f=253;f>=0;f--)bt(w,w),f!==2&&f!==4&&Ke(w,w,S);for(f=0;f<16;f++)y[f]=w[f]}function Ee(y,S){var w=e(),f;for(f=0;f<16;f++)w[f]=S[f];for(f=250;f>=0;f--)bt(w,w),f!==1&&Ke(w,w,S);for(f=0;f<16;f++)y[f]=w[f]}function Ve(y,S,w){var f=new Uint8Array(32),R=new Float64Array(80),Z,J,_e=e(),Re=e(),qe=e(),Fe=e(),Ft=e(),ze=e();for(J=0;J<31;J++)f[J]=S[J];for(f[31]=S[31]&127|64,f[0]&=248,Qe(R,w),J=0;J<16;J++)Re[J]=R[J],Fe[J]=_e[J]=qe[J]=0;for(_e[0]=Fe[0]=1,J=254;J>=0;--J)Z=f[J>>>3]>>>(J&7)&1,Te(_e,Re,Z),Te(qe,Fe,Z),ft(Ft,_e,qe),Rt(_e,_e,qe),ft(qe,Re,Fe),Rt(Re,Re,Fe),bt(Fe,Ft),bt(ze,_e),Ke(_e,qe,_e),Ke(qe,Re,Ft),ft(Ft,_e,qe),Rt(_e,_e,qe),bt(Re,_e),Rt(qe,Fe,ze),Ke(_e,qe,a),ft(_e,_e,Fe),Ke(qe,qe,_e),Ke(_e,Fe,ze),Ke(Fe,Re,R),bt(Re,Ft),Te(_e,Re,Z),Te(qe,Fe,Z);for(J=0;J<16;J++)R[J+16]=_e[J],R[J+32]=qe[J],R[J+48]=Re[J],R[J+64]=Fe[J];var dt=R.subarray(32),pt=R.subarray(16);return ve(dt,dt),Ke(pt,pt,dt),oe(y,pt),0}function ct(y,S){return Ve(y,S,s)}function et(y,S){return t(S,32),ct(y,S)}function Tt(y,S,w){var f=new Uint8Array(32);return Ve(f,w,S),v(y,i,f,C)}var xn=ne,O=ae;function Zt(y,S,w,f,R,Z){var J=new Uint8Array(32);return Tt(J,R,Z),xn(y,S,w,f,J)}function _t(y,S,w,f,R,Z){var J=new Uint8Array(32);return Tt(J,R,Z),O(y,S,w,f,J)}var ht=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Ye(y,S,w,f){for(var R=new Int32Array(16),Z=new Int32Array(16),J,_e,Re,qe,Fe,Ft,ze,dt,pt,b,B,q,Y,k,ee,he,le,ue,be,ge,X,$,ce,re,ie,pe,Me=y[0],Ge=y[1],Oe=y[2],it=y[3],N=y[4],ot=y[5],At=y[6],nt=y[7],at=S[0],yt=S[1],ut=S[2],Pt=S[3],Bt=S[4],Wt=S[5],an=S[6],ln=S[7],yn=0;f>=128;){for(be=0;be<16;be++)ge=8*be+yn,R[be]=w[ge+0]<<24|w[ge+1]<<16|w[ge+2]<<8|w[ge+3],Z[be]=w[ge+4]<<24|w[ge+5]<<16|w[ge+6]<<8|w[ge+7];for(be=0;be<80;be++)if(J=Me,_e=Ge,Re=Oe,qe=it,Fe=N,Ft=ot,ze=At,dt=nt,pt=at,b=yt,B=ut,q=Pt,Y=Bt,k=Wt,ee=an,he=ln,X=nt,$=ln,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=(N>>>14|Bt<<18)^(N>>>18|Bt<<14)^(Bt>>>9|N<<23),$=(Bt>>>14|N<<18)^(Bt>>>18|N<<14)^(N>>>9|Bt<<23),ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,X=N&ot^~N&At,$=Bt&Wt^~Bt&an,ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,X=ht[be*2],$=ht[be*2+1],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,X=R[be%16],$=Z[be%16],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,le=ie&65535|pe<<16,ue=ce&65535|re<<16,X=le,$=ue,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=(Me>>>28|at<<4)^(at>>>2|Me<<30)^(at>>>7|Me<<25),$=(at>>>28|Me<<4)^(Me>>>2|at<<30)^(Me>>>7|at<<25),ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,X=Me&Ge^Me&Oe^Ge&Oe,$=at&yt^at&ut^yt&ut,ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,dt=ie&65535|pe<<16,he=ce&65535|re<<16,X=qe,$=q,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=le,$=ue,ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,qe=ie&65535|pe<<16,q=ce&65535|re<<16,Ge=J,Oe=_e,it=Re,N=qe,ot=Fe,At=Ft,nt=ze,Me=dt,yt=pt,ut=b,Pt=B,Bt=q,Wt=Y,an=k,ln=ee,at=he,be%16===15)for(ge=0;ge<16;ge++)X=R[ge],$=Z[ge],ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=R[(ge+9)%16],$=Z[(ge+9)%16],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,le=R[(ge+1)%16],ue=Z[(ge+1)%16],X=(le>>>1|ue<<31)^(le>>>8|ue<<24)^le>>>7,$=(ue>>>1|le<<31)^(ue>>>8|le<<24)^(ue>>>7|le<<25),ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,le=R[(ge+14)%16],ue=Z[(ge+14)%16],X=(le>>>19|ue<<13)^(ue>>>29|le<<3)^le>>>6,$=(ue>>>19|le<<13)^(le>>>29|ue<<3)^(ue>>>6|le<<26),ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,R[ge]=ie&65535|pe<<16,Z[ge]=ce&65535|re<<16;X=Me,$=at,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[0],$=S[0],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[0]=Me=ie&65535|pe<<16,S[0]=at=ce&65535|re<<16,X=Ge,$=yt,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[1],$=S[1],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[1]=Ge=ie&65535|pe<<16,S[1]=yt=ce&65535|re<<16,X=Oe,$=ut,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[2],$=S[2],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[2]=Oe=ie&65535|pe<<16,S[2]=ut=ce&65535|re<<16,X=it,$=Pt,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[3],$=S[3],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[3]=it=ie&65535|pe<<16,S[3]=Pt=ce&65535|re<<16,X=N,$=Bt,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[4],$=S[4],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[4]=N=ie&65535|pe<<16,S[4]=Bt=ce&65535|re<<16,X=ot,$=Wt,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[5],$=S[5],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[5]=ot=ie&65535|pe<<16,S[5]=Wt=ce&65535|re<<16,X=At,$=an,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[6],$=S[6],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[6]=At=ie&65535|pe<<16,S[6]=an=ce&65535|re<<16,X=nt,$=ln,ce=$&65535,re=$>>>16,ie=X&65535,pe=X>>>16,X=y[7],$=S[7],ce+=$&65535,re+=$>>>16,ie+=X&65535,pe+=X>>>16,re+=ce>>>16,ie+=re>>>16,pe+=ie>>>16,y[7]=nt=ie&65535|pe<<16,S[7]=ln=ce&65535|re<<16,yn+=128,f-=128}return f}function Vt(y,S,w){var f=new Int32Array(8),R=new Int32Array(8),Z=new Uint8Array(256),J,_e=w;for(f[0]=1779033703,f[1]=3144134277,f[2]=1013904242,f[3]=2773480762,f[4]=1359893119,f[5]=2600822924,f[6]=528734635,f[7]=1541459225,R[0]=4089235720,R[1]=2227873595,R[2]=4271175723,R[3]=1595750129,R[4]=2917565137,R[5]=725511199,R[6]=4215389547,R[7]=327033209,Ye(f,R,S,w),w%=128,J=0;J<w;J++)Z[J]=S[_e-w+J];for(Z[w]=128,w=256-128*(w<112?1:0),Z[w-9]=0,p(Z,w-8,_e/536870912|0,_e<<3),Ye(f,R,Z,w),J=0;J<8;J++)p(y,8*J,f[J],R[J]);return 0}function Xe(y,S){var w=e(),f=e(),R=e(),Z=e(),J=e(),_e=e(),Re=e(),qe=e(),Fe=e();Rt(w,y[1],y[0]),Rt(Fe,S[1],S[0]),Ke(w,w,Fe),ft(f,y[0],y[1]),ft(Fe,S[0],S[1]),Ke(f,f,Fe),Ke(R,y[3],S[3]),Ke(R,R,c),Ke(Z,y[2],S[2]),ft(Z,Z,Z),Rt(J,f,w),Rt(_e,Z,R),ft(Re,Z,R),ft(qe,f,w),Ke(y[0],J,_e),Ke(y[1],qe,Re),Ke(y[2],Re,_e),Ke(y[3],J,qe)}function Mt(y,S,w){var f;for(f=0;f<4;f++)Te(y[f],S[f],w)}function on(y,S){var w=e(),f=e(),R=e();ve(R,S[2]),Ke(w,S[0],R),Ke(f,S[1],R),oe(y,f),y[31]^=ke(w)<<7}function Jt(y,S,w){var f,R;for(se(y[0],r),se(y[1],o),se(y[2],o),se(y[3],r),R=255;R>=0;--R)f=w[R/8|0]>>(R&7)&1,Mt(y,S,f),Xe(S,y),Xe(y,y),Mt(y,S,f)}function D(y,S){var w=[e(),e(),e(),e()];se(w[0],u),se(w[1],h),se(w[2],o),Ke(w[3],u,h),Jt(y,w,S)}function M(y,S,w){var f=new Uint8Array(64),R=[e(),e(),e(),e()],Z;for(w||t(S,32),Vt(f,S,32),f[0]&=248,f[31]&=127,f[31]|=64,D(R,f),on(y,R),Z=0;Z<32;Z++)S[Z+32]=y[Z];return 0}var Q=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function me(y,S){var w,f,R,Z;for(f=63;f>=32;--f){for(w=0,R=f-32,Z=f-12;R<Z;++R)S[R]+=w-16*S[f]*Q[R-(f-32)],w=Math.floor((S[R]+128)/256),S[R]-=w*256;S[R]+=w,S[f]=0}for(w=0,R=0;R<32;R++)S[R]+=w-(S[31]>>4)*Q[R],w=S[R]>>8,S[R]&=255;for(R=0;R<32;R++)S[R]-=w*Q[R];for(f=0;f<32;f++)S[f+1]+=S[f]>>8,y[f]=S[f]&255}function we(y){var S=new Float64Array(64),w;for(w=0;w<64;w++)S[w]=y[w];for(w=0;w<64;w++)y[w]=0;me(y,S)}function de(y,S,w,f){var R=new Uint8Array(64),Z=new Uint8Array(64),J=new Uint8Array(64),_e,Re,qe=new Float64Array(64),Fe=[e(),e(),e(),e()];Vt(R,f,32),R[0]&=248,R[31]&=127,R[31]|=64;var Ft=w+64;for(_e=0;_e<w;_e++)y[64+_e]=S[_e];for(_e=0;_e<32;_e++)y[32+_e]=R[32+_e];for(Vt(J,y.subarray(32),w+32),we(J),D(Fe,J),on(y,Fe),_e=32;_e<64;_e++)y[_e]=f[_e];for(Vt(Z,y,w+64),we(Z),_e=0;_e<64;_e++)qe[_e]=0;for(_e=0;_e<32;_e++)qe[_e]=J[_e];for(_e=0;_e<32;_e++)for(Re=0;Re<32;Re++)qe[_e+Re]+=Z[_e]*R[Re];return me(y.subarray(32),qe),Ft}function tt(y,S){var w=e(),f=e(),R=e(),Z=e(),J=e(),_e=e(),Re=e();return se(y[2],o),Qe(y[1],S),bt(R,y[1]),Ke(Z,R,l),Rt(R,R,y[2]),ft(Z,y[2],Z),bt(J,Z),bt(_e,J),Ke(Re,_e,J),Ke(w,Re,R),Ke(w,w,Z),Ee(w,w),Ke(w,w,R),Ke(w,w,Z),Ke(w,w,Z),Ke(y[0],w,Z),bt(f,y[0]),Ke(f,f,Z),Ue(f,R)&&Ke(y[0],y[0],d),bt(f,y[0]),Ke(f,f,Z),Ue(f,R)?-1:(ke(y[0])===S[31]>>7&&Rt(y[0],r,y[0]),Ke(y[3],y[0],y[1]),0)}function Ie(y,S,w,f){var R,Z=new Uint8Array(32),J=new Uint8Array(64),_e=[e(),e(),e(),e()],Re=[e(),e(),e(),e()];if(w<64||tt(Re,f))return-1;for(R=0;R<w;R++)y[R]=S[R];for(R=0;R<32;R++)y[R+32]=f[R];if(Vt(J,y,w),we(J),Jt(_e,Re,J),D(Re,S.subarray(32)),Xe(_e,Re),on(Z,_e),w-=64,g(S,0,Z,0)){for(R=0;R<w;R++)y[R]=0;return-1}for(R=0;R<w;R++)y[R]=S[R+64];return w}var $e=32,Ze=24,Ae=32,De=16,st=32,Je=32,Le=32,gt=32,W=32,Ce=Ze,Pe=Ae,We=De,Se=64,ye=32,He=64,xt=32,Gt=64;n.lowlevel={crypto_core_hsalsa20:v,crypto_stream_xor:E,crypto_stream:H,crypto_stream_salsa20_xor:P,crypto_stream_salsa20:U,crypto_onetimeauth:V,crypto_onetimeauth_verify:K,crypto_verify_16:_,crypto_verify_32:g,crypto_secretbox:ne,crypto_secretbox_open:ae,crypto_scalarmult:Ve,crypto_scalarmult_base:ct,crypto_box_beforenm:Tt,crypto_box_afternm:xn,crypto_box:Zt,crypto_box_open:_t,crypto_box_keypair:et,crypto_hash:Vt,crypto_sign:de,crypto_sign_keypair:M,crypto_sign_open:Ie,crypto_secretbox_KEYBYTES:$e,crypto_secretbox_NONCEBYTES:Ze,crypto_secretbox_ZEROBYTES:Ae,crypto_secretbox_BOXZEROBYTES:De,crypto_scalarmult_BYTES:st,crypto_scalarmult_SCALARBYTES:Je,crypto_box_PUBLICKEYBYTES:Le,crypto_box_SECRETKEYBYTES:gt,crypto_box_BEFORENMBYTES:W,crypto_box_NONCEBYTES:Ce,crypto_box_ZEROBYTES:Pe,crypto_box_BOXZEROBYTES:We,crypto_sign_BYTES:Se,crypto_sign_PUBLICKEYBYTES:ye,crypto_sign_SECRETKEYBYTES:He,crypto_sign_SEEDBYTES:xt,crypto_hash_BYTES:Gt,gf:e,D:l,L:Q,pack25519:oe,unpack25519:Qe,M:Ke,A:ft,S:bt,Z:Rt,pow2523:Ee,add:Xe,set25519:se,modL:me,scalarmult:Jt,scalarbase:D};function Ot(y,S){if(y.length!==$e)throw new Error("bad key size");if(S.length!==Ze)throw new Error("bad nonce size")}function hi(y,S){if(y.length!==Le)throw new Error("bad public key size");if(S.length!==gt)throw new Error("bad secret key size")}function en(){for(var y=0;y<arguments.length;y++)if(!(arguments[y]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function eo(y){for(var S=0;S<y.length;S++)y[S]=0}n.randomBytes=function(y){var S=new Uint8Array(y);return t(S,y),S},n.secretbox=function(y,S,w){en(y,S,w),Ot(w,S);for(var f=new Uint8Array(Ae+y.length),R=new Uint8Array(f.length),Z=0;Z<y.length;Z++)f[Z+Ae]=y[Z];return ne(R,f,f.length,S,w),R.subarray(De)},n.secretbox.open=function(y,S,w){en(y,S,w),Ot(w,S);for(var f=new Uint8Array(De+y.length),R=new Uint8Array(f.length),Z=0;Z<y.length;Z++)f[Z+De]=y[Z];return f.length<32||ae(R,f,f.length,S,w)!==0?null:R.subarray(Ae)},n.secretbox.keyLength=$e,n.secretbox.nonceLength=Ze,n.secretbox.overheadLength=De,n.scalarMult=function(y,S){if(en(y,S),y.length!==Je)throw new Error("bad n size");if(S.length!==st)throw new Error("bad p size");var w=new Uint8Array(st);return Ve(w,y,S),w},n.scalarMult.base=function(y){if(en(y),y.length!==Je)throw new Error("bad n size");var S=new Uint8Array(st);return ct(S,y),S},n.scalarMult.scalarLength=Je,n.scalarMult.groupElementLength=st,n.box=function(y,S,w,f){var R=n.box.before(w,f);return n.secretbox(y,S,R)},n.box.before=function(y,S){en(y,S),hi(y,S);var w=new Uint8Array(W);return Tt(w,y,S),w},n.box.after=n.secretbox,n.box.open=function(y,S,w,f){var R=n.box.before(w,f);return n.secretbox.open(y,S,R)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var y=new Uint8Array(Le),S=new Uint8Array(gt);return et(y,S),{publicKey:y,secretKey:S}},n.box.keyPair.fromSecretKey=function(y){if(en(y),y.length!==gt)throw new Error("bad secret key size");var S=new Uint8Array(Le);return ct(S,y),{publicKey:S,secretKey:new Uint8Array(y)}},n.box.publicKeyLength=Le,n.box.secretKeyLength=gt,n.box.sharedKeyLength=W,n.box.nonceLength=Ce,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(y,S){if(en(y,S),S.length!==He)throw new Error("bad secret key size");var w=new Uint8Array(Se+y.length);return de(w,y,y.length,S),w},n.sign.open=function(y,S){if(en(y,S),S.length!==ye)throw new Error("bad public key size");var w=new Uint8Array(y.length),f=Ie(w,y,y.length,S);if(f<0)return null;for(var R=new Uint8Array(f),Z=0;Z<R.length;Z++)R[Z]=w[Z];return R},n.sign.detached=function(y,S){for(var w=n.sign(y,S),f=new Uint8Array(Se),R=0;R<f.length;R++)f[R]=w[R];return f},n.sign.detached.verify=function(y,S,w){if(en(y,S,w),S.length!==Se)throw new Error("bad signature size");if(w.length!==ye)throw new Error("bad public key size");var f=new Uint8Array(Se+y.length),R=new Uint8Array(Se+y.length),Z;for(Z=0;Z<Se;Z++)f[Z]=S[Z];for(Z=0;Z<y.length;Z++)f[Z+Se]=y[Z];return Ie(R,f,f.length,w)>=0},n.sign.keyPair=function(){var y=new Uint8Array(ye),S=new Uint8Array(He);return M(y,S),{publicKey:y,secretKey:S}},n.sign.keyPair.fromSecretKey=function(y){if(en(y),y.length!==He)throw new Error("bad secret key size");for(var S=new Uint8Array(ye),w=0;w<S.length;w++)S[w]=y[32+w];return{publicKey:S,secretKey:new Uint8Array(y)}},n.sign.keyPair.fromSeed=function(y){if(en(y),y.length!==xt)throw new Error("bad seed size");for(var S=new Uint8Array(ye),w=new Uint8Array(He),f=0;f<32;f++)w[f]=y[f];return M(S,w,!0),{publicKey:S,secretKey:w}},n.sign.publicKeyLength=ye,n.sign.secretKeyLength=He,n.sign.seedLength=xt,n.sign.signatureLength=Se,n.hash=function(y){en(y);var S=new Uint8Array(Gt);return Vt(S,y,y.length),S},n.hash.hashLength=Gt,n.verify=function(y,S){return en(y,S),y.length===0||S.length===0||y.length!==S.length?!1:x(y,0,S,0,y.length)===0},n.setPRNG=function(y){t=y},(function(){var y=typeof self<"u"?self.crypto||self.msCrypto:null;if(y&&y.getRandomValues){var S=65536;n.setPRNG(function(w,f){var R,Z=new Uint8Array(f);for(R=0;R<f;R+=S)y.getRandomValues(Z.subarray(R,R+Math.min(f-R,S)));for(R=0;R<f;R++)w[R]=Z[R];eo(Z)})}else typeof Xu<"u"&&(y=tp(),y&&y.randomBytes&&n.setPRNG(function(w,f){var R,Z=y.randomBytes(f);for(R=0;R<f;R++)w[R]=Z[R];eo(Z)}))})()})(typeof oc<"u"&&oc.exports?oc.exports:self.nacl=self.nacl||{})});var Af=0,ah=1,Rf=2;var lh=1,Cf=2,Ci=3,Hi=0,Cn=1,Vn=2,Wi=0,ys=1,Oo=2,ch=3,hh=4,If=5,Qi=100,Pf=101,Lf=102,Df=103,Uf=104,Nf=200,Ff=201,Of=202,Bf=203,La=204,Da=205,kf=206,zf=207,Hf=208,Vf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,il=0,sl=1,rl=2,_s=3,ol=4,al=5,ll=6,cl=7,hl=0,$f=1,Zf=2,gi=0,Jf=1,Kf=2,jf=3,Qf=4,ed=5,td=6,nd=7;var uh=300,Is=301,Ps=302,ul=303,fl=304,Bo=306,fr=1e3,Si=1001,dr=1002,Tn=1003,dl=1004;var Ls=1005;var An=1006,Ar=1007;var Ii=1008;var xi=1009,fh=1010,dh=1011,Rr=1012,pl=1013,ss=1014,yi=1015,Cr=1016,ml=1017,gl=1018,Ir=1020,ph=35902,mh=35899,gh=1021,xh=1022,$n=1023,pr=1026,Pr=1027,xl=1028,yl=1029,yh=1030,_l=1031;var vl=1033,ko=33776,zo=33777,Ho=33778,Vo=33779,bl=35840,Ml=35841,wl=35842,Sl=35843,El=36196,Tl=37492,Al=37496,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,Xl=36283,ql=36284,Yl=36285,$l=36286;var vs=2300,mr=2301,Pa=2302,jc=2400,Qc=2401,eh=2402;var id=3200,sd=3201;var Zl=0,rd=1,_i="",hn="srgb",bs="srgb-linear",fo="linear",Yt="srgb";var xs=7680;var th=519,od=512,ad=513,ld=514,_h=515,cd=516,hd=517,ud=518,fd=519,Ua=35044;var vh="300 es",mi=2e3,po=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,hr=Math.PI/180,gr=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function bh(n,e){return(n%e+e)%e}function lm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cm(n,e,t){return n!==e?(t-n)/(e-n):0}function uo(n,e,t){return(1-t)*n+t*e}function hm(n,e,t,i){return uo(n,e,1-Math.exp(-t*i))}function um(n,e=1){return e-Math.abs(bh(n,e*2)-e)}function fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mm(n,e){return n+Math.random()*(e-n)}function gm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&($u=n);let e=$u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(n){return n*hr}function _m(n){return n*gr}function vm(n){return(n&n-1)===0&&n!==0}function bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Go={DEG2RAD:hr,RAD2DEG:gr,generateUUID:ki,clamp:Lt,euclideanModulo:bh,mapLinear:lm,inverseLerp:cm,lerp:uo,damp:hm,pingpong:um,smoothstep:fm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:ym,radToDeg:_m,isPowerOfTwo:vm,ceilPowerOfTwo:bm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:wm,normalize:qt,denormalize:pi},mt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==x){let g=1-a,m=l*d+c*p+u*x+h*_,A=m>=0?1:-1,I=1-m*m;if(I>Number.EPSILON){let C=Math.sqrt(I),P=Math.atan2(C,m*A);g=Math.sin(g*P)/C,a=Math.sin(a*P)/C}let v=a*A;if(l=l*g+d*v,c=c*g+p*v,u=u*g+x*v,h=h*g+_*v,g===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-a*p,e[t+2]=c*x+u*p+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new G,Zu=new Nn,vt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],_=s[0],g=s[3],m=s[6],A=s[1],I=s[4],v=s[7],C=s[2],P=s[5],U=s[8];return r[0]=o*_+a*A+l*C,r[3]=o*g+a*I+l*P,r[6]=o*m+a*v+l*U,r[1]=c*_+u*A+h*C,r[4]=c*g+u*I+h*P,r[7]=c*m+u*v+h*U,r[2]=d*_+p*A+x*C,r[5]=d*g+p*I+x*P,r[8]=d*m+p*v+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,x=t*h+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new vt;function Mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dd(){let n=mo("canvas");return n.style.display="block",n}var Ju={};function xr(n){n in Ju||(Ju[n]=!0,console.warn(n))}function pd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ku=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Yt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Yt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var kt=Sm();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ys,yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ys===void 0&&(Ys=mo("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Em=0,es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,Ic=new G,Fn=class n extends Vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,s=Si,r=An,o=Ii,a=$n,l=xi,c=n.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ki(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=uh;Fn.DEFAULT_ANISOTROPY=1;var Kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,v=(p+1)/2,C=(m+1)/2,P=(u+d)/4,U=(h+_)/4,H=(x+g)/4;return I>v&&I>C?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=P/i,r=U/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=H/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=U/r,s=H/r),this.set(i,s,r,t),this}let A=Math.sqrt((g-x)*(g-x)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(h-_)/A,this.z=(d-u)/A,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Na{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},go=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),ia.subVectors(this.max,to),$s.subVectors(e.a,to),Zs.subVectors(e.b,to),Js.subVectors(e.c,to),Yi.subVectors(Zs,$s),$i.subVectors(Js,Zs),ds.subVectors($s,Js);let t=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ds.z,ds.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ds.z,0,-ds.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ds.y,ds.x,0];return!Pc(t,$s,Zs,Js,ia)||(t=[1,0,0,0,1,0,0,0,1],!Pc(t,$s,Zs,Js,ia))?!1:(sa.crossVectors(Yi,$i),t=[sa.x,sa.y,sa.z],Pc(t,$s,Zs,Js,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new G,new G,new G,new G,new G,new G,new G,new G],ui=new G,na=new Hn,$s=new G,Zs=new G,Js=new G,Yi=new G,$i=new G,ds=new G,to=new G,ia=new G,sa=new G,ps=new G;function Pc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Am=new Hn,no=new G,Lc=new G,Ti=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Lc)),this.expandByPoint(no.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ni=new G,Dc=new G,ra=new G,Zi=new G,Uc=new G,oa=new G,Nc=new G,Ms=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=Zi.dot(this.direction),l=-Zi.dot(ra),c=Zi.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(ra,d),p}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){Uc.subVectors(t,e),oa.subVectors(i,e),Nc.crossVectors(Uc,oa);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(oa.crossVectors(Zi,oa));if(l<0)return null;let c=a*this.direction.dot(Uc.cross(Zi));if(c<0||l+c>o)return null;let u=-a*Zi.dot(Nc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,p,x,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,p,x,_,g)}set(e,t,i,s,r,o,a,l,c,u,h,d,p,x,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,x=c*u,_=c*h;t[0]=d+_*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,x=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ji.crossVectors(i,Qn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ji.crossVectors(i,Qn)),Ji.normalize(),aa.crossVectors(Qn,Ji),s[0]=Ji.x,s[4]=aa.x,s[8]=Qn.x,s[1]=Ji.y,s[5]=aa.y,s[9]=Qn.y,s[2]=Ji.z,s[6]=aa.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],_=i[6],g=i[10],m=i[14],A=i[3],I=i[7],v=i[11],C=i[15],P=s[0],U=s[4],H=s[8],E=s[12],T=s[1],V=s[5],K=s[9],ne=s[13],ae=s[2],se=s[6],fe=s[10],Te=s[14],oe=s[3],Ue=s[7],ke=s[11],Qe=s[15];return r[0]=o*P+a*T+l*ae+c*oe,r[4]=o*U+a*V+l*se+c*Ue,r[8]=o*H+a*K+l*fe+c*ke,r[12]=o*E+a*ne+l*Te+c*Qe,r[1]=u*P+h*T+d*ae+p*oe,r[5]=u*U+h*V+d*se+p*Ue,r[9]=u*H+h*K+d*fe+p*ke,r[13]=u*E+h*ne+d*Te+p*Qe,r[2]=x*P+_*T+g*ae+m*oe,r[6]=x*U+_*V+g*se+m*Ue,r[10]=x*H+_*K+g*fe+m*ke,r[14]=x*E+_*ne+g*Te+m*Qe,r[3]=A*P+I*T+v*ae+C*oe,r[7]=A*U+I*V+v*se+C*Ue,r[11]=A*H+I*K+v*fe+C*ke,r[15]=A*E+I*ne+v*Te+C*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],_=e[7],g=e[11],m=e[15];return x*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*p-i*l*p)+_*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+g*(+t*c*h-t*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+m*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],_=e[13],g=e[14],m=e[15],A=h*g*c-_*d*c+_*l*p-a*g*p-h*l*m+a*d*m,I=x*d*c-u*g*c-x*l*p+o*g*p+u*l*m-o*d*m,v=u*_*c-x*h*c+x*a*p-o*_*p-u*a*m+o*h*m,C=x*h*l-u*_*l-x*a*d+o*_*d+u*a*g-o*h*g,P=t*A+i*I+s*v+r*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=A*U,e[1]=(_*d*r-h*g*r-_*s*p+i*g*p+h*s*m-i*d*m)*U,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*m+i*l*m)*U,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*p-i*l*p)*U,e[4]=I*U,e[5]=(u*g*r-x*d*r+x*s*p-t*g*p-u*s*m+t*d*m)*U,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*m-t*l*m)*U,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*p+t*l*p)*U,e[8]=v*U,e[9]=(x*h*r-u*_*r-x*i*p+t*_*p+u*i*m-t*h*m)*U,e[10]=(o*_*r-x*a*r+x*i*c-t*_*c-o*i*m+t*a*m)*U,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*p-t*a*p)*U,e[12]=C*U,e[13]=(u*_*s-x*h*s+x*i*d-t*_*d-u*i*g+t*h*g)*U,e[14]=(x*a*s-o*_*s-x*i*l+t*_*l+o*i*g-t*a*g)*U,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,x=r*h,_=o*u,g=o*h,m=a*h,A=l*c,I=l*u,v=l*h,C=i.x,P=i.y,U=i.z;return s[0]=(1-(_+m))*C,s[1]=(p+v)*C,s[2]=(x-I)*C,s[3]=0,s[4]=(p-v)*P,s[5]=(1-(d+m))*P,s[6]=(g+A)*P,s[7]=0,s[8]=(x+I)*U,s[9]=(g-A)*U,s[10]=(1-(d+_))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let c=1/r,u=1/o,h=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===mi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===mi)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ks=new G,fi=new Dt,Rm=new G(0,0,0),Cm=new G(1,1,1),Ji=new G,aa=new G,Qn=new G,Qu=new Dt,ef=new Nn,Xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,tf=new G,js=new Nn,Fi=new Dt,la=new G,io=new G,Pm=new G,Lm=new Nn,nf=new G(1,0,0),sf=new G(0,1,0),rf=new G(0,0,1),of={type:"added"},Dm={type:"removed"},Qs={type:"childadded",child:null},Fc={type:"childremoved",child:null},vn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Xn,i=new Nn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new vt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?la.copy(e):la.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(io,la,this.up):Fi.lookAt(la,io,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Fi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vn.DEFAULT_UP=new G(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new G,Oi=new G,Oc=new G,Bi=new G,er=new G,tr=new G,af=new G,Bc=new G,kc=new G,zc=new G,Hc=new Kt,Vc=new Kt,Gc=new Kt,wi=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Oi.subVectors(i,t),Oc.subVectors(e,t);let o=di.dot(di),a=di.dot(Oi),l=di.dot(Oc),c=Oi.dot(Oi),u=Oi.dot(Oc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Hc.setScalar(0),Vc.setScalar(0),Gc.setScalar(0),Hc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,i),Gc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Gc,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Oi.subVectors(e,t),di.cross(Oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),di.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,i),tr.subVectors(r,i),Bc.subVectors(e,i);let l=er.dot(Bc),c=tr.dot(Bc);if(l<=0&&c<=0)return t.copy(i);kc.subVectors(e,s);let u=er.dot(kc),h=tr.dot(kc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(er,o);zc.subVectors(e,r);let p=er.dot(zc),x=tr.dot(zc);if(x>=0&&p<=x)return t.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(tr,a);let g=u*x-p*h;if(g<=0&&h-u>=0&&p-x>=0)return af.subVectors(r,s),a=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(af,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Wc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var lt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=kt.workingColorSpace){if(e=bh(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wc(o,r,e+1/3),this.g=Wc(o,r,e),this.b=Wc(o,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return kt.workingToColorSpace(Un.copy(this),e),Math.round(Lt(Un.r*255,0,255))*65536+Math.round(Lt(Un.g*255,0,255))*256+Math.round(Lt(Un.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=hn){kt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(ca);let i=uo(Ki.h,ca.h,t),s=uo(Ki.s,ca.s,t),r=uo(Ki.l,ca.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new lt;lt.NAMES=md;var Um=0,ai=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ys,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new G,ha=new mt,Nm=0,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ua,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ua&&(e.usage=this.usage),e}};var xo=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yo=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fm=0,oi=new Dt,Xc=new vn,nr=new G,ei=new Hn,so=new Hn,Sn=new G,nn=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?yo:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new vt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ei.min,so.min),ei.expandByPoint(Sn),Sn.addVectors(ei.max,so.max),ei.expandByPoint(Sn)):(ei.expandByPoint(so.min),ei.expandByPoint(so.max))}ei.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Sn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),Sn.add(nr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let H=0;H<i.count;H++)a[H]=new G,l[H]=new G;let c=new G,u=new G,h=new G,d=new mt,p=new mt,x=new mt,_=new G,g=new G;function m(H,E,T){c.fromBufferAttribute(i,H),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(c),h.sub(c),p.sub(d),x.sub(d);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(V),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(V),a[H].add(_),a[E].add(_),a[T].add(_),l[H].add(g),l[E].add(g),l[T].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let H=0,E=A.length;H<E;++H){let T=A[H],V=T.start,K=T.count;for(let ne=V,ae=V+K;ne<ae;ne+=3)m(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let I=new G,v=new G,C=new G,P=new G;function U(H){C.fromBufferAttribute(s,H),P.copy(C);let E=a[H];I.copy(E),I.sub(C.multiplyScalar(C.dot(E))).normalize(),v.crossVectors(P,E);let V=v.dot(l[H])<0?-1:1;o.setXYZW(H,I.x,I.y,I.z,V)}for(let H=0,E=A.length;H<E;++H){let T=A[H],V=T.start,K=T.count;for(let ne=V,ae=V+K;ne<ae;ne+=3)U(e.getX(ne+0)),U(e.getX(ne+1)),U(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let m=0;m<u;m++)d[x++]=c[p++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lf=new Dt,ms=new Ms,ua=new Ti,cf=new G,fa=new G,da=new G,pa=new G,qc=new G,ma=new G,hf=new G,ga=new G,Ut=class extends vn{constructor(e=new nn,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(qc.fromBufferAttribute(h,e),o?ma.addScaledVector(qc,u):ma.addScaledVector(qc.sub(t),u))}t.add(ma)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(ua.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ua,cf)===null||ms.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(r).invert(),ms.copy(e.ray).applyMatrix4(lf),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=o[g.materialIndex],A=Math.max(g.start,p.start),I=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,C=I;v<C;v+=3){let P=a.getX(v),U=a.getX(v+1),H=a.getX(v+2);s=xa(this,m,e,i,c,u,h,P,U,H),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let A=a.getX(g),I=a.getX(g+1),v=a.getX(g+2);s=xa(this,o,e,i,c,u,h,A,I,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=o[g.materialIndex],A=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,C=I;v<C;v+=3){let P=v,U=v+1,H=v+2;s=xa(this,m,e,i,c,u,h,P,U,H),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let A=g,I=g+1,v=g+2;s=xa(this,o,e,i,c,u,h,A,I,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Om(n,e,t,i,s,r,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;ga.copy(a),ga.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:n}}function xa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,fa),n.getVertexPosition(l,da),n.getVertexPosition(c,pa);let u=Om(n,e,t,i,fa,da,pa,hf);if(u){let h=new G;wi.getBarycoord(hf,fa,da,pa,h),s&&(u.uv=wi.getInterpolatedAttribute(s,a,l,c,h,new mt)),r&&(u.uv1=wi.getInterpolatedAttribute(r,a,l,c,h,new mt)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};wi.getNormal(fa,da,pa,d.normal),u.face=d,u.barycoord=h}return u}var Ai=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function x(_,g,m,A,I,v,C,P,U,H,E){let T=v/U,V=C/H,K=v/2,ne=C/2,ae=P/2,se=U+1,fe=H+1,Te=0,oe=0,Ue=new G;for(let ke=0;ke<fe;ke++){let Qe=ke*V-ne;for(let ft=0;ft<se;ft++){let Rt=ft*T-K;Ue[_]=Rt*A,Ue[g]=Qe*I,Ue[m]=ae,c.push(Ue.x,Ue.y,Ue.z),Ue[_]=0,Ue[g]=0,Ue[m]=P>0?1:-1,u.push(Ue.x,Ue.y,Ue.z),h.push(ft/U),h.push(1-ke/H),Te+=1}}for(let ke=0;ke<H;ke++)for(let Qe=0;Qe<U;Qe++){let ft=d+Qe+se*ke,Rt=d+Qe+se*(ke+1),Ke=d+(Qe+1)+se*(ke+1),bt=d+(Qe+1)+se*ke;l.push(ft,Rt,bt),l.push(Rt,Ke,bt),oe+=6}a.addGroup(p,oe,E),p+=oe,d+=Te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function Bm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var gd={clone:Ds,merge:On},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_o=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new G,uf=new mt,ff=new mt,En=class extends _o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,uf,ff),t.subVectors(ff,uf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Oa=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new En(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new En(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new En(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new En(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new En(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},vo=class extends Fn{constructor(e=[],t=Is,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ai(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=An),new Oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},_n=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var bo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ri=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new G,Mo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},br=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rr,ro=new G,or=new G,ar=new G,lr=new mt,oo=new mt,xd=new Dt,ya=new G,ao=new G,_a=new G,df=new mt,Yc=new mt,pf=new mt,wo=class extends vn{constructor(e=new br){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ka(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Mo(i,3,0,!1)),rr.setAttribute("uv",new Mo(i,2,3,!1))}this.geometry=rr,this.material=e,this.center=new mt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),xd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;va(ya.set(-.5,-.5,0),ar,o,or,s,r),va(ao.set(.5,-.5,0),ar,o,or,s,r),va(_a.set(.5,.5,0),ar,o,or,s,r),df.set(0,0),Yc.set(1,0),pf.set(1,1);let a=e.ray.intersectTriangle(ya,ao,_a,!1,ro);if(a===null&&(va(ao.set(-.5,.5,0),ar,o,or,s,r),Yc.set(0,1),a=e.ray.intersectTriangle(ya,_a,ao,!1,ro),a===null))return;let l=e.ray.origin.distanceTo(ro);l<e.near||l>e.far||t.push({distance:l,point:ro.clone(),uv:wi.getInterpolation(ro,ya,ao,_a,df,Yc,pf,new mt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function va(n,e,t,i,s,r){lr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(oo.x=r*lr.x-s*lr.y,oo.y=s*lr.x+r*lr.y):oo.copy(lr),n.copy(e),n.x+=oo.x,n.y+=oo.y,n.applyMatrix4(xd)}var za=class extends Fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Tn,u=Tn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var So=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Dt,mf=new Dt,ba=[],gf=new Hn,Vm=new Dt,lo=new Ut,co=new Ti,ws=class extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),gf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),co.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),mf.multiplyMatrices(i,cr),lo.matrixWorld=mf,lo.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(s*this.count),s,this.count,xl,yi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$c=new G,Gm=new G,Wm=new vt,Mi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wm.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Ti,Xm=new mt(.5,.5),Ma=new G,Mr=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],_=r[9],g=r[10],m=r[11],A=r[12],I=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-o,p-u,m-x,C-A).normalize(),s[1].setComponents(c+o,p+u,m+x,C+A).normalize(),s[2].setComponents(c+a,p+h,m+_,C+I).normalize(),s[3].setComponents(c-a,p-h,m-_,C-I).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,p-d,m-g,C-v).normalize();else if(s[4].setComponents(c-l,p-d,m-g,C-v).normalize(),t===mi)s[5].setComponents(c+l,p+d,m+g,C+v).normalize();else if(t===po)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Xm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wr=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new G,Va=new G,xf=new Dt,ho=new Ms,wa=new Ti,Zc=new G,yf=new G,Ga=class extends vn{constructor(e=new nn,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ha.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ha.distanceTo(Va);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;xf.copy(s).invert(),ho.copy(e.ray).applyMatrix4(xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){let m=u.getX(_),A=u.getX(_+1),I=Sa(this,e,ho,l,m,A,_);I&&t.push(I)}if(this.isLineLoop){let _=u.getX(x-1),g=u.getX(p),m=Sa(this,e,ho,l,_,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){let m=Sa(this,e,ho,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Sa(this,e,ho,l,x-1,p,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Va.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Va,Zc,yf)>i)return;Zc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zc);if(!(c<e.near||c>e.far))return{distance:c,point:yf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var _f=new G,vf=new G,Eo=class extends Ga{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_f.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_f.distanceTo(vf);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new Dt,nh=new Ms,Ea=new Ti,Ta=new G,To=class extends vn{constructor(e=new nn,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;bf.copy(s).invert(),nh.copy(e.ray).applyMatrix4(bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,_=p;x<_;x++){let g=c.getX(x);Ta.fromBufferAttribute(h,g),Mf(Ta,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,_=p;x<_;x++)Ta.fromBufferAttribute(h,x),Mf(Ta,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mf(n,e,t,i,s,r,o){let a=nh.distanceSqToPoint(n);if(a<t){let l=new G;nh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ss=class extends Fn{constructor(e,t,i,s,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Gi=class extends Fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends Fn{constructor(e,t,i=ss,s,r,o,a=Tn,l=Tn,c,u=pr,h=1){if(u!==pr&&u!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Es=class n extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,u=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Er=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],x=0,_=[],g=i/2,m=0;A(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function A(){let v=new G,C=new G,P=0,U=(t-e)/i;for(let H=0;H<=r;H++){let E=[],T=H/r,V=T*(t-e)+e;for(let K=0;K<=s;K++){let ne=K/s,ae=ne*l+a,se=Math.sin(ae),fe=Math.cos(ae);C.x=V*se,C.y=-T*i+g,C.z=V*fe,h.push(C.x,C.y,C.z),v.set(se,U,fe).normalize(),d.push(v.x,v.y,v.z),p.push(ne,1-T),E.push(x++)}_.push(E)}for(let H=0;H<s;H++)for(let E=0;E<r;E++){let T=_[E][H],V=_[E+1][H],K=_[E+1][H+1],ne=_[E][H+1];(e>0||E!==0)&&(u.push(T,V,ne),P+=3),(t>0||E!==r-1)&&(u.push(V,K,ne),P+=3)}c.addGroup(m,P,0),m+=P}function I(v){let C=x,P=new mt,U=new G,H=0,E=v===!0?e:t,T=v===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),x++;let V=x;for(let K=0;K<=s;K++){let ae=K/s*l+a,se=Math.cos(ae),fe=Math.sin(ae);U.x=E*fe,U.y=g*T,U.z=E*se,h.push(U.x,U.y,U.z),d.push(0,T,0),P.x=se*.5+.5,P.y=fe*.5*T+.5,p.push(P.x,P.y),x++}for(let K=0;K<s;K++){let ne=C+K,ae=V+K;v===!0?u.push(ae,ae+1,ne):u.push(ae+1,ae,ne),H+=3}c.addGroup(m,H,v===!0?1:2),m+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Co=class n extends Er{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wa=class n extends nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let I=new G,v=new G,C=new G;for(let P=0;P<t.length;P+=3)p(t[P+0],I),p(t[P+1],v),p(t[P+2],C),l(I,v,C,A)}function l(A,I,v,C){let P=C+1,U=[];for(let H=0;H<=P;H++){U[H]=[];let E=A.clone().lerp(v,H/P),T=I.clone().lerp(v,H/P),V=P-H;for(let K=0;K<=V;K++)K===0&&H===P?U[H][K]=E:U[H][K]=E.clone().lerp(T,K/V)}for(let H=0;H<P;H++)for(let E=0;E<2*(P-H)-1;E++){let T=Math.floor(E/2);E%2===0?(d(U[H][T+1]),d(U[H+1][T]),d(U[H][T])):(d(U[H][T+1]),d(U[H+1][T+1]),d(U[H+1][T]))}}function c(A){let I=new G;for(let v=0;v<r.length;v+=3)I.x=r[v+0],I.y=r[v+1],I.z=r[v+2],I.normalize().multiplyScalar(A),r[v+0]=I.x,r[v+1]=I.y,r[v+2]=I.z}function u(){let A=new G;for(let I=0;I<r.length;I+=3){A.x=r[I+0],A.y=r[I+1],A.z=r[I+2];let v=g(A)/2/Math.PI+.5,C=m(A)/Math.PI+.5;o.push(v,1-C)}x(),h()}function h(){for(let A=0;A<o.length;A+=6){let I=o[A+0],v=o[A+2],C=o[A+4],P=Math.max(I,v,C),U=Math.min(I,v,C);P>.9&&U<.1&&(I<.2&&(o[A+0]+=1),v<.2&&(o[A+2]+=1),C<.2&&(o[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function p(A,I){let v=A*3;I.x=e[v+0],I.y=e[v+1],I.z=e[v+2]}function x(){let A=new G,I=new G,v=new G,C=new G,P=new mt,U=new mt,H=new mt;for(let E=0,T=0;E<r.length;E+=9,T+=6){A.set(r[E+0],r[E+1],r[E+2]),I.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),P.set(o[T+0],o[T+1]),U.set(o[T+2],o[T+3]),H.set(o[T+4],o[T+5]),C.copy(A).add(I).add(v).divideScalar(3);let V=g(C);_(P,T+0,A,V),_(U,T+2,I,V),_(H,T+4,v,V)}}function _(A,I,v,C){C<0&&A.x===1&&(o[I]=A.x-1),v.x===0&&v.z===0&&(o[I]=C/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Aa=new G,Ra=new G,Jc=new G,Ca=new wi,Io=class extends nn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(hr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:_,b:g,c:m}=Ca;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Ca.getNormal(Jc),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let A=0;A<3;A++){let I=(A+1)%3,v=h[A],C=h[I],P=Ca[u[A]],U=Ca[u[I]],H=`${v}_${C}`,E=`${C}_${v}`;E in d&&d[E]?(Jc.dot(d[E].normal)<=r&&(p.push(P.x,P.y,P.z),p.push(U.x,U.y,U.z)),d[E]=null):H in d||(d[H]={index0:c[A],index1:c[I],normal:Jc.clone()})}}for(let x in d)if(d[x]){let{index0:_,index1:g}=d[x];Aa.fromBufferAttribute(a,_),Ra.fromBufferAttribute(a,g),p.push(Aa.x,Aa.y,Aa.z),p.push(Ra.x,Ra.y,Ra.z)}this.setAttribute("position",new Ct(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Po=class n extends Wa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yn=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],x=[],_=[],g=[];for(let m=0;m<u;m++){let A=m*d-o;for(let I=0;I<c;I++){let v=I*h-r;x.push(v,-A,0),_.push(0,0,1),g.push(I/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){let I=A+c*m,v=A+c*(m+1),C=A+1+c*(m+1),P=A+1+c*m;p.push(I,v,P),p.push(v,C,P)}this.setIndex(p),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Tr=class n extends nn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,p=new G,x=new mt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let A=m+g,I=A,v=A+i+1,C=A+i+2,P=A+1;a.push(I,v,P),a.push(v,C,P)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Lo=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,d=new G,p=[],x=[],_=[],g=[];for(let m=0;m<=i;m++){let A=[],I=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let P=C/t;h.x=-e*Math.cos(s+P*r)*Math.sin(o+I*a),h.y=e*Math.cos(o+I*a),h.z=e*Math.sin(s+P*r)*Math.sin(o+I*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(P+v,1-I),A.push(c++)}u.push(A)}for(let m=0;m<i;m++)for(let A=0;A<t;A++){let I=u[m][A+1],v=u[m][A],C=u[m+1][A],P=u[m+1][A+1];(m!==0||o>0)&&p.push(I,v,P),(m!==i-1||l<Math.PI)&&p.push(v,C,P)}this.setIndex(p),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ts=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var As=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends As{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,a=2*t-i;break;case eh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=e,l=2*i-t;break;case eh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),_=x*x,g=_*x,m=-d*g+2*d*_-d*x,A=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,I=(-1-p)*g+(1.5+p)*_+.5*x,v=p*g-p*_;for(let C=0;C!==a;++C)r[C]=m*o[u+C]+A*o[c+C]+I*o[l+C]+v*o[h+C];return r}},$a=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Za=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,p=h+i;for(let x=0;x!==i;++x){let _=t[h+x];if(_!==t[d+x]||_!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=mr;var ns=class extends ti{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=vs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Do=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends ti{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=vs;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Qa.prototype.ValueTypeName="vector";var el=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yd=new el,tl=class{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rs=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new Dt,wf=new G,Sf=new G,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var No=class extends _o{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends ih{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sh="\\[\\]\\.:\\/",Ym=new RegExp("["+Sh+"]","g"),Eh="[^"+Sh+"]",$m="[^"+Sh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Jm=/(WCOD+)?/.source.replace("WCOD",$m),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Qm=new RegExp("^"+Zm+Jm+Km+jm+"$"),e0=["material","materials","bones","map"],rh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=rh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);var Ef=new Dt,Fo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ms(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(Tf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,i,t);return i.sort(Tf),i}};function Tf(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}function Th(n,e,t,i){let s=t0(i);switch(t){case gh:return n*e;case xl:return n*e/s.components*s.byteLength;case yl:return n*e/s.components*s.byteLength;case yh:return n*e*2/s.components*s.byteLength;case _l:return n*e*2/s.components*s.byteLength;case xh:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case vl:return n*e*4/s.components*s.byteLength;case ko:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case bl:case wl:return Math.max(n,8)*Math.max(e,8)/2;case El:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(n){switch(n){case xi:case fh:return{byteLength:1,components:1};case Rr:case dh:case Cr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ss:case pl:case yi:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,g0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,x0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,T0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,R0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Z0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ng=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ux=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ax=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ux=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:b0,color_fragment:M0,color_pars_fragment:w0,color_pars_vertex:S0,color_vertex:E0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:I0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:H0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:$0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:yg,morphtarget_vertex:_g,normal_fragment_begin:vg,normal_fragment_maps:bg,normal_pars_fragment:Mg,normal_pars_vertex:wg,normal_vertex:Sg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:$g,tonemapping_pars_fragment:Zg,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:yx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:bx,meshnormal_vert:Mx,meshnormal_frag:wx,meshphong_vert:Sx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Nx},Ne={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Pi={basic:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:On([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:On([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:On([Ne.points,Ne.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:On([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:On([Ne.common,Ne.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:On([Ne.sprite,Ne.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:On([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:On([Ne.lights,Ne.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Pi.physical={uniforms:On([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Jl={r:0,b:0,g:0},Us=new Xn,Fx=new Dt;function Ox(n,e,t,i,s,r,o){let a=new lt(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function x(I){let v=I.isScene===!0?I.background:null;return v&&v.isTexture&&(v=(I.backgroundBlurriness>0?t:e).get(v)),v}function _(I){let v=!1,C=x(I);C===null?m(a,l):C&&C.isColor&&(m(C,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(I,v){let C=x(v);C&&(C.isCubeTexture||C.mapping===Bo)?(u===void 0&&(u=new Ut(new Ai(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ds(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,U,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(v.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Us)),u.material.toneMapped=kt.getTransfer(C.colorSpace)!==Yt,(h!==C||d!==C.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,p=n.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ut(new Yn(2,2),new qn({name:"BackgroundMaterial",uniforms:Ds(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=kt.getTransfer(C.colorSpace)!==Yt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,p=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function m(I,v){I.getRGB(Jl,wh(n)),i.buffers.color.setClear(Jl.r,Jl.g,Jl.b,v,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,v=1){a.set(I),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,m(a,l)},render:_,addToRenderList:g,dispose:A}}function Bx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(T,V,K,ne,ae){let se=!1,fe=h(ne,K,V);r!==fe&&(r=fe,c(r.object)),se=p(T,ne,K,ae),se&&x(T,ne,K,ae),ae!==null&&e.update(ae,n.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,v(T,V,K,ne),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,V,K){let ne=K.wireframe===!0,ae=i[T.id];ae===void 0&&(ae={},i[T.id]=ae);let se=ae[V.id];se===void 0&&(se={},ae[V.id]=se);let fe=se[ne];return fe===void 0&&(fe=d(l()),se[ne]=fe),fe}function d(T){let V=[],K=[],ne=[];for(let ae=0;ae<t;ae++)V[ae]=0,K[ae]=0,ne[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:ne,object:T,attributes:{},index:null}}function p(T,V,K,ne){let ae=r.attributes,se=V.attributes,fe=0,Te=K.getAttributes();for(let oe in Te)if(Te[oe].location>=0){let ke=ae[oe],Qe=se[oe];if(Qe===void 0&&(oe==="instanceMatrix"&&T.instanceMatrix&&(Qe=T.instanceMatrix),oe==="instanceColor"&&T.instanceColor&&(Qe=T.instanceColor)),ke===void 0||ke.attribute!==Qe||Qe&&ke.data!==Qe.data)return!0;fe++}return r.attributesNum!==fe||r.index!==ne}function x(T,V,K,ne){let ae={},se=V.attributes,fe=0,Te=K.getAttributes();for(let oe in Te)if(Te[oe].location>=0){let ke=se[oe];ke===void 0&&(oe==="instanceMatrix"&&T.instanceMatrix&&(ke=T.instanceMatrix),oe==="instanceColor"&&T.instanceColor&&(ke=T.instanceColor));let Qe={};Qe.attribute=ke,ke&&ke.data&&(Qe.data=ke.data),ae[oe]=Qe,fe++}r.attributes=ae,r.attributesNum=fe,r.index=ne}function _(){let T=r.newAttributes;for(let V=0,K=T.length;V<K;V++)T[V]=0}function g(T){m(T,0)}function m(T,V){let K=r.newAttributes,ne=r.enabledAttributes,ae=r.attributeDivisors;K[T]=1,ne[T]===0&&(n.enableVertexAttribArray(T),ne[T]=1),ae[T]!==V&&(n.vertexAttribDivisor(T,V),ae[T]=V)}function A(){let T=r.newAttributes,V=r.enabledAttributes;for(let K=0,ne=V.length;K<ne;K++)V[K]!==T[K]&&(n.disableVertexAttribArray(K),V[K]=0)}function I(T,V,K,ne,ae,se,fe){fe===!0?n.vertexAttribIPointer(T,V,K,ae,se):n.vertexAttribPointer(T,V,K,ne,ae,se)}function v(T,V,K,ne){_();let ae=ne.attributes,se=K.getAttributes(),fe=V.defaultAttributeValues;for(let Te in se){let oe=se[Te];if(oe.location>=0){let Ue=ae[Te];if(Ue===void 0&&(Te==="instanceMatrix"&&T.instanceMatrix&&(Ue=T.instanceMatrix),Te==="instanceColor"&&T.instanceColor&&(Ue=T.instanceColor)),Ue!==void 0){let ke=Ue.normalized,Qe=Ue.itemSize,ft=e.get(Ue);if(ft===void 0)continue;let Rt=ft.buffer,Ke=ft.type,bt=ft.bytesPerElement,ve=Ke===n.INT||Ke===n.UNSIGNED_INT||Ue.gpuType===pl;if(Ue.isInterleavedBufferAttribute){let Ee=Ue.data,Ve=Ee.stride,ct=Ue.offset;if(Ee.isInstancedInterleavedBuffer){for(let et=0;et<oe.locationSize;et++)m(oe.location+et,Ee.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let et=0;et<oe.locationSize;et++)g(oe.location+et);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let et=0;et<oe.locationSize;et++)I(oe.location+et,Qe/oe.locationSize,Ke,ke,Ve*bt,(ct+Qe/oe.locationSize*et)*bt,ve)}else{if(Ue.isInstancedBufferAttribute){for(let Ee=0;Ee<oe.locationSize;Ee++)m(oe.location+Ee,Ue.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Ee=0;Ee<oe.locationSize;Ee++)g(oe.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let Ee=0;Ee<oe.locationSize;Ee++)I(oe.location+Ee,Qe/oe.locationSize,Ke,ke,Qe*bt,Qe/oe.locationSize*Ee*bt,ve)}}else if(fe!==void 0){let ke=fe[Te];if(ke!==void 0)switch(ke.length){case 2:n.vertexAttrib2fv(oe.location,ke);break;case 3:n.vertexAttrib3fv(oe.location,ke);break;case 4:n.vertexAttrib4fv(oe.location,ke);break;default:n.vertexAttrib1fv(oe.location,ke)}}}}A()}function C(){H();for(let T in i){let V=i[T];for(let K in V){let ne=V[K];for(let ae in ne)u(ne[ae].object),delete ne[ae];delete V[K]}delete i[T]}}function P(T){if(i[T.id]===void 0)return;let V=i[T.id];for(let K in V){let ne=V[K];for(let ae in ne)u(ne[ae].object),delete ne[ae];delete V[K]}delete i[T.id]}function U(T){for(let V in i){let K=i[V];if(K[T.id]===void 0)continue;let ne=K[T.id];for(let ae in ne)u(ne[ae].object),delete ne[ae];delete K[T.id]}}function H(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function kx(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*d[_];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==$n&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let H=U===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==xi&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==yi&&!H)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:v,vertexTextures:C,maxSamples:P}}function Hx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Mi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let A=r?0:i,I=A*4,v=m.clippingState||null;l.value=v,v=u(x,d,I,p);for(let C=0;C!==I;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=p+_*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,v=p;I!==_;++I,v+=4)o.copy(h[I]).applyMatrix4(A,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Vx(n){let e=new WeakMap;function t(o,a){return a===ul?o.mapping=Is:a===fl&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ul||a===fl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ba(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Dr=4,_d=[.125,.215,.35,.446,.526,.582],Os=20,Ah=new No,vd=new lt,Rh=null,Ch=0,Ih=0,Ph=!1,Fs=(1+Math.sqrt(5))/2,Lr=1/Fs,bd=[new G(-Fs,Lr,0),new G(Fs,Lr,0),new G(-Lr,0,Fs),new G(Lr,0,Fs),new G(0,Fs,-Lr),new G(0,Fs,Lr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Gx=new G,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Gx}=r;Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ch,Ih),this._renderer.xr.enabled=Ph,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Cr,format:$n,colorSpace:bs,depthBuffer:!1},s=Md(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=Xx(r,e,t)}return s}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,i,s,r){let l=new En(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(vd),h.toneMapping=gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Rn({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new Ut(new Ai,_),m=!1,A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,m=!0):(_.color.copy(vd),m=!0);for(let I=0;I<6;I++){let v=I%3;v===0?(l.up.set(0,c[I],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[I],r.y,r.z)):v===1?(l.up.set(0,0,c[I]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[I],r.z)):(l.up.set(0,c[I],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[I]));let C=this._cubeSize;Kl(s,v*C,I>2?C:0,C,C),h.setRenderTarget(s),m&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Kl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ah)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bd[(s-r-1)%bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ut(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Os-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let m=[],A=0;for(let U=0;U<Os;++U){let H=U/_,E=Math.exp(-H*H/2);m.push(E),U===0?A+=E:U<g&&(A+=2*E)}for(let U=0;U<m.length;U++)m[U]=m[U]/A;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:I}=this;d.dTheta.value=x,d.mipInt.value=I-i;let v=this._sizeLods[s],C=3*v*(s>I-Dr?s-I+Dr:0),P=4*(this._cubeSize-v);Kl(t,C,P,3*v,2*v),l.setRenderTarget(t),l.render(h,Ah)}};function Wx(n){let e=[],t=[],i=[],s=n,r=n-Dr+1+_d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Dr?l=_d[o-n+Dr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,_=3,g=2,m=1,A=new Float32Array(_*x*p),I=new Float32Array(g*x*p),v=new Float32Array(m*x*p);for(let P=0;P<p;P++){let U=P%3*2/3-1,H=P>2?0:-1,E=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];A.set(E,_*x*P),I.set(d,g*x*P);let T=[P,P,P,P,P,P];v.set(T,m*x*P)}let C=new nn;C.setAttribute("position",new tn(A,_)),C.setAttribute("uv",new tn(I,g)),C.setAttribute("faceIndex",new tn(v,m)),e.push(C),s>Dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Md(n,e,t){let i=new Ei(n,e,t);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xx(n,e,t){let i=new Float32Array(Os),s=new G(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function wd(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Sd(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Vh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ul||l===fl,u=l===Is||l===Ps;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ql(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ql(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $x(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,x=h.attributes.position,_=0;if(p!==null){let A=p.array;_=p.version;for(let I=0,v=A.length;I<v;I+=3){let C=A[I+0],P=A[I+1],U=A[I+2];d.push(C,P,P,U,U,C)}}else if(x!==void 0){let A=x.array;_=x.version;for(let I=0,v=A.length/3-1;I<v;I+=3){let C=I+0,P=I+1,U=I+2;d.push(C,P,P,U,U,C)}}else return;let g=new(Mh(d)?yo:xo)(d,1);g.version=_;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Zx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function c(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,d*o,x),t.update(p,i,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,i,1)}function h(d,p,x,_){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,x);let m=0;for(let A=0;A<x;A++)m+=p[A]*_[A];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Jx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kx(n,e,t){let i=new WeakMap,s=new Kt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let E=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],I=0;p===!0&&(I=1),x===!0&&(I=2),_===!0&&(I=3);let v=a.attributes.position.count*I,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*C*4*h),U=new go(P,v,C,h);U.type=yi,U.needsUpdate=!0;let H=I*4;for(let T=0;T<h;T++){let V=g[T],K=m[T],ne=A[T],ae=v*C*4*T;for(let se=0;se<V.count;se++){let fe=se*H;p===!0&&(s.fromBufferAttribute(V,se),P[ae+fe+0]=s.x,P[ae+fe+1]=s.y,P[ae+fe+2]=s.z,P[ae+fe+3]=0),x===!0&&(s.fromBufferAttribute(K,se),P[ae+fe+4]=s.x,P[ae+fe+5]=s.y,P[ae+fe+6]=s.z,P[ae+fe+7]=0),_===!0&&(s.fromBufferAttribute(ne,se),P[ae+fe+8]=s.x,P[ae+fe+9]=s.y,P[ae+fe+10]=s.z,P[ae+fe+11]=ne.itemSize===4?s.w:1)}}d={count:h,texture:U,size:new mt(v,C)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Gd=new Fn,Ed=new Ao(1,1),Wd=new go,Xd=new Fa,qd=new vo,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function Fr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Id.set(i),n.uniformMatrix2fv(this.addr,!1,Id),Mn(t,i)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),Mn(t,i)}}function ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),Mn(t,i)}}function oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ed.compareFunction=_h,r=Ed):r=Gd,t.setTexture2D(e||r,s)}function my(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xd,s)}function gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qd,s)}function xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wd,s)}function yy(n){switch(n){case 5126:return Qx;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}function _y(n,e){n.uniform1fv(this.addr,e)}function vy(n,e){let t=Fr(e,this.size,2);n.uniform2fv(this.addr,t)}function by(n,e){let t=Fr(e,this.size,3);n.uniform3fv(this.addr,t)}function My(n,e){let t=Fr(e,this.size,4);n.uniform4fv(this.addr,t)}function wy(n,e){let t=Fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sy(n,e){let t=Fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ey(n,e){let t=Fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ty(n,e){n.uniform1iv(this.addr,e)}function Ay(n,e){n.uniform2iv(this.addr,e)}function Ry(n,e){n.uniform3iv(this.addr,e)}function Cy(n,e){n.uniform4iv(this.addr,e)}function Iy(n,e){n.uniform1uiv(this.addr,e)}function Py(n,e){n.uniform2uiv(this.addr,e)}function Ly(n,e){n.uniform3uiv(this.addr,e)}function Dy(n,e){n.uniform4uiv(this.addr,e)}function Uy(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gd,r[o])}function Ny(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function Fy(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function Oy(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function By(n){switch(n){case 5126:return _y;case 35664:return vy;case 35665:return by;case 35666:return My;case 35674:return wy;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}var Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=By(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Pd(n,e){n.seq.push(e),n.map[e.id]=e}function ky(n,e,t){let i=n.name,s=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(t,c===void 0?new Dh(a,n,e):new Uh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Nh(a),Pd(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ky(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ld(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zy=37297,Hy=0;function Vy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Dd=new vt;function Gy(n){kt._getMatrix(Dd,kt.workingColorSpace,n);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(n)){case fo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vy(n.getShaderSource(e),a)}else return r}function Wy(n,e){let t=Gy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xy(n,e){let t;switch(e){case Jf:t="Linear";break;case Kf:t="Reinhard";break;case jf:t="Cineon";break;case Qf:t="ACESFilmic";break;case td:t="AgX";break;case nd:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new G;function qy(){kt.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function $y(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wo(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(n){return n.replace(Jy,jy)}var Ky=new Map;function jy(n,e){let t=Et[e];if(t===void 0){let i=Ky.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(n){return n.replace(Qy,e_)}function e_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function s_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hl:e="ENVMAP_BLENDING_MULTIPLY";break;case $f:e="ENVMAP_BLENDING_MIX";break;case Zf:e="ENVMAP_BLENDING_ADD";break}return e}function r_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function o_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=t_(t),c=n_(t),u=i_(t),h=s_(t),d=r_(t),p=Yy(t),x=$y(r),_=s.createProgram(),g,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Wo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Et.tonemapping_pars_fragment:"",t.toneMapping!==gi?Xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Wy("linearToOutputTexel",t.outputColorSpace),qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Fh(o),o=Nd(o,t),o=Fd(o,t),a=Fh(a),a=Nd(a,t),a=Fd(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let I=A+g+o,v=A+m+a,C=Ld(s,s.VERTEX_SHADER,I),P=Ld(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(V){if(n.debug.checkShaderErrors){let K=s.getProgramInfoLog(_)||"",ne=s.getShaderInfoLog(C)||"",ae=s.getShaderInfoLog(P)||"",se=K.trim(),fe=ne.trim(),Te=ae.trim(),oe=!0,Ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,P);else{let ke=Ud(s,C,"vertex"),Qe=Ud(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+se+`
`+ke+`
`+Qe)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(fe===""||Te==="")&&(Ue=!1);Ue&&(V.diagnostics={runnable:oe,programLog:se,vertexShader:{log:fe,prefix:g},fragmentShader:{log:Te,prefix:m}})}s.deleteShader(C),s.deleteShader(P),H=new Ur(s,_),E=Zy(s,_)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,zy)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=P,this}var a_=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bh(e),t.set(e,i)),i}},Bh=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function l_(n,e,t,i,s,r,o){let a=new _r,l=new Oh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,T,V,K,ne){let ae=K.fog,se=ne.geometry,fe=E.isMeshStandardMaterial?K.environment:null,Te=(E.isMeshStandardMaterial?t:e).get(E.envMap||fe),oe=Te&&Te.mapping===Bo?Te.image.height:null,Ue=x[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ke=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Qe=ke!==void 0?ke.length:0,ft=0;se.morphAttributes.position!==void 0&&(ft=1),se.morphAttributes.normal!==void 0&&(ft=2),se.morphAttributes.color!==void 0&&(ft=3);let Rt,Ke,bt,ve;if(Ue){let Ot=Pi[Ue];Rt=Ot.vertexShader,Ke=Ot.fragmentShader}else Rt=E.vertexShader,Ke=E.fragmentShader,l.update(E),bt=l.getVertexShaderID(E),ve=l.getFragmentShaderID(E);let Ee=n.getRenderTarget(),Ve=n.state.buffers.depth.getReversed(),ct=ne.isInstancedMesh===!0,et=ne.isBatchedMesh===!0,Tt=!!E.map,xn=!!E.matcap,O=!!Te,Zt=!!E.aoMap,_t=!!E.lightMap,ht=!!E.bumpMap,Ye=!!E.normalMap,Vt=!!E.displacementMap,Xe=!!E.emissiveMap,Mt=!!E.metalnessMap,on=!!E.roughnessMap,Jt=E.anisotropy>0,D=E.clearcoat>0,M=E.dispersion>0,Q=E.iridescence>0,me=E.sheen>0,we=E.transmission>0,de=Jt&&!!E.anisotropyMap,tt=D&&!!E.clearcoatMap,Ie=D&&!!E.clearcoatNormalMap,$e=D&&!!E.clearcoatRoughnessMap,Ze=Q&&!!E.iridescenceMap,Ae=Q&&!!E.iridescenceThicknessMap,De=me&&!!E.sheenColorMap,st=me&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Le=!!E.specularColorMap,gt=!!E.specularIntensityMap,W=we&&!!E.transmissionMap,Ce=we&&!!E.thicknessMap,Pe=!!E.gradientMap,We=!!E.alphaMap,Se=E.alphaTest>0,ye=!!E.alphaHash,He=!!E.extensions,xt=gi;E.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Gt={shaderID:Ue,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:Ke,defines:E.defines,customVertexShaderID:bt,customFragmentShaderID:ve,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:et,batchingColor:et&&ne._colorsTexture!==null,instancing:ct,instancingColor:ct&&ne.instanceColor!==null,instancingMorph:ct&&ne.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:bs,alphaToCoverage:!!E.alphaToCoverage,map:Tt,matcap:xn,envMap:O,envMapMode:O&&Te.mapping,envMapCubeUVHeight:oe,aoMap:Zt,lightMap:_t,bumpMap:ht,normalMap:Ye,displacementMap:d&&Vt,emissiveMap:Xe,normalMapObjectSpace:Ye&&E.normalMapType===rd,normalMapTangentSpace:Ye&&E.normalMapType===Zl,metalnessMap:Mt,roughnessMap:on,anisotropy:Jt,anisotropyMap:de,clearcoat:D,clearcoatMap:tt,clearcoatNormalMap:Ie,clearcoatRoughnessMap:$e,dispersion:M,iridescence:Q,iridescenceMap:Ze,iridescenceThicknessMap:Ae,sheen:me,sheenColorMap:De,sheenRoughnessMap:st,specularMap:Je,specularColorMap:Le,specularIntensityMap:gt,transmission:we,transmissionMap:W,thicknessMap:Ce,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===ys&&E.alphaToCoverage===!1,alphaMap:We,alphaTest:Se,alphaHash:ye,combine:E.combine,mapUv:Tt&&_(E.map.channel),aoMapUv:Zt&&_(E.aoMap.channel),lightMapUv:_t&&_(E.lightMap.channel),bumpMapUv:ht&&_(E.bumpMap.channel),normalMapUv:Ye&&_(E.normalMap.channel),displacementMapUv:Vt&&_(E.displacementMap.channel),emissiveMapUv:Xe&&_(E.emissiveMap.channel),metalnessMapUv:Mt&&_(E.metalnessMap.channel),roughnessMapUv:on&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:tt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:st&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:Le&&_(E.specularColorMap.channel),specularIntensityMapUv:gt&&_(E.specularIntensityMap.channel),transmissionMapUv:W&&_(E.transmissionMap.channel),thicknessMapUv:Ce&&_(E.thicknessMap.channel),alphaMapUv:We&&_(E.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Ye||Jt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!se.attributes.uv&&(Tt||We),fog:!!ae,useFog:E.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ve,skinning:ne.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Tt&&E.map.isVideoTexture===!0&&kt.getTransfer(E.map.colorSpace)===Yt,decodeVideoTextureEmissive:Xe&&E.emissiveMap.isVideoTexture===!0&&kt.getTransfer(E.emissiveMap.colorSpace)===Yt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vn,flipSided:E.side===Cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:He&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&E.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let V in E.defines)T.push(V),T.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(A(T,E),I(T,E),T.push(n.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function A(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function I(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let T=x[E.type],V;if(T){let K=Pi[T];V=gd.clone(K.uniforms)}else V=E.uniforms;return V}function C(E,T){let V;for(let K=0,ne=u.length;K<ne;K++){let ae=u[K];if(ae.cacheKey===T){V=ae,++V.usedTimes;break}}return V===void 0&&(V=new o_(n,T,E,r),u.push(V)),V}function P(E){if(--E.usedTimes===0){let T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function U(E){l.remove(E)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:P,releaseShaderCache:U,programs:u,dispose:H}}function c_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,p,x,_,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=_,m.group=g),e++,m}function a(h,d,p,x,_,g){let m=o(h,d,p,x,_,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(h,d,p,x,_,g){let m=o(h,d,p,x,_,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||h_),i.length>1&&i.sort(d||kd),s.length>1&&s.sort(d||kd)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function u_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new zd,n.set(i,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new lt};break;case"SpotLight":t={position:new G,direction:new G,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p_=0;function m_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g_(n){let e=new f_,t=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Dt,o=new Dt;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,x=0,_=0,g=0,m=0,A=0,I=0,v=0,C=0,P=0,U=0;c.sort(m_);for(let E=0,T=c.length;E<T;E++){let V=c[E],K=V.color,ne=V.intensity,ae=V.distance,se=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=K.r*ne,h+=K.g*ne,d+=K.b*ne;else if(V.isLightProbe){for(let fe=0;fe<9;fe++)i.probe[fe].addScaledVector(V.sh.coefficients[fe],ne);U++}else if(V.isDirectionalLight){let fe=e.get(V);if(fe.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Te=V.shadow,oe=t.get(V);oe.shadowIntensity=Te.intensity,oe.shadowBias=Te.bias,oe.shadowNormalBias=Te.normalBias,oe.shadowRadius=Te.radius,oe.shadowMapSize=Te.mapSize,i.directionalShadow[p]=oe,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=V.shadow.matrix,A++}i.directional[p]=fe,p++}else if(V.isSpotLight){let fe=e.get(V);fe.position.setFromMatrixPosition(V.matrixWorld),fe.color.copy(K).multiplyScalar(ne),fe.distance=ae,fe.coneCos=Math.cos(V.angle),fe.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),fe.decay=V.decay,i.spot[_]=fe;let Te=V.shadow;if(V.map&&(i.spotLightMap[C]=V.map,C++,Te.updateMatrices(V),V.castShadow&&P++),i.spotLightMatrix[_]=Te.matrix,V.castShadow){let oe=t.get(V);oe.shadowIntensity=Te.intensity,oe.shadowBias=Te.bias,oe.shadowNormalBias=Te.normalBias,oe.shadowRadius=Te.radius,oe.shadowMapSize=Te.mapSize,i.spotShadow[_]=oe,i.spotShadowMap[_]=se,v++}_++}else if(V.isRectAreaLight){let fe=e.get(V);fe.color.copy(K).multiplyScalar(ne),fe.halfWidth.set(V.width*.5,0,0),fe.halfHeight.set(0,V.height*.5,0),i.rectArea[g]=fe,g++}else if(V.isPointLight){let fe=e.get(V);if(fe.color.copy(V.color).multiplyScalar(V.intensity),fe.distance=V.distance,fe.decay=V.decay,V.castShadow){let Te=V.shadow,oe=t.get(V);oe.shadowIntensity=Te.intensity,oe.shadowBias=Te.bias,oe.shadowNormalBias=Te.normalBias,oe.shadowRadius=Te.radius,oe.shadowMapSize=Te.mapSize,oe.shadowCameraNear=Te.camera.near,oe.shadowCameraFar=Te.camera.far,i.pointShadow[x]=oe,i.pointShadowMap[x]=se,i.pointShadowMatrix[x]=V.shadow.matrix,I++}i.point[x]=fe,x++}else if(V.isHemisphereLight){let fe=e.get(V);fe.skyColor.copy(V.color).multiplyScalar(ne),fe.groundColor.copy(V.groundColor).multiplyScalar(ne),i.hemi[m]=fe,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let H=i.hash;(H.directionalLength!==p||H.pointLength!==x||H.spotLength!==_||H.rectAreaLength!==g||H.hemiLength!==m||H.numDirectionalShadows!==A||H.numPointShadows!==I||H.numSpotShadows!==v||H.numSpotMaps!==C||H.numLightProbes!==U)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=v+C-P,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=U,H.directionalLength=p,H.pointLength=x,H.spotLength=_,H.rectAreaLength=g,H.hemiLength=m,H.numDirectionalShadows=A,H.numPointShadows=I,H.numSpotShadows=v,H.numSpotMaps=C,H.numLightProbes=U,i.version=p_++)}function l(c,u){let h=0,d=0,p=0,x=0,_=0,g=u.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let I=c[m];if(I.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(I.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(I.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(I.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(I.width*.5,0,0),v.halfHeight.set(0,I.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(I.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),d++}else if(I.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(I.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Hd(n){let e=new g_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hd(n),e.set(s,[a])):r>=o.length?(a=new Hd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function v_(n,e,t){let i=new Mr,s=new mt,r=new mt,o=new Kt,a=new Xa({depthPacking:sd}),l=new qa,c={},u=t.maxTextureSize,h={[Hi]:Cn,[Cn]:Hi,[Vn]:Vn},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:y_,fragmentShader:__}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new nn;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let m=this.type;this.render=function(P,U,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let E=n.getRenderTarget(),T=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Wi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let ne=m!==Ci&&this.type===Ci,ae=m===Ci&&this.type!==Ci;for(let se=0,fe=P.length;se<fe;se++){let Te=P[se],oe=Te.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",Te,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);let Ue=oe.getFrameExtents();if(s.multiply(Ue),r.copy(oe.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ue.x),s.x=r.x*Ue.x,oe.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ue.y),s.y=r.y*Ue.y,oe.mapSize.y=r.y)),oe.map===null||ne===!0||ae===!0){let Qe=this.type!==Ci?{minFilter:Tn,magFilter:Tn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Ei(s.x,s.y,Qe),oe.map.texture.name=Te.name+".shadowMap",oe.camera.updateProjectionMatrix()}n.setRenderTarget(oe.map),n.clear();let ke=oe.getViewportCount();for(let Qe=0;Qe<ke;Qe++){let ft=oe.getViewport(Qe);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),K.viewport(o),oe.updateMatrices(Te,Qe),i=oe.getFrustum(),v(U,H,oe.camera,Te,this.type)}oe.isPointLightShadow!==!0&&this.type===Ci&&A(oe,H),oe.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,T,V)};function A(P,U){let H=e.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(U,null,H,d,_,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(U,null,H,p,_,null)}function I(P,U,H,E){let T=null,V=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)T=V;else if(T=H.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let K=T.uuid,ne=U.uuid,ae=c[K];ae===void 0&&(ae={},c[K]=ae);let se=ae[ne];se===void 0&&(se=T.clone(),ae[ne]=se,U.addEventListener("dispose",C)),T=se}if(T.visible=U.visible,T.wireframe=U.wireframe,E===Ci?T.side=U.shadowSide!==null?U.shadowSide:U.side:T.side=U.shadowSide!==null?U.shadowSide:h[U.side],T.alphaMap=U.alphaMap,T.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,T.map=U.map,T.clipShadows=U.clipShadows,T.clippingPlanes=U.clippingPlanes,T.clipIntersection=U.clipIntersection,T.displacementMap=U.displacementMap,T.displacementScale=U.displacementScale,T.displacementBias=U.displacementBias,T.wireframeLinewidth=U.wireframeLinewidth,T.linewidth=U.linewidth,H.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let K=n.properties.get(T);K.light=H}return T}function v(P,U,H,E,T){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&T===Ci)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);let ne=e.update(P),ae=P.material;if(Array.isArray(ae)){let se=ne.groups;for(let fe=0,Te=se.length;fe<Te;fe++){let oe=se[fe],Ue=ae[oe.materialIndex];if(Ue&&Ue.visible){let ke=I(P,Ue,E,T);P.onBeforeShadow(n,P,U,H,ne,ke,oe),n.renderBufferDirect(H,null,ne,ke,P,oe),P.onAfterShadow(n,P,U,H,ne,ke,oe)}}}else if(ae.visible){let se=I(P,ae,E,T);P.onBeforeShadow(n,P,U,H,ne,se,null),n.renderBufferDirect(H,null,ne,se,P,null),P.onAfterShadow(n,P,U,H,ne,se,null)}}let K=P.children;for(let ne=0,ae=K.length;ne<ae;ne++)v(K[ne],U,H,E,T)}function C(P){P.target.removeEventListener("dispose",C);for(let H in c){let E=c[H],T=P.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var b_={[il]:sl,[rl]:ll,[ol]:cl,[_s]:al,[sl]:il,[ll]:rl,[cl]:ol,[al]:_s};function M_(n,e){function t(){let W=!1,Ce=new Kt,Pe=null,We=new Kt(0,0,0,0);return{setMask:function(Se){Pe!==Se&&!W&&(n.colorMask(Se,Se,Se,Se),Pe=Se)},setLocked:function(Se){W=Se},setClear:function(Se,ye,He,xt,Gt){Gt===!0&&(Se*=xt,ye*=xt,He*=xt),Ce.set(Se,ye,He,xt),We.equals(Ce)===!1&&(n.clearColor(Se,ye,He,xt),We.copy(Ce))},reset:function(){W=!1,Pe=null,We.set(-1,0,0,0)}}}function i(){let W=!1,Ce=!1,Pe=null,We=null,Se=null;return{setReversed:function(ye){if(Ce!==ye){let He=e.get("EXT_clip_control");ye?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ce=ye;let xt=Se;Se=null,this.setClear(xt)}},getReversed:function(){return Ce},setTest:function(ye){ye?Ee(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ye){Pe!==ye&&!W&&(n.depthMask(ye),Pe=ye)},setFunc:function(ye){if(Ce&&(ye=b_[ye]),We!==ye){switch(ye){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case ol:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}We=ye}},setLocked:function(ye){W=ye},setClear:function(ye){Se!==ye&&(Ce&&(ye=1-ye),n.clearDepth(ye),Se=ye)},reset:function(){W=!1,Pe=null,We=null,Se=null,Ce=!1}}}function s(){let W=!1,Ce=null,Pe=null,We=null,Se=null,ye=null,He=null,xt=null,Gt=null;return{setTest:function(Ot){W||(Ot?Ee(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Ot){Ce!==Ot&&!W&&(n.stencilMask(Ot),Ce=Ot)},setFunc:function(Ot,hi,en){(Pe!==Ot||We!==hi||Se!==en)&&(n.stencilFunc(Ot,hi,en),Pe=Ot,We=hi,Se=en)},setOp:function(Ot,hi,en){(ye!==Ot||He!==hi||xt!==en)&&(n.stencilOp(Ot,hi,en),ye=Ot,He=hi,xt=en)},setLocked:function(Ot){W=Ot},setClear:function(Ot){Gt!==Ot&&(n.clearStencil(Ot),Gt=Ot)},reset:function(){W=!1,Ce=null,Pe=null,We=null,Se=null,ye=null,He=null,xt=null,Gt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,m=null,A=null,I=null,v=null,C=null,P=null,U=new lt(0,0,0),H=0,E=!1,T=null,V=null,K=null,ne=null,ae=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),fe=!1,Te=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(Te=parseFloat(/^WebGL (\d)/.exec(oe)[1]),fe=Te>=1):oe.indexOf("OpenGL ES")!==-1&&(Te=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),fe=Te>=2);let Ue=null,ke={},Qe=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),Rt=new Kt().fromArray(Qe),Ke=new Kt().fromArray(ft);function bt(W,Ce,Pe,We){let Se=new Uint8Array(4),ye=n.createTexture();n.bindTexture(W,ye),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<Pe;He++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,We,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(Ce+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return ye}let ve={};ve[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(n.DEPTH_TEST),o.setFunc(_s),ht(!1),Ye(ah),Ee(n.CULL_FACE),Zt(Wi);function Ee(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Ve(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function ct(W,Ce){return h[W]!==Ce?(n.bindFramebuffer(W,Ce),h[W]=Ce,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ce),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function et(W,Ce){let Pe=p,We=!1;if(W){Pe=d.get(Ce),Pe===void 0&&(Pe=[],d.set(Ce,Pe));let Se=W.textures;if(Pe.length!==Se.length||Pe[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,He=Se.length;ye<He;ye++)Pe[ye]=n.COLOR_ATTACHMENT0+ye;Pe.length=Se.length,We=!0}}else Pe[0]!==n.BACK&&(Pe[0]=n.BACK,We=!0);We&&n.drawBuffers(Pe)}function Tt(W){return x!==W?(n.useProgram(W),x=W,!0):!1}let xn={[Qi]:n.FUNC_ADD,[Pf]:n.FUNC_SUBTRACT,[Lf]:n.FUNC_REVERSE_SUBTRACT};xn[Df]=n.MIN,xn[Uf]=n.MAX;let O={[Nf]:n.ZERO,[Ff]:n.ONE,[Of]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[kf]:n.DST_ALPHA,[Bf]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(W,Ce,Pe,We,Se,ye,He,xt,Gt,Ot){if(W===Wi){_===!0&&(Ve(n.BLEND),_=!1);return}if(_===!1&&(Ee(n.BLEND),_=!0),W!==If){if(W!==g||Ot!==E){if((m!==Qi||v!==Qi)&&(n.blendEquation(n.FUNC_ADD),m=Qi,v=Qi),Ot)switch(W){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}A=null,I=null,C=null,P=null,U.set(0,0,0),H=0,g=W,E=Ot}return}Se=Se||Ce,ye=ye||Pe,He=He||We,(Ce!==m||Se!==v)&&(n.blendEquationSeparate(xn[Ce],xn[Se]),m=Ce,v=Se),(Pe!==A||We!==I||ye!==C||He!==P)&&(n.blendFuncSeparate(O[Pe],O[We],O[ye],O[He]),A=Pe,I=We,C=ye,P=He),(xt.equals(U)===!1||Gt!==H)&&(n.blendColor(xt.r,xt.g,xt.b,Gt),U.copy(xt),H=Gt),g=W,E=!1}function _t(W,Ce){W.side===Vn?Ve(n.CULL_FACE):Ee(n.CULL_FACE);let Pe=W.side===Cn;Ce&&(Pe=!Pe),ht(Pe),W.blending===ys&&W.transparent===!1?Zt(Wi):Zt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let We=W.stencilWrite;a.setTest(We),We&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Xe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(W){T!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),T=W)}function Ye(W){W!==Af?(Ee(n.CULL_FACE),W!==V&&(W===ah?n.cullFace(n.BACK):W===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),V=W}function Vt(W){W!==K&&(fe&&n.lineWidth(W),K=W)}function Xe(W,Ce,Pe){W?(Ee(n.POLYGON_OFFSET_FILL),(ne!==Ce||ae!==Pe)&&(n.polygonOffset(Ce,Pe),ne=Ce,ae=Pe)):Ve(n.POLYGON_OFFSET_FILL)}function Mt(W){W?Ee(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function on(W){W===void 0&&(W=n.TEXTURE0+se-1),Ue!==W&&(n.activeTexture(W),Ue=W)}function Jt(W,Ce,Pe){Pe===void 0&&(Ue===null?Pe=n.TEXTURE0+se-1:Pe=Ue);let We=ke[Pe];We===void 0&&(We={type:void 0,texture:void 0},ke[Pe]=We),(We.type!==W||We.texture!==Ce)&&(Ue!==Pe&&(n.activeTexture(Pe),Ue=Pe),n.bindTexture(W,Ce||ve[W]),We.type=W,We.texture=Ce)}function D(){let W=ke[Ue];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(W){Rt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Rt.copy(W))}function st(W){Ke.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Ke.copy(W))}function Je(W,Ce){let Pe=c.get(Ce);Pe===void 0&&(Pe=new WeakMap,c.set(Ce,Pe));let We=Pe.get(W);We===void 0&&(We=n.getUniformBlockIndex(Ce,W.name),Pe.set(W,We))}function Le(W,Ce){let We=c.get(Ce).get(W);l.get(Ce)!==We&&(n.uniformBlockBinding(Ce,We,W.__bindingPointIndex),l.set(Ce,We))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Ue=null,ke={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,m=null,A=null,I=null,v=null,C=null,P=null,U=new lt(0,0,0),H=0,E=!1,T=null,V=null,K=null,ne=null,ae=null,Rt.set(0,0,n.canvas.width,n.canvas.height),Ke.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:Ve,bindFramebuffer:ct,drawBuffers:et,useProgram:Tt,setBlending:Zt,setMaterial:_t,setFlipSided:ht,setCullFace:Ye,setLineWidth:Vt,setPolygonOffset:Xe,setScissorTest:Mt,activeTexture:on,bindTexture:Jt,unbindTexture:D,compressedTexImage2D:M,compressedTexImage3D:Q,texImage2D:Ze,texImage3D:Ae,updateUBOMapping:Je,uniformBlockBinding:Le,texStorage2D:Ie,texStorage3D:$e,texSubImage2D:me,texSubImage3D:we,compressedTexSubImage2D:de,compressedTexSubImage3D:tt,scissor:De,viewport:st,reset:gt}}function w_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,M){return p?new OffscreenCanvas(D,M):mo("canvas")}function _(D,M,Q){let me=1,we=Jt(D);if((we.width>Q||we.height>Q)&&(me=Q/Math.max(we.width,we.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let de=Math.floor(me*we.width),tt=Math.floor(me*we.height);h===void 0&&(h=x(de,tt));let Ie=M?x(de,tt):h;return Ie.width=de,Ie.height=tt,Ie.getContext("2d").drawImage(D,0,0,de,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+de+"x"+tt+")."),Ie}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(D,M,Q,me,we=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=M;if(M===n.RED&&(Q===n.FLOAT&&(de=n.R32F),Q===n.HALF_FLOAT&&(de=n.R16F),Q===n.UNSIGNED_BYTE&&(de=n.R8)),M===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.R8UI),Q===n.UNSIGNED_SHORT&&(de=n.R16UI),Q===n.UNSIGNED_INT&&(de=n.R32UI),Q===n.BYTE&&(de=n.R8I),Q===n.SHORT&&(de=n.R16I),Q===n.INT&&(de=n.R32I)),M===n.RG&&(Q===n.FLOAT&&(de=n.RG32F),Q===n.HALF_FLOAT&&(de=n.RG16F),Q===n.UNSIGNED_BYTE&&(de=n.RG8)),M===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RG8UI),Q===n.UNSIGNED_SHORT&&(de=n.RG16UI),Q===n.UNSIGNED_INT&&(de=n.RG32UI),Q===n.BYTE&&(de=n.RG8I),Q===n.SHORT&&(de=n.RG16I),Q===n.INT&&(de=n.RG32I)),M===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGB16UI),Q===n.UNSIGNED_INT&&(de=n.RGB32UI),Q===n.BYTE&&(de=n.RGB8I),Q===n.SHORT&&(de=n.RGB16I),Q===n.INT&&(de=n.RGB32I)),M===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),Q===n.UNSIGNED_INT&&(de=n.RGBA32UI),Q===n.BYTE&&(de=n.RGBA8I),Q===n.SHORT&&(de=n.RGBA16I),Q===n.INT&&(de=n.RGBA32I)),M===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),M===n.RGBA){let tt=we?fo:kt.getTransfer(me);Q===n.FLOAT&&(de=n.RGBA32F),Q===n.HALF_FLOAT&&(de=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(de=tt===Yt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(D,M){let Q;return D?M===null||M===ss||M===Ir?Q=n.DEPTH24_STENCIL8:M===yi?Q=n.DEPTH32F_STENCIL8:M===Rr&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ss||M===Ir?Q=n.DEPTH_COMPONENT24:M===yi?Q=n.DEPTH_COMPONENT32F:M===Rr&&(Q=n.DEPTH_COMPONENT16),Q}function C(D,M){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Tn&&D.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function P(D){let M=D.target;M.removeEventListener("dispose",P),H(M),M.isVideoTexture&&u.delete(M)}function U(D){let M=D.target;M.removeEventListener("dispose",U),T(M)}function H(D){let M=i.get(D);if(M.__webglInit===void 0)return;let Q=D.source,me=d.get(Q);if(me){let we=me[M.__cacheKey];we.usedTimes--,we.usedTimes===0&&E(D),Object.keys(me).length===0&&d.delete(Q)}i.remove(D)}function E(D){let M=i.get(D);n.deleteTexture(M.__webglTexture);let Q=D.source,me=d.get(Q);delete me[M.__cacheKey],o.memory.textures--}function T(D){let M=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(M.__webglFramebuffer[me]))for(let we=0;we<M.__webglFramebuffer[me].length;we++)n.deleteFramebuffer(M.__webglFramebuffer[me][we]);else n.deleteFramebuffer(M.__webglFramebuffer[me]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[me])}else{if(Array.isArray(M.__webglFramebuffer))for(let me=0;me<M.__webglFramebuffer.length;me++)n.deleteFramebuffer(M.__webglFramebuffer[me]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let me=0;me<M.__webglColorRenderbuffer.length;me++)M.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[me]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=D.textures;for(let me=0,we=Q.length;me<we;me++){let de=i.get(Q[me]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(Q[me])}i.remove(D)}let V=0;function K(){V=0}function ne(){let D=V;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function ae(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function se(D,M){let Q=i.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Q,D,M);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+M)}function fe(D,M){let Q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){ve(Q,D,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+M)}function Te(D,M){let Q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){ve(Q,D,M);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+M)}function oe(D,M){let Q=i.get(D);if(D.version>0&&Q.__version!==D.version){Ee(Q,D,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+M)}let Ue={[fr]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[dr]:n.MIRRORED_REPEAT},ke={[Tn]:n.NEAREST,[dl]:n.NEAREST_MIPMAP_NEAREST,[Ls]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ar]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},Qe={[od]:n.NEVER,[fd]:n.ALWAYS,[ad]:n.LESS,[_h]:n.LEQUAL,[ld]:n.EQUAL,[ud]:n.GEQUAL,[cd]:n.GREATER,[hd]:n.NOTEQUAL};function ft(D,M){if(M.type===yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Ar||M.magFilter===Ls||M.magFilter===Ii||M.minFilter===An||M.minFilter===Ar||M.minFilter===Ls||M.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ue[M.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ue[M.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ue[M.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ke[M.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ke[M.minFilter]),M.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tn||M.minFilter!==Ls&&M.minFilter!==Ii||M.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(D,M){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",P));let me=M.source,we=d.get(me);we===void 0&&(we={},d.set(me,we));let de=ae(M);if(de!==D.__cacheKey){we[de]===void 0&&(we[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),we[de].usedTimes++;let tt=we[D.__cacheKey];tt!==void 0&&(we[D.__cacheKey].usedTimes--,tt.usedTimes===0&&E(M)),D.__cacheKey=de,D.__webglTexture=we[de].texture}return Q}function Ke(D,M,Q){return Math.floor(Math.floor(D/Q)/M)}function bt(D,M,Q,me){let de=D.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Q,me,M.data);else{de.sort((Ae,De)=>Ae.start-De.start);let tt=0;for(let Ae=1;Ae<de.length;Ae++){let De=de[tt],st=de[Ae],Je=De.start+De.count,Le=Ke(st.start,M.width,4),gt=Ke(De.start,M.width,4);st.start<=Je+1&&Le===gt&&Ke(st.start+st.count-1,M.width,4)===Le?De.count=Math.max(De.count,st.start+st.count-De.start):(++tt,de[tt]=st)}de.length=tt+1;let Ie=n.getParameter(n.UNPACK_ROW_LENGTH),$e=n.getParameter(n.UNPACK_SKIP_PIXELS),Ze=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ae=0,De=de.length;Ae<De;Ae++){let st=de[Ae],Je=Math.floor(st.start/4),Le=Math.ceil(st.count/4),gt=Je%M.width,W=Math.floor(Je/M.width),Ce=Le,Pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,gt,W,Ce,Pe,Q,me,M.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ze)}}function ve(D,M,Q){let me=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(me=n.TEXTURE_3D);let we=Rt(D,M),de=M.source;t.bindTexture(me,D.__webglTexture,n.TEXTURE0+Q);let tt=i.get(de);if(de.version!==tt.__version||we===!0){t.activeTexture(n.TEXTURE0+Q);let Ie=kt.getPrimaries(kt.workingColorSpace),$e=M.colorSpace===_i?null:kt.getPrimaries(M.colorSpace),Ze=M.colorSpace===_i||Ie===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Ae=_(M.image,!1,s.maxTextureSize);Ae=on(M,Ae);let De=r.convert(M.format,M.colorSpace),st=r.convert(M.type),Je=I(M.internalFormat,De,st,M.colorSpace,M.isVideoTexture);ft(me,M);let Le,gt=M.mipmaps,W=M.isVideoTexture!==!0,Ce=tt.__version===void 0||we===!0,Pe=de.dataReady,We=C(M,Ae);if(M.isDepthTexture)Je=v(M.format===Pr,M.type),Ce&&(W?t.texStorage2D(n.TEXTURE_2D,1,Je,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Je,Ae.width,Ae.height,0,De,st,null));else if(M.isDataTexture)if(gt.length>0){W&&Ce&&t.texStorage2D(n.TEXTURE_2D,We,Je,gt[0].width,gt[0].height);for(let Se=0,ye=gt.length;Se<ye;Se++)Le=gt[Se],W?Pe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,st,Le.data):t.texImage2D(n.TEXTURE_2D,Se,Je,Le.width,Le.height,0,De,st,Le.data);M.generateMipmaps=!1}else W?(Ce&&t.texStorage2D(n.TEXTURE_2D,We,Je,Ae.width,Ae.height),Pe&&bt(M,Ae,De,st)):t.texImage2D(n.TEXTURE_2D,0,Je,Ae.width,Ae.height,0,De,st,Ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){W&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Je,gt[0].width,gt[0].height,Ae.depth);for(let Se=0,ye=gt.length;Se<ye;Se++)if(Le=gt[Se],M.format!==$n)if(De!==null)if(W){if(Pe)if(M.layerUpdates.size>0){let He=Th(Le.width,Le.height,M.format,M.type);for(let xt of M.layerUpdates){let Gt=Le.data.subarray(xt*He/Le.data.BYTES_PER_ELEMENT,(xt+1)*He/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,xt,Le.width,Le.height,1,De,Gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Ae.depth,De,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Je,Le.width,Le.height,Ae.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Ae.depth,De,st,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Je,Le.width,Le.height,Ae.depth,0,De,st,Le.data)}else{W&&Ce&&t.texStorage2D(n.TEXTURE_2D,We,Je,gt[0].width,gt[0].height);for(let Se=0,ye=gt.length;Se<ye;Se++)Le=gt[Se],M.format!==$n?De!==null?W?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Pe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,st,Le.data):t.texImage2D(n.TEXTURE_2D,Se,Je,Le.width,Le.height,0,De,st,Le.data)}else if(M.isDataArrayTexture)if(W){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Je,Ae.width,Ae.height,Ae.depth),Pe)if(M.layerUpdates.size>0){let Se=Th(Ae.width,Ae.height,M.format,M.type);for(let ye of M.layerUpdates){let He=Ae.data.subarray(ye*Se/Ae.data.BYTES_PER_ELEMENT,(ye+1)*Se/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Ae.width,Ae.height,1,De,st,He)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,st,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,Ae.width,Ae.height,Ae.depth,0,De,st,Ae.data);else if(M.isData3DTexture)W?(Ce&&t.texStorage3D(n.TEXTURE_3D,We,Je,Ae.width,Ae.height,Ae.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,st,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Je,Ae.width,Ae.height,Ae.depth,0,De,st,Ae.data);else if(M.isFramebufferTexture){if(Ce)if(W)t.texStorage2D(n.TEXTURE_2D,We,Je,Ae.width,Ae.height);else{let Se=Ae.width,ye=Ae.height;for(let He=0;He<We;He++)t.texImage2D(n.TEXTURE_2D,He,Je,Se,ye,0,De,st,null),Se>>=1,ye>>=1}}else if(gt.length>0){if(W&&Ce){let Se=Jt(gt[0]);t.texStorage2D(n.TEXTURE_2D,We,Je,Se.width,Se.height)}for(let Se=0,ye=gt.length;Se<ye;Se++)Le=gt[Se],W?Pe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,De,st,Le):t.texImage2D(n.TEXTURE_2D,Se,Je,De,st,Le);M.generateMipmaps=!1}else if(W){if(Ce){let Se=Jt(Ae);t.texStorage2D(n.TEXTURE_2D,We,Je,Se.width,Se.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,st,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Je,De,st,Ae);g(M)&&m(me),tt.__version=de.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ee(D,M,Q){if(M.image.length!==6)return;let me=Rt(D,M),we=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Q);let de=i.get(we);if(we.version!==de.__version||me===!0){t.activeTexture(n.TEXTURE0+Q);let tt=kt.getPrimaries(kt.workingColorSpace),Ie=M.colorSpace===_i?null:kt.getPrimaries(M.colorSpace),$e=M.colorSpace===_i||tt===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,De=[];for(let ye=0;ye<6;ye++)!Ze&&!Ae?De[ye]=_(M.image[ye],!0,s.maxCubemapSize):De[ye]=Ae?M.image[ye].image:M.image[ye],De[ye]=on(M,De[ye]);let st=De[0],Je=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),gt=I(M.internalFormat,Je,Le,M.colorSpace),W=M.isVideoTexture!==!0,Ce=de.__version===void 0||me===!0,Pe=we.dataReady,We=C(M,st);ft(n.TEXTURE_CUBE_MAP,M);let Se;if(Ze){W&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,gt,st.width,st.height);for(let ye=0;ye<6;ye++){Se=De[ye].mipmaps;for(let He=0;He<Se.length;He++){let xt=Se[He];M.format!==$n?Je!==null?W?Pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,xt.width,xt.height,Je,xt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,gt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,xt.width,xt.height,Je,Le,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,gt,xt.width,xt.height,0,Je,Le,xt.data)}}}else{if(Se=M.mipmaps,W&&Ce){Se.length>0&&We++;let ye=Jt(De[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,gt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){W?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,De[ye].width,De[ye].height,Je,Le,De[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,De[ye].width,De[ye].height,0,Je,Le,De[ye].data);for(let He=0;He<Se.length;He++){let Gt=Se[He].image[ye].image;W?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,Gt.width,Gt.height,Je,Le,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,gt,Gt.width,Gt.height,0,Je,Le,Gt.data)}}else{W?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Je,Le,De[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,Je,Le,De[ye]);for(let He=0;He<Se.length;He++){let xt=Se[He];W?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,Je,Le,xt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,gt,Je,Le,xt.image[ye])}}}g(M)&&m(n.TEXTURE_CUBE_MAP),de.__version=we.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ve(D,M,Q,me,we,de){let tt=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),$e=I(Q.internalFormat,tt,Ie,Q.colorSpace),Ze=i.get(M),Ae=i.get(Q);if(Ae.__renderTarget=M,!Ze.__hasExternalTextures){let De=Math.max(1,M.width>>de),st=Math.max(1,M.height>>de);we===n.TEXTURE_3D||we===n.TEXTURE_2D_ARRAY?t.texImage3D(we,de,$e,De,st,M.depth,0,tt,Ie,null):t.texImage2D(we,de,$e,De,st,0,tt,Ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,we,Ae.__webglTexture,0,Vt(M)):(we===n.TEXTURE_2D||we>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,we,Ae.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(D,M,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),M.depthBuffer){let me=M.depthTexture,we=me&&me.isDepthTexture?me.type:null,de=v(M.stencilBuffer,we),tt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=Vt(M);Xe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,de,M.width,M.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,de,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,D)}else{let me=M.textures;for(let we=0;we<me.length;we++){let de=me[we],tt=r.convert(de.format,de.colorSpace),Ie=r.convert(de.type),$e=I(de.internalFormat,tt,Ie,de.colorSpace),Ze=Vt(M);Q&&Xe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,$e,M.width,M.height):Xe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,$e,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$e,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function et(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(M.depthTexture);me.__renderTarget=M,(!me.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),se(M.depthTexture,0);let we=me.__webglTexture,de=Vt(M);if(M.depthTexture.format===pr)Xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0);else if(M.depthTexture.format===Pr)Xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function Tt(D){let M=i.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let me=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),me){let we=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,me.removeEventListener("dispose",we)};me.addEventListener("dispose",we),M.__depthDisposeCallback=we}M.__boundDepthTexture=me}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let me=D.texture.mipmaps;me&&me.length>0?et(M.__webglFramebuffer[0],D):et(M.__webglFramebuffer,D)}else if(Q){M.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[me]),M.__webglDepthbuffer[me]===void 0)M.__webglDepthbuffer[me]=n.createRenderbuffer(),ct(M.__webglDepthbuffer[me],D,!1);else{let we=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,de)}}else{let me=D.texture.mipmaps;if(me&&me.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ct(M.__webglDepthbuffer,D,!1);else{let we=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,de)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(D,M,Q){let me=i.get(D);M!==void 0&&Ve(me.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Tt(D)}function O(D){let M=D.texture,Q=i.get(D),me=i.get(M);D.addEventListener("dispose",U);let we=D.textures,de=D.isWebGLCubeRenderTarget===!0,tt=we.length>1;if(tt||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=M.version,o.memory.textures++),de){Q.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[Ie]=[];for(let $e=0;$e<M.mipmaps.length;$e++)Q.__webglFramebuffer[Ie][$e]=n.createFramebuffer()}else Q.__webglFramebuffer[Ie]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ie=0;Ie<M.mipmaps.length;Ie++)Q.__webglFramebuffer[Ie]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(tt)for(let Ie=0,$e=we.length;Ie<$e;Ie++){let Ze=i.get(we[Ie]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Xe(D)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ie=0;Ie<we.length;Ie++){let $e=we[Ie];Q.__webglColorRenderbuffer[Ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ie]);let Ze=r.convert($e.format,$e.colorSpace),Ae=r.convert($e.type),De=I($e.internalFormat,Ze,Ae,$e.colorSpace,D.isXRRenderTarget===!0),st=Vt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,De,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ft(n.TEXTURE_CUBE_MAP,M);for(let Ie=0;Ie<6;Ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let $e=0;$e<M.mipmaps.length;$e++)Ve(Q.__webglFramebuffer[Ie][$e],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e);else Ve(Q.__webglFramebuffer[Ie],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);g(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let Ie=0,$e=we.length;Ie<$e;Ie++){let Ze=we[Ie],Ae=i.get(Ze),De=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(De=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(De,Ae.__webglTexture),ft(De,Ze),Ve(Q.__webglFramebuffer,D,Ze,n.COLOR_ATTACHMENT0+Ie,De,0),g(Ze)&&m(De)}t.unbindTexture()}else{let Ie=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ie=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ie,me.__webglTexture),ft(Ie,M),M.mipmaps&&M.mipmaps.length>0)for(let $e=0;$e<M.mipmaps.length;$e++)Ve(Q.__webglFramebuffer[$e],D,M,n.COLOR_ATTACHMENT0,Ie,$e);else Ve(Q.__webglFramebuffer,D,M,n.COLOR_ATTACHMENT0,Ie,0);g(M)&&m(Ie),t.unbindTexture()}D.depthBuffer&&Tt(D)}function Zt(D){let M=D.textures;for(let Q=0,me=M.length;Q<me;Q++){let we=M[Q];if(g(we)){let de=A(D),tt=i.get(we).__webglTexture;t.bindTexture(de,tt),m(de),t.unbindTexture()}}}let _t=[],ht=[];function Ye(D){if(D.samples>0){if(Xe(D)===!1){let M=D.textures,Q=D.width,me=D.height,we=n.COLOR_BUFFER_BIT,de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=i.get(D),Ie=M.length>1;if(Ie)for(let Ze=0;Ze<M.length;Ze++)t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let $e=D.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ze=0;Ze<M.length;Ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(we|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(we|=n.STENCIL_BUFFER_BIT)),Ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Ze]);let Ae=i.get(M[Ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,Q,me,0,0,Q,me,we,n.NEAREST),l===!0&&(_t.length=0,ht.length=0,_t.push(n.COLOR_ATTACHMENT0+Ze),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_t.push(de),ht.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ie)for(let Ze=0;Ze<M.length;Ze++){t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Ze]);let Ae=i.get(M[Ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let M=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Vt(D){return Math.min(s.maxSamples,D.samples)}function Xe(D){let M=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(D){let M=o.render.frame;u.get(D)!==M&&(u.set(D,M),D.update())}function on(D,M){let Q=D.colorSpace,me=D.format,we=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==bs&&Q!==_i&&(kt.getTransfer(Q)===Yt?(me!==$n||we!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),M}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=K,this.setTexture2D=se,this.setTexture2DArray=fe,this.setTexture3D=Te,this.setTextureCube=oe,this.rebindTextures=xn,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=Xe}function S_(n,e){function t(i,s=_i){let r,o=kt.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fh)return n.BYTE;if(i===dh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Cr)return n.HALF_FLOAT;if(i===gh)return n.ALPHA;if(i===xh)return n.RGB;if(i===$n)return n.RGBA;if(i===pr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===xl)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===yh)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===ko||i===zo||i===Ho||i===Vo)if(o===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Ml||i===wl||i===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Tl||i===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Tl)return o===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Gl||i===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return o===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qn({vertexShader:E_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Vi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",g=new kh,m={},A=t.getContextAttributes(),I=null,v=null,C=[],P=[],U=new mt,H=null,E=new En;E.viewport=new Kt;let T=new En;T.viewport=new Kt;let V=[E,T],K=new nl,ne=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let Ee=C[ve];return Ee===void 0&&(Ee=new vr,C[ve]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ve){let Ee=C[ve];return Ee===void 0&&(Ee=new vr,C[ve]=Ee),Ee.getGripSpace()},this.getHand=function(ve){let Ee=C[ve];return Ee===void 0&&(Ee=new vr,C[ve]=Ee),Ee.getHandSpace()};function se(ve){let Ee=P.indexOf(ve.inputSource);if(Ee===-1)return;let Ve=C[Ee];Ve!==void 0&&(Ve.update(ve.inputSource,ve.frame,c||o),Ve.dispatchEvent({type:ve.type,data:ve.inputSource}))}function fe(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",Te);for(let ve=0;ve<C.length;ve++){let Ee=P[ve];Ee!==null&&(P[ve]=null,C[ve].disconnect(Ee))}ne=null,ae=null,g.reset();for(let ve in m)delete m[ve];e.setRenderTarget(I),p=null,d=null,h=null,s=null,v=null,bt.stop(),i.isPresenting=!1,e.setPixelRatio(H),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){r=ve,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){a=ve,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ve){c=ve},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ve){if(s=ve,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",Te),A.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(U),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,ct=null,et=null;A.depth&&(et=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=A.stencil?Pr:pr,ct=A.stencil?Ir:ss);let Tt={colorFormat:t.RGBA8,depthFormat:et,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ei(d.textureWidth,d.textureHeight,{format:$n,type:xi,depthTexture:new Ao(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ve={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ei(p.framebufferWidth,p.framebufferHeight,{format:$n,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Te(ve){for(let Ee=0;Ee<ve.removed.length;Ee++){let Ve=ve.removed[Ee],ct=P.indexOf(Ve);ct>=0&&(P[ct]=null,C[ct].disconnect(Ve))}for(let Ee=0;Ee<ve.added.length;Ee++){let Ve=ve.added[Ee],ct=P.indexOf(Ve);if(ct===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=P.length){P.push(Ve),ct=Tt;break}else if(P[Tt]===null){P[Tt]=Ve,ct=Tt;break}if(ct===-1)break}let et=C[ct];et&&et.connect(Ve)}}let oe=new G,Ue=new G;function ke(ve,Ee,Ve){oe.setFromMatrixPosition(Ee.matrixWorld),Ue.setFromMatrixPosition(Ve.matrixWorld);let ct=oe.distanceTo(Ue),et=Ee.projectionMatrix.elements,Tt=Ve.projectionMatrix.elements,xn=et[14]/(et[10]-1),O=et[14]/(et[10]+1),Zt=(et[9]+1)/et[5],_t=(et[9]-1)/et[5],ht=(et[8]-1)/et[0],Ye=(Tt[8]+1)/Tt[0],Vt=xn*ht,Xe=xn*Ye,Mt=ct/(-ht+Ye),on=Mt*-ht;if(Ee.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.translateX(on),ve.translateZ(Mt),ve.matrixWorld.compose(ve.position,ve.quaternion,ve.scale),ve.matrixWorldInverse.copy(ve.matrixWorld).invert(),et[10]===-1)ve.projectionMatrix.copy(Ee.projectionMatrix),ve.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{let Jt=xn+Mt,D=O+Mt,M=Vt-on,Q=Xe+(ct-on),me=Zt*O/D*Jt,we=_t*O/D*Jt;ve.projectionMatrix.makePerspective(M,Q,me,we,Jt,D),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert()}}function Qe(ve,Ee){Ee===null?ve.matrixWorld.copy(ve.matrix):ve.matrixWorld.multiplyMatrices(Ee.matrixWorld,ve.matrix),ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(s===null)return;let Ee=ve.near,Ve=ve.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ve=g.depthFar)),K.near=T.near=E.near=Ee,K.far=T.far=E.far=Ve,(ne!==K.near||ae!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),ne=K.near,ae=K.far),K.layers.mask=ve.layers.mask|6,E.layers.mask=K.layers.mask&3,T.layers.mask=K.layers.mask&5;let ct=ve.parent,et=K.cameras;Qe(K,ct);for(let Tt=0;Tt<et.length;Tt++)Qe(et[Tt],ct);et.length===2?ke(K,E,T):K.projectionMatrix.copy(E.projectionMatrix),ft(ve,K,ct)};function ft(ve,Ee,Ve){Ve===null?ve.matrix.copy(Ee.matrixWorld):(ve.matrix.copy(Ve.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(Ee.matrixWorld)),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(Ee.projectionMatrix),ve.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ve.isPerspectiveCamera&&(ve.fov=gr*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ve){l=ve,d!==null&&(d.fixedFoveation=ve),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ve)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(ve){return m[ve]};let Rt=null;function Ke(ve,Ee){if(u=Ee.getViewerPose(c||o),x=Ee,u!==null){let Ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ct=!1;Ve.length!==K.cameras.length&&(K.cameras.length=0,ct=!0);for(let O=0;O<Ve.length;O++){let Zt=Ve[O],_t=null;if(p!==null)_t=p.getViewport(Zt);else{let Ye=h.getViewSubImage(d,Zt);_t=Ye.viewport,O===0&&(e.setRenderTargetTextures(v,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(v))}let ht=V[O];ht===void 0&&(ht=new En,ht.layers.enable(O),ht.viewport=new Kt,V[O]=ht),ht.matrix.fromArray(Zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(_t.x,_t.y,_t.width,_t.height),O===0&&(K.matrix.copy(ht.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ct===!0&&K.cameras.push(ht)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let O=h.getDepthInformation(Ve[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(et&&et.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let O=0;O<Ve.length;O++){let Zt=Ve[O].camera;if(Zt){let _t=m[Zt];_t||(_t=new Ro,m[Zt]=_t);let ht=h.getCameraImage(Zt);_t.sourceTexture=ht}}}}for(let Ve=0;Ve<C.length;Ve++){let ct=P[Ve],et=C[Ve];ct!==null&&et!==void 0&&et.update(ct,Ee,c||o)}Rt&&Rt(ve,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),x=null}let bt=new Vd;bt.setAnimationLoop(Ke),this.setAnimationLoop=function(ve){Rt=ve},this.dispose=function(){}}},Ns=new Xn,A_=new Dt;function R_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,wh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,I,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,A,I):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let A=e.get(m),I=A.envMap,v=A.envMapRotation;I&&(g.envMap.value=I,Ns.copy(v),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(Ns)),g.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=I*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let A=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,I){let v=I.program;i.uniformBlockBinding(A,v)}function c(A,I){let v=s[A.id];v===void 0&&(x(A),v=u(A),s[A.id]=v,A.addEventListener("dispose",g));let C=I.program;i.updateUBOMapping(A,C);let P=e.render.frame;r[A.id]!==P&&(d(A),r[A.id]=P)}function u(A){let I=h();A.__bindingPointIndex=I;let v=n.createBuffer(),C=A.__size,P=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,v),v}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let I=s[A.id],v=A.uniforms,C=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let P=0,U=v.length;P<U;P++){let H=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,T=H.length;E<T;E++){let V=H[E];if(p(V,P,E,C)===!0){let K=V.__offset,ne=Array.isArray(V.value)?V.value:[V.value],ae=0;for(let se=0;se<ne.length;se++){let fe=ne[se],Te=_(fe);typeof fe=="number"||typeof fe=="boolean"?(V.__data[0]=fe,n.bufferSubData(n.UNIFORM_BUFFER,K+ae,V.__data)):fe.isMatrix3?(V.__data[0]=fe.elements[0],V.__data[1]=fe.elements[1],V.__data[2]=fe.elements[2],V.__data[3]=0,V.__data[4]=fe.elements[3],V.__data[5]=fe.elements[4],V.__data[6]=fe.elements[5],V.__data[7]=0,V.__data[8]=fe.elements[6],V.__data[9]=fe.elements[7],V.__data[10]=fe.elements[8],V.__data[11]=0):(fe.toArray(V.__data,ae),ae+=Te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,V.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,I,v,C){let P=A.value,U=I+"_"+v;if(C[U]===void 0)return typeof P=="number"||typeof P=="boolean"?C[U]=P:C[U]=P.clone(),!0;{let H=C[U];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return C[U]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function x(A){let I=A.uniforms,v=0,C=16;for(let U=0,H=I.length;U<H;U++){let E=Array.isArray(I[U])?I[U]:[I[U]];for(let T=0,V=E.length;T<V;T++){let K=E[T],ne=Array.isArray(K.value)?K.value:[K.value];for(let ae=0,se=ne.length;ae<se;ae++){let fe=ne[ae],Te=_(fe),oe=v%C,Ue=oe%Te.boundary,ke=oe+Ue;v+=Ue,ke!==0&&C-ke<Te.storage&&(v+=C-ke),K.__data=new Float32Array(Te.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=Te.storage}}}let P=v%C;return P>0&&(v+=C-P),A.__size=v,A.__cache={},this}function _(A){let I={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(I.boundary=4,I.storage=4):A.isVector2?(I.boundary=8,I.storage=8):A.isVector3||A.isColor?(I.boundary=16,I.storage=12):A.isVector4?(I.boundary=16,I.storage=16):A.isMatrix3?(I.boundary=48,I.storage=48):A.isMatrix4?(I.boundary=64,I.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),I}function g(A){let I=A.target;I.removeEventListener("dispose",g);let v=o.indexOf(I.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Nr=class{constructor(e={}){let{canvas:t=dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,A=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=hn;let P=0,U=0,H=null,E=-1,T=null,V=new Kt,K=new Kt,ne=null,ae=new lt(0),se=0,fe=t.width,Te=t.height,oe=1,Ue=null,ke=null,Qe=new Kt(0,0,fe,Te),ft=new Kt(0,0,fe,Te),Rt=!1,Ke=new Mr,bt=!1,ve=!1,Ee=new Dt,Ve=new G,ct=new Kt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function xn(){return H===null?oe:1}let O=i;function Zt(b,B){return t.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let B="webgl2";if(O=Zt(B,b),O===null)throw Zt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let _t,ht,Ye,Vt,Xe,Mt,on,Jt,D,M,Q,me,we,de,tt,Ie,$e,Ze,Ae,De,st,Je,Le,gt;function W(){_t=new Yx(O),_t.init(),Je=new S_(O,_t),ht=new zx(O,_t,e,Je),Ye=new M_(O,_t),ht.reversedDepthBuffer&&d&&Ye.buffers.depth.setReversed(!0),Vt=new Jx(O),Xe=new c_,Mt=new w_(O,_t,Ye,Xe,ht,Je,Vt),on=new Vx(v),Jt=new qx(v),D=new n0(O),Le=new Bx(O,D),M=new $x(O,D,Vt,Le),Q=new jx(O,M,D,Vt),Ae=new Kx(O,ht,Mt),Ie=new Hx(Xe),me=new l_(v,on,Jt,_t,ht,Le,Ie),we=new R_(v,Xe),de=new u_,tt=new x_(_t),Ze=new Ox(v,on,Jt,Ye,Q,p,l),$e=new v_(v,Q,ht),gt=new C_(O,Vt,ht,Ye),De=new kx(O,_t,Vt),st=new Zx(O,_t,Vt),Vt.programs=me.programs,v.capabilities=ht,v.extensions=_t,v.properties=Xe,v.renderLists=de,v.shadowMap=$e,v.state=Ye,v.info=Vt}W();let Ce=new zh(v,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=_t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b!==void 0&&(oe=b,this.setSize(fe,Te,!1))},this.getSize=function(b){return b.set(fe,Te)},this.setSize=function(b,B,q=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}fe=b,Te=B,t.width=Math.floor(b*oe),t.height=Math.floor(B*oe),q===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(fe*oe,Te*oe).floor()},this.setDrawingBufferSize=function(b,B,q){fe=b,Te=B,oe=q,t.width=Math.floor(b*q),t.height=Math.floor(B*q),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(V)},this.getViewport=function(b){return b.copy(Qe)},this.setViewport=function(b,B,q,Y){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,B,q,Y),Ye.viewport(V.copy(Qe).multiplyScalar(oe).round())},this.getScissor=function(b){return b.copy(ft)},this.setScissor=function(b,B,q,Y){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,B,q,Y),Ye.scissor(K.copy(ft).multiplyScalar(oe).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(b){Ye.setScissorTest(Rt=b)},this.setOpaqueSort=function(b){Ue=b},this.setTransparentSort=function(b){ke=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,q=!0){let Y=0;if(b){let k=!1;if(H!==null){let ee=H.texture.format;k=ee===vl||ee===_l||ee===yl}if(k){let ee=H.texture.type,he=ee===xi||ee===ss||ee===Rr||ee===Ir||ee===ml||ee===gl,le=Ze.getClearColor(),ue=Ze.getClearAlpha(),be=le.r,ge=le.g,X=le.b;he?(x[0]=be,x[1]=ge,x[2]=X,x[3]=ue,O.clearBufferuiv(O.COLOR,0,x)):(_[0]=be,_[1]=ge,_[2]=X,_[3]=ue,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}B&&(Y|=O.DEPTH_BUFFER_BIT),q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ze.dispose(),de.dispose(),tt.dispose(),Xe.dispose(),on.dispose(),Jt.dispose(),Q.dispose(),Le.dispose(),gt.dispose(),me.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",en),Ce.removeEventListener("sessionend",eo),y.stop()};function Pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=Vt.autoReset,B=$e.enabled,q=$e.autoUpdate,Y=$e.needsUpdate,k=$e.type;W(),Vt.autoReset=b,$e.enabled=B,$e.autoUpdate=q,$e.needsUpdate=Y,$e.type=k}function Se(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){let B=b.target;B.removeEventListener("dispose",ye),He(B)}function He(b){xt(b),Xe.remove(b)}function xt(b){let B=Xe.get(b).programs;B!==void 0&&(B.forEach(function(q){me.releaseProgram(q)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,q,Y,k,ee){B===null&&(B=et);let he=k.isMesh&&k.matrixWorld.determinant()<0,le=qe(b,B,q,Y,k);Ye.setMaterial(Y,he);let ue=q.index,be=1;if(Y.wireframe===!0){if(ue=M.getWireframeAttribute(q),ue===void 0)return;be=2}let ge=q.drawRange,X=q.attributes.position,$=ge.start*be,ce=(ge.start+ge.count)*be;ee!==null&&($=Math.max($,ee.start*be),ce=Math.min(ce,(ee.start+ee.count)*be)),ue!==null?($=Math.max($,0),ce=Math.min(ce,ue.count)):X!=null&&($=Math.max($,0),ce=Math.min(ce,X.count));let re=ce-$;if(re<0||re===1/0)return;Le.setup(k,Y,le,q,ue);let ie,pe=De;if(ue!==null&&(ie=D.get(ue),pe=st,pe.setIndex(ie)),k.isMesh)Y.wireframe===!0?(Ye.setLineWidth(Y.wireframeLinewidth*xn()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(k.isLine){let Me=Y.linewidth;Me===void 0&&(Me=1),Ye.setLineWidth(Me*xn()),k.isLineSegments?pe.setMode(O.LINES):k.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else k.isPoints?pe.setMode(O.POINTS):k.isSprite&&pe.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))pe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Me=k._multiDrawStarts,Ge=k._multiDrawCounts,Oe=k._multiDrawCount,it=ue?D.get(ue).bytesPerElement:1,N=Xe.get(Y).currentProgram.getUniforms();for(let ot=0;ot<Oe;ot++)N.setValue(O,"_gl_DrawID",ot),pe.render(Me[ot]/it,Ge[ot])}else if(k.isInstancedMesh)pe.renderInstances($,re,k.count);else if(q.isInstancedBufferGeometry){let Me=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,Me);pe.renderInstances($,re,Ge)}else pe.render($,re)};function Gt(b,B,q){b.transparent===!0&&b.side===Vn&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,J(b,B,q),b.side=Hi,b.needsUpdate=!0,J(b,B,q),b.side=Vn):J(b,B,q)}this.compile=function(b,B,q=null){q===null&&(q=b),m=tt.get(q),m.init(B),I.push(m),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),b!==q&&b.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let Y=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ee=k.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let le=ee[he];Gt(le,q,k),Y.add(le)}else Gt(ee,q,k),Y.add(ee)}),m=I.pop(),Y},this.compileAsync=function(b,B,q=null){let Y=this.compile(b,B,q);return new Promise(k=>{function ee(){if(Y.forEach(function(he){Xe.get(he).currentProgram.isReady()&&Y.delete(he)}),Y.size===0){k(b);return}setTimeout(ee,10)}_t.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ot=null;function hi(b){Ot&&Ot(b)}function en(){y.stop()}function eo(){y.start()}let y=new Vd;y.setAnimationLoop(hi),typeof self<"u"&&y.setContext(self),this.setAnimationLoop=function(b){Ot=b,Ce.setAnimationLoop(b),b===null?y.stop():y.start()},Ce.addEventListener("sessionstart",en),Ce.addEventListener("sessionend",eo),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(B),B=Ce.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,H),m=tt.get(b,I.length),m.init(B),I.push(m),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ke.setFromProjectionMatrix(Ee,mi,B.reversedDepth),ve=this.localClippingEnabled,bt=Ie.init(this.clippingPlanes,ve),g=de.get(b,A.length),g.init(),A.push(g),Ce.enabled===!0&&Ce.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&S(ee,B,-1/0,v.sortObjects)}S(b,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Ue,ke),Tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Tt&&Ze.addToRenderList(g,b),this.info.render.frame++,bt===!0&&Ie.beginShadows();let q=m.state.shadowsArray;$e.render(q,b,B),bt===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(m.setupLights(),B.isArrayCamera){let ee=B.cameras;if(k.length>0)for(let he=0,le=ee.length;he<le;he++){let ue=ee[he];f(Y,k,b,ue)}Tt&&Ze.render(b);for(let he=0,le=ee.length;he<le;he++){let ue=ee[he];w(g,b,ue,ue.viewport)}}else k.length>0&&f(Y,k,b,B),Tt&&Ze.render(b),w(g,b,B);H!==null&&U===0&&(Mt.updateMultisampleRenderTarget(H),Mt.updateRenderTargetMipmap(H)),b.isScene===!0&&b.onAfterRender(v,b,B),Le.resetDefaultState(),E=-1,T=null,I.pop(),I.length>0?(m=I[I.length-1],bt===!0&&Ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function S(b,B,q,Y){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ke.intersectsSprite(b)){Y&&ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let he=Q.update(b),le=b.material;le.visible&&g.push(b,he,le,q,ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ke.intersectsObject(b))){let he=Q.update(b),le=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ct.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ct.copy(he.boundingSphere.center)),ct.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(le)){let ue=he.groups;for(let be=0,ge=ue.length;be<ge;be++){let X=ue[be],$=le[X.materialIndex];$&&$.visible&&g.push(b,he,$,q,ct.z,X)}}else le.visible&&g.push(b,he,le,q,ct.z,null)}}let ee=b.children;for(let he=0,le=ee.length;he<le;he++)S(ee[he],B,q,Y)}function w(b,B,q,Y){let k=b.opaque,ee=b.transmissive,he=b.transparent;m.setupLightsView(q),bt===!0&&Ie.setGlobalState(v.clippingPlanes,q),Y&&Ye.viewport(V.copy(Y)),k.length>0&&R(k,B,q),ee.length>0&&R(ee,B,q),he.length>0&&R(he,B,q),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function f(b,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Ei(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Cr:xi,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let ee=m.state.transmissionRenderTarget[Y.id],he=Y.viewport||V;ee.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);let le=v.getRenderTarget(),ue=v.getActiveCubeFace(),be=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(ae),se=v.getClearAlpha(),se<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&Ze.render(q);let ge=v.toneMapping;v.toneMapping=gi;let X=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),bt===!0&&Ie.setGlobalState(v.clippingPlanes,Y),R(b,q,Y),Mt.updateMultisampleRenderTarget(ee),Mt.updateRenderTargetMipmap(ee),_t.has("WEBGL_multisampled_render_to_texture")===!1){let $=!1;for(let ce=0,re=B.length;ce<re;ce++){let ie=B[ce],pe=ie.object,Me=ie.geometry,Ge=ie.material,Oe=ie.group;if(Ge.side===Vn&&pe.layers.test(Y.layers)){let it=Ge.side;Ge.side=Cn,Ge.needsUpdate=!0,Z(pe,q,Y,Me,Ge,Oe),Ge.side=it,Ge.needsUpdate=!0,$=!0}}$===!0&&(Mt.updateMultisampleRenderTarget(ee),Mt.updateRenderTargetMipmap(ee))}v.setRenderTarget(le,ue,be),v.setClearColor(ae,se),X!==void 0&&(Y.viewport=X),v.toneMapping=ge}function R(b,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ee=b.length;k<ee;k++){let he=b[k],le=he.object,ue=he.geometry,be=he.group,ge=he.material;ge.allowOverride===!0&&Y!==null&&(ge=Y),le.layers.test(q.layers)&&Z(le,B,q,ue,ge,be)}}function Z(b,B,q,Y,k,ee){b.onBeforeRender(v,B,q,Y,k,ee),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,B,q,Y,b,ee),k.transparent===!0&&k.side===Vn&&k.forceSinglePass===!1?(k.side=Cn,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,b,ee),k.side=Hi,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,b,ee),k.side=Vn):v.renderBufferDirect(q,B,Y,k,b,ee),b.onAfterRender(v,B,q,Y,k,ee)}function J(b,B,q){B.isScene!==!0&&(B=et);let Y=Xe.get(b),k=m.state.lights,ee=m.state.shadowsArray,he=k.state.version,le=me.getParameters(b,k.state,ee,B,q),ue=me.getProgramCacheKey(le),be=Y.programs;Y.environment=b.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(b.isMeshStandardMaterial?Jt:on).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,be===void 0&&(b.addEventListener("dispose",ye),be=new Map,Y.programs=be);let ge=be.get(ue);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===he)return Re(b,le),ge}else le.uniforms=me.getUniforms(b),b.onBeforeCompile(le,v),ge=me.acquireProgram(le,ue),be.set(ue,ge),Y.uniforms=le.uniforms;let X=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(X.clippingPlanes=Ie.uniform),Re(b,le),Y.needsLights=Ft(b),Y.lightsStateVersion=he,Y.needsLights&&(X.ambientLightColor.value=k.state.ambient,X.lightProbe.value=k.state.probe,X.directionalLights.value=k.state.directional,X.directionalLightShadows.value=k.state.directionalShadow,X.spotLights.value=k.state.spot,X.spotLightShadows.value=k.state.spotShadow,X.rectAreaLights.value=k.state.rectArea,X.ltc_1.value=k.state.rectAreaLTC1,X.ltc_2.value=k.state.rectAreaLTC2,X.pointLights.value=k.state.point,X.pointLightShadows.value=k.state.pointShadow,X.hemisphereLights.value=k.state.hemi,X.directionalShadowMap.value=k.state.directionalShadowMap,X.directionalShadowMatrix.value=k.state.directionalShadowMatrix,X.spotShadowMap.value=k.state.spotShadowMap,X.spotLightMatrix.value=k.state.spotLightMatrix,X.spotLightMap.value=k.state.spotLightMap,X.pointShadowMap.value=k.state.pointShadowMap,X.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ge,Y.uniformsList=null,ge}function _e(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=Ur.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Re(b,B){let q=Xe.get(b);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function qe(b,B,q,Y,k){B.isScene!==!0&&(B=et),Mt.resetTextureUnits();let ee=B.fog,he=Y.isMeshStandardMaterial?B.environment:null,le=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:bs,ue=(Y.isMeshStandardMaterial?Jt:on).get(Y.envMap||he),be=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),X=!!q.morphAttributes.position,$=!!q.morphAttributes.normal,ce=!!q.morphAttributes.color,re=gi;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(re=v.toneMapping);let ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=ie!==void 0?ie.length:0,Me=Xe.get(Y),Ge=m.state.lights;if(bt===!0&&(ve===!0||b!==T)){let ut=b===T&&Y.id===E;Ie.setState(Y,b,ut)}let Oe=!1;Y.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Ge.state.version||Me.outputColorSpace!==le||k.isBatchedMesh&&Me.batching===!1||!k.isBatchedMesh&&Me.batching===!0||k.isBatchedMesh&&Me.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Me.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||k.isSkinnedMesh&&Me.skinning===!1||!k.isSkinnedMesh&&Me.skinning===!0||k.isInstancedMesh&&Me.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Me.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Me.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Me.instancingMorph===!1&&k.morphTexture!==null||Me.envMap!==ue||Y.fog===!0&&Me.fog!==ee||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Ie.numPlanes||Me.numIntersection!==Ie.numIntersection)||Me.vertexAlphas!==be||Me.vertexTangents!==ge||Me.morphTargets!==X||Me.morphNormals!==$||Me.morphColors!==ce||Me.toneMapping!==re||Me.morphTargetsCount!==pe)&&(Oe=!0):(Oe=!0,Me.__version=Y.version);let it=Me.currentProgram;Oe===!0&&(it=J(Y,B,k));let N=!1,ot=!1,At=!1,nt=it.getUniforms(),at=Me.uniforms;if(Ye.useProgram(it.program)&&(N=!0,ot=!0,At=!0),Y.id!==E&&(E=Y.id,ot=!0),N||T!==b){Ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),nt.setValue(O,"projectionMatrix",b.projectionMatrix),nt.setValue(O,"viewMatrix",b.matrixWorldInverse);let Pt=nt.map.cameraPosition;Pt!==void 0&&Pt.setValue(O,Ve.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&nt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&nt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,ot=!0,At=!0)}if(k.isSkinnedMesh){nt.setOptional(O,k,"bindMatrix"),nt.setOptional(O,k,"bindMatrixInverse");let ut=k.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),nt.setValue(O,"boneTexture",ut.boneTexture,Mt))}k.isBatchedMesh&&(nt.setOptional(O,k,"batchingTexture"),nt.setValue(O,"batchingTexture",k._matricesTexture,Mt),nt.setOptional(O,k,"batchingIdTexture"),nt.setValue(O,"batchingIdTexture",k._indirectTexture,Mt),nt.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&nt.setValue(O,"batchingColorTexture",k._colorsTexture,Mt));let yt=q.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&Ae.update(k,q,it),(ot||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,nt.setValue(O,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(at.envMap.value=ue,at.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(at.envMapIntensity.value=B.environmentIntensity),ot&&(nt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Me.needsLights&&Fe(at,At),ee&&Y.fog===!0&&we.refreshFogUniforms(at,ee),we.refreshMaterialUniforms(at,Y,oe,Te,m.state.transmissionRenderTarget[b.id]),Ur.upload(O,_e(Me),at,Mt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ur.upload(O,_e(Me),at,Mt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&nt.setValue(O,"center",k.center),nt.setValue(O,"modelViewMatrix",k.modelViewMatrix),nt.setValue(O,"normalMatrix",k.normalMatrix),nt.setValue(O,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ut=Y.uniformsGroups;for(let Pt=0,Bt=ut.length;Pt<Bt;Pt++){let Wt=ut[Pt];gt.update(Wt,it),gt.bind(Wt,it)}}return it}function Fe(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Ft(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,B,q){let Y=Xe.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xe.get(b.texture).__webglTexture=B,Xe.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let q=Xe.get(b);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let ze=O.createFramebuffer();this.setRenderTarget=function(b,B=0,q=0){H=b,P=B,U=q;let Y=!0,k=null,ee=!1,he=!1;if(b){let ue=Xe.get(b);if(ue.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(ue.__webglFramebuffer===void 0)Mt.setupRenderTarget(b);else if(ue.__hasExternalTextures)Mt.rebindTextures(b,Xe.get(b.texture).__webglTexture,Xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let X=b.depthTexture;if(ue.__boundDepthTexture!==X){if(X!==null&&Xe.has(X)&&(b.width!==X.image.width||b.height!==X.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(he=!0);let ge=Xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ge[B])?k=ge[B][q]:k=ge[B],ee=!0):b.samples>0&&Mt.useMultisampledRTT(b)===!1?k=Xe.get(b).__webglMultisampledFramebuffer:Array.isArray(ge)?k=ge[q]:k=ge,V.copy(b.viewport),K.copy(b.scissor),ne=b.scissorTest}else V.copy(Qe).multiplyScalar(oe).floor(),K.copy(ft).multiplyScalar(oe).floor(),ne=Rt;if(q!==0&&(k=ze),Ye.bindFramebuffer(O.FRAMEBUFFER,k)&&Y&&Ye.drawBuffers(b,k),Ye.viewport(V),Ye.scissor(K),Ye.setScissorTest(ne),ee){let ue=Xe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,ue.__webglTexture,q)}else if(he){let ue=B;for(let be=0;be<b.textures.length;be++){let ge=Xe.get(b.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,ge.__webglTexture,q,ue)}}else if(b!==null&&q!==0){let ue=Xe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(b,B,q,Y,k,ee,he,le=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(ue=ue[he]),ue){Ye.bindFramebuffer(O.FRAMEBUFFER,ue);try{let be=b.textures[le],ge=be.format,X=be.type;if(!ht.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(X)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Y&&q>=0&&q<=b.height-k&&(b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le),O.readPixels(B,q,Y,k,Je.convert(ge),Je.convert(X),ee))}finally{let be=H!==null?Xe.get(H).__webglFramebuffer:null;Ye.bindFramebuffer(O.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,B,q,Y,k,ee,he,le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(ue=ue[he]),ue)if(B>=0&&B<=b.width-Y&&q>=0&&q<=b.height-k){Ye.bindFramebuffer(O.FRAMEBUFFER,ue);let be=b.textures[le],ge=be.format,X=be.type;if(!ht.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(X))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$),O.bufferData(O.PIXEL_PACK_BUFFER,ee.byteLength,O.STREAM_READ),b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le),O.readPixels(B,q,Y,k,Je.convert(ge),Je.convert(X),0);let ce=H!==null?Xe.get(H).__webglFramebuffer:null;Ye.bindFramebuffer(O.FRAMEBUFFER,ce);let re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pd(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ee),O.deleteBuffer($),O.deleteSync(re),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,q=0){let Y=Math.pow(2,-q),k=Math.floor(b.image.width*Y),ee=Math.floor(b.image.height*Y),he=B!==null?B.x:0,le=B!==null?B.y:0;Mt.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,he,le,k,ee),Ye.unbindTexture()};let dt=O.createFramebuffer(),pt=O.createFramebuffer();this.copyTextureToTexture=function(b,B,q=null,Y=null,k=0,ee=null){ee===null&&(k!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=k,k=0):ee=0);let he,le,ue,be,ge,X,$,ce,re,ie=b.isCompressedTexture?b.mipmaps[ee]:b.image;if(q!==null)he=q.max.x-q.min.x,le=q.max.y-q.min.y,ue=q.isBox3?q.max.z-q.min.z:1,be=q.min.x,ge=q.min.y,X=q.isBox3?q.min.z:0;else{let yt=Math.pow(2,-k);he=Math.floor(ie.width*yt),le=Math.floor(ie.height*yt),b.isDataArrayTexture?ue=ie.depth:b.isData3DTexture?ue=Math.floor(ie.depth*yt):ue=1,be=0,ge=0,X=0}Y!==null?($=Y.x,ce=Y.y,re=Y.z):($=0,ce=0,re=0);let pe=Je.convert(B.format),Me=Je.convert(B.type),Ge;B.isData3DTexture?(Mt.setTexture3D(B,0),Ge=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Mt.setTexture2DArray(B,0),Ge=O.TEXTURE_2D_ARRAY):(Mt.setTexture2D(B,0),Ge=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Oe=O.getParameter(O.UNPACK_ROW_LENGTH),it=O.getParameter(O.UNPACK_IMAGE_HEIGHT),N=O.getParameter(O.UNPACK_SKIP_PIXELS),ot=O.getParameter(O.UNPACK_SKIP_ROWS),At=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ie.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,be),O.pixelStorei(O.UNPACK_SKIP_ROWS,ge),O.pixelStorei(O.UNPACK_SKIP_IMAGES,X);let nt=b.isDataArrayTexture||b.isData3DTexture,at=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let yt=Xe.get(b),ut=Xe.get(B),Pt=Xe.get(yt.__renderTarget),Bt=Xe.get(ut.__renderTarget);Ye.bindFramebuffer(O.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Wt=0;Wt<ue;Wt++)nt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(b).__webglTexture,k,X+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,ee,re+Wt)),O.blitFramebuffer(be,ge,he,le,$,ce,he,le,O.DEPTH_BUFFER_BIT,O.NEAREST);Ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Xe.has(b)){let yt=Xe.get(b),ut=Xe.get(B);Ye.bindFramebuffer(O.READ_FRAMEBUFFER,dt),Ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,pt);for(let Pt=0;Pt<ue;Pt++)nt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,k,X+Pt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,k),at?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,ee,re+Pt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,ee),k!==0?O.blitFramebuffer(be,ge,he,le,$,ce,he,le,O.COLOR_BUFFER_BIT,O.NEAREST):at?O.copyTexSubImage3D(Ge,ee,$,ce,re+Pt,be,ge,he,le):O.copyTexSubImage2D(Ge,ee,$,ce,be,ge,he,le);Ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else at?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Ge,ee,$,ce,re,he,le,ue,pe,Me,ie.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ge,ee,$,ce,re,he,le,ue,pe,ie.data):O.texSubImage3D(Ge,ee,$,ce,re,he,le,ue,pe,Me,ie):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ee,$,ce,he,le,pe,Me,ie.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ee,$,ce,ie.width,ie.height,pe,ie.data):O.texSubImage2D(O.TEXTURE_2D,ee,$,ce,he,le,pe,Me,ie);O.pixelStorei(O.UNPACK_ROW_LENGTH,Oe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,it),O.pixelStorei(O.UNPACK_SKIP_PIXELS,N),O.pixelStorei(O.UNPACK_SKIP_ROWS,ot),O.pixelStorei(O.UNPACK_SKIP_IMAGES,At),ee===0&&B.generateMipmaps&&O.generateMipmap(Ge),Ye.unbindTexture()},this.initRenderTarget=function(b){Xe.get(b).__webglFramebuffer===void 0&&Mt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Mt.setTextureCube(b,0):b.isData3DTexture?Mt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Mt.setTexture2DArray(b,0):Mt.setTexture2D(b,0),Ye.unbindTexture()},this.resetState=function(){P=0,U=0,H=null,Ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var os=["#f4f1ea","#c9b08a","#a8a39b","#e7a58f","#8a5a3c","#a9744a","#2f3440","#5b6270","#d8495a","#6fa3c8","#f0c75e","#5f8f52","#39705a","#7a5fb0","#8fc7b5","#e77fa8","#ef8b3a","#b5475f","#94404a","#1f4fa3","#2f8f9d","#e3dcf2","#4a3f66","#17191f"];var Gn="#6b4630",Gh="#5b6270",Yd="#4d8052",I_="#3b6b52",rs="#a8a39b",ni="#f4f1ea",jt="#2f3440",Wh=(n,e,t,i=Gn)=>[[-n,-e],[n,-e],[-n,e],[n,e]].map(([s,r])=>["b",s,t/2,r,.08,t,.08,i]),zt=[{n:"Floor",g:"Build",p:[["b",0,.125,0,2,.25,2,"t"]],s:1},{n:"Wall",g:"Build",p:[["b",0,1.5,0,2,3,.16,"t"]],s:2},{n:"Low wall",g:"Build",p:[["b",0,.5,0,2,1,.16,"t"]],s:2},{n:"Doorway",g:"Build",p:[["b",-.78,1.5,0,.44,3,.16,"t"],["b",.78,1.5,0,.44,3,.16,"t"],["b",0,2.65,0,1.12,.7,.16,"t"],["b",-.52,1.15,0,.08,2.3,.24,ni],["b",.52,1.15,0,.08,2.3,.24,ni],["b",0,2.32,0,1.12,.08,.24,ni]],c:[[-.78,0,0,.44,3,.16],[.78,0,0,.44,3,.16],[0,2.3,0,1.1,.7,.16]],s:2},{n:"Window",g:"Build",p:[["b",0,.5,0,2,1,.16,"t"],["b",0,2.6,0,2,.8,.16,"t"],["b",-.8,1.6,0,.4,1.2,.16,"t"],["b",.8,1.6,0,.4,1.2,.16,"t"],["b",0,1.6,0,1.2,1.2,.04,"*"],["b",0,1.6,0,.06,1.2,.1,ni],["b",0,1.6,0,1.2,.06,.1,ni],["b",0,.98,.04,1.36,.07,.3,ni]],c:[[0,0,0,2,3,.16]],s:2},{n:"Roof",g:"Build",p:[["r",0,0,0,2.02,1,2,"t"]],c:[[0,0,-.5,2,.5,1],[0,0,.5,2,1,1]],s:1},{n:"Gable",g:"Build",p:[["g",0,0,0,2,1,.16,"t"]],c:[[0,0,0,2,.7,.16]],s:2},{n:"Pillar",g:"Build",p:[["b",0,1.5,0,.24,3,.24,"t"],["b",0,.1,0,.36,.2,.36,"t"],["b",0,2.92,0,.36,.16,.36,"t"]]},{n:"Stairs",g:"Build",p:[0,1,2,3,4,5].map(n=>["b",0,.25+n*.25,-1.67+n*.667,1.9,.5+n*.5,.667,(n%2,"t")]),c:[0,1,2,3,4,5].map(n=>[0,0,-1.67+n*.667,1.9,.5+n*.5,.667]),s:0},{n:"Fence",g:"Outside",p:[["b",0,.72,0,2,.09,.05,"t"],["b",0,.35,0,2,.09,.05,"t"],...[-.85,-.51,-.17,.17,.51,.85].map(n=>["b",n,.48,.03,.13,.96,.05,"t"])],c:[[0,0,0,2,.96,.14]]},{n:"Path stone",g:"Outside",p:[["b",0,.03,0,.92,.06,.92,"t",.06]],c:[]},{n:"Glass wall",g:"Build",p:[["b",0,1.5,0,1.88,2.9,.03,"*"],["b",0,.05,0,2,.1,.12,"t"],["b",0,2.95,0,2,.1,.12,"t"],["b",-.96,1.5,0,.08,3,.12,"t"],["b",.96,1.5,0,.08,3,.12,"t"]],c:[[0,0,0,2,3,.12]],s:2},{n:"Block",g:"Build",p:[["b",0,.5,0,1,1,1,"t"]]},{n:"Small block",g:"Build",p:[["b",0,.25,0,.5,.5,.5,"t"]]},{n:"Drum",g:"Build",p:[["c",0,.5,0,1,1,1,"t"]]},{n:"Porch lamp",g:"Outside",p:[["c",0,.06,0,.34,.12,.34,jt],["c",0,1.1,0,.09,2.1,.09,jt],["b",0,2.34,0,.24,.32,.24,"*"],["k",0,2.6,0,.46,.2,.46,jt]],c:[[0,0,0,.2,2.6,.2]],pool:3.4},{n:"Chair",g:"Rooms",p:[...Wh(.19,.19,.45),["b",0,.48,0,.48,.07,.48,"t"],["b",0,.82,-.21,.48,.6,.06,"t"]],c:[[0,0,0,.48,.5,.48]],sit:.5},{n:"Table",g:"Rooms",p:[...Wh(.52,.32,.72),["b",0,.76,0,1.3,.08,.86,"t"]],c:[[0,0,0,1.3,.8,.86]]},{n:"Sofa",g:"Rooms",p:[["b",0,.24,.02,1.9,.34,.82,"t"],["b",0,.6,-.32,1.9,.56,.22,"t"],["b",-.88,.46,.02,.2,.5,.82,"t"],["b",.88,.46,.02,.2,.5,.82,"t"],["b",-.4,.45,.08,.74,.12,.62,ni],["b",.4,.45,.08,.74,.12,.62,ni]],c:[[0,0,0,1.9,.5,.85],[0,0,-.32,1.9,.88,.22]],sit:.5},{n:"Bed",g:"Rooms",p:[["b",0,.2,0,1.4,.26,2,Gn],["b",0,.42,.05,1.34,.22,1.88,ni],["b",0,.47,.35,1.4,.2,1.3,"t"],["b",0,.6,-1,1.4,.9,.1,Gn],["b",0,.58,-.68,.8,.14,.36,"#ffffff"]],c:[[0,0,0,1.4,.56,2.1]]},{n:"Bookshelf",g:"Rooms",p:[["b",0,1,-.16,1.2,2,.04,"t"],["b",-.58,1,0,.05,2,.34,"t"],["b",.58,1,0,.05,2,.34,"t"],...[.03,.5,.98,1.46,1.97].map(n=>["b",0,n,0,1.2,.05,.34,"t"]),...[[-.42,.2,"#94404a"],[-.3,.2,"#1f4fa3"],[-.18,.2,"#f0c75e"],[.2,.2,"#5f8f52"],[.35,.2,"#7a5fb0"],[-.4,.68,"#2f8f9d"],[-.2,.68,"#e7a58f"],[0,.68,"#2f3440"],[.3,.68,"#d8495a"],[-.35,1.16,"#ef8b3a"],[-.1,1.16,"#6fa3c8"],[.1,1.16,"#94404a"],[.4,1.16,"#39705a"],[-.3,1.64,"#e3dcf2"],[.15,1.64,"#1f4fa3"]].map(([n,e,t])=>["b",n,e+.02,.02,.1,.32,.22,t])],c:[[0,0,0,1.2,2,.36]]},{n:"Rug",g:"Rooms",p:[["b",0,.012,0,2.4,.024,1.7,"t"],["b",0,.018,0,2.1,.024,1.4,ni],["b",0,.024,0,1.94,.024,1.24,"t"]],c:[]},{n:"Floor lamp",g:"Rooms",p:[["c",0,.03,0,.34,.06,.34,jt],["c",0,.8,0,.05,1.5,.05,jt],["c",0,1.6,0,.4,.34,.4,"*"]],c:[[0,0,0,.2,1.7,.2]],pool:2.4},{n:"Desk",g:"Rooms",p:[...Wh(.62,.28,.7,Gh),["b",0,.74,0,1.4,.06,.7,"t"],["b",0,1.06,-.08,.56,.46,.4,ni],["b",0,1.08,.13,.42,.32,.02,"*"],["b",0,.8,.24,.5,.04,.16,rs]],c:[[0,0,0,1.4,.8,.7]]},{n:"Fireplace",g:"Rooms",p:[["b",-.66,.55,0,.3,1.1,.5,"t"],["b",.66,.55,0,.3,1.1,.5,"t"],["b",0,1.2,0,1.76,.2,.6,"t"],["b",0,2.15,-.08,1,1.7,.36,"t"],["b",0,.55,-.2,1.02,1.1,.1,jt],["k",0,.4,0,.5,.55,.3,"*"],["c",0,.1,.02,.12,.7,.12,Gn,0,0,1.57]],c:[[0,0,0,1.7,3,.5]],pool:2.6},{n:"Planter",g:"Outside",p:[["b",0,.2,0,.8,.4,.8,"t"],["b",0,.41,0,.66,.04,.66,"#4a3328"]]},{n:"Tree",g:"Outside",p:[["c",0,1,0,.3,2,.3,Gn],["s",0,2.7,0,2.2,1.8,2.2,"t"],["s",.5,3.5,.3,1.4,1.2,1.4,"t"],["s",-.6,3.1,-.4,1.3,1.1,1.3,"t"]],c:[[0,0,0,.4,2,.4]]},{n:"Pine",g:"Outside",p:[["c",0,.4,0,.26,.8,.26,Gn],["k",0,1.5,0,2,1.7,2,"t"],["k",0,2.5,0,1.6,1.5,1.6,"t"],["k",0,3.4,0,1.1,1.4,1.1,"t"]],c:[[0,0,0,.4,2,.4]]},{n:"Bush",g:"Outside",p:[["s",0,.4,0,1.1,.9,1,"t"],["s",.4,.3,.2,.7,.6,.7,"t"]],c:[[0,0,0,.8,.7,.8]]},{n:"Flowers",g:"Outside",p:[...[[-.3,.1],[.1,-.3],[.3,.25],[-.05,.3],[-.25,-.25],[.35,-.1],[.02,0]].flatMap(([n,e],t)=>[["b",n,.16,e,.03,.32,.03,Yd],["s",n,.34+t%3*.05,e,.17,.13,.17,"t"]])],c:[]},{n:"Rock",g:"Outside",p:[["s",0,.3,0,1,.8,.8,"t"],["s",.4,.16,.3,.5,.4,.5,"t"]],c:[[0,0,0,.8,.6,.7]]},{n:"Bench",g:"Outside",p:[["b",-.7,.22,0,.08,.44,.4,jt],["b",.7,.22,0,.08,.44,.4,jt],["b",0,.46,0,1.7,.07,.46,"t"],["b",0,.78,-.22,1.7,.3,.05,"t"],["b",-.7,.66,-.2,.06,.5,.06,jt],["b",.7,.66,-.2,.06,.5,.06,jt]],c:[[0,0,0,1.7,.5,.5]],sit:.5},{n:"Music box",g:"Fun",p:[["b",0,.4,0,1,.8,.56,"t"],["b",0,.86,.04,.9,.1,.44,jt],...[-.3,-.1,.1,.3].map((n,e)=>["b",n,.93,.04,.14,.05,.3,["#d8495a","#f0c75e","#8fc7b5","#e3dcf2"][e]]),["c",-.24,.42,.28,.34,.06,.34,jt,0,1.57],["c",.24,.42,.28,.34,.06,.34,jt,0,1.57]],c:[[0,0,0,1,.95,.56]]},{n:"Picture",g:"Rooms",p:[["b",0,1.7,.1,.9,.7,.05,Gn],["b",0,1.7,.13,.76,.56,.02,"t"],["b",0,1.55,.145,.76,.22,.01,I_],["s",.18,1.8,.14,.16,.16,.03,"#f0c75e"]],c:[]},{n:"Counter",g:"Rooms",p:[["b",0,.42,0,1,.84,.6,"t"],["b",0,.88,0,1.04,.07,.66,ni],["b",0,.6,.31,.3,.03,.03,jt]],c:[[0,0,0,1,.92,.62]]},{n:"Stove",g:"Rooms",p:[["b",0,.44,0,.9,.88,.62,"t"],["b",0,.4,.32,.66,.4,.02,jt],["b",0,.9,0,.9,.04,.62,jt],["c",-.2,.94,0,.26,.03,.26,Gh],["c",.22,.94,0,.26,.03,.26,Gh]],c:[[0,0,0,.9,.95,.62]]},{n:"Fridge",g:"Rooms",p:[["b",0,.9,0,.8,1.8,.7,"t"],["b",0,1.2,.36,.78,.02,.01,jt],["b",-.3,1.45,.37,.04,.3,.04,rs],["b",-.3,.85,.37,.04,.5,.04,rs]],c:[[0,0,0,.8,1.8,.7]]},{n:"Bathtub",g:"Rooms",p:[["b",0,.3,0,1.7,.56,.8,"t"],["b",0,.585,0,1.5,.02,.62,"#9fd3e6"],["b",-.76,.74,0,.05,.3,.05,rs],["b",-.68,.88,0,.2,.05,.05,rs]],c:[[0,0,0,1.7,.58,.8]]},{n:"String lights",g:"Outside",p:[["b",0,2.62,0,4,.02,.02,jt],...[-1.8,-1.2,-.6,0,.6,1.2,1.8].map((n,e)=>["s",n,2.52-e%2*.04,0,.14,.18,.14,"*"])],c:[],pool:2.4},{n:"Pond",g:"Outside",p:[["c",0,.05,0,2.6,.12,2.2,rs],["c",0,.1,0,2.2,.06,1.8,"#3f7f9c"],["c",.4,.14,.2,.4,.02,.4,Yd],["s",.42,.2,.2,.16,.1,.16,"#e77fa8"]],c:[]},{n:"Campfire",g:"Outside",p:[...[0,1,2,3,4,5,6].map(n=>["s",Math.cos(n*.9)*.48,.08,Math.sin(n*.9)*.48,.26,.2,.26,rs]),["c",0,.14,0,.12,.8,.12,Gn,.5,0,1.4],["c",0,.14,0,.12,.8,.12,Gn,2,0,1.4],["k",0,.45,0,.5,.8,.5,"*"]],c:[[0,0,0,.8,.4,.8]],pool:4},{n:"Statue",g:"Fun",p:[["b",0,.3,0,1,.6,1,rs],["c",0,1.05,0,.5,.9,.4,"t"],["s",0,1.75,0,.5,.55,.5,"t"],["k",-.15,2.05,0,.14,.24,.14,"t"],["k",.15,2.05,0,.14,.24,.14,"t"],["b",.34,1.35,.1,.14,.7,.14,"t",0,0,-.9]],c:[[0,0,0,1,2,1]]},{n:"Arcade",g:"Fun",p:[["b",0,.9,-.1,.74,1.8,.6,"t"],["b",0,1.3,.21,.58,.5,.03,"*"],["b",0,.92,.3,.74,.1,.34,jt],["b",0,1.72,.24,.74,.24,.1,"#f0c75e"],["c",-.18,1.02,.3,.04,.14,.04,"#d8495a"]],c:[[0,0,0,.74,1.8,.8]]},{n:"Telescope",g:"Fun",p:[["b",0,.5,.2,.05,1.05,.05,jt,0,.35],["b",-.2,.5,-.12,.05,1.05,.05,jt,0,-.2,-.35],["b",.2,.5,-.12,.05,1.05,.05,jt,0,-.2,.35],["c",0,1.25,0,.2,1.1,.2,"t",0,.9],["c",0,1.6,.44,.26,.16,.26,jt,0,.9]],c:[[0,0,0,.6,1.2,.6]]},{n:"Hammock",g:"Outside",p:[["c",-1.4,.75,0,.12,1.5,.12,Gn],["c",1.4,.75,0,.12,1.5,.12,Gn],["b",-.95,.85,0,.95,.05,.7,"t",0,0,-.55],["b",0,.6,0,1.1,.05,.8,"t"],["b",.95,.85,0,.95,.05,.7,"t",0,0,.55]],c:[[0,0,0,1.6,.62,.7]],sit:.62},{n:"Computer",g:"Fun",p:[["b",0,.42,-.02,.5,.84,.4,"t"],["b",0,.9,.08,.92,.1,.56,"t"],["b",0,1.28,-.04,.96,.7,.46,"t"],["b",0,1.28,.195,.86,.56,.02,jt],["b",0,.965,.24,.66,.03,.2,ni],["b",.4,1.66,-.1,.06,.1,.06,jt],["s",.4,1.74,-.1,.1,.1,.1,"*"]],c:[[0,0,0,.96,1.6,.6]]},{n:"Door",g:"Build",p:[["b",0,1.15,0,.96,2.28,.08,"t"],["b",0,1.65,.045,.66,.8,.02,Gn],["b",0,.62,.045,.66,.7,.02,Gn],["b",0,1.65,-.045,.66,.8,.02,Gn],["b",0,.62,-.045,.66,.7,.02,Gn],["s",.38,1.1,.08,.09,.09,.09,"#f0c75e"],["s",.38,1.1,-.08,.09,.09,.09,"#f0c75e"]],c:[[0,0,0,.96,2.3,.1]],s:2}],nc=25,ic=32;var as=45;function Or(n,e){let t=n.ov?.[e[0]];return!t||n.building?e:t[4]?null:[e[0],e[1],e[2]+t[0],e[3]+t[1],e[4]+t[2],(e[5]+t[3])%4,t[5]?t[5]-1:e[6]]}var Xh={};function P_(n){if(Xh[n])return Xh[n];let e;if(n==="b"&&(e=new Ai(1,1,1)),n==="c"&&(e=new Er(.5,.5,1,10)),n==="k"&&(e=new Co(.5,1,8)),n==="s"&&(e=new Po(.5,1)),n==="r"||n==="g"){let t=n==="r"?[[-.5,0,-.5],[.5,0,-.5],[.5,1,.5],[-.5,1,.5],[-.5,-.14,-.5],[.5,-.14,-.5],[.5,.86,.5],[-.5,.86,.5]]:[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,0,-.5],[.5,0,-.5],[.5,1,-.5]],i=n==="r"?[[0,3,2],[0,2,1],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[3,7,6],[3,6,2],[0,4,7],[0,7,3],[1,2,6],[1,6,5]]:[[0,1,2],[3,5,4],[0,2,5],[0,5,3],[1,4,5],[1,5,2],[0,3,4],[0,4,1]];e=new nn,e.setAttribute("position",new Ct(i.flat().flatMap(s=>t[s]),3)),e.computeVertexNormals()}return Xh[n]=e.index?e.toNonIndexed():e}var qh=new Dt,L_=new Nn,D_=new Xn,U_=new G,N_=new G,$d=new vt,tc=new lt;function cn(n,e=!1){let t=[],i=[],s=[],r=[];for(let[a,l,c,u,h,d,p,x,_=0,g=0,m=0]of n){if(x==="*"!==e)continue;let A=P_(a),I=A.attributes.position,v=A.attributes.normal;qh.compose(U_.set(l,c,u),L_.setFromEuler(D_.set(g,_,m)),N_.set(h,d,p)),$d.getNormalMatrix(qh),tc.set(x==="t"||x==="*"?"#ffffff":x);let C=a!=="s";for(let P=0;P<I.count;P+=3){let U=[0,1,2].map(E=>new G().fromBufferAttribute(I,P+E).applyMatrix4(qh)),H=new G().crossVectors(U[1].clone().sub(U[0]),U[2].clone().sub(U[0])).normalize();for(let E=0;E<3;E++){t.push(U[E].x,U[E].y,U[E].z);let T=C&&a!=="c"&&a!=="k"?H:new G().fromBufferAttribute(v,P+E).applyMatrix3($d).normalize();i.push(T.x,T.y,T.z),s.push(tc.r,tc.g,tc.b),r.push(x==="t"?1:0)}}}if(!t.length)return null;let o=new nn;return o.setAttribute("position",new Ct(t,3)),o.setAttribute("normal",new Ct(i,3)),o.setAttribute("color",new Ct(s,3)),o.setAttribute("aTint",new Ct(r,1)),o}for(let n of zt){if(!n.c){let t=new Hn().setFromBufferAttribute(cn(n.p.map(i=>i.with(7,"t"))).attributes.position);n.c=[[(t.min.x+t.max.x)/2,t.min.y,(t.min.z+t.max.z)/2,t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z]]}let e=new Hn().setFromBufferAttribute(cn(n.p.map(t=>t.with(7,"t"))).attributes.position);n.box=[(e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2,e.max.x-e.min.x,e.max.y-e.min.y,e.max.z-e.min.z]}function Br(n,e=zt[n[1]].c){let[,,t,i,s,r]=n;return e.map(([o,a,l,c,u,h])=>{let[d,p]=r===0?[o,l]:r===1?[l,-o]:r===2?[-o,-l]:[-l,o];r&1&&([c,h]=[h,c]);let x=t/2+d,_=i/4+a,g=s/2+p;return[x-c/2,_,g-h/2,x+c/2,_+u,g+h/2]})}var Yh=[{n:"Doorbell",about:"Greets visitors and counts them",src:`-- Greets everyone who comes close.
color("mint")
show("Hello! I am a small computer.\\n\\nPress me.")

local visits = load("visits", 0)

on("near", function(who)
  visits = visits + 1
  save("visits", visits)
  write(7, "Visitors: " .. visits)
  say("Welcome, " .. who.name .. "!")
end)

on("use", function(who)
  play("bells", math.random(1, 8))
  show(who.name .. " rolled a " .. math.random(1, 6))
end)
`},{n:"Door",about:'Opens a door for your friends. Name a piece "door" first',src:`-- While building: place a Door in a doorway, choose Change,
-- tap it, then Name, and call it door.
local door = thing("door")
show("The door is shut.\\n\\nPress to open.")

on("use", function(who)
  door:hide()
  play("keys", 5)
  show("Come in, " .. who.name .. ".")
  after(5, function()
    door:show()
    show("The door is shut.\\n\\nPress to open.")
  end)
end)
`},{n:"Secret word",about:"A door that wants a password",src:`-- Name a piece door, then change the word below.
-- Visitors say it out loud with a ! in front.
local word = "lantern"
local door = thing("door")
show("Say the word, with a ! in front.")

on("say", function(who, said)
  if said:lower() == word then
    door:hide()
    say("Right, " .. who.name .. ". Quickly now.")
    after(8, function() door:show() end)
  else
    say("That is not it.")
  end
end)
`},{n:"Vending machine",about:"Sells drinks for candles",src:`-- The candles go into this computer's till. Empty it from the panel.
local price = 3
local drinks = {"cocoa", "ginger tea", "cold lemonade", "something green"}
color("yellow")
show("DRINKS\\n\\n" .. price .. " candles each.\\nPress to buy.")

on("use", function(who)
  charge(who, price, "a drink", function(who, paid)
    if paid then
      play("bells", 6)
      say(who.name .. " gets " .. drinks[math.random(#drinks)] .. ".")
      save("sold", load("sold", 0) + 1)
    else
      say("Maybe later.")
    end
    write(7, "Sold: " .. load("sold", 0))
  end)
end)
`},{n:"Guess the number",about:"A game anyone can win. Say !50 to guess",src:`local secret, tries

local function start()
  secret = math.random(1, 100)
  tries = 0
  color("white")
  show("I am thinking of a number from 1 to 100.\\n\\nSay it with a ! like !50")
  local best = load("best")
  if best then write(8, "Best: " .. best .. " by " .. load("who", "?")) end
end

on("say", function(who, said)
  local n = tonumber(said)
  if not n then return end
  tries = tries + 1
  if n < secret then
    color("blue")
    show(n .. " is too low.")
  elseif n > secret then
    color("orange")
    show(n .. " is too high.")
  else
    color("green")
    show("Yes! " .. who.name .. " got " .. n .. " after " .. tries .. " guesses.")
    for i = 1, 4 do after(i * 0.3, function() play("bells", i * 2) end) end
    if tries < load("best", 1000) then
      save("best", tries)
      save("who", who.name)
    end
    after(6, start)
  end
end)

start()
`},{n:"Quiz",about:"Your own questions. Say !1, !2 or !3",src:`-- Change the questions. right is the number of the right answer.
local questions = {
  {q = "Which is a colour?", "Loud", "Teal", "Tuesday", right = 2},
  {q = "How many legs has a spider?", "Six", "Ten", "Eight", right = 3},
  {q = "What melts?", "Ice", "Sand", "Noise", right = 1},
}
local at, score = 0, {}

local function ask()
  at = at % #questions + 1
  local x = questions[at]
  color("white")
  show(x.q)
  for i, a in ipairs(x) do write(4 + i, "!" .. i .. "  " .. a) end
end

on("say", function(who, said)
  if tonumber(said) == questions[at].right then
    score[who.name] = (score[who.name] or 0) + 1
    color("green")
    show("Right, " .. who.name .. "!\\n\\nThat makes " .. score[who.name] .. ".")
    play("bells", 7)
    after(3, ask)
  else
    play("bass", 1)
  end
end)

ask()
`},{n:"Clock",about:"Tells the town's time and chimes",src:`color("yellow")
local last

local function tick()
  local now = clock()
  if now ~= last then
    last = now
    clear()
    write(3, "        " .. now)
    write(6, date())
    if now:sub(-2) == "00" then play("bells", 1) end
  end
end

tick()
every(5, tick)
`},{n:"Moving light show",about:'Paints and moves a piece named "lamp"',src:`-- Name one or more pieces lamp. They all follow.
local lamp = thing("lamp")
local step = 0
show("Press to start or stop.")

local timer
on("use", function()
  if timer then
    cancel(timer)
    timer = nil
    lamp:reset()
    return
  end
  timer = every(0.5, function()
    step = step + 1
    lamp:paint(step % 24 + 1)
    lamp:move(0, 0.5 + 0.5 * math.sin(step / 2), 0)
  end)
end)
`}];var O_=["#f6d3b8","#e8b48e","#c98a5e","#9a613c","#6d4128","#4a2c1e","#b9d6c2","#a9b8e8","#d9b3e6","#c9ccd4","#8fae6b","#f2efe9"],B_=["#2b2024","#5a3825","#8f5a2f","#d9a441","#c9512f","#e8e4dc","#7d8792","#3e7cb8","#e07fb0","#7a5fb0","#4fa08b","#d8495a"],Zd=["#d8495a","#ef8b3a","#f0c75e","#5f8f52","#2f8f9d","#1f4fa3","#7a5fb0","#e77fa8","#f4f1ea","#5b6270","#2f3440","#8a5a3c"],ls=[{n:"Skin",of:O_},{n:"Hair",of:["None","Short","Bob","Long","Bun","Curly","Spiky","Ponytail"]},{n:"Hair colour",of:B_},{n:"Ears",of:["Plain","Cat","Fox","Bunny","Bear","Horns"]},{n:"Top",of:["Shirt","Hoodie","Dress","Overalls","Coat"]},{n:"Top colour",of:Zd},{n:"Trousers",of:Zd},{n:"Face",of:["Calm","Happy","Sleepy","Wide-eyed","Glasses","Robot"]},{n:"Height",of:["Small","Short","Middle","Tall"]},{n:"Extra",of:["Nothing","Scarf","Backpack","Tail","Wings","Cap","Halo"]}],$h=()=>{let n=ls.map(e=>Math.floor(Math.random()*e.of.length));return n[0]>5&&Math.random()<.7&&(n[0]%=6),n[1]||(n[1]=1),n};function k_(n){let e=C=>ls[C].of[n[C]%ls[C].of.length],t=C=>n[C]%ls[C].of.length,i=e(0),s=e(2),r=e(5),o=e(6),a="#241d2b",l=t(7),c=[["b",0,.23,0,.46,.44,.42,i],["b",0,0,0,.16,.1,.16,i]],u=(C,P,U=.24)=>c.push(["b",-.11,U,.215,C,P,.02,a],["b",.11,U,.215,C,P,.02,a]);l===0&&u(.055,.09),l===1&&(u(.055,.09),c.push(["b",0,.11,.215,.14,.04,.02,"#a4414f"])),l===2&&u(.09,.025),l===3&&(u(.09,.11),c.push(["b",-.095,.265,.228,.03,.035,.01,"#ffffff"],["b",.125,.265,.228,.03,.035,.01,"#ffffff"])),l===4&&(u(.05,.07),c.push(["b",-.11,.24,.222,.15,.13,.01,"#cfe6f2"],["b",.11,.24,.222,.15,.13,.01,"#cfe6f2"],["b",0,.25,.225,.08,.02,.02,a]),u(.05,.07)),l===5&&c.push(["b",0,.25,.212,.36,.15,.02,a],["b",-.09,.25,.226,.07,.07,.01,"#7fe3d0"],["b",.09,.25,.226,.07,.07,.01,"#7fe3d0"],["b",0,.5,0,.03,.14,.03,"#5b6270"],["s",0,.59,0,.09,.09,.09,"#d8495a"]),l!==1&&l!==5&&c.push(["b",0,.12,.215,.08,.02,.02,"#a4414f"]);let h=t(1),d=[["b",0,.45,-.01,.5,.1,.46,s],["b",0,.3,-.2,.5,.36,.08,s]];if(h&&c.push(...d,["b",0,.42,.2,.46,.08,.06,s]),h===2&&c.push(["b",-.24,.24,-.04,.06,.36,.34,s],["b",.24,.24,-.04,.06,.36,.34,s]),h===3&&c.push(["b",-.24,.16,-.06,.06,.52,.3,s],["b",.24,.16,-.06,.06,.52,.3,s],["b",0,.02,-.22,.5,.72,.08,s]),h===4&&c.push(["s",0,.6,-.08,.26,.24,.26,s]),h===5)for(let[C,P,U]of[[-.2,.46,.1],[.2,.46,.1],[0,.52,.05],[-.2,.46,-.14],[.2,.46,-.14],[-.24,.28,-.1],[.24,.28,-.1],[0,.5,-.16]])c.push(["s",C,P,U,.26,.24,.26,s]);if(h===6)for(let[C,P,U]of[[-.16,.1,.3],[0,.12,0],[.16,.1,-.3],[-.12,-.1,.35],[.12,-.1,-.35],[0,-.04,0]])c.push(["k",C,.56,P,.16,.26,.16,s,0,0,U]);h===7&&c.push(["b",0,.36,-.28,.12,.12,.12,s],["b",0,.1,-.32,.14,.5,.1,s,0,.15]);let p=t(3),x=h?s:i;if(p===1||p===2){let C=p===2?.3:.22;for(let P of[-1,1])c.push(["k",P*.16,.56,0,.19,C,.12,x,0,0,-P*.15],["k",P*.16,.55,.035,.1,C*.6,.08,"#f0b9b9",0,0,-P*.15])}if(p===3)for(let C of[-1,1])c.push(["b",C*.11,.72,-.02,.1,.44,.06,x,0,0,-C*.12],["b",C*.11,.72,.015,.05,.34,.02,"#f0b9b9",0,0,-C*.12]);if(p===4)for(let C of[-1,1])c.push(["s",C*.2,.52,0,.2,.2,.1,x]);if(p===5)for(let C of[-1,1])c.push(["k",C*.15,.58,.06,.1,.24,.1,"#e7dcc4",0,0,-C*.35]);let _=t(4),g=[["b",0,.3,0,.44,.6,.26,r]];_===1&&g.push(["b",0,.58,-.12,.36,.14,.16,r],["b",0,.18,.135,.26,.14,.02,o]),_===2&&g.push(["k",0,.02,0,.8,.56,.62,r],["b",0,.18,0,.46,.06,.28,o]),_===3&&g.push(["b",0,.2,.005,.45,.4,.27,o],["b",-.14,.46,.005,.06,.3,.275,o],["b",.14,.46,.005,.06,.3,.275,o]),_===4&&g.push(["b",0,.08,0,.5,.6,.32,r],["b",0,.3,.165,.02,.56,.01,a],["b",0,.6,0,.34,.08,.3,o]);let m=t(9);if(m===1&&g.push(["b",0,.62,0,.4,.12,.36,"#d8495a"],["b",.1,.42,.17,.11,.36,.05,"#d8495a"]),m===2&&g.push(["b",0,.34,-.22,.36,.44,.2,"#8a5a3c"],["b",0,.26,-.34,.24,.2,.06,"#a9744a"]),m===3&&g.push(["b",0,.02,-.24,.1,.1,.3,x,0,.5],["b",0,.2,-.42,.1,.34,.1,x,0,-.3],["b",0,.38,-.47,.12,.1,.12,"#f4f1ea",0,-.3]),m===4)for(let C of[-1,1])g.push(["b",C*.34,.46,-.2,.5,.3,.03,"#f4f1ea",C*.4,0,C*.4],["b",C*.3,.28,-.2,.34,.2,.03,"#e3dcf2",C*.4,0,C*.2]);if(m===5&&c.push(["b",0,.5,-.02,.52,.14,.48,r],["b",0,.45,.3,.4,.04,.2,r]),m===6)for(let C=0;C<10;C++){let P=C*.628;c.push(["b",Math.cos(P)*.2,.72,Math.sin(P)*.2,.13,.04,.04,"#f0c75e",-P+1.57])}return[c,g,[["b",0,-.14,0,.13,.32,.15,_===3?"#f4f1ea":r],["b",0,-.4,0,.11,.22,.12,i]],[["b",0,-.22,0,.17,.46,.19,_===2?i:o],["b",0,-.5,.03,.18,.12,.26,a]]]}var Bs=class{constructor(e,t){this.g=new _n,this.mat=t,this.t=Math.random()*9,this.setLook(e),this.emo=-1,this.emoT=0}setLook(e){let t=e.join();if(t===this.key)return;this.key=t,this.dispose();let[i,s,r,o]=k_(e).map(l=>cn(l));this.geos=[i,s,r,o];let a=(l,c,u)=>{let h=new Ut(l,this.mat);return h.position.set(c,u,0),h.matrixAutoUpdate=!0,this.g.add(h),h};this.body=a(s,0,.56),this.head=a(i,0,1.2),this.armL=a(r,-.29,1.12),this.armR=a(r,.29,1.12),this.legL=a(o,-.11,.58),this.legR=a(o,.11,.58),this.g.scale.setScalar([.82,.92,1,1.1][e[8]%4]),this.h=1.8*this.g.scale.x}dispose(){this.geos?.forEach(e=>e.dispose()),this.g.clear()}emote(e){this.emo=e,this.emoT=2.4}step(e,t){let i=this;i.t+=e*(t===2?12:t===1?8:t===5?7:2);let s=Math.sin(i.t),r=t===2?1:t===1?.55:0,o=Math.min(1,e*14),a=-s*r,l=s*r,c=s*r,u=-s*r,h=0,d=t===2?.14:0,p=0,x=0,_=-.08,g=.08,m=0,A=0;if(t===0&&(h=s*.008,p=s*.02),(t===1||t===2)&&(h=Math.abs(Math.cos(i.t))*.05*(r+.3)),t===3&&(_=-1.3,g=1.3,c=.5,u=-.3),t===4&&(h=-.44,c=u=-1.5,a=l=-.5),t===5&&(h=Math.abs(s)*.1,a=-1.8+s*.7,l=-1.8-s*.7,x=s*.18,A=Math.sin(i.t/2)*.5,c=s*.35,u=-s*.35),t===6&&(m=-1.5,h=.25),i.emoT>0){i.emoT-=e;let v=Math.sin(i.emoT*14);i.emo===0&&(g=2.6+v*.3,l=0),i.emo===1&&(p=-.2+v*.08,h+=Math.abs(v)*.03),i.emo===2&&(a=l=-1.4,_=.35+v*.3,g=-.35-v*.3),i.emo===3&&(_=-2.8,g=2.8,h+=Math.abs(v)*.16),i.emo===4&&(p=.16*v),i.emo===5&&(x=0,A=v*.25),i.emo===6&&(d=.8,p=.3),i.emo===7&&(a=l=-1.2,_=.5,g=-.5)}let I=(v,C,P)=>v[C]+=(P-v[C])*o;I(i.armL.rotation,"x",a),I(i.armR.rotation,"x",l),I(i.armL.rotation,"z",_),I(i.armR.rotation,"z",g),I(i.legL.rotation,"x",c),I(i.legR.rotation,"x",u),I(i.body.rotation,"x",d),I(i.head.rotation,"x",p),I(i.head.rotation,"z",x),I(i.head.rotation,"y",t===5?0:A),i.body.rotation.y=t===5?A:0,i.head.position.z=d*.5,i.armL.position.z=i.armR.position.z=d*.4;for(let[v,C]of[[i.body,.56],[i.head,1.2],[i.armL,1.12],[i.armR,1.12],[i.legL,.58],[i.legR,.58]])I(v.position,"y",C+h-(v===i.head?d*.16:0));i.g.rotation.x+=(m-i.g.rotation.x)*o}};var kr=["#d9d0e6","#17191f","#5b6270","#ffffff","#d8495a","#ef8b3a","#f0c75e","#5f8f52","#8fc7b5","#2f8f9d","#1f4fa3","#6fa3c8","#7a5fb0","#e77fa8","#8a5a3c","#e8b48e"],zr=[["Poppy","#e0483e"],["Cornflower","#4c7be0"],["Sunflower","#f5bd2e"],["Peony","#f08cb4"],["Lavender","#9a78d8"],["Daisy","#fbf7ee"],["Marigold","#f08a2c"],["Moonflower","#a8e6e0"]],z_="#d8948b",Jd=os.map(n=>new lt(n)),Zh=new lt("#ffd58a"),H_=new lt("#50507a"),Kd=new Dt,jd=new Nn,Qd=new G(0,1,0),qo=new G,V_=new G(1,1,1);function ep(n,e){n.uniforms.uHole=e,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uHole;`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec3 p = -vViewPosition; if (uHole.w > .01 && p.z > uHole.z + .7) { float nn = p.z / uHole.z; /* near the camera: dissolve */ if (nn < .55 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.38, .55, nn)) discard; vec2 c = uHole.xy * (p.z / uHole.z); float d = length(p.xy - c) / (uHole.w * p.z / uHole.z);
   if (d < 1. && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.72, 1., d)) discard; } }`)}function sc(n={},e=null){let t=new ts({vertexColors:!0,...n});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aTint;`).replace("#include <color_vertex>",`vec3 tintBy = vec3(1.);
#ifdef USE_INSTANCING_COLOR
 tintBy = instanceColor;
#endif
 vColor = vec3(1.); vColor = color * mix(vec3(1.), tintBy, aTint);`),e&&ep(i,e)},t.customProgramCacheKey=()=>"pl"+!!e,t}function zs(n,{size:e=34,bg:t="#17408b",fg:i="#fff",plate:s=!0,w:r=0}={}){let o=document.createElement("canvas"),a=o.getContext("2d"),l=`700 ${e}px Overpass, sans-serif`;a.font=l;let c=Math.ceil(Math.max(...n.map(d=>a.measureText(d).width)));o.width=Math.max(r,c)+36,o.height=n.length*e*1.25+24,a.font=l,a.textAlign="center",a.textBaseline="middle",s?(a.fillStyle=t,a.beginPath(),a.roundRect(1,1,o.width-2,o.height-2,14),a.fill(),a.strokeStyle=i,a.lineWidth=3,a.beginPath(),a.roundRect(6,6,o.width-12,o.height-12,10),a.stroke()):(a.lineWidth=7,a.strokeStyle="rgba(30,22,58,.75)",a.lineJoin="round"),n.forEach((d,p)=>{let x=12+e*1.25*(p+.5)+2;s||a.strokeText(d,o.width/2,x),a.fillStyle=i,a.fillText(d,o.width/2,x)});let u=new Gi(o);u.colorSpace=hn,u.generateMipmaps=!1,u.minFilter=An;let h=new wo(new br({map:u,depthWrite:!1,transparent:!0,fog:!1}));return h.scale.set(o.width/150,o.height/150,1),h.renderOrder=5,h.drop=()=>{u.dispose(),h.material.dispose(),h.removeFromParent()},h}var G_=(n,e)=>{let t=[],i="";for(let s of n.split(" "))for(let r of s.match(new RegExp(`.{1,${e}}`,"gu"))||[""])i&&(i+" "+r).length>e?(t.push(i),i=r):i=i?i+" "+r:r;return i&&t.push(i),t.length>5?[...t.slice(0,5),"and more in chat"]:t},Jh=n=>zs(G_(n,26),{size:30,bg:"#fdfdf8",fg:"#1b2350"}),rc=class{constructor(e){this.hole={value:new Kt(0,0,-9,1.2)};let t=this.r=new Nr({canvas:e,antialias:!0,powerPreference:"high-performance"});t.toneMapping=gi,this.scene=new Ri,this.scene.fog=new bo(z_,60,185),this.cam=new En(58,1,.1,900),this.scene.add(new Rs("#c9bdf5","#6f8a72",2.7));let i=new Cs("#ffbe85",2.3);i.position.set(-60,32,-45),this.scene.add(i),this.mat=sc({},this.hole),this.body=sc(),this.ghost=sc({transparent:!0,opacity:.38,depthWrite:!1}),this.glow=new Rn,this.glow.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vViewPosition;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vViewPosition = -mvPosition.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vViewPosition;`),ep(s,this.hole)},this.homes=new Map,this.data=new Map,this.dirty=!0,this.sets={},this.solids=[],this.scale=Math.min(devicePixelRatio,1.75),this.maxScale=this.scale,this.sky(),this.land(),this.green(),this.resize(),addEventListener("resize",()=>this.resize()),e.addEventListener("webglcontextlost",s=>s.preventDefault())}resize(){if(this.r.xr.isPresenting)return;let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.scale),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.fov=e<t?68:56,this.cam.updateProjectionMatrix()}sky(){let e=new Lo(700,24,16),t=new qn({side:Cn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; vec3 c(int h){ return pow(vec3(h>>16&255,h>>8&255,h&255)/255., vec3(2.2)); }
void main(){ float y = p.y, w = max(0., dot(normalize(p.xz), normalize(vec2(-60.,-45.))));
 vec3 hz = mix(c(0xd8948b), c(0xffb978), pow(w, 4.) * .8);
 vec3 k = mix(hz, c(0x8f6aa8), smoothstep(0., .22, y)); k = mix(k, c(0x3c3f82), smoothstep(.18, .55, y)); k = mix(k, c(0x232a63), smoothstep(.5, 1., y));
 gl_FragColor = vec4(k, 1.);
 #include <colorspace_fragment>
}`});this.dome=new Ut(e,t),this.scene.add(this.dome);let i=[];for(let o=0;o<420;o++){let a=o*2.39996,l=.25+.75*(o*.618%1),c=Math.sqrt(1-l*l);i.push(Math.cos(a)*c*640,l*640,Math.sin(a)*c*640)}let s=new nn;s.setAttribute("position",new Ct(i,3)),this.dome.add(new To(s,new Sr({color:"#fff3dc",size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.75,depthWrite:!1})));let r=(o,a,l,c)=>{let h=[],d=[];for(let x=0;x<=90;x++){let _=x/90*Math.PI*2,g=a*(.5+.3*Math.sin(_*5+c)+.2*Math.sin(_*11+c*2));h.push(Math.cos(_)*o,-6,Math.sin(_)*o,Math.cos(_)*o,g,Math.sin(_)*o),x<90&&d.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let p=new nn;p.setAttribute("position",new Ct(h,3)),p.setIndex(d),this.dome.add(new Ut(p,new Rn({color:l,side:Vn,fog:!1})))};r(600,62,"#a8718f",1),r(540,34,"#8a5f86",4)}land(){let e=(a,l,c)=>{let u=new Ut(a,new ts({color:l}));return u.rotation.x=-Math.PI/2,u.position.y=c,this.scene.add(u),u.matrixAutoUpdate=!1,u.updateMatrix(),u};e(new Es(900,48),"#5d8a5a",0);let t="#c2a79c";e(new Es(13,40),t,.012),e(new Es(12.4,40),"#cdb4a6",.016),e(new Tr(40.6,43.4,96),t,.014);for(let a=0;a<14;a++)e(new Tr(46.5+32*a,49.5+32*a,120),t,.014);for(let a of[0,1])e(a?new Yn(3.4,1e3):new Yn(1e3,3.4),t,.013);e(new Yn(18,28),"#6fa066",.02).position.set(-26,.02,0),this.scene.children.at(-1).updateMatrix();let i=(()=>{let a=7;return()=>(a=a*16807%2147483647)/2147483647})(),s=[[],[],[]];for(let a=-1;a<8;a++){let l=a<0?38:74.5+32*a,c=a<0?0:Math.floor(l*.42);for(let u=0;u<c;u++){let h=(u+i()*.6)/c*6.283,d=Math.cos(h)*l,p=Math.sin(h)*l;Math.abs(d)>5&&Math.abs(p)>5&&s[i()<.45?1:0].push([d,0,p,.8+i()*.7,i()*6])}}for(let[a,l]of[[-14,-33],[14,-33],[-19,-27],[19,-28],[33,-24],[-36,-20],[-37,19],[15,34],[36,-8],[11,30]])s[i()<.4?1:0].push([a,0,l,1+i()*.5,i()*6]),this.solids.push([a-.3,0,l-.3,a+.3,3,l+.3]);for(let a=0;a<900;a++){let l=i()*6.283,c=14+i()*25,u=Math.cos(l)*c,h=Math.sin(l)*c;Math.abs(u)>2.4&&Math.abs(h)>2.4&&!(u<-16.5&&u>-35.5&&Math.abs(h)<14.5)&&s[2].push([u,0,h,.6+i()*.8,i()*6])}let r=["#4b7f58","#5b9160","#3f7360","#6d9a55","#c98a5e"].map(a=>new lt(a)),o=[[0,0,.3],[.09,.05,-.2],[-.08,.04,.5]].map(([a,l,c])=>["k",a,.13,l,.07,.28,.05,"t",0,0,c]);[zt[26].p,zt[27].p,o].forEach((a,l)=>{let c=new ws(cn(a),this.mat,s[l].length);s[l].forEach(([u,h,d,p,x],_)=>{c.setMatrixAt(_,Kd.compose(qo.set(u,h,d),jd.setFromAxisAngle(Qd,x),new G(p,p,p))),c.setColorAt(_,r[l===2?_%2+1:_%5===4&&l?2:_%5])}),c.frustumCulled=!1,this.scene.add(c)})}green(){let e=[],t=[],i=(h,d,p,x,_,g,m=1)=>{let A=[0,h,0,0,0,_,g];for(let U of Br(A))this.solids.push([U[0]+d,U[1]+p,U[2]+x,U[3]+d,U[4]+p,U[5]+x]);let I=new Dt().compose(new G(d,p,x),new Nn().setFromAxisAngle(Qd,_*Math.PI/2),new G(m,m,m)),v=cn(zt[h].p),C=cn(zt[h].p,!0),P=new Ut(v,this.tinted(Jd[g]));if(P.applyMatrix4(I),this.scene.add(P),C){let U=new Ut(C,new Rn({color:Zh}));U.applyMatrix4(I),this.scene.add(U)}zt[h].pool&&t.push([d,.05+p,x,zt[h].pool])};i(40,0,0,0,0,0,1.5);for(let[h,d,p]of[[0,3.6,2],[0,-3.6,0],[-3.6,0,1],[3.6,0,3]])i(31,h,0,d,p,5);for(let[h,d]of[[11.5,4],[-11.5,4],[11.5,-4],[-11.5,-4],[4,11.5],[-4,11.5],[4,-11.5],[-4,-11.5],[-9,-27.5],[9,-27.5],[-15.6,8],[-15.6,-8],[17.5,-12]])i(15,h,0,d,0,6);let s="#6b4630",r="#2f3440",o=[["b",0,.3,-30,17,.6,1.2,"#a8a39b"],["b",0,4.6,-30.3,17,8.4,.4,s],["b",-8.35,4.6,-30,.3,8.4,.5,"#8a5a3c"],["b",8.35,4.6,-30,.3,8.4,.5,"#8a5a3c"],["b",0,8.95,-30,17.6,.35,1,"#94404a"],["c",21,.06,-14,5.6,.12,5.6,"#7a5fb0"],["b",21,.55,-14,2.8,.9,1.4,s],["b",21,1.05,-13.98,2.7,.12,1.3,r],["b",7.9,.9,10,.12,1.8,.12,s],["b",10.1,.9,10,.12,1.8,.12,s],["b",9,1.6,10,2.5,1.3,.12,"#8a5a3c"],["b",9,2.35,10,2.8,.14,.5,"#94404a"],["b",-9,.5,10,3,1,.9,"#8a5a3c"],["b",-9,1.04,10,3.2,.1,1.1,"#f4f1ea"],...[-1.5,1.5].flatMap(h=>[.4,-.4].map(d=>["b",-9+h,1.3,10+d,.1,2.6,.1,s])),...[0,1,2,3,4,5].map(h=>["b",-10.5+h*.6,2.68,10,.6,.1,1.7,h%2?"#f4f1ea":"#b5475f",0,.12]),["s",-9.9,1.25,10,.34,.34,.34,"#7a5fb0"],["b",-9.2,1.24,10,.3,.3,.3,"#2f8f9d",.5],["k",-8.5,1.3,10,.3,.44,.3,"#f0c75e"],["c",-7.9,1.22,10,.24,.28,.24,"#d8495a"]];for(let h=0;h<64;h++)o.push(["b",21-1.2+h%16*.16,1.13,-14.35+(h>>4)*.25,.12,.05,.18,["#d8495a","#f0c75e","#8fc7b5","#c9b8f0"][h>>4]]);for(let h of[-14,14])o.push(["c",-29,1.2,h,.14,2.4,.14,"#ffffff"],["c",-23,1.2,h,.14,2.4,.14,"#ffffff"],["b",-26,2.4,h,6.1,.14,.14,"#ffffff"]);for(let[h,d,p,x]of[[-35,0,.12,28],[-17,0,.12,28],[-32,-14,6,.12],[-20,-14,6,.12],[-32,14,6,.12],[-20,14,6,.12]])o.push(["b",h,.22,d,p,.44,x,"#f4f1ea"]);o.push(["b",-26,.03,0,18,.02,.12,"#dfe8d6"],["b",24,.06,12,19,.1,19,"#7a5a44"]),this.scene.add(new Ut(cn(o),this.mat)),this.solids.push([-8.5,0,-30.6,8.5,9,-29.4],[19.6,0,-14.7,22.4,1.1,-13.3],[7.8,0,9.8,10.2,2.4,10.2],[-10.6,0,9.5,-7.4,1.1,10.5]),this.wallCv=document.createElement("canvas"),this.wallCv.width=192,this.wallCv.height=96;let a=this.wallCv.getContext("2d");a.fillStyle=kr[0],a.fillRect(0,0,192,96),this.wallTex=new Gi(this.wallCv),this.wallTex.colorSpace=hn,this.wallTex.magFilter=Tn,this.wallTex.generateMipmaps=!1,this.wallTex.minFilter=An;let l=new Ut(new Yn(16.4,8.2),new Rn({map:this.wallTex}));l.position.set(0,4.65,-30.05),this.scene.add(l),this.boardCv=document.createElement("canvas"),this.boardCv.width=512,this.boardCv.height=256,this.boardTex=new Gi(this.boardCv),this.boardTex.colorSpace=hn;let c=new Ut(new Yn(2.3,1.12),new Rn({map:this.boardTex}));c.position.set(9,1.6,10.07),this.scene.add(c),this.board("");let u=[["s",0,0,0,.6,.6,.6,"#fdfdf8"],...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(([h,d,p])=>["s",h*.19,d*.19,p*.19,.26,.26,.26,"#1f4fa3"])];this.ball=new Ut(cn(u),this.body),this.ball.position.set(-26,.3,0),this.ballTo=new G(-26,.3,0),this.scene.add(this.ball),this.lanterns=[],this.poolList=t,this.pools=this.pool(4e3)}tinted(e){let t=e.getHexString();if(this._t??={},this._t[t])return this._t[t];let i=sc({},this.hole),s=i.onBeforeCompile;return i.onBeforeCompile=r=>{s(r),r.vertexShader=r.vertexShader.replace("vec3 tintBy = vec3(1.);",`vec3 tintBy = vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)});`)},i.customProgramCacheKey=()=>"tint"+t,this._t[t]=i}setLanterns(e){this.lanterns.length||e.forEach(([t,i],s)=>{let r=new _n;r.position.set(t,0,i);let o=new Ut(cn([["c",-2,1.2,0,.1,2.4,.1,"#2f3440"],["c",2,1.2,0,.1,2.4,.1,"#2f3440"],["b",0,2.4,0,4.1,.08,.08,"#2f3440"]]),this.body),a=new Ut(cn([["s",0,2,0,.5,.6,.5,"*"],["s",-1.3,2.1,0,.3,.36,.3,"*"],["s",1.3,2.1,0,.3,.36,.3,"*"]],!0),new Rn({color:s?"#c98a8a":"#ffd58a"}));r.rotation.y=Math.atan2(-i,t),r.add(o,a),this.scene.add(r),this.lanterns.push({o:r,lamp:a,x:t,z:i})})}setGates(e){this.gateGroup?.traverse(i=>{i.geometry?.dispose(),i.drop?.()}),this.gateGroup?.removeFromParent(),this.gateGroup=new _n,this.scene.add(this.gateGroup);let t=e.length?e:[null];this.gates=t.map((i,s)=>{let r=2.356+(s-(t.length-1)/2)*.33,o=-17+Math.cos(r)*9.5,a=21+Math.sin(r)*9.5,l=new _n;l.position.set(o,0,a),l.rotation.y=Math.atan2(-Math.cos(r),-Math.sin(r)),l.add(new Ut(cn([["b",-1.15,1.6,0,.4,3.2,.5,"#a8a39b"],["b",1.15,1.6,0,.4,3.2,.5,"#a8a39b"],["b",0,3.3,0,3,.4,.62,"#7a5fb0"],["b",0,3.6,0,2,.3,.5,"#7a5fb0"],["b",0,.05,0,2.6,.1,1.4,"#a8a39b"]]),this.mat));let c=new Ut(new Yn(1.9,3.1),new qn({transparent:!0,side:Vn,depthWrite:!1,uniforms:{t:this.gt??={value:0},on:{value:i?.up?1:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t, on; void main(){ float w = .5 + .5 * sin(u.y * 9. - t * 1.6 + sin(u.x * 7. + t) * 1.4); vec3 c = mix(vec3(.42,.3,.75), vec3(1.,.78,.45), w * u.y); gl_FragColor = vec4(mix(vec3(.2,.17,.3), c, on), mix(.55, .8, on)); }"}));c.position.y=1.6,l.add(c);let u=zs(i?[i.n,i.up?i.here===1?"1 person there":`${i.here} people there`:"not answering"]:["No road here yet"],{size:30});return u.position.set(0,4.5,0),l.add(u),this.gateGroup.add(l),{g:i,x:o,z:a}})}lightLantern(e){this.lanterns.forEach((t,i)=>t.lamp.material.color.set(e<0?i?"#c98a8a":"#ffd58a":i===e?"#fff3a8":"#7a5a80")),this.lanterns.forEach((t,i)=>t.lamp.scale.setScalar(1))}board(e,t=0){let i=this.boardCv,s=i.getContext("2d");s.fillStyle="#fdf6e6",s.fillRect(0,0,512,256),s.fillStyle="#1b2350",s.textBaseline="top",s.font="700 44px Overpass, sans-serif";let r="",o=24;for(let a of e.split(" "))s.measureText(r+a).width>460&&(s.fillText(r,26,o),o+=48,r=""),r+=a+" ";s.fillText(r,26,o),s.font="400 28px Overpass, sans-serif",s.fillStyle="#94404a",s.fillText(e?t===1?"1 answer today":`${t} answers today`:"",26,212),this.boardTex.needsUpdate=!0}pool(e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,190,96,.62)"),s.addColorStop(.45,"rgba(255,170,80,.24)"),s.addColorStop(1,"rgba(255,160,70,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new Gi(t);r.colorSpace=hn;let o=new Yn(2,2);o.rotateX(-Math.PI/2);let a=new ws(o,new Rn({map:r,transparent:!0,blending:Oo,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),e);return a.frustumCulled=!1,a.count=0,a.renderOrder=1,this.scene.add(a),a}setHead(e){let t=this.homes.get(e.id);this.homes.set(e.id,e),e.c0=Math.cos(e.r),e.s0=Math.sin(e.r),(!t||t.in!==e.in||t.x!==e.x||t.z!==e.z)&&(this.dirty=!0),t?.sign&&(t.n!==e.n||t.x!==e.x||t.z!==e.z)?t.sign.drop():t?.sign&&(e.sign=t.sign)}setHome(e){let t=this.data.get(e.id)||{};t.boxN=-1,this.data.set(e.id,Object.assign(t,{...e,p:e.p||[],book:e.book||[],b:e.b||[],plants:e.plants||{},lab:e.lab||{},ov:e.ov||{},prog:e.prog||{},scr:Object.fromEntries((e.scr||[]).map(i=>[i.r,i]))})),this.dirty=!0}dropHome(e,t){this.data.delete(e);let i=this.homes.get(e);i?.sign&&(i.sign.drop(),i.sign=null),t&&this.homes.delete(e),this.dirty=!0}local(e,t,i){let s=t-e.x,r=i-e.z;return[s*e.c0-r*e.s0,s*e.s0+r*e.c0]}toWorld(e,t,i){return[e.x+t*e.c0+i*e.s0,e.z-t*e.s0+i*e.c0]}homeAt(e,t,i=0){for(let s of this.homes.values()){if(Math.abs(e-s.x)>16||Math.abs(t-s.z)>16)continue;let[r,o]=this.local(s,e,t);if(Math.abs(r)<=10+i&&Math.abs(o)<=10+i)return s}return null}rebuild(){this.dirty=!1;let e=zt.map(()=>[]),t=[...this.poolList],i=[[],[],[],[]],s=[],r=Date.now()/1e3+(this.clockOff||0);for(let[l,c]of this.data){let u=this.homes.get(l);if(!u)continue;let h=u.in||l===1;l!==1&&s.push(u);for(let d of c.p){let p=Or(c,d);if(!p)continue;let[x,_]=this.toWorld(u,p[2]/2,p[4]/2),g=p[3]/4,m=zt[p[1]];if(m&&(e[p[1]].push([x,g+(l===1?.08:0),_,u.r+p[5]*Math.PI/2,p[6],h]),m.pool&&h&&t.push([x,g+(g?.06:.05),_,m.pool]),p[1]===nc)){let A=c.plants[p[0]];if(A){let I=Kh(A,r);i[Math.max(0,I-1)].push([x,g+(l===1?.5:.42),_,u.r+p[0],A.s,I===0?.35:1])}}}}let o=(l,c,u,h)=>{let d=this.sets[l];if(!h.length){d&&(d.count=0);return}(!d||d.cap<h.length)&&(d&&(d.removeFromParent(),d.dispose()),d=this.sets[l]=new ws(c(),u?this.glow:this.mat,Math.ceil(h.length*1.5)+16),d.cap=d.instanceMatrix.count,d.frustumCulled=!1,this.scene.add(d),d.setColorAt(0,Zh));let p=d.instanceMatrix.array,x=d.instanceColor.array;for(let _=0;_<h.length;_++){let[g,m,A,I,v,C]=h[_],P=_*16,U=Math.cos(I),H=Math.sin(I),E=typeof C=="number"?C:1;p[P]=U*E,p[P+2]=-H*E,p[P+5]=E,p[P+8]=H*E,p[P+10]=U*E,p[P+12]=g,p[P+13]=m,p[P+14]=A,p[P+15]=1,p[P+1]=p[P+3]=p[P+4]=p[P+6]=p[P+7]=p[P+9]=p[P+11]=0;let T=u?C?Zh:H_:v.isColor?v:Jd[v];x[_*3]=T.r,x[_*3+1]=T.g,x[_*3+2]=T.b}d.count=h.length,d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0};e.forEach((l,c)=>{o("k"+c,()=>cn(zt[c].p),!1,l),zt[c].p.some(u=>u[7]==="*")&&o("l"+c,()=>cn(zt[c].p,!0),!0,l)}),i.forEach((l,c)=>o("p"+c,()=>cn(W_[c]),!1,l.map(u=>{let h=new lt(zr[u[4]][1]);return[...u.slice(0,4),h,u[5]]}))),o("post",()=>cn(X_),!1,s.map(l=>{let[c,u]=this.toWorld(l,2.1,9.3);return[c,0,u,l.r,l.in?10:19,1]}));let a=this.pools;a.count=Math.min(t.length,4e3);for(let l=0;l<a.count;l++){let[c,u,h,d]=t[l];a.setMatrixAt(l,Kd.compose(qo.set(c,u,h),jd.identity(),V_.clone().multiplyScalar(d)))}a.instanceMatrix.needsUpdate=!0}signs(e,t){for(let i of this.homes.values()){if(i.id===1)continue;let[s,r]=this.toWorld(i,0,10.2),o=Math.hypot(s-e,r-t);o<34&&!i.sign&&(i.sign=zs([i.n],{size:34,bg:"#17408b"}),i.sign.position.set(s,2.9,r),this.scene.add(i.sign)),i.sign&&(i.sign.visible=Math.hypot(i.x-e,i.z-t)>17),!(o<34)&&o>42&&i.sign&&(i.sign.drop(),i.sign=null)}}screens(e,t){this.scr??=new Map;let i=new Set;for(let[s,r]of this.data){let o=this.homes.get(s);if(!(!o||Math.hypot(o.x-e,o.z-t)>42))for(let a of r.p){if(a[1]!==as)continue;let l=Or(r,a);if(!l)continue;let c=s+"."+l[0],[u,h]=this.toWorld(o,l[2]/2,l[4]/2);if(Math.hypot(u-e,h-t)>26)continue;i.add(c);let d=this.scr.get(c);if(!d){let m=document.createElement("canvas");m.width=384,m.height=240;let A=new Gi(m);A.colorSpace=hn,A.generateMipmaps=!1,A.minFilter=An;let I=new Ut(new Yn(.82,.512),new Rn({map:A}));this.scene.add(I),d={m:I,cv:m,t:A,key:""},this.scr.set(c,d)}let p=o.r+l[5]*Math.PI/2;d.m.position.set(u+Math.sin(p)*.208,l[3]/4+1.28,h+Math.cos(p)*.208),d.m.rotation.y=p;let x=r.scr[l[0]],_=JSON.stringify([x?.s,x?.c,!!x]);if(_===d.key)continue;d.key=_;let g=d.cv.getContext("2d");if(g.fillStyle=x?"#101a33":"#0b0f1c",g.fillRect(0,0,384,240),x){g.fillStyle=kr[x.c]||"#8fc7b5",g.font='700 26px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace',g.textBaseline="middle",x.s.forEach((m,A)=>{m&&g.fillText(m,14,22+A*28,358)}),g.fillStyle="rgba(255,255,255,.045)";for(let m=0;m<240;m+=4)g.fillRect(0,m,384,1)}d.t.needsUpdate=!0}}for(let[s,r]of this.scr)i.has(s)||(r.t.dispose(),r.m.geometry.dispose(),r.m.material.dispose(),r.m.removeFromParent(),this.scr.delete(s))}pick(e,t,i=0){let s=this.data.get(e.id);if(!s)return null;let[r,o]=this.local(e,t.origin.x,t.origin.z),a=[r,t.origin.y,o],l=t.direction.x,c=t.direction.z,u=[l*e.c0-c*e.s0,t.direction.y,l*e.s0+c*e.c0],h=null;for(let x of s.p){let _=zt[x[1]];if(!_)continue;let g=Br(x,[_.box])[0],m=0,A=1e9,I=-1;for(let v=0;v<3;v++){let C=1/(u[v]||1e-9),P=(g[v]-a[v])*C,U=(g[v+3]-a[v])*C;P>U&&([P,U]=[U,P]),P>m&&(m=P,I=v),A=Math.min(A,U)}m<A&&m>.5&&(!h||m<h.t)&&(h={t:m,piece:x,top:I===1&&u[1]<0,y:g[4]})}let d=(i-a[1])/(u[1]||1e-9),p=d>0?{t:d,x:a[0]+u[0]*d,y:i,z:a[2]+u[2]*d}:null;return h&&(h.x=a[0]+u[0]*h.t,h.z=a[2]+u[2]*h.t),{piece:h,ground:p}}drawWall(e,t){let i=this.wallCv.getContext("2d");i.fillStyle=kr[t];for(let[s,r]of e)i.fillRect(s,r,1,1);this.wallTex.needsUpdate=!0}loadWall(e){let t=atob(e),i=this.wallCv.getContext("2d");for(let s=0;s<18432;s++)i.fillStyle=kr[t.charCodeAt(s>>1)>>4*(s&1)&15],i.fillRect(s%192,s/192|0,1,1);this.wallTex.needsUpdate=!0}tune(e){this.ms=(this.ms||16)*.95+e*.05,this.tn=(this.tn||0)+1,!(this.tn<60)&&(this.ms>26&&this.scale>.6?(this.scale=Math.max(.6,this.scale*.85),this.tn=0,this.resize()):this.ms<18&&this.scale<this.maxScale&&(this.scale=Math.min(this.maxScale,this.scale*1.08),this.tn=-120,this.resize()))}draw(){this.cam.getWorldPosition(qo),this.dome.position.set(qo.x,0,qo.z),this.r.render(this.scene,this.cam)}},Kh=(n,e)=>{let t=(e-n.at)/3600+3*n.n;return t<.03?0:t<1?1:t<8?2:t<20?3:4},Yo="#5f9a52",ks=(n,e,t)=>[...Array(n)].map((i,s)=>["s",Math.cos(s*6.28/n)*t,e,Math.sin(s*6.28/n)*t,.24,.08,.16,Yo,-s*6.28/n]),W_=[[["b",0,.06,0,.03,.12,.03,Yo],...ks(2,.13,.06)],[["b",0,.16,0,.04,.32,.04,Yo],...ks(3,.12,.13),...ks(3,.26,.1)],[["b",0,.28,0,.04,.56,.04,Yo],...ks(4,.14,.15),...ks(3,.34,.12),["s",0,.6,0,.14,.2,.14,"t"]],[["b",0,.34,0,.05,.68,.05,Yo],...ks(4,.14,.17),...ks(3,.4,.13),...[0,1,2,3,4,5].map(n=>["s",Math.cos(n*1.047)*.15,.74,Math.sin(n*1.047)*.15,.2,.09,.16,"t",-n*1.047]),["s",0,.78,0,.15,.12,.15,"#6b4630"]]],X_=[["b",0,.5,0,.08,1,.08,"#6b4630"],["b",0,1.1,0,.3,.26,.46,"t"],["b",.17,1.24,.08,.03,.24,.06,"#d8495a"]];var ac=Yu(jh()),Qh=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join(""),q_=n=>Uint8Array.from(n.match(/../g)||[],e=>parseInt(e,16));try{for(let n of Object.keys(localStorage))if(n.startsWith("porchlight.")){let e="duskgreen."+n.slice(11);localStorage.getItem(e)===null&&localStorage.setItem(e,localStorage.getItem(n)),localStorage.removeItem(n)}}catch{}var rt={get(n){try{return localStorage.getItem("duskgreen."+n)}catch{return this["_"+n]??null}},set(n,e){this["_"+n]=e;try{e===null?localStorage.removeItem("duskgreen."+n):localStorage.setItem("duskgreen."+n,e)}catch{}}};function Hr(){let n=rt.get("key");return/^[0-9a-f]{64}$/.test(n||"")||(n=Qh(ac.default.randomBytes(32)),rt.set("key",n)),{seed:n,...ac.default.sign.keyPair.fromSeed(q_(n))}}function np(n){let e=(n.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}|\b[0-9a-f]{64}\b/i)?.[0]||"").replace(/-/g,"").toLowerCase();return e.length!==64?!1:(rt.set("key",e),!0)}var Hs=()=>Hr().seed.match(/.{8}/g).join("-"),lc=class{constructor(e){this.on=e,this.up=!1,this.tries=0,this.off=0,this.rtt=0}open(){clearTimeout(this.timer);let e=window.DuskgreenDemo;this.ws?.close?.();let t=this.ws=e?e():new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws");t.binaryType="arraybuffer",t.onmessage=i=>{if(this.ws!==t)return;if(typeof i.data!="string")return this.on.bin(new DataView(i.data));let s=JSON.parse(i.data);if(s.t==="hello")this.nonce=s.nonce,this.on.hello(s);else if(s.t==="pong"){let r=Date.now(),o=r-s.w;(!this.rtt||o<this.rtt*1.5)&&(this.rtt=o,this.off=s.now+o/2-r)}else s.t==="bye"?this.bye=s.m:(s.t==="welcome"&&(this.up=!0,this.tries=0,this.off=s.now-Date.now(),this.beat()),this.on.msg(s))},t.onclose=()=>{if(this.ws!==t)return;let i=this.up;this.up=!1,clearInterval(this.beater);let s=this.bye;this.bye=null,this.on.down(s,i)},t.onerror=()=>{}}retry(){clearTimeout(this.timer);let e=Math.min(15e3,600*1.8**this.tries++)*(.7+Math.random()*.6);this.timer=setTimeout(()=>this.open(),e)}enter(e){let t=Hr(),i=location.host,s=ac.default.sign.detached(new TextEncoder().encode("duskgreen|"+i+"|"+this.nonce),t.secretKey);this.raw(JSON.stringify({t:"enter",key:Qh(t.publicKey),sig:Qh(s),...e}))}beat(){clearInterval(this.beater);let e=()=>this.send({t:"ping",w:Date.now()});e(),setTimeout(e,700),this.beater=setInterval(e,15e3)}raw(e){this.ws?.readyState===1&&this.ws.send(e)}send(e){this.up&&this.raw(JSON.stringify(e))}now(){return Date.now()+this.off}};var Nt,Bn,eu,hc={get ctx(){return Nt},vol:.7};function uc(){if(!Nt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Nt=new n;let e=Nt.createDynamicsCompressor();Bn=Nt.createGain(),Bn.gain.value=hc.vol,Bn.connect(e),e.connect(Nt.destination),eu=Nt.createBuffer(1,Nt.sampleRate,Nt.sampleRate);let t=eu.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}Nt.state==="suspended"&&Nt.resume()}function tu(n){hc.vol=n,Bn&&(Bn.gain.value=n)}var ip=(n,e,t,i)=>{let s=Nt.createGain();return s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(e,n+t),s.gain.exponentialRampToValueAtTime(1e-4,n+t+i),s};function mn(n,e,t,i,s,r,o,a){let l=Nt.createOscillator(),c=ip(e,s,r,o);l.type=i,l.frequency.setValueAtTime(t,e),a&&l.frequency.exponentialRampToValueAtTime(a,e+o*.6),l.connect(c),c.connect(n),l.start(e),l.stop(e+r+o+.05)}function $o(n,e,t,i,s,r="highpass"){let o=Nt.createBufferSource(),a=Nt.createBiquadFilter(),l=ip(e,i,.001,s);o.buffer=eu,a.type=r,a.frequency.value=t,o.connect(a),a.connect(l),l.connect(n),o.start(e,Math.random()*.5),o.stop(e+s+.05)}function un(n){if(!Nt||Nt.state!=="running")return;let e=Nt.currentTime;n==="chat"&&mn(Bn,e,880,"sine",.06,.005,.12),n==="place"&&mn(Bn,e,180,"triangle",.22,.002,.09,90),n==="take"&&mn(Bn,e,320,"triangle",.14,.002,.1,620),n==="good"&&[523,659,784].forEach((t,i)=>mn(Bn,e+i*.09,t,"triangle",.13,.005,.3)),n==="bell"&&[0,.7,1.4].forEach(t=>{mn(Bn,e+t,660,"sine",.2,.005,1.4),mn(Bn,e+t,1320,"sine",.07,.005,.8)}),n==="goal"&&[392,523,659,784].forEach((t,i)=>mn(Bn,e+i*.11,t,"square",.06,.005,.22)),n==="kick"&&mn(Bn,e,140,"sine",.4,.002,.12,50)}var Vr=[0,2,4,7,9,12,14,16],Gr=n=>440*2**((n-69)/12),nu=[{n:"Drums",rows:["Kick","Snare","Hat","Clap","Tom","Rim","Shaker","Bell"],c:"#d8495a"},{n:"Bass",c:"#f0c75e"},{n:"Keys",c:"#8fc7b5"},{n:"Bells",c:"#c9b8f0"}];function fc(n,e,t=Bn,i=Nt?.currentTime){Nt&&(n===0&&[()=>mn(t,i,130,"sine",.7,.002,.22,42),()=>{$o(t,i,1400,.28,.14),mn(t,i,190,"triangle",.2,.001,.08)},()=>$o(t,i,7500,.11,.045),()=>{$o(t,i,1100,.25,.1,"bandpass"),$o(t,i+.02,1100,.2,.12,"bandpass")},()=>mn(t,i,200,"sine",.4,.002,.2,90),()=>mn(t,i,1700,"square",.06,.001,.03),()=>$o(t,i,5e3,.06,.09),()=>{mn(t,i,800,"square",.05,.001,.18),mn(t,i,540,"square",.05,.001,.18)}][e](),n===1&&(mn(t,i,Gr(36+Vr[e]),"triangle",.42,.005,.32),mn(t,i,Gr(36+Vr[e]),"square",.05,.005,.18)),n===2&&(mn(t,i,Gr(60+Vr[e]),"sawtooth",.05,.01,.3),mn(t,i,Gr(60.08+Vr[e]),"triangle",.1,.01,.4)),n===3&&(mn(t,i,Gr(72+Vr[e]),"sine",.13,.002,.7),mn(t,i,Gr(84.02+Vr[e]),"sine",.035,.002,.3)))}var cc=class{constructor(){this.next=-1}step(e,t,i){if(!Nt||Nt.state!=="running")return;if(this.out||(this.out=Nt.createGain(),this.out.gain.value=0,this.out.connect(Bn)),this.out.gain.setTargetAtTime(e&&e.on?i*.8:0,Nt.currentTime,.15),!e||!e.on||i<.01){this.next=-1;return}let s=15e3/e.bpm,r=t/s;for((this.next<r-1||this.next>r+8)&&(this.next=Math.ceil(r));this.next*s<t+220;){let o=Math.max(Nt.currentTime,Nt.currentTime+(this.next*s-t)/1e3),a=this.next%16;for(let l=0;l<4;l++)for(let c=0;c<8;c++)e.g[l][a]>>c&1&&fc(l,c,this.out,o);this.next++}}stop(){this.out&&(this.out.disconnect(),this.out=null),this.next=-1}},sp=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],rp=[-1,-1,-1,-1,2,4,6,8];function Y_(n,e){let t=new Uint8Array(3+(n.length+1>>1)),{p:i,i:s}=e;t[0]=i&255,t[1]=i>>8&255,t[2]=s;for(let r=0;r<n.length;r++){let a=Math.max(-32768,Math.min(32767,n[r]*32767|0))-i,l=0,c=sp[s],u=c>>3;a<0&&(l=8,a=-a),a>=c&&(l|=4,a-=c,u+=c),c>>=1,a>=c&&(l|=2,a-=c,u+=c),c>>=1,a>=c&&(l|=1,u+=c),i=Math.max(-32768,Math.min(32767,l&8?i-u:i+u)),s=Math.max(0,Math.min(88,s+rp[l&7])),t[3+(r>>1)]|=l<<(r&1?4:0)}return e.p=i,e.i=s,t}function $_(n){let e=(n[0]|n[1]<<8)<<16>>16,t=Math.min(88,n[2]),i=new Float32Array((n.length-3)*2);for(let s=0;s<i.length;s++){let r=n[3+(s>>1)]>>(s&1?4:0)&15,o=sp[t],a=o>>3;r&4&&(a+=o),r&2&&(a+=o>>1),r&1&&(a+=o>>2),e=Math.max(-32768,Math.min(32767,r&8?e-a:e+a)),t=Math.max(0,Math.min(88,t+rp[r&7])),i[s]=e/32768}return i}var Z_="registerProcessor('mic',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.a=0;this.s=0;this.n=0}process(i){const x=i[0][0];if(x){const r=sampleRate/16000;for(let k=0;k<x.length;k++){this.s+=x[k];this.n++;this.a++;if(this.a>=r){this.a-=r;this.b.push(this.s/this.n);this.s=0;this.n=0;if(this.b.length===640){this.port.postMessage(Float32Array.from(this.b));this.b=[]}}}}return true}})",op={on:!1,talking:0,who:new Map,muted:new Set,async start(n){if(!navigator.mediaDevices?.getUserMedia||!window.AudioWorkletNode)throw new Error("Voice needs a secure address (https). Everything else works without it.");uc(),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=URL.createObjectURL(new Blob([Z_],{type:"text/javascript"}));try{await Nt.audioWorklet.addModule(e)}finally{URL.revokeObjectURL(e)}this.src=Nt.createMediaStreamSource(this.stream),this.node=new AudioWorkletNode(Nt,"mic",{numberOfOutputs:0});let t={p:0,i:0},i=0,s=.004;this.node.port.onmessage=({data:r})=>{let o=0;for(let a of r)o+=a*a;if(o=Math.sqrt(o/r.length),s=Math.min(s*1.01+1e-6,Math.max(o,.002)),o>Math.max(.008,s*2.5)&&(i=10),i-- >0){this.talking=performance.now();let a=Y_(r,t),l=new Uint8Array(a.length+1);l[0]=2,l.set(a,1),n(l)}},this.src.connect(this.node),this.on=!0},stop(){this.on=!1,this.stream?.getTracks().forEach(n=>n.stop()),this.src?.disconnect(),this.node?.disconnect(),this.stream=this.src=this.node=null;for(let n of this.who.values())n.pan.disconnect();this.who.clear()},hear(n,e){if(!Nt||this.muted.has(n)||Nt.state!=="running")return;let t=this.who.get(n);if(!t){let a=Nt.createPanner();a.panningModel="equalpower",a.distanceModel="linear",a.refDistance=3,a.maxDistance=24,a.rolloffFactor=1,a.connect(Bn),t={pan:a,at:0},this.who.set(n,t)}let i=$_(e),s=Nt.createBuffer(1,i.length,16e3),r=Nt.createBufferSource();s.copyToChannel(i,0),r.buffer=s,r.connect(t.pan);let o=Nt.currentTime;t.at<o+.01&&(t.at=o+.12),!(t.at>o+.6)&&(r.start(t.at),t.at+=s.duration,t.last=performance.now())},place(n,e,t,i){let s=this.who.get(n);s&&(s.pan.positionX.value=e,s.pan.positionY.value=t,s.pan.positionZ.value=i)},ears(n,e,t,i){let s=Nt?.listener;s&&(s.positionX?(s.positionX.value=n,s.positionY.value=e,s.positionZ.value=t,s.forwardX.value=-Math.sin(i),s.forwardY.value=0,s.forwardZ.value=-Math.cos(i)):(s.setPosition(n,e,t),s.setOrientation(-Math.sin(i),0,-Math.cos(i),0,1,0)))}};var vu=Yu(jh());var ap={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},cs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new ou(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new uu(e)}),this.register(function(e){return new fu(e)}),this.register(function(e){return new du(e)}),this.register(function(e){return new pu(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new hu(e)}),this.register(function(e){return new mu(e)}),this.register(function(e){return new gu(e)}),this.register(function(e){return new xu(e)}),this.register(function(e){return new yu(e)}),this.register(function(e){return new _u(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new ru,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},It={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},iu="KHR_mesh_quantization",ii={};ii[Tn]=It.NEAREST;ii[dl]=It.NEAREST_MIPMAP_NEAREST;ii[Ls]=It.NEAREST_MIPMAP_LINEAR;ii[An]=It.LINEAR;ii[Ar]=It.LINEAR_MIPMAP_NEAREST;ii[Ii]=It.LINEAR_MIPMAP_LINEAR;ii[Si]=It.CLAMP_TO_EDGE;ii[fr]=It.REPEAT;ii[dr]=It.MIRRORED_REPEAT;var lp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},K_=new lt,cp=12,j_=1179937895,Q_=2,hp=8,ev=1313821514,tv=5130562;function Zo(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function nv(n){return new TextEncoder().encode(n).buffer}function iv(n){return Zo(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function sv(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Go.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function fp(n){return Math.ceil(n/4)*4}function su(n,e=0){let t=fp(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function up(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function rv(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var ru=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(l);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),i.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let p=su(d.result),x=new DataView(new ArrayBuffer(hp));x.setUint32(0,p.byteLength,!0),x.setUint32(4,tv,!0);let _=su(nv(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(hp));g.setUint32(0,_.byteLength,!0),g.setUint32(4,ev,!0);let m=new ArrayBuffer(cp),A=new DataView(m);A.setUint32(0,j_,!0),A.setUint32(4,Q_,!0);let I=cp+g.byteLength+_.byteLength+x.byteLength+p.byteLength;A.setUint32(8,I,!0);let v=new Blob([m,g,_,x,p],{type:"application/octet-stream"}),C=new FileReader;C.readAsArrayBuffer(v),C.onloadend=function(){t(C.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new G;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new G;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===hn?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof Ss&&(e=await this.decompressTextureAsync(e)),t instanceof Ss&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),l=up();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let u=c.getImageData(0,0,o,a);if(s){c.drawImage(s,0,0,o,a);let p=i(e),x=c.getImageData(0,0,o,a).data;for(let _=2;_<x.length;_+=4)u.data[_]=p(x[_]/256)*256}if(r){c.drawImage(r,0,0,o,a);let p=i(t),x=c.getImageData(0,0,o,a).data;for(let _=1;_<x.length;_+=4)u.data[_]=p(x[_]/256)*256}c.putImageData(u,0,0);let d=(e||t).clone();return d.source=new es(l),d.colorSpace=_i,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case It.BYTE:case It.UNSIGNED_BYTE:a=1;break;case It.SHORT:case It.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===It.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=fp(s*l),u=new DataView(new ArrayBuffer(c)),h=0;for(let x=i;x<i+s;x++){for(let _=0;_<e.itemSize;_++){let g;e.itemSize>4?g=e.array[x*e.itemSize+_]:(_===0?g=e.getX(x):_===1?g=e.getY(x):_===2?g=e.getZ(x):_===3&&(g=e.getW(x)),e.normalized===!0&&(g=Go.normalize(g,e.array))),t===It.FLOAT?u.setFloat32(h,g,!0):t===It.INT?u.setInt32(h,g,!0):t===It.UNSIGNED_INT?u.setUint32(h,g,!0):t===It.SHORT?u.setInt16(h,g,!0):t===It.UNSIGNED_SHORT?u.setUint16(h,g,!0):t===It.BYTE?u.setInt8(h,g):t===It.UNSIGNED_BYTE&&u.setUint8(h,g),h+=a}h%l!==0&&(h+=l-h%l)}let d={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===It.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=su(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=It.FLOAT;else if(e.array.constructor===Int32Array)a=It.INT;else if(e.array.constructor===Uint32Array)a=It.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=It.SHORT;else if(e.array.constructor===Uint16Array)a=It.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=It.BYTE;else if(e.array.constructor===Uint8Array)a=It.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=sv(e,i,s),c;t!==void 0&&(c=e===t.index?It.ELEMENT_ARRAY_BUFFER:It.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,c),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let d={mimeType:s},p=up();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let x=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(x.translate(0,p.height),x.scale(1,-1)),e.data!==void 0){t!==$n&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<g.length;m+=4)g[m+0]=e.data[m+0],g[m+1]=e.data[m+1],g[m+2]=e.data[m+2],g[m+3]=e.data[m+3];x.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)x.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(rv(p,s).then(g=>r.processBufferViewImage(g)).then(g=>{d.bufferView=g})):d.uri=yr.getDataURL(p,s);let _=a.images.push(d)-1;return u[h]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:ii[e.magFilter],minFilter:ii[e.minFilter],wrapS:ii[e.wrapS],wrapT:ii[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ss&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=r.textures.push(a)-1;return s.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Zo(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),s.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),s.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===Vn&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,C=e.material.length;v<C;v++)s.push(e.material[v].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=It.LINES:e.isLineLoop?a=It.LINE_LOOP:e.isLine?a=It.LINE_STRIP:e.isPoints?a=It.POINTS:a=e.material.wireframe?It.LINES:It.TRIANGLES;let l={},c={},u=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let x=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let C=o.attributes[v];if(v=d[v]||v.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)||(v="_"+v),t.attributes.has(this.getUID(C))){c[v]=t.attributes.get(this.getUID(C));continue}x=null;let U=C.array;v==="JOINTS_0"&&!(U instanceof Uint16Array)&&!(U instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),x=new tn(new Uint16Array(U),C.itemSize,C.normalized)):(U instanceof Uint32Array||U instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),x=cs.Utils.toFloat32BufferAttribute(C));let H=this.processAccessor(x||C,o);H!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,C),c[v]=H,t.attributes.set(this.getUID(C),H))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],C=[],P={};if(e.morphTargetDictionary!==void 0)for(let U in e.morphTargetDictionary)P[e.morphTargetDictionary[U]]=U;for(let U=0;U<e.morphTargetInfluences.length;++U){let H={},E=!1;for(let T in o.morphAttributes){if(T!=="position"&&T!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}let V=o.morphAttributes[T][U],K=T.toUpperCase(),ne=o.attributes[T];if(t.attributes.has(this.getUID(V,!0))){H[K]=t.attributes.get(this.getUID(V,!0));continue}let ae=V.clone();if(!o.morphTargetsRelative)for(let se=0,fe=V.count;se<fe;se++)for(let Te=0;Te<V.itemSize;Te++)Te===0&&ae.setX(se,V.getX(se)-ne.getX(se)),Te===1&&ae.setY(se,V.getY(se)-ne.getY(se)),Te===2&&ae.setZ(se,V.getZ(se)-ne.getZ(se)),Te===3&&ae.setW(se,V.getW(se)-ne.getW(se));H[K]=this.processAccessor(ae,o),t.attributes.set(this.getUID(ne,!0),H[K])}h.push(H),v.push(e.morphTargetInfluences[U]),e.morphTargetDictionary!==void 0&&C.push(P[U])}l.weights=v,C.length>0&&(l.extras={},l.extras.targetNames=C)}let _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let g=!1;if(_&&o.index===null){let v=[];for(let C=0,P=o.attributes.position.count;C<P;C++)v[C]=C;o.setIndex(v),g=!0}let m=_?e.material:[e.material],A=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,C=A.length;v<C;v++){let P={mode:a,attributes:c};if(this.serializeUserData(o,P),h.length>0&&(P.targets=h),o.index!==null){let H=this.getUID(o.index);(A[v].start!==void 0||A[v].count!==void 0)&&(H+=":"+A[v].start+":"+A[v].count),t.attributes.has(H)?P.indices=t.attributes.get(H):(P.indices=this.processAccessor(o.index,o,A[v].start,A[v].count),t.attributes.set(H,P.indices)),P.indices===null&&delete P.indices}let U=await this.processMaterialAsync(m[A[v].materialIndex]);U!==null&&(P.material=U),u.push(P)}g===!0&&o.setIndex(null),l.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let I=i.meshes.push(l)-1;return t.meshes.set(r,I),I}detectMeshQuantization(e,t){if(this.extensionsUsed[iu])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];ap[s]&&ap[s].includes(i)&&(this.extensionsUsed[iu]=!0,this.extensionsRequired[iu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Go.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=cs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let u=r[c],h=Xt.parseTrackName(u.name),d=Xt.findNode(t,h.nodeName),p=lp[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let x=1,_=u.values.length/u.times.length;p===lp.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let g;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",_/=3):u.getInterpolation()===vs?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new tn(u.times,x)),output:this.processAccessor(new tn(u.values,_)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(d),path:p}})}let l={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),i.animations.push(l),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new Dt;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),c.copy(r.boneInverses[h]),c.multiply(e.bindMatrix).toArray(l,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new tn(l,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Zo(a,[0,0,0,1])||(r.rotation=a),Zo(l,[0,0,0])||(r.translation=l),Zo(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),iv(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ri;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof Ri?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},ou=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},au=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},lu=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},cu=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},hu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},uu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},fu=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},du=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},pu=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(K_)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},mu=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},gu=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},xu=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},yu=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},_u=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),l=new Dt,c=new G,u=new Nn,h=new G;for(let p=0;p<s.count;p++)s.getMatrixAt(p,l),l.decompose(c,u,h),c.toArray(r,p*3),u.toArray(o,p*4),h.toArray(a,p*3);let d={TRANSLATION:i.processAccessor(new tn(r,3)),ROTATION:i.processAccessor(new tn(o,4)),SCALE:i.processAccessor(new tn(a,3))};s.instanceColor&&(d._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};cs.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let l=0;l<i;l++)r[l]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let l=0;l<n.times.length;l++){if(Math.abs(n.times[l]-e)<.001)return l;if(n.times[l]<e&&n.times[l+1]>e){s.set(n.times.slice(0,l+1),0),s[l+1]=e,s.set(n.times.slice(l+1),l+2),r.set(n.values.slice(0,(l+1)*i),0),r.set(o.evaluate(e),(l+1)*i),r.set(n.values.slice((l+1)*i),(l+2)*i),a=l+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Xt.parseTrackName(o.name),l=Xt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(mr)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[l.uuid]===void 0){h=o.clone();let p=new h.ValueBufferType(c*h.times.length);for(let x=0;x<h.times.length;x++)p[x*c+u]=h.values[x];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=p,i[l.uuid]=h,t.push(h);continue}let d=o.createInterpolant(new o.ValueBufferType(1));h=i[l.uuid];for(let p=0;p<h.times.length;p++)h.values[p*c+u]=d.evaluate(h.times[p]);for(let p=0;p<o.times.length;p++){let x=this.insertKeyframe(h,o.times[p]);h.values[x*c+u]=o.values[p]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new tn(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var dc=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join(""),dp=new TextEncoder,pp=n=>dc(vu.default.sign.detached(dp.encode(n),Hr().secretKey));var ov=n=>{let e=dp.encode(n),t="";for(let i=0;i<e.length;i+=8192)t+=String.fromCharCode(...e.subarray(i,i+8192));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")},mp=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)));function gp(n,e,t,i=[]){let s=JSON.stringify({duskgreen:"making",n,mk:dc(Hr().publicKey),mn:e,p:t,...i.length?{s:i}:{}});return{doc:s,sig:pp(s)}}function xp(n,e,t){let i=[];try{i=JSON.parse(rt.get("pocket")||"[]")}catch{}let s={duskgreen:"pass",key:dc(Hr().publicKey),for:new URL(n).host,exp:Math.floor(Date.now()/1e3)+600,nonce:dc(vu.default.randomBytes(16)),home:location.origin+"/",friends:e.slice(0,200),blocks:t.slice(0,200),pocket:[]},r=JSON.stringify(s),o=0;for(let l of i.slice(0,40)){let c=JSON.stringify({...s,pocket:[...s.pocket,l]});if(c.length>36e3)break;s.pocket.push(l),r=c,o++}let a=null;try{a=JSON.parse(rt.get("look"))}catch{}return{link:n+"#pass="+ov(JSON.stringify({doc:r,sig:pp(r),name:rt.get("name")||"",look:a,home:s.home})),count:o}}async function yp(n){let e=[],t=new _n,i=new Ts({vertexColors:!0,roughness:.9}),s=new Ts({color:"#ffd58a",emissive:"#ffb84d",emissiveIntensity:1});for(let o of n){let a=zt[o[1]];for(let l of[!1,!0]){let c=cn(a.p.map(h=>h[7]==="t"?h.with(7,os[o[6]]):h),l);if(!c)continue;c.deleteAttribute("aTint");let u=new Ut(c,l?s:i);u.name=a.n,u.position.set(o[2]/2,o[3]/4,o[4]/2),u.rotation.y=o[5]*Math.PI/2,t.add(u),e.push(c)}}let r=await new cs().parseAsync(t,{binary:!0});return e.forEach(o=>o.dispose()),r}async function _p(n){let e=n.g.clone();e.rotation.set(0,0,0),e.position.set(0,0,0);let t=new Ts({vertexColors:!0,roughness:.9}),i=["body","head","arm_left","arm_right","leg_left","leg_right"];return e.children.forEach((s,r)=>{s.name=i[r],s.geometry=s.geometry.clone(),s.geometry.deleteAttribute("aTint"),s.material=t}),new cs().parseAsync(e,{binary:!0})}function L(n,e={},...t){let i=document.createElement(n);for(let[s,r]of Object.entries(e||{}))r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="style"?i.style.cssText=r:s==="class"?i.className=r:s in i&&s!=="list"&&s!=="form"?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.flat(9).filter(s=>s!=null&&s!==!1)),i}var av={now:"M12 3v3M12 18v3M4.5 7.5l2 1.2M17.5 15.3l2 1.2M4.5 16.5l2-1.2M17.5 8.7l2-1.2M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z",people:"M9 11a3.2 3.2 0 100-6.4A3.2 3.2 0 009 11zM3 19.5c0-3.4 2.6-5.6 6-5.6s6 2.2 6 5.6M16 5a3 3 0 010 5.8M17.5 14.2c2.200.6 3.5 2.4 3.5 5.3",home:"M3.500 11.500L12 4l8.500 7.500M6 10v9.500h12V10M10 19.500V14h4v5.500",cal:"M4.500 6.500h15v13h-15zM4.500 10.500h15M8.500 4v4M15.500 4v4",you:"M12 11.500a3.800 3.800 0 100-7.600 3.800 3.800 0 000 7.600zM4.500 20c0-4 3.200-6.300 7.500-6.300s7.500 2.300 7.500 6.300",chat:"M4 5.500h16v10.500h-9l-4.500 3.800V16H4z",mic:"M12 14.500a3 3 0 003-3V7a3 3 0 00-6 0v4.500a3 3 0 003 3zM6.500 11.500a5.500 5.500 0 0011 0M12 17v3.500",smile:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM8.500 14c.8 1.300 2 2 3.500 2s2.700-.7 3.500-2M9 9.500v.5M15 9.500v.5",jump:"M12 19V6M6.500 11.500L12 6l5.500 5.500",x:"M6 6l12 12M18 6L6 18"},Vs=n=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(e.namespaceURI,"path");return t.setAttribute("d",av[n].replace("2.200.6","2.2 .6")),e.append(t),e},Be=n=>document.querySelector(n),hs=(n,e)=>{let t=Math.max(0,e-n);return t<90?"just now":t<5400?`${Math.round(t/60)} minutes ago`:t<129600?`${Math.round(t/3600)} hours ago`:`${Math.round(t/86400)} days ago`},bu=n=>new Intl.DateTimeFormat(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(n*1e3),gn=(n,e,t=e+"s")=>`${n} ${n===1?e:t}`,vp;function wt(n){let e=Be("#toast");e.textContent=n,e.hidden=!1,clearTimeout(vp),vp=setTimeout(()=>e.hidden=!0,3200+n.length*35)}async function Wr(n,e="Copied."){try{await navigator.clipboard.writeText(n),wt(e)}catch{lv(n)}}function lv(n){let e=L("textarea",{value:n,readOnly:!0,rows:3}),t=L("div",{class:"dialog plate"},L("p",{},"Copy this:"),e,L("button",{onclick:()=>t.remove()},"Close"));document.body.append(t),e.select()}function Zn(n,e,t,i){let s=L("div",{class:"dialog plate",role:"alertdialog"},L("p",{},n),L("div",{class:"row"},L("button",{onclick:()=>{s.remove(),t()}},e),L("button",{class:"quiet",onclick:()=>{s.remove(),i?.()}},i?"No thanks":"Cancel")));document.body.append(s);let[r,o]=s.querySelectorAll("button");i?(o.focus(),r.disabled=!0,setTimeout(()=>r.disabled=!1,700)):r.focus()}function Xr(n,e,t){let i=URL.createObjectURL(new Blob([e],{type:t})),s=L("a",{href:i,download:n});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var wn=!!window.DuskgreenDemo,j=new rc(Be("#view")),ri=op,F={people:new Map,echoes:[],friends:{f:[],asks:[],blocked:[]},events:[],board:{},runs:{today:[]},news:[],blooms:Array(8).fill(0),music:null,home:0,role:"",town:{},thirsty:[],in:!1,staff:{}},sn;try{sn=JSON.parse(rt.get("look"))}catch{}(!Array.isArray(sn)||sn.length!==10)&&(sn=$h());var cv=matchMedia("(prefers-reduced-motion:reduce)").matches,z={x:3,y:0,z:6,vy:0,yaw:2.6,an:0,ground:!0,av:new Bs(sn,j.body),sit:null,held:0};j.scene.add(z.av.g);var St={yaw:.35,pitch:.2,dist:7,d:7},Jn=new Set,ci={x:0,y:0},je=null,bi=null,fs=null,Yr=!1,Ko=0,Qo="",Jr=new URLSearchParams(location.hash.slice(1));Ko=+Jr.get("visit")||0;Qo=Jr.get("invite")||"";var Wn=null,Mu=Jr.get("travel");if(Jr.get("pass"))try{Wn=JSON.parse(mp(Jr.get("pass"))),typeof Wn.name=="string"&&Wn.name&&rt.set("name",Wn.name.slice(0,24)),Array.isArray(Wn.look)&&Wn.look.length===10&&(sn=Wn.look.map(n=>(n|0)&31),rt.set("look",JSON.stringify(sn)),z.av.setLook(sn))}catch{Wn=null}Jr.size&&!wn&&history.replaceState(null,"",location.pathname);var xe=new lc({hello(n){n.wall&&j.loadWall(n.wall),F.rules=n.rules||"";let e=rt.get("rules")===F.rules;if(Be("#rules").hidden=!F.rules||e,Be("#rules p").textContent=F.rules,Be("#go").textContent=F.rules&&!e?"Agree and come in":"Come in",Yr)return xe.enter(zp());Be("#townname").textContent=n.town,document.title=n.town,Be("#go").disabled=!1,Be("#here").textContent=wn?"A private copy of the town, running on this device. Nobody else can join this one.":n.here?`${gn(n.here,"person is","people are")} here now.`:"The lamps are lit. You would be the first one here."},msg(n){let e=uv[n.t];e&&e(n)},bin(n){let e=n.getUint8(0);if(e===1){let t=n.getUint8(1)?new Set:null;for(let i=2;i+10<=n.byteLength;i+=10){let s=n.getUint16(i,!0),r=F.people.get(s);if(t?.add(s),!r)continue;let o=n.getInt16(i+2,!0)/50,a=n.getInt16(i+4,!0)/50,l=n.getInt16(i+6,!0)/50;r.av||(hv(r),r.x=o,r.y=a,r.z=l),Math.hypot(o-r.tx,l-r.tz)>12&&(r.x=o,r.y=a,r.z=l),r.tx=o,r.ty=a,r.tz=l,r.tyaw=n.getUint8(i+8)/256*6.28319,r.an=n.getUint8(i+9)}if(t)for(let i of F.people.values())i.av&&!t.has(i.id)&&gc(i)}else if(e===2){let t=n.getUint16(1,!0),i=F.people.get(t);i&&(i.talk=performance.now(),ri.hear(t,new Uint8Array(n.buffer,3)))}else e===3&&j.ballTo.set(n.getInt16(1,!0)/50,n.getInt16(3,!0)/50,n.getInt16(5,!0)/50)},down(n,e){if(ri.on&&(ri.stop(),xc()),n==="invite")return Yr=!1,bp(),Be("#codebox").hidden=!1,Be("#code").focus(),Be("#here").textContent=Qo?"That invite code did not work.":"This town is for people with an invite.",Qo="",xe.open();if(n&&!/restarting|full|keep up/.test(n)){Yr=!1,bp(),Be("#here").textContent=n,Be("#go").disabled=!1,Be("#go").textContent="Come back in",Be("#rules").hidden=!0;return}Yr?wt(n||(e?"Connection lost. Finding the way back\u2026":"Still trying to reach the town\u2026")):e||(Be("#here").textContent=n||"The town is not answering. Trying again\u2026"),xe.retry()}});rt.get("keep")&&(Be("#nm").required=!1,Be("#nm").placeholder="Leave empty to stay as you were");var zp=()=>({keep:!!rt.get("keep")&&!Be("#nm").value.trim(),name:rt.get("name")||"",look:sn,invite:Qo,at:Ko,pass:Wn?{doc:Wn.doc,sig:Wn.sig}:null});function bp(){F.in=!1,Be("#door").hidden=!1,Be("#hud").hidden=!0,fn(),ea()}Be("#nm").value=rt.get("keep")?"":rt.get("name")||"";Be("#enter").onsubmit=n=>{n.preventDefault(),uc();let e=Be("#nm").value.trim();if(!e&&!rt.get("keep"))return Be("#nm").focus();e&&rt.set("name",e),rt.set("look",JSON.stringify(sn)),Be("#codebox").hidden||(Qo=Be("#code").value.trim()),rt.set("rules",F.rules||""),Be("#rules").hidden=!0,Yr=!0,Be("#go").disabled=!0,document.activeElement?.blur(),xe.ws?.readyState===1&&xe.nonce?xe.enter(zp()):xe.open()};var Pu=n=>`${n.n}#${n.h.slice(0,4)}`;function hv(n){n.av||n.id===F.id||(n.av=new Bs(n.l,j.body),n.tag=zs([Pu(n)],{size:26,plate:!1,fg:n.r?"#ffd27a":"#fff"}),n.tag.position.y=n.av.h+.34,j.scene.add(n.av.g,n.tag),n.x=n.tx??n.x,n.z=n.tz??n.z)}function gc(n){n.av&&(n.av.dispose(),n.av.g.removeFromParent(),n.tag.drop(),n.bub?.drop(),n.av=n.tag=n.bub=null)}function Mp(n){let e=F.people.get(n.id);e&&gc(e);let t={id:n.id,h:n.h,n:n.n,l:n.l,r:n.r,home:n.home,x:n.x,y:n.y,z:n.z,tx:e?.tx??n.x,ty:e?.ty??n.y,tz:e?.tz??n.z,tyaw:e?.tyaw??0,an:0};F.people.set(n.id,t)}var Qr=()=>[...F.people.values()].filter(n=>n.id!==F.id),qi=()=>xe.now()/1e3,uv={welcome(n){for(let i of F.people.values())gc(i);F.people.clear();for(let i of[...j.homes.keys()])j.dropHome(i,!0);j.data.clear(),bc.clear(),Object.assign(F,{id:n.id,h:n.h,home:n.home,role:n.role,town:n.town,events:n.events||[],music:n.music,blooms:n.blooms,thirsty:n.thirsty||[],in:!0,vapid:n.vapid||"",quiet:n.quiet||0,noecho:n.noecho,staff:{reports:n.reports||[],bans:n.bans||{},invite:n.invite||"",list:n.list||{},noscripts:n.noscripts}}),j.clockOff=xe.off/1e3,n.people.forEach(Mp),n.homes.forEach(i=>j.setHead(i));let e=F.people.get(n.id);if(Object.assign(z,{x:e.x,y:e.y,z:e.z,vy:0,sit:null}),z.sent="",rt.get("keep")&&(rt.set("keep",null),rt.set("name",e.n),sn=[...e.l],rt.set("look",JSON.stringify(sn)),z.av.setLook(sn)),!F.was&&(z.yaw=Math.PI,St.yaw=0,St.pitch=.22,Ko)){let i=j.homes.get(Ko);i&&(z.yaw=i.r+Math.PI,St.yaw=i.r)}Wn&&!n.apart&&/^https?:\/\//.test(Wn.home||"")&&rt.set("homeTown",new URL(Wn.home).origin+"/"),n.apart&&wt("You already have a separate self in this town, so you came in as that one."),Wn=null,F.coins=n.coins,F.gates=n.gates||[],j.setGates(F.gates),xe.send({t:"trade",a:"list"}),Ko=0,j.loadWall(n.wall),j.setLanterns(n.lanterns),j.ballTo.set(...n.ball),j.ball.position.copy(j.ballTo),F.score=n.score,pv(n.echoes||[]),Be("#door").hidden=!0,Be("#hud").hidden=!1,Be("#go").disabled=!1,Jo(),xc(),qr(),wp(),ri.on&&xe.send({t:"hear",on:!0});let t=[...n.news||[],...(n.mail||[]).map(i=>({k:"dm",w:i.n,m:i.m,at:i.at,h:i.f}))];(n.mail||[]).forEach(i=>Li("dm",i.n,i.m)),F.news.push(...t),F.was&&wt("You are back."),F.was||(F.was=!0,n.new?zv():Ec(t.length),n.town.note&&Li("sys","",n.town.note))},join(n){let e=!F.people.has(n.id);if(Mp(n),n.id===F.id){F.role=n.r;return}e&&(Li("sys","",`${n.n} is here.`),F.friends.f.some(t=>t.h===n.h)&&wu(1,`${n.n} is here`,"Your friend just came in.")),Qt("people"),qr()},leave(n){let e=F.people.get(n.id);e&&(gc(e),F.people.delete(n.id),Qt("people"),qr())},put(n){z.x=n.x,z.y=n.y,z.z=n.z,z.vy=0,z.sit=null,z.sent=""},say(n){let e=n.k==="dm"?n.h===F.h?`to ${dv(n.to)}`:`${n.n} (private)`:n.n;if(Li(n.k,e,n.m+(n.later?"  (They will get this when they are next here.)":"")),n.h!==F.h&&(un("chat"),n.k==="dm"&&wu(4,`${n.n} wrote to you`,"")),n.k==="dm")return;let t=n.id===F.id?z:F.people.get(n.id);t?.av&&(t.bub?.drop(),t.bub=Jh(n.m),t.bubT=performance.now()+4e3+n.m.length*60,j.scene.add(t.bub))},alone(){F.toldAlone||(F.toldAlone=!0,Li("sys","",Qr().length?"Nobody is close enough to hear that. Switch to \u201CTown\u201D to reach everyone.":"Nobody else is here yet, but notes, drawings and guestbooks will be found later."))},emote(n){(n.id===F.id?z:F.people.get(n.id))?.av?.emote(n.v)},home(n){j.setHome(n),Qt("home"),Qt("visit")},hd(n){j.setHead(n.h),Qt("people"),Qt("home"),qr()},gone(n){j.dropHome(n.id,!0),n.id===F.home&&(F.home=0)},claimed(n){F.home=n.id,z.yaw=j.homes.get(n.id).r+Math.PI,St.yaw=j.homes.get(n.id).r,un("good"),ta(),!wn&&Lu()?setTimeout(gv,1600):wt("This is yours now. It costs nothing and it stays yours."),navigator.storage?.persist?.().catch(()=>{})},pc(n){let e=j.data.get(n.id);if(!e)return;let t=e.p.findIndex(i=>i[0]===n.p[0]);if(n.a==="add"&&(e.p.push(n.p),je&&n.by===F.id&&je.placed(n.p,n.r)),n.a==="set"&&t>=0&&(e.p[t]=n.p),n.a==="del"&&t>=0){e.p.splice(t,1);for(let i of["plants","lab","ov","prog","scr"])delete e[i]?.[n.p[0]]}j.dirty=!0,je?.changed()},plant(n){let e=j.data.get(n.id);e&&(n.p?e.plants[n.r]=n.p:delete e.plants[n.r],j.dirty=!0)},book(n){let e=j.data.get(n.id);e&&(e.book=n.b||[],Qt("visit"),Qt("home"))},blooms(n){F.blooms=n.b,un("take")},music(n){if(n.id){let e=j.data.get(n.id);e&&(e.music=n.music)}else F.music=n.music;jn==="music"&&Cu()},draw(n){let e=[];Jp(n.pts,n.r,(t,i)=>e.push([t,i])),j.drawWall(e,n.c),_c()},wall(n){j.loadWall(n.wall),_c()},board(n){F.board=n,j.board(n.q,n.n),Qt("board")},runs(n){F.runs=n,Qt("run")},events(n){F.events=n.e,Qt("events")},push(n){F.quiet=n.quiet,Qt("you")},bell(n){wu(2,`${n.title} is starting`,""),un("bell"),Li("sys","",`${n.title} is starting ${n.home?"at "+(j.homes.get(n.home)?.n||"a home"):"on the green"}.`),wt(`${n.title} is starting now.`)},friends(n){F.friends=n,rt.set("people",JSON.stringify([n.f.map(e=>e.h),n.blocked.map(e=>e.h)])),Qt("people"),wp(),Jo()},news(n){F.news.push(n.n),Li("sys","",`${n.n.w} ${n.n.m}`),un("chat"),Jo()},goal(n){F.score=n.s,j.ball.position.set(-26,3,0),j.ballTo.set(-26,3,0),Math.hypot(z.x+26,z.z)<40&&(un("goal"),wt(`Goal! ${n.s[0]} to ${n.s[1]}`))},run(n){n.a==="go"&&(fs={i:1,at:performance.now(),n:1},j.lightLantern(1),un("good"),bi=F.runs.best?.p?.length?{p:F.runs.best.p,at:performance.now(),av:new Bs(F.runs.best.l||F.runs.best.look,j.ghost)}:null,bi&&j.scene.add(bi.av.g),fn(),wt("Follow the bright lantern!")),n.a==="next"&&fs&&(fs.i=n.i,j.lightLantern(n.i),un("take")),(n.a==="done"||n.a==="over")&&(fv(),n.a==="done"&&(un("good"),wt(`${(n.ms/1e3).toFixed(1)} seconds${n.best?". The best anyone has done!":"."}`)))},toast(n){wt(n.m)},town(n){F.town.name=n.name,F.town.note=n.note,"rules"in n&&(n.rules&&n.rules!==F.rules&&Li("sys","","House rules: "+n.rules.replace(/\n/g," ")),F.rules=n.rules||"",rt.set("rules",F.rules)),document.title=n.name,qr(),n.note&&Li("sys","",n.note)},gates(n){F.gates=n.g,j.setGates(n.g),Qt("travel")},coins(n){F.coins=n.c,n.why&&(wt(`${gn(n.d,"candle")} ${n.why}.`),un("take")),Qt("market")},market(n){F.market=n.list||[],F.own=n.own||[],F.coins=n.coins,rt.set("pocket",JSON.stringify(F.own.slice(0,40).map(e=>({doc:e.doc,sig:e.sig})))),Qt("market"),je&&kn(!0)},stamped(n){je?.undo.push(["unstamp",n.ids])},scr(n){let e=j.data.get(n.id);e&&(n.on?e.scr[n.r]=n:delete e.scr[n.r],n.n&&(e.prog[n.r]=n.n))},ov(n){let e=j.data.get(n.id);e&&(n.o?e.ov[n.r]=n.o:delete e.ov[n.r],j.dirty=!0)},label(n){let e=j.data.get(n.id);e&&(n.n?e.lab[n.r]=n.n:delete e.lab[n.r],je&&kn(!0))},csay(n){Li("comp",n.n,n.m);let e=Sp(n.id,n.r);if(!e)return;let t=n.id+"."+n.r;yc.get(t)?.b.drop();let s=Jh(n.m);s.position.set(e[0],e[1]+2.05+s.scale.y/2,e[2]),j.scene.add(s),yc.set(t,{b:s,t:performance.now()+4e3+n.m.length*60})},tone(n){let e=Sp(n.id,n.r);e&&Math.hypot(e[0]-z.x,e[2]-z.z)<24&&fc(n.i,n.v)},pay(n){Zn(`${n.by} at ${n.home} asks for ${gn(n.n,"candle")} for ${n.what||"something"}. You have ${F.coins}.`,"Pay",()=>xe.send({t:"comp",a:"pay",id:n.id,r:n.r,v:n.tok,on:!0}),()=>xe.send({t:"comp",a:"pay",id:n.id,r:n.r,v:n.tok,on:!1}))},prog(n){jn==="prog"&&$r===n.id+"."+n.r&&Ev(n)},progerr(n){jn==="prog"&&$r===n.id+"."+n.r?xe.send({t:"comp",a:"get",id:n.id,r:n.r}):wt(`${n.n} has stopped. ${n.m}`)},export(n){Au?.(n),Au=null},hist(n){F.hist=n,Qt("hist")},log(n){F.log=n,Qt("log")},towns(n){F.towns=n.l,Qt("towns")},staff(n){F.staff=n,F.role=n.role,Jo(),Qt("you")}};function fv(){fs=null,j.lightLantern(-1),bi&&(bi.av.dispose(),bi.av.g.removeFromParent(),bi=null)}var dv=n=>F.friends.f.find(e=>e.h===n)?.n||[...F.people.values()].find(e=>e.h===n)?.n||"someone";function pv(n){F.echoes.forEach(e=>{e.av&&(e.av.dispose(),e.av.g.removeFromParent(),e.tag.drop())}),F.echoes=n.map((e,t)=>({...e,off:t*7.3}))}function mv(n,e){let t=Qr().filter(r=>r.av&&Math.hypot(r.x-z.x,r.z-z.z)<60).length,i=Math.max(0,5-t),s=F.echoes.length?Math.floor(e/90)%F.echoes.length:0;F.echoes.forEach((r,o)=>{let a=(o-s+F.echoes.length)%F.echoes.length<i,l=r.p.length/2/2;if(!a){r.av&&(r.av.dispose(),r.av.g.removeFromParent(),r.tag.drop(),r.av=null);return}r.av||(r.av=new Bs(r.look,j.ghost),r.tag=zs([r.n,hs(r.at,qi())],{size:20,plate:!1,fg:"#e3dcf2"}),r.tag.material.opacity=.85,j.scene.add(r.av.g,r.tag)),Hp(r.av,r.p,.5,(e+r.off)%(l+4),n),r.tag.position.set(r.av.g.position.x,r.av.h+.45,r.av.g.position.z),r.tag.visible=r.av.g.visible&&Math.hypot(r.av.g.position.x-z.x,r.av.g.position.z-z.z)<22})}function Hp(n,e,t,i,s){let r=e.length/2,o=i/t,a=Math.floor(o);if(n.g.visible=a<r-1,a>=r-1)return;let l=o-a,c=e[a*2]/50,u=e[a*2+1]/50,h=e[a*2+2]/50,d=e[a*2+3]/50,p=Math.hypot(h-c,d-u)/t;if(p>12){n.g.visible=!1;return}n.g.position.set(c+(h-c)*l,0,u+(d-u)*l),p>.2&&Vp(n.g.rotation,Math.atan2(h-c,d-u),s),n.step(s,p>4?2:p>.3?1:0)}var Vp=(n,e,t)=>{let i=(e-n.y)%6.28319;i>Math.PI&&(i-=6.28319),i<-Math.PI&&(i+=6.28319),n.y+=i*Math.min(1,t*11)},Lu=()=>!wn&&!rt.get("homeTown")&&rt.get("keysaved")!==Hs().slice(0,8);function Du(){Xr("duskgreen-key.txt",`This is your key for ${F.town.name} (${location.origin}).

${Hs()}

It is your whole account: your name, home, friends and everything you own.
To use it on another device: come in, open You, then "Use a saved key".
Anyone who has it can be you, so keep it private. Nobody can replace it if it is lost.
`,"text/plain"),rt.set("keysaved",Hs().slice(0,8)),wt("Saved. Keep that file somewhere private."),Qt("now"),Qt("you")}function gv(){let n=L("div",{class:"dialog plate",role:"alertdialog"},L("p",{},"This home is yours. Save your key so you cannot lose it."),L("p",{style:"font-weight:400"},"There is no password here. A key in this browser is what makes you you, and browsers sometimes clear their data. A saved copy gets you back in from anywhere."),L("div",{class:"row"},te("Save my key",()=>{n.remove(),Du()}),te("Later",()=>n.remove(),"quiet")));document.body.append(n),n.querySelector("button").focus()}var Gp=()=>!wn&&F.vapid&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window,Wp=()=>Gp()&&Notification.permission==="granted"&&rt.get("push")===F.h;async function xv(){try{if(await Notification.requestPermission()!=="granted")return wt("The browser did not allow notifications. You can change that in its site settings.");await navigator.serviceWorker.register("sw.js");let n=await navigator.serviceWorker.ready,e=Uint8Array.from(atob(F.vapid.replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),t=await n.pushManager.getSubscription(),i=t?.options?.applicationServerKey;t&&(!i||new Uint8Array(i).some((r,o)=>r!==e[o]))&&(await t.unsubscribe(),t=null),t||=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:e});let s=t.toJSON();xe.send({t:"push",a:"on",doc:s.endpoint,k:s.keys.p256dh,sig:s.keys.auth}),rt.set("push",F.h),wt("Done. You will hear about it, at most a few times a day.")}catch(n){wt("This browser could not turn them on: "+n.message)}Qt("you")}async function yv(){rt.set("push",null);try{let n=await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();n&&(xe.send({t:"push",a:"off",doc:n.endpoint}),await n.unsubscribe())}catch{}wt("Notifications are off."),Qt("you")}function wu(n,e,t){document.visibilityState==="visible"||!Wp()||F.quiet&n||navigator.serviceWorker.ready.then(i=>i.showNotification(e,{body:t,icon:"icon-192.png",tag:"k"+n+e})).catch(()=>{})}function _v(){if(wn)return null;let n=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;return Gp()?Wp()?[L("h3",{},"Notifications"),L("p",{class:"dim"},"On for this browser. Tell me about:"),L("div",{class:"seg"},...[["Friends",1],["Plans",2],["Messages",4]].map(([e,t])=>te(e,()=>{F.quiet^=t,xe.send({t:"push",a:"set",v:F.quiet})},F.quiet&t?"":"on"))),L("p",{},te("Turn off",yv,"quiet"))]:[L("h3",{},"Notifications"),L("p",{class:"dim"},"Hear about it when a friend arrives, a plan is about to start or someone leaves you a message, even with this page closed. A few a day at most."),te("Turn on",xv)]:[L("h3",{},"Notifications"),L("p",{class:"dim"},isSecureContext?n?"On iPhone and iPad, add this page to your Home Screen first (Share, then Add to Home Screen) and open it from there.":"This browser does not support them.":"These need a secure address (https).")]}function Li(n,e,t){let i=L("p",{class:n},e?L("b",{},e+" "):null,t),s=Be("#log");for(s.append(i);s.children.length>80;)s.firstChild.remove();setTimeout(()=>i.classList.add("old"),14e3),s.scrollTop=1e6}function wp(){let n=Be("#to"),e=n.value;n.replaceChildren(L("option",{value:"near"},"Nearby"),L("option",{value:"town"},"Town"),...F.friends.f.map(t=>L("option",{value:t.h},t.n+(t.on?"":" (away)")))),n.value=e,n.value||(n.value="near")}function Mc(n){let e=Be("#say");e.hidden=!1,Be("#log").classList.add("open"),n&&(Be("#to").value=n),Be("#msg").focus()}function Kr(){Be("#say").hidden=!0,Be("#log").classList.remove("open"),Be("#msg").blur()}Be("#say").onsubmit=n=>{n.preventDefault();let e=Be("#msg").value.trim(),t=Be("#to").value;if(!e)return Kr();xe.send({t:"say",k:t==="near"||t==="town"?t:"dm",h:t,m:e}),Be("#msg").value="",matchMedia("(pointer:fine)").matches&&Kr()};var jn="",$r=null,Xi=Be("#sheet");function dn(n,e,t,i={}){let s=jn===n,r=s?Xi.lastChild.scrollTop:0;jn=n,$r=i.arg,Xi.className="plate"+(i.wide?" wide":""),Xi.replaceChildren(L("header",{},L("h2",{},e),L("button",{onclick:fn,"aria-label":"Close"},Vs("x"))),L("div",{},t)),Xi.hidden=!1,document.body.classList.add("busy"),Xi.lastChild.scrollTop=r,Kr(),Uu()}function fn(){jn="",Xi.hidden=!0,document.body.classList.remove("busy"),Uu()}var vv=()=>Xi.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);function Qt(n){jn!==n||vv()||{people:ku,now:()=>Ec(),home:ta,events:Hu,board:Vu,visit:()=>zu($r),run:Zp,you:vc,market:Fu,travel:Nu,hist:()=>Yp($r),log:()=>Bu($r),towns:qp}[n]?.()}var bv=[["now","Now",()=>Ec()],["people","People",()=>ku()],["home","Home",()=>ta()],["events","Plans",()=>Hu(),"cal"],["you","You",()=>vc()]];function Jo(){let n={now:F.news.length,people:F.friends.asks.length,you:F.role?F.staff.reports?.length:0};Be("#dock").replaceChildren(...bv.map(([e,t,i,s])=>L("button",{"data-id":e,onclick:()=>jn===e?fn():i()},Vs(s||e),t,n[e]?L("i",{},n[e]):null))),Uu()}function Uu(){for(let n of Be("#dock").children)n.classList.toggle("on",n.dataset.id===jn)}function xc(){Be("#tools").replaceChildren(...[L("button",{class:"round","aria-label":"Chat",title:"Chat (Enter)",onclick:()=>Be("#say").hidden?Mc():Kr()},Vs("chat")),L("button",{class:"round","aria-label":"Gestures",title:"Gestures",onclick:Lv},Vs("smile")),wn?null:L("button",{class:"round"+(ri.on?" on":""),"aria-label":ri.on?"Turn voice off":"Turn voice on",title:"Voice",onclick:Mv},Vs("mic"))].filter(Boolean))}async function Mv(){if(ri.on)return ri.stop(),xe.send({t:"hear",on:!1}),wt("Voice is off. Nobody hears you, and you hear nobody."),xc();try{await ri.start(n=>xe.up&&xe.raw(n)),xe.send({t:"hear",on:!0}),wt("Voice is on. People close to you can hear you.")}catch(n){wt(n.name==="NotAllowedError"?"The browser did not allow the microphone.":n.message)}xc()}Be("#place").onclick=()=>{let n=j.homeAt(z.x,z.z);n&&n.id!==1?n.id===F.home?ta():zu(n.id):Nu()};function qr(){let n=F.in&&j.homeAt(z.x,z.z),e=F.people.size;Be("#place").replaceChildren(n?n.n:F.town.name||"",L("small",{},e>1?`${e} people here`:"Just you for now"))}var si=n=>{xe.send({t:"go",...n}),innerWidth<700&&fn()},rn=(n,e,...t)=>L("li",{},L("span",{},n,e?L("small",{},e):null),...t),te=(n,e,t)=>L("button",{class:t,onclick:e},n);function Nu(){dn("travel","Go somewhere",[L("ul",{},...[["The green","The fire, and whoever is around it",{k:""}],["The drawing wall","Everyone shares one wall",{k:"wall"}],["The music table","Build a loop together",{k:"music"}],["The pitch","A ball and two goals",{k:"ball"}],["The lantern run","One lap, against the clock",{k:"run"}],["The stall","Objects people here have made",{k:"market"}],["The shared garden","Plant something and come back for it",{k:"home",id:1}],...F.home?[["Your home","",{k:"home",id:F.home}]]:[]].map(([n,e,t])=>rn(n,e,te("Go",()=>si(t))))),L("h3",{},"Other towns"),F.gates?.length||rt.get("homeTown")?L("ul",{},rt.get("homeTown")?rn("Home",new URL(rt.get("homeTown")).host,te("Go back",()=>location.href=rt.get("homeTown"))):null,...(F.gates||[]).map(n=>rn(n.n,n.up?gn(n.here,"person","people")+" there now":"Not answering",te("Travel",()=>wc(n.url))))):L("p",{class:"dim"},wn?"Gates open once the town runs on a real address. Each town has its own host, and you are the same person in all of them.":"The host can open gates to other towns. You are the same person on both sides."),wn?null:L("p",{},te("Find more towns",()=>{F.towns=null,xe.send({t:"towns"}),qp()}))])}function wc(n){let e=rt.get("homeTown");if(e&&e!==location.origin+"/"){location.href=e+"#travel="+encodeURIComponent(n);return}let t=[[],[]];try{t=JSON.parse(rt.get("people"))||t}catch{}let i=xp(n,t[0],t[1]),s=i.count;Zn(`Travel to ${new URL(n).host}? You arrive as yourself, with your name, your look, ${s?gn(s,"object")+" you own, ":""}and your friend and block lists. Your key stays here.`,"Travel",()=>location.href=i.link)}var Su=new Map;function Eu(n){try{return JSON.parse(n.doc).p.map((e,t)=>[t,...e])}catch{return[]}}function Tu(n){let e=n.filter(t=>!Su.has(t.id));return e.length&&Kp(e.map(t=>Eu(t))).forEach((t,i)=>Su.set(e[i].id,t)),n.map(t=>Su.get(t.id))}function Fu(){let n=F.market||[],e=F.own||[],t=Tu(n),i=Tu(e),s=o=>L("img",{src:o,alt:"",class:"pic"}),r=o=>o.price?gn(o.price,"candle"):"Free";dn("market","The stall",[L("p",{},L("b",{},`You have ${gn(F.coins||0,"candle")}.`)),L("p",{class:"dim"},"You earn candles by taking part: watering, answering, running, turning up. They cannot be bought or cashed out."),L("h3",{},"For sale"),n.length?L("ul",{},...n.map((o,a)=>{let l=o.by===F.h,c=e.some(u=>u.id===o.id);return L("li",{},s(t[a]),L("span",{},o.n,L("small",{},`by ${o.mn}, ${r(o)}${o.sold?`, ${o.sold} sold`:""}`)),l?L("small",{},"Yours"):c?L("small",{},"You have it"):te(o.price?"Buy":"Take",()=>{if(o.price>F.coins)return wt(`That costs ${gn(o.price,"candle")}.`);xe.send({t:"trade",a:"buy",id:o.id})}))})):L("p",{class:"dim"},"Nothing yet. Build something at home, choose Change, then \u201CMake an object\u201D, and it can be the first."),e.length?[L("h3",{},"What you own"),L("p",{class:"dim"},"Place these from the Mine tab while building. They come with you through gates."),L("ul",{},...e.map((o,a)=>L("li",{},s(i[a]),L("span",{},o.n,L("small",{},o.by===F.h?`Made by you, ${o.price<0?"not for sale":r(o)}`:`by ${o.mn}`)),o.by===F.h?te("Price",()=>wv(o)):null,te("Let go",()=>Zn(`Let go of ${o.n}? Copies already placed stay where they are.`,"Let go",()=>xe.send({t:"trade",a:"let",id:o.id})),"quiet"))))]:null])}function Sc(n,e,t,i){let s=L("div",{class:"dialog plate"},L("p",{},n),...e,L("div",{class:"row",style:"margin-top:14px"},te(t,()=>{i()!==!1&&s.remove()}),te("Cancel",()=>s.remove(),"quiet")));document.body.append(s),s.querySelector("input")?.focus()}var Xp=n=>L("input",{id:"pr",type:"number",min:0,max:999,value:n,placeholder:"Leave empty to keep it to yourself"});function wv(n){let e=Xp(n.price<0?"":n.price);Sc(`Candles for ${n.n}? Zero means free. Empty takes it off the stall.`,[e],"Set price",()=>{xe.send({t:"trade",a:"price",id:n.id,v:e.value===""?-1:+e.value|0})})}function qp(){let n=F.towns;dn("towns","More towns",[L("p",{class:"dim"},"Each is run by someone else, with its own rules. You are the same person in all of them."),n?n.length?L("ul",{},...n.map(e=>rn(e.n,`${e.about?e.about+". ":""}${gn(e.here,"person","people")} there now. ${new URL(e.url).host}`,te("Travel",()=>wc(e.url)),F.role==="host"?te("Hide",()=>{xe.send({t:"host",a:"hide",m:e.url,on:!0}),xe.send({t:"towns"})},"quiet"):null))):L("p",{},"This town does not know any others yet. "+(F.role==="host"?"Under You, you can list this town and introduce it to another.":"The host can introduce it to some.")):L("p",{},"Asking around\u2026")])}var yc=new Map,Au=null,Ru=(n,e)=>{Au=e,xe.send({t:"export",k:n})};function Sp(n,e){let t=j.homes.get(n),i=j.data.get(n),s=i?.p.find(l=>l[0]===e),r=s&&Or(i,s);if(!t||!r)return null;let[o,a]=j.toWorld(t,r[2]/2,r[4]/2);return[o,r[3]/4,a]}var Ht=null,Sv=[['on("use", f)',"someone pressed it. f gets who"],['on("near", f)  on("leave", f)',"someone came close, or left"],['on("say", f)',"someone nearby said !words. f gets who, words"],['on("message", f)  send(text)',"talk to other computers in this home"],['show(text)  write(line, text)  clear()  color("mint")',"the screen: 8 lines of 22 letters"],["say(text)","speak out loud"],['play("bells", 5)',"drums, bass, keys or bells, notes 1 to 8"],["every(2, f)  after(5, f)  cancel(id)","timers, in seconds"],['save("name", value)  load("name", default)',"remember things"],['thing("door")',"a piece you named. Then :hide() :show() :move(x, up, z) :turn(1) :paint(1 to 24) :reset()"],['charge(who, 3, "a drink", f)',"ask for candles. f gets who, paid"],["pay(who, 5)  till()","pay from this computer\u2019s till"],["people()  who.name  owner  clock()  date()  time()","who and when"]];function Ou(n,e){let t=j.data.get(n),i=Ht?.key===n+"."+e&&Ht.dirty?Ht.src.value:null,s=L("textarea",{id:"src",class:"code",spellcheck:!1,autocapitalize:"off",autocomplete:"off",rows:14,maxLength:8e3,"aria-label":"Program",oninput:()=>{Ht.dirty=!0,u()},onkeydown:p=>{p.key==="Tab"&&!p.shiftKey&&(p.preventDefault(),s.setRangeText("  ",s.selectionStart,s.selectionEnd,"end"),Ht.dirty=!0),p.key==="Enter"&&(p.ctrlKey||p.metaKey)&&(p.preventDefault(),h())}}),r=L("input",{id:"pname",maxLength:24,value:t?.prog[e]||"",placeholder:"What is it called?"}),o=L("pre",{class:"code out","aria-live":"polite"}),a=L("p",{class:"dim"},"Reading\u2026"),l=L("span",{}),c=L("span",{class:"dim"}),u=()=>{let p=s.value.slice(0,s.selectionStart).split(`
`).length;c.textContent=`Line ${p}. ${s.value.length} of 8000`};s.onclick=s.onkeyup=u;let h=()=>{Ht.dirty=!1,Ht.ran=!0,xe.send({t:"comp",a:"put",id:n,r:e,n:r.value||"Computer",m:s.value}),setTimeout(()=>xe.send({t:"comp",a:"get",id:n,r:e}),1300)},d=L("select",{"aria-label":"Examples",onchange:()=>{let p=Yh[d.value];if(!p)return;let x=()=>{s.value=p.src,r.value=p.n,Ht.dirty=!0,u(),a.textContent=p.about+". Press Run to start it."};s.value.trim()&&Ht.dirty?Zn("Replace what you have written?","Replace it",x):x(),d.value=""}},L("option",{value:""},"Start from an example"),...Yh.map((p,x)=>L("option",{value:x},`${p.n}: ${p.about}`)));Ht={key:n+"."+e,count:u,src:s,name:r,out:o,st:a,till:l,id:n,r:e,dirty:i!==null,first:!0},dn("prog","Computer",[r,L("p",{},d),s,L("div",{class:"row",style:"margin-top:8px"},te("Run",h,"on"),te("Stop",()=>xe.send({t:"comp",a:"power",id:n,r:e,on:!1}),"quiet"),c),a,o,l,L("details",{},L("summary",{},"What it can do"),L("p",{class:"dim"},"The language is Lua. Programs run while someone is around, and stop by themselves if they get stuck."),L("dl",{},...Sv.flatMap(([p,x])=>[L("dt",{},L("code",{},p)),L("dd",{},x)])))],{wide:!0,arg:n+"."+e}),Xi.classList.add("tall"),i!==null&&(s.value=i),u(),xe.send({t:"comp",a:"get",id:n,r:e})}function Ev(n){if(!Ht?.src.isConnected)return;(!Ht.dirty&&Ht.src!==document.activeElement||Ht.first&&!Ht.dirty)&&(Ht.src.value=n.src,n.name&&(Ht.name.value=n.name)),Ht.count(),Ht.first=!1,Ht.st.textContent=n.off?"The host has switched computers off in this town.":n.err?n.err:n.on&&n.src?"Running.":n.src?"Stopped.":"Empty. Pick an example or write something, then press Run.",Ht.st.className=n.err?"bad":"dim",Ht.out.textContent=n.log.join(`
`),Ht.out.hidden=!n.log.length,Ht.out.scrollTop=1e6;let e=n.err?.match(/^line (\d+)/);if(e&&Ht.ran){Ht.ran=!1;let t=Ht.src.value.split(`
`),i=t.slice(0,e[1]-1).join(`
`).length+(e[1]>1?1:0);Ht.src.focus(),Ht.src.setSelectionRange(i,i+(t[e[1]-1]||"").length)}Ht.till.replaceChildren(...n.till&&Ht.id===F.home?[L("p",{},`The till holds ${gn(n.till,"candle")}. `,te("Take them",()=>xe.send({t:"comp",a:"till",id:Ht.id,r:Ht.r})))]:[])}function Yp(n){let e=F.hist?.id===n?F.hist:null;e||xe.send({t:"hist",id:n});let t=i=>[[i.add,"added"],[i.del,"removed"],[i.set,"changed"],[i.prog,"reprogrammed"]].filter(([s])=>s).map(([s,r])=>`${s} ${r}`).join(", ");dn("hist","Recent changes",[L("p",{class:"dim"},"Taking someone\u2019s changes back leaves everyone else\u2019s alone."),e?e.l.length?L("ul",{},...e.l.map(i=>rn(i.n+(i.h===F.h?" (you)":""),`${t(i)}, ${hs(i.to,qi())}`,te("Take back",()=>Zn(`Take back what ${i.h===F.h?"you":i.n} did then (${t(i)})?`,"Take it back",()=>xe.send({t:"hist",a:"undo",id:n,h:i.h,w:i.from,v:i.to})),"quiet")))):L("p",{},"Nothing has changed lately."):L("p",{},"Looking\u2026")],{arg:n})}function Bu(n){let e=F.log&&F.log.h===(n||"")?F.log:null;e||(F.log=null,xe.send({t:"log",h:n||""})),dn("log",n?"What they did":"Town log",[L("p",{class:"dim"},"What people did to shared things. It never holds what they said or where they went."),e?e.l.length?L("ul",{},...e.l.map(t=>rn(`${t.n} ${t.k}${t.w?" "+t.w:""}`,`${t.c>1?t.c+" times, ":""}${hs(t.t,qi())}`,n?null:te("Person",()=>jr(t.h),"quiet")))):L("p",{},"Nothing yet."):L("p",{},"Looking\u2026")],{arg:n})}function Ec(n){let e=[],t=qi(),i=Qr(),s=(a,l,...c)=>e.push(rn(a,l,...c)),r=F.friends.f.filter(a=>a.on);if(F.news.length){let a=F.news.splice(0);for(let l of a.slice(-12).reverse())s(`${l.w} ${l.k==="dm"?"wrote to you: ":""}${l.m}`,hs(l.at,t),l.k==="dm"?te("Reply",()=>{fn(),Mc(l.h)}):l.k==="friend"?te("See",()=>ku()):null);Jo()}let o=e.length?[L("h3",{},"Since you were last here"),L("ul",{},...e.splice(0))]:[];for(let a of F.events.filter(l=>l.when-t<86400).slice(0,2))s(a.title,a.when<t?"Happening now":bu(a.when),te("Go",()=>si(a.home?{k:"home",id:a.home}:{k:""})));for(let a of r.slice(0,3))s(`${a.n} is here`,"Your friend",te("Join them",()=>si({k:"friend",h:a.h})));if(i.length>r.length){let a=i.filter(l=>Math.hypot(l.tx,l.tz)<45).length;s(a?`${gn(a,"person is","people are")} on the green`:`${gn(i.length,"person is","people are")} around town`,"Say hello",te("Go",()=>si({k:""})))}F.home&&Lu()&&s("Save your key","It is the only way back in if this browser clears its data",te("Save",Du)),F.home||s("Take a free home","It comes furnished, and it stays yours",te("Choose",ta)),F.board.mine||s(F.board.q||"Today\u2019s question",F.board.n?`${gn(F.board.n,"answer")} so far. Yours unlocks them.`:"Be the first to answer",te("Answer",Vu)),F.thirsty.length&&s(F.thirsty[0]===1?"The shared garden is thirsty":`${j.homes.get(F.thirsty[0])?.n||"A home"} has a thirsty plant`,"Watering makes it bloom sooner",te("Go",()=>si({k:"home",id:F.thirsty[0]}))),F.runs.best?s(`Beat ${F.runs.best.n}\u2019s lantern run`,`${(F.runs.best.ms/1e3).toFixed(1)} seconds. You race their ghost.`,te("Go",()=>si({k:"run"}))):s("Set the first lantern run","Whoever comes next races your ghost",te("Go",()=>si({k:"run"}))),F.market?.length&&s("Look at the stall",`${gn(F.market.length,"object")} made by people here. You have ${gn(F.coins,"candle")}.`,te("Look",Fu)),s("Add to the music table",F.music?.on?"It is playing now":"It is quiet at the moment",te("Go",()=>si({k:"music"}))),s("Leave a drawing on the wall","Someone will see it, even if you miss each other",te("Go",()=>si({k:"wall"}))),dn("now","Right now",[...o,o.length?L("h3",{},"Things to do"):null,L("ul",{},...e.slice(0,7)),!i.length&&!wn?[L("h3",{},"It is quiet"),L("p",{class:"dim"},"Towns come alive when people pick a time. Send the link, or plan an evening."),L("div",{class:"row"},te("Copy the link",()=>Wr(Tc())),te("Plan something",Hu))]:null])}var Tc=n=>location.origin+location.pathname+(n||F.role&&F.staff.invite?"#":"")+new URLSearchParams({...n?{visit:n}:{},...F.role&&F.staff.invite?{invite:F.staff.invite}:{}});function ku(){let n=F.friends,e=new Set(n.f.map(i=>i.h)),t=Qr().sort((i,s)=>i.n.localeCompare(s.n));dn("people","People",[n.asks.length?[L("h3",{},"Would like to be friends"),L("ul",{},...n.asks.map(i=>rn(i.n,null,te("Accept",()=>xe.send({t:"friend",a:"ask",h:i.h})),te("No",()=>xe.send({t:"friend",a:"no",h:i.h}),"quiet"))))]:null,L("h3",{},"Here now"),t.length?L("ul",{},...t.map(i=>rn(Pu(i),i.r==="host"?"Host":i.r?"Helper":e.has(i.h)?"Friend":null,te("More",()=>jr(i.h))))):L("p",{class:"dim"},"Only you at the moment."),L("h3",{},"Friends"),n.f.length?L("ul",{},...n.f.map(i=>rn(i.n,i.on?"Here now":"Last here "+hs(i.seen,qi()),i.on?te("Join",()=>si({k:"friend",h:i.h})):null,te("More",()=>jr(i.h),"quiet")))):L("p",{class:"dim"},"Tap someone, then \u201CBe friends\u201D. Friends can find each other, write privately and build together."),n.blocked.length?[L("h3",{},"Blocked"),L("ul",{},...n.blocked.map(i=>rn(i.n,null,te("Unblock",()=>xe.send({t:"block",h:i.h,on:!1}),"quiet"))))]:null,wn?null:L("p",{},te("Copy a link to invite people",()=>Wr(Tc())))])}function jr(n){let e=[...F.people.values()].find(o=>o.h===n),t=F.friends.f.find(o=>o.h===n),i=e?.n||t?.n||"Someone",s=e?.home||t?.home,r=j.data.get(F.home);dn("person",e?Pu(e):i,[L("div",{class:"seg",style:"flex-direction:column"},t?te("Write privately",()=>{fn(),Mc(n)}):te("Be friends",()=>xe.send({t:"friend",a:"ask",h:n})),t&&e?te("Go to them",()=>si({k:"friend",h:n})):null,s&&j.homes.has(s)?te("Visit their home",()=>si({k:"home",id:s})):null,t&&F.home?te(r?.b.some(o=>o.h===n)?"Stop them building at your place":"Let them build at your place",()=>{xe.send({t:"home",a:"builder",h:n,on:!r?.b.some(o=>o.h===n)}),wt("Done.")}):null,t&&F.coins?te("Give them candles",()=>{let o=L("input",{id:"gv",type:"number",min:1,max:F.coins,value:Math.min(5,F.coins)});Sc(`How many? You have ${F.coins}.`,[o],"Give",()=>{xe.send({t:"trade",a:"give",h:n,v:+o.value|0})})}):null,t?te("End the friendship",()=>Zn(`End your friendship with ${i}?`,"End it",()=>{xe.send({t:"friend",a:"drop",h:n}),fn()})):null),L("h3",{},"If something is wrong"),L("p",{class:"dim"},"Blocking works both ways and takes effect at once: you vanish from each other completely."),L("div",{class:"row"},te("Block",()=>{xe.send({t:"block",h:n,on:!0}),fn(),wt(`You and ${i} can no longer see or hear each other.`)},"bad"),te("Report to the host",()=>Tv(n,i),"quiet")),F.role&&n!==F.h?[L("h3",{},"Host"),L("div",{class:"seg"},te("Mute 1 hour",()=>xe.send({t:"host",a:"mute",h:n,v:60})),te("Unmute",()=>xe.send({t:"host",a:"mute",h:n,v:0})),te("Send out",()=>xe.send({t:"host",a:"kick",h:n})),te("What they did",()=>Bu(n)),te("Undo their building",()=>Zn(`Take back everything ${i} built, changed or removed in other people\u2019s homes?`,"Take it back",()=>xe.send({t:"host",a:"undo",h:n}))),te("Clear their marks",()=>Zn(`Remove everything ${i} drew and wrote?`,"Remove it",()=>xe.send({t:"host",a:"clean",h:n}))),te("Ban",()=>Zn(`Ban ${i}? Their home is packed away and what they drew and wrote is removed.`,"Ban",()=>{xe.send({t:"host",a:"ban",h:n}),fn()})),F.role==="host"?te(e?.r==="helper"?"Remove as helper":"Make a helper",()=>xe.send({t:"host",a:"role",h:n,on:e?.r!=="helper"})):null)]:null],{arg:n})}function Tv(n,e){let t=L("textarea",{rows:3,maxLength:300,id:"why"});dn("report",`Report ${e}`,[L("label",{htmlFor:"why"},"What happened?"),t,L("p",{class:"dim"},"The host also gets the last few messages said near you."),te("Send report",()=>{xe.send({t:"report",h:n,m:t.value}),fn()})])}function ta(){if(!F.home){let s=[["Cottage","Fireplace, sofa, red roof"],["Workshop","Desk with a computer, books, green roof"],["Studio","Your own music box, a table for friends"]];return dn("home","Take a home",[L("p",{},"Pick one to start from. You can change every wall later. Homes are free, one each, and nobody can sell you a better spot."),L("ul",{},...s.map(([r,o],a)=>rn(r,o,te("This one",()=>xe.send({t:"claim",v:a})))))])}let n=j.homes.get(F.home),e=j.data.get(F.home);if(!n)return;let t=j.homeAt(z.x,z.z)?.id===F.home,i=L("input",{value:n.n,maxLength:40,id:"hname",onchange:s=>xe.send({t:"home",a:"name",n:s.target.value})});dn("home",n.n,[L("div",{class:"row"},t?te("Build",Qp):te("Go home",()=>si({k:"home",id:F.home})),wn?null:te("Copy link to it",()=>Wr(Tc(F.home)),"quiet")),L("label",{htmlFor:"hname"},"Name on the gate"),i,L("label",{},"Who can come in"),L("div",{class:"seg"},...["Everyone","Friends","Only me"].map((s,r)=>te(s,()=>xe.send({t:"home",a:"access",v:r}),n.a===r?"on":""))),L("h3",{},"Guestbook"),$p(e,F.home,!0),Av(e,F.home),L("p",{},te("Recent changes",()=>{F.hist=null,Yp(F.home)},"quiet")),e?.b.length?[L("h3",{},"Building with you"),L("ul",{},...e.b.map(s=>rn(s.n,null,te("Stop",()=>xe.send({t:"home",a:"builder",h:s.h,on:!1}),"quiet"))))]:null,L("h3",{},"Your home as a file"),L("p",{class:"dim"},"It belongs to you. Keep a copy, or bring it to another town."),L("div",{class:"row"},wn?te("Copy it",()=>Ru("copy",s=>Wr(Ep(s),"Your home is on the clipboard."))):te("Save a copy",()=>Ru("file",s=>Xr("my-duskgreen-home.json",Ep(s),"application/json"))),te("Load one",Rv,"quiet")),wn?null:[L("p",{class:"dim"},"Or as a 3D model that Blender, Godot and most other tools open."),te("Save as GLB",async()=>Xr("duskgreen-home.glb",await yp(j.data.get(F.home).p),"model/gltf-binary"),"quiet")]]),e||tm(F.home)}var Ep=n=>JSON.stringify({duskgreen:1,name:n.name,pieces:(n.p||[]).map(e=>e.slice(1)),programs:n.pr});function Av(n,e){let t=(n?.p||[]).filter(i=>i[1]===as);return t.length?[L("h3",{},"Computers"),L("ul",{},...t.map(i=>rn(n.prog[i[0]]||"Not programmed yet",n.scr[i[0]]?"Running":n.prog[i[0]]?"Resting":null,te("Open",()=>Ou(e,i[0])))))]:null}function Rv(){let n=L("input",{type:"file",accept:".json,application/json",onchange:async()=>{try{let e=JSON.parse(await n.files[0].text());if(!Array.isArray(e.pieces)||!e.pieces.every(t=>Array.isArray(t)&&t.length===6&&t.every(Number.isInteger)))throw 0;Zn(`Replace your home with this one (${gn(e.pieces.length,"piece")})?`,"Replace",()=>xe.send({t:"import",ps:e.pieces.map(t=>[0,...t]),pr:Array.isArray(e.programs)?e.programs:[]}))}catch{wt("That is not a saved Duskgreen home.")}}});n.click()}function $p(n,e,t){let i=n?.book||[];return i.length?L("ul",{},...i.map((s,r)=>rn(s.m,`${s.n}, ${hs(s.at,qi())}${s.fl>=0?`, with a ${zr[s.fl][0].toLowerCase()}`:""}`,t?te("Remove",()=>xe.send({t:"home",a:"unbook",v:r}),"quiet"):null)).reverse()):L("p",{class:"dim"},t?"Nobody has written yet. A link to your home is the best way to change that.":"Nobody has written here yet.")}function zu(n){let e=j.homes.get(n),t=j.data.get(n);if(!e)return fn();let i=-1,s=L("textarea",{rows:2,maxLength:240,id:"gb",placeholder:"I liked your\u2026"}),r=F.blooms.map((a,l)=>[a,l]).filter(([a])=>a),o=L("div",{class:"seg"},...r.map(([a,l])=>te(`${zr[l][0]} (${a})`,c=>{i=i===l?-1:l;for(let u of o.children)u.classList.toggle("on",u===c.target&&i===l)})));dn("visit",e.n,[L("p",{class:"dim"},e.on?`${e.on}\u2019s home. ${e.in?"They are here now.":"Last here "+hs(e.seen,qi())+"."}`:"An example to look around in."),L("label",{htmlFor:"gb"},"Leave a note for them"),s,r.length?[L("label",{},"Leave a flower with it"),o]:null,L("p",{},te("Sign the guestbook",()=>{if(!s.value.trim())return s.focus();xe.send({t:"book",id:n,m:s.value,v:i}),s.value="",s.blur(),wt("Signed. They will see it when they are next here.")})),L("h3",{},"Guestbook"),$p(t,n)],{arg:n})}function Hu(){let n=new Date(Date.now()+864e5);n.setHours(20,0,0,0);let e=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,16),t=L("input",{id:"evt",maxLength:80,placeholder:"Music table evening"}),i=L("input",{id:"evw",type:"datetime-local",value:e}),s=L("select",{id:"eva"},L("option",{value:""},"On the green"),F.home?L("option",{value:"1"},"At my place"):null);dn("events","Plans",[L("p",{class:"dim"},"A place feels alive when people turn up together. Pick a time; a bell rings for everyone here when it starts."),F.events.length?L("ul",{},...F.events.map(r=>rn(r.title,`${r.when<qi()?"Happening now":bu(r.when)}, ${r.home?j.homes.get(r.home)?.n||"a home":"on the green"}. ${gn(r.going,"person","people")} going.`,te(r.me?"Going":"I\u2019ll come",()=>xe.send({t:"event",a:"going",id:r.id,on:!r.me}),r.me?"on":""),wn?null:te("To calendar",()=>Cv(r),"quiet"),r.by===F.h||F.role?te("Cancel",()=>Zn(`Call off \u201C${r.title}\u201D?`,"Call it off",()=>xe.send({t:"event",a:"del",id:r.id})),"quiet"):null))):L("p",{},"Nothing planned yet."),L("h3",{},"Plan something"),L("label",{htmlFor:"evt"},"What"),t,L("label",{htmlFor:"evw"},"When"),i,L("label",{htmlFor:"eva"},"Where"),s,L("p",{},te("Add the plan",()=>{let r=new Date(i.value).getTime()/1e3;if(!t.value.trim())return t.focus();xe.send({t:"event",a:"add",m:t.value,w:Math.round(r)||0,on:!!s.value}),t.value="",document.activeElement.blur()}))])}function Cv(n){let e=i=>new Date(i*1e3).toISOString().replace(/[-:]|\.\d+/g,""),t=i=>i.replace(/[\\;,]/g,s=>"\\"+s);Xr("duskgreen-plan.ics",["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Duskgreen//EN","BEGIN:VEVENT",`UID:${n.id}-${n.when}@${location.host}`,`DTSTAMP:${e(Date.now()/1e3)}`,`DTSTART:${e(n.when)}`,`DTEND:${e(n.when+5400)}`,`SUMMARY:${t(n.title)}`,`DESCRIPTION:${t(Tc(n.home))}`,"END:VEVENT","END:VCALENDAR",""].join(`\r
`),"text/calendar")}function Vu(){let n=F.board,e=L("textarea",{rows:2,maxLength:200,id:"ans",value:n.mine||""});dn("board",n.q||"Today\u2019s question",[L("label",{htmlFor:"ans"},n.mine?"Your answer":"Answer to see what everyone else said"),e,L("p",{},te(n.mine?"Change it":"Pin it up",()=>{if(!e.value.trim())return e.focus();xe.send({t:"answer",m:e.value}),e.blur()})),n.answers?[L("h3",{},"Today"),L("ul",{},...n.answers.map(t=>rn(t.m,t.n)))]:L("p",{class:"dim"},`${gn(n.n||0,"answer")} so far.`),n.ya?.length?[L("h3",{},`Last time: ${n.yq}`),L("ul",{},...n.ya.map(t=>rn(t.m,t.n)))]:null])}function Zp(){let n=F.runs;dn("run","Lantern run",[L("p",{},"One lap of the green, lantern to lantern. You race the ghost of the best run so far."),L("p",{},te("Start",()=>{xe.send({t:"run"})})),n.best?L("p",{},`Best ever: ${n.best.n}, ${(n.best.ms/1e3).toFixed(1)} s`):null,L("h3",{},"Today"),n.today.length?L("ul",{},...n.today.map((e,t)=>rn(`${t+1}. ${e.n}`,null,L("b",{},(e.ms/1e3).toFixed(1)+" s")))):L("p",{class:"dim"},"Nobody has run today.")])}var us={c:10,r:1},Di=null;function _c(){Di?.isConnected&&Di.getContext("2d").drawImage(j.wallCv,0,0)}function Iv(){Di=L("canvas",{id:"draw",width:192,height:96,"aria-label":"Drawing wall"});let n=null,e=[],t=0,i=l=>{let c=Di.getBoundingClientRect();return[Math.max(0,Math.min(191,Math.floor((l.clientX-c.left)/c.width*192))),Math.max(0,Math.min(95,Math.floor((l.clientY-c.top)/c.height*96)))]},s=()=>{e.length>=2&&(xe.send({t:"draw",c:us.c,r:us.r,pts:e}),e=e.slice(-2),n||(e=[]))};Di.onpointerdown=l=>{Di.setPointerCapture(l.pointerId),n=i(l),e=[...n],r(n),s(),clearInterval(t),t=setInterval(()=>e.length>2&&s(),90)};let r=l=>{let c=[];Jp(l,us.r,(u,h)=>c.push([u,h])),j.drawWall(c,us.c),_c()};Di.onpointermove=l=>{if(!n)return;let c=i(l);c[0]===n[0]&&c[1]===n[1]||(r([...n,...c]),n=c,e.push(...c),e.length>=100&&s())},Di.onpointerup=Di.onpointercancel=()=>{clearInterval(t),e.length>2&&s(),n=null,e=[]};let o=L("div",{class:"sw"},...kr.map((l,c)=>L("button",{style:`background:${l}`,"aria-label":`Colour ${c+1}`,class:c===us.c?"on":"",onclick:u=>{us.c=c;for(let h of o.children)h.classList.toggle("on",h===u.target)}}))),a=L("div",{class:"seg"},...["Fine","Medium","Broad","Huge"].map((l,c)=>te(l,u=>{us.r=[0,1,3,6][c];for(let h of a.children)h.classList.toggle("on",h===u.target)},[0,1,3,6][c]===us.r?"on":"")));dn("draw","The drawing wall",[Di,L("p",{},o),a,L("p",{class:"dim"},"One wall, shared by everyone, kept between visits.")],{wide:!0}),_c()}function Jp(n,e,t){let i=(o,a)=>{for(let l=-e;l<=e;l++)for(let c=-e;c<=e;c++)c*c+l*l<=e*e+(e>>1)&&o+c>=0&&o+c<192&&a+l>=0&&a+l<96&&t(o+c,a+l)},[s,r]=n;i(s,r);for(let o=2;o+1<n.length;o+=2){let a=n[o],l=n[o+1],c=Math.abs(a-s),u=-Math.abs(l-r),h=a<s?-1:1,d=l<r?-1:1,p=c+u;for(;s!==a||r!==l;){let x=2*p;x>=u&&(p+=u,s+=h),x<=c&&(p+=c,r+=d),i(s,r)}}}var li={id:0,tr:3},Kn=null,Tp=-1,jo=n=>n?j.data.get(n)?.music:F.music;function Ap(n){li.id=n;let e=jo(n);if(!e)return;Kn=L("div",{id:"seq"});let t=null,i=o=>{let a=document.elementFromPoint(o.clientX,o.clientY);return a?.dataset?.s&&Kn.contains(a)?a:null},s=o=>{let a=+o.dataset.s,l=+o.dataset.v,c=jo(n);!!(c.g[li.tr][a]>>l&1)!==t&&(c.g[li.tr][a]^=1<<l,o.classList.toggle("on",t),t&&fc(li.tr,l),xe.send({t:"music",id:n,a:"note",c:li.tr,r:a,v:l,on:t}))};Kn.onpointerdown=o=>{let a=i(o);a&&(Kn.setPointerCapture(o.pointerId),t=!a.classList.contains("on"),s(a))},Kn.onpointermove=o=>{if(t===null)return;let a=i(o);a&&s(a)},Kn.onpointerup=Kn.onpointercancel=()=>t=null;for(let o=7;o>=0;o--)for(let a=0;a<16;a++)Kn.append(L("b",{"data-s":a,"data-v":o,class:a%4?"":"q"}));let r=L("div",{class:"seg"},...nu.map((o,a)=>te(o.n,l=>{li.tr=a;for(let c of r.children)c.classList.toggle("on",c===l.target);Cu()},a===li.tr?"on":"")));dn("music",n?"Music box":"Music table",[r,L("p",{},Kn),L("div",{class:"row"},te(e.on?"Stop":"Play",o=>{let a=!jo(n).on;xe.send({t:"music",id:n,a:"on",on:a}),o.target.textContent=a?"Stop":"Play"}),L("input",{type:"range",min:50,max:180,value:e.bpm,"aria-label":"Speed",onchange:o=>{xe.send({t:"music",id:n,a:"bpm",v:+o.target.value}),o.target.blur()}}),te("Clear",()=>xe.send({t:"music",id:n,a:"clear",c:li.tr}),"quiet")),L("p",{class:"dim"},n?"Plays for anyone who stops by.":"Everyone at the table edits the same loop, and it is still here tomorrow. Every note fits, so you cannot get it wrong.")],{wide:!0}),Cu()}function Cu(){let n=jo(li.id);if(!(!Kn?.isConnected||!n)){Kn.style.setProperty("--c",nu[li.tr].c);for(let e of Kn.children)e.classList.toggle("on",!!(n.g[li.tr][e.dataset.s]>>e.dataset.v&1))}}var Pv=["Wave","Laugh","Clap","Cheer","Nod","Shake head","Bow","Open arms"];function Lv(){if(jn==="emote")return fn();dn("emote","Gestures",[L("div",{class:"seg"},...Pv.map((n,e)=>te(n,()=>{xe.send({t:"emote",v:e}),innerWidth<700&&fn()}))),L("p",{}),L("div",{class:"seg"},te("Dance",()=>{z.pose=5,fn()}),te("Sit",()=>{z.pose=4,fn()}),te("Lie down",()=>{z.pose=6,fn()}))])}function vc(){let n=L("input",{id:"yn",value:rt.get("name")||"",maxLength:24,onchange:r=>{r.target.value.trim()&&(rt.set("name",r.target.value.trim()),e())}}),e=()=>{rt.set("look",JSON.stringify(sn)),z.av.setLook(sn),clearTimeout(e.t),e.t=setTimeout(()=>xe.send({t:"look",n:rt.get("name"),look:sn}),350)},t=ls.map((r,o)=>r.of[0][0]==="#"?[L("label",{},r.n),L("div",{class:"sw"},...r.of.map((a,l)=>L("button",{style:`background:${a}`,"aria-label":`${r.n} ${l+1}`,class:sn[o]===l?"on":"",onclick:c=>{sn[o]=l;for(let u of c.target.parentNode.children)u.classList.toggle("on",u===c.target);e()}})))]:L("div",{class:"pickrow"},L("button",{"aria-label":`Previous ${r.n}`,onclick:a=>i(a,o,-1)},"\u2039"),L("span",{},L("b",{},r.n),L("br"),L("span",{},r.of[sn[o]])),L("button",{"aria-label":`Next ${r.n}`,onclick:a=>i(a,o,1)},"\u203A"))),i=(r,o,a)=>{let l=ls[o].of.length;sn[o]=(sn[o]+a+l)%l,r.target.parentNode.querySelector("span span").textContent=ls[o].of[sn[o]],e()},s=(...r)=>r;St.face=!0,dn("you","You",[L("label",{htmlFor:"yn"},"Name"),n,L("p",{class:"dim"},`Shown as ${rt.get("name")}#${(F.h||"").slice(0,4)}. The part after # comes from your key, so nobody can pretend to be you.`),L("h3",{},"Look"),te("Surprise me",()=>{sn=$h(),e(),vc()}),...t.flat(),wn?null:L("p",{},te("Save my avatar as GLB",async()=>Xr("duskgreen-avatar.glb",await _p(z.av),"model/gltf-binary"),"quiet")),F.vr?[L("h3",{},"Headset"),L("p",{class:"dim"},"Left stick walks, right stick turns, trigger uses things, A jumps."),te("Enter in VR",Jv)]:null,L("h3",{},"Sound"),L("input",{type:"range",min:0,max:100,value:hc.vol*100,"aria-label":"Volume",oninput:r=>{tu(r.target.value/100),rt.set("vol",r.target.value)}}),_v(),L("h3",{},"Echoes"),L("p",{class:"dim"},"After you leave, others may see a faint, labelled replay of your last walk on the green. Never inside homes."),L("div",{class:"seg"},...["Leave one","Leave none"].map((r,o)=>te(r,()=>{F.noecho=!!o,xe.send({t:"echo",on:!o}),vc()},!!F.noecho==!!o?"on":""))),wn?null:s(L("h3",{},"Your key"),L("p",{class:"dim"},"This is your whole account. Save it to use the same you on another device, and never show it to anyone."),Lu()?L("p",{},L("b",{},"You have not saved a copy yet.")):null,L("div",{class:"row",style:"flex-wrap:wrap"},te("Save my key",Du),te("Copy it",()=>{Wr(Hs(),"Copied. Keep it somewhere private."),rt.set("keysaved",Hs().slice(0,8))},"quiet"),te("Use a saved key",()=>{let r=L("input",{id:"ky",autocomplete:"off"}),o=L("div",{class:"dialog plate"},L("p",{},"Paste your saved key, or open the file. It replaces the one on this device."),r,L("input",{type:"file",accept:".txt,text/plain","aria-label":"Key file",style:"margin-top:8px",onchange:async a=>{r.value=(await a.target.files[0]?.text())?.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}/i)?.[0]||"",r.value||wt("There is no key in that file.")}}),L("div",{class:"row",style:"margin-top:12px"},te("Use it",()=>{np(r.value)?(rt.set("keysaved",Hs().slice(0,8)),rt.set("homeTown",null),rt.set("keep","1"),location.reload()):wt("That is not a whole key.")}),te("Cancel",()=>o.remove(),"quiet")));document.body.append(o),r.focus()},"quiet"))),L("h3",{},"Leave for good"),te("Delete everything I left here",()=>Zn("Delete your home, notes, drawings, friends and name from this town? This cannot be undone.","Delete it all",()=>xe.send({t:"forget",m:"forget me"})),"quiet"),wn?null:Dv()])}function Dv(){if(!F.role){let r=L("input",{id:"hc",autocomplete:"off",placeholder:"Host code"});return[L("h3",{},"Do you run this town?"),L("div",{class:"row"},r,te("Become host",()=>{xe.send({t:"host",a:"claim",m:r.value.trim()}),r.blur()}))]}let n=F.staff,e=L("input",{id:"tn",value:F.town.name,maxLength:40}),t=L("input",{id:"tt",value:F.town.note||"",maxLength:200}),i=L("textarea",{id:"ru",rows:5,maxLength:800,value:F.rules||"",placeholder:`Be kind.
No advertising.`}),s=L("input",{id:"iv",value:n.invite||"",maxLength:40,placeholder:"Empty means anyone can come in"});return[L("h3",{},F.role==="host"?"You are the host":"You are a helper"),n.reports?.length?L("ul",{},...n.reports.map(r=>rn(`${r.by} about ${r.name}: ${r.why||"no details"}`,r.lines?.join(`
`),te("Person",()=>jr(r.about),"quiet"),te("Done",()=>xe.send({t:"host",a:"done",id:r.id}))))):L("p",{class:"dim"},"No reports."),F.role==="host"?[L("label",{htmlFor:"tn"},"Town name"),e,L("label",{htmlFor:"tt"},"Note everyone sees on arrival"),t,L("p",{},te("Save",()=>{xe.send({t:"host",a:"name",n:e.value,m:t.value}),wt("Saved.")})),L("label",{htmlFor:"ru"},"House rules, shown before anyone comes in"),i,L("p",{},te("Save rules",()=>{xe.send({t:"host",a:"rules",m:i.value}),wt("Saved. Everyone sees them the next time they come in.")})),L("label",{htmlFor:"iv"},"Invite code"),s,L("p",{},te("Set code",()=>{xe.send({t:"host",a:"invite",m:s.value}),s.blur(),wt(s.value?"Newcomers now need that code. Links you copy include it.":"Anyone can come in.")}))]:null,F.role==="host"?(()=>{let r=L("input",{id:"gu",placeholder:"https://town.example.org",autocomplete:"off"});return[L("h3",{},"Gates to other towns"),F.gates?.length?L("ul",{},...F.gates.map(o=>rn(o.n,o.url,te("Close",()=>{xe.send({t:"host",a:"ungate",m:o.url})},"quiet")))):null,r,L("p",{},te("Open a gate",()=>{xe.send({t:"host",a:"gate",m:r.value}),r.blur()}))]})():null,F.role==="host"?Uv():null,L("h3",{},"Watching over"),L("div",{class:"seg",style:"margin-bottom:10px"},te("Town log",()=>{F.log=null,Bu("")}),F.role==="host"?te(n.noscripts?"Switch computers on":"Switch computers off",()=>xe.send({t:"host",a:"scripts",on:!!n.noscripts})):null),te("Wipe the drawing wall",()=>Zn("Wipe the whole wall?","Wipe it",()=>xe.send({t:"host",a:"wipe"})),"quiet"),Object.keys(n.bans||{}).length?[L("h3",{},"Banned"),L("ul",{},...Object.entries(n.bans).map(([r,o])=>rn(o.name,null,te("Unban",()=>xe.send({t:"host",a:"unban",h:r}),"quiet"))))]:null]}function Uv(){let n=F.staff.list||{},e=L("input",{id:"lu",value:n.url||(wn?"":location.origin+"/"),autocomplete:"off"}),t=L("input",{id:"la",value:n.about||"",maxLength:120,placeholder:"A quiet place to build"}),i=L("input",{id:"lm",placeholder:"https://town.example.org",autocomplete:"off"});return[L("h3",{},"The list of towns"),L("p",{class:"dim"},n.on?`This town is listed. It knows ${gn(n.known||0,"other town")}.`:"If you list this town, people in other towns can find it and travel here. Towns tell each other; nobody is in charge of the list."),L("label",{htmlFor:"lu"},"This town\u2019s address"),e,L("label",{htmlFor:"la"},"In a few words"),t,L("div",{class:"row",style:"margin-top:10px"},te(n.on?"Update":"List this town",()=>{xe.send({t:"host",a:"list",on:!0,m:e.value,n:t.value}),t.blur()}),n.on?te("Take it off",()=>xe.send({t:"host",a:"list",on:!1}),"quiet"):null),L("label",{htmlFor:"lm"},"Introduce it to a town you know"),i,L("p",{},te("Introduce",()=>{xe.send({t:"host",a:"meet",m:i.value}),i.blur()})),te(n.show===!1?"Show the list to people here":"Do not show the list here",()=>xe.send({t:"host",a:"showlist",on:n.show===!1}),"quiet"),n.hidden?.length?L("ul",{},...n.hidden.map(s=>rn(s,"Hidden",te("Unhide",()=>{xe.send({t:"host",a:"hide",m:s,on:!1}),xe.send({t:"host",a:"meet",m:s})},"quiet")))):null]}var Nv=null,Fv=()=>Nv??=Kp(zt.map((n,e)=>[[0,e,0,0,0,0,5]]));function Kp(n){let e=document.createElement("canvas");e.width=e.height=92;let t=new Nr({canvas:e,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),i=new Ri,s=new En(30,1,.1,50);i.add(new Rs("#fff","#8a90b0",2.6));let r=new Cs("#fff",2);r.position.set(3,5,4),i.add(r);let o=new ts({vertexColors:!0}),a=new Rn({color:"#ffd27a"}),l=n.map(c=>{let u=jp(c,o,a);i.add(u);let h=new Hn().setFromObject(u),d=h.getCenter(new G),p=h.getSize(new G).length()*1.75+.3;s.position.set(d.x+p*.5,d.y+p*.42,d.z+p*.76),s.lookAt(d),t.render(i,s);let x=e.toDataURL();return u.traverse(_=>_.geometry?.dispose()),u.removeFromParent(),x});return t.dispose(),t.forceContextLoss(),l}function jp(n,e,t){let i=new _n;for(let s of n){let r=zt[s[1]];if(r)for(let o of[!1,!0]){let a=cn(r.p.map(c=>c[7]==="t"?c.with(7,os[s[6]]||os[0]):c),o);if(!a)continue;let l=new Ut(a,o?t:e);l.position.set(s[2]/2,s[3]/4,s[4]/2),l.rotation.y=s[5]*Math.PI/2,i.add(l)}}return i}function Qp(){let n=j.homeAt(z.x,z.z),e=n&&j.data.get(n.id);if(!e||!(n.id===F.home||e.b.some(a=>a.h===F.h)))return wt("Stand inside a home you can build in.");fn(),document.body.classList.add("building"),z.pose=0,z.sit=null;let t=new _n,i=new Rn({color:"#ffd27a",transparent:!0,opacity:.5,depthTest:!0}),s=new Eo(new Io(new Ai(1,1,1)),new wr({color:"#fff3a8",depthTest:!1}));s.renderOrder=9,s.visible=!1,j.scene.add(t,s);let r=je={h:n,d:e,kind:16,col:17,rot:0,cat:"Rooms",at:null,lift:0,free:!1,sel:null,undo:[],mk:null,many:null,g:t,sm:s,mesh(){if(t.traverse(a=>a.geometry?.dispose()),t.clear(),this.mk){t.add(jp(Eu(this.mk),i,i)),this.mkS=Eu(this.mk).some(a=>zt[a[1]]?.s)?3:0;return}if(this.kind!==null)for(let a of[!1,!0]){let l=cn(zt[this.kind].p,a);l&&t.add(new Ut(l,i))}},aim(a){let l=j.pick(n,a,this.lift),c=this.mk?{s:this.mkS}:zt[this.kind];if(!l||!c)return;let u=c.s,h=l.piece&&(l.piece.top||u)&&(!l.ground||l.piece.t<l.ground.t)?l.piece:null,d=h||l.ground;if(!d)return;let p=d.x*2,x=d.z*2,_=Math.max(0,Math.round((h?u===2&&zt[h.piece[1]].s===1?h.piece[3]/4:h.top?h.y:h.piece[3]/4:this.lift)*4)+(h&&this.nudge||0)),g=(m,A)=>Math.round((m-A)/4)*4+A;u===1&&!this.free?(p=g(p,2),x=g(x,0)):u===2&&!this.free?this.rot&1?(p=g(p,0),x=g(x,0)):(p=g(p,2),x=g(x,2)):u===3&&!this.free?(p=g(p,0),x=g(x,0)):(p=Math.round(p),x=Math.round(x)),!(Math.abs(p)>20||Math.abs(x)>20||_>60)&&(this.at=[p,_,x],this.pos())},pos(){if(!this.at||this.kind===null&&!this.mk){t.visible=!1;return}let[a,l]=j.toWorld(n,this.at[0]/2,this.at[2]/2);t.visible=!0,t.position.set(a,this.at[1]/4+.01,l),t.rotation.y=n.r+this.rot*Math.PI/2,t.scale.setScalar(1.01)},put(){if(!this.at||this.kind===null&&!this.mk)return wt("Point at the ground first.");if(this.mk)return xe.send({t:"stamp",id:n.id,v:this.mk.id,p:[0,0,...this.at,this.rot,0]}),un("place");if(e.p.length>=500)return wt("This home is full at 500 pieces.");xe.send({t:"piece",id:n.id,a:"add",p:[0,this.kind,this.at[0],this.at[1],this.at[2],this.rot,this.col],r:1}),un("place")},placed(a,l){l===1&&this.undo.push(["del",a]),l===2&&this.undo.forEach(c=>{c[1].tmp===a.slice(1).join()&&(c[1]=a)})},pickAt(a){let l=j.pick(n,a,0),c=l?.piece?l.piece.piece[0]:null;if(this.many){c&&(this.many.has(c)?this.many.delete(c):this.many.add(c)),this.lines(),kn(!0);return}this.sel=c,this.changed()},lines(){this.ml?.forEach(a=>a.removeFromParent()),this.ml=[...this.many||[]].map(a=>{let l=e.p.find(u=>u[0]===a);if(!l)return null;let c=s.clone();return c.visible=!0,o(c,l),j.scene.add(c),c}).filter(Boolean)},object(){let a=[...this.many].map(g=>e.p.find(m=>m[0]===g)).filter(Boolean);if(!a.length)return wt("Tap the pieces that belong to it first.");if(a.length>100)return wt("An object can have up to 100 pieces.");let l=g=>(Math.min(...a.map(m=>m[g]))+Math.max(...a.map(m=>m[g])))/2,c=a.some(g=>zt[g[1]].s),u=c?4:1,h=Math.round(l(2)/u)*u,d=Math.round(l(4)/u)*u,p=Math.min(...a.map(g=>g[3])),x=L("input",{id:"mn",maxLength:40,placeholder:"What is it called?"}),_=Xp("");Sc("Make this one object. You sign it, so everyone can see it is your work."+(a.some(g=>g[1]===as)?" Its program goes with it, and whoever has it can read that.":""),[x,L("label",{htmlFor:"pr",style:"display:block;margin:12px 0 5px"},"Price in candles"),_],"Make it",()=>{if(!x.value.trim())return x.focus(),!1;let g=m=>xe.send({t:"make",...gp(x.value.trim(),rt.get("name")||"",a.map(A=>[A[1],A[2]-h,A[3]-p,A[4]-d,A[5],A[6]]),m),v:_.value===""?-1:+_.value|0});n.id===F.home?Ru("make",m=>g(m.pr.map(A=>({...A,i:a.findIndex(I=>I[0]===m.p[A.i][0])})).filter(A=>A.i>=0))):g([]),this.many=null,this.lines(),kn(!0)})},get piece(){return this.sel&&e.p.find(a=>a[0]===this.sel)},edit(a){let l=this.piece;if(!l)return;let c=[...l];a(c),!(Math.abs(c[2])>20||Math.abs(c[4])>20||c[3]<0||c[3]>60)&&(this.undo.push(["set",l]),xe.send({t:"piece",id:n.id,a:"set",p:c}),un("place"))},del(){let a=this.piece;a&&(this.undo.push(["add",a]),xe.send({t:"piece",id:n.id,a:"del",p:a}),this.sel=null,un("take"),this.changed())},back(){let a=this.undo.pop();if(!a)return wt("Nothing to undo.");if(a[0]==="unstamp")return xe.send({t:"unstamp",id:n.id,pts:a[1]}),un("take");xe.send({t:"piece",id:n.id,a:a[0],p:a[1],r:0}),un("take")},changed(){let a=this.piece;s.visible=!!a,a&&o(s,a),kn()}};function o(a,l){let c=Br(l,[zt[l[1]].box])[0],[u,h]=j.toWorld(n,(c[0]+c[3])/2,(c[2]+c[5])/2);a.position.set(u,(c[1]+c[4])/2,h),a.rotation.y=n.r,a.scale.set(c[3]-c[0]+.06,c[4]-c[1]+.06,c[5]-c[2]+.06)}z.av.g.visible=!0,r.mesh(),e.building=!0,j.dirty=!0,St.dist=Math.max(St.dist,9),St.pitch=Math.max(St.pitch,.55),Be("#build").hidden=!1,kn(!0),wt(matchMedia("(pointer:coarse)").matches?"Tap where it should go, then Place.":"Click to place. R turns it. Right-drag or arrows look around.")}function ea(){je&&(je.g.traverse(n=>n.geometry?.dispose()),je.g.removeFromParent(),je.many=null,je.lines(),je.d.building=!1,j.dirty=!0,je.sm.geometry.dispose(),je.sm.removeFromParent(),je=null,Be("#build").hidden=!0,document.body.classList.remove("building"))}var Rp="";function kn(n){let e=je;if(!e)return;let t=[e.cat,e.kind,e.col,e.sel,e.lift,e.free,e.d.p.length,e.piece?.join()].join("|");if(t===Rp&&!n)return;Rp=t;let i=Fv(),s=["Build","Rooms","Outside","Fun"],r=Be("#build .bin")?.scrollLeft||0,o=Be("#build .sw")?.scrollLeft||0,a=e.piece;Be("#build").replaceChildren(L("div",{class:"cats"},...s.map(c=>te(c,()=>{e.cat=c,e.sel=null,e.mk=null,e.many=null,e.lines(),e.kind=zt.findIndex(u=>u.g===c),e.mesh(),e.pos(),e.changed(),kn(!0),Be("#build .bin").scrollLeft=0},e.kind!==null&&e.cat===c?"on":"")),F.own?.length?te("Mine",()=>{e.cat="Mine",e.kind=null,e.sel=null,e.many=null,e.lines(),e.mk=F.own[0],e.mesh(),e.pos(),e.changed(),kn(!0)},e.mk?"on":""):null,te("Change",()=>{e.cat="Change",e.mk=null,e.kind=null,e.mesh(),e.pos(),kn(!0)},e.kind===null&&!e.mk?"on":""),te("Done",ea)),e.mk?L("div",{class:"bin"},...F.own.map((c,u)=>L("button",{class:c.id===e.mk.id?"on":"",onclick:()=>{e.mk=c,e.mesh(),e.pos(),kn(!0)}},L("img",{src:Tu(F.own)[u],alt:""}),c.n))):e.many?L("p",{style:"margin:6px 2px"},`Tap every piece that belongs to it. ${e.many.size} chosen.`):e.kind!==null?L("div",{class:"bin"},...zt.map((c,u)=>c.g===e.cat?L("button",{class:u===e.kind?"on":"",onclick:()=>{e.kind=u,e.mesh(),e.pos(),kn()}},L("img",{src:i[u],alt:""}),c.n):null)):L("p",{style:"margin:6px 2px"},a?`${zt[a[1]].n}${e.d.lab[a[0]]?` named ${e.d.lab[a[0]]}`:""} selected.`:"Tap a piece to move, paint or remove it."),L("div",{class:"sw"},...os.map((c,u)=>L("button",{style:`background:${c}`,"aria-label":`Paint ${u+1}`,class:(a?a[6]:e.col)===u?"on":"",onclick:()=>{e.col=u,a&&e.edit(h=>h[6]=u),kn()}}))),e.many?L("div",{class:"acts"},te("Make it one object",()=>e.object(),"on"),te("Cancel",()=>{e.many=null,e.lines(),kn(!0)})):e.kind!==null||e.mk?L("div",{class:"acts"},te("Place",()=>e.put(),"on"),te("Turn",()=>{e.rot=(e.rot+1)%4,e.pos()}),te("Down",()=>{e.at&&(e.at[1]=Math.max(0,e.at[1]-1),e.lift=e.at[1]/4,e.pos())}),te("Up",()=>{e.at&&(e.at[1]++,e.lift=e.at[1]/4,e.pos())}),te(e.free?"Free":"Snaps",()=>{e.free=!e.free,kn()}),te("Undo",()=>e.back()),L("span",{style:"padding:10px 4px;font-size:14px"},`${e.d.p.length} of 500`)):L("div",{class:"acts"},...a?[te("Remove",()=>e.del(),"bad"),te("Turn",()=>e.edit(c=>c[5]=(c[5]+1)%4)),te("Left",()=>pc(-1,0)),te("Right",()=>pc(1,0)),te("Away",()=>pc(0,-1)),te("Closer",()=>pc(0,1)),te("Up",()=>e.edit(c=>c[3]++)),te("Down",()=>e.edit(c=>c[3]--)),te("Name",()=>{let c=L("input",{id:"ln",maxLength:20,value:e.d.lab[a[0]]||""});Sc("A name for computers to call it by. Several pieces can share one.",[c],"Save",()=>{xe.send({t:"label",id:e.h.id,r:a[0],n:c.value})})}),a[1]===as?te("Program",()=>{ea(),Ou(e.h.id,a[0])},"on"):null,te("Another",()=>{e.kind=a[1],e.col=a[6],e.rot=a[5],e.cat=zt[a[1]].g,e.sel=null,e.mesh(),e.pos(),e.changed(),kn(!0)})]:[],te("Undo",()=>e.back()),te("Make an object",()=>{e.sel=null,e.changed(),e.many=new Set,kn(!0)})));let l=Be("#build .bin");l&&(l.scrollLeft=r),Be("#build .sw").scrollLeft=o}function pc(n,e){let t=St.yaw-je.h.r,i=Math.round(t/(Math.PI/2)),s=Math.round(Math.cos(i*Math.PI/2)),r=Math.round(Math.sin(i*Math.PI/2));je.edit(o=>{o[2]+=n*s+e*r,o[4]+=-n*r+e*s})}var vi=null;function Ov(){let n=(i,s,r)=>Math.hypot(z.x-i,z.z-s)<r;if(z.sit||z.pose)return{n:"Get up",f:()=>{z.sit=null,z.pose=0}};if(fs)return null;if(n(j.ball.position.x,j.ball.position.z,2.1))return{n:"Kick",f:()=>{xe.send({t:"kick",v:Math.round(z.yaw*100)}),un("kick")}};let e=null,t=qi();for(let i of Qr())if(i.av){let s=Math.hypot(i.x-z.x,i.z-z.z);s<2&&(!e||s+1<e.d)&&(e={d:s+1,n:`Say hello to ${i.n}`,ui:1,f:()=>jr(i.h)})}for(let[i,s]of j.data){let r=j.homes.get(i);if(!r||Math.hypot(r.x-z.x,r.z-z.z)>18)continue;let[o,a]=j.local(r,z.x,z.z),l=i===F.home||s.b.some(c=>c.h===F.h);for(let c of s.p){let u=zt[c[1]];if(c[1]!==nc&&c[1]!==ic&&c[1]!==as&&!u.sit)continue;let h=Math.hypot(c[2]/2-o,c[4]/2-a)+Math.abs(c[3]/4-z.y)*.7;if(h>1.7||e&&h>e.d)continue;if(u.sit){e={d:h+.4,n:`Sit on the ${u.n.toLowerCase()}`,f:()=>{let[g,m]=j.toWorld(r,c[2]/2,c[4]/2);z.sit={x:g,y:c[3]/4+u.sit-.1,z:m},z.yaw=r.r+c[5]*Math.PI/2,z.pose=0}};continue}if(c[1]===as){let g=s.scr[c[0]],m=s.prog[c[0]];g?.use?e={d:h-.3,n:`Press ${m||"the computer"}`,f:()=>{xe.send({t:"comp",a:"use",id:i,r:c[0]}),un("chat")}}:l&&(e={d:h,n:m?`Open ${m}`:"Program this computer",ui:1,f:()=>Ou(i,c[0])});continue}if(c[1]===ic){e={d:h,n:"Play the music box",ui:1,f:()=>Ap(i)};continue}let d=s.plants[c[0]];if(!d){(l||i===1)&&(e={d:h,n:"Plant something",ui:1,f:()=>Bv(i,c[0])});continue}let p=Kh(d,t),x=zr[d.s][0].toLowerCase(),_=d.by===F.h?"your":`${d.name}\u2019s`;p===4&&(d.by===F.h||i!==1&&l)?e={d:h,n:`Pick the ${x}`,f:()=>xe.send({t:"plant",id:i,a:"pick",r:c[0]})}:p<4&&t-d.w>21600?e={d:h,n:`Water ${_} ${x}`,f:()=>{xe.send({t:"plant",id:i,a:"water",r:c[0]}),un("good"),F.thirsty=F.thirsty.filter(g=>g!==i),wt("Watered. It will bloom three hours sooner.")}}:e={d:h,n:p===4?`${d.name}\u2019s ${x}, in bloom`:`${d.name}\u2019s ${x}, ${["just planted","sprouting","growing","in bud"][p]}`,f:()=>wt(p===4?"Whoever planted it can pick it and give it away.":"It grows in real time. Come back later.")}}i!==1&&i!==F.home&&Math.hypot(o-2,a-9.6)<2.4&&!e&&(e={d:2,n:"Sign the guestbook",ui:1,f:()=>zu(i)})}if(e)return e;if(n(-9,11,2.8))return{n:"Look at the stall",ui:1,f:Fu};for(let i of j.gates||[])if(n(i.x,i.z,1.9))return{n:i.g?`Travel to ${i.g.n}`:"Where does this go?",ui:1,f:()=>i.g?wc(i.g.url):Nu()};return n(9,11.4,2.6)?{n:"Read the board",ui:1,f:Vu}:Math.abs(z.x)<9&&z.z<-21&&z.z>-29.5?{n:"Draw on the wall",ui:1,f:Iv}:n(21,-14,3.6)?{n:"Play the music table",ui:1,f:()=>Ap(0)}:n(0,42,4)?{n:"Lantern run",f:$t?()=>xe.send({t:"run"}):Zp}:n(0,0,5)&&z.ground?{n:"Sit by the fire",f:()=>{let i=Math.round(Math.atan2(z.x,z.z)/(Math.PI/2))*(Math.PI/2);z.sit={x:Math.sin(i)*3.55,y:.4,z:Math.cos(i)*3.55},z.yaw=i+Math.PI}}:null}function Bv(n,e){dn("seeds","Plant something",[L("p",{class:"dim"},"It takes about 20 hours to bloom, less if people water it. Pick it, then leave it with a note at someone\u2019s home."),L("ul",{},...zr.map(([t,i],s)=>L("li",{},L("i",{style:`width:22px;height:22px;border-radius:50%;background:${i}`}),L("span",{},t),te("Plant",()=>{xe.send({t:"plant",id:n,a:"sow",r:e,v:s}),un("place"),fn()}))))])}Be("#prompt").onclick=()=>vi?.f();var Cp="";function kv(){vi=F.in&&!je?Ov():null;let n=vi?.n||(fs?`${((performance.now()-fs.at)/1e3).toFixed(1)} s`:"");if(n===Cp)return;Cp=n;let e=Be("#prompt");e.hidden=!n,e.replaceChildren(vi?L("kbd",{},"E"):"",n)}function zv(){wt(matchMedia("(pointer:coarse)").matches?"Left thumb walks, right thumb looks. Tap the blue sign when one appears.":"W A S D to walk, drag to look, Enter to talk, E to use things."),setTimeout(()=>{F.in&&!jn&&Ec()},7e3)}var Zr=[];function Hv(){Zr.length=0,Zr.push([null,j.solids]);for(let[n,e]of j.data){let t=j.homes.get(n);!t||Math.hypot(t.x-z.x,t.z-z.z)>19||((e.boxN!==e.p.length||e.boxV!==j.ver)&&(e.box=e.p.flatMap(i=>(i=zt[i[1]]&&Or(e,i),i?Br(i):[])),e.boxN=e.p.length,e.boxV=j.ver),Zr.push([t,e.box]))}}j.ver=0;var Vv=j.rebuild.bind(j);j.rebuild=()=>{j.ver++,Vv()};var Gs=.3,Gu=.56,Gv=1.6;function Wv(n,e,t){let i=0;for(let[s,r]of Zr){let[o,a]=s?j.local(s,n,t):[n,t];for(let l of r)l[4]<=e+Gu&&l[4]>i&&o>l[0]-.18&&o<l[3]+.18&&a>l[2]-.18&&a<l[5]+.18&&(i=l[4])}return i}function Xv(n,e,t){for(let[i,s]of Zr){if(!i)continue;let[r,o]=j.local(i,n,t);for(let a of s)if(a[1]>e+1.7&&r>a[0]&&r<a[3]&&o>a[2]&&o<a[5])return!0}return!1}function qv(){for(let[n,e]of Zr){let[t,i]=n?j.local(n,z.x,z.z):[z.x,z.z],s=!1;for(let r of e){if(r[4]<=z.y+Gu||r[1]>=z.y+Gv)continue;let o=Math.max(r[0],Math.min(r[3],t)),a=Math.max(r[2],Math.min(r[5],i)),l=t-o,c=i-a,u=Math.hypot(l,c);if(!(u>=Gs))if(s=!0,u>1e-4)t=o+l/u*Gs,i=a+c/u*Gs;else{let h=t-r[0],d=r[3]-t,p=i-r[2],x=r[5]-i,_=Math.min(h,d,p,x);_===h?t=r[0]-Gs:_===d?t=r[3]+Gs:_===p?i=r[2]-Gs:i=r[5]+Gs}}s&&(n?[z.x,z.z]=j.toWorld(n,t,i):(z.x=t,z.z=i))}}var Ip=0;function Pp(n,e){let t=j.homeAt(n,e,.15);return!t||t.id===1||t.id===F.home||t.a===0||F.role||t.a===1&&F.friends.f.some(i=>i.h===t.o)||j.data.get(t.id)?.b.some(i=>i.h===F.h)?!0:(performance.now()>Ip&&(Ip=performance.now()+4e3,wt(`${t.n} is private right now.`)),!1)}function Yv(n){let e=ci.x,t=ci.y;(Jn.has("KeyW")||Jn.has("ArrowUp"))&&(t-=1),(Jn.has("KeyS")||Jn.has("ArrowDown"))&&(t+=1),Jn.has("KeyA")&&(e-=1),Jn.has("KeyD")&&(e+=1),Jn.has("ArrowLeft")&&(St.yaw+=n*2.2),Jn.has("ArrowRight")&&(St.yaw-=n*2.2);let i=Math.hypot(e,t),s=i>.12;if(s&&(z.sit||z.pose)&&(z.sit&&(z.x+=Math.sin(z.yaw)*.7,z.z+=Math.cos(z.yaw)*.7,z.y=Math.max(0,z.y-.3)),z.sit=null,z.pose=0),Hv(),z.sit){z.x=z.sit.x,z.y=z.sit.y,z.z=z.sit.z,z.an=4;return}let r=s?i<.62||Jn.has("ShiftLeft")||je?3:7:0,o=Math.atan2(e,t)+St.yaw;if(z.v=(z.v||0)+(r-(z.v||0))*Math.min(1,n*12),s){z.dir=o;let p=(o-z.yaw)%6.28319;p>Math.PI&&(p-=6.28319),p<-Math.PI&&(p+=6.28319),z.yaw+=p*Math.min(1,n*13),St.face=!1}let a=Math.max(1,Math.ceil(z.v*n/.2)),l=Math.sin(z.dir||0)*z.v*n/a,c=Math.cos(z.dir||0)*z.v*n/a;if(z.v>.05)for(let p=0;p<a;p++){let x=z.x,_=z.z;if(z.x+=l,z.z+=c,qv(),!Pp(z.x,z.z)){if(z.x=x,z.z=_,!Pp(x,_)){let g=j.homeAt(x,_,.15);[z.x,z.z]=j.toWorld(g,.5,11.5)}break}}let u=Math.hypot(z.x,z.z);u>480&&(z.x*=480/u,z.z*=480/u);let h=Wv(z.x,z.y,z.z);z.vy-=22*n;let d=z.y+z.vy*n;d<=h?(d=z.vy<0&&z.y-h<Gu+.01&&z.y<h?z.y+(h-z.y)*Math.min(1,n*18):h,(z.y>=h||h-d<.01)&&(d=h),z.vy=0,z.ground=!0):z.ground&&d-h<.4&&z.vy<=0?(d=Math.max(h,z.y-n*7),z.vy=0):z.ground=!1,(Jn.has("Space")||z.hop)&&z.ground&&(z.vy=7.6,z.ground=!1),z.hop=!1,z.y=d,z.an=!z.ground&&Math.abs(z.vy)>2?3:z.v>4.5?2:z.v>.4?1:z.pose||0}var Lp=0;function $v(n){if(n<Lp)return;Lp=n+100;let e=new DataView(new ArrayBuffer(9));e.setUint8(0,1),e.setInt16(1,Math.round(z.x*50),!0),e.setInt16(3,Math.round(z.y*50),!0),e.setInt16(5,Math.round(z.z*50),!0),e.setUint8(7,Math.round(z.yaw/6.28319*256)&255),e.setUint8(8,z.an);let t=[...new Uint8Array(e.buffer)].join();t!==z.sent&&(z.sent=t,xe.raw(e.buffer))}addEventListener("beforeunload",()=>xe.ws?.close());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Yr&&!xe.up&&xe.ws?.readyState!==0&&(xe.tries=0,xe.open())});var Xs=Be("#view"),qs=new Map,Dp=new Fo,Up=new mt,Iu=n=>(Up.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Dp.setFromCamera(Up,j.cam),Dp.ray);Xs.oncontextmenu=n=>n.preventDefault();Xs.onpointerdown=n=>{if(uc(),!F.in)return;document.activeElement?.blur?.();try{Xs.setPointerCapture(n.pointerId)}catch{}let e=n.pointerType!=="mouse"&&n.clientX<innerWidth*.45&&![...qs.values()].some(t=>t.stick);qs.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,at:performance.now(),stick:e,b:n.button}),!Be("#say").hidden&&n.pointerType!=="mouse"&&Kr()};Xs.onpointermove=n=>{let e=qs.get(n.pointerId);if(!e){je&&(je.kind!==null||je.mk)&&n.pointerType==="mouse"&&je.aim(Iu(n));return}let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,e.stick){let r=e.x-e.x0,o=e.y-e.y0,a=Math.hypot(r,o);if(a<8&&Be("#stick").hidden)return;let l=Math.min(1,54/(a||1));r*=l,o*=l,ci.x=r/54,ci.y=o/54;let c=Be("#stick");c.hidden=!1,c.style.left=e.x0+"px",c.style.top=e.y0+"px",c.firstChild.style.transform=`translate(${r}px,${o}px)`;return}let s=[...qs.values()].filter(r=>!r.stick);if(s.length===2){let r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);e.pd&&(St.dist=em(St.dist*e.pd/r)),s.forEach(o=>o.pd=r);return}St.yaw-=t*.0062,St.pitch=Math.max(-.25,Math.min(1.35,St.pitch+i*.005)),St.face=!1};var em=n=>Math.max(2.2,Math.min(je?24:15,n)),Zv=n=>{let e=qs.get(n.pointerId);if(qs.delete(n.pointerId),!e||(e.stick&&(ci.x=ci.y=0,Be("#stick").hidden=!0),n.type==="pointercancel"||Math.hypot(e.x-e.x0,e.y-e.y0)>9||performance.now()-e.at>450))return;if(je){let s=Iu(n);je.kind===null&&!je.mk?je.pickAt(s):(je.aim(s),n.pointerType==="mouse"&&e.b===0&&je.put());return}let t=Iu(n),i=null;for(let s of Qr()){if(!s.av)continue;let r=new G(s.x,s.y+.95,s.z),o=t.distanceToPoint(r),a=r.distanceTo(t.origin);o<.75&&a<35&&(!i||a<i.z)&&(i={p:s,z:a})}i&&jr(i.p.h)};Xs.onpointerup=Xs.onpointercancel=Zv;Xs.addEventListener("wheel",n=>{n.preventDefault(),St.dist=em(St.dist*(1+Math.sign(n.deltaY)*.1))},{passive:!1});Be("#jump").append(Vs("jump"));Be("#jump").onpointerdown=n=>{n.preventDefault(),z.hop=!0};addEventListener("keydown",n=>{if(!F.in||document.querySelector(".dialog")){n.key==="Escape"&&document.querySelector(".dialog")?.remove();return}if(n.key==="Escape"){je?ea():Be("#say").hidden?fn():Kr();return}if(/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)||n.ctrlKey||n.metaKey||n.altKey){je&&(n.ctrlKey||n.metaKey)&&n.code==="KeyZ"&&(n.preventDefault(),je.back());return}n.target.tagName==="BUTTON"&&(n.code==="Space"||n.code==="Enter")||((n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault(),Jn.add(n.code),!n.repeat&&(n.code==="Enter"&&(n.preventDefault(),Mc()),n.code==="KeyE"&&!je&&vi?.f(),n.code==="KeyB"&&!je?Qp():je&&(n.code==="KeyR"&&(je.sel?je.edit(e=>e[5]=(e[5]+1)%4):(je.rot=(je.rot+1)%4,je.pos())),(n.code==="Delete"||n.code==="KeyX")&&je.del(),n.code==="KeyF"&&je.at&&(je.at[1]++,je.lift=je.at[1]/4,je.pos()),n.code==="KeyV"&&je.at&&(je.at[1]=Math.max(0,je.at[1]-1),je.lift=je.at[1]/4,je.pos()))))});addEventListener("keyup",n=>Jn.delete(n.code));addEventListener("blur",()=>{Jn.clear(),ci.x=ci.y=0,qs.clear(),Be("#stick").hidden=!0});var $t=null;async function Jv(){try{let n=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});fn(),ea(),j.cam.clearViewOffset(),j.r.xr.enabled=!0,j.r.xr.setReferenceSpaceType("local-floor"),await j.r.xr.setSession(n);let e=new _n;e.add(j.cam),j.scene.add(e),$t={s:n,rig:e,yaw:z.yaw+Math.PI,sign:null,text:"",was:{}},z.av.g.visible=!1,z.sit=null,z.pose=0,j.hole.value.w=1e-4,n.addEventListener("end",()=>{$t.sign?.drop(),j.scene.add(j.cam),e.removeFromParent(),St.yaw=$t.yaw,$t=null,ci.x=ci.y=0,j.r.xr.enabled=!1,z.av.g.visible=!0,j.resize()})}catch(n){wt("The headset did not start: "+n.message)}}function Kv(n){let e=0,t=0,i=0,s=!1,r=!1;for(let c of $t.s.inputSources){let u=c.gamepad;if(!u)continue;let h=u.axes[2]??u.axes[0]??0,d=u.axes[3]??u.axes[1]??0;c.handedness==="left"?(e=h,t=d):(i=h,r||=!!u.buttons[4]?.pressed),s||=!!u.buttons[0]?.pressed}ci.x=Math.abs(e)>.15?e:0,ci.y=Math.abs(t)>.15?t:0,Math.abs(i)>.7&&!$t.was.t?($t.yaw-=Math.sign(i)*Math.PI/6,$t.was.t=1):Math.abs(i)<.3&&($t.was.t=0),r&&!$t.was.a&&(z.hop=!0),$t.was.a=r;let o=vi&&!vi.ui;s&&!$t.was.g&&o&&vi.f(),$t.was.g=s,$t.rig.position.set(z.x,z.y-(z.sit?.55:0),z.z),$t.rig.rotation.y=$t.yaw,$t.rig.updateMatrixWorld(!0);let a=j.r.xr.getCamera().getWorldDirection(Ws);St.yaw=Math.atan2(-a.x,-a.z),z.av.g.visible=!1;let l=vi?o?vi.n:vi.n+" (outside VR)":fs?"Run!":"";l!==$t.text&&($t.text=l,$t.sign?.drop(),$t.sign=l?zs([l],{size:30}):null,$t.sign&&($t.sign.scale.multiplyScalar(.5),j.scene.add($t.sign))),$t.sign?.position.set(z.x-Math.sin(St.yaw)*2,z.y+1.15,z.z-Math.cos(St.yaw)*2)}var bc=new Set;function tm(n){!bc.has(n)&&!j.data.has(n)&&(bc.add(n),xe.send({t:"load",id:n}))}var mc=new Map,Np=performance.now(),Fp=0,Ws=new G;function jv(n){let e=n-Np;Np=n;let t=Math.min(.05,Math.max(0,e/1e3));document.visibilityState==="visible"&&e<250&&!$t&&j.tune(e),F.in?(Yv(t),$v(n)):cv||(St.yaw+=t*.05),z.av.g.position.set(z.x,z.y,z.z),z.av.g.rotation.y=z.yaw,z.av.step(t,z.an);for(let i of F.people.values()){if(!i.av)continue;let s=Math.min(1,t*11);i.x+=(i.tx-i.x)*s,i.y+=(i.ty-i.y)*s,i.z+=(i.tz-i.z)*s,i.av.g.position.set(i.x,i.y,i.z),Vp(i.av.g.rotation,i.tyaw,t),i.av.step(t,i.an);let r=Math.hypot(i.x-z.x,i.z-z.z),o=$t?9:Math.hypot(i.x-j.cam.position.x,i.y+1-j.cam.position.y,i.z-j.cam.position.z);i.av.g.visible=r>.7&&o>2.4,i.tag.visible=r<30&&o>4,i.tag.position.set(i.x,i.y+i.av.h+.34,i.z);let a=performance.now()-(i.talk||-9e9)<300;a!==i.sp&&(i.sp=a,i.tag.material.color.set(a?"#ffd27a":"#fff")),i.bub&&Op(i),ri.on&&ri.place(i.id,i.x,i.y+1.5,i.z)}if(z.bub&&Op(z),mv(t,n/1e3),bi&&Hp(bi.av,bi.p,.2,(performance.now()-bi.at)/1e3,t),j.ball.position.lerp(j.ballTo,Math.min(1,t*12)),j.ball.rotation.z-=(j.ballTo.x-j.ball.position.x)*2,j.ball.rotation.x+=(j.ballTo.z-j.ball.position.z)*2,j.gt&&(j.gt.value=n/1e3),$t)Kv(t);else{let i=St.yaw,s=St.pitch,r=St.dist,o=St.face&&jn==="you";o?(i=z.yaw,s=.1,r=3.6):St.face=!1,o!==St.wasUp&&(St.wasUp=o,St.syaw=void 0),St.d+=(r-St.d)*Math.min(1,t*9);let a=z.y+1.45,l=Math.cos(s);j.cam.position.set(z.x+Math.sin(i)*l*St.d,Math.max(.25,a+Math.sin(s)*St.d),z.z+Math.cos(i)*l*St.d),Ws.set(z.x,a,z.z);let c=innerWidth<700;j.cam.lookAt(Ws);let u=!Xi.hidden||je;j.cam.setViewOffset(innerWidth,innerHeight,u&&!c&&!je?190:0,je?innerHeight*.1:u&&c?innerHeight*.24:F.in?0:innerHeight*(c?.12:.08),innerWidth,innerHeight),j.cam.updateMatrixWorld(),Ws.set(z.x,z.y+1,z.z).applyMatrix4(j.cam.matrixWorldInverse);let h=F.in&&Xv(z.x,z.y,z.z);j.r_=(j.r_||1.2)+((h?4.6:1.15)-(j.r_||1.2))*Math.min(1,t*6),j.hole.value.set(Ws.x,Ws.y,Math.min(-.5,Ws.z),j.r_)}if(n>Fp&&(Fp=n+200,F.in)){Qv(),kv(),j.signs(z.x,z.z),j.screens(z.x,z.z);for(let[i,s]of yc)performance.now()>s.t&&(s.b.drop(),yc.delete(i));e1(),ri.on&&ri.ears(z.x,z.y+1.5,z.z,St.yaw)}if(j.dirty&&n>(j.next||0)&&(j.next=n+120,j.rebuild()),jn==="music"&&Kn){let i=jo(li.id),s=i?.on?Math.floor(xe.now()/(15e3/i.bpm))%16:-1;if(s!==Tp){Tp=s;for(let r of Kn.children)r.classList.toggle("t",+r.dataset.s===s)}}j.draw()}var Op=n=>{if(performance.now()>n.bubT){n.bub.drop(),n.bub=null;return}n.bub.position.set(n.x,n.y+n.av.h+.55+n.bub.scale.y/2,n.z)},Bp=-1,kp=0;function Qv(){for(let e of j.homes.values()){let t=Math.hypot(e.x-z.x,e.z-z.z);t<150?tm(e.id):t>200&&j.data.has(e.id)&&e.id!==F.home&&(j.data.delete(e.id),bc.delete(e.id),xe.send({t:"drop",id:e.id}),j.dirty=!0)}let n=j.homeAt(z.x,z.z)?.id||0;n!==Bp&&(Bp=n,qr(),jn==="home"&&Qt("home")),performance.now()>kp&&(kp=performance.now()+6e4,j.dirty=!0)}function e1(){let n=xe.now(),e=(t,i,s)=>{let r=mc.get(t),o=Math.max(0,1-s/34)**2;if(!r){if(o<.01||!i?.on)return;mc.set(t,r=new cc)}r.step(i,n,o*.8),o<.01&&(r.stop(),mc.delete(t))};e(0,F.music,Math.hypot(z.x-21,z.z+14));for(let[t,i]of j.data){if(!i.music?.on&&!mc.has(t))continue;let s=i.p.find(l=>l[1]===ic),r=j.homes.get(t);if(!r)continue;let[o,a]=s?j.toWorld(r,s[2]/2,s[4]/2):[1e6,1e6];e(t,s?i.music:null,Math.hypot(z.x-o,z.z-a)*1.6)}}rt.get("vol")!==null&&tu(rt.get("vol")/100);document.fonts?.load("700 30px Overpass").finally(()=>{j.board("What brings you here?"),j.r.setAnimationLoop(jv),Mu&&/^https?:\/\//.test(Mu)&&wc(Mu),xe.open()});navigator.xr?.isSessionSupported?.("immersive-vr").then(n=>F.vr=n).catch(()=>{});window.duskgreen={S:F,W:j,me:z,cam:St,net:xe,keys:Jn,get build(){return je},KINDS:zt};export{Jp as stroke};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
