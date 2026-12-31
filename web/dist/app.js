var Wp=Object.create;var Du=Object.defineProperty;var Xp=Object.getOwnPropertyDescriptor;var qp=Object.getOwnPropertyNames;var Yp=Object.getPrototypeOf,$p=Object.prototype.hasOwnProperty;var Uu=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Nu=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var Zp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qp(e))!$p.call(i,s)&&s!==t&&Du(i,s,{get:()=>e[s],enumerable:!(n=Xp(e,s))||n.enumerable});return i};var Fu=(i,e,t)=>(t=i!=null?Wp(Yp(i)):{},Zp(e||!i||!i.__esModule?Du(t,"default",{value:i,enumerable:!0}):t,i));var Xd=Nu(()=>{});var Vh=Nu((jM,tc)=>{(function(i){"use strict";var e=function(y){var w,S=new Float64Array(16);if(y)for(w=0;w<y.length;w++)S[w]=y[w];return S},t=function(){throw new Error("no PRNG")},n=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),o=e([1]),a=e([56129,1]),l=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),h=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),d=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function p(y,w,S,f){y[w]=S>>24&255,y[w+1]=S>>16&255,y[w+2]=S>>8&255,y[w+3]=S&255,y[w+4]=f>>24&255,y[w+5]=f>>16&255,y[w+6]=f>>8&255,y[w+7]=f&255}function x(y,w,S,f,A){var Z,J=0;for(Z=0;Z<A;Z++)J|=y[w+Z]^S[f+Z];return(1&J-1>>>8)-1}function _(y,w,S,f){return x(y,w,S,f,16)}function g(y,w,S,f){return x(y,w,S,f,32)}function m(y,w,S,f){for(var A=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,Z=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,J=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,ye=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,Ae=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,qe=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,Fe=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,Nt=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,ke=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,dt=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,pt=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,b=S[16]&255|(S[17]&255)<<8|(S[18]&255)<<16|(S[19]&255)<<24,O=S[20]&255|(S[21]&255)<<8|(S[22]&255)<<16|(S[23]&255)<<24,q=S[24]&255|(S[25]&255)<<8|(S[26]&255)<<16|(S[27]&255)<<24,Y=S[28]&255|(S[29]&255)<<8|(S[30]&255)<<16|(S[31]&255)<<24,B=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,Q=A,ce=Z,ae=J,he=ye,ve=Ae,ge=qe,X=Fe,$=Nt,le=ke,se=dt,ne=pt,de=b,be=O,Ge=q,Oe=Y,it=B,N,ot=0;ot<20;ot+=2)N=Q+be|0,ve^=N<<7|N>>>25,N=ve+Q|0,le^=N<<9|N>>>23,N=le+ve|0,be^=N<<13|N>>>19,N=be+le|0,Q^=N<<18|N>>>14,N=ge+ce|0,se^=N<<7|N>>>25,N=se+ge|0,Ge^=N<<9|N>>>23,N=Ge+se|0,ce^=N<<13|N>>>19,N=ce+Ge|0,ge^=N<<18|N>>>14,N=ne+X|0,Oe^=N<<7|N>>>25,N=Oe+ne|0,ae^=N<<9|N>>>23,N=ae+Oe|0,X^=N<<13|N>>>19,N=X+ae|0,ne^=N<<18|N>>>14,N=it+de|0,he^=N<<7|N>>>25,N=he+it|0,$^=N<<9|N>>>23,N=$+he|0,de^=N<<13|N>>>19,N=de+$|0,it^=N<<18|N>>>14,N=Q+he|0,ce^=N<<7|N>>>25,N=ce+Q|0,ae^=N<<9|N>>>23,N=ae+ce|0,he^=N<<13|N>>>19,N=he+ae|0,Q^=N<<18|N>>>14,N=ge+ve|0,X^=N<<7|N>>>25,N=X+ge|0,$^=N<<9|N>>>23,N=$+X|0,ve^=N<<13|N>>>19,N=ve+$|0,ge^=N<<18|N>>>14,N=ne+se|0,de^=N<<7|N>>>25,N=de+ne|0,le^=N<<9|N>>>23,N=le+de|0,se^=N<<13|N>>>19,N=se+le|0,ne^=N<<18|N>>>14,N=it+Oe|0,be^=N<<7|N>>>25,N=be+it|0,Ge^=N<<9|N>>>23,N=Ge+be|0,Oe^=N<<13|N>>>19,N=Oe+Ge|0,it^=N<<18|N>>>14;Q=Q+A|0,ce=ce+Z|0,ae=ae+J|0,he=he+ye|0,ve=ve+Ae|0,ge=ge+qe|0,X=X+Fe|0,$=$+Nt|0,le=le+ke|0,se=se+dt|0,ne=ne+pt|0,de=de+b|0,be=be+O|0,Ge=Ge+q|0,Oe=Oe+Y|0,it=it+B|0,y[0]=Q>>>0&255,y[1]=Q>>>8&255,y[2]=Q>>>16&255,y[3]=Q>>>24&255,y[4]=ce>>>0&255,y[5]=ce>>>8&255,y[6]=ce>>>16&255,y[7]=ce>>>24&255,y[8]=ae>>>0&255,y[9]=ae>>>8&255,y[10]=ae>>>16&255,y[11]=ae>>>24&255,y[12]=he>>>0&255,y[13]=he>>>8&255,y[14]=he>>>16&255,y[15]=he>>>24&255,y[16]=ve>>>0&255,y[17]=ve>>>8&255,y[18]=ve>>>16&255,y[19]=ve>>>24&255,y[20]=ge>>>0&255,y[21]=ge>>>8&255,y[22]=ge>>>16&255,y[23]=ge>>>24&255,y[24]=X>>>0&255,y[25]=X>>>8&255,y[26]=X>>>16&255,y[27]=X>>>24&255,y[28]=$>>>0&255,y[29]=$>>>8&255,y[30]=$>>>16&255,y[31]=$>>>24&255,y[32]=le>>>0&255,y[33]=le>>>8&255,y[34]=le>>>16&255,y[35]=le>>>24&255,y[36]=se>>>0&255,y[37]=se>>>8&255,y[38]=se>>>16&255,y[39]=se>>>24&255,y[40]=ne>>>0&255,y[41]=ne>>>8&255,y[42]=ne>>>16&255,y[43]=ne>>>24&255,y[44]=de>>>0&255,y[45]=de>>>8&255,y[46]=de>>>16&255,y[47]=de>>>24&255,y[48]=be>>>0&255,y[49]=be>>>8&255,y[50]=be>>>16&255,y[51]=be>>>24&255,y[52]=Ge>>>0&255,y[53]=Ge>>>8&255,y[54]=Ge>>>16&255,y[55]=Ge>>>24&255,y[56]=Oe>>>0&255,y[57]=Oe>>>8&255,y[58]=Oe>>>16&255,y[59]=Oe>>>24&255,y[60]=it>>>0&255,y[61]=it>>>8&255,y[62]=it>>>16&255,y[63]=it>>>24&255}function C(y,w,S,f){for(var A=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,Z=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,J=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,ye=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,Ae=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,qe=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,Fe=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,Nt=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,ke=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,dt=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,pt=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,b=S[16]&255|(S[17]&255)<<8|(S[18]&255)<<16|(S[19]&255)<<24,O=S[20]&255|(S[21]&255)<<8|(S[22]&255)<<16|(S[23]&255)<<24,q=S[24]&255|(S[25]&255)<<8|(S[26]&255)<<16|(S[27]&255)<<24,Y=S[28]&255|(S[29]&255)<<8|(S[30]&255)<<16|(S[31]&255)<<24,B=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,Q=A,ce=Z,ae=J,he=ye,ve=Ae,ge=qe,X=Fe,$=Nt,le=ke,se=dt,ne=pt,de=b,be=O,Ge=q,Oe=Y,it=B,N,ot=0;ot<20;ot+=2)N=Q+be|0,ve^=N<<7|N>>>25,N=ve+Q|0,le^=N<<9|N>>>23,N=le+ve|0,be^=N<<13|N>>>19,N=be+le|0,Q^=N<<18|N>>>14,N=ge+ce|0,se^=N<<7|N>>>25,N=se+ge|0,Ge^=N<<9|N>>>23,N=Ge+se|0,ce^=N<<13|N>>>19,N=ce+Ge|0,ge^=N<<18|N>>>14,N=ne+X|0,Oe^=N<<7|N>>>25,N=Oe+ne|0,ae^=N<<9|N>>>23,N=ae+Oe|0,X^=N<<13|N>>>19,N=X+ae|0,ne^=N<<18|N>>>14,N=it+de|0,he^=N<<7|N>>>25,N=he+it|0,$^=N<<9|N>>>23,N=$+he|0,de^=N<<13|N>>>19,N=de+$|0,it^=N<<18|N>>>14,N=Q+he|0,ce^=N<<7|N>>>25,N=ce+Q|0,ae^=N<<9|N>>>23,N=ae+ce|0,he^=N<<13|N>>>19,N=he+ae|0,Q^=N<<18|N>>>14,N=ge+ve|0,X^=N<<7|N>>>25,N=X+ge|0,$^=N<<9|N>>>23,N=$+X|0,ve^=N<<13|N>>>19,N=ve+$|0,ge^=N<<18|N>>>14,N=ne+se|0,de^=N<<7|N>>>25,N=de+ne|0,le^=N<<9|N>>>23,N=le+de|0,se^=N<<13|N>>>19,N=se+le|0,ne^=N<<18|N>>>14,N=it+Oe|0,be^=N<<7|N>>>25,N=be+it|0,Ge^=N<<9|N>>>23,N=Ge+be|0,Oe^=N<<13|N>>>19,N=Oe+Ge|0,it^=N<<18|N>>>14;y[0]=Q>>>0&255,y[1]=Q>>>8&255,y[2]=Q>>>16&255,y[3]=Q>>>24&255,y[4]=ge>>>0&255,y[5]=ge>>>8&255,y[6]=ge>>>16&255,y[7]=ge>>>24&255,y[8]=ne>>>0&255,y[9]=ne>>>8&255,y[10]=ne>>>16&255,y[11]=ne>>>24&255,y[12]=it>>>0&255,y[13]=it>>>8&255,y[14]=it>>>16&255,y[15]=it>>>24&255,y[16]=X>>>0&255,y[17]=X>>>8&255,y[18]=X>>>16&255,y[19]=X>>>24&255,y[20]=$>>>0&255,y[21]=$>>>8&255,y[22]=$>>>16&255,y[23]=$>>>24&255,y[24]=le>>>0&255,y[25]=le>>>8&255,y[26]=le>>>16&255,y[27]=le>>>24&255,y[28]=se>>>0&255,y[29]=se>>>8&255,y[30]=se>>>16&255,y[31]=se>>>24&255}function P(y,w,S,f){m(y,w,S,f)}function v(y,w,S,f){C(y,w,S,f)}var R=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function I(y,w,S,f,A,Z,J){var ye=new Uint8Array(16),Ae=new Uint8Array(64),qe,Fe;for(Fe=0;Fe<16;Fe++)ye[Fe]=0;for(Fe=0;Fe<8;Fe++)ye[Fe]=Z[Fe];for(;A>=64;){for(P(Ae,ye,J,R),Fe=0;Fe<64;Fe++)y[w+Fe]=S[f+Fe]^Ae[Fe];for(qe=1,Fe=8;Fe<16;Fe++)qe=qe+(ye[Fe]&255)|0,ye[Fe]=qe&255,qe>>>=8;A-=64,w+=64,f+=64}if(A>0)for(P(Ae,ye,J,R),Fe=0;Fe<A;Fe++)y[w+Fe]=S[f+Fe]^Ae[Fe];return 0}function D(y,w,S,f,A){var Z=new Uint8Array(16),J=new Uint8Array(64),ye,Ae;for(Ae=0;Ae<16;Ae++)Z[Ae]=0;for(Ae=0;Ae<8;Ae++)Z[Ae]=f[Ae];for(;S>=64;){for(P(J,Z,A,R),Ae=0;Ae<64;Ae++)y[w+Ae]=J[Ae];for(ye=1,Ae=8;Ae<16;Ae++)ye=ye+(Z[Ae]&255)|0,Z[Ae]=ye&255,ye>>>=8;S-=64,w+=64}if(S>0)for(P(J,Z,A,R),Ae=0;Ae<S;Ae++)y[w+Ae]=J[Ae];return 0}function H(y,w,S,f,A){var Z=new Uint8Array(32);v(Z,f,A,R);for(var J=new Uint8Array(8),ye=0;ye<8;ye++)J[ye]=f[ye+16];return D(y,w,S,J,Z)}function E(y,w,S,f,A,Z,J){var ye=new Uint8Array(32);v(ye,Z,J,R);for(var Ae=new Uint8Array(8),qe=0;qe<8;qe++)Ae[qe]=Z[qe+16];return I(y,w,S,f,A,Ae,ye)}var T=function(y){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var w,S,f,A,Z,J,ye,Ae;w=y[0]&255|(y[1]&255)<<8,this.r[0]=w&8191,S=y[2]&255|(y[3]&255)<<8,this.r[1]=(w>>>13|S<<3)&8191,f=y[4]&255|(y[5]&255)<<8,this.r[2]=(S>>>10|f<<6)&7939,A=y[6]&255|(y[7]&255)<<8,this.r[3]=(f>>>7|A<<9)&8191,Z=y[8]&255|(y[9]&255)<<8,this.r[4]=(A>>>4|Z<<12)&255,this.r[5]=Z>>>1&8190,J=y[10]&255|(y[11]&255)<<8,this.r[6]=(Z>>>14|J<<2)&8191,ye=y[12]&255|(y[13]&255)<<8,this.r[7]=(J>>>11|ye<<5)&8065,Ae=y[14]&255|(y[15]&255)<<8,this.r[8]=(ye>>>8|Ae<<8)&8191,this.r[9]=Ae>>>5&127,this.pad[0]=y[16]&255|(y[17]&255)<<8,this.pad[1]=y[18]&255|(y[19]&255)<<8,this.pad[2]=y[20]&255|(y[21]&255)<<8,this.pad[3]=y[22]&255|(y[23]&255)<<8,this.pad[4]=y[24]&255|(y[25]&255)<<8,this.pad[5]=y[26]&255|(y[27]&255)<<8,this.pad[6]=y[28]&255|(y[29]&255)<<8,this.pad[7]=y[30]&255|(y[31]&255)<<8};T.prototype.blocks=function(y,w,S){for(var f=this.fin?0:2048,A,Z,J,ye,Ae,qe,Fe,Nt,ke,dt,pt,b,O,q,Y,B,Q,ce,ae,he=this.h[0],ve=this.h[1],ge=this.h[2],X=this.h[3],$=this.h[4],le=this.h[5],se=this.h[6],ne=this.h[7],de=this.h[8],be=this.h[9],Ge=this.r[0],Oe=this.r[1],it=this.r[2],N=this.r[3],ot=this.r[4],At=this.r[5],tt=this.r[6],at=this.r[7],yt=this.r[8],ut=this.r[9];S>=16;)A=y[w+0]&255|(y[w+1]&255)<<8,he+=A&8191,Z=y[w+2]&255|(y[w+3]&255)<<8,ve+=(A>>>13|Z<<3)&8191,J=y[w+4]&255|(y[w+5]&255)<<8,ge+=(Z>>>10|J<<6)&8191,ye=y[w+6]&255|(y[w+7]&255)<<8,X+=(J>>>7|ye<<9)&8191,Ae=y[w+8]&255|(y[w+9]&255)<<8,$+=(ye>>>4|Ae<<12)&8191,le+=Ae>>>1&8191,qe=y[w+10]&255|(y[w+11]&255)<<8,se+=(Ae>>>14|qe<<2)&8191,Fe=y[w+12]&255|(y[w+13]&255)<<8,ne+=(qe>>>11|Fe<<5)&8191,Nt=y[w+14]&255|(y[w+15]&255)<<8,de+=(Fe>>>8|Nt<<8)&8191,be+=Nt>>>5|f,ke=0,dt=ke,dt+=he*Ge,dt+=ve*(5*ut),dt+=ge*(5*yt),dt+=X*(5*at),dt+=$*(5*tt),ke=dt>>>13,dt&=8191,dt+=le*(5*At),dt+=se*(5*ot),dt+=ne*(5*N),dt+=de*(5*it),dt+=be*(5*Oe),ke+=dt>>>13,dt&=8191,pt=ke,pt+=he*Oe,pt+=ve*Ge,pt+=ge*(5*ut),pt+=X*(5*yt),pt+=$*(5*at),ke=pt>>>13,pt&=8191,pt+=le*(5*tt),pt+=se*(5*At),pt+=ne*(5*ot),pt+=de*(5*N),pt+=be*(5*it),ke+=pt>>>13,pt&=8191,b=ke,b+=he*it,b+=ve*Oe,b+=ge*Ge,b+=X*(5*ut),b+=$*(5*yt),ke=b>>>13,b&=8191,b+=le*(5*at),b+=se*(5*tt),b+=ne*(5*At),b+=de*(5*ot),b+=be*(5*N),ke+=b>>>13,b&=8191,O=ke,O+=he*N,O+=ve*it,O+=ge*Oe,O+=X*Ge,O+=$*(5*ut),ke=O>>>13,O&=8191,O+=le*(5*yt),O+=se*(5*at),O+=ne*(5*tt),O+=de*(5*At),O+=be*(5*ot),ke+=O>>>13,O&=8191,q=ke,q+=he*ot,q+=ve*N,q+=ge*it,q+=X*Oe,q+=$*Ge,ke=q>>>13,q&=8191,q+=le*(5*ut),q+=se*(5*yt),q+=ne*(5*at),q+=de*(5*tt),q+=be*(5*At),ke+=q>>>13,q&=8191,Y=ke,Y+=he*At,Y+=ve*ot,Y+=ge*N,Y+=X*it,Y+=$*Oe,ke=Y>>>13,Y&=8191,Y+=le*Ge,Y+=se*(5*ut),Y+=ne*(5*yt),Y+=de*(5*at),Y+=be*(5*tt),ke+=Y>>>13,Y&=8191,B=ke,B+=he*tt,B+=ve*At,B+=ge*ot,B+=X*N,B+=$*it,ke=B>>>13,B&=8191,B+=le*Oe,B+=se*Ge,B+=ne*(5*ut),B+=de*(5*yt),B+=be*(5*at),ke+=B>>>13,B&=8191,Q=ke,Q+=he*at,Q+=ve*tt,Q+=ge*At,Q+=X*ot,Q+=$*N,ke=Q>>>13,Q&=8191,Q+=le*it,Q+=se*Oe,Q+=ne*Ge,Q+=de*(5*ut),Q+=be*(5*yt),ke+=Q>>>13,Q&=8191,ce=ke,ce+=he*yt,ce+=ve*at,ce+=ge*tt,ce+=X*At,ce+=$*ot,ke=ce>>>13,ce&=8191,ce+=le*N,ce+=se*it,ce+=ne*Oe,ce+=de*Ge,ce+=be*(5*ut),ke+=ce>>>13,ce&=8191,ae=ke,ae+=he*ut,ae+=ve*yt,ae+=ge*at,ae+=X*tt,ae+=$*At,ke=ae>>>13,ae&=8191,ae+=le*ot,ae+=se*N,ae+=ne*it,ae+=de*Oe,ae+=be*Ge,ke+=ae>>>13,ae&=8191,ke=(ke<<2)+ke|0,ke=ke+dt|0,dt=ke&8191,ke=ke>>>13,pt+=ke,he=dt,ve=pt,ge=b,X=O,$=q,le=Y,se=B,ne=Q,de=ce,be=ae,w+=16,S-=16;this.h[0]=he,this.h[1]=ve,this.h[2]=ge,this.h[3]=X,this.h[4]=$,this.h[5]=le,this.h[6]=se,this.h[7]=ne,this.h[8]=de,this.h[9]=be},T.prototype.finish=function(y,w){var S=new Uint16Array(10),f,A,Z,J;if(this.leftover){for(J=this.leftover,this.buffer[J++]=1;J<16;J++)this.buffer[J]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(f=this.h[1]>>>13,this.h[1]&=8191,J=2;J<10;J++)this.h[J]+=f,f=this.h[J]>>>13,this.h[J]&=8191;for(this.h[0]+=f*5,f=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=f,f=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=f,S[0]=this.h[0]+5,f=S[0]>>>13,S[0]&=8191,J=1;J<10;J++)S[J]=this.h[J]+f,f=S[J]>>>13,S[J]&=8191;for(S[9]-=8192,A=(f^1)-1,J=0;J<10;J++)S[J]&=A;for(A=~A,J=0;J<10;J++)this.h[J]=this.h[J]&A|S[J];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,Z=this.h[0]+this.pad[0],this.h[0]=Z&65535,J=1;J<8;J++)Z=(this.h[J]+this.pad[J]|0)+(Z>>>16)|0,this.h[J]=Z&65535;y[w+0]=this.h[0]>>>0&255,y[w+1]=this.h[0]>>>8&255,y[w+2]=this.h[1]>>>0&255,y[w+3]=this.h[1]>>>8&255,y[w+4]=this.h[2]>>>0&255,y[w+5]=this.h[2]>>>8&255,y[w+6]=this.h[3]>>>0&255,y[w+7]=this.h[3]>>>8&255,y[w+8]=this.h[4]>>>0&255,y[w+9]=this.h[4]>>>8&255,y[w+10]=this.h[5]>>>0&255,y[w+11]=this.h[5]>>>8&255,y[w+12]=this.h[6]>>>0&255,y[w+13]=this.h[6]>>>8&255,y[w+14]=this.h[7]>>>0&255,y[w+15]=this.h[7]>>>8&255},T.prototype.update=function(y,w,S){var f,A;if(this.leftover){for(A=16-this.leftover,A>S&&(A=S),f=0;f<A;f++)this.buffer[this.leftover+f]=y[w+f];if(S-=A,w+=A,this.leftover+=A,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(S>=16&&(A=S-S%16,this.blocks(y,w,A),w+=A,S-=A),S){for(f=0;f<S;f++)this.buffer[this.leftover+f]=y[w+f];this.leftover+=S}};function V(y,w,S,f,A,Z){var J=new T(Z);return J.update(S,f,A),J.finish(y,w),0}function K(y,w,S,f,A,Z){var J=new Uint8Array(16);return V(J,0,S,f,A,Z),_(y,w,J,0)}function te(y,w,S,f,A){var Z;if(S<32)return-1;for(E(y,0,w,0,S,f,A),V(y,16,y,32,S-32,y),Z=0;Z<16;Z++)y[Z]=0;return 0}function oe(y,w,S,f,A){var Z,J=new Uint8Array(32);if(S<32||(H(J,0,32,f,A),K(w,16,w,32,S-32,J)!==0))return-1;for(E(y,0,w,0,S,f,A),Z=0;Z<32;Z++)y[Z]=0;return 0}function ie(y,w){var S;for(S=0;S<16;S++)y[S]=w[S]|0}function ue(y){var w,S,f=1;for(w=0;w<16;w++)S=y[w]+f+65535,f=Math.floor(S/65536),y[w]=S-f*65536;y[0]+=f-1+37*(f-1)}function Ee(y,w,S){for(var f,A=~(S-1),Z=0;Z<16;Z++)f=A&(y[Z]^w[Z]),y[Z]^=f,w[Z]^=f}function re(y,w){var S,f,A,Z=e(),J=e();for(S=0;S<16;S++)J[S]=w[S];for(ue(J),ue(J),ue(J),f=0;f<2;f++){for(Z[0]=J[0]-65517,S=1;S<15;S++)Z[S]=J[S]-65535-(Z[S-1]>>16&1),Z[S-1]&=65535;Z[15]=J[15]-32767-(Z[14]>>16&1),A=Z[15]>>16&1,Z[14]&=65535,Ee(J,Z,1-A)}for(S=0;S<16;S++)y[2*S]=J[S]&255,y[2*S+1]=J[S]>>8}function Ue(y,w){var S=new Uint8Array(32),f=new Uint8Array(32);return re(S,y),re(f,w),g(S,0,f,0)}function ze(y){var w=new Uint8Array(32);return re(w,y),w[0]&1}function je(y,w){var S;for(S=0;S<16;S++)y[S]=w[2*S]+(w[2*S+1]<<8);y[15]&=32767}function ft(y,w,S){for(var f=0;f<16;f++)y[f]=w[f]+S[f]}function Rt(y,w,S){for(var f=0;f<16;f++)y[f]=w[f]-S[f]}function Ke(y,w,S){var f,A,Z=0,J=0,ye=0,Ae=0,qe=0,Fe=0,Nt=0,ke=0,dt=0,pt=0,b=0,O=0,q=0,Y=0,B=0,Q=0,ce=0,ae=0,he=0,ve=0,ge=0,X=0,$=0,le=0,se=0,ne=0,de=0,be=0,Ge=0,Oe=0,it=0,N=S[0],ot=S[1],At=S[2],tt=S[3],at=S[4],yt=S[5],ut=S[6],Pt=S[7],Bt=S[8],Gt=S[9],sn=S[10],rn=S[11],pn=S[12],Tn=S[13],An=S[14],Rn=S[15];f=w[0],Z+=f*N,J+=f*ot,ye+=f*At,Ae+=f*tt,qe+=f*at,Fe+=f*yt,Nt+=f*ut,ke+=f*Pt,dt+=f*Bt,pt+=f*Gt,b+=f*sn,O+=f*rn,q+=f*pn,Y+=f*Tn,B+=f*An,Q+=f*Rn,f=w[1],J+=f*N,ye+=f*ot,Ae+=f*At,qe+=f*tt,Fe+=f*at,Nt+=f*yt,ke+=f*ut,dt+=f*Pt,pt+=f*Bt,b+=f*Gt,O+=f*sn,q+=f*rn,Y+=f*pn,B+=f*Tn,Q+=f*An,ce+=f*Rn,f=w[2],ye+=f*N,Ae+=f*ot,qe+=f*At,Fe+=f*tt,Nt+=f*at,ke+=f*yt,dt+=f*ut,pt+=f*Pt,b+=f*Bt,O+=f*Gt,q+=f*sn,Y+=f*rn,B+=f*pn,Q+=f*Tn,ce+=f*An,ae+=f*Rn,f=w[3],Ae+=f*N,qe+=f*ot,Fe+=f*At,Nt+=f*tt,ke+=f*at,dt+=f*yt,pt+=f*ut,b+=f*Pt,O+=f*Bt,q+=f*Gt,Y+=f*sn,B+=f*rn,Q+=f*pn,ce+=f*Tn,ae+=f*An,he+=f*Rn,f=w[4],qe+=f*N,Fe+=f*ot,Nt+=f*At,ke+=f*tt,dt+=f*at,pt+=f*yt,b+=f*ut,O+=f*Pt,q+=f*Bt,Y+=f*Gt,B+=f*sn,Q+=f*rn,ce+=f*pn,ae+=f*Tn,he+=f*An,ve+=f*Rn,f=w[5],Fe+=f*N,Nt+=f*ot,ke+=f*At,dt+=f*tt,pt+=f*at,b+=f*yt,O+=f*ut,q+=f*Pt,Y+=f*Bt,B+=f*Gt,Q+=f*sn,ce+=f*rn,ae+=f*pn,he+=f*Tn,ve+=f*An,ge+=f*Rn,f=w[6],Nt+=f*N,ke+=f*ot,dt+=f*At,pt+=f*tt,b+=f*at,O+=f*yt,q+=f*ut,Y+=f*Pt,B+=f*Bt,Q+=f*Gt,ce+=f*sn,ae+=f*rn,he+=f*pn,ve+=f*Tn,ge+=f*An,X+=f*Rn,f=w[7],ke+=f*N,dt+=f*ot,pt+=f*At,b+=f*tt,O+=f*at,q+=f*yt,Y+=f*ut,B+=f*Pt,Q+=f*Bt,ce+=f*Gt,ae+=f*sn,he+=f*rn,ve+=f*pn,ge+=f*Tn,X+=f*An,$+=f*Rn,f=w[8],dt+=f*N,pt+=f*ot,b+=f*At,O+=f*tt,q+=f*at,Y+=f*yt,B+=f*ut,Q+=f*Pt,ce+=f*Bt,ae+=f*Gt,he+=f*sn,ve+=f*rn,ge+=f*pn,X+=f*Tn,$+=f*An,le+=f*Rn,f=w[9],pt+=f*N,b+=f*ot,O+=f*At,q+=f*tt,Y+=f*at,B+=f*yt,Q+=f*ut,ce+=f*Pt,ae+=f*Bt,he+=f*Gt,ve+=f*sn,ge+=f*rn,X+=f*pn,$+=f*Tn,le+=f*An,se+=f*Rn,f=w[10],b+=f*N,O+=f*ot,q+=f*At,Y+=f*tt,B+=f*at,Q+=f*yt,ce+=f*ut,ae+=f*Pt,he+=f*Bt,ve+=f*Gt,ge+=f*sn,X+=f*rn,$+=f*pn,le+=f*Tn,se+=f*An,ne+=f*Rn,f=w[11],O+=f*N,q+=f*ot,Y+=f*At,B+=f*tt,Q+=f*at,ce+=f*yt,ae+=f*ut,he+=f*Pt,ve+=f*Bt,ge+=f*Gt,X+=f*sn,$+=f*rn,le+=f*pn,se+=f*Tn,ne+=f*An,de+=f*Rn,f=w[12],q+=f*N,Y+=f*ot,B+=f*At,Q+=f*tt,ce+=f*at,ae+=f*yt,he+=f*ut,ve+=f*Pt,ge+=f*Bt,X+=f*Gt,$+=f*sn,le+=f*rn,se+=f*pn,ne+=f*Tn,de+=f*An,be+=f*Rn,f=w[13],Y+=f*N,B+=f*ot,Q+=f*At,ce+=f*tt,ae+=f*at,he+=f*yt,ve+=f*ut,ge+=f*Pt,X+=f*Bt,$+=f*Gt,le+=f*sn,se+=f*rn,ne+=f*pn,de+=f*Tn,be+=f*An,Ge+=f*Rn,f=w[14],B+=f*N,Q+=f*ot,ce+=f*At,ae+=f*tt,he+=f*at,ve+=f*yt,ge+=f*ut,X+=f*Pt,$+=f*Bt,le+=f*Gt,se+=f*sn,ne+=f*rn,de+=f*pn,be+=f*Tn,Ge+=f*An,Oe+=f*Rn,f=w[15],Q+=f*N,ce+=f*ot,ae+=f*At,he+=f*tt,ve+=f*at,ge+=f*yt,X+=f*ut,$+=f*Pt,le+=f*Bt,se+=f*Gt,ne+=f*sn,de+=f*rn,be+=f*pn,Ge+=f*Tn,Oe+=f*An,it+=f*Rn,Z+=38*ce,J+=38*ae,ye+=38*he,Ae+=38*ve,qe+=38*ge,Fe+=38*X,Nt+=38*$,ke+=38*le,dt+=38*se,pt+=38*ne,b+=38*de,O+=38*be,q+=38*Ge,Y+=38*Oe,B+=38*it,A=1,f=Z+A+65535,A=Math.floor(f/65536),Z=f-A*65536,f=J+A+65535,A=Math.floor(f/65536),J=f-A*65536,f=ye+A+65535,A=Math.floor(f/65536),ye=f-A*65536,f=Ae+A+65535,A=Math.floor(f/65536),Ae=f-A*65536,f=qe+A+65535,A=Math.floor(f/65536),qe=f-A*65536,f=Fe+A+65535,A=Math.floor(f/65536),Fe=f-A*65536,f=Nt+A+65535,A=Math.floor(f/65536),Nt=f-A*65536,f=ke+A+65535,A=Math.floor(f/65536),ke=f-A*65536,f=dt+A+65535,A=Math.floor(f/65536),dt=f-A*65536,f=pt+A+65535,A=Math.floor(f/65536),pt=f-A*65536,f=b+A+65535,A=Math.floor(f/65536),b=f-A*65536,f=O+A+65535,A=Math.floor(f/65536),O=f-A*65536,f=q+A+65535,A=Math.floor(f/65536),q=f-A*65536,f=Y+A+65535,A=Math.floor(f/65536),Y=f-A*65536,f=B+A+65535,A=Math.floor(f/65536),B=f-A*65536,f=Q+A+65535,A=Math.floor(f/65536),Q=f-A*65536,Z+=A-1+37*(A-1),A=1,f=Z+A+65535,A=Math.floor(f/65536),Z=f-A*65536,f=J+A+65535,A=Math.floor(f/65536),J=f-A*65536,f=ye+A+65535,A=Math.floor(f/65536),ye=f-A*65536,f=Ae+A+65535,A=Math.floor(f/65536),Ae=f-A*65536,f=qe+A+65535,A=Math.floor(f/65536),qe=f-A*65536,f=Fe+A+65535,A=Math.floor(f/65536),Fe=f-A*65536,f=Nt+A+65535,A=Math.floor(f/65536),Nt=f-A*65536,f=ke+A+65535,A=Math.floor(f/65536),ke=f-A*65536,f=dt+A+65535,A=Math.floor(f/65536),dt=f-A*65536,f=pt+A+65535,A=Math.floor(f/65536),pt=f-A*65536,f=b+A+65535,A=Math.floor(f/65536),b=f-A*65536,f=O+A+65535,A=Math.floor(f/65536),O=f-A*65536,f=q+A+65535,A=Math.floor(f/65536),q=f-A*65536,f=Y+A+65535,A=Math.floor(f/65536),Y=f-A*65536,f=B+A+65535,A=Math.floor(f/65536),B=f-A*65536,f=Q+A+65535,A=Math.floor(f/65536),Q=f-A*65536,Z+=A-1+37*(A-1),y[0]=Z,y[1]=J,y[2]=ye,y[3]=Ae,y[4]=qe,y[5]=Fe,y[6]=Nt,y[7]=ke,y[8]=dt,y[9]=pt,y[10]=b,y[11]=O,y[12]=q,y[13]=Y,y[14]=B,y[15]=Q}function bt(y,w){Ke(y,w,w)}function _e(y,w){var S=e(),f;for(f=0;f<16;f++)S[f]=w[f];for(f=253;f>=0;f--)bt(S,S),f!==2&&f!==4&&Ke(S,S,w);for(f=0;f<16;f++)y[f]=S[f]}function we(y,w){var S=e(),f;for(f=0;f<16;f++)S[f]=w[f];for(f=250;f>=0;f--)bt(S,S),f!==1&&Ke(S,S,w);for(f=0;f<16;f++)y[f]=S[f]}function Ve(y,w,S){var f=new Uint8Array(32),A=new Float64Array(80),Z,J,ye=e(),Ae=e(),qe=e(),Fe=e(),Nt=e(),ke=e();for(J=0;J<31;J++)f[J]=w[J];for(f[31]=w[31]&127|64,f[0]&=248,je(A,S),J=0;J<16;J++)Ae[J]=A[J],Fe[J]=ye[J]=qe[J]=0;for(ye[0]=Fe[0]=1,J=254;J>=0;--J)Z=f[J>>>3]>>>(J&7)&1,Ee(ye,Ae,Z),Ee(qe,Fe,Z),ft(Nt,ye,qe),Rt(ye,ye,qe),ft(qe,Ae,Fe),Rt(Ae,Ae,Fe),bt(Fe,Nt),bt(ke,ye),Ke(ye,qe,ye),Ke(qe,Ae,Nt),ft(Nt,ye,qe),Rt(ye,ye,qe),bt(Ae,ye),Rt(qe,Fe,ke),Ke(ye,qe,a),ft(ye,ye,Fe),Ke(qe,qe,ye),Ke(ye,Fe,ke),Ke(Fe,Ae,A),bt(Ae,Nt),Ee(ye,Ae,Z),Ee(qe,Fe,Z);for(J=0;J<16;J++)A[J+16]=ye[J],A[J+32]=qe[J],A[J+48]=Ae[J],A[J+64]=Fe[J];var dt=A.subarray(32),pt=A.subarray(16);return _e(dt,dt),Ke(pt,pt,dt),re(y,pt),0}function ct(y,w){return Ve(y,w,s)}function Qe(y,w){return t(w,32),ct(y,w)}function Tt(y,w,S){var f=new Uint8Array(32);return Ve(f,S,w),v(y,n,f,R)}var dn=te,F=oe;function $t(y,w,S,f,A,Z){var J=new Uint8Array(32);return Tt(J,A,Z),dn(y,w,S,f,J)}function _t(y,w,S,f,A,Z){var J=new Uint8Array(32);return Tt(J,A,Z),F(y,w,S,f,J)}var ht=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Ye(y,w,S,f){for(var A=new Int32Array(16),Z=new Int32Array(16),J,ye,Ae,qe,Fe,Nt,ke,dt,pt,b,O,q,Y,B,Q,ce,ae,he,ve,ge,X,$,le,se,ne,de,be=y[0],Ge=y[1],Oe=y[2],it=y[3],N=y[4],ot=y[5],At=y[6],tt=y[7],at=w[0],yt=w[1],ut=w[2],Pt=w[3],Bt=w[4],Gt=w[5],sn=w[6],rn=w[7],pn=0;f>=128;){for(ve=0;ve<16;ve++)ge=8*ve+pn,A[ve]=S[ge+0]<<24|S[ge+1]<<16|S[ge+2]<<8|S[ge+3],Z[ve]=S[ge+4]<<24|S[ge+5]<<16|S[ge+6]<<8|S[ge+7];for(ve=0;ve<80;ve++)if(J=be,ye=Ge,Ae=Oe,qe=it,Fe=N,Nt=ot,ke=At,dt=tt,pt=at,b=yt,O=ut,q=Pt,Y=Bt,B=Gt,Q=sn,ce=rn,X=tt,$=rn,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=(N>>>14|Bt<<18)^(N>>>18|Bt<<14)^(Bt>>>9|N<<23),$=(Bt>>>14|N<<18)^(Bt>>>18|N<<14)^(N>>>9|Bt<<23),le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,X=N&ot^~N&At,$=Bt&Gt^~Bt&sn,le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,X=ht[ve*2],$=ht[ve*2+1],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,X=A[ve%16],$=Z[ve%16],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,ae=ne&65535|de<<16,he=le&65535|se<<16,X=ae,$=he,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=(be>>>28|at<<4)^(at>>>2|be<<30)^(at>>>7|be<<25),$=(at>>>28|be<<4)^(be>>>2|at<<30)^(be>>>7|at<<25),le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,X=be&Ge^be&Oe^Ge&Oe,$=at&yt^at&ut^yt&ut,le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,dt=ne&65535|de<<16,ce=le&65535|se<<16,X=qe,$=q,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=ae,$=he,le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,qe=ne&65535|de<<16,q=le&65535|se<<16,Ge=J,Oe=ye,it=Ae,N=qe,ot=Fe,At=Nt,tt=ke,be=dt,yt=pt,ut=b,Pt=O,Bt=q,Gt=Y,sn=B,rn=Q,at=ce,ve%16===15)for(ge=0;ge<16;ge++)X=A[ge],$=Z[ge],le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=A[(ge+9)%16],$=Z[(ge+9)%16],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,ae=A[(ge+1)%16],he=Z[(ge+1)%16],X=(ae>>>1|he<<31)^(ae>>>8|he<<24)^ae>>>7,$=(he>>>1|ae<<31)^(he>>>8|ae<<24)^(he>>>7|ae<<25),le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,ae=A[(ge+14)%16],he=Z[(ge+14)%16],X=(ae>>>19|he<<13)^(he>>>29|ae<<3)^ae>>>6,$=(he>>>19|ae<<13)^(ae>>>29|he<<3)^(he>>>6|ae<<26),le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,A[ge]=ne&65535|de<<16,Z[ge]=le&65535|se<<16;X=be,$=at,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[0],$=w[0],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[0]=be=ne&65535|de<<16,w[0]=at=le&65535|se<<16,X=Ge,$=yt,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[1],$=w[1],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[1]=Ge=ne&65535|de<<16,w[1]=yt=le&65535|se<<16,X=Oe,$=ut,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[2],$=w[2],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[2]=Oe=ne&65535|de<<16,w[2]=ut=le&65535|se<<16,X=it,$=Pt,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[3],$=w[3],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[3]=it=ne&65535|de<<16,w[3]=Pt=le&65535|se<<16,X=N,$=Bt,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[4],$=w[4],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[4]=N=ne&65535|de<<16,w[4]=Bt=le&65535|se<<16,X=ot,$=Gt,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[5],$=w[5],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[5]=ot=ne&65535|de<<16,w[5]=Gt=le&65535|se<<16,X=At,$=sn,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[6],$=w[6],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[6]=At=ne&65535|de<<16,w[6]=sn=le&65535|se<<16,X=tt,$=rn,le=$&65535,se=$>>>16,ne=X&65535,de=X>>>16,X=y[7],$=w[7],le+=$&65535,se+=$>>>16,ne+=X&65535,de+=X>>>16,se+=le>>>16,ne+=se>>>16,de+=ne>>>16,y[7]=tt=ne&65535|de<<16,w[7]=rn=le&65535|se<<16,pn+=128,f-=128}return f}function Ht(y,w,S){var f=new Int32Array(8),A=new Int32Array(8),Z=new Uint8Array(256),J,ye=S;for(f[0]=1779033703,f[1]=3144134277,f[2]=1013904242,f[3]=2773480762,f[4]=1359893119,f[5]=2600822924,f[6]=528734635,f[7]=1541459225,A[0]=4089235720,A[1]=2227873595,A[2]=4271175723,A[3]=1595750129,A[4]=2917565137,A[5]=725511199,A[6]=4215389547,A[7]=327033209,Ye(f,A,w,S),S%=128,J=0;J<S;J++)Z[J]=w[ye-S+J];for(Z[S]=128,S=256-128*(S<112?1:0),Z[S-9]=0,p(Z,S-8,ye/536870912|0,ye<<3),Ye(f,A,Z,S),J=0;J<8;J++)p(y,8*J,f[J],A[J]);return 0}function Xe(y,w){var S=e(),f=e(),A=e(),Z=e(),J=e(),ye=e(),Ae=e(),qe=e(),Fe=e();Rt(S,y[1],y[0]),Rt(Fe,w[1],w[0]),Ke(S,S,Fe),ft(f,y[0],y[1]),ft(Fe,w[0],w[1]),Ke(f,f,Fe),Ke(A,y[3],w[3]),Ke(A,A,c),Ke(Z,y[2],w[2]),ft(Z,Z,Z),Rt(J,f,S),Rt(ye,Z,A),ft(Ae,Z,A),ft(qe,f,S),Ke(y[0],J,ye),Ke(y[1],qe,Ae),Ke(y[2],Ae,ye),Ke(y[3],J,qe)}function Mt(y,w,S){var f;for(f=0;f<4;f++)Ee(y[f],w[f],S)}function nn(y,w){var S=e(),f=e(),A=e();_e(A,w[2]),Ke(S,w[0],A),Ke(f,w[1],A),re(y,f),y[31]^=ze(S)<<7}function Zt(y,w,S){var f,A;for(ie(y[0],r),ie(y[1],o),ie(y[2],o),ie(y[3],r),A=255;A>=0;--A)f=S[A/8|0]>>(A&7)&1,Mt(y,w,f),Xe(w,y),Xe(y,y),Mt(y,w,f)}function L(y,w){var S=[e(),e(),e(),e()];ie(S[0],u),ie(S[1],h),ie(S[2],o),Ke(S[3],u,h),Zt(y,S,w)}function M(y,w,S){var f=new Uint8Array(64),A=[e(),e(),e(),e()],Z;for(S||t(w,32),Ht(f,w,32),f[0]&=248,f[31]&=127,f[31]|=64,L(A,f),nn(y,A),Z=0;Z<32;Z++)w[Z+32]=y[Z];return 0}var j=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function me(y,w){var S,f,A,Z;for(f=63;f>=32;--f){for(S=0,A=f-32,Z=f-12;A<Z;++A)w[A]+=S-16*w[f]*j[A-(f-32)],S=Math.floor((w[A]+128)/256),w[A]-=S*256;w[A]+=S,w[f]=0}for(S=0,A=0;A<32;A++)w[A]+=S-(w[31]>>4)*j[A],S=w[A]>>8,w[A]&=255;for(A=0;A<32;A++)w[A]-=S*j[A];for(f=0;f<32;f++)w[f+1]+=w[f]>>8,y[f]=w[f]&255}function Me(y){var w=new Float64Array(64),S;for(S=0;S<64;S++)w[S]=y[S];for(S=0;S<64;S++)y[S]=0;me(y,w)}function fe(y,w,S,f){var A=new Uint8Array(64),Z=new Uint8Array(64),J=new Uint8Array(64),ye,Ae,qe=new Float64Array(64),Fe=[e(),e(),e(),e()];Ht(A,f,32),A[0]&=248,A[31]&=127,A[31]|=64;var Nt=S+64;for(ye=0;ye<S;ye++)y[64+ye]=w[ye];for(ye=0;ye<32;ye++)y[32+ye]=A[32+ye];for(Ht(J,y.subarray(32),S+32),Me(J),L(Fe,J),nn(y,Fe),ye=32;ye<64;ye++)y[ye]=f[ye];for(Ht(Z,y,S+64),Me(Z),ye=0;ye<64;ye++)qe[ye]=0;for(ye=0;ye<32;ye++)qe[ye]=J[ye];for(ye=0;ye<32;ye++)for(Ae=0;Ae<32;Ae++)qe[ye+Ae]+=Z[ye]*A[Ae];return me(y.subarray(32),qe),Nt}function et(y,w){var S=e(),f=e(),A=e(),Z=e(),J=e(),ye=e(),Ae=e();return ie(y[2],o),je(y[1],w),bt(A,y[1]),Ke(Z,A,l),Rt(A,A,y[2]),ft(Z,y[2],Z),bt(J,Z),bt(ye,J),Ke(Ae,ye,J),Ke(S,Ae,A),Ke(S,S,Z),we(S,S),Ke(S,S,A),Ke(S,S,Z),Ke(S,S,Z),Ke(y[0],S,Z),bt(f,y[0]),Ke(f,f,Z),Ue(f,A)&&Ke(y[0],y[0],d),bt(f,y[0]),Ke(f,f,Z),Ue(f,A)?-1:(ze(y[0])===w[31]>>7&&Rt(y[0],r,y[0]),Ke(y[3],y[0],y[1]),0)}function Ie(y,w,S,f){var A,Z=new Uint8Array(32),J=new Uint8Array(64),ye=[e(),e(),e(),e()],Ae=[e(),e(),e(),e()];if(S<64||et(Ae,f))return-1;for(A=0;A<S;A++)y[A]=w[A];for(A=0;A<32;A++)y[A+32]=f[A];if(Ht(J,y,S),Me(J),Zt(ye,Ae,J),L(Ae,w.subarray(32)),Xe(ye,Ae),nn(Z,ye),S-=64,g(w,0,Z,0)){for(A=0;A<S;A++)y[A]=0;return-1}for(A=0;A<S;A++)y[A]=w[A+64];return S}var $e=32,Ze=24,Te=32,De=16,st=32,Je=32,Le=32,gt=32,W=32,Ce=Ze,Pe=Te,We=De,Se=64,xe=32,He=64,xt=32,Vt=64;i.lowlevel={crypto_core_hsalsa20:v,crypto_stream_xor:E,crypto_stream:H,crypto_stream_salsa20_xor:I,crypto_stream_salsa20:D,crypto_onetimeauth:V,crypto_onetimeauth_verify:K,crypto_verify_16:_,crypto_verify_32:g,crypto_secretbox:te,crypto_secretbox_open:oe,crypto_scalarmult:Ve,crypto_scalarmult_base:ct,crypto_box_beforenm:Tt,crypto_box_afternm:dn,crypto_box:$t,crypto_box_open:_t,crypto_box_keypair:Qe,crypto_hash:Ht,crypto_sign:fe,crypto_sign_keypair:M,crypto_sign_open:Ie,crypto_secretbox_KEYBYTES:$e,crypto_secretbox_NONCEBYTES:Ze,crypto_secretbox_ZEROBYTES:Te,crypto_secretbox_BOXZEROBYTES:De,crypto_scalarmult_BYTES:st,crypto_scalarmult_SCALARBYTES:Je,crypto_box_PUBLICKEYBYTES:Le,crypto_box_SECRETKEYBYTES:gt,crypto_box_BEFORENMBYTES:W,crypto_box_NONCEBYTES:Ce,crypto_box_ZEROBYTES:Pe,crypto_box_BOXZEROBYTES:We,crypto_sign_BYTES:Se,crypto_sign_PUBLICKEYBYTES:xe,crypto_sign_SECRETKEYBYTES:He,crypto_sign_SEEDBYTES:xt,crypto_hash_BYTES:Vt,gf:e,D:l,L:j,pack25519:re,unpack25519:je,M:Ke,A:ft,S:bt,Z:Rt,pow2523:we,add:Xe,set25519:ie,modL:me,scalarmult:Zt,scalarbase:L};function Ot(y,w){if(y.length!==$e)throw new Error("bad key size");if(w.length!==Ze)throw new Error("bad nonce size")}function ai(y,w){if(y.length!==Le)throw new Error("bad public key size");if(w.length!==gt)throw new Error("bad secret key size")}function Kt(){for(var y=0;y<arguments.length;y++)if(!(arguments[y]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function $r(y){for(var w=0;w<y.length;w++)y[w]=0}i.randomBytes=function(y){var w=new Uint8Array(y);return t(w,y),w},i.secretbox=function(y,w,S){Kt(y,w,S),Ot(S,w);for(var f=new Uint8Array(Te+y.length),A=new Uint8Array(f.length),Z=0;Z<y.length;Z++)f[Z+Te]=y[Z];return te(A,f,f.length,w,S),A.subarray(De)},i.secretbox.open=function(y,w,S){Kt(y,w,S),Ot(S,w);for(var f=new Uint8Array(De+y.length),A=new Uint8Array(f.length),Z=0;Z<y.length;Z++)f[Z+De]=y[Z];return f.length<32||oe(A,f,f.length,w,S)!==0?null:A.subarray(Te)},i.secretbox.keyLength=$e,i.secretbox.nonceLength=Ze,i.secretbox.overheadLength=De,i.scalarMult=function(y,w){if(Kt(y,w),y.length!==Je)throw new Error("bad n size");if(w.length!==st)throw new Error("bad p size");var S=new Uint8Array(st);return Ve(S,y,w),S},i.scalarMult.base=function(y){if(Kt(y),y.length!==Je)throw new Error("bad n size");var w=new Uint8Array(st);return ct(w,y),w},i.scalarMult.scalarLength=Je,i.scalarMult.groupElementLength=st,i.box=function(y,w,S,f){var A=i.box.before(S,f);return i.secretbox(y,w,A)},i.box.before=function(y,w){Kt(y,w),ai(y,w);var S=new Uint8Array(W);return Tt(S,y,w),S},i.box.after=i.secretbox,i.box.open=function(y,w,S,f){var A=i.box.before(S,f);return i.secretbox.open(y,w,A)},i.box.open.after=i.secretbox.open,i.box.keyPair=function(){var y=new Uint8Array(Le),w=new Uint8Array(gt);return Qe(y,w),{publicKey:y,secretKey:w}},i.box.keyPair.fromSecretKey=function(y){if(Kt(y),y.length!==gt)throw new Error("bad secret key size");var w=new Uint8Array(Le);return ct(w,y),{publicKey:w,secretKey:new Uint8Array(y)}},i.box.publicKeyLength=Le,i.box.secretKeyLength=gt,i.box.sharedKeyLength=W,i.box.nonceLength=Ce,i.box.overheadLength=i.secretbox.overheadLength,i.sign=function(y,w){if(Kt(y,w),w.length!==He)throw new Error("bad secret key size");var S=new Uint8Array(Se+y.length);return fe(S,y,y.length,w),S},i.sign.open=function(y,w){if(Kt(y,w),w.length!==xe)throw new Error("bad public key size");var S=new Uint8Array(y.length),f=Ie(S,y,y.length,w);if(f<0)return null;for(var A=new Uint8Array(f),Z=0;Z<A.length;Z++)A[Z]=S[Z];return A},i.sign.detached=function(y,w){for(var S=i.sign(y,w),f=new Uint8Array(Se),A=0;A<f.length;A++)f[A]=S[A];return f},i.sign.detached.verify=function(y,w,S){if(Kt(y,w,S),w.length!==Se)throw new Error("bad signature size");if(S.length!==xe)throw new Error("bad public key size");var f=new Uint8Array(Se+y.length),A=new Uint8Array(Se+y.length),Z;for(Z=0;Z<Se;Z++)f[Z]=w[Z];for(Z=0;Z<y.length;Z++)f[Z+Se]=y[Z];return Ie(A,f,f.length,S)>=0},i.sign.keyPair=function(){var y=new Uint8Array(xe),w=new Uint8Array(He);return M(y,w),{publicKey:y,secretKey:w}},i.sign.keyPair.fromSecretKey=function(y){if(Kt(y),y.length!==He)throw new Error("bad secret key size");for(var w=new Uint8Array(xe),S=0;S<w.length;S++)w[S]=y[32+S];return{publicKey:w,secretKey:new Uint8Array(y)}},i.sign.keyPair.fromSeed=function(y){if(Kt(y),y.length!==xt)throw new Error("bad seed size");for(var w=new Uint8Array(xe),S=new Uint8Array(He),f=0;f<32;f++)S[f]=y[f];return M(w,S,!0),{publicKey:w,secretKey:S}},i.sign.publicKeyLength=xe,i.sign.secretKeyLength=He,i.sign.seedLength=xt,i.sign.signatureLength=Se,i.hash=function(y){Kt(y);var w=new Uint8Array(Vt);return Ht(w,y,y.length),w},i.hash.hashLength=Vt,i.verify=function(y,w){return Kt(y,w),y.length===0||w.length===0||y.length!==w.length?!1:x(y,0,w,0,y.length)===0},i.setPRNG=function(y){t=y},(function(){var y=typeof self<"u"?self.crypto||self.msCrypto:null;if(y&&y.getRandomValues){var w=65536;i.setPRNG(function(S,f){var A,Z=new Uint8Array(f);for(A=0;A<f;A+=w)y.getRandomValues(Z.subarray(A,A+Math.min(f-A,w)));for(A=0;A<f;A++)S[A]=Z[A];$r(Z)})}else typeof Uu<"u"&&(y=Xd(),y&&y.randomBytes&&i.setPRNG(function(S,f){var A,Z=y.randomBytes(f);for(A=0;A<f;A++)S[A]=Z[A];$r(Z)}))})()})(typeof tc<"u"&&tc.exports?tc.exports:self.nacl=self.nacl||{})});var gf=0,Qc=1,xf=2;var eh=1,yf=2,Ai=3,zi=0,Sn=1,kn=2,Hi=0,ps=1,Po=2,th=3,nh=4,_f=5,Zi=100,vf=101,bf=102,Mf=103,Sf=104,wf=200,Ef=201,Tf=202,Af=203,Aa=204,Ra=205,Rf=206,Cf=207,If=208,Pf=209,Lf=210,Df=211,Uf=212,Nf=213,Ff=214,ja=0,Qa=1,el=2,ms=3,tl=4,nl=5,il=6,sl=7,rl=0,Of=1,Bf=2,di=0,zf=1,kf=2,Hf=3,Vf=4,Gf=5,Wf=6,Xf=7;var ih=300,Ts=301,As=302,ol=303,al=304,Lo=306,cr=1e3,Mi=1001,hr=1002,bn=1003,ll=1004;var Rs=1005;var Pn=1006,wr=1007;var Ri=1008;var pi=1009,sh=1010,rh=1011,Er=1012,cl=1013,ts=1014,mi=1015,Tr=1016,hl=1017,ul=1018,Ar=1020,oh=35902,ah=35899,lh=1021,ch=1022,Xn=1023,ur=1026,Rr=1027,fl=1028,dl=1029,hh=1030,pl=1031;var ml=1033,Do=33776,Uo=33777,No=33778,Fo=33779,gl=35840,xl=35841,yl=35842,_l=35843,vl=36196,bl=37492,Ml=37496,Sl=37808,wl=37809,El=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Hl=36284,Vl=36285,Gl=36286;var gs=2300,fr=2301,Ta=2302,Wc=2400,Xc=2401,qc=2402;var qf=3200,Yf=3201;var Wl=0,$f=1,gi="",hn="srgb",xs="srgb-linear",oo="linear",qt="srgb";var ds=7680;var Yc=519,Zf=512,Jf=513,Kf=514,uh=515,jf=516,Qf=517,ed=518,td=519,Ca=35044;var fh="300 es",fi=2e3,ao=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,ar=Math.PI/180,dr=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Jp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kp(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function jp(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function Qp(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function im(i,e){return i+Math.random()*(e-i)}function sm(i){return i*(.5-Math.random())}function rm(i){i!==void 0&&(Ou=i);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function om(i){return i*ar}function am(i){return i*dr}function lm(i){return(i&i-1)===0&&i!==0}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function um(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oo={DEG2RAD:ar,RAD2DEG:dr,generateUUID:Oi,clamp:Lt,euclideanModulo:dh,mapLinear:Jp,inverseLerp:Kp,lerp:ro,damp:jp,pingpong:Qp,smoothstep:em,smootherstep:tm,randInt:nm,randFloat:im,randFloatSpread:sm,seededRandom:rm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:hm,setQuaternionFromProperEuler:um,normalize:Xt,denormalize:ui},mt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==x){let g=1-a,m=l*d+c*p+u*x+h*_,C=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){let R=Math.sqrt(P),I=Math.atan2(R,m*C);g=Math.sin(g*I)/R,a=Math.sin(a*I)/R}let v=a*C;if(l=l*g+d*v,c=c*g+p*v,u=u*g+x*v,h=h*g+_*v,g===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-a*p,e[t+2]=c*x+u*p+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new G,Bu=new Ln,vt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],_=s[0],g=s[3],m=s[6],C=s[1],P=s[4],v=s[7],R=s[2],I=s[5],D=s[8];return r[0]=o*_+a*C+l*R,r[3]=o*g+a*P+l*I,r[6]=o*m+a*v+l*D,r[1]=c*_+u*C+h*R,r[4]=c*g+u*P+h*I,r[7]=c*m+u*v+h*D,r[2]=d*_+p*C+x*R,r[5]=d*g+p*P+x*I,r[8]=d*m+p*v+x*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,x=t*h+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vc.makeScale(e,t)),this}rotate(e){return this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new vt;function ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){let i=lo("canvas");return i.style.display="block",i}var zu={};function pr(i){i in zu||(zu[i]=!0,console.warn(i))}function id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ku=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var zt=fm();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,mr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=lo("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,Ji=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,Mc=new G,Dn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Pn,o=Ri,a=Xn,l=pi,c=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Oi(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=ih;Dn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,v=(p+1)/2,R=(m+1)/2,I=(u+d)/4,D=(h+_)/4,H=(x+g)/4;return P>v&&P>R?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=I/n,r=D/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=H/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=H/r),this.set(n,s,r,t),this}let C=Math.sqrt((g-x)*(g-x)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-x)/C,this.y=(h-_)/C,this.z=(d-u)/C,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),jo.subVectors(this.max,Zr),Xs.subVectors(e.a,Zr),qs.subVectors(e.b,Zr),Ys.subVectors(e.c,Zr),Gi.subVectors(qs,Xs),Wi.subVectors(Ys,qs),cs.subVectors(Xs,Ys);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!Sc(t,Xs,qs,Ys,jo)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Xs,qs,Ys,jo))?!1:(Qo.crossVectors(Gi,Wi),t=[Qo.x,Qo.y,Qo.z],Sc(t,Xs,qs,Ys,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new G,new G,new G,new G,new G,new G,new G,new G],li=new G,Ko=new zn,Xs=new G,qs=new G,Ys=new G,Gi=new G,Wi=new G,cs=new G,Zr=new G,jo=new G,Qo=new G,hs=new G;function Sc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mm=new zn,Jr=new G,wc=new G,wi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(wc)),this.expandByPoint(Jr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new G,Ec=new G,ea=new G,Xi=new G,Tc=new G,ta=new G,Ac=new G,ys=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Xi.dot(this.direction),l=-Xi.dot(ea),c=Xi.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ec).addScaledVector(ea,d),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){Tc.subVectors(t,e),ta.subVectors(n,e),Ac.crossVectors(Tc,ta);let o=this.direction.dot(Ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(ta.crossVectors(Xi,ta));if(l<0)return null;let c=a*this.direction.dot(Tc.cross(Xi));if(c<0||l+c>o)return null;let u=-a*Xi.dot(Ac);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,p,x,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,p,x,_,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,p,x,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,x=c*u,_=c*h;t[0]=d+_*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,x=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,xm)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),qi.crossVectors(n,$n),qi.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),qi.crossVectors(n,$n)),qi.normalize(),na.crossVectors($n,qi),s[0]=qi.x,s[4]=na.x,s[8]=$n.x,s[1]=qi.y,s[5]=na.y,s[9]=$n.y,s[2]=qi.z,s[6]=na.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],_=n[6],g=n[10],m=n[14],C=n[3],P=n[7],v=n[11],R=n[15],I=s[0],D=s[4],H=s[8],E=s[12],T=s[1],V=s[5],K=s[9],te=s[13],oe=s[2],ie=s[6],ue=s[10],Ee=s[14],re=s[3],Ue=s[7],ze=s[11],je=s[15];return r[0]=o*I+a*T+l*oe+c*re,r[4]=o*D+a*V+l*ie+c*Ue,r[8]=o*H+a*K+l*ue+c*ze,r[12]=o*E+a*te+l*Ee+c*je,r[1]=u*I+h*T+d*oe+p*re,r[5]=u*D+h*V+d*ie+p*Ue,r[9]=u*H+h*K+d*ue+p*ze,r[13]=u*E+h*te+d*Ee+p*je,r[2]=x*I+_*T+g*oe+m*re,r[6]=x*D+_*V+g*ie+m*Ue,r[10]=x*H+_*K+g*ue+m*ze,r[14]=x*E+_*te+g*Ee+m*je,r[3]=C*I+P*T+v*oe+R*re,r[7]=C*D+P*V+v*ie+R*Ue,r[11]=C*H+P*K+v*ue+R*ze,r[15]=C*E+P*te+v*Ee+R*je,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],_=e[7],g=e[11],m=e[15];return x*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+_*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+g*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+m*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],_=e[13],g=e[14],m=e[15],C=h*g*c-_*d*c+_*l*p-a*g*p-h*l*m+a*d*m,P=x*d*c-u*g*c-x*l*p+o*g*p+u*l*m-o*d*m,v=u*_*c-x*h*c+x*a*p-o*_*p-u*a*m+o*h*m,R=x*h*l-u*_*l-x*a*d+o*_*d+u*a*g-o*h*g,I=t*C+n*P+s*v+r*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=C*D,e[1]=(_*d*r-h*g*r-_*s*p+n*g*p+h*s*m-n*d*m)*D,e[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*m+n*l*m)*D,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*D,e[4]=P*D,e[5]=(u*g*r-x*d*r+x*s*p-t*g*p-u*s*m+t*d*m)*D,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*m-t*l*m)*D,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*p+t*l*p)*D,e[8]=v*D,e[9]=(x*h*r-u*_*r-x*n*p+t*_*p+u*n*m-t*h*m)*D,e[10]=(o*_*r-x*a*r+x*n*c-t*_*c-o*n*m+t*a*m)*D,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*D,e[12]=R*D,e[13]=(u*_*s-x*h*s+x*n*d-t*_*d-u*n*g+t*h*g)*D,e[14]=(x*a*s-o*_*s-x*n*l+t*_*l+o*n*g-t*a*g)*D,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,x=r*h,_=o*u,g=o*h,m=a*h,C=l*c,P=l*u,v=l*h,R=n.x,I=n.y,D=n.z;return s[0]=(1-(_+m))*R,s[1]=(p+v)*R,s[2]=(x-P)*R,s[3]=0,s[4]=(p-v)*I,s[5]=(1-(d+m))*I,s[6]=(g+C)*I,s[7]=0,s[8]=(x+P)*D,s[9]=(g-C)*D,s[10]=(1-(d+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let c=1/r,u=1/o,h=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===fi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ao)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===fi)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===ao)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new G,ci=new Dt,gm=new G(0,0,0),xm=new G(1,1,1),qi=new G,na=new G,$n=new G,Vu=new Dt,Gu=new Ln,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,Wu=new G,Zs=new Ln,Ui=new Dt,ia=new G,Kr=new G,_m=new G,vm=new Ln,Xu=new G(1,0,0),qu=new G(0,1,0),Yu=new G(0,0,1),$u={type:"added"},bm={type:"removed"},Js={type:"childadded",child:null},Rc={type:"childremoved",child:null},gn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Gn,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new vt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Kr,ia,this.up):Ui.lookAt(ia,Kr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new G(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new G,Ni=new G,Cc=new G,Fi=new G,Ks=new G,js=new G,Zu=new G,Ic=new G,Pc=new G,Lc=new G,Dc=new Jt,Uc=new Jt,Nc=new Jt,bi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Ni.subVectors(n,t),Cc.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Ni),l=hi.dot(Cc),c=Ni.dot(Ni),u=Ni.dot(Cc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Ni.subVectors(e,t),hi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),hi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),js.subVectors(r,n),Ic.subVectors(e,n);let l=Ks.dot(Ic),c=js.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Pc.subVectors(e,s);let u=Ks.dot(Pc),h=js.dot(Pc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ks,o);Lc.subVectors(e,r);let p=Ks.dot(Lc),x=js.dot(Lc);if(x>=0&&p<=x)return t.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(js,a);let g=u*x-p*h;if(g<=0&&h-u>=0&&p-x>=0)return Zu.subVectors(r,s),a=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(Zu,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Ks,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=dh(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fc(o,r,e+1/3),this.g=Fc(o,r,e),this.b=Fc(o,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return zt.workingToColorSpace(In.copy(this),e),Math.round(Lt(In.r*255,0,255))*65536+Math.round(Lt(In.g*255,0,255))*256+Math.round(Lt(In.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=hn){zt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(sa);let n=ro(Yi.h,sa.h,t),s=ro(Yi.s,sa.s,t),r=ro(Yi.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new lt;lt.NAMES=sd;var Mm=0,ni=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ps,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Un=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new G,ra=new mt,Sm=0,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ca&&(e.usage=this.usage),e}};var ho=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=0,ti=new Dt,Oc=new gn,Qs=new G,Zn=new zn,jr=new zn,_n=new G,Qt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(Zn.min,jr.min),Zn.expandByPoint(_n),_n.addVectors(Zn.max,jr.max),Zn.expandByPoint(_n)):(Zn.expandByPoint(jr.min),Zn.expandByPoint(jr.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),_n.add(Qs)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let H=0;H<n.count;H++)a[H]=new G,l[H]=new G;let c=new G,u=new G,h=new G,d=new mt,p=new mt,x=new mt,_=new G,g=new G;function m(H,E,T){c.fromBufferAttribute(n,H),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(c),h.sub(c),p.sub(d),x.sub(d);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(V),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(V),a[H].add(_),a[E].add(_),a[T].add(_),l[H].add(g),l[E].add(g),l[T].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let H=0,E=C.length;H<E;++H){let T=C[H],V=T.start,K=T.count;for(let te=V,oe=V+K;te<oe;te+=3)m(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let P=new G,v=new G,R=new G,I=new G;function D(H){R.fromBufferAttribute(s,H),I.copy(R);let E=a[H];P.copy(E),P.sub(R.multiplyScalar(R.dot(E))).normalize(),v.crossVectors(I,E);let V=v.dot(l[H])<0?-1:1;o.setXYZW(H,P.x,P.y,P.z,V)}for(let H=0,E=C.length;H<E;++H){let T=C[H],V=T.start,K=T.count;for(let te=V,oe=V+K;te<oe;te+=3)D(e.getX(te+0)),D(e.getX(te+1)),D(e.getX(te+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let m=0;m<u;m++)d[x++]=c[p++]}return new jt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new Dt,us=new ys,oa=new wi,Ku=new G,aa=new G,la=new G,ca=new G,Bc=new G,ha=new G,ju=new G,ua=new G,Ft=class extends gn{constructor(e=new Qt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Bc.fromBufferAttribute(h,e),o?ha.addScaledVector(Bc,u):ha.addScaledVector(Bc.sub(t),u))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(oa.containsPoint(us.origin)===!1&&(us.intersectSphere(oa,Ku)===null||us.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),us.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=o[g.materialIndex],C=Math.max(g.start,p.start),P=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=C,R=P;v<R;v+=3){let I=a.getX(v),D=a.getX(v+1),H=a.getX(v+2);s=fa(this,m,e,n,c,u,h,I,D,H),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let C=a.getX(g),P=a.getX(g+1),v=a.getX(g+2);s=fa(this,o,e,n,c,u,h,C,P,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=o[g.materialIndex],C=Math.max(g.start,p.start),P=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=C,R=P;v<R;v+=3){let I=v,D=v+1,H=v+2;s=fa(this,m,e,n,c,u,h,I,D,H),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let C=g,P=g+1,v=g+2;s=fa(this,o,e,n,c,u,h,C,P,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Em(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,aa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let u=Em(i,e,t,n,aa,la,ca,ju);if(u){let h=new G;bi.getBarycoord(ju,aa,la,ca,h),s&&(u.uv=bi.getInterpolatedAttribute(s,a,l,c,h,new mt)),r&&(u.uv1=bi.getInterpolatedAttribute(r,a,l,c,h,new mt)),o&&(u.normal=bi.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};bi.getNormal(aa,la,ca,d.normal),u.face=d,u.barycoord=h}return u}var Ei=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function x(_,g,m,C,P,v,R,I,D,H,E){let T=v/D,V=R/H,K=v/2,te=R/2,oe=I/2,ie=D+1,ue=H+1,Ee=0,re=0,Ue=new G;for(let ze=0;ze<ue;ze++){let je=ze*V-te;for(let ft=0;ft<ie;ft++){let Rt=ft*T-K;Ue[_]=Rt*C,Ue[g]=je*P,Ue[m]=oe,c.push(Ue.x,Ue.y,Ue.z),Ue[_]=0,Ue[g]=0,Ue[m]=I>0?1:-1,u.push(Ue.x,Ue.y,Ue.z),h.push(ft/D),h.push(1-ze/H),Ee+=1}}for(let ze=0;ze<H;ze++)for(let je=0;je<D;je++){let ft=d+je+ie*ze,Rt=d+je+ie*(ze+1),Ke=d+(je+1)+ie*(ze+1),bt=d+(je+1)+ie*ze;l.push(ft,Rt,bt),l.push(Rt,Ke,bt),re+=6}a.addGroup(p,re,E),p+=re,d+=Ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var rd={clone:Cs,merge:Nn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new G,Qu=new mt,ef=new mt,vn=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,La=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new vn(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new vn(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new vn(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new vn(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new vn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},po=class extends Dn{constructor(e=[],t=Ts,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Pn),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var mo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ca,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new G,go=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nr,Qr=new G,ir=new G,sr=new G,rr=new mt,eo=new mt,od=new Dt,da=new G,to=new G,pa=new G,tf=new mt,zc=new mt,nf=new mt,xo=class extends gn{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ua(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new go(n,3,0,!1)),nr.setAttribute("uv",new go(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new mt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ma(da.set(-.5,-.5,0),sr,o,ir,s,r),ma(to.set(.5,-.5,0),sr,o,ir,s,r),ma(pa.set(.5,.5,0),sr,o,ir,s,r),tf.set(0,0),zc.set(1,0),nf.set(1,1);let a=e.ray.intersectTriangle(da,to,pa,!1,Qr);if(a===null&&(ma(to.set(-.5,.5,0),sr,o,ir,s,r),zc.set(0,1),a=e.ray.intersectTriangle(da,pa,to,!1,Qr),a===null))return;let l=e.ray.origin.distanceTo(Qr);l<e.near||l>e.far||t.push({distance:l,point:Qr.clone(),uv:bi.getInterpolation(Qr,da,to,pa,tf,zc,nf,new mt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ma(i,e,t,n,s,r){rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*rr.x-s*rr.y,eo.y=s*rr.x+r*rr.y):eo.copy(rr),i.copy(e),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(od)}var Na=class extends Dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bn,u=bn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new Dt,sf=new Dt,ga=[],rf=new zn,Im=new Dt,no=new Ft,io=new wi,_s=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),rf.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),io.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),sf.multiplyMatrices(n,or),no.matrixWorld=sf,no.raycast(e,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,t.push(l)}ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,fl,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kc=new G,Pm=new G,Lm=new vt,vi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new wi,Dm=new mt(.5,.5),xa=new G,_r=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],_=r[9],g=r[10],m=r[11],C=r[12],P=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,m-x,R-C).normalize(),s[1].setComponents(c+o,p+u,m+x,R+C).normalize(),s[2].setComponents(c+a,p+h,m+_,R+P).normalize(),s[3].setComponents(c-a,p-h,m-_,R-P).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,p-d,m-g,R-v).normalize();else if(s[4].setComponents(c-l,p-d,m-g,R-v).normalize(),t===fi)s[5].setComponents(c+l,p+d,m+g,R+v).normalize();else if(t===ao)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Dm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new G,Oa=new G,of=new Dt,so=new ys,ya=new wi,Hc=new G,af=new G,Ba=class extends gn{constructor(e=new Qt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;of.copy(s).invert(),so.copy(e.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){let m=u.getX(_),C=u.getX(_+1),P=_a(this,e,so,l,m,C,_);P&&t.push(P)}if(this.isLineLoop){let _=u.getX(x-1),g=u.getX(p),m=_a(this,e,so,l,_,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){let m=_a(this,e,so,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=_a(this,e,so,l,x-1,p,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _a(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Oa,Hc,af)>n)return;Hc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hc);if(!(c<e.near||c>e.far))return{distance:c,point:af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var lf=new G,cf=new G,_o=class extends Ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lf.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lf.distanceTo(cf);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var br=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new Dt,$c=new ys,va=new wi,ba=new G,vo=class extends gn{constructor(e=new Qt,t=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;hf.copy(s).invert(),$c.copy(e.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,_=p;x<_;x++){let g=c.getX(x);ba.fromBufferAttribute(h,g),uf(ba,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,_=p;x<_;x++)ba.fromBufferAttribute(h,x),uf(ba,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uf(i,e,t,n,s,r,o){let a=$c.distanceSqToPoint(i);if(a<t){let l=new G;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vs=class extends Dn{constructor(e,t,n,s,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ki=class extends Dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bo=class extends Dn{constructor(e,t,n=ts,s,r,o,a=bn,l=bn,c,u=ur,h=1){if(u!==ur&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var bs=class i extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,u=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mr=class i extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],x=0,_=[],g=n/2,m=0;C(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function C(){let v=new G,R=new G,I=0,D=(t-e)/n;for(let H=0;H<=r;H++){let E=[],T=H/r,V=T*(t-e)+e;for(let K=0;K<=s;K++){let te=K/s,oe=te*l+a,ie=Math.sin(oe),ue=Math.cos(oe);R.x=V*ie,R.y=-T*n+g,R.z=V*ue,h.push(R.x,R.y,R.z),v.set(ie,D,ue).normalize(),d.push(v.x,v.y,v.z),p.push(te,1-T),E.push(x++)}_.push(E)}for(let H=0;H<s;H++)for(let E=0;E<r;E++){let T=_[E][H],V=_[E+1][H],K=_[E+1][H+1],te=_[E][H+1];(e>0||E!==0)&&(u.push(T,V,te),I+=3),(t>0||E!==r-1)&&(u.push(V,K,te),I+=3)}c.addGroup(m,I,0),m+=I}function P(v){let R=x,I=new mt,D=new G,H=0,E=v===!0?e:t,T=v===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),x++;let V=x;for(let K=0;K<=s;K++){let oe=K/s*l+a,ie=Math.cos(oe),ue=Math.sin(oe);D.x=E*ue,D.y=g*T,D.z=E*ie,h.push(D.x,D.y,D.z),d.push(0,T,0),I.x=ie*.5+.5,I.y=ue*.5*T+.5,p.push(I.x,I.y),x++}for(let K=0;K<s;K++){let te=R+K,oe=V+K;v===!0?u.push(oe,oe+1,te):u.push(oe+1,oe,te),H+=3}c.addGroup(m,H,v===!0?1:2),m+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},So=class i extends Mr{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class i extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let P=new G,v=new G,R=new G;for(let I=0;I<t.length;I+=3)p(t[I+0],P),p(t[I+1],v),p(t[I+2],R),l(P,v,R,C)}function l(C,P,v,R){let I=R+1,D=[];for(let H=0;H<=I;H++){D[H]=[];let E=C.clone().lerp(v,H/I),T=P.clone().lerp(v,H/I),V=I-H;for(let K=0;K<=V;K++)K===0&&H===I?D[H][K]=E:D[H][K]=E.clone().lerp(T,K/V)}for(let H=0;H<I;H++)for(let E=0;E<2*(I-H)-1;E++){let T=Math.floor(E/2);E%2===0?(d(D[H][T+1]),d(D[H+1][T]),d(D[H][T])):(d(D[H][T+1]),d(D[H+1][T+1]),d(D[H+1][T]))}}function c(C){let P=new G;for(let v=0;v<r.length;v+=3)P.x=r[v+0],P.y=r[v+1],P.z=r[v+2],P.normalize().multiplyScalar(C),r[v+0]=P.x,r[v+1]=P.y,r[v+2]=P.z}function u(){let C=new G;for(let P=0;P<r.length;P+=3){C.x=r[P+0],C.y=r[P+1],C.z=r[P+2];let v=g(C)/2/Math.PI+.5,R=m(C)/Math.PI+.5;o.push(v,1-R)}x(),h()}function h(){for(let C=0;C<o.length;C+=6){let P=o[C+0],v=o[C+2],R=o[C+4],I=Math.max(P,v,R),D=Math.min(P,v,R);I>.9&&D<.1&&(P<.2&&(o[C+0]+=1),v<.2&&(o[C+2]+=1),R<.2&&(o[C+4]+=1))}}function d(C){r.push(C.x,C.y,C.z)}function p(C,P){let v=C*3;P.x=e[v+0],P.y=e[v+1],P.z=e[v+2]}function x(){let C=new G,P=new G,v=new G,R=new G,I=new mt,D=new mt,H=new mt;for(let E=0,T=0;E<r.length;E+=9,T+=6){C.set(r[E+0],r[E+1],r[E+2]),P.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),I.set(o[T+0],o[T+1]),D.set(o[T+2],o[T+3]),H.set(o[T+4],o[T+5]),R.copy(C).add(P).add(v).divideScalar(3);let V=g(R);_(I,T+0,C,V),_(D,T+2,P,V),_(H,T+4,v,V)}}function _(C,P,v,R){R<0&&C.x===1&&(o[P]=C.x-1),v.x===0&&v.z===0&&(o[P]=R/2/Math.PI+.5)}function g(C){return Math.atan2(C.z,-C.x)}function m(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ma=new G,Sa=new G,Vc=new G,wa=new bi,wo=class extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ar*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:_,b:g,c:m}=wa;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),wa.getNormal(Vc),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let C=0;C<3;C++){let P=(C+1)%3,v=h[C],R=h[P],I=wa[u[C]],D=wa[u[P]],H=`${v}_${R}`,E=`${R}_${v}`;E in d&&d[E]?(Vc.dot(d[E].normal)<=r&&(p.push(I.x,I.y,I.z),p.push(D.x,D.y,D.z)),d[E]=null):H in d||(d[H]={index0:c[C],index1:c[P],normal:Vc.clone()})}}for(let x in d)if(d[x]){let{index0:_,index1:g}=d[x];Ma.fromBufferAttribute(a,_),Sa.fromBufferAttribute(a,g),p.push(Ma.x,Ma.y,Ma.z),p.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new Ct(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Eo=class i extends za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],x=[],_=[],g=[];for(let m=0;m<u;m++){let C=m*d-o;for(let P=0;P<c;P++){let v=P*h-r;x.push(v,-C,0),_.push(0,0,1),g.push(P/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let C=0;C<a;C++){let P=C+c*m,v=C+c*(m+1),R=C+1+c*(m+1),I=C+1+c*m;p.push(P,v,I),p.push(v,R,I)}this.setIndex(p),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sr=class i extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,p=new G,x=new mt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let C=m+g,P=C,v=C+n+1,R=C+n+2,I=C+1;a.push(P,v,I),a.push(v,R,I)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var To=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,d=new G,p=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){let C=[],P=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let I=R/t;h.x=-e*Math.cos(s+I*r)*Math.sin(o+P*a),h.y=e*Math.cos(o+P*a),h.z=e*Math.sin(s+I*r)*Math.sin(o+P*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(I+v,1-P),C.push(c++)}u.push(C)}for(let m=0;m<n;m++)for(let C=0;C<t;C++){let P=u[m][C+1],v=u[m][C],R=u[m+1][C],I=u[m+1][C+1];(m!==0||o>0)&&p.push(P,v,I),(m!==n-1||l<Math.PI)&&p.push(v,R,I)}this.setIndex(p),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ms=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ji=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ka=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=e,a=2*t-n;break;case qc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=e,l=2*n-t;break;case qc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),_=x*x,g=_*x,m=-d*g+2*d*_-d*x,C=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,P=(-1-p)*g+(1.5+p)*_+.5*x,v=p*g-p*_;for(let R=0;R!==a;++R)r[R]=m*o[u+R]+C*o[c+R]+P*o[l+R]+v*o[h+R];return r}},Ga=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Wa=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Um(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let _=t[h+x];if(_!==t[d+x]||_!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=fr;var Qi=class extends Kn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=gs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ao=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Kn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=gs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="vector";var Za=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ad=new Za,Ja=class{constructor(e){this.manager=e!==void 0?e:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ws=class extends Ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gc=new Dt,ff=new G,df=new G,Zc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Co=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jc=class extends Zc{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ka=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Nm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Fm="[^"+gh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",xh),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Hm=new RegExp("^"+Om+Bm+zm+km+"$"),Vm=["material","materials","bones","map"],Kc=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Kc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var pf=new Dt,Io=class{constructor(e,t,n=0,s=1/0){this.ray=new ys(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pf),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(mf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jc(e[s],this,n,t);return n.sort(mf),n}};function mf(i,e){return i.distance-e.distance}function jc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)jc(r[o],e,t,!0)}}function yh(i,e,t,n){let s=Gm(n);switch(t){case lh:return i*e;case fl:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case hh:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case gl:case yl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(i){switch(i){case pi:case sh:return{byteLength:1,components:1};case Er:case rh:case Tr:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ts:case cl:case mi:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,G0=`struct PhysicalMaterial {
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
}`,W0=`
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:$m,alphatest_fragment:Zm,alphatest_pars_fragment:Jm,aomap_fragment:Km,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:e0,begin_vertex:t0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:_0,emissivemap_pars_fragment:v0,colorspace_fragment:b0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:w0,envmap_pars_fragment:E0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:O0,envmap_vertex:A0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:N0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:H0,lights_physical_fragment:V0,lights_physical_pars_fragment:G0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:J0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:eg,metalnessmap_fragment:tg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:bg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Hg,uv_vertex:Vg,worldpos_vertex:Gg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:$g,cube_frag:Zg,depth_vert:Jg,depth_frag:Kg,distanceRGBA_vert:jg,distanceRGBA_frag:Qg,equirect_vert:ex,equirect_frag:tx,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:yx,points_frag:_x,shadow_vert:vx,shadow_frag:bx,sprite_vert:Mx,sprite_frag:Sx},Ne={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Nn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Nn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Nn([Ne.points,Ne.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Nn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Nn([Ne.common,Ne.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Nn([Ne.sprite,Ne.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Nn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Nn([Ne.lights,Ne.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Xl={r:0,b:0,g:0},Is=new Gn,wx=new Dt;function Ex(i,e,t,n,s,r,o){let a=new lt(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function x(P){let v=P.isScene===!0?P.background:null;return v&&v.isTexture&&(v=(P.backgroundBlurriness>0?t:e).get(v)),v}function _(P){let v=!1,R=x(P);R===null?m(a,l):R&&R.isColor&&(m(R,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(P,v){let R=x(v);R&&(R.isCubeTexture||R.mapping===Lo)?(u===void 0&&(u=new Ft(new Ei(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Cs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,D,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Is)),u.material.toneMapped=zt.getTransfer(R.colorSpace)!==qt,(h!==R||d!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,p=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ft(new Jn(2,2),new Wn({name:"BackgroundMaterial",uniforms:Cs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=zt.getTransfer(R.colorSpace)!==qt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,p=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function m(P,v){P.getRGB(Xl,mh(i)),n.buffers.color.setClear(Xl.r,Xl.g,Xl.b,v,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,v=1){a.set(P),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,m(a,l)},render:_,addToRenderList:g,dispose:C}}function Tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,V,K,te,oe){let ie=!1,ue=h(te,K,V);r!==ue&&(r=ue,c(r.object)),ie=p(T,te,K,oe),ie&&x(T,te,K,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,v(T,V,K,te),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,V,K){let te=K.wireframe===!0,oe=n[T.id];oe===void 0&&(oe={},n[T.id]=oe);let ie=oe[V.id];ie===void 0&&(ie={},oe[V.id]=ie);let ue=ie[te];return ue===void 0&&(ue=d(l()),ie[te]=ue),ue}function d(T){let V=[],K=[],te=[];for(let oe=0;oe<t;oe++)V[oe]=0,K[oe]=0,te[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:te,object:T,attributes:{},index:null}}function p(T,V,K,te){let oe=r.attributes,ie=V.attributes,ue=0,Ee=K.getAttributes();for(let re in Ee)if(Ee[re].location>=0){let ze=oe[re],je=ie[re];if(je===void 0&&(re==="instanceMatrix"&&T.instanceMatrix&&(je=T.instanceMatrix),re==="instanceColor"&&T.instanceColor&&(je=T.instanceColor)),ze===void 0||ze.attribute!==je||je&&ze.data!==je.data)return!0;ue++}return r.attributesNum!==ue||r.index!==te}function x(T,V,K,te){let oe={},ie=V.attributes,ue=0,Ee=K.getAttributes();for(let re in Ee)if(Ee[re].location>=0){let ze=ie[re];ze===void 0&&(re==="instanceMatrix"&&T.instanceMatrix&&(ze=T.instanceMatrix),re==="instanceColor"&&T.instanceColor&&(ze=T.instanceColor));let je={};je.attribute=ze,ze&&ze.data&&(je.data=ze.data),oe[re]=je,ue++}r.attributes=oe,r.attributesNum=ue,r.index=te}function _(){let T=r.newAttributes;for(let V=0,K=T.length;V<K;V++)T[V]=0}function g(T){m(T,0)}function m(T,V){let K=r.newAttributes,te=r.enabledAttributes,oe=r.attributeDivisors;K[T]=1,te[T]===0&&(i.enableVertexAttribArray(T),te[T]=1),oe[T]!==V&&(i.vertexAttribDivisor(T,V),oe[T]=V)}function C(){let T=r.newAttributes,V=r.enabledAttributes;for(let K=0,te=V.length;K<te;K++)V[K]!==T[K]&&(i.disableVertexAttribArray(K),V[K]=0)}function P(T,V,K,te,oe,ie,ue){ue===!0?i.vertexAttribIPointer(T,V,K,oe,ie):i.vertexAttribPointer(T,V,K,te,oe,ie)}function v(T,V,K,te){_();let oe=te.attributes,ie=K.getAttributes(),ue=V.defaultAttributeValues;for(let Ee in ie){let re=ie[Ee];if(re.location>=0){let Ue=oe[Ee];if(Ue===void 0&&(Ee==="instanceMatrix"&&T.instanceMatrix&&(Ue=T.instanceMatrix),Ee==="instanceColor"&&T.instanceColor&&(Ue=T.instanceColor)),Ue!==void 0){let ze=Ue.normalized,je=Ue.itemSize,ft=e.get(Ue);if(ft===void 0)continue;let Rt=ft.buffer,Ke=ft.type,bt=ft.bytesPerElement,_e=Ke===i.INT||Ke===i.UNSIGNED_INT||Ue.gpuType===cl;if(Ue.isInterleavedBufferAttribute){let we=Ue.data,Ve=we.stride,ct=Ue.offset;if(we.isInstancedInterleavedBuffer){for(let Qe=0;Qe<re.locationSize;Qe++)m(re.location+Qe,we.meshPerAttribute);T.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Qe=0;Qe<re.locationSize;Qe++)g(re.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Qe=0;Qe<re.locationSize;Qe++)P(re.location+Qe,je/re.locationSize,Ke,ze,Ve*bt,(ct+je/re.locationSize*Qe)*bt,_e)}else{if(Ue.isInstancedBufferAttribute){for(let we=0;we<re.locationSize;we++)m(re.location+we,Ue.meshPerAttribute);T.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let we=0;we<re.locationSize;we++)g(re.location+we);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let we=0;we<re.locationSize;we++)P(re.location+we,je/re.locationSize,Ke,ze,je*bt,je/re.locationSize*we*bt,_e)}}else if(ue!==void 0){let ze=ue[Ee];if(ze!==void 0)switch(ze.length){case 2:i.vertexAttrib2fv(re.location,ze);break;case 3:i.vertexAttrib3fv(re.location,ze);break;case 4:i.vertexAttrib4fv(re.location,ze);break;default:i.vertexAttrib1fv(re.location,ze)}}}}C()}function R(){H();for(let T in n){let V=n[T];for(let K in V){let te=V[K];for(let oe in te)u(te[oe].object),delete te[oe];delete V[K]}delete n[T]}}function I(T){if(n[T.id]===void 0)return;let V=n[T.id];for(let K in V){let te=V[K];for(let oe in te)u(te[oe].object),delete te[oe];delete V[K]}delete n[T.id]}function D(T){for(let V in n){let K=n[V];if(K[T.id]===void 0)continue;let te=K[T.id];for(let oe in te)u(te[oe].object),delete te[oe];delete K[T.id]}}function H(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function Ax(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*d[_];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Xn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let H=D===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==pi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==mi&&!H)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:v,vertexTextures:R,maxSamples:I}}function Cx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let C=r?0:n,P=C*4,v=m.clippingState||null;l.value=v,v=u(x,d,P,p);for(let R=0;R!==P;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,x){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=p+_*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,v=p;P!==_;++P,v+=4)o.copy(h[P]).applyMatrix4(C,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Ix(i){let e=new WeakMap;function t(o,a){return a===ol?o.mapping=Ts:a===al&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ol||a===al)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Da(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ir=4,ld=[.125,.215,.35,.446,.526,.582],Ds=20,_h=new Co,cd=new lt,vh=null,bh=0,Mh=0,Sh=!1,Ls=(1+Math.sqrt(5))/2,Cr=1/Ls,hd=[new G(-Ls,Cr,0),new G(Ls,Cr,0),new G(-Cr,0,Ls),new G(Cr,0,Ls),new G(0,Ls,-Cr),new G(0,Ls,Cr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Px=new G,$l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Px}=r;vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,bh,Mh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,ql(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Tr,format:Xn,colorSpace:xs,depthBuffer:!1},s=ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Dx(r,e,t)}return s}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,s,r){let l=new vn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(cd),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Un({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new Ft(new Ei,_),m=!1,C=e.background;C?C.isColor&&(_.color.copy(C),e.background=null,m=!0):(_.color.copy(cd),m=!0);for(let P=0;P<6;P++){let v=P%3;v===0?(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[P],r.y,r.z)):v===1?(l.up.set(0,0,c[P]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[P],r.z)):(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[P]));let R=this._cubeSize;ql(s,v*R,P>2?R:0,R,R),h.setRenderTarget(s),m&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ql(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hd[(s-r-1)%hd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ft(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Ds;g>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);let m=[],C=0;for(let D=0;D<Ds;++D){let H=D/_,E=Math.exp(-H*H/2);m.push(E),D===0?C+=E:D<g&&(C+=2*E)}for(let D=0;D<m.length;D++)m[D]=m[D]/C;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:P}=this;d.dTheta.value=x,d.mipInt.value=P-n;let v=this._sizeLods[s],R=3*v*(s>P-Ir?s-P+Ir:0),I=4*(this._cubeSize-v);ql(t,R,I,3*v,2*v),l.setRenderTarget(t),l.render(h,_h)}};function Lx(i){let e=[],t=[],n=[],s=i,r=i-Ir+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ir?l=ld[o-i+Ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,_=3,g=2,m=1,C=new Float32Array(_*x*p),P=new Float32Array(g*x*p),v=new Float32Array(m*x*p);for(let I=0;I<p;I++){let D=I%3*2/3-1,H=I>2?0:-1,E=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];C.set(E,_*x*I),P.set(d,g*x*I);let T=[I,I,I,I,I,I];v.set(T,m*x*I)}let R=new Qt;R.setAttribute("position",new jt(C,_)),R.setAttribute("uv",new jt(P,g)),R.setAttribute("faceIndex",new jt(v,m)),e.push(R),s>Ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ud(i,e,t){let n=new Si(i,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ql(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dx(i,e,t){let n=new Float32Array(Ds),s=new G(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function fd(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function dd(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function Ux(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ol||l===al,u=l===Ts||l===As;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $l(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new $l(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fx(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,x=h.attributes.position,_=0;if(p!==null){let C=p.array;_=p.version;for(let P=0,v=C.length;P<v;P+=3){let R=C[P+0],I=C[P+1],D=C[P+2];d.push(R,I,I,D,D,R)}}else if(x!==void 0){let C=x.array;_=x.version;for(let P=0,v=C.length/3-1;P<v;P+=3){let R=P+0,I=P+1,D=P+2;d.push(R,I,I,D,D,R)}}else return;let g=new(ph(d)?uo:ho)(d,1);g.version=_;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ox(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*o,x),t.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,n,1)}function h(d,p,x,_){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,x);let m=0;for(let C=0;C<x;C++)m+=p[C]*_[C];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,e,t){let n=new WeakMap,s=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),_===!0&&(P=3);let v=a.attributes.position.count*P,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*R*4*h),D=new co(I,v,R,h);D.type=mi,D.needsUpdate=!0;let H=P*4;for(let T=0;T<h;T++){let V=g[T],K=m[T],te=C[T],oe=v*R*4*T;for(let ie=0;ie<V.count;ie++){let ue=ie*H;p===!0&&(s.fromBufferAttribute(V,ie),I[oe+ue+0]=s.x,I[oe+ue+1]=s.y,I[oe+ue+2]=s.z,I[oe+ue+3]=0),x===!0&&(s.fromBufferAttribute(K,ie),I[oe+ue+4]=s.x,I[oe+ue+5]=s.y,I[oe+ue+6]=s.z,I[oe+ue+7]=0),_===!0&&(s.fromBufferAttribute(te,ie),I[oe+ue+8]=s.x,I[oe+ue+9]=s.y,I[oe+ue+10]=s.z,I[oe+ue+11]=te.itemSize===4?s.w:1)}}d={count:h,texture:D,size:new mt(v,R)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ld=new Dn,pd=new bo(1,1),Dd=new co,Ud=new Pa,Nd=new po,md=[],gd=[],xd=new Float32Array(16),yd=new Float32Array(9),_d=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zl(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;_d.set(n),i.uniformMatrix2fv(this.addr,!1,_d),yn(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),yn(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),yn(t,n)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pd.compareFunction=uh,r=pd):r=Ld,t.setTexture2D(e||r,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nd,s)}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function oy(i){switch(i){case 5126:return Hx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function ay(i,e){i.uniform1fv(this.addr,e)}function ly(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function cy(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function hy(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function uy(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fy(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dy(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function py(i,e){i.uniform1iv(this.addr,e)}function my(i,e){i.uniform2iv(this.addr,e)}function gy(i,e){i.uniform3iv(this.addr,e)}function xy(i,e){i.uniform4iv(this.addr,e)}function yy(i,e){i.uniform1uiv(this.addr,e)}function _y(i,e){i.uniform2uiv(this.addr,e)}function vy(i,e){i.uniform3uiv(this.addr,e)}function by(i,e){i.uniform4uiv(this.addr,e)}function My(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ld,r[o])}function Sy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ud,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nd,r[o])}function Ey(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dd,r[o])}function Ty(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return _y;case 36295:return vy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function vd(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vd(t,c===void 0?new Eh(a,i,e):new Th(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ah(a),vd(t,h)),t=h}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ay(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ry=37297,Cy=0;function Iy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new vt;function Py(i){zt._getMatrix(Md,zt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Iy(i.getShaderSource(e),a)}else return r}function Ly(i,e){let t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dy(i,e){let t;switch(e){case zf:t="Linear";break;case kf:t="Reinhard";break;case Hf:t="Cineon";break;case Vf:t="ACESFilmic";break;case Wf:t="AgX";break;case Xf:t="Neutral";break;case Gf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new G;function Uy(){zt.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bo(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(By,ky)}var zy=new Map;function ky(i,e){let t=Et[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(i){return i.replace(Hy,Vy)}function Vy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ad(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Wy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function qy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Of:e="ENVMAP_BLENDING_MIX";break;case Bf:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gy(t),c=Wy(t),u=Xy(t),h=qy(t),d=Yy(t),p=Ny(t),x=Fy(r),_=s.createProgram(),g,m,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(g=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Et.tonemapping_pars_fragment:"",t.toneMapping!==di?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Rh(o),o=wd(o,t),o=Ed(o,t),a=Rh(a),a=wd(a,t),a=Ed(a,t),o=Td(o),a=Td(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let P=C+g+o,v=C+m+a,R=bd(s,s.VERTEX_SHADER,P),I=bd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(V){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(_)||"",te=s.getShaderInfoLog(R)||"",oe=s.getShaderInfoLog(I)||"",ie=K.trim(),ue=te.trim(),Ee=oe.trim(),re=!0,Ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,I);else{let ze=Sd(s,R,"vertex"),je=Sd(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ie+`
`+ze+`
`+je)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(ue===""||Ee==="")&&(Ue=!1);Ue&&(V.diagnostics={runnable:re,programLog:ie,vertexShader:{log:ue,prefix:g},fragmentShader:{log:Ee,prefix:m}})}s.deleteShader(R),s.deleteShader(I),H=new Pr(s,_),E=Oy(s,_)}let H;this.getUniforms=function(){return H===void 0&&D(this),H};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,Ry)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=I,this}var Zy=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function Jy(i,e,t,n,s,r,o){let a=new gr,l=new Ch,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,T,V,K,te){let oe=K.fog,ie=te.geometry,ue=E.isMeshStandardMaterial?K.environment:null,Ee=(E.isMeshStandardMaterial?t:e).get(E.envMap||ue),re=Ee&&Ee.mapping===Lo?Ee.image.height:null,Ue=x[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ze=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,je=ze!==void 0?ze.length:0,ft=0;ie.morphAttributes.position!==void 0&&(ft=1),ie.morphAttributes.normal!==void 0&&(ft=2),ie.morphAttributes.color!==void 0&&(ft=3);let Rt,Ke,bt,_e;if(Ue){let Ot=Ci[Ue];Rt=Ot.vertexShader,Ke=Ot.fragmentShader}else Rt=E.vertexShader,Ke=E.fragmentShader,l.update(E),bt=l.getVertexShaderID(E),_e=l.getFragmentShaderID(E);let we=i.getRenderTarget(),Ve=i.state.buffers.depth.getReversed(),ct=te.isInstancedMesh===!0,Qe=te.isBatchedMesh===!0,Tt=!!E.map,dn=!!E.matcap,F=!!Ee,$t=!!E.aoMap,_t=!!E.lightMap,ht=!!E.bumpMap,Ye=!!E.normalMap,Ht=!!E.displacementMap,Xe=!!E.emissiveMap,Mt=!!E.metalnessMap,nn=!!E.roughnessMap,Zt=E.anisotropy>0,L=E.clearcoat>0,M=E.dispersion>0,j=E.iridescence>0,me=E.sheen>0,Me=E.transmission>0,fe=Zt&&!!E.anisotropyMap,et=L&&!!E.clearcoatMap,Ie=L&&!!E.clearcoatNormalMap,$e=L&&!!E.clearcoatRoughnessMap,Ze=j&&!!E.iridescenceMap,Te=j&&!!E.iridescenceThicknessMap,De=me&&!!E.sheenColorMap,st=me&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Le=!!E.specularColorMap,gt=!!E.specularIntensityMap,W=Me&&!!E.transmissionMap,Ce=Me&&!!E.thicknessMap,Pe=!!E.gradientMap,We=!!E.alphaMap,Se=E.alphaTest>0,xe=!!E.alphaHash,He=!!E.extensions,xt=di;E.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Vt={shaderID:Ue,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:Ke,defines:E.defines,customVertexShaderID:bt,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Qe,batchingColor:Qe&&te._colorsTexture!==null,instancing:ct,instancingColor:ct&&te.instanceColor!==null,instancingMorph:ct&&te.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:xs,alphaToCoverage:!!E.alphaToCoverage,map:Tt,matcap:dn,envMap:F,envMapMode:F&&Ee.mapping,envMapCubeUVHeight:re,aoMap:$t,lightMap:_t,bumpMap:ht,normalMap:Ye,displacementMap:d&&Ht,emissiveMap:Xe,normalMapObjectSpace:Ye&&E.normalMapType===$f,normalMapTangentSpace:Ye&&E.normalMapType===Wl,metalnessMap:Mt,roughnessMap:nn,anisotropy:Zt,anisotropyMap:fe,clearcoat:L,clearcoatMap:et,clearcoatNormalMap:Ie,clearcoatRoughnessMap:$e,dispersion:M,iridescence:j,iridescenceMap:Ze,iridescenceThicknessMap:Te,sheen:me,sheenColorMap:De,sheenRoughnessMap:st,specularMap:Je,specularColorMap:Le,specularIntensityMap:gt,transmission:Me,transmissionMap:W,thicknessMap:Ce,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===ps&&E.alphaToCoverage===!1,alphaMap:We,alphaTest:Se,alphaHash:xe,combine:E.combine,mapUv:Tt&&_(E.map.channel),aoMapUv:$t&&_(E.aoMap.channel),lightMapUv:_t&&_(E.lightMap.channel),bumpMapUv:ht&&_(E.bumpMap.channel),normalMapUv:Ye&&_(E.normalMap.channel),displacementMapUv:Ht&&_(E.displacementMap.channel),emissiveMapUv:Xe&&_(E.emissiveMap.channel),metalnessMapUv:Mt&&_(E.metalnessMap.channel),roughnessMapUv:nn&&_(E.roughnessMap.channel),anisotropyMapUv:fe&&_(E.anisotropyMap.channel),clearcoatMapUv:et&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:st&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:Le&&_(E.specularColorMap.channel),specularIntensityMapUv:gt&&_(E.specularIntensityMap.channel),transmissionMapUv:W&&_(E.transmissionMap.channel),thicknessMapUv:Ce&&_(E.thicknessMap.channel),alphaMapUv:We&&_(E.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(Ye||Zt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!ie.attributes.uv&&(Tt||We),fog:!!oe,useFog:E.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ve,skinning:te.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Tt&&E.map.isVideoTexture===!0&&zt.getTransfer(E.map.colorSpace)===qt,decodeVideoTextureEmissive:Xe&&E.emissiveMap.isVideoTexture===!0&&zt.getTransfer(E.emissiveMap.colorSpace)===qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===kn,flipSided:E.side===Sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:He&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&E.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function m(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let V in E.defines)T.push(V),T.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(C(T,E),P(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function C(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function P(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let T=x[E.type],V;if(T){let K=Ci[T];V=rd.clone(K.uniforms)}else V=E.uniforms;return V}function R(E,T){let V;for(let K=0,te=u.length;K<te;K++){let oe=u[K];if(oe.cacheKey===T){V=oe,++V.usedTimes;break}}return V===void 0&&(V=new $y(i,T,E,r),u.push(V)),V}function I(E){if(--E.usedTimes===0){let T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function D(E){l.remove(E)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:H}}function Ky(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,p,x,_,g){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:g},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=_,m.group=g),e++,m}function a(h,d,p,x,_,g){let m=o(h,d,p,x,_,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(h,d,p,x,_,g){let m=o(h,d,p,x,_,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||jy),n.length>1&&n.sort(d||Rd),s.length>1&&s.sort(d||Rd)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Qy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cd,i.set(n,[o])):s>=r.length?(o=new Cd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new lt};break;case"SpotLight":t={position:new G,direction:new G,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n_=0;function i_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s_(i){let e=new e_,t=t_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Dt,o=new Dt;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,x=0,_=0,g=0,m=0,C=0,P=0,v=0,R=0,I=0,D=0;c.sort(i_);for(let E=0,T=c.length;E<T;E++){let V=c[E],K=V.color,te=V.intensity,oe=V.distance,ie=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=K.r*te,h+=K.g*te,d+=K.b*te;else if(V.isLightProbe){for(let ue=0;ue<9;ue++)n.probe[ue].addScaledVector(V.sh.coefficients[ue],te);D++}else if(V.isDirectionalLight){let ue=e.get(V);if(ue.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Ee=V.shadow,re=t.get(V);re.shadowIntensity=Ee.intensity,re.shadowBias=Ee.bias,re.shadowNormalBias=Ee.normalBias,re.shadowRadius=Ee.radius,re.shadowMapSize=Ee.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=ie,n.directionalShadowMatrix[p]=V.shadow.matrix,C++}n.directional[p]=ue,p++}else if(V.isSpotLight){let ue=e.get(V);ue.position.setFromMatrixPosition(V.matrixWorld),ue.color.copy(K).multiplyScalar(te),ue.distance=oe,ue.coneCos=Math.cos(V.angle),ue.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ue.decay=V.decay,n.spot[_]=ue;let Ee=V.shadow;if(V.map&&(n.spotLightMap[R]=V.map,R++,Ee.updateMatrices(V),V.castShadow&&I++),n.spotLightMatrix[_]=Ee.matrix,V.castShadow){let re=t.get(V);re.shadowIntensity=Ee.intensity,re.shadowBias=Ee.bias,re.shadowNormalBias=Ee.normalBias,re.shadowRadius=Ee.radius,re.shadowMapSize=Ee.mapSize,n.spotShadow[_]=re,n.spotShadowMap[_]=ie,v++}_++}else if(V.isRectAreaLight){let ue=e.get(V);ue.color.copy(K).multiplyScalar(te),ue.halfWidth.set(V.width*.5,0,0),ue.halfHeight.set(0,V.height*.5,0),n.rectArea[g]=ue,g++}else if(V.isPointLight){let ue=e.get(V);if(ue.color.copy(V.color).multiplyScalar(V.intensity),ue.distance=V.distance,ue.decay=V.decay,V.castShadow){let Ee=V.shadow,re=t.get(V);re.shadowIntensity=Ee.intensity,re.shadowBias=Ee.bias,re.shadowNormalBias=Ee.normalBias,re.shadowRadius=Ee.radius,re.shadowMapSize=Ee.mapSize,re.shadowCameraNear=Ee.camera.near,re.shadowCameraFar=Ee.camera.far,n.pointShadow[x]=re,n.pointShadowMap[x]=ie,n.pointShadowMatrix[x]=V.shadow.matrix,P++}n.point[x]=ue,x++}else if(V.isHemisphereLight){let ue=e.get(V);ue.skyColor.copy(V.color).multiplyScalar(te),ue.groundColor.copy(V.groundColor).multiplyScalar(te),n.hemi[m]=ue,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let H=n.hash;(H.directionalLength!==p||H.pointLength!==x||H.spotLength!==_||H.rectAreaLength!==g||H.hemiLength!==m||H.numDirectionalShadows!==C||H.numPointShadows!==P||H.numSpotShadows!==v||H.numSpotMaps!==R||H.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=v+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,H.directionalLength=p,H.pointLength=x,H.spotLength=_,H.rectAreaLength=g,H.hemiLength=m,H.numDirectionalShadows=C,H.numPointShadows=P,H.numSpotShadows=v,H.numSpotMaps=R,H.numLightProbes=D,n.version=n_++)}function l(c,u){let h=0,d=0,p=0,x=0,_=0,g=u.matrixWorldInverse;for(let m=0,C=c.length;m<C;m++){let P=c[m];if(P.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(P.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(P.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(P.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(P.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(P.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(P.width*.5,0,0),v.halfHeight.set(0,P.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(P.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(P.matrixWorld),v.position.applyMatrix4(g),d++}else if(P.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(P.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Id(i){let e=new s_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Id(i),e.set(s,[a])):r>=o.length?(a=new Id(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function l_(i,e,t){let n=new _r,s=new mt,r=new mt,o=new Jt,a=new ka({depthPacking:Yf}),l=new Ha,c={},u=t.maxTextureSize,h={[zi]:Sn,[Sn]:zi,[kn]:kn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let m=this.type;this.render=function(I,D,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),T=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Hi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let te=m!==Ai&&this.type===Ai,oe=m===Ai&&this.type!==Ai;for(let ie=0,ue=I.length;ie<ue;ie++){let Ee=I[ie],re=Ee.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",Ee,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let Ue=re.getFrameExtents();if(s.multiply(Ue),r.copy(re.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ue.x),s.x=r.x*Ue.x,re.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ue.y),s.y=r.y*Ue.y,re.mapSize.y=r.y)),re.map===null||te===!0||oe===!0){let je=this.type!==Ai?{minFilter:bn,magFilter:bn}:{};re.map!==null&&re.map.dispose(),re.map=new Si(s.x,s.y,je),re.map.texture.name=Ee.name+".shadowMap",re.camera.updateProjectionMatrix()}i.setRenderTarget(re.map),i.clear();let ze=re.getViewportCount();for(let je=0;je<ze;je++){let ft=re.getViewport(je);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),K.viewport(o),re.updateMatrices(Ee,je),n=re.getFrustum(),v(D,H,re.camera,Ee,this.type)}re.isPointLightShadow!==!0&&this.type===Ai&&C(re,H),re.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,T,V)};function C(I,D){let H=e.update(_);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,H,d,_,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,H,p,_,null)}function P(I,D,H,E){let T=null,V=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)T=V;else if(T=H.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let K=T.uuid,te=D.uuid,oe=c[K];oe===void 0&&(oe={},c[K]=oe);let ie=oe[te];ie===void 0&&(ie=T.clone(),oe[te]=ie,D.addEventListener("dispose",R)),T=ie}if(T.visible=D.visible,T.wireframe=D.wireframe,E===Ai?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:h[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,H.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let K=i.properties.get(T);K.light=H}return T}function v(I,D,H,E,T){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===Ai)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);let te=e.update(I),oe=I.material;if(Array.isArray(oe)){let ie=te.groups;for(let ue=0,Ee=ie.length;ue<Ee;ue++){let re=ie[ue],Ue=oe[re.materialIndex];if(Ue&&Ue.visible){let ze=P(I,Ue,E,T);I.onBeforeShadow(i,I,D,H,te,ze,re),i.renderBufferDirect(H,null,te,ze,I,re),I.onAfterShadow(i,I,D,H,te,ze,re)}}}else if(oe.visible){let ie=P(I,oe,E,T);I.onBeforeShadow(i,I,D,H,te,ie,null),i.renderBufferDirect(H,null,te,ie,I,null),I.onAfterShadow(i,I,D,H,te,ie,null)}}let K=I.children;for(let te=0,oe=K.length;te<oe;te++)v(K[te],D,H,E,T)}function R(I){I.target.removeEventListener("dispose",R);for(let H in c){let E=c[H],T=I.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var c_={[ja]:Qa,[el]:il,[tl]:sl,[ms]:nl,[Qa]:ja,[il]:el,[sl]:tl,[nl]:ms};function h_(i,e){function t(){let W=!1,Ce=new Jt,Pe=null,We=new Jt(0,0,0,0);return{setMask:function(Se){Pe!==Se&&!W&&(i.colorMask(Se,Se,Se,Se),Pe=Se)},setLocked:function(Se){W=Se},setClear:function(Se,xe,He,xt,Vt){Vt===!0&&(Se*=xt,xe*=xt,He*=xt),Ce.set(Se,xe,He,xt),We.equals(Ce)===!1&&(i.clearColor(Se,xe,He,xt),We.copy(Ce))},reset:function(){W=!1,Pe=null,We.set(-1,0,0,0)}}}function n(){let W=!1,Ce=!1,Pe=null,We=null,Se=null;return{setReversed:function(xe){if(Ce!==xe){let He=e.get("EXT_clip_control");xe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ce=xe;let xt=Se;Se=null,this.setClear(xt)}},getReversed:function(){return Ce},setTest:function(xe){xe?we(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(xe){Pe!==xe&&!W&&(i.depthMask(xe),Pe=xe)},setFunc:function(xe){if(Ce&&(xe=c_[xe]),We!==xe){switch(xe){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=xe}},setLocked:function(xe){W=xe},setClear:function(xe){Se!==xe&&(Ce&&(xe=1-xe),i.clearDepth(xe),Se=xe)},reset:function(){W=!1,Pe=null,We=null,Se=null,Ce=!1}}}function s(){let W=!1,Ce=null,Pe=null,We=null,Se=null,xe=null,He=null,xt=null,Vt=null;return{setTest:function(Ot){W||(Ot?we(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Ot){Ce!==Ot&&!W&&(i.stencilMask(Ot),Ce=Ot)},setFunc:function(Ot,ai,Kt){(Pe!==Ot||We!==ai||Se!==Kt)&&(i.stencilFunc(Ot,ai,Kt),Pe=Ot,We=ai,Se=Kt)},setOp:function(Ot,ai,Kt){(xe!==Ot||He!==ai||xt!==Kt)&&(i.stencilOp(Ot,ai,Kt),xe=Ot,He=ai,xt=Kt)},setLocked:function(Ot){W=Ot},setClear:function(Ot){Vt!==Ot&&(i.clearStencil(Ot),Vt=Ot)},reset:function(){W=!1,Ce=null,Pe=null,We=null,Se=null,xe=null,He=null,xt=null,Vt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,m=null,C=null,P=null,v=null,R=null,I=null,D=new lt(0,0,0),H=0,E=!1,T=null,V=null,K=null,te=null,oe=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,Ee=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(re)[1]),ue=Ee>=1):re.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ue=Ee>=2);let Ue=null,ze={},je=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Rt=new Jt().fromArray(je),Ke=new Jt().fromArray(ft);function bt(W,Ce,Pe,We){let Se=new Uint8Array(4),xe=i.createTexture();i.bindTexture(W,xe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Pe;He++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Ce+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return xe}let _e={};_e[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(ms),ht(!1),Ye(Qc),we(i.CULL_FACE),$t(Hi);function we(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Ve(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function ct(W,Ce){return h[W]!==Ce?(i.bindFramebuffer(W,Ce),h[W]=Ce,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ce),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Qe(W,Ce){let Pe=p,We=!1;if(W){Pe=d.get(Ce),Pe===void 0&&(Pe=[],d.set(Ce,Pe));let Se=W.textures;if(Pe.length!==Se.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,He=Se.length;xe<He;xe++)Pe[xe]=i.COLOR_ATTACHMENT0+xe;Pe.length=Se.length,We=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,We=!0);We&&i.drawBuffers(Pe)}function Tt(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let dn={[Zi]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};dn[Mf]=i.MIN,dn[Sf]=i.MAX;let F={[wf]:i.ZERO,[Ef]:i.ONE,[Tf]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[Rf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(W,Ce,Pe,We,Se,xe,He,xt,Vt,Ot){if(W===Hi){_===!0&&(Ve(i.BLEND),_=!1);return}if(_===!1&&(we(i.BLEND),_=!0),W!==_f){if(W!==g||Ot!==E){if((m!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),m=Zi,v=Zi),Ot)switch(W){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}C=null,P=null,R=null,I=null,D.set(0,0,0),H=0,g=W,E=Ot}return}Se=Se||Ce,xe=xe||Pe,He=He||We,(Ce!==m||Se!==v)&&(i.blendEquationSeparate(dn[Ce],dn[Se]),m=Ce,v=Se),(Pe!==C||We!==P||xe!==R||He!==I)&&(i.blendFuncSeparate(F[Pe],F[We],F[xe],F[He]),C=Pe,P=We,R=xe,I=He),(xt.equals(D)===!1||Vt!==H)&&(i.blendColor(xt.r,xt.g,xt.b,Vt),D.copy(xt),H=Vt),g=W,E=!1}function _t(W,Ce){W.side===kn?Ve(i.CULL_FACE):we(i.CULL_FACE);let Pe=W.side===Sn;Ce&&(Pe=!Pe),ht(Pe),W.blending===ps&&W.transparent===!1?$t(Hi):$t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let We=W.stencilWrite;a.setTest(We),We&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Xe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function Ye(W){W!==gf?(we(i.CULL_FACE),W!==V&&(W===Qc?i.cullFace(i.BACK):W===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),V=W}function Ht(W){W!==K&&(ue&&i.lineWidth(W),K=W)}function Xe(W,Ce,Pe){W?(we(i.POLYGON_OFFSET_FILL),(te!==Ce||oe!==Pe)&&(i.polygonOffset(Ce,Pe),te=Ce,oe=Pe)):Ve(i.POLYGON_OFFSET_FILL)}function Mt(W){W?we(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function nn(W){W===void 0&&(W=i.TEXTURE0+ie-1),Ue!==W&&(i.activeTexture(W),Ue=W)}function Zt(W,Ce,Pe){Pe===void 0&&(Ue===null?Pe=i.TEXTURE0+ie-1:Pe=Ue);let We=ze[Pe];We===void 0&&(We={type:void 0,texture:void 0},ze[Pe]=We),(We.type!==W||We.texture!==Ce)&&(Ue!==Pe&&(i.activeTexture(Pe),Ue=Pe),i.bindTexture(W,Ce||_e[W]),We.type=W,We.texture=Ce)}function L(){let W=ze[Ue];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(W){Rt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Rt.copy(W))}function st(W){Ke.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Ke.copy(W))}function Je(W,Ce){let Pe=c.get(Ce);Pe===void 0&&(Pe=new WeakMap,c.set(Ce,Pe));let We=Pe.get(W);We===void 0&&(We=i.getUniformBlockIndex(Ce,W.name),Pe.set(W,We))}function Le(W,Ce){let We=c.get(Ce).get(W);l.get(Ce)!==We&&(i.uniformBlockBinding(Ce,We,W.__bindingPointIndex),l.set(Ce,We))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Ue=null,ze={},h={},d=new WeakMap,p=[],x=null,_=!1,g=null,m=null,C=null,P=null,v=null,R=null,I=null,D=new lt(0,0,0),H=0,E=!1,T=null,V=null,K=null,te=null,oe=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:Ve,bindFramebuffer:ct,drawBuffers:Qe,useProgram:Tt,setBlending:$t,setMaterial:_t,setFlipSided:ht,setCullFace:Ye,setLineWidth:Ht,setPolygonOffset:Xe,setScissorTest:Mt,activeTexture:nn,bindTexture:Zt,unbindTexture:L,compressedTexImage2D:M,compressedTexImage3D:j,texImage2D:Ze,texImage3D:Te,updateUBOMapping:Je,uniformBlockBinding:Le,texStorage2D:Ie,texStorage3D:$e,texSubImage2D:me,texSubImage3D:Me,compressedTexSubImage2D:fe,compressedTexSubImage3D:et,scissor:De,viewport:st,reset:gt}}function u_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,M){return p?new OffscreenCanvas(L,M):lo("canvas")}function _(L,M,j){let me=1,Me=Zt(L);if((Me.width>j||Me.height>j)&&(me=j/Math.max(Me.width,Me.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(me*Me.width),et=Math.floor(me*Me.height);h===void 0&&(h=x(fe,et));let Ie=M?x(fe,et):h;return Ie.width=fe,Ie.height=et,Ie.getContext("2d").drawImage(L,0,0,fe,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+fe+"x"+et+")."),Ie}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(L,M,j,me,Me=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let fe=M;if(M===i.RED&&(j===i.FLOAT&&(fe=i.R32F),j===i.HALF_FLOAT&&(fe=i.R16F),j===i.UNSIGNED_BYTE&&(fe=i.R8)),M===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(fe=i.R8UI),j===i.UNSIGNED_SHORT&&(fe=i.R16UI),j===i.UNSIGNED_INT&&(fe=i.R32UI),j===i.BYTE&&(fe=i.R8I),j===i.SHORT&&(fe=i.R16I),j===i.INT&&(fe=i.R32I)),M===i.RG&&(j===i.FLOAT&&(fe=i.RG32F),j===i.HALF_FLOAT&&(fe=i.RG16F),j===i.UNSIGNED_BYTE&&(fe=i.RG8)),M===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(fe=i.RG8UI),j===i.UNSIGNED_SHORT&&(fe=i.RG16UI),j===i.UNSIGNED_INT&&(fe=i.RG32UI),j===i.BYTE&&(fe=i.RG8I),j===i.SHORT&&(fe=i.RG16I),j===i.INT&&(fe=i.RG32I)),M===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),j===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),j===i.UNSIGNED_INT&&(fe=i.RGB32UI),j===i.BYTE&&(fe=i.RGB8I),j===i.SHORT&&(fe=i.RGB16I),j===i.INT&&(fe=i.RGB32I)),M===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),j===i.UNSIGNED_INT&&(fe=i.RGBA32UI),j===i.BYTE&&(fe=i.RGBA8I),j===i.SHORT&&(fe=i.RGBA16I),j===i.INT&&(fe=i.RGBA32I)),M===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),M===i.RGBA){let et=Me?oo:zt.getTransfer(me);j===i.FLOAT&&(fe=i.RGBA32F),j===i.HALF_FLOAT&&(fe=i.RGBA16F),j===i.UNSIGNED_BYTE&&(fe=et===qt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function v(L,M){let j;return L?M===null||M===ts||M===Ar?j=i.DEPTH24_STENCIL8:M===mi?j=i.DEPTH32F_STENCIL8:M===Er&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ts||M===Ar?j=i.DEPTH_COMPONENT24:M===mi?j=i.DEPTH_COMPONENT32F:M===Er&&(j=i.DEPTH_COMPONENT16),j}function R(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==Pn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function I(L){let M=L.target;M.removeEventListener("dispose",I),H(M),M.isVideoTexture&&u.delete(M)}function D(L){let M=L.target;M.removeEventListener("dispose",D),T(M)}function H(L){let M=n.get(L);if(M.__webglInit===void 0)return;let j=L.source,me=d.get(j);if(me){let Me=me[M.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&E(L),Object.keys(me).length===0&&d.delete(j)}n.remove(L)}function E(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let j=L.source,me=d.get(j);delete me[M.__cacheKey],o.memory.textures--}function T(L){let M=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(M.__webglFramebuffer[me]))for(let Me=0;Me<M.__webglFramebuffer[me].length;Me++)i.deleteFramebuffer(M.__webglFramebuffer[me][Me]);else i.deleteFramebuffer(M.__webglFramebuffer[me]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[me])}else{if(Array.isArray(M.__webglFramebuffer))for(let me=0;me<M.__webglFramebuffer.length;me++)i.deleteFramebuffer(M.__webglFramebuffer[me]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let me=0;me<M.__webglColorRenderbuffer.length;me++)M.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[me]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=L.textures;for(let me=0,Me=j.length;me<Me;me++){let fe=n.get(j[me]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(j[me])}n.remove(L)}let V=0;function K(){V=0}function te(){let L=V;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function oe(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function ie(L,M){let j=n.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let me=L.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(j,L,M);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+M)}function ue(L,M){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){_e(j,L,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+M)}function Ee(L,M){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){_e(j,L,M);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+M)}function re(L,M){let j=n.get(L);if(L.version>0&&j.__version!==L.version){we(j,L,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+M)}let Ue={[cr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},ze={[bn]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},je={[Zf]:i.NEVER,[td]:i.ALWAYS,[Jf]:i.LESS,[uh]:i.LEQUAL,[Kf]:i.EQUAL,[ed]:i.GEQUAL,[jf]:i.GREATER,[Qf]:i.NOTEQUAL};function ft(L,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Pn||M.magFilter===wr||M.magFilter===Rs||M.magFilter===Ri||M.minFilter===Pn||M.minFilter===wr||M.minFilter===Rs||M.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ue[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ue[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ue[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ze[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ze[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bn||M.minFilter!==Rs&&M.minFilter!==Ri||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(L,M){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",I));let me=M.source,Me=d.get(me);Me===void 0&&(Me={},d.set(me,Me));let fe=oe(M);if(fe!==L.__cacheKey){Me[fe]===void 0&&(Me[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Me[fe].usedTimes++;let et=Me[L.__cacheKey];et!==void 0&&(Me[L.__cacheKey].usedTimes--,et.usedTimes===0&&E(M)),L.__cacheKey=fe,L.__webglTexture=Me[fe].texture}return j}function Ke(L,M,j){return Math.floor(Math.floor(L/j)/M)}function bt(L,M,j,me){let fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,j,me,M.data);else{fe.sort((Te,De)=>Te.start-De.start);let et=0;for(let Te=1;Te<fe.length;Te++){let De=fe[et],st=fe[Te],Je=De.start+De.count,Le=Ke(st.start,M.width,4),gt=Ke(De.start,M.width,4);st.start<=Je+1&&Le===gt&&Ke(st.start+st.count-1,M.width,4)===Le?De.count=Math.max(De.count,st.start+st.count-De.start):(++et,fe[et]=st)}fe.length=et+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),Ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,De=fe.length;Te<De;Te++){let st=fe[Te],Je=Math.floor(st.start/4),Le=Math.ceil(st.count/4),gt=Je%M.width,W=Math.floor(Je/M.width),Ce=Le,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,gt,W,Ce,Pe,j,me,M.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}}function _e(L,M,j){let me=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(me=i.TEXTURE_3D);let Me=Rt(L,M),fe=M.source;t.bindTexture(me,L.__webglTexture,i.TEXTURE0+j);let et=n.get(fe);if(fe.version!==et.__version||Me===!0){t.activeTexture(i.TEXTURE0+j);let Ie=zt.getPrimaries(zt.workingColorSpace),$e=M.colorSpace===gi?null:zt.getPrimaries(M.colorSpace),Ze=M.colorSpace===gi||Ie===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Te=_(M.image,!1,s.maxTextureSize);Te=nn(M,Te);let De=r.convert(M.format,M.colorSpace),st=r.convert(M.type),Je=P(M.internalFormat,De,st,M.colorSpace,M.isVideoTexture);ft(me,M);let Le,gt=M.mipmaps,W=M.isVideoTexture!==!0,Ce=et.__version===void 0||Me===!0,Pe=fe.dataReady,We=R(M,Te);if(M.isDepthTexture)Je=v(M.format===Rr,M.type),Ce&&(W?t.texStorage2D(i.TEXTURE_2D,1,Je,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,Je,Te.width,Te.height,0,De,st,null));else if(M.isDataTexture)if(gt.length>0){W&&Ce&&t.texStorage2D(i.TEXTURE_2D,We,Je,gt[0].width,gt[0].height);for(let Se=0,xe=gt.length;Se<xe;Se++)Le=gt[Se],W?Pe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,st,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Je,Le.width,Le.height,0,De,st,Le.data);M.generateMipmaps=!1}else W?(Ce&&t.texStorage2D(i.TEXTURE_2D,We,Je,Te.width,Te.height),Pe&&bt(M,Te,De,st)):t.texImage2D(i.TEXTURE_2D,0,Je,Te.width,Te.height,0,De,st,Te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){W&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Je,gt[0].width,gt[0].height,Te.depth);for(let Se=0,xe=gt.length;Se<xe;Se++)if(Le=gt[Se],M.format!==Xn)if(De!==null)if(W){if(Pe)if(M.layerUpdates.size>0){let He=yh(Le.width,Le.height,M.format,M.type);for(let xt of M.layerUpdates){let Vt=Le.data.subarray(xt*He/Le.data.BYTES_PER_ELEMENT,(xt+1)*He/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,xt,Le.width,Le.height,1,De,Vt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Te.depth,De,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Je,Le.width,Le.height,Te.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,Te.depth,De,st,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Je,Le.width,Le.height,Te.depth,0,De,st,Le.data)}else{W&&Ce&&t.texStorage2D(i.TEXTURE_2D,We,Je,gt[0].width,gt[0].height);for(let Se=0,xe=gt.length;Se<xe;Se++)Le=gt[Se],M.format!==Xn?De!==null?W?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Pe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,De,st,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Je,Le.width,Le.height,0,De,st,Le.data)}else if(M.isDataArrayTexture)if(W){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Je,Te.width,Te.height,Te.depth),Pe)if(M.layerUpdates.size>0){let Se=yh(Te.width,Te.height,M.format,M.type);for(let xe of M.layerUpdates){let He=Te.data.subarray(xe*Se/Te.data.BYTES_PER_ELEMENT,(xe+1)*Se/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Te.width,Te.height,1,De,st,He)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,De,st,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,Te.width,Te.height,Te.depth,0,De,st,Te.data);else if(M.isData3DTexture)W?(Ce&&t.texStorage3D(i.TEXTURE_3D,We,Je,Te.width,Te.height,Te.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,De,st,Te.data)):t.texImage3D(i.TEXTURE_3D,0,Je,Te.width,Te.height,Te.depth,0,De,st,Te.data);else if(M.isFramebufferTexture){if(Ce)if(W)t.texStorage2D(i.TEXTURE_2D,We,Je,Te.width,Te.height);else{let Se=Te.width,xe=Te.height;for(let He=0;He<We;He++)t.texImage2D(i.TEXTURE_2D,He,Je,Se,xe,0,De,st,null),Se>>=1,xe>>=1}}else if(gt.length>0){if(W&&Ce){let Se=Zt(gt[0]);t.texStorage2D(i.TEXTURE_2D,We,Je,Se.width,Se.height)}for(let Se=0,xe=gt.length;Se<xe;Se++)Le=gt[Se],W?Pe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,De,st,Le):t.texImage2D(i.TEXTURE_2D,Se,Je,De,st,Le);M.generateMipmaps=!1}else if(W){if(Ce){let Se=Zt(Te);t.texStorage2D(i.TEXTURE_2D,We,Je,Se.width,Se.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,st,Te)}else t.texImage2D(i.TEXTURE_2D,0,Je,De,st,Te);g(M)&&m(me),et.__version=fe.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function we(L,M,j){if(M.image.length!==6)return;let me=Rt(L,M),Me=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let fe=n.get(Me);if(Me.version!==fe.__version||me===!0){t.activeTexture(i.TEXTURE0+j);let et=zt.getPrimaries(zt.workingColorSpace),Ie=M.colorSpace===gi?null:zt.getPrimaries(M.colorSpace),$e=M.colorSpace===gi||et===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,De=[];for(let xe=0;xe<6;xe++)!Ze&&!Te?De[xe]=_(M.image[xe],!0,s.maxCubemapSize):De[xe]=Te?M.image[xe].image:M.image[xe],De[xe]=nn(M,De[xe]);let st=De[0],Je=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),gt=P(M.internalFormat,Je,Le,M.colorSpace),W=M.isVideoTexture!==!0,Ce=fe.__version===void 0||me===!0,Pe=Me.dataReady,We=R(M,st);ft(i.TEXTURE_CUBE_MAP,M);let Se;if(Ze){W&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,gt,st.width,st.height);for(let xe=0;xe<6;xe++){Se=De[xe].mipmaps;for(let He=0;He<Se.length;He++){let xt=Se[He];M.format!==Xn?Je!==null?W?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,xt.width,xt.height,Je,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,gt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,xt.width,xt.height,Je,Le,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,gt,xt.width,xt.height,0,Je,Le,xt.data)}}}else{if(Se=M.mipmaps,W&&Ce){Se.length>0&&We++;let xe=Zt(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,gt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){W?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,De[xe].width,De[xe].height,Je,Le,De[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,De[xe].width,De[xe].height,0,Je,Le,De[xe].data);for(let He=0;He<Se.length;He++){let Vt=Se[He].image[xe].image;W?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,Vt.width,Vt.height,Je,Le,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,gt,Vt.width,Vt.height,0,Je,Le,Vt.data)}}else{W?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Je,Le,De[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Je,Le,De[xe]);for(let He=0;He<Se.length;He++){let xt=Se[He];W?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,Je,Le,xt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,gt,Je,Le,xt.image[xe])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),fe.__version=Me.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ve(L,M,j,me,Me,fe){let et=r.convert(j.format,j.colorSpace),Ie=r.convert(j.type),$e=P(j.internalFormat,et,Ie,j.colorSpace),Ze=n.get(M),Te=n.get(j);if(Te.__renderTarget=M,!Ze.__hasExternalTextures){let De=Math.max(1,M.width>>fe),st=Math.max(1,M.height>>fe);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,fe,$e,De,st,M.depth,0,et,Ie,null):t.texImage2D(Me,fe,$e,De,st,0,et,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Me,Te.__webglTexture,0,Ht(M)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,Me,Te.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(L,M,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let me=M.depthTexture,Me=me&&me.isDepthTexture?me.type:null,fe=v(M.stencilBuffer,Me),et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=Ht(M);Xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,fe,M.width,M.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,fe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,fe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,L)}else{let me=M.textures;for(let Me=0;Me<me.length;Me++){let fe=me[Me],et=r.convert(fe.format,fe.colorSpace),Ie=r.convert(fe.type),$e=P(fe.internalFormat,et,Ie,fe.colorSpace),Ze=Ht(M);j&&Xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,$e,M.width,M.height):Xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,$e,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$e,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=n.get(M.depthTexture);me.__renderTarget=M,(!me.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ie(M.depthTexture,0);let Me=me.__webglTexture,fe=Ht(M);if(M.depthTexture.format===ur)Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(M.depthTexture.format===Rr)Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Tt(L){let M=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let me=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),me){let Me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,me.removeEventListener("dispose",Me)};me.addEventListener("dispose",Me),M.__depthDisposeCallback=Me}M.__boundDepthTexture=me}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let me=L.texture.mipmaps;me&&me.length>0?Qe(M.__webglFramebuffer[0],L):Qe(M.__webglFramebuffer,L)}else if(j){M.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[me]),M.__webglDepthbuffer[me]===void 0)M.__webglDepthbuffer[me]=i.createRenderbuffer(),ct(M.__webglDepthbuffer[me],L,!1);else{let Me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,fe)}}else{let me=L.texture.mipmaps;if(me&&me.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ct(M.__webglDepthbuffer,L,!1);else{let Me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,fe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(L,M,j){let me=n.get(L);M!==void 0&&Ve(me.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Tt(L)}function F(L){let M=L.texture,j=n.get(L),me=n.get(M);L.addEventListener("dispose",D);let Me=L.textures,fe=L.isWebGLCubeRenderTarget===!0,et=Me.length>1;if(et||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=M.version,o.memory.textures++),fe){j.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[Ie]=[];for(let $e=0;$e<M.mipmaps.length;$e++)j.__webglFramebuffer[Ie][$e]=i.createFramebuffer()}else j.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ie=0;Ie<M.mipmaps.length;Ie++)j.__webglFramebuffer[Ie]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(et)for(let Ie=0,$e=Me.length;Ie<$e;Ie++){let Ze=n.get(Me[Ie]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Xe(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Me.length;Ie++){let $e=Me[Ie];j.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Ie]);let Ze=r.convert($e.format,$e.colorSpace),Te=r.convert($e.type),De=P($e.internalFormat,Ze,Te,$e.colorSpace,L.isXRRenderTarget===!0),st=Ht(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,De,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,j.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ft(i.TEXTURE_CUBE_MAP,M);for(let Ie=0;Ie<6;Ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let $e=0;$e<M.mipmaps.length;$e++)Ve(j.__webglFramebuffer[Ie][$e],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e);else Ve(j.__webglFramebuffer[Ie],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(et){for(let Ie=0,$e=Me.length;Ie<$e;Ie++){let Ze=Me[Ie],Te=n.get(Ze),De=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(De=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,Te.__webglTexture),ft(De,Ze),Ve(j.__webglFramebuffer,L,Ze,i.COLOR_ATTACHMENT0+Ie,De,0),g(Ze)&&m(De)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ie=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,me.__webglTexture),ft(Ie,M),M.mipmaps&&M.mipmaps.length>0)for(let $e=0;$e<M.mipmaps.length;$e++)Ve(j.__webglFramebuffer[$e],L,M,i.COLOR_ATTACHMENT0,Ie,$e);else Ve(j.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Ie,0);g(M)&&m(Ie),t.unbindTexture()}L.depthBuffer&&Tt(L)}function $t(L){let M=L.textures;for(let j=0,me=M.length;j<me;j++){let Me=M[j];if(g(Me)){let fe=C(L),et=n.get(Me).__webglTexture;t.bindTexture(fe,et),m(fe),t.unbindTexture()}}}let _t=[],ht=[];function Ye(L){if(L.samples>0){if(Xe(L)===!1){let M=L.textures,j=L.width,me=L.height,Me=i.COLOR_BUFFER_BIT,fe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(L),Ie=M.length>1;if(Ie)for(let Ze=0;Ze<M.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);let $e=L.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Ze=0;Ze<M.length;Ze++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[Ze]);let Te=n.get(M[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,j,me,0,0,j,me,Me,i.NEAREST),l===!0&&(_t.length=0,ht.length=0,_t.push(i.COLOR_ATTACHMENT0+Ze),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_t.push(fe),ht.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let Ze=0;Ze<M.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,et.__webglColorRenderbuffer[Ze]);let Te=n.get(M[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ht(L){return Math.min(s.maxSamples,L.samples)}function Xe(L){let M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function nn(L,M){let j=L.colorSpace,me=L.format,Me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==xs&&j!==gi&&(zt.getTransfer(j)===qt?(me!==Xn||Me!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}function Zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=K,this.setTexture2D=ie,this.setTexture2DArray=ue,this.setTexture3D=Ee,this.setTextureCube=re,this.rebindTextures=dn,this.setupRenderTarget=F,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=Xe}function f_(i,e){function t(n,s=gi){let r,o=zt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Tr)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Xn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Fo)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===yl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===bl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===bl)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Hl||n===Vl||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",g=new Ph,m={},C=t.getContextAttributes(),P=null,v=null,R=[],I=[],D=new mt,H=null,E=new vn;E.viewport=new Jt;let T=new vn;T.viewport=new Jt;let V=[E,T],K=new Ka,te=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_e){let we=R[_e];return we===void 0&&(we=new xr,R[_e]=we),we.getTargetRaySpace()},this.getControllerGrip=function(_e){let we=R[_e];return we===void 0&&(we=new xr,R[_e]=we),we.getGripSpace()},this.getHand=function(_e){let we=R[_e];return we===void 0&&(we=new xr,R[_e]=we),we.getHandSpace()};function ie(_e){let we=I.indexOf(_e.inputSource);if(we===-1)return;let Ve=R[we];Ve!==void 0&&(Ve.update(_e.inputSource,_e.frame,c||o),Ve.dispatchEvent({type:_e.type,data:_e.inputSource}))}function ue(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",ue),s.removeEventListener("inputsourceschange",Ee);for(let _e=0;_e<R.length;_e++){let we=I[_e];we!==null&&(I[_e]=null,R[_e].disconnect(we))}te=null,oe=null,g.reset();for(let _e in m)delete m[_e];e.setRenderTarget(P),p=null,d=null,h=null,s=null,v=null,bt.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_e){r=_e,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_e){a=_e,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(_e){c=_e},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(_e){if(s=_e,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",ue),s.addEventListener("inputsourceschange",Ee),C.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,ct=null,Qe=null;C.depth&&(Qe=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=C.stencil?Rr:ur,ct=C.stencil?Ar:ts);let Tt={colorFormat:t.RGBA8,depthFormat:Qe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Si(d.textureWidth,d.textureHeight,{format:Xn,type:pi,depthTexture:new bo(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ve={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Si(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ee(_e){for(let we=0;we<_e.removed.length;we++){let Ve=_e.removed[we],ct=I.indexOf(Ve);ct>=0&&(I[ct]=null,R[ct].disconnect(Ve))}for(let we=0;we<_e.added.length;we++){let Ve=_e.added[we],ct=I.indexOf(Ve);if(ct===-1){for(let Tt=0;Tt<R.length;Tt++)if(Tt>=I.length){I.push(Ve),ct=Tt;break}else if(I[Tt]===null){I[Tt]=Ve,ct=Tt;break}if(ct===-1)break}let Qe=R[ct];Qe&&Qe.connect(Ve)}}let re=new G,Ue=new G;function ze(_e,we,Ve){re.setFromMatrixPosition(we.matrixWorld),Ue.setFromMatrixPosition(Ve.matrixWorld);let ct=re.distanceTo(Ue),Qe=we.projectionMatrix.elements,Tt=Ve.projectionMatrix.elements,dn=Qe[14]/(Qe[10]-1),F=Qe[14]/(Qe[10]+1),$t=(Qe[9]+1)/Qe[5],_t=(Qe[9]-1)/Qe[5],ht=(Qe[8]-1)/Qe[0],Ye=(Tt[8]+1)/Tt[0],Ht=dn*ht,Xe=dn*Ye,Mt=ct/(-ht+Ye),nn=Mt*-ht;if(we.matrixWorld.decompose(_e.position,_e.quaternion,_e.scale),_e.translateX(nn),_e.translateZ(Mt),_e.matrixWorld.compose(_e.position,_e.quaternion,_e.scale),_e.matrixWorldInverse.copy(_e.matrixWorld).invert(),Qe[10]===-1)_e.projectionMatrix.copy(we.projectionMatrix),_e.projectionMatrixInverse.copy(we.projectionMatrixInverse);else{let Zt=dn+Mt,L=F+Mt,M=Ht-nn,j=Xe+(ct-nn),me=$t*F/L*Zt,Me=_t*F/L*Zt;_e.projectionMatrix.makePerspective(M,j,me,Me,Zt,L),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert()}}function je(_e,we){we===null?_e.matrixWorld.copy(_e.matrix):_e.matrixWorld.multiplyMatrices(we.matrixWorld,_e.matrix),_e.matrixWorldInverse.copy(_e.matrixWorld).invert()}this.updateCamera=function(_e){if(s===null)return;let we=_e.near,Ve=_e.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Ve=g.depthFar)),K.near=T.near=E.near=we,K.far=T.far=E.far=Ve,(te!==K.near||oe!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),te=K.near,oe=K.far),K.layers.mask=_e.layers.mask|6,E.layers.mask=K.layers.mask&3,T.layers.mask=K.layers.mask&5;let ct=_e.parent,Qe=K.cameras;je(K,ct);for(let Tt=0;Tt<Qe.length;Tt++)je(Qe[Tt],ct);Qe.length===2?ze(K,E,T):K.projectionMatrix.copy(E.projectionMatrix),ft(_e,K,ct)};function ft(_e,we,Ve){Ve===null?_e.matrix.copy(we.matrixWorld):(_e.matrix.copy(Ve.matrixWorld),_e.matrix.invert(),_e.matrix.multiply(we.matrixWorld)),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.updateMatrixWorld(!0),_e.projectionMatrix.copy(we.projectionMatrix),_e.projectionMatrixInverse.copy(we.projectionMatrixInverse),_e.isPerspectiveCamera&&(_e.fov=dr*2*Math.atan(1/_e.projectionMatrix.elements[5]),_e.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(_e){l=_e,d!==null&&(d.fixedFoveation=_e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=_e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(_e){return m[_e]};let Rt=null;function Ke(_e,we){if(u=we.getViewerPose(c||o),x=we,u!==null){let Ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ct=!1;Ve.length!==K.cameras.length&&(K.cameras.length=0,ct=!0);for(let F=0;F<Ve.length;F++){let $t=Ve[F],_t=null;if(p!==null)_t=p.getViewport($t);else{let Ye=h.getViewSubImage(d,$t);_t=Ye.viewport,F===0&&(e.setRenderTargetTextures(v,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(v))}let ht=V[F];ht===void 0&&(ht=new vn,ht.layers.enable(F),ht.viewport=new Jt,V[F]=ht),ht.matrix.fromArray($t.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray($t.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(_t.x,_t.y,_t.width,_t.height),F===0&&(K.matrix.copy(ht.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ct===!0&&K.cameras.push(ht)}let Qe=s.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let F=h.getDepthInformation(Ve[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(Qe&&Qe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let F=0;F<Ve.length;F++){let $t=Ve[F].camera;if($t){let _t=m[$t];_t||(_t=new Mo,m[$t]=_t);let ht=h.getCameraImage($t);_t.sourceTexture=ht}}}}for(let Ve=0;Ve<R.length;Ve++){let ct=I[Ve],Qe=R[Ve];ct!==null&&Qe!==void 0&&Qe.update(ct,we,c||o)}Rt&&Rt(_e,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),x=null}let bt=new Pd;bt.setAnimationLoop(Ke),this.setAnimationLoop=function(_e){Rt=_e},this.dispose=function(){}}},Ps=new Gn,m_=new Dt;function g_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,C,P,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,C,P):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let C=e.get(m),P=C.envMap,v=C.envMapRotation;P&&(g.envMap.value=P,Ps.copy(v),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Ps)),g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,C,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*C,g.scale.value=P*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,C){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let C=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,P){let v=P.program;n.uniformBlockBinding(C,v)}function c(C,P){let v=s[C.id];v===void 0&&(x(C),v=u(C),s[C.id]=v,C.addEventListener("dispose",g));let R=P.program;n.updateUBOMapping(C,R);let I=e.render.frame;r[C.id]!==I&&(d(C),r[C.id]=I)}function u(C){let P=h();C.__bindingPointIndex=P;let v=i.createBuffer(),R=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,v),v}function h(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let P=s[C.id],v=C.uniforms,R=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,D=v.length;I<D;I++){let H=Array.isArray(v[I])?v[I]:[v[I]];for(let E=0,T=H.length;E<T;E++){let V=H[E];if(p(V,I,E,R)===!0){let K=V.__offset,te=Array.isArray(V.value)?V.value:[V.value],oe=0;for(let ie=0;ie<te.length;ie++){let ue=te[ie],Ee=_(ue);typeof ue=="number"||typeof ue=="boolean"?(V.__data[0]=ue,i.bufferSubData(i.UNIFORM_BUFFER,K+oe,V.__data)):ue.isMatrix3?(V.__data[0]=ue.elements[0],V.__data[1]=ue.elements[1],V.__data[2]=ue.elements[2],V.__data[3]=0,V.__data[4]=ue.elements[3],V.__data[5]=ue.elements[4],V.__data[6]=ue.elements[5],V.__data[7]=0,V.__data[8]=ue.elements[6],V.__data[9]=ue.elements[7],V.__data[10]=ue.elements[8],V.__data[11]=0):(ue.toArray(V.__data,oe),oe+=Ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(C,P,v,R){let I=C.value,D=P+"_"+v;if(R[D]===void 0)return typeof I=="number"||typeof I=="boolean"?R[D]=I:R[D]=I.clone(),!0;{let H=R[D];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return R[D]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function x(C){let P=C.uniforms,v=0,R=16;for(let D=0,H=P.length;D<H;D++){let E=Array.isArray(P[D])?P[D]:[P[D]];for(let T=0,V=E.length;T<V;T++){let K=E[T],te=Array.isArray(K.value)?K.value:[K.value];for(let oe=0,ie=te.length;oe<ie;oe++){let ue=te[oe],Ee=_(ue),re=v%R,Ue=re%Ee.boundary,ze=re+Ue;v+=Ue,ze!==0&&R-ze<Ee.storage&&(v+=R-ze),K.__data=new Float32Array(Ee.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=Ee.storage}}}let I=v%R;return I>0&&(v+=R-I),C.__size=v,C.__cache={},this}function _(C){let P={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(P.boundary=4,P.storage=4):C.isVector2?(P.boundary=8,P.storage=8):C.isVector3||C.isColor?(P.boundary=16,P.storage=12):C.isVector4?(P.boundary=16,P.storage=16):C.isMatrix3?(P.boundary=48,P.storage=48):C.isMatrix4?(P.boundary=64,P.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),P}function g(C){let P=C.target;P.removeEventListener("dispose",g);let v=o.indexOf(P.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Lr=class{constructor(e={}){let{canvas:t=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,C=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=hn;let I=0,D=0,H=null,E=-1,T=null,V=new Jt,K=new Jt,te=null,oe=new lt(0),ie=0,ue=t.width,Ee=t.height,re=1,Ue=null,ze=null,je=new Jt(0,0,ue,Ee),ft=new Jt(0,0,ue,Ee),Rt=!1,Ke=new _r,bt=!1,_e=!1,we=new Dt,Ve=new G,ct=new Jt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function dn(){return H===null?re:1}let F=n;function $t(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Se,!1),F===null){let O="webgl2";if(F=$t(O,b),F===null)throw $t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let _t,ht,Ye,Ht,Xe,Mt,nn,Zt,L,M,j,me,Me,fe,et,Ie,$e,Ze,Te,De,st,Je,Le,gt;function W(){_t=new Nx(F),_t.init(),Je=new f_(F,_t),ht=new Rx(F,_t,e,Je),Ye=new h_(F,_t),ht.reversedDepthBuffer&&d&&Ye.buffers.depth.setReversed(!0),Ht=new Bx(F),Xe=new Ky,Mt=new u_(F,_t,Ye,Xe,ht,Je,Ht),nn=new Ix(v),Zt=new Ux(v),L=new Wm(F),Le=new Tx(F,L),M=new Fx(F,L,Ht,Le),j=new kx(F,M,L,Ht),Te=new zx(F,ht,Mt),Ie=new Cx(Xe),me=new Jy(v,nn,Zt,_t,ht,Le,Ie),Me=new g_(v,Xe),fe=new Qy,et=new r_(_t),Ze=new Ex(v,nn,Zt,Ye,j,p,l),$e=new l_(v,j,ht),gt=new x_(F,Ht,ht,Ye),De=new Ax(F,_t,Ht),st=new Ox(F,_t,Ht),Ht.programs=me.programs,v.capabilities=ht,v.extensions=_t,v.properties=Xe,v.renderLists=fe,v.shadowMap=$e,v.state=Ye,v.info=Ht}W();let Ce=new Lh(v,F);this.xr=Ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=_t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(b){b!==void 0&&(re=b,this.setSize(ue,Ee,!1))},this.getSize=function(b){return b.set(ue,Ee)},this.setSize=function(b,O,q=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=b,Ee=O,t.width=Math.floor(b*re),t.height=Math.floor(O*re),q===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(ue*re,Ee*re).floor()},this.setDrawingBufferSize=function(b,O,q){ue=b,Ee=O,re=q,t.width=Math.floor(b*q),t.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(V)},this.getViewport=function(b){return b.copy(je)},this.setViewport=function(b,O,q,Y){b.isVector4?je.set(b.x,b.y,b.z,b.w):je.set(b,O,q,Y),Ye.viewport(V.copy(je).multiplyScalar(re).round())},this.getScissor=function(b){return b.copy(ft)},this.setScissor=function(b,O,q,Y){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,O,q,Y),Ye.scissor(K.copy(ft).multiplyScalar(re).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(b){Ye.setScissorTest(Rt=b)},this.setOpaqueSort=function(b){Ue=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let Y=0;if(b){let B=!1;if(H!==null){let Q=H.texture.format;B=Q===ml||Q===pl||Q===dl}if(B){let Q=H.texture.type,ce=Q===pi||Q===ts||Q===Er||Q===Ar||Q===hl||Q===ul,ae=Ze.getClearColor(),he=Ze.getClearAlpha(),ve=ae.r,ge=ae.g,X=ae.b;ce?(x[0]=ve,x[1]=ge,x[2]=X,x[3]=he,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=ve,_[1]=ge,_[2]=X,_[3]=he,F.clearBufferiv(F.COLOR,0,_))}else Y|=F.COLOR_BUFFER_BIT}O&&(Y|=F.DEPTH_BUFFER_BIT),q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ze.dispose(),fe.dispose(),et.dispose(),Xe.dispose(),nn.dispose(),Zt.dispose(),j.dispose(),Le.dispose(),gt.dispose(),me.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Kt),Ce.removeEventListener("sessionend",$r),y.stop()};function Pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=Ht.autoReset,O=$e.enabled,q=$e.autoUpdate,Y=$e.needsUpdate,B=$e.type;W(),Ht.autoReset=b,$e.enabled=O,$e.autoUpdate=q,$e.needsUpdate=Y,$e.type=B}function Se(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xe(b){let O=b.target;O.removeEventListener("dispose",xe),He(O)}function He(b){xt(b),Xe.remove(b)}function xt(b){let O=Xe.get(b).programs;O!==void 0&&(O.forEach(function(q){me.releaseProgram(q)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,Y,B,Q){O===null&&(O=Qe);let ce=B.isMesh&&B.matrixWorld.determinant()<0,ae=qe(b,O,q,Y,B);Ye.setMaterial(Y,ce);let he=q.index,ve=1;if(Y.wireframe===!0){if(he=M.getWireframeAttribute(q),he===void 0)return;ve=2}let ge=q.drawRange,X=q.attributes.position,$=ge.start*ve,le=(ge.start+ge.count)*ve;Q!==null&&($=Math.max($,Q.start*ve),le=Math.min(le,(Q.start+Q.count)*ve)),he!==null?($=Math.max($,0),le=Math.min(le,he.count)):X!=null&&($=Math.max($,0),le=Math.min(le,X.count));let se=le-$;if(se<0||se===1/0)return;Le.setup(B,Y,ae,q,he);let ne,de=De;if(he!==null&&(ne=L.get(he),de=st,de.setIndex(ne)),B.isMesh)Y.wireframe===!0?(Ye.setLineWidth(Y.wireframeLinewidth*dn()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(B.isLine){let be=Y.linewidth;be===void 0&&(be=1),Ye.setLineWidth(be*dn()),B.isLineSegments?de.setMode(F.LINES):B.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else B.isPoints?de.setMode(F.POINTS):B.isSprite&&de.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))de.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let be=B._multiDrawStarts,Ge=B._multiDrawCounts,Oe=B._multiDrawCount,it=he?L.get(he).bytesPerElement:1,N=Xe.get(Y).currentProgram.getUniforms();for(let ot=0;ot<Oe;ot++)N.setValue(F,"_gl_DrawID",ot),de.render(be[ot]/it,Ge[ot])}else if(B.isInstancedMesh)de.renderInstances($,se,B.count);else if(q.isInstancedBufferGeometry){let be=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,be);de.renderInstances($,se,Ge)}else de.render($,se)};function Vt(b,O,q){b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=Sn,b.needsUpdate=!0,J(b,O,q),b.side=zi,b.needsUpdate=!0,J(b,O,q),b.side=kn):J(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),m=et.get(q),m.init(O),P.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),b!==q&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let Y=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Q=B.material;if(Q)if(Array.isArray(Q))for(let ce=0;ce<Q.length;ce++){let ae=Q[ce];Vt(ae,q,B),Y.add(ae)}else Vt(Q,q,B),Y.add(Q)}),m=P.pop(),Y},this.compileAsync=function(b,O,q=null){let Y=this.compile(b,O,q);return new Promise(B=>{function Q(){if(Y.forEach(function(ce){Xe.get(ce).currentProgram.isReady()&&Y.delete(ce)}),Y.size===0){B(b);return}setTimeout(Q,10)}_t.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ot=null;function ai(b){Ot&&Ot(b)}function Kt(){y.stop()}function $r(){y.start()}let y=new Pd;y.setAnimationLoop(ai),typeof self<"u"&&y.setContext(self),this.setAnimationLoop=function(b){Ot=b,Ce.setAnimationLoop(b),b===null?y.stop():y.start()},Ce.addEventListener("sessionstart",Kt),Ce.addEventListener("sessionend",$r),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(O),O=Ce.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,O,H),m=et.get(b,P.length),m.init(O),P.push(m),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ke.setFromProjectionMatrix(we,fi,O.reversedDepth),_e=this.localClippingEnabled,bt=Ie.init(this.clippingPlanes,_e),g=fe.get(b,C.length),g.init(),C.push(g),Ce.enabled===!0&&Ce.isPresenting===!0){let Q=v.xr.getDepthSensingMesh();Q!==null&&w(Q,O,-1/0,v.sortObjects)}w(b,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Ue,ze),Tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Tt&&Ze.addToRenderList(g,b),this.info.render.frame++,bt===!0&&Ie.beginShadows();let q=m.state.shadowsArray;$e.render(q,b,O),bt===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(m.setupLights(),O.isArrayCamera){let Q=O.cameras;if(B.length>0)for(let ce=0,ae=Q.length;ce<ae;ce++){let he=Q[ce];f(Y,B,b,he)}Tt&&Ze.render(b);for(let ce=0,ae=Q.length;ce<ae;ce++){let he=Q[ce];S(g,b,he,he.viewport)}}else B.length>0&&f(Y,B,b,O),Tt&&Ze.render(b),S(g,b,O);H!==null&&D===0&&(Mt.updateMultisampleRenderTarget(H),Mt.updateRenderTargetMipmap(H)),b.isScene===!0&&b.onAfterRender(v,b,O),Le.resetDefaultState(),E=-1,T=null,P.pop(),P.length>0?(m=P[P.length-1],bt===!0&&Ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function w(b,O,q,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ke.intersectsSprite(b)){Y&&ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let ce=j.update(b),ae=b.material;ae.visible&&g.push(b,ce,ae,q,ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ke.intersectsObject(b))){let ce=j.update(b),ae=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ct.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ct.copy(ce.boundingSphere.center)),ct.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(ae)){let he=ce.groups;for(let ve=0,ge=he.length;ve<ge;ve++){let X=he[ve],$=ae[X.materialIndex];$&&$.visible&&g.push(b,ce,$,q,ct.z,X)}}else ae.visible&&g.push(b,ce,ae,q,ct.z,null)}}let Q=b.children;for(let ce=0,ae=Q.length;ce<ae;ce++)w(Q[ce],O,q,Y)}function S(b,O,q,Y){let B=b.opaque,Q=b.transmissive,ce=b.transparent;m.setupLightsView(q),bt===!0&&Ie.setGlobalState(v.clippingPlanes,q),Y&&Ye.viewport(V.copy(Y)),B.length>0&&A(B,O,q),Q.length>0&&A(Q,O,q),ce.length>0&&A(ce,O,q),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function f(b,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Si(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Tr:pi,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let Q=m.state.transmissionRenderTarget[Y.id],ce=Y.viewport||V;Q.setSize(ce.z*v.transmissionResolutionScale,ce.w*v.transmissionResolutionScale);let ae=v.getRenderTarget(),he=v.getActiveCubeFace(),ve=v.getActiveMipmapLevel();v.setRenderTarget(Q),v.getClearColor(oe),ie=v.getClearAlpha(),ie<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&Ze.render(q);let ge=v.toneMapping;v.toneMapping=di;let X=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),bt===!0&&Ie.setGlobalState(v.clippingPlanes,Y),A(b,q,Y),Mt.updateMultisampleRenderTarget(Q),Mt.updateRenderTargetMipmap(Q),_t.has("WEBGL_multisampled_render_to_texture")===!1){let $=!1;for(let le=0,se=O.length;le<se;le++){let ne=O[le],de=ne.object,be=ne.geometry,Ge=ne.material,Oe=ne.group;if(Ge.side===kn&&de.layers.test(Y.layers)){let it=Ge.side;Ge.side=Sn,Ge.needsUpdate=!0,Z(de,q,Y,be,Ge,Oe),Ge.side=it,Ge.needsUpdate=!0,$=!0}}$===!0&&(Mt.updateMultisampleRenderTarget(Q),Mt.updateRenderTargetMipmap(Q))}v.setRenderTarget(ae,he,ve),v.setClearColor(oe,ie),X!==void 0&&(Y.viewport=X),v.toneMapping=ge}function A(b,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,Q=b.length;B<Q;B++){let ce=b[B],ae=ce.object,he=ce.geometry,ve=ce.group,ge=ce.material;ge.allowOverride===!0&&Y!==null&&(ge=Y),ae.layers.test(q.layers)&&Z(ae,O,q,he,ge,ve)}}function Z(b,O,q,Y,B,Q){b.onBeforeRender(v,O,q,Y,B,Q),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,O,q,Y,b,Q),B.transparent===!0&&B.side===kn&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,b,Q),B.side=zi,B.needsUpdate=!0,v.renderBufferDirect(q,O,Y,B,b,Q),B.side=kn):v.renderBufferDirect(q,O,Y,B,b,Q),b.onAfterRender(v,O,q,Y,B,Q)}function J(b,O,q){O.isScene!==!0&&(O=Qe);let Y=Xe.get(b),B=m.state.lights,Q=m.state.shadowsArray,ce=B.state.version,ae=me.getParameters(b,B.state,Q,O,q),he=me.getProgramCacheKey(ae),ve=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?Zt:nn).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,ve===void 0&&(b.addEventListener("dispose",xe),ve=new Map,Y.programs=ve);let ge=ve.get(he);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===ce)return Ae(b,ae),ge}else ae.uniforms=me.getUniforms(b),b.onBeforeCompile(ae,v),ge=me.acquireProgram(ae,he),ve.set(he,ge),Y.uniforms=ae.uniforms;let X=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(X.clippingPlanes=Ie.uniform),Ae(b,ae),Y.needsLights=Nt(b),Y.lightsStateVersion=ce,Y.needsLights&&(X.ambientLightColor.value=B.state.ambient,X.lightProbe.value=B.state.probe,X.directionalLights.value=B.state.directional,X.directionalLightShadows.value=B.state.directionalShadow,X.spotLights.value=B.state.spot,X.spotLightShadows.value=B.state.spotShadow,X.rectAreaLights.value=B.state.rectArea,X.ltc_1.value=B.state.rectAreaLTC1,X.ltc_2.value=B.state.rectAreaLTC2,X.pointLights.value=B.state.point,X.pointLightShadows.value=B.state.pointShadow,X.hemisphereLights.value=B.state.hemi,X.directionalShadowMap.value=B.state.directionalShadowMap,X.directionalShadowMatrix.value=B.state.directionalShadowMatrix,X.spotShadowMap.value=B.state.spotShadowMap,X.spotLightMatrix.value=B.state.spotLightMatrix,X.spotLightMap.value=B.state.spotLightMap,X.pointShadowMap.value=B.state.pointShadowMap,X.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=ge,Y.uniformsList=null,ge}function ye(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Pr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Ae(b,O){let q=Xe.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function qe(b,O,q,Y,B){O.isScene!==!0&&(O=Qe),Mt.resetTextureUnits();let Q=O.fog,ce=Y.isMeshStandardMaterial?O.environment:null,ae=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xs,he=(Y.isMeshStandardMaterial?Zt:nn).get(Y.envMap||ce),ve=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),X=!!q.morphAttributes.position,$=!!q.morphAttributes.normal,le=!!q.morphAttributes.color,se=di;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(se=v.toneMapping);let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=ne!==void 0?ne.length:0,be=Xe.get(Y),Ge=m.state.lights;if(bt===!0&&(_e===!0||b!==T)){let ut=b===T&&Y.id===E;Ie.setState(Y,b,ut)}let Oe=!1;Y.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Ge.state.version||be.outputColorSpace!==ae||B.isBatchedMesh&&be.batching===!1||!B.isBatchedMesh&&be.batching===!0||B.isBatchedMesh&&be.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&be.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&be.instancing===!1||!B.isInstancedMesh&&be.instancing===!0||B.isSkinnedMesh&&be.skinning===!1||!B.isSkinnedMesh&&be.skinning===!0||B.isInstancedMesh&&be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&be.instancingMorph===!1&&B.morphTexture!==null||be.envMap!==he||Y.fog===!0&&be.fog!==Q||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Ie.numPlanes||be.numIntersection!==Ie.numIntersection)||be.vertexAlphas!==ve||be.vertexTangents!==ge||be.morphTargets!==X||be.morphNormals!==$||be.morphColors!==le||be.toneMapping!==se||be.morphTargetsCount!==de)&&(Oe=!0):(Oe=!0,be.__version=Y.version);let it=be.currentProgram;Oe===!0&&(it=J(Y,O,B));let N=!1,ot=!1,At=!1,tt=it.getUniforms(),at=be.uniforms;if(Ye.useProgram(it.program)&&(N=!0,ot=!0,At=!0),Y.id!==E&&(E=Y.id,ot=!0),N||T!==b){Ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),tt.setValue(F,"projectionMatrix",b.projectionMatrix),tt.setValue(F,"viewMatrix",b.matrixWorldInverse);let Pt=tt.map.cameraPosition;Pt!==void 0&&Pt.setValue(F,Ve.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&tt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&tt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,ot=!0,At=!0)}if(B.isSkinnedMesh){tt.setOptional(F,B,"bindMatrix"),tt.setOptional(F,B,"bindMatrixInverse");let ut=B.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),tt.setValue(F,"boneTexture",ut.boneTexture,Mt))}B.isBatchedMesh&&(tt.setOptional(F,B,"batchingTexture"),tt.setValue(F,"batchingTexture",B._matricesTexture,Mt),tt.setOptional(F,B,"batchingIdTexture"),tt.setValue(F,"batchingIdTexture",B._indirectTexture,Mt),tt.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&tt.setValue(F,"batchingColorTexture",B._colorsTexture,Mt));let yt=q.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&Te.update(B,q,it),(ot||be.receiveShadow!==B.receiveShadow)&&(be.receiveShadow=B.receiveShadow,tt.setValue(F,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(at.envMap.value=he,at.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(at.envMapIntensity.value=O.environmentIntensity),ot&&(tt.setValue(F,"toneMappingExposure",v.toneMappingExposure),be.needsLights&&Fe(at,At),Q&&Y.fog===!0&&Me.refreshFogUniforms(at,Q),Me.refreshMaterialUniforms(at,Y,re,Ee,m.state.transmissionRenderTarget[b.id]),Pr.upload(F,ye(be),at,Mt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(F,ye(be),at,Mt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&tt.setValue(F,"center",B.center),tt.setValue(F,"modelViewMatrix",B.modelViewMatrix),tt.setValue(F,"normalMatrix",B.normalMatrix),tt.setValue(F,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ut=Y.uniformsGroups;for(let Pt=0,Bt=ut.length;Pt<Bt;Pt++){let Gt=ut[Pt];gt.update(Gt,it),gt.bind(Gt,it)}}return it}function Fe(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Nt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,O,q){let Y=Xe.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xe.get(b.texture).__webglTexture=O,Xe.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let q=Xe.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let ke=F.createFramebuffer();this.setRenderTarget=function(b,O=0,q=0){H=b,I=O,D=q;let Y=!0,B=null,Q=!1,ce=!1;if(b){let he=Xe.get(b);if(he.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(he.__webglFramebuffer===void 0)Mt.setupRenderTarget(b);else if(he.__hasExternalTextures)Mt.rebindTextures(b,Xe.get(b.texture).__webglTexture,Xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let X=b.depthTexture;if(he.__boundDepthTexture!==X){if(X!==null&&Xe.has(X)&&(b.width!==X.image.width||b.height!==X.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(b)}}let ve=b.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ce=!0);let ge=Xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ge[O])?B=ge[O][q]:B=ge[O],Q=!0):b.samples>0&&Mt.useMultisampledRTT(b)===!1?B=Xe.get(b).__webglMultisampledFramebuffer:Array.isArray(ge)?B=ge[q]:B=ge,V.copy(b.viewport),K.copy(b.scissor),te=b.scissorTest}else V.copy(je).multiplyScalar(re).floor(),K.copy(ft).multiplyScalar(re).floor(),te=Rt;if(q!==0&&(B=ke),Ye.bindFramebuffer(F.FRAMEBUFFER,B)&&Y&&Ye.drawBuffers(b,B),Ye.viewport(V),Ye.scissor(K),Ye.setScissorTest(te),Q){let he=Xe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,he.__webglTexture,q)}else if(ce){let he=O;for(let ve=0;ve<b.textures.length;ve++){let ge=Xe.get(b.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,ge.__webglTexture,q,he)}}else if(b!==null&&q!==0){let he=Xe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(b,O,q,Y,B,Q,ce,ae=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he){Ye.bindFramebuffer(F.FRAMEBUFFER,he);try{let ve=b.textures[ae],ge=ve.format,X=ve.type;if(!ht.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(X)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B&&(b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ae),F.readPixels(O,q,Y,B,Je.convert(ge),Je.convert(X),Q))}finally{let ve=H!==null?Xe.get(H).__webglFramebuffer:null;Ye.bindFramebuffer(F.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Y,B,Q,ce,ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he)if(O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-B){Ye.bindFramebuffer(F.FRAMEBUFFER,he);let ve=b.textures[ae],ge=ve.format,X=ve.type;if(!ht.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(X))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$),F.bufferData(F.PIXEL_PACK_BUFFER,Q.byteLength,F.STREAM_READ),b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ae),F.readPixels(O,q,Y,B,Je.convert(ge),Je.convert(X),0);let le=H!==null?Xe.get(H).__webglFramebuffer:null;Ye.bindFramebuffer(F.FRAMEBUFFER,le);let se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await id(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Q),F.deleteBuffer($),F.deleteSync(se),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){let Y=Math.pow(2,-q),B=Math.floor(b.image.width*Y),Q=Math.floor(b.image.height*Y),ce=O!==null?O.x:0,ae=O!==null?O.y:0;Mt.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,ce,ae,B,Q),Ye.unbindTexture()};let dt=F.createFramebuffer(),pt=F.createFramebuffer();this.copyTextureToTexture=function(b,O,q=null,Y=null,B=0,Q=null){Q===null&&(B!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=B,B=0):Q=0);let ce,ae,he,ve,ge,X,$,le,se,ne=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(q!==null)ce=q.max.x-q.min.x,ae=q.max.y-q.min.y,he=q.isBox3?q.max.z-q.min.z:1,ve=q.min.x,ge=q.min.y,X=q.isBox3?q.min.z:0;else{let yt=Math.pow(2,-B);ce=Math.floor(ne.width*yt),ae=Math.floor(ne.height*yt),b.isDataArrayTexture?he=ne.depth:b.isData3DTexture?he=Math.floor(ne.depth*yt):he=1,ve=0,ge=0,X=0}Y!==null?($=Y.x,le=Y.y,se=Y.z):($=0,le=0,se=0);let de=Je.convert(O.format),be=Je.convert(O.type),Ge;O.isData3DTexture?(Mt.setTexture3D(O,0),Ge=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Mt.setTexture2DArray(O,0),Ge=F.TEXTURE_2D_ARRAY):(Mt.setTexture2D(O,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Oe=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),N=F.getParameter(F.UNPACK_SKIP_PIXELS),ot=F.getParameter(F.UNPACK_SKIP_ROWS),At=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ne.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,ge),F.pixelStorei(F.UNPACK_SKIP_IMAGES,X);let tt=b.isDataArrayTexture||b.isData3DTexture,at=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let yt=Xe.get(b),ut=Xe.get(O),Pt=Xe.get(yt.__renderTarget),Bt=Xe.get(ut.__renderTarget);Ye.bindFramebuffer(F.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Gt=0;Gt<he;Gt++)tt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(b).__webglTexture,B,X+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(O).__webglTexture,Q,se+Gt)),F.blitFramebuffer(ve,ge,ce,ae,$,le,ce,ae,F.DEPTH_BUFFER_BIT,F.NEAREST);Ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Xe.has(b)){let yt=Xe.get(b),ut=Xe.get(O);Ye.bindFramebuffer(F.READ_FRAMEBUFFER,dt),Ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,pt);for(let Pt=0;Pt<he;Pt++)tt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,B,X+Pt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,B),at?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.__webglTexture,Q,se+Pt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,Q),B!==0?F.blitFramebuffer(ve,ge,ce,ae,$,le,ce,ae,F.COLOR_BUFFER_BIT,F.NEAREST):at?F.copyTexSubImage3D(Ge,Q,$,le,se+Pt,ve,ge,ce,ae):F.copyTexSubImage2D(Ge,Q,$,le,ve,ge,ce,ae);Ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else at?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ge,Q,$,le,se,ce,ae,he,de,be,ne.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,Q,$,le,se,ce,ae,he,de,ne.data):F.texSubImage3D(Ge,Q,$,le,se,ce,ae,he,de,be,ne):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Q,$,le,ce,ae,de,be,ne.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Q,$,le,ne.width,ne.height,de,ne.data):F.texSubImage2D(F.TEXTURE_2D,Q,$,le,ce,ae,de,be,ne);F.pixelStorei(F.UNPACK_ROW_LENGTH,Oe),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,N),F.pixelStorei(F.UNPACK_SKIP_ROWS,ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,At),Q===0&&O.generateMipmaps&&F.generateMipmap(Ge),Ye.unbindTexture()},this.initRenderTarget=function(b){Xe.get(b).__webglFramebuffer===void 0&&Mt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Mt.setTextureCube(b,0):b.isData3DTexture?Mt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Mt.setTexture2DArray(b,0):Mt.setTexture2D(b,0),Ye.unbindTexture()},this.resetState=function(){I=0,D=0,H=null,Ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var is=["#f4f1ea","#c9b08a","#a8a39b","#e7a58f","#8a5a3c","#a9744a","#2f3440","#5b6270","#d8495a","#6fa3c8","#f0c75e","#5f8f52","#39705a","#7a5fb0","#8fc7b5","#e77fa8","#ef8b3a","#b5475f","#94404a","#1f4fa3","#2f8f9d","#e3dcf2","#4a3f66","#17191f"];var xi="#6b4630",Nh="#5b6270",Fd="#4d8052",y_="#3b6b52",ns="#a8a39b",ii="#f4f1ea",en="#2f3440",Fh=(i,e,t,n=xi)=>[[-i,-e],[i,-e],[-i,e],[i,e]].map(([s,r])=>["b",s,t/2,r,.08,t,.08,n]),kt=[{n:"Floor",g:"Build",p:[["b",0,.125,0,2,.25,2,"t"]],s:1},{n:"Wall",g:"Build",p:[["b",0,1.5,0,2,3,.16,"t"]],s:2},{n:"Low wall",g:"Build",p:[["b",0,.5,0,2,1,.16,"t"]],s:2},{n:"Doorway",g:"Build",p:[["b",-.78,1.5,0,.44,3,.16,"t"],["b",.78,1.5,0,.44,3,.16,"t"],["b",0,2.65,0,1.12,.7,.16,"t"],["b",-.52,1.15,0,.08,2.3,.24,ii],["b",.52,1.15,0,.08,2.3,.24,ii],["b",0,2.32,0,1.12,.08,.24,ii]],c:[[-.78,0,0,.44,3,.16],[.78,0,0,.44,3,.16],[0,2.3,0,1.1,.7,.16]],s:2},{n:"Window",g:"Build",p:[["b",0,.5,0,2,1,.16,"t"],["b",0,2.6,0,2,.8,.16,"t"],["b",-.8,1.6,0,.4,1.2,.16,"t"],["b",.8,1.6,0,.4,1.2,.16,"t"],["b",0,1.6,0,1.2,1.2,.04,"*"],["b",0,1.6,0,.06,1.2,.1,ii],["b",0,1.6,0,1.2,.06,.1,ii],["b",0,.98,.04,1.36,.07,.3,ii]],c:[[0,0,0,2,3,.16]],s:2},{n:"Roof",g:"Build",p:[["r",0,0,0,2.02,1,2,"t"]],c:[[0,0,-.5,2,.5,1],[0,0,.5,2,1,1]],s:1},{n:"Gable",g:"Build",p:[["g",0,0,0,2,1,.16,"t"]],c:[[0,0,0,2,.7,.16]],s:2},{n:"Pillar",g:"Build",p:[["b",0,1.5,0,.24,3,.24,"t"],["b",0,.1,0,.36,.2,.36,"t"],["b",0,2.92,0,.36,.16,.36,"t"]]},{n:"Stairs",g:"Build",p:[0,1,2,3,4,5].map(i=>["b",0,.25+i*.25,-1.67+i*.667,1.9,.5+i*.5,.667,(i%2,"t")]),c:[0,1,2,3,4,5].map(i=>[0,0,-1.67+i*.667,1.9,.5+i*.5,.667]),s:0},{n:"Fence",g:"Outside",p:[["b",0,.72,0,2,.09,.05,"t"],["b",0,.35,0,2,.09,.05,"t"],...[-.85,-.51,-.17,.17,.51,.85].map(i=>["b",i,.48,.03,.13,.96,.05,"t"])],c:[[0,0,0,2,.96,.14]]},{n:"Path stone",g:"Outside",p:[["b",0,.03,0,.92,.06,.92,"t",.06]],c:[]},{n:"Glass wall",g:"Build",p:[["b",0,1.5,0,1.88,2.9,.03,"*"],["b",0,.05,0,2,.1,.12,"t"],["b",0,2.95,0,2,.1,.12,"t"],["b",-.96,1.5,0,.08,3,.12,"t"],["b",.96,1.5,0,.08,3,.12,"t"]],c:[[0,0,0,2,3,.12]],s:2},{n:"Block",g:"Build",p:[["b",0,.5,0,1,1,1,"t"]]},{n:"Small block",g:"Build",p:[["b",0,.25,0,.5,.5,.5,"t"]]},{n:"Drum",g:"Build",p:[["c",0,.5,0,1,1,1,"t"]]},{n:"Porch lamp",g:"Outside",p:[["c",0,.06,0,.34,.12,.34,en],["c",0,1.1,0,.09,2.1,.09,en],["b",0,2.34,0,.24,.32,.24,"*"],["k",0,2.6,0,.46,.2,.46,en]],c:[[0,0,0,.2,2.6,.2]],pool:3.4},{n:"Chair",g:"Rooms",p:[...Fh(.19,.19,.45),["b",0,.48,0,.48,.07,.48,"t"],["b",0,.82,-.21,.48,.6,.06,"t"]],c:[[0,0,0,.48,.5,.48]],sit:.5},{n:"Table",g:"Rooms",p:[...Fh(.52,.32,.72),["b",0,.76,0,1.3,.08,.86,"t"]],c:[[0,0,0,1.3,.8,.86]]},{n:"Sofa",g:"Rooms",p:[["b",0,.24,.02,1.9,.34,.82,"t"],["b",0,.6,-.32,1.9,.56,.22,"t"],["b",-.88,.46,.02,.2,.5,.82,"t"],["b",.88,.46,.02,.2,.5,.82,"t"],["b",-.4,.45,.08,.74,.12,.62,ii],["b",.4,.45,.08,.74,.12,.62,ii]],c:[[0,0,0,1.9,.5,.85],[0,0,-.32,1.9,.88,.22]],sit:.5},{n:"Bed",g:"Rooms",p:[["b",0,.2,0,1.4,.26,2,xi],["b",0,.42,.05,1.34,.22,1.88,ii],["b",0,.47,.35,1.4,.2,1.3,"t"],["b",0,.6,-1,1.4,.9,.1,xi],["b",0,.58,-.68,.8,.14,.36,"#ffffff"]],c:[[0,0,0,1.4,.56,2.1]]},{n:"Bookshelf",g:"Rooms",p:[["b",0,1,-.16,1.2,2,.04,"t"],["b",-.58,1,0,.05,2,.34,"t"],["b",.58,1,0,.05,2,.34,"t"],...[.03,.5,.98,1.46,1.97].map(i=>["b",0,i,0,1.2,.05,.34,"t"]),...[[-.42,.2,"#94404a"],[-.3,.2,"#1f4fa3"],[-.18,.2,"#f0c75e"],[.2,.2,"#5f8f52"],[.35,.2,"#7a5fb0"],[-.4,.68,"#2f8f9d"],[-.2,.68,"#e7a58f"],[0,.68,"#2f3440"],[.3,.68,"#d8495a"],[-.35,1.16,"#ef8b3a"],[-.1,1.16,"#6fa3c8"],[.1,1.16,"#94404a"],[.4,1.16,"#39705a"],[-.3,1.64,"#e3dcf2"],[.15,1.64,"#1f4fa3"]].map(([i,e,t])=>["b",i,e+.02,.02,.1,.32,.22,t])],c:[[0,0,0,1.2,2,.36]]},{n:"Rug",g:"Rooms",p:[["b",0,.012,0,2.4,.024,1.7,"t"],["b",0,.018,0,2.1,.024,1.4,ii],["b",0,.024,0,1.94,.024,1.24,"t"]],c:[]},{n:"Floor lamp",g:"Rooms",p:[["c",0,.03,0,.34,.06,.34,en],["c",0,.8,0,.05,1.5,.05,en],["c",0,1.6,0,.4,.34,.4,"*"]],c:[[0,0,0,.2,1.7,.2]],pool:2.4},{n:"Desk",g:"Rooms",p:[...Fh(.62,.28,.7,Nh),["b",0,.74,0,1.4,.06,.7,"t"],["b",0,1.06,-.08,.56,.46,.4,ii],["b",0,1.08,.13,.42,.32,.02,"*"],["b",0,.8,.24,.5,.04,.16,ns]],c:[[0,0,0,1.4,.8,.7]]},{n:"Fireplace",g:"Rooms",p:[["b",-.66,.55,0,.3,1.1,.5,"t"],["b",.66,.55,0,.3,1.1,.5,"t"],["b",0,1.2,0,1.76,.2,.6,"t"],["b",0,2.15,-.08,1,1.7,.36,"t"],["b",0,.55,-.2,1.02,1.1,.1,en],["k",0,.4,0,.5,.55,.3,"*"],["c",0,.1,.02,.12,.7,.12,xi,0,0,1.57]],c:[[0,0,0,1.7,3,.5]],pool:2.6},{n:"Planter",g:"Outside",p:[["b",0,.2,0,.8,.4,.8,"t"],["b",0,.41,0,.66,.04,.66,"#4a3328"]]},{n:"Tree",g:"Outside",p:[["c",0,1,0,.3,2,.3,xi],["s",0,2.7,0,2.2,1.8,2.2,"t"],["s",.5,3.5,.3,1.4,1.2,1.4,"t"],["s",-.6,3.1,-.4,1.3,1.1,1.3,"t"]],c:[[0,0,0,.4,2,.4]]},{n:"Pine",g:"Outside",p:[["c",0,.4,0,.26,.8,.26,xi],["k",0,1.5,0,2,1.7,2,"t"],["k",0,2.5,0,1.6,1.5,1.6,"t"],["k",0,3.4,0,1.1,1.4,1.1,"t"]],c:[[0,0,0,.4,2,.4]]},{n:"Bush",g:"Outside",p:[["s",0,.4,0,1.1,.9,1,"t"],["s",.4,.3,.2,.7,.6,.7,"t"]],c:[[0,0,0,.8,.7,.8]]},{n:"Flowers",g:"Outside",p:[...[[-.3,.1],[.1,-.3],[.3,.25],[-.05,.3],[-.25,-.25],[.35,-.1],[.02,0]].flatMap(([i,e],t)=>[["b",i,.16,e,.03,.32,.03,Fd],["s",i,.34+t%3*.05,e,.17,.13,.17,"t"]])],c:[]},{n:"Rock",g:"Outside",p:[["s",0,.3,0,1,.8,.8,"t"],["s",.4,.16,.3,.5,.4,.5,"t"]],c:[[0,0,0,.8,.6,.7]]},{n:"Bench",g:"Outside",p:[["b",-.7,.22,0,.08,.44,.4,en],["b",.7,.22,0,.08,.44,.4,en],["b",0,.46,0,1.7,.07,.46,"t"],["b",0,.78,-.22,1.7,.3,.05,"t"],["b",-.7,.66,-.2,.06,.5,.06,en],["b",.7,.66,-.2,.06,.5,.06,en]],c:[[0,0,0,1.7,.5,.5]],sit:.5},{n:"Music box",g:"Fun",p:[["b",0,.4,0,1,.8,.56,"t"],["b",0,.86,.04,.9,.1,.44,en],...[-.3,-.1,.1,.3].map((i,e)=>["b",i,.93,.04,.14,.05,.3,["#d8495a","#f0c75e","#8fc7b5","#e3dcf2"][e]]),["c",-.24,.42,.28,.34,.06,.34,en,0,1.57],["c",.24,.42,.28,.34,.06,.34,en,0,1.57]],c:[[0,0,0,1,.95,.56]]},{n:"Picture",g:"Rooms",p:[["b",0,1.7,.1,.9,.7,.05,xi],["b",0,1.7,.13,.76,.56,.02,"t"],["b",0,1.55,.145,.76,.22,.01,y_],["s",.18,1.8,.14,.16,.16,.03,"#f0c75e"]],c:[]},{n:"Counter",g:"Rooms",p:[["b",0,.42,0,1,.84,.6,"t"],["b",0,.88,0,1.04,.07,.66,ii],["b",0,.6,.31,.3,.03,.03,en]],c:[[0,0,0,1,.92,.62]]},{n:"Stove",g:"Rooms",p:[["b",0,.44,0,.9,.88,.62,"t"],["b",0,.4,.32,.66,.4,.02,en],["b",0,.9,0,.9,.04,.62,en],["c",-.2,.94,0,.26,.03,.26,Nh],["c",.22,.94,0,.26,.03,.26,Nh]],c:[[0,0,0,.9,.95,.62]]},{n:"Fridge",g:"Rooms",p:[["b",0,.9,0,.8,1.8,.7,"t"],["b",0,1.2,.36,.78,.02,.01,en],["b",-.3,1.45,.37,.04,.3,.04,ns],["b",-.3,.85,.37,.04,.5,.04,ns]],c:[[0,0,0,.8,1.8,.7]]},{n:"Bathtub",g:"Rooms",p:[["b",0,.3,0,1.7,.56,.8,"t"],["b",0,.585,0,1.5,.02,.62,"#9fd3e6"],["b",-.76,.74,0,.05,.3,.05,ns],["b",-.68,.88,0,.2,.05,.05,ns]],c:[[0,0,0,1.7,.58,.8]]},{n:"String lights",g:"Outside",p:[["b",0,2.62,0,4,.02,.02,en],...[-1.8,-1.2,-.6,0,.6,1.2,1.8].map((i,e)=>["s",i,2.52-e%2*.04,0,.14,.18,.14,"*"])],c:[],pool:2.4},{n:"Pond",g:"Outside",p:[["c",0,.05,0,2.6,.12,2.2,ns],["c",0,.1,0,2.2,.06,1.8,"#3f7f9c"],["c",.4,.14,.2,.4,.02,.4,Fd],["s",.42,.2,.2,.16,.1,.16,"#e77fa8"]],c:[]},{n:"Campfire",g:"Outside",p:[...[0,1,2,3,4,5,6].map(i=>["s",Math.cos(i*.9)*.48,.08,Math.sin(i*.9)*.48,.26,.2,.26,ns]),["c",0,.14,0,.12,.8,.12,xi,.5,0,1.4],["c",0,.14,0,.12,.8,.12,xi,2,0,1.4],["k",0,.45,0,.5,.8,.5,"*"]],c:[[0,0,0,.8,.4,.8]],pool:4},{n:"Statue",g:"Fun",p:[["b",0,.3,0,1,.6,1,ns],["c",0,1.05,0,.5,.9,.4,"t"],["s",0,1.75,0,.5,.55,.5,"t"],["k",-.15,2.05,0,.14,.24,.14,"t"],["k",.15,2.05,0,.14,.24,.14,"t"],["b",.34,1.35,.1,.14,.7,.14,"t",0,0,-.9]],c:[[0,0,0,1,2,1]]},{n:"Arcade",g:"Fun",p:[["b",0,.9,-.1,.74,1.8,.6,"t"],["b",0,1.3,.21,.58,.5,.03,"*"],["b",0,.92,.3,.74,.1,.34,en],["b",0,1.72,.24,.74,.24,.1,"#f0c75e"],["c",-.18,1.02,.3,.04,.14,.04,"#d8495a"]],c:[[0,0,0,.74,1.8,.8]]},{n:"Telescope",g:"Fun",p:[["b",0,.5,.2,.05,1.05,.05,en,0,.35],["b",-.2,.5,-.12,.05,1.05,.05,en,0,-.2,-.35],["b",.2,.5,-.12,.05,1.05,.05,en,0,-.2,.35],["c",0,1.25,0,.2,1.1,.2,"t",0,.9],["c",0,1.6,.44,.26,.16,.26,en,0,.9]],c:[[0,0,0,.6,1.2,.6]]},{n:"Hammock",g:"Outside",p:[["c",-1.4,.75,0,.12,1.5,.12,xi],["c",1.4,.75,0,.12,1.5,.12,xi],["b",-.95,.85,0,.95,.05,.7,"t",0,0,-.55],["b",0,.6,0,1.1,.05,.8,"t"],["b",.95,.85,0,.95,.05,.7,"t",0,0,.55]],c:[[0,0,0,1.6,.62,.7]],sit:.62}],Kl=25,jl=32;var Oh={};function __(i){if(Oh[i])return Oh[i];let e;if(i==="b"&&(e=new Ei(1,1,1)),i==="c"&&(e=new Mr(.5,.5,1,10)),i==="k"&&(e=new So(.5,1,8)),i==="s"&&(e=new Eo(.5,1)),i==="r"||i==="g"){let t=i==="r"?[[-.5,0,-.5],[.5,0,-.5],[.5,1,.5],[-.5,1,.5],[-.5,-.14,-.5],[.5,-.14,-.5],[.5,.86,.5],[-.5,.86,.5]]:[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,0,-.5],[.5,0,-.5],[.5,1,-.5]],n=i==="r"?[[0,3,2],[0,2,1],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[3,7,6],[3,6,2],[0,4,7],[0,7,3],[1,2,6],[1,6,5]]:[[0,1,2],[3,5,4],[0,2,5],[0,5,3],[1,4,5],[1,5,2],[0,3,4],[0,4,1]];e=new Qt,e.setAttribute("position",new Ct(n.flat().flatMap(s=>t[s]),3)),e.computeVertexNormals()}return Oh[i]=e.index?e.toNonIndexed():e}var Bh=new Dt,v_=new Ln,b_=new Gn,M_=new G,S_=new G,Od=new vt,Jl=new lt;function on(i,e=!1){let t=[],n=[],s=[],r=[];for(let[a,l,c,u,h,d,p,x,_=0,g=0,m=0]of i){if(x==="*"!==e)continue;let C=__(a),P=C.attributes.position,v=C.attributes.normal;Bh.compose(M_.set(l,c,u),v_.setFromEuler(b_.set(g,_,m)),S_.set(h,d,p)),Od.getNormalMatrix(Bh),Jl.set(x==="t"||x==="*"?"#ffffff":x);let R=a!=="s";for(let I=0;I<P.count;I+=3){let D=[0,1,2].map(E=>new G().fromBufferAttribute(P,I+E).applyMatrix4(Bh)),H=new G().crossVectors(D[1].clone().sub(D[0]),D[2].clone().sub(D[0])).normalize();for(let E=0;E<3;E++){t.push(D[E].x,D[E].y,D[E].z);let T=R&&a!=="c"&&a!=="k"?H:new G().fromBufferAttribute(v,I+E).applyMatrix3(Od).normalize();n.push(T.x,T.y,T.z),s.push(Jl.r,Jl.g,Jl.b),r.push(x==="t"?1:0)}}}if(!t.length)return null;let o=new Qt;return o.setAttribute("position",new Ct(t,3)),o.setAttribute("normal",new Ct(n,3)),o.setAttribute("color",new Ct(s,3)),o.setAttribute("aTint",new Ct(r,1)),o}for(let i of kt){if(!i.c){let t=new zn().setFromBufferAttribute(on(i.p.map(n=>n.with(7,"t"))).attributes.position);i.c=[[(t.min.x+t.max.x)/2,t.min.y,(t.min.z+t.max.z)/2,t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z]]}let e=new zn().setFromBufferAttribute(on(i.p.map(t=>t.with(7,"t"))).attributes.position);i.box=[(e.min.x+e.max.x)/2,e.min.y,(e.min.z+e.max.z)/2,e.max.x-e.min.x,e.max.y-e.min.y,e.max.z-e.min.z]}function Ur(i,e=kt[i[1]].c){let[,,t,n,s,r]=i;return e.map(([o,a,l,c,u,h])=>{let[d,p]=r===0?[o,l]:r===1?[l,-o]:r===2?[-o,-l]:[-l,o];r&1&&([c,h]=[h,c]);let x=t/2+d,_=n/4+a,g=s/2+p;return[x-c/2,_,g-h/2,x+c/2,_+u,g+h/2]})}var w_=["#f6d3b8","#e8b48e","#c98a5e","#9a613c","#6d4128","#4a2c1e","#b9d6c2","#a9b8e8","#d9b3e6","#c9ccd4","#8fae6b","#f2efe9"],E_=["#2b2024","#5a3825","#8f5a2f","#d9a441","#c9512f","#e8e4dc","#7d8792","#3e7cb8","#e07fb0","#7a5fb0","#4fa08b","#d8495a"],Bd=["#d8495a","#ef8b3a","#f0c75e","#5f8f52","#2f8f9d","#1f4fa3","#7a5fb0","#e77fa8","#f4f1ea","#5b6270","#2f3440","#8a5a3c"],ss=[{n:"Skin",of:w_},{n:"Hair",of:["None","Short","Bob","Long","Bun","Curly","Spiky","Ponytail"]},{n:"Hair colour",of:E_},{n:"Ears",of:["Plain","Cat","Fox","Bunny","Bear","Horns"]},{n:"Top",of:["Shirt","Hoodie","Dress","Overalls","Coat"]},{n:"Top colour",of:Bd},{n:"Trousers",of:Bd},{n:"Face",of:["Calm","Happy","Sleepy","Wide-eyed","Glasses","Robot"]},{n:"Height",of:["Small","Short","Middle","Tall"]},{n:"Extra",of:["Nothing","Scarf","Backpack","Tail","Wings","Cap","Halo"]}],zh=()=>{let i=ss.map(e=>Math.floor(Math.random()*e.of.length));return i[0]>5&&Math.random()<.7&&(i[0]%=6),i[1]||(i[1]=1),i};function T_(i){let e=R=>ss[R].of[i[R]%ss[R].of.length],t=R=>i[R]%ss[R].of.length,n=e(0),s=e(2),r=e(5),o=e(6),a="#241d2b",l=t(7),c=[["b",0,.23,0,.46,.44,.42,n],["b",0,0,0,.16,.1,.16,n]],u=(R,I,D=.24)=>c.push(["b",-.11,D,.215,R,I,.02,a],["b",.11,D,.215,R,I,.02,a]);l===0&&u(.055,.09),l===1&&(u(.055,.09),c.push(["b",0,.11,.215,.14,.04,.02,"#a4414f"])),l===2&&u(.09,.025),l===3&&(u(.09,.11),c.push(["b",-.095,.265,.228,.03,.035,.01,"#ffffff"],["b",.125,.265,.228,.03,.035,.01,"#ffffff"])),l===4&&(u(.05,.07),c.push(["b",-.11,.24,.222,.15,.13,.01,"#cfe6f2"],["b",.11,.24,.222,.15,.13,.01,"#cfe6f2"],["b",0,.25,.225,.08,.02,.02,a]),u(.05,.07)),l===5&&c.push(["b",0,.25,.212,.36,.15,.02,a],["b",-.09,.25,.226,.07,.07,.01,"#7fe3d0"],["b",.09,.25,.226,.07,.07,.01,"#7fe3d0"],["b",0,.5,0,.03,.14,.03,"#5b6270"],["s",0,.59,0,.09,.09,.09,"#d8495a"]),l!==1&&l!==5&&c.push(["b",0,.12,.215,.08,.02,.02,"#a4414f"]);let h=t(1),d=[["b",0,.45,-.01,.5,.1,.46,s],["b",0,.3,-.2,.5,.36,.08,s]];if(h&&c.push(...d,["b",0,.42,.2,.46,.08,.06,s]),h===2&&c.push(["b",-.24,.24,-.04,.06,.36,.34,s],["b",.24,.24,-.04,.06,.36,.34,s]),h===3&&c.push(["b",-.24,.16,-.06,.06,.52,.3,s],["b",.24,.16,-.06,.06,.52,.3,s],["b",0,.02,-.22,.5,.72,.08,s]),h===4&&c.push(["s",0,.6,-.08,.26,.24,.26,s]),h===5)for(let[R,I,D]of[[-.2,.46,.1],[.2,.46,.1],[0,.52,.05],[-.2,.46,-.14],[.2,.46,-.14],[-.24,.28,-.1],[.24,.28,-.1],[0,.5,-.16]])c.push(["s",R,I,D,.26,.24,.26,s]);if(h===6)for(let[R,I,D]of[[-.16,.1,.3],[0,.12,0],[.16,.1,-.3],[-.12,-.1,.35],[.12,-.1,-.35],[0,-.04,0]])c.push(["k",R,.56,I,.16,.26,.16,s,0,0,D]);h===7&&c.push(["b",0,.36,-.28,.12,.12,.12,s],["b",0,.1,-.32,.14,.5,.1,s,0,.15]);let p=t(3),x=h?s:n;if(p===1||p===2){let R=p===2?.3:.22;for(let I of[-1,1])c.push(["k",I*.16,.56,0,.19,R,.12,x,0,0,-I*.15],["k",I*.16,.55,.035,.1,R*.6,.08,"#f0b9b9",0,0,-I*.15])}if(p===3)for(let R of[-1,1])c.push(["b",R*.11,.72,-.02,.1,.44,.06,x,0,0,-R*.12],["b",R*.11,.72,.015,.05,.34,.02,"#f0b9b9",0,0,-R*.12]);if(p===4)for(let R of[-1,1])c.push(["s",R*.2,.52,0,.2,.2,.1,x]);if(p===5)for(let R of[-1,1])c.push(["k",R*.15,.58,.06,.1,.24,.1,"#e7dcc4",0,0,-R*.35]);let _=t(4),g=[["b",0,.3,0,.44,.6,.26,r]];_===1&&g.push(["b",0,.58,-.12,.36,.14,.16,r],["b",0,.18,.135,.26,.14,.02,o]),_===2&&g.push(["k",0,.02,0,.8,.56,.62,r],["b",0,.18,0,.46,.06,.28,o]),_===3&&g.push(["b",0,.2,.005,.45,.4,.27,o],["b",-.14,.46,.005,.06,.3,.275,o],["b",.14,.46,.005,.06,.3,.275,o]),_===4&&g.push(["b",0,.08,0,.5,.6,.32,r],["b",0,.3,.165,.02,.56,.01,a],["b",0,.6,0,.34,.08,.3,o]);let m=t(9);if(m===1&&g.push(["b",0,.62,0,.4,.12,.36,"#d8495a"],["b",.1,.42,.17,.11,.36,.05,"#d8495a"]),m===2&&g.push(["b",0,.34,-.22,.36,.44,.2,"#8a5a3c"],["b",0,.26,-.34,.24,.2,.06,"#a9744a"]),m===3&&g.push(["b",0,.02,-.24,.1,.1,.3,x,0,.5],["b",0,.2,-.42,.1,.34,.1,x,0,-.3],["b",0,.38,-.47,.12,.1,.12,"#f4f1ea",0,-.3]),m===4)for(let R of[-1,1])g.push(["b",R*.34,.46,-.2,.5,.3,.03,"#f4f1ea",R*.4,0,R*.4],["b",R*.3,.28,-.2,.34,.2,.03,"#e3dcf2",R*.4,0,R*.2]);if(m===5&&c.push(["b",0,.5,-.02,.52,.14,.48,r],["b",0,.45,.3,.4,.04,.2,r]),m===6)for(let R=0;R<10;R++){let I=R*.628;c.push(["b",Math.cos(I)*.2,.72,Math.sin(I)*.2,.13,.04,.04,"#f0c75e",-I+1.57])}return[c,g,[["b",0,-.14,0,.13,.32,.15,_===3?"#f4f1ea":r],["b",0,-.4,0,.11,.22,.12,n]],[["b",0,-.22,0,.17,.46,.19,_===2?n:o],["b",0,-.5,.03,.18,.12,.26,a]]]}var Us=class{constructor(e,t){this.g=new mn,this.mat=t,this.t=Math.random()*9,this.setLook(e),this.emo=-1,this.emoT=0}setLook(e){let t=e.join();if(t===this.key)return;this.key=t,this.dispose();let[n,s,r,o]=T_(e).map(l=>on(l));this.geos=[n,s,r,o];let a=(l,c,u)=>{let h=new Ft(l,this.mat);return h.position.set(c,u,0),h.matrixAutoUpdate=!0,this.g.add(h),h};this.body=a(s,0,.56),this.head=a(n,0,1.2),this.armL=a(r,-.29,1.12),this.armR=a(r,.29,1.12),this.legL=a(o,-.11,.58),this.legR=a(o,.11,.58),this.g.scale.setScalar([.82,.92,1,1.1][e[8]%4]),this.h=1.8*this.g.scale.x}dispose(){this.geos?.forEach(e=>e.dispose()),this.g.clear()}emote(e){this.emo=e,this.emoT=2.4}step(e,t){let n=this;n.t+=e*(t===2?12:t===1?8:t===5?7:2);let s=Math.sin(n.t),r=t===2?1:t===1?.55:0,o=Math.min(1,e*14),a=-s*r,l=s*r,c=s*r,u=-s*r,h=0,d=t===2?.14:0,p=0,x=0,_=-.08,g=.08,m=0,C=0;if(t===0&&(h=s*.008,p=s*.02),(t===1||t===2)&&(h=Math.abs(Math.cos(n.t))*.05*(r+.3)),t===3&&(_=-1.3,g=1.3,c=.5,u=-.3),t===4&&(h=-.44,c=u=-1.5,a=l=-.5),t===5&&(h=Math.abs(s)*.1,a=-1.8+s*.7,l=-1.8-s*.7,x=s*.18,C=Math.sin(n.t/2)*.5,c=s*.35,u=-s*.35),t===6&&(m=-1.5,h=.25),n.emoT>0){n.emoT-=e;let v=Math.sin(n.emoT*14);n.emo===0&&(g=2.6+v*.3,l=0),n.emo===1&&(p=-.2+v*.08,h+=Math.abs(v)*.03),n.emo===2&&(a=l=-1.4,_=.35+v*.3,g=-.35-v*.3),n.emo===3&&(_=-2.8,g=2.8,h+=Math.abs(v)*.16),n.emo===4&&(p=.16*v),n.emo===5&&(x=0,C=v*.25),n.emo===6&&(d=.8,p=.3),n.emo===7&&(a=l=-1.2,_=.5,g=-.5)}let P=(v,R,I)=>v[R]+=(I-v[R])*o;P(n.armL.rotation,"x",a),P(n.armR.rotation,"x",l),P(n.armL.rotation,"z",_),P(n.armR.rotation,"z",g),P(n.legL.rotation,"x",c),P(n.legR.rotation,"x",u),P(n.body.rotation,"x",d),P(n.head.rotation,"x",p),P(n.head.rotation,"z",x),P(n.head.rotation,"y",t===5?0:C),n.body.rotation.y=t===5?C:0,n.head.position.z=d*.5,n.armL.position.z=n.armR.position.z=d*.4;for(let[v,R]of[[n.body,.56],[n.head,1.2],[n.armL,1.12],[n.armR,1.12],[n.legL,.58],[n.legR,.58]])P(v.position,"y",R+h-(v===n.head?d*.16:0));n.g.rotation.x+=(m-n.g.rotation.x)*o}};var Vo=["#d9d0e6","#17191f","#5b6270","#ffffff","#d8495a","#ef8b3a","#f0c75e","#5f8f52","#8fc7b5","#2f8f9d","#1f4fa3","#6fa3c8","#7a5fb0","#e77fa8","#8a5a3c","#e8b48e"],Nr=[["Poppy","#e0483e"],["Cornflower","#4c7be0"],["Sunflower","#f5bd2e"],["Peony","#f08cb4"],["Lavender","#9a78d8"],["Daisy","#fbf7ee"],["Marigold","#f08a2c"],["Moonflower","#a8e6e0"]],A_="#d8948b",zd=is.map(i=>new lt(i)),kh=new lt("#ffd58a"),R_=new lt("#50507a"),kd=new Dt,Hd=new Ln,Vd=new G(0,1,0),ko=new G,C_=new G(1,1,1);function Gd(i,e){i.uniforms.uHole=e,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uHole;`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec3 p = -vViewPosition; if (uHole.w > .01 && p.z > uHole.z + .7) { float nn = p.z / uHole.z; /* near the camera: dissolve */ if (nn < .55 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.38, .55, nn)) discard; vec2 c = uHole.xy * (p.z / uHole.z); float d = length(p.xy - c) / (uHole.w * p.z / uHole.z);
   if (d < 1. && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) >= smoothstep(.72, 1., d)) discard; } }`)}function Ql(i={},e=null){let t=new ji({vertexColors:!0,...i});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aTint;`).replace("#include <color_vertex>",`vec3 tintBy = vec3(1.);
#ifdef USE_INSTANCING_COLOR
 tintBy = instanceColor;
#endif
 vColor = vec3(1.); vColor = color * mix(vec3(1.), tintBy, aTint);`),e&&Gd(n,e)},t.customProgramCacheKey=()=>"pl"+!!e,t}function Fs(i,{size:e=34,bg:t="#17408b",fg:n="#fff",plate:s=!0,w:r=0}={}){let o=document.createElement("canvas"),a=o.getContext("2d"),l=`700 ${e}px Overpass, sans-serif`;a.font=l;let c=Math.ceil(Math.max(...i.map(d=>a.measureText(d).width)));o.width=Math.max(r,c)+36,o.height=i.length*e*1.25+24,a.font=l,a.textAlign="center",a.textBaseline="middle",s?(a.fillStyle=t,a.beginPath(),a.roundRect(1,1,o.width-2,o.height-2,14),a.fill(),a.strokeStyle=n,a.lineWidth=3,a.beginPath(),a.roundRect(6,6,o.width-12,o.height-12,10),a.stroke()):(a.lineWidth=7,a.strokeStyle="rgba(30,22,58,.75)",a.lineJoin="round"),i.forEach((d,p)=>{let x=12+e*1.25*(p+.5)+2;s||a.strokeText(d,o.width/2,x),a.fillStyle=n,a.fillText(d,o.width/2,x)});let u=new Ki(o);u.colorSpace=hn,u.generateMipmaps=!1,u.minFilter=Pn;let h=new xo(new yr({map:u,depthWrite:!1,transparent:!0,fog:!1}));return h.scale.set(o.width/150,o.height/150,1),h.renderOrder=5,h.drop=()=>{u.dispose(),h.material.dispose(),h.removeFromParent()},h}var I_=(i,e)=>{let t=[],n="";for(let s of i.split(" "))for(let r of s.match(new RegExp(`.{1,${e}}`,"gu"))||[""])n&&(n+" "+r).length>e?(t.push(n),n=r):n=n?n+" "+r:r;return n&&t.push(n),t.length>5?[...t.slice(0,5),"and more in chat"]:t},Wd=i=>Fs(I_(i,26),{size:30,bg:"#fdfdf8",fg:"#1b2350"}),ec=class{constructor(e){this.hole={value:new Jt(0,0,-9,1.2)};let t=this.r=new Lr({canvas:e,antialias:!0,powerPreference:"high-performance"});t.toneMapping=di,this.scene=new Ti,this.scene.fog=new mo(A_,60,185),this.cam=new vn(58,1,.1,900),this.scene.add(new ws("#c9bdf5","#6f8a72",2.7));let n=new Es("#ffbe85",2.3);n.position.set(-60,32,-45),this.scene.add(n),this.mat=Ql({},this.hole),this.body=Ql(),this.ghost=Ql({transparent:!0,opacity:.38,depthWrite:!1}),this.glow=new Un,this.glow.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vViewPosition;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vViewPosition = -mvPosition.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vViewPosition;`),Gd(s,this.hole)},this.homes=new Map,this.data=new Map,this.dirty=!0,this.sets={},this.solids=[],this.scale=Math.min(devicePixelRatio,1.75),this.maxScale=this.scale,this.sky(),this.land(),this.green(),this.resize(),addEventListener("resize",()=>this.resize()),e.addEventListener("webglcontextlost",s=>s.preventDefault())}resize(){if(this.r.xr.isPresenting)return;let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.scale),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.fov=e<t?68:56,this.cam.updateProjectionMatrix()}sky(){let e=new To(700,24,16),t=new Wn({side:Sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; vec3 c(int h){ return pow(vec3(h>>16&255,h>>8&255,h&255)/255., vec3(2.2)); }
void main(){ float y = p.y, w = max(0., dot(normalize(p.xz), normalize(vec2(-60.,-45.))));
 vec3 hz = mix(c(0xd8948b), c(0xffb978), pow(w, 4.) * .8);
 vec3 k = mix(hz, c(0x8f6aa8), smoothstep(0., .22, y)); k = mix(k, c(0x3c3f82), smoothstep(.18, .55, y)); k = mix(k, c(0x232a63), smoothstep(.5, 1., y));
 gl_FragColor = vec4(k, 1.);
 #include <colorspace_fragment>
}`});this.dome=new Ft(e,t),this.scene.add(this.dome);let n=[];for(let o=0;o<420;o++){let a=o*2.39996,l=.25+.75*(o*.618%1),c=Math.sqrt(1-l*l);n.push(Math.cos(a)*c*640,l*640,Math.sin(a)*c*640)}let s=new Qt;s.setAttribute("position",new Ct(n,3)),this.dome.add(new vo(s,new br({color:"#fff3dc",size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.75,depthWrite:!1})));let r=(o,a,l,c)=>{let h=[],d=[];for(let x=0;x<=90;x++){let _=x/90*Math.PI*2,g=a*(.5+.3*Math.sin(_*5+c)+.2*Math.sin(_*11+c*2));h.push(Math.cos(_)*o,-6,Math.sin(_)*o,Math.cos(_)*o,g,Math.sin(_)*o),x<90&&d.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let p=new Qt;p.setAttribute("position",new Ct(h,3)),p.setIndex(d),this.dome.add(new Ft(p,new Un({color:l,side:kn,fog:!1})))};r(600,62,"#a8718f",1),r(540,34,"#8a5f86",4)}land(){let e=(a,l,c)=>{let u=new Ft(a,new ji({color:l}));return u.rotation.x=-Math.PI/2,u.position.y=c,this.scene.add(u),u.matrixAutoUpdate=!1,u.updateMatrix(),u};e(new bs(900,48),"#5d8a5a",0);let t="#c2a79c";e(new bs(13,40),t,.012),e(new bs(12.4,40),"#cdb4a6",.016),e(new Sr(40.6,43.4,96),t,.014);for(let a=0;a<14;a++)e(new Sr(46.5+32*a,49.5+32*a,120),t,.014);for(let a of[0,1])e(a?new Jn(3.4,1e3):new Jn(1e3,3.4),t,.013);e(new Jn(18,28),"#6fa066",.02).position.set(-26,.02,0),this.scene.children.at(-1).updateMatrix();let n=(()=>{let a=7;return()=>(a=a*16807%2147483647)/2147483647})(),s=[[],[],[]];for(let a=-1;a<8;a++){let l=a<0?38:74.5+32*a,c=a<0?0:Math.floor(l*.42);for(let u=0;u<c;u++){let h=(u+n()*.6)/c*6.283,d=Math.cos(h)*l,p=Math.sin(h)*l;Math.abs(d)>5&&Math.abs(p)>5&&s[n()<.45?1:0].push([d,0,p,.8+n()*.7,n()*6])}}for(let[a,l]of[[-14,-33],[14,-33],[-19,-27],[19,-28],[33,-24],[-36,-20],[-37,19],[15,34],[36,-8],[11,30]])s[n()<.4?1:0].push([a,0,l,1+n()*.5,n()*6]),this.solids.push([a-.3,0,l-.3,a+.3,3,l+.3]);for(let a=0;a<900;a++){let l=n()*6.283,c=14+n()*25,u=Math.cos(l)*c,h=Math.sin(l)*c;Math.abs(u)>2.4&&Math.abs(h)>2.4&&!(u<-16.5&&u>-35.5&&Math.abs(h)<14.5)&&s[2].push([u,0,h,.6+n()*.8,n()*6])}let r=["#4b7f58","#5b9160","#3f7360","#6d9a55","#c98a5e"].map(a=>new lt(a)),o=[[0,0,.3],[.09,.05,-.2],[-.08,.04,.5]].map(([a,l,c])=>["k",a,.13,l,.07,.28,.05,"t",0,0,c]);[kt[26].p,kt[27].p,o].forEach((a,l)=>{let c=new _s(on(a),this.mat,s[l].length);s[l].forEach(([u,h,d,p,x],_)=>{c.setMatrixAt(_,kd.compose(ko.set(u,h,d),Hd.setFromAxisAngle(Vd,x),new G(p,p,p))),c.setColorAt(_,r[l===2?_%2+1:_%5===4&&l?2:_%5])}),c.frustumCulled=!1,this.scene.add(c)})}green(){let e=[],t=[],n=(h,d,p,x,_,g,m=1)=>{let C=[0,h,0,0,0,_,g];for(let D of Ur(C))this.solids.push([D[0]+d,D[1]+p,D[2]+x,D[3]+d,D[4]+p,D[5]+x]);let P=new Dt().compose(new G(d,p,x),new Ln().setFromAxisAngle(Vd,_*Math.PI/2),new G(m,m,m)),v=on(kt[h].p),R=on(kt[h].p,!0),I=new Ft(v,this.tinted(zd[g]));if(I.applyMatrix4(P),this.scene.add(I),R){let D=new Ft(R,new Un({color:kh}));D.applyMatrix4(P),this.scene.add(D)}kt[h].pool&&t.push([d,.05+p,x,kt[h].pool])};n(40,0,0,0,0,0,1.5);for(let[h,d,p]of[[0,3.6,2],[0,-3.6,0],[-3.6,0,1],[3.6,0,3]])n(31,h,0,d,p,5);for(let[h,d]of[[11.5,4],[-11.5,4],[11.5,-4],[-11.5,-4],[4,11.5],[-4,11.5],[4,-11.5],[-4,-11.5],[-9,-27.5],[9,-27.5],[-15.6,8],[-15.6,-8],[17.5,-12]])n(15,h,0,d,0,6);let s="#6b4630",r="#2f3440",o=[["b",0,.3,-30,17,.6,1.2,"#a8a39b"],["b",0,4.6,-30.3,17,8.4,.4,s],["b",-8.35,4.6,-30,.3,8.4,.5,"#8a5a3c"],["b",8.35,4.6,-30,.3,8.4,.5,"#8a5a3c"],["b",0,8.95,-30,17.6,.35,1,"#94404a"],["c",21,.06,-14,5.6,.12,5.6,"#7a5fb0"],["b",21,.55,-14,2.8,.9,1.4,s],["b",21,1.05,-13.98,2.7,.12,1.3,r],["b",7.9,.9,10,.12,1.8,.12,s],["b",10.1,.9,10,.12,1.8,.12,s],["b",9,1.6,10,2.5,1.3,.12,"#8a5a3c"],["b",9,2.35,10,2.8,.14,.5,"#94404a"],["b",-9,.5,10,3,1,.9,"#8a5a3c"],["b",-9,1.04,10,3.2,.1,1.1,"#f4f1ea"],...[-1.5,1.5].flatMap(h=>[.4,-.4].map(d=>["b",-9+h,1.3,10+d,.1,2.6,.1,s])),...[0,1,2,3,4,5].map(h=>["b",-10.5+h*.6,2.68,10,.6,.1,1.7,h%2?"#f4f1ea":"#b5475f",0,.12]),["s",-9.9,1.25,10,.34,.34,.34,"#7a5fb0"],["b",-9.2,1.24,10,.3,.3,.3,"#2f8f9d",.5],["k",-8.5,1.3,10,.3,.44,.3,"#f0c75e"],["c",-7.9,1.22,10,.24,.28,.24,"#d8495a"]];for(let h=0;h<64;h++)o.push(["b",21-1.2+h%16*.16,1.13,-14.35+(h>>4)*.25,.12,.05,.18,["#d8495a","#f0c75e","#8fc7b5","#c9b8f0"][h>>4]]);for(let h of[-14,14])o.push(["c",-29,1.2,h,.14,2.4,.14,"#ffffff"],["c",-23,1.2,h,.14,2.4,.14,"#ffffff"],["b",-26,2.4,h,6.1,.14,.14,"#ffffff"]);for(let[h,d,p,x]of[[-35,0,.12,28],[-17,0,.12,28],[-32,-14,6,.12],[-20,-14,6,.12],[-32,14,6,.12],[-20,14,6,.12]])o.push(["b",h,.22,d,p,.44,x,"#f4f1ea"]);o.push(["b",-26,.03,0,18,.02,.12,"#dfe8d6"],["b",24,.06,12,19,.1,19,"#7a5a44"]),this.scene.add(new Ft(on(o),this.mat)),this.solids.push([-8.5,0,-30.6,8.5,9,-29.4],[19.6,0,-14.7,22.4,1.1,-13.3],[7.8,0,9.8,10.2,2.4,10.2],[-10.6,0,9.5,-7.4,1.1,10.5]),this.wallCv=document.createElement("canvas"),this.wallCv.width=192,this.wallCv.height=96;let a=this.wallCv.getContext("2d");a.fillStyle=Vo[0],a.fillRect(0,0,192,96),this.wallTex=new Ki(this.wallCv),this.wallTex.colorSpace=hn,this.wallTex.magFilter=bn,this.wallTex.generateMipmaps=!1,this.wallTex.minFilter=Pn;let l=new Ft(new Jn(16.4,8.2),new Un({map:this.wallTex}));l.position.set(0,4.65,-30.05),this.scene.add(l),this.boardCv=document.createElement("canvas"),this.boardCv.width=512,this.boardCv.height=256,this.boardTex=new Ki(this.boardCv),this.boardTex.colorSpace=hn;let c=new Ft(new Jn(2.3,1.12),new Un({map:this.boardTex}));c.position.set(9,1.6,10.07),this.scene.add(c),this.board("");let u=[["s",0,0,0,.6,.6,.6,"#fdfdf8"],...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(([h,d,p])=>["s",h*.19,d*.19,p*.19,.26,.26,.26,"#1f4fa3"])];this.ball=new Ft(on(u),this.body),this.ball.position.set(-26,.3,0),this.ballTo=new G(-26,.3,0),this.scene.add(this.ball),this.lanterns=[],this.poolList=t,this.pools=this.pool(4e3)}tinted(e){let t=e.getHexString();if(this._t??={},this._t[t])return this._t[t];let n=Ql({},this.hole),s=n.onBeforeCompile;return n.onBeforeCompile=r=>{s(r),r.vertexShader=r.vertexShader.replace("vec3 tintBy = vec3(1.);",`vec3 tintBy = vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)});`)},n.customProgramCacheKey=()=>"tint"+t,this._t[t]=n}setLanterns(e){this.lanterns.length||e.forEach(([t,n],s)=>{let r=new mn;r.position.set(t,0,n);let o=new Ft(on([["c",-2,1.2,0,.1,2.4,.1,"#2f3440"],["c",2,1.2,0,.1,2.4,.1,"#2f3440"],["b",0,2.4,0,4.1,.08,.08,"#2f3440"]]),this.body),a=new Ft(on([["s",0,2,0,.5,.6,.5,"*"],["s",-1.3,2.1,0,.3,.36,.3,"*"],["s",1.3,2.1,0,.3,.36,.3,"*"]],!0),new Un({color:s?"#c98a8a":"#ffd58a"}));r.rotation.y=Math.atan2(-n,t),r.add(o,a),this.scene.add(r),this.lanterns.push({o:r,lamp:a,x:t,z:n})})}setGates(e){this.gateGroup?.traverse(n=>{n.geometry?.dispose(),n.drop?.()}),this.gateGroup?.removeFromParent(),this.gateGroup=new mn,this.scene.add(this.gateGroup);let t=e.length?e:[null];this.gates=t.map((n,s)=>{let r=2.356+(s-(t.length-1)/2)*.33,o=-17+Math.cos(r)*9.5,a=21+Math.sin(r)*9.5,l=new mn;l.position.set(o,0,a),l.rotation.y=Math.atan2(-Math.cos(r),-Math.sin(r)),l.add(new Ft(on([["b",-1.15,1.6,0,.4,3.2,.5,"#a8a39b"],["b",1.15,1.6,0,.4,3.2,.5,"#a8a39b"],["b",0,3.3,0,3,.4,.62,"#7a5fb0"],["b",0,3.6,0,2,.3,.5,"#7a5fb0"],["b",0,.05,0,2.6,.1,1.4,"#a8a39b"]]),this.mat));let c=new Ft(new Jn(1.9,3.1),new Wn({transparent:!0,side:kn,depthWrite:!1,uniforms:{t:this.gt??={value:0},on:{value:n?.up?1:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t, on; void main(){ float w = .5 + .5 * sin(u.y * 9. - t * 1.6 + sin(u.x * 7. + t) * 1.4); vec3 c = mix(vec3(.42,.3,.75), vec3(1.,.78,.45), w * u.y); gl_FragColor = vec4(mix(vec3(.2,.17,.3), c, on), mix(.55, .8, on)); }"}));c.position.y=1.6,l.add(c);let u=Fs(n?[n.n,n.up?n.here===1?"1 person there":`${n.here} people there`:"not answering"]:["No road here yet"],{size:30});return u.position.set(0,4.5,0),l.add(u),this.gateGroup.add(l),{g:n,x:o,z:a}})}lightLantern(e){this.lanterns.forEach((t,n)=>t.lamp.material.color.set(e<0?n?"#c98a8a":"#ffd58a":n===e?"#fff3a8":"#7a5a80")),this.lanterns.forEach((t,n)=>t.lamp.scale.setScalar(1))}board(e,t=0){let n=this.boardCv,s=n.getContext("2d");s.fillStyle="#fdf6e6",s.fillRect(0,0,512,256),s.fillStyle="#1b2350",s.textBaseline="top",s.font="700 44px Overpass, sans-serif";let r="",o=24;for(let a of e.split(" "))s.measureText(r+a).width>460&&(s.fillText(r,26,o),o+=48,r=""),r+=a+" ";s.fillText(r,26,o),s.font="400 28px Overpass, sans-serif",s.fillStyle="#94404a",s.fillText(e?t===1?"1 answer today":`${t} answers today`:"",26,212),this.boardTex.needsUpdate=!0}pool(e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,190,96,.62)"),s.addColorStop(.45,"rgba(255,170,80,.24)"),s.addColorStop(1,"rgba(255,160,70,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Ki(t);r.colorSpace=hn;let o=new Jn(2,2);o.rotateX(-Math.PI/2);let a=new _s(o,new Un({map:r,transparent:!0,blending:Po,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),e);return a.frustumCulled=!1,a.count=0,a.renderOrder=1,this.scene.add(a),a}setHead(e){let t=this.homes.get(e.id);this.homes.set(e.id,e),e.c0=Math.cos(e.r),e.s0=Math.sin(e.r),(!t||t.in!==e.in||t.x!==e.x||t.z!==e.z)&&(this.dirty=!0),t?.sign&&(t.n!==e.n||t.x!==e.x||t.z!==e.z)?t.sign.drop():t?.sign&&(e.sign=t.sign)}setHome(e){let t=this.data.get(e.id)||{};t.boxN=-1,this.data.set(e.id,Object.assign(t,{...e,p:e.p||[],book:e.book||[],b:e.b||[],plants:e.plants||{}})),this.dirty=!0}dropHome(e,t){this.data.delete(e);let n=this.homes.get(e);n?.sign&&(n.sign.drop(),n.sign=null),t&&this.homes.delete(e),this.dirty=!0}local(e,t,n){let s=t-e.x,r=n-e.z;return[s*e.c0-r*e.s0,s*e.s0+r*e.c0]}toWorld(e,t,n){return[e.x+t*e.c0+n*e.s0,e.z-t*e.s0+n*e.c0]}homeAt(e,t,n=0){for(let s of this.homes.values()){if(Math.abs(e-s.x)>16||Math.abs(t-s.z)>16)continue;let[r,o]=this.local(s,e,t);if(Math.abs(r)<=10+n&&Math.abs(o)<=10+n)return s}return null}rebuild(){this.dirty=!1;let e=kt.map(()=>[]),t=[...this.poolList],n=[[],[],[],[]],s=[],r=Date.now()/1e3+(this.clockOff||0);for(let[l,c]of this.data){let u=this.homes.get(l);if(!u)continue;let h=u.in||l===1;l!==1&&s.push(u);for(let d of c.p){let[p,x]=this.toWorld(u,d[2]/2,d[4]/2),_=d[3]/4,g=kt[d[1]];if(g&&(e[d[1]].push([p,_+(l===1?.08:0),x,u.r+d[5]*Math.PI/2,d[6],h]),g.pool&&h&&t.push([p,_+(_?.06:.05),x,g.pool]),d[1]===Kl)){let m=c.plants[d[0]];if(m){let C=Hh(m,r);n[Math.max(0,C-1)].push([p,_+(l===1?.5:.42),x,u.r+d[0],m.s,C===0?.35:1])}}}}let o=(l,c,u,h)=>{let d=this.sets[l];if(!h.length){d&&(d.count=0);return}(!d||d.cap<h.length)&&(d&&(d.removeFromParent(),d.dispose()),d=this.sets[l]=new _s(c(),u?this.glow:this.mat,Math.ceil(h.length*1.5)+16),d.cap=d.instanceMatrix.count,d.frustumCulled=!1,this.scene.add(d),d.setColorAt(0,kh));let p=d.instanceMatrix.array,x=d.instanceColor.array;for(let _=0;_<h.length;_++){let[g,m,C,P,v,R]=h[_],I=_*16,D=Math.cos(P),H=Math.sin(P),E=typeof R=="number"?R:1;p[I]=D*E,p[I+2]=-H*E,p[I+5]=E,p[I+8]=H*E,p[I+10]=D*E,p[I+12]=g,p[I+13]=m,p[I+14]=C,p[I+15]=1,p[I+1]=p[I+3]=p[I+4]=p[I+6]=p[I+7]=p[I+9]=p[I+11]=0;let T=u?R?kh:R_:v.isColor?v:zd[v];x[_*3]=T.r,x[_*3+1]=T.g,x[_*3+2]=T.b}d.count=h.length,d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0};e.forEach((l,c)=>{o("k"+c,()=>on(kt[c].p),!1,l),kt[c].p.some(u=>u[7]==="*")&&o("l"+c,()=>on(kt[c].p,!0),!0,l)}),n.forEach((l,c)=>o("p"+c,()=>on(P_[c]),!1,l.map(u=>{let h=new lt(Nr[u[4]][1]);return[...u.slice(0,4),h,u[5]]}))),o("post",()=>on(L_),!1,s.map(l=>{let[c,u]=this.toWorld(l,2.1,9.3);return[c,0,u,l.r,l.in?10:19,1]}));let a=this.pools;a.count=Math.min(t.length,4e3);for(let l=0;l<a.count;l++){let[c,u,h,d]=t[l];a.setMatrixAt(l,kd.compose(ko.set(c,u,h),Hd.identity(),C_.clone().multiplyScalar(d)))}a.instanceMatrix.needsUpdate=!0}signs(e,t){for(let n of this.homes.values()){if(n.id===1)continue;let[s,r]=this.toWorld(n,0,10.2),o=Math.hypot(s-e,r-t);o<34&&!n.sign&&(n.sign=Fs([n.n],{size:34,bg:"#17408b"}),n.sign.position.set(s,2.9,r),this.scene.add(n.sign)),n.sign&&(n.sign.visible=Math.hypot(n.x-e,n.z-t)>17),!(o<34)&&o>42&&n.sign&&(n.sign.drop(),n.sign=null)}}pick(e,t,n=0){let s=this.data.get(e.id);if(!s)return null;let[r,o]=this.local(e,t.origin.x,t.origin.z),a=[r,t.origin.y,o],l=t.direction.x,c=t.direction.z,u=[l*e.c0-c*e.s0,t.direction.y,l*e.s0+c*e.c0],h=null;for(let x of s.p){let _=kt[x[1]];if(!_)continue;let g=Ur(x,[_.box])[0],m=0,C=1e9,P=-1;for(let v=0;v<3;v++){let R=1/(u[v]||1e-9),I=(g[v]-a[v])*R,D=(g[v+3]-a[v])*R;I>D&&([I,D]=[D,I]),I>m&&(m=I,P=v),C=Math.min(C,D)}m<C&&m>.5&&(!h||m<h.t)&&(h={t:m,piece:x,top:P===1&&u[1]<0,y:g[4]})}let d=(n-a[1])/(u[1]||1e-9),p=d>0?{t:d,x:a[0]+u[0]*d,y:n,z:a[2]+u[2]*d}:null;return h&&(h.x=a[0]+u[0]*h.t,h.z=a[2]+u[2]*h.t),{piece:h,ground:p}}drawWall(e,t){let n=this.wallCv.getContext("2d");n.fillStyle=Vo[t];for(let[s,r]of e)n.fillRect(s,r,1,1);this.wallTex.needsUpdate=!0}loadWall(e){let t=atob(e),n=this.wallCv.getContext("2d");for(let s=0;s<18432;s++)n.fillStyle=Vo[t.charCodeAt(s>>1)>>4*(s&1)&15],n.fillRect(s%192,s/192|0,1,1);this.wallTex.needsUpdate=!0}tune(e){this.ms=(this.ms||16)*.95+e*.05,this.tn=(this.tn||0)+1,!(this.tn<60)&&(this.ms>26&&this.scale>.6?(this.scale=Math.max(.6,this.scale*.85),this.tn=0,this.resize()):this.ms<18&&this.scale<this.maxScale&&(this.scale=Math.min(this.maxScale,this.scale*1.08),this.tn=-120,this.resize()))}draw(){this.cam.getWorldPosition(ko),this.dome.position.set(ko.x,0,ko.z),this.r.render(this.scene,this.cam)}},Hh=(i,e)=>{let t=(e-i.at)/3600+3*i.n;return t<.03?0:t<1?1:t<8?2:t<20?3:4},Ho="#5f9a52",Ns=(i,e,t)=>[...Array(i)].map((n,s)=>["s",Math.cos(s*6.28/i)*t,e,Math.sin(s*6.28/i)*t,.24,.08,.16,Ho,-s*6.28/i]),P_=[[["b",0,.06,0,.03,.12,.03,Ho],...Ns(2,.13,.06)],[["b",0,.16,0,.04,.32,.04,Ho],...Ns(3,.12,.13),...Ns(3,.26,.1)],[["b",0,.28,0,.04,.56,.04,Ho],...Ns(4,.14,.15),...Ns(3,.34,.12),["s",0,.6,0,.14,.2,.14,"t"]],[["b",0,.34,0,.05,.68,.05,Ho],...Ns(4,.14,.17),...Ns(3,.4,.13),...[0,1,2,3,4,5].map(i=>["s",Math.cos(i*1.047)*.15,.74,Math.sin(i*1.047)*.15,.2,.09,.16,"t",-i*1.047]),["s",0,.78,0,.15,.12,.15,"#6b4630"]]],L_=[["b",0,.5,0,.08,1,.08,"#6b4630"],["b",0,1.1,0,.3,.26,.46,"t"],["b",.17,1.24,.08,.03,.24,.06,"#d8495a"]];var nc=Fu(Vh()),Gh=i=>[...i].map(e=>e.toString(16).padStart(2,"0")).join(""),D_=i=>Uint8Array.from(i.match(/../g)||[],e=>parseInt(e,16));try{for(let i of Object.keys(localStorage))if(i.startsWith("porchlight.")){let e="duskgreen."+i.slice(11);localStorage.getItem(e)===null&&localStorage.setItem(e,localStorage.getItem(i)),localStorage.removeItem(i)}}catch{}var rt={get(i){try{return localStorage.getItem("duskgreen."+i)}catch{return this["_"+i]??null}},set(i,e){this["_"+i]=e;try{e===null?localStorage.removeItem("duskgreen."+i):localStorage.setItem("duskgreen."+i,e)}catch{}}};function Fr(){let i=rt.get("key");return/^[0-9a-f]{64}$/.test(i||"")||(i=Gh(nc.default.randomBytes(32)),rt.set("key",i)),{seed:i,...nc.default.sign.keyPair.fromSeed(D_(i))}}function qd(i){let e=(i.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}|\b[0-9a-f]{64}\b/i)?.[0]||"").replace(/-/g,"").toLowerCase();return e.length!==64?!1:(rt.set("key",e),!0)}var Os=()=>Fr().seed.match(/.{8}/g).join("-"),ic=class{constructor(e){this.on=e,this.up=!1,this.tries=0,this.off=0,this.rtt=0}open(){clearTimeout(this.timer);let e=window.DuskgreenDemo;this.ws?.close?.();let t=this.ws=e?e():new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws");t.binaryType="arraybuffer",t.onmessage=n=>{if(this.ws!==t)return;if(typeof n.data!="string")return this.on.bin(new DataView(n.data));let s=JSON.parse(n.data);if(s.t==="hello")this.nonce=s.nonce,this.on.hello(s);else if(s.t==="pong"){let r=Date.now(),o=r-s.w;(!this.rtt||o<this.rtt*1.5)&&(this.rtt=o,this.off=s.now+o/2-r)}else s.t==="bye"?this.bye=s.m:(s.t==="welcome"&&(this.up=!0,this.tries=0,this.off=s.now-Date.now(),this.beat()),this.on.msg(s))},t.onclose=()=>{if(this.ws!==t)return;let n=this.up;this.up=!1,clearInterval(this.beater);let s=this.bye;this.bye=null,this.on.down(s,n)},t.onerror=()=>{}}retry(){clearTimeout(this.timer);let e=Math.min(15e3,600*1.8**this.tries++)*(.7+Math.random()*.6);this.timer=setTimeout(()=>this.open(),e)}enter(e){let t=Fr(),n=location.host,s=nc.default.sign.detached(new TextEncoder().encode("duskgreen|"+n+"|"+this.nonce),t.secretKey);this.raw(JSON.stringify({t:"enter",key:Gh(t.publicKey),sig:Gh(s),...e}))}beat(){clearInterval(this.beater);let e=()=>this.send({t:"ping",w:Date.now()});e(),setTimeout(e,700),this.beater=setInterval(e,15e3)}raw(e){this.ws?.readyState===1&&this.ws.send(e)}send(e){this.up&&this.raw(JSON.stringify(e))}now(){return Date.now()+this.off}};var Ut,Fn,Wh,rc={get ctx(){return Ut},vol:.7};function oc(){if(!Ut){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ut=new i;let e=Ut.createDynamicsCompressor();Fn=Ut.createGain(),Fn.gain.value=rc.vol,Fn.connect(e),e.connect(Ut.destination),Wh=Ut.createBuffer(1,Ut.sampleRate,Ut.sampleRate);let t=Wh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}Ut.state==="suspended"&&Ut.resume()}function Xh(i){rc.vol=i,Fn&&(Fn.gain.value=i)}var Yd=(i,e,t,n)=>{let s=Ut.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(e,i+t),s.gain.exponentialRampToValueAtTime(1e-4,i+t+n),s};function un(i,e,t,n,s,r,o,a){let l=Ut.createOscillator(),c=Yd(e,s,r,o);l.type=n,l.frequency.setValueAtTime(t,e),a&&l.frequency.exponentialRampToValueAtTime(a,e+o*.6),l.connect(c),c.connect(i),l.start(e),l.stop(e+r+o+.05)}function Go(i,e,t,n,s,r="highpass"){let o=Ut.createBufferSource(),a=Ut.createBiquadFilter(),l=Yd(e,n,.001,s);o.buffer=Wh,a.type=r,a.frequency.value=t,o.connect(a),a.connect(l),l.connect(i),o.start(e,Math.random()*.5),o.stop(e+s+.05)}function fn(i){if(!Ut||Ut.state!=="running")return;let e=Ut.currentTime;i==="chat"&&un(Fn,e,880,"sine",.06,.005,.12),i==="place"&&un(Fn,e,180,"triangle",.22,.002,.09,90),i==="take"&&un(Fn,e,320,"triangle",.14,.002,.1,620),i==="good"&&[523,659,784].forEach((t,n)=>un(Fn,e+n*.09,t,"triangle",.13,.005,.3)),i==="bell"&&[0,.7,1.4].forEach(t=>{un(Fn,e+t,660,"sine",.2,.005,1.4),un(Fn,e+t,1320,"sine",.07,.005,.8)}),i==="goal"&&[392,523,659,784].forEach((t,n)=>un(Fn,e+n*.11,t,"square",.06,.005,.22)),i==="kick"&&un(Fn,e,140,"sine",.4,.002,.12,50)}var Or=[0,2,4,7,9,12,14,16],Br=i=>440*2**((i-69)/12),qh=[{n:"Drums",rows:["Kick","Snare","Hat","Clap","Tom","Rim","Shaker","Bell"],c:"#d8495a"},{n:"Bass",c:"#f0c75e"},{n:"Keys",c:"#8fc7b5"},{n:"Bells",c:"#c9b8f0"}];function Yh(i,e,t=Fn,n=Ut?.currentTime){Ut&&(i===0&&[()=>un(t,n,130,"sine",.7,.002,.22,42),()=>{Go(t,n,1400,.28,.14),un(t,n,190,"triangle",.2,.001,.08)},()=>Go(t,n,7500,.11,.045),()=>{Go(t,n,1100,.25,.1,"bandpass"),Go(t,n+.02,1100,.2,.12,"bandpass")},()=>un(t,n,200,"sine",.4,.002,.2,90),()=>un(t,n,1700,"square",.06,.001,.03),()=>Go(t,n,5e3,.06,.09),()=>{un(t,n,800,"square",.05,.001,.18),un(t,n,540,"square",.05,.001,.18)}][e](),i===1&&(un(t,n,Br(36+Or[e]),"triangle",.42,.005,.32),un(t,n,Br(36+Or[e]),"square",.05,.005,.18)),i===2&&(un(t,n,Br(60+Or[e]),"sawtooth",.05,.01,.3),un(t,n,Br(60.08+Or[e]),"triangle",.1,.01,.4)),i===3&&(un(t,n,Br(72+Or[e]),"sine",.13,.002,.7),un(t,n,Br(84.02+Or[e]),"sine",.035,.002,.3)))}var sc=class{constructor(){this.next=-1}step(e,t,n){if(!Ut||Ut.state!=="running")return;if(this.out||(this.out=Ut.createGain(),this.out.gain.value=0,this.out.connect(Fn)),this.out.gain.setTargetAtTime(e&&e.on?n*.8:0,Ut.currentTime,.15),!e||!e.on||n<.01){this.next=-1;return}let s=15e3/e.bpm,r=t/s;for((this.next<r-1||this.next>r+8)&&(this.next=Math.ceil(r));this.next*s<t+220;){let o=Math.max(Ut.currentTime,Ut.currentTime+(this.next*s-t)/1e3),a=this.next%16;for(let l=0;l<4;l++)for(let c=0;c<8;c++)e.g[l][a]>>c&1&&Yh(l,c,this.out,o);this.next++}}stop(){this.out&&(this.out.disconnect(),this.out=null),this.next=-1}},$d=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],Zd=[-1,-1,-1,-1,2,4,6,8];function U_(i,e){let t=new Uint8Array(3+(i.length+1>>1)),{p:n,i:s}=e;t[0]=n&255,t[1]=n>>8&255,t[2]=s;for(let r=0;r<i.length;r++){let a=Math.max(-32768,Math.min(32767,i[r]*32767|0))-n,l=0,c=$d[s],u=c>>3;a<0&&(l=8,a=-a),a>=c&&(l|=4,a-=c,u+=c),c>>=1,a>=c&&(l|=2,a-=c,u+=c),c>>=1,a>=c&&(l|=1,u+=c),n=Math.max(-32768,Math.min(32767,l&8?n-u:n+u)),s=Math.max(0,Math.min(88,s+Zd[l&7])),t[3+(r>>1)]|=l<<(r&1?4:0)}return e.p=n,e.i=s,t}function N_(i){let e=(i[0]|i[1]<<8)<<16>>16,t=Math.min(88,i[2]),n=new Float32Array((i.length-3)*2);for(let s=0;s<n.length;s++){let r=i[3+(s>>1)]>>(s&1?4:0)&15,o=$d[t],a=o>>3;r&4&&(a+=o),r&2&&(a+=o>>1),r&1&&(a+=o>>2),e=Math.max(-32768,Math.min(32767,r&8?e-a:e+a)),t=Math.max(0,Math.min(88,t+Zd[r&7])),n[s]=e/32768}return n}var F_="registerProcessor('mic',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.a=0;this.s=0;this.n=0}process(i){const x=i[0][0];if(x){const r=sampleRate/16000;for(let k=0;k<x.length;k++){this.s+=x[k];this.n++;this.a++;if(this.a>=r){this.a-=r;this.b.push(this.s/this.n);this.s=0;this.n=0;if(this.b.length===640){this.port.postMessage(Float32Array.from(this.b));this.b=[]}}}}return true}})",Jd={on:!1,talking:0,who:new Map,muted:new Set,async start(i){if(!navigator.mediaDevices?.getUserMedia||!window.AudioWorkletNode)throw new Error("Voice needs a secure address (https). Everything else works without it.");oc(),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=URL.createObjectURL(new Blob([F_],{type:"text/javascript"}));try{await Ut.audioWorklet.addModule(e)}finally{URL.revokeObjectURL(e)}this.src=Ut.createMediaStreamSource(this.stream),this.node=new AudioWorkletNode(Ut,"mic",{numberOfOutputs:0});let t={p:0,i:0},n=0,s=.004;this.node.port.onmessage=({data:r})=>{let o=0;for(let a of r)o+=a*a;if(o=Math.sqrt(o/r.length),s=Math.min(s*1.01+1e-6,Math.max(o,.002)),o>Math.max(.008,s*2.5)&&(n=10),n-- >0){this.talking=performance.now();let a=U_(r,t),l=new Uint8Array(a.length+1);l[0]=2,l.set(a,1),i(l)}},this.src.connect(this.node),this.on=!0},stop(){this.on=!1,this.stream?.getTracks().forEach(i=>i.stop()),this.src?.disconnect(),this.node?.disconnect(),this.stream=this.src=this.node=null;for(let i of this.who.values())i.pan.disconnect();this.who.clear()},hear(i,e){if(!Ut||this.muted.has(i)||Ut.state!=="running")return;let t=this.who.get(i);if(!t){let a=Ut.createPanner();a.panningModel="equalpower",a.distanceModel="linear",a.refDistance=3,a.maxDistance=24,a.rolloffFactor=1,a.connect(Fn),t={pan:a,at:0},this.who.set(i,t)}let n=N_(e),s=Ut.createBuffer(1,n.length,16e3),r=Ut.createBufferSource();s.copyToChannel(n,0),r.buffer=s,r.connect(t.pan);let o=Ut.currentTime;t.at<o+.01&&(t.at=o+.12),!(t.at>o+.6)&&(r.start(t.at),t.at+=s.duration,t.last=performance.now())},place(i,e,t,n){let s=this.who.get(i);s&&(s.pan.positionX.value=e,s.pan.positionY.value=t,s.pan.positionZ.value=n)},ears(i,e,t,n){let s=Ut?.listener;s&&(s.positionX?(s.positionX.value=i,s.positionY.value=e,s.positionZ.value=t,s.forwardX.value=-Math.sin(n),s.forwardY.value=0,s.forwardZ.value=-Math.cos(n)):(s.setPosition(i,e,t),s.setOrientation(-Math.sin(n),0,-Math.cos(n),0,1,0)))}};var uu=Fu(Vh());var Kd={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},rs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Kh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new hu(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new Jh,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},It={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},$h="KHR_mesh_quantization",jn={};jn[bn]=It.NEAREST;jn[ll]=It.NEAREST_MIPMAP_NEAREST;jn[Rs]=It.NEAREST_MIPMAP_LINEAR;jn[Pn]=It.LINEAR;jn[wr]=It.LINEAR_MIPMAP_NEAREST;jn[Ri]=It.LINEAR_MIPMAP_LINEAR;jn[Mi]=It.CLAMP_TO_EDGE;jn[cr]=It.REPEAT;jn[hr]=It.MIRRORED_REPEAT;var jd={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},B_=new lt,Qd=12,z_=1179937895,k_=2,ep=8,H_=1313821514,V_=5130562;function Wo(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function G_(i){return new TextEncoder().encode(i).buffer}function W_(i){return Wo(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function X_(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=Oo.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function np(i){return Math.ceil(i/4)*4}function Zh(i,e=0){let t=np(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function tp(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function q_(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var Jh=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(l);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let p=Zh(d.result),x=new DataView(new ArrayBuffer(ep));x.setUint32(0,p.byteLength,!0),x.setUint32(4,V_,!0);let _=Zh(G_(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(ep));g.setUint32(0,_.byteLength,!0),g.setUint32(4,H_,!0);let m=new ArrayBuffer(Qd),C=new DataView(m);C.setUint32(0,z_,!0),C.setUint32(4,k_,!0);let P=Qd+g.byteLength+_.byteLength+x.byteLength+p.byteLength;C.setUint32(8,P,!0);let v=new Blob([m,g,_,x,p],{type:"application/octet-stream"}),R=new FileReader;R.readAsArrayBuffer(v),R.onloadend=function(){t(R.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new G;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new G;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(p){return p.colorSpace===hn?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof vs&&(e=await this.decompressTextureAsync(e)),t instanceof vs&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),l=tp();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let u=c.getImageData(0,0,o,a);if(s){c.drawImage(s,0,0,o,a);let p=n(e),x=c.getImageData(0,0,o,a).data;for(let _=2;_<x.length;_+=4)u.data[_]=p(x[_]/256)*256}if(r){c.drawImage(r,0,0,o,a);let p=n(t),x=c.getImageData(0,0,o,a).data;for(let _=1;_<x.length;_+=4)u.data[_]=p(x[_]/256)*256}c.putImageData(u,0,0);let d=(e||t).clone();return d.source=new Ji(l),d.colorSpace=gi,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case It.BYTE:case It.UNSIGNED_BYTE:a=1;break;case It.SHORT:case It.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===It.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=np(s*l),u=new DataView(new ArrayBuffer(c)),h=0;for(let x=n;x<n+s;x++){for(let _=0;_<e.itemSize;_++){let g;e.itemSize>4?g=e.array[x*e.itemSize+_]:(_===0?g=e.getX(x):_===1?g=e.getY(x):_===2?g=e.getZ(x):_===3&&(g=e.getW(x)),e.normalized===!0&&(g=Oo.normalize(g,e.array))),t===It.FLOAT?u.setFloat32(h,g,!0):t===It.INT?u.setInt32(h,g,!0):t===It.UNSIGNED_INT?u.setUint32(h,g,!0):t===It.SHORT?u.setInt16(h,g,!0):t===It.UNSIGNED_SHORT?u.setUint16(h,g,!0):t===It.BYTE?u.setInt8(h,g):t===It.UNSIGNED_BYTE&&u.setUint8(h,g),h+=a}h%l!==0&&(h+=l-h%l)}let d={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===It.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Zh(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=It.FLOAT;else if(e.array.constructor===Int32Array)a=It.INT;else if(e.array.constructor===Uint32Array)a=It.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=It.SHORT;else if(e.array.constructor===Uint16Array)a=It.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=It.BYTE;else if(e.array.constructor===Uint8Array)a=It.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=X_(e,n,s),c;t!==void 0&&(c=e===t.index?It.ELEMENT_ARRAY_BUFFER:It.ARRAY_BUFFER);let u=this.processBufferView(e,a,n,s,c),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+n.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let d={mimeType:s},p=tp();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let x=p.getContext("2d",{willReadFrequently:!0});if(n===!0&&(x.translate(0,p.height),x.scale(1,-1)),e.data!==void 0){t!==Xn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<g.length;m+=4)g[m+0]=e.data[m+0],g[m+1]=e.data[m+1],g[m+2]=e.data[m+2],g[m+3]=e.data[m+3];x.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)x.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(q_(p,s).then(g=>r.processBufferViewImage(g)).then(g=>{d.bufferView=g})):d.uri=mr.getDataURL(p,s);let _=a.images.push(d)-1;return u[h]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:jn[e.magFilter],minFilter:jn[e.minFilter],wrapS:jn[e.wrapS],wrapT:jn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof vs&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=r.textures.push(a)-1;return s.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Wo(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),s.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),s.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===kn&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=n.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,R=e.material.length;v<R;v++)s.push(e.material[v].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=It.LINES:e.isLineLoop?a=It.LINE_LOOP:e.isLine?a=It.LINE_STRIP:e.isPoints?a=It.POINTS:a=e.material.wireframe?It.LINES:It.TRIANGLES;let l={},c={},u=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let x=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let R=o.attributes[v];if(v=d[v]||v.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)||(v="_"+v),t.attributes.has(this.getUID(R))){c[v]=t.attributes.get(this.getUID(R));continue}x=null;let D=R.array;v==="JOINTS_0"&&!(D instanceof Uint16Array)&&!(D instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),x=new jt(new Uint16Array(D),R.itemSize,R.normalized)):(D instanceof Uint32Array||D instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),x=rs.Utils.toFloat32BufferAttribute(R));let H=this.processAccessor(x||R,o);H!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,R),c[v]=H,t.attributes.set(this.getUID(R),H))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],R=[],I={};if(e.morphTargetDictionary!==void 0)for(let D in e.morphTargetDictionary)I[e.morphTargetDictionary[D]]=D;for(let D=0;D<e.morphTargetInfluences.length;++D){let H={},E=!1;for(let T in o.morphAttributes){if(T!=="position"&&T!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}let V=o.morphAttributes[T][D],K=T.toUpperCase(),te=o.attributes[T];if(t.attributes.has(this.getUID(V,!0))){H[K]=t.attributes.get(this.getUID(V,!0));continue}let oe=V.clone();if(!o.morphTargetsRelative)for(let ie=0,ue=V.count;ie<ue;ie++)for(let Ee=0;Ee<V.itemSize;Ee++)Ee===0&&oe.setX(ie,V.getX(ie)-te.getX(ie)),Ee===1&&oe.setY(ie,V.getY(ie)-te.getY(ie)),Ee===2&&oe.setZ(ie,V.getZ(ie)-te.getZ(ie)),Ee===3&&oe.setW(ie,V.getW(ie)-te.getW(ie));H[K]=this.processAccessor(oe,o),t.attributes.set(this.getUID(te,!0),H[K])}h.push(H),v.push(e.morphTargetInfluences[D]),e.morphTargetDictionary!==void 0&&R.push(I[D])}l.weights=v,R.length>0&&(l.extras={},l.extras.targetNames=R)}let _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let g=!1;if(_&&o.index===null){let v=[];for(let R=0,I=o.attributes.position.count;R<I;R++)v[R]=R;o.setIndex(v),g=!0}let m=_?e.material:[e.material],C=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,R=C.length;v<R;v++){let I={mode:a,attributes:c};if(this.serializeUserData(o,I),h.length>0&&(I.targets=h),o.index!==null){let H=this.getUID(o.index);(C[v].start!==void 0||C[v].count!==void 0)&&(H+=":"+C[v].start+":"+C[v].count),t.attributes.has(H)?I.indices=t.attributes.get(H):(I.indices=this.processAccessor(o.index,o,C[v].start,C[v].count),t.attributes.set(H,I.indices)),I.indices===null&&delete I.indices}let D=await this.processMaterialAsync(m[C[v].materialIndex]);D!==null&&(I.material=D),u.push(I)}g===!0&&o.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let P=n.meshes.push(l)-1;return t.meshes.set(r,P),P}detectMeshQuantization(e,t){if(this.extensionsUsed[$h])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];Kd[s]&&Kd[s].includes(n)&&(this.extensionsUsed[$h]=!0,this.extensionsRequired[$h]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Oo.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=rs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let u=r[c],h=Wt.parseTrackName(u.name),d=Wt.findNode(t,h.nodeName),p=jd[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let x=1,_=u.values.length/u.times.length;p===jd.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let g;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",_/=3):u.getInterpolation()===gs?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new jt(u.times,x)),output:this.processAccessor(new jt(u.values,_)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(d),path:p}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new Dt;for(let h=0;h<r.bones.length;++h)a.push(n.get(r.bones[h])),c.copy(r.boneInverses[h]),c.multiply(e.bindMatrix).toArray(l,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new jt(l,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Wo(a,[0,0,0,1])||(r.rotation=a),Wo(l,[0,0,0])||(r.translation=l),Wo(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),W_(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ti;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof Ti?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Kh=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},jh=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Qh=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},eu=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},tu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},nu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},iu=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},su=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ru=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(B_)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ou=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},au=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},lu=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},cu=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},hu=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),l=new Dt,c=new G,u=new Ln,h=new G;for(let p=0;p<s.count;p++)s.getMatrixAt(p,l),l.decompose(c,u,h),c.toArray(r,p*3),u.toArray(o,p*4),h.toArray(a,p*3);let d={TRANSLATION:n.processAccessor(new jt(r,3)),ROTATION:n.processAccessor(new jt(o,4)),SCALE:n.processAccessor(new jt(a,3))};s.instanceColor&&(d._COLOR_0=n.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};rs.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){s.set(i.times.slice(0,l+1),0),s[l+1]=e,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Wt.parseTrackName(o.name),l=Wt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(fr)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(n[l.uuid]===void 0){h=o.clone();let p=new h.ValueBufferType(c*h.times.length);for(let x=0;x<h.times.length;x++)p[x*c+u]=h.values[x];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=p,n[l.uuid]=h,t.push(h);continue}let d=o.createInterpolant(new o.ValueBufferType(1));h=n[l.uuid];for(let p=0;p<h.times.length;p++)h.values[p*c+u]=d.evaluate(h.times[p]);for(let p=0;p<o.times.length;p++){let x=this.insertKeyframe(h,o.times[p]);h.values[x*c+u]=o.values[p]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new jt(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let s=0;s<i.itemSize;s++)e.setComponent(t,s,i.getComponent(t,s));return e}};var ac=i=>[...i].map(e=>e.toString(16).padStart(2,"0")).join(""),ip=new TextEncoder,sp=i=>ac(uu.default.sign.detached(ip.encode(i),Fr().secretKey));var Y_=i=>{let e=ip.encode(i),t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")},rp=i=>new TextDecoder().decode(Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)));function op(i,e,t){let n=JSON.stringify({duskgreen:"making",n:i,mk:ac(Fr().publicKey),mn:e,p:t});return{doc:n,sig:sp(n)}}function ap(i,e,t){let n=[];try{n=JSON.parse(rt.get("pocket")||"[]")}catch{}let s={duskgreen:"pass",key:ac(Fr().publicKey),for:new URL(i).host,exp:Math.floor(Date.now()/1e3)+600,nonce:ac(uu.default.randomBytes(16)),home:location.origin+"/",friends:e.slice(0,200),blocks:t.slice(0,200),pocket:[]},r=JSON.stringify(s),o=0;for(let l of n.slice(0,40)){let c=JSON.stringify({...s,pocket:[...s.pocket,l]});if(c.length>36e3)break;s.pocket.push(l),r=c,o++}let a=null;try{a=JSON.parse(rt.get("look"))}catch{}return{link:i+"#pass="+Y_(JSON.stringify({doc:r,sig:sp(r),name:rt.get("name")||"",look:a,home:s.home})),count:o}}async function lp(i){let e=[],t=new mn,n=new Ms({vertexColors:!0,roughness:.9}),s=new Ms({color:"#ffd58a",emissive:"#ffb84d",emissiveIntensity:1});for(let o of i){let a=kt[o[1]];for(let l of[!1,!0]){let c=on(a.p.map(h=>h[7]==="t"?h.with(7,is[o[6]]):h),l);if(!c)continue;c.deleteAttribute("aTint");let u=new Ft(c,l?s:n);u.name=a.n,u.position.set(o[2]/2,o[3]/4,o[4]/2),u.rotation.y=o[5]*Math.PI/2,t.add(u),e.push(c)}}let r=await new rs().parseAsync(t,{binary:!0});return e.forEach(o=>o.dispose()),r}async function cp(i){let e=i.g.clone();e.rotation.set(0,0,0),e.position.set(0,0,0);let t=new Ms({vertexColors:!0,roughness:.9}),n=["body","head","arm_left","arm_right","leg_left","leg_right"];return e.children.forEach((s,r)=>{s.name=n[r],s.geometry=s.geometry.clone(),s.geometry.deleteAttribute("aTint"),s.material=t}),new rs().parseAsync(e,{binary:!0})}function U(i,e={},...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e||{}))r==null||r===!1||(s.startsWith("on")?n.addEventListener(s.slice(2),r):s==="style"?n.style.cssText=r:s==="class"?n.className=r:s in n&&s!=="list"&&s!=="form"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.flat(9).filter(s=>s!=null&&s!==!1)),n}var $_={now:"M12 3v3M12 18v3M4.5 7.5l2 1.2M17.5 15.3l2 1.2M4.5 16.5l2-1.2M17.5 8.7l2-1.2M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z",people:"M9 11a3.2 3.2 0 100-6.4A3.2 3.2 0 009 11zM3 19.5c0-3.4 2.6-5.6 6-5.6s6 2.2 6 5.6M16 5a3 3 0 010 5.8M17.5 14.2c2.200.6 3.5 2.4 3.5 5.3",home:"M3.500 11.500L12 4l8.500 7.500M6 10v9.500h12V10M10 19.500V14h4v5.500",cal:"M4.500 6.500h15v13h-15zM4.500 10.500h15M8.500 4v4M15.500 4v4",you:"M12 11.500a3.800 3.800 0 100-7.600 3.800 3.800 0 000 7.600zM4.500 20c0-4 3.200-6.300 7.500-6.300s7.500 2.300 7.500 6.300",chat:"M4 5.500h16v10.500h-9l-4.500 3.800V16H4z",mic:"M12 14.500a3 3 0 003-3V7a3 3 0 00-6 0v4.500a3 3 0 003 3zM6.500 11.500a5.500 5.500 0 0011 0M12 17v3.500",smile:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM8.500 14c.8 1.300 2 2 3.500 2s2.700-.7 3.500-2M9 9.500v.5M15 9.500v.5",jump:"M12 19V6M6.500 11.500L12 6l5.500 5.500",x:"M6 6l12 12M18 6L6 18"},Bs=i=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");let t=document.createElementNS(e.namespaceURI,"path");return t.setAttribute("d",$_[i].replace("2.200.6","2.2 .6")),e.append(t),e},Be=i=>document.querySelector(i),zr=(i,e)=>{let t=Math.max(0,e-i);return t<90?"just now":t<5400?`${Math.round(t/60)} minutes ago`:t<129600?`${Math.round(t/3600)} hours ago`:`${Math.round(t/86400)} days ago`},fu=i=>new Intl.DateTimeFormat(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(i*1e3),On=(i,e,t=e+"s")=>`${i} ${i===1?e:t}`,hp;function St(i){let e=Be("#toast");e.textContent=i,e.hidden=!1,clearTimeout(hp),hp=setTimeout(()=>e.hidden=!0,3200+i.length*35)}async function kr(i,e="Copied."){try{await navigator.clipboard.writeText(i),St(e)}catch{Z_(i)}}function Z_(i){let e=U("textarea",{value:i,readOnly:!0,rows:3}),t=U("div",{class:"dialog plate"},U("p",{},"Copy this:"),e,U("button",{onclick:()=>t.remove()},"Close"));document.body.append(t),e.select()}function Ii(i,e,t){let n=U("div",{class:"dialog plate",role:"alertdialog"},U("p",{},i),U("div",{class:"row"},U("button",{onclick:()=>{n.remove(),t()}},e),U("button",{class:"quiet",onclick:()=>n.remove()},"Cancel")));document.body.append(n),n.querySelector("button").focus()}function Hr(i,e,t){let n=URL.createObjectURL(new Blob([e],{type:t})),s=U("a",{href:n,download:i});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}var wn=!!window.DuskgreenDemo,ee=new ec(Be("#view")),ei=Jd,z={people:new Map,echoes:[],friends:{f:[],asks:[],blocked:[]},events:[],board:{},runs:{today:[]},news:[],blooms:Array(8).fill(0),music:null,home:0,role:"",town:{},thirsty:[],in:!1,staff:{}},tn;try{tn=JSON.parse(rt.get("look"))}catch{}(!Array.isArray(tn)||tn.length!==10)&&(tn=zh());var J_=matchMedia("(prefers-reduced-motion:reduce)").matches,k={x:3,y:0,z:6,vy:0,yaw:2.6,an:0,ground:!0,av:new Us(tn,ee.body),sit:null,held:0};ee.scene.add(k.av.g);var wt={yaw:.35,pitch:.2,dist:7,d:7},qn=new Set,ri={x:0,y:0},nt=null,_i=null,ls=null,Gr=!1,qo=0,$o="",Xr=new URLSearchParams(location.hash.slice(1));qo=+Xr.get("visit")||0;$o=Xr.get("invite")||"";var Vn=null,du=Xr.get("travel");if(Xr.get("pass"))try{Vn=JSON.parse(rp(Xr.get("pass"))),typeof Vn.name=="string"&&Vn.name&&rt.set("name",Vn.name.slice(0,24)),Array.isArray(Vn.look)&&Vn.look.length===10&&(tn=Vn.look.map(i=>(i|0)&31),rt.set("look",JSON.stringify(tn)),k.av.setLook(tn))}catch{Vn=null}Xr.size&&!wn&&history.replaceState(null,"",location.pathname);var Re=new ic({hello(i){i.wall&&ee.loadWall(i.wall),z.rules=i.rules||"";let e=rt.get("rules")===z.rules;if(Be("#rules").hidden=!z.rules||e,Be("#rules p").textContent=z.rules,Be("#go").textContent=z.rules&&!e?"Agree and come in":"Come in",Gr)return Re.enter(Cp());Be("#townname").textContent=i.town,document.title=i.town,Be("#go").disabled=!1,Be("#here").textContent=wn?"A private copy of the town, running on this device. Nobody else can join this one.":i.here?`${On(i.here,"person is","people are")} here now.`:"The lamps are lit. You would be the first one here."},msg(i){let e=j_[i.t];e&&e(i)},bin(i){let e=i.getUint8(0);if(e===1){let t=i.getUint8(1)?new Set:null;for(let n=2;n+10<=i.byteLength;n+=10){let s=i.getUint16(n,!0),r=z.people.get(s);if(t?.add(s),!r)continue;let o=i.getInt16(n+2,!0)/50,a=i.getInt16(n+4,!0)/50,l=i.getInt16(n+6,!0)/50;r.av||(K_(r),r.x=o,r.y=a,r.z=l),Math.hypot(o-r.tx,l-r.tz)>12&&(r.x=o,r.y=a,r.z=l),r.tx=o,r.ty=a,r.tz=l,r.tyaw=i.getUint8(n+8)/256*6.28319,r.an=i.getUint8(n+9)}if(t)for(let n of z.people.values())n.av&&!t.has(n.id)&&hc(n)}else if(e===2){let t=i.getUint16(1,!0),n=z.people.get(t);n&&(n.talk=performance.now(),ei.hear(t,new Uint8Array(i.buffer,3)))}else e===3&&ee.ballTo.set(i.getInt16(1,!0)/50,i.getInt16(3,!0)/50,i.getInt16(5,!0)/50)},down(i,e){if(ei.on&&(ei.stop(),uc()),i==="invite")return Gr=!1,up(),Be("#codebox").hidden=!1,Be("#code").focus(),Be("#here").textContent=$o?"That invite code did not work.":"This town is for people with an invite.",$o="",Re.open();if(i&&!/restarting|full|keep up/.test(i)){Gr=!1,up(),Be("#here").textContent=i,Be("#go").disabled=!1,Be("#go").textContent="Come back in",Be("#rules").hidden=!0;return}Gr?St(i||(e?"Connection lost. Finding the way back\u2026":"Still trying to reach the town\u2026")):e||(Be("#here").textContent=i||"The town is not answering. Trying again\u2026"),Re.retry()}});rt.get("keep")&&(Be("#nm").required=!1,Be("#nm").placeholder="Leave empty to stay as you were");var Cp=()=>({keep:!!rt.get("keep")&&!Be("#nm").value.trim(),name:rt.get("name")||"",look:tn,invite:$o,at:qo,pass:Vn?{doc:Vn.doc,sig:Vn.sig}:null});function up(){z.in=!1,Be("#door").hidden=!1,Be("#hud").hidden=!0,ln(),yc()}Be("#nm").value=rt.get("keep")?"":rt.get("name")||"";Be("#enter").onsubmit=i=>{i.preventDefault(),oc();let e=Be("#nm").value.trim();if(!e&&!rt.get("keep"))return Be("#nm").focus();e&&rt.set("name",e),rt.set("look",JSON.stringify(tn)),Be("#codebox").hidden||($o=Be("#code").value.trim()),rt.set("rules",z.rules||""),Be("#rules").hidden=!0,Gr=!0,Be("#go").disabled=!0,document.activeElement?.blur(),Re.ws?.readyState===1&&Re.nonce?Re.enter(Cp()):Re.open()};var vu=i=>`${i.n}#${i.h.slice(0,4)}`;function K_(i){i.av||i.id===z.id||(i.av=new Us(i.l,ee.body),i.tag=Fs([vu(i)],{size:26,plate:!1,fg:i.r?"#ffd27a":"#fff"}),i.tag.position.y=i.av.h+.34,ee.scene.add(i.av.g,i.tag),i.x=i.tx??i.x,i.z=i.tz??i.z)}function hc(i){i.av&&(i.av.dispose(),i.av.g.removeFromParent(),i.tag.drop(),i.bub?.drop(),i.av=i.tag=i.bub=null)}function fp(i){let e=z.people.get(i.id);e&&hc(e);let t={id:i.id,h:i.h,n:i.n,l:i.l,r:i.r,home:i.home,x:i.x,y:i.y,z:i.z,tx:e?.tx??i.x,ty:e?.ty??i.y,tz:e?.tz??i.z,tyaw:e?.tyaw??0,an:0};z.people.set(i.id,t)}var Yr=()=>[...z.people.values()].filter(i=>i.id!==z.id),Gs=()=>Re.now()/1e3,j_={welcome(i){for(let n of z.people.values())hc(n);z.people.clear();for(let n of[...ee.homes.keys()])ee.dropHome(n,!0);ee.data.clear(),pc.clear(),Object.assign(z,{id:i.id,h:i.h,home:i.home,role:i.role,town:i.town,events:i.events||[],music:i.music,blooms:i.blooms,thirsty:i.thirsty||[],in:!0,vapid:i.vapid||"",quiet:i.quiet||0,noecho:i.noecho,staff:{reports:i.reports||[],bans:i.bans||{},invite:i.invite||""}}),ee.clockOff=Re.off/1e3,i.people.forEach(fp),i.homes.forEach(n=>ee.setHead(n));let e=z.people.get(i.id);if(Object.assign(k,{x:e.x,y:e.y,z:e.z,vy:0,sit:null}),k.sent="",rt.get("keep")&&(rt.set("keep",null),rt.set("name",e.n),tn=[...e.l],rt.set("look",JSON.stringify(tn)),k.av.setLook(tn)),!z.was&&(k.yaw=Math.PI,wt.yaw=0,wt.pitch=.22,qo)){let n=ee.homes.get(qo);n&&(k.yaw=n.r+Math.PI,wt.yaw=n.r)}Vn&&!i.apart&&/^https?:\/\//.test(Vn.home||"")&&rt.set("homeTown",new URL(Vn.home).origin+"/"),i.apart&&St("You already have a separate self in this town, so you came in as that one."),Vn=null,z.coins=i.coins,z.gates=i.gates||[],ee.setGates(z.gates),Re.send({t:"trade",a:"list"}),qo=0,ee.loadWall(i.wall),ee.setLanterns(i.lanterns),ee.ballTo.set(...i.ball),ee.ball.position.copy(ee.ballTo),z.score=i.score,tv(i.echoes||[]),Be("#door").hidden=!0,Be("#hud").hidden=!1,Be("#go").disabled=!1,Xo(),uc(),Vr(),dp(),ei.on&&Re.send({t:"hear",on:!0});let t=[...i.news||[],...(i.mail||[]).map(n=>({k:"dm",w:n.n,m:n.m,at:n.at,h:n.f}))];(i.mail||[]).forEach(n=>Vi("dm",n.n,n.m)),z.news.push(...t),z.was&&St("You are back."),z.was||(z.was=!0,i.new?Sv():gc(t.length),i.town.note&&Vi("sys","",i.town.note))},join(i){let e=!z.people.has(i.id);if(fp(i),i.id===z.id){z.role=i.r;return}e&&(Vi("sys","",`${i.n} is here.`),z.friends.f.some(t=>t.h===i.h)&&pu(1,`${i.n} is here`,"Your friend just came in.")),an("people"),Vr()},leave(i){let e=z.people.get(i.id);e&&(hc(e),z.people.delete(i.id),an("people"),Vr())},put(i){k.x=i.x,k.y=i.y,k.z=i.z,k.vy=0,k.sit=null,k.sent=""},say(i){let e=i.k==="dm"?i.h===z.h?`to ${ev(i.to)}`:`${i.n} (private)`:i.n;if(Vi(i.k,e,i.m+(i.later?"  (They will get this when they are next here.)":"")),i.h!==z.h&&(fn("chat"),i.k==="dm"&&pu(4,`${i.n} wrote to you`,"")),i.k==="dm")return;let t=i.id===z.id?k:z.people.get(i.id);t?.av&&(t.bub?.drop(),t.bub=Wd(i.m),t.bubT=performance.now()+4e3+i.m.length*60,ee.scene.add(t.bub))},alone(){z.toldAlone||(z.toldAlone=!0,Vi("sys","",Yr().length?"Nobody is close enough to hear that. Switch to \u201CTown\u201D to reach everyone.":"Nobody else is here yet, but notes, drawings and guestbooks will be found later."))},emote(i){(i.id===z.id?k:z.people.get(i.id))?.av?.emote(i.v)},home(i){ee.setHome(i),an("home"),an("visit")},hd(i){ee.setHead(i.h),an("people"),an("home"),Vr()},gone(i){ee.dropHome(i.id,!0),i.id===z.home&&(z.home=0)},claimed(i){z.home=i.id,k.yaw=ee.homes.get(i.id).r+Math.PI,wt.yaw=ee.homes.get(i.id).r,fn("good"),Jo(),!wn&&bu()?setTimeout(iv,1600):St("This is yours now. It costs nothing and it stays yours."),navigator.storage?.persist?.().catch(()=>{})},pc(i){let e=ee.data.get(i.id);if(!e)return;let t=e.p.findIndex(n=>n[0]===i.p[0]);i.a==="add"&&(e.p.push(i.p),nt&&i.by===z.id&&nt.placed(i.p,i.r)),i.a==="set"&&t>=0&&(e.p[t]=i.p),i.a==="del"&&t>=0&&(e.p.splice(t,1),delete e.plants[i.p[0]]),ee.dirty=!0,nt?.changed()},plant(i){let e=ee.data.get(i.id);e&&(i.p?e.plants[i.r]=i.p:delete e.plants[i.r],ee.dirty=!0)},book(i){let e=ee.data.get(i.id);e&&(e.book=i.b||[],an("visit"),an("home"))},blooms(i){z.blooms=i.b,fn("take")},music(i){if(i.id){let e=ee.data.get(i.id);e&&(e.music=i.music)}else z.music=i.music;oi==="music"&&yu()},draw(i){let e=[];Bp(i.pts,i.r,(t,n)=>e.push([t,n])),ee.drawWall(e,i.c),fc()},wall(i){ee.loadWall(i.wall),fc()},board(i){z.board=i,ee.board(i.q,i.n),an("board")},runs(i){z.runs=i,an("run")},events(i){z.events=i.e,an("events")},push(i){z.quiet=i.quiet,an("you")},bell(i){pu(2,`${i.title} is starting`,""),fn("bell"),Vi("sys","",`${i.title} is starting ${i.home?"at "+(ee.homes.get(i.home)?.n||"a home"):"on the green"}.`),St(`${i.title} is starting now.`)},friends(i){z.friends=i,rt.set("people",JSON.stringify([i.f.map(e=>e.h),i.blocked.map(e=>e.h)])),an("people"),dp(),Xo()},news(i){z.news.push(i.n),Vi("sys","",`${i.n.w} ${i.n.m}`),fn("chat"),Xo()},goal(i){z.score=i.s,ee.ball.position.set(-26,3,0),ee.ballTo.set(-26,3,0),Math.hypot(k.x+26,k.z)<40&&(fn("goal"),St(`Goal! ${i.s[0]} to ${i.s[1]}`))},run(i){i.a==="go"&&(ls={i:1,at:performance.now(),n:1},ee.lightLantern(1),fn("good"),_i=z.runs.best?.p?.length?{p:z.runs.best.p,at:performance.now(),av:new Us(z.runs.best.l||z.runs.best.look,ee.ghost)}:null,_i&&ee.scene.add(_i.av.g),ln(),St("Follow the bright lantern!")),i.a==="next"&&ls&&(ls.i=i.i,ee.lightLantern(i.i),fn("take")),(i.a==="done"||i.a==="over")&&(Q_(),i.a==="done"&&(fn("good"),St(`${(i.ms/1e3).toFixed(1)} seconds${i.best?". The best anyone has done!":"."}`)))},toast(i){St(i.m)},town(i){z.town.name=i.name,z.town.note=i.note,"rules"in i&&(i.rules&&i.rules!==z.rules&&Vi("sys","","House rules: "+i.rules.replace(/\n/g," ")),z.rules=i.rules||"",rt.set("rules",z.rules)),document.title=i.name,Vr(),i.note&&Vi("sys","",i.note)},gates(i){z.gates=i.g,ee.setGates(i.g),an("travel")},coins(i){z.coins=i.c,i.why&&(St(`${On(i.d,"candle")} ${i.why}.`),fn("take")),an("market")},market(i){z.market=i.list||[],z.own=i.own||[],z.coins=i.coins,rt.set("pocket",JSON.stringify(z.own.slice(0,40).map(e=>({doc:e.doc,sig:e.sig})))),an("market"),nt&&Hn(!0)},stamped(i){nt?.undo.push(["unstamp",i.ids])},staff(i){z.staff=i,z.role=i.role,Xo(),an("you")}};function Q_(){ls=null,ee.lightLantern(-1),_i&&(_i.av.dispose(),_i.av.g.removeFromParent(),_i=null)}var ev=i=>z.friends.f.find(e=>e.h===i)?.n||[...z.people.values()].find(e=>e.h===i)?.n||"someone";function tv(i){z.echoes.forEach(e=>{e.av&&(e.av.dispose(),e.av.g.removeFromParent(),e.tag.drop())}),z.echoes=i.map((e,t)=>({...e,off:t*7.3}))}function nv(i,e){let t=Yr().filter(r=>r.av&&Math.hypot(r.x-k.x,r.z-k.z)<60).length,n=Math.max(0,5-t),s=z.echoes.length?Math.floor(e/90)%z.echoes.length:0;z.echoes.forEach((r,o)=>{let a=(o-s+z.echoes.length)%z.echoes.length<n,l=r.p.length/2/2;if(!a){r.av&&(r.av.dispose(),r.av.g.removeFromParent(),r.tag.drop(),r.av=null);return}r.av||(r.av=new Us(r.look,ee.ghost),r.tag=Fs([r.n,zr(r.at,Gs())],{size:20,plate:!1,fg:"#e3dcf2"}),r.tag.material.opacity=.85,ee.scene.add(r.av.g,r.tag)),Ip(r.av,r.p,.5,(e+r.off)%(l+4),i),r.tag.position.set(r.av.g.position.x,r.av.h+.45,r.av.g.position.z),r.tag.visible=r.av.g.visible&&Math.hypot(r.av.g.position.x-k.x,r.av.g.position.z-k.z)<22})}function Ip(i,e,t,n,s){let r=e.length/2,o=n/t,a=Math.floor(o);if(i.g.visible=a<r-1,a>=r-1)return;let l=o-a,c=e[a*2]/50,u=e[a*2+1]/50,h=e[a*2+2]/50,d=e[a*2+3]/50,p=Math.hypot(h-c,d-u)/t;if(p>12){i.g.visible=!1;return}i.g.position.set(c+(h-c)*l,0,u+(d-u)*l),p>.2&&Pp(i.g.rotation,Math.atan2(h-c,d-u),s),i.step(s,p>4?2:p>.3?1:0)}var Pp=(i,e,t)=>{let n=(e-i.y)%6.28319;n>Math.PI&&(n-=6.28319),n<-Math.PI&&(n+=6.28319),i.y+=n*Math.min(1,t*11)},bu=()=>!wn&&!rt.get("homeTown")&&rt.get("keysaved")!==Os().slice(0,8);function Mu(){Hr("duskgreen-key.txt",`This is your key for ${z.town.name} (${location.origin}).

${Os()}

It is your whole account: your name, home, friends and everything you own.
To use it on another device: come in, open You, then "Use a saved key".
Anyone who has it can be you, so keep it private. Nobody can replace it if it is lost.
`,"text/plain"),rt.set("keysaved",Os().slice(0,8)),St("Saved. Keep that file somewhere private."),an("now"),an("you")}function iv(){let i=U("div",{class:"dialog plate",role:"alertdialog"},U("p",{},"This home is yours. Save your key so you cannot lose it."),U("p",{style:"font-weight:400"},"There is no password here. A key in this browser is what makes you you, and browsers sometimes clear their data. A saved copy gets you back in from anywhere."),U("div",{class:"row"},pe("Save my key",()=>{i.remove(),Mu()}),pe("Later",()=>i.remove(),"quiet")));document.body.append(i),i.querySelector("button").focus()}var Lp=()=>!wn&&z.vapid&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window,Dp=()=>Lp()&&Notification.permission==="granted"&&rt.get("push")===z.h;async function sv(){try{if(await Notification.requestPermission()!=="granted")return St("The browser did not allow notifications. You can change that in its site settings.");await navigator.serviceWorker.register("sw.js");let i=await navigator.serviceWorker.ready,e=Uint8Array.from(atob(z.vapid.replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),t=await i.pushManager.getSubscription(),n=t?.options?.applicationServerKey;t&&(!n||new Uint8Array(n).some((r,o)=>r!==e[o]))&&(await t.unsubscribe(),t=null),t||=await i.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:e});let s=t.toJSON();Re.send({t:"push",a:"on",doc:s.endpoint,k:s.keys.p256dh,sig:s.keys.auth}),rt.set("push",z.h),St("Done. You will hear about it, at most a few times a day.")}catch(i){St("This browser could not turn them on: "+i.message)}an("you")}async function rv(){rt.set("push",null);try{let i=await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();i&&(Re.send({t:"push",a:"off",doc:i.endpoint}),await i.unsubscribe())}catch{}St("Notifications are off."),an("you")}function pu(i,e,t){document.visibilityState==="visible"||!Dp()||z.quiet&i||navigator.serviceWorker.ready.then(n=>n.showNotification(e,{body:t,icon:"icon-192.png",tag:"k"+i+e})).catch(()=>{})}function ov(){if(wn)return null;let i=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;return Lp()?Dp()?[U("h3",{},"Notifications"),U("p",{class:"dim"},"On for this browser. Tell me about:"),U("div",{class:"seg"},...[["Friends",1],["Plans",2],["Messages",4]].map(([e,t])=>pe(e,()=>{z.quiet^=t,Re.send({t:"push",a:"set",v:z.quiet})},z.quiet&t?"":"on"))),U("p",{},pe("Turn off",rv,"quiet"))]:[U("h3",{},"Notifications"),U("p",{class:"dim"},"Hear about it when a friend arrives, a plan is about to start or someone leaves you a message, even with this page closed. A few a day at most."),pe("Turn on",sv)]:[U("h3",{},"Notifications"),U("p",{class:"dim"},isSecureContext?i?"On iPhone and iPad, add this page to your Home Screen first (Share, then Add to Home Screen) and open it from there.":"This browser does not support them.":"These need a secure address (https).")]}function Vi(i,e,t){let n=U("p",{class:i},e?U("b",{},e+" "):null,t),s=Be("#log");for(s.append(n);s.children.length>80;)s.firstChild.remove();setTimeout(()=>n.classList.add("old"),14e3),s.scrollTop=1e6}function dp(){let i=Be("#to"),e=i.value;i.replaceChildren(U("option",{value:"near"},"Nearby"),U("option",{value:"town"},"Town"),...z.friends.f.map(t=>U("option",{value:t.h},t.n+(t.on?"":" (away)")))),i.value=e,i.value||(i.value="near")}function mc(i){let e=Be("#say");e.hidden=!1,Be("#log").classList.add("open"),i&&(Be("#to").value=i),Be("#msg").focus()}function qr(){Be("#say").hidden=!0,Be("#log").classList.remove("open"),Be("#msg").blur()}Be("#say").onsubmit=i=>{i.preventDefault();let e=Be("#msg").value.trim(),t=Be("#to").value;if(!e)return qr();Re.send({t:"say",k:t==="near"||t==="town"?t:"dm",h:t,m:e}),Be("#msg").value="",matchMedia("(pointer:fine)").matches&&qr()};var oi="",Up=null,as=Be("#sheet");function En(i,e,t,n={}){let s=oi===i,r=s?as.lastChild.scrollTop:0;oi=i,Up=n.arg,as.className="plate"+(n.wide?" wide":""),as.replaceChildren(U("header",{},U("h2",{},e),U("button",{onclick:ln,"aria-label":"Close"},Bs("x"))),U("div",{},t)),as.hidden=!1,document.body.classList.add("busy"),as.lastChild.scrollTop=r,qr(),Su()}function ln(){oi="",as.hidden=!0,document.body.classList.remove("busy"),Su()}var av=()=>as.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);function an(i){oi!==i||av()||{people:Ru,now:()=>gc(),home:Jo,events:Iu,board:Pu,visit:()=>Cu(Up),run:Op,you:dc,market:Tu,travel:wu}[i]?.()}var lv=[["now","Now",()=>gc()],["people","People",()=>Ru()],["home","Home",()=>Jo()],["events","Plans",()=>Iu(),"cal"],["you","You",()=>dc()]];function Xo(){let i={now:z.news.length,people:z.friends.asks.length,you:z.role?z.staff.reports?.length:0};Be("#dock").replaceChildren(...lv.map(([e,t,n,s])=>U("button",{"data-id":e,onclick:()=>oi===e?ln():n()},Bs(s||e),t,i[e]?U("i",{},i[e]):null))),Su()}function Su(){for(let i of Be("#dock").children)i.classList.toggle("on",i.dataset.id===oi)}function uc(){Be("#tools").replaceChildren(...[U("button",{class:"round","aria-label":"Chat",title:"Chat (Enter)",onclick:()=>Be("#say").hidden?mc():qr()},Bs("chat")),U("button",{class:"round","aria-label":"Gestures",title:"Gestures",onclick:gv},Bs("smile")),wn?null:U("button",{class:"round"+(ei.on?" on":""),"aria-label":ei.on?"Turn voice off":"Turn voice on",title:"Voice",onclick:cv},Bs("mic"))].filter(Boolean))}async function cv(){if(ei.on)return ei.stop(),Re.send({t:"hear",on:!1}),St("Voice is off. Nobody hears you, and you hear nobody."),uc();try{await ei.start(i=>Re.up&&Re.raw(i)),Re.send({t:"hear",on:!0}),St("Voice is on. People close to you can hear you.")}catch(i){St(i.name==="NotAllowedError"?"The browser did not allow the microphone.":i.message)}uc()}Be("#place").onclick=()=>{let i=ee.homeAt(k.x,k.z);i&&i.id!==1?i.id===z.home?Jo():Cu(i.id):wu()};function Vr(){let i=z.in&&ee.homeAt(k.x,k.z),e=z.people.size;Be("#place").replaceChildren(i?i.n:z.town.name||"",U("small",{},e>1?`${e} people here`:"Just you for now"))}var Qn=i=>{Re.send({t:"go",...i}),innerWidth<700&&ln()},Mn=(i,e,...t)=>U("li",{},U("span",{},i,e?U("small",{},e):null),...t),pe=(i,e,t)=>U("button",{class:t,onclick:e},i);function wu(){En("travel","Go somewhere",[U("ul",{},...[["The green","The fire, and whoever is around it",{k:""}],["The drawing wall","Everyone shares one wall",{k:"wall"}],["The music table","Build a loop together",{k:"music"}],["The pitch","A ball and two goals",{k:"ball"}],["The lantern run","One lap, against the clock",{k:"run"}],["The stall","Objects people here have made",{k:"market"}],["The shared garden","Plant something and come back for it",{k:"home",id:1}],...z.home?[["Your home","",{k:"home",id:z.home}]]:[]].map(([i,e,t])=>Mn(i,e,pe("Go",()=>Qn(t))))),U("h3",{},"Other towns"),z.gates?.length||rt.get("homeTown")?U("ul",{},rt.get("homeTown")?Mn("Home",new URL(rt.get("homeTown")).host,pe("Go back",()=>location.href=rt.get("homeTown"))):null,...(z.gates||[]).map(i=>Mn(i.n,i.up?On(i.here,"person","people")+" there now":"Not answering",pe("Travel",()=>Eu(i.url))))):U("p",{class:"dim"},wn?"Gates open once the town runs on a real address. Each town has its own host, and you are the same person in all of them.":"The host can open gates to other towns. You are the same person on both sides.")])}function Eu(i){let e=rt.get("homeTown");if(e&&e!==location.origin+"/"){location.href=e+"#travel="+encodeURIComponent(i);return}let t=[[],[]];try{t=JSON.parse(rt.get("people"))||t}catch{}let n=ap(i,t[0],t[1]),s=n.count;Ii(`Travel to ${new URL(i).host}? You arrive as yourself, with your name, your look, ${s?On(s,"object")+" you own, ":""}and your friend and block lists. Your key stays here.`,"Travel",()=>location.href=n.link)}var mu=new Map;function gu(i){try{return JSON.parse(i.doc).p.map((e,t)=>[t,...e])}catch{return[]}}function xu(i){let e=i.filter(t=>!mu.has(t.id));return e.length&&zp(e.map(t=>gu(t))).forEach((t,n)=>mu.set(e[n].id,t)),i.map(t=>mu.get(t.id))}function Tu(){let i=z.market||[],e=z.own||[],t=xu(i),n=xu(e),s=o=>U("img",{src:o,alt:"",class:"pic"}),r=o=>o.price?On(o.price,"candle"):"Free";En("market","The stall",[U("p",{},U("b",{},`You have ${On(z.coins||0,"candle")}.`)),U("p",{class:"dim"},"You earn candles by taking part: watering, answering, running, turning up. They cannot be bought or cashed out."),U("h3",{},"For sale"),i.length?U("ul",{},...i.map((o,a)=>{let l=o.by===z.h,c=e.some(u=>u.id===o.id);return U("li",{},s(t[a]),U("span",{},o.n,U("small",{},`by ${o.mn}, ${r(o)}${o.sold?`, ${o.sold} sold`:""}`)),l?U("small",{},"Yours"):c?U("small",{},"You have it"):pe(o.price?"Buy":"Take",()=>{if(o.price>z.coins)return St(`That costs ${On(o.price,"candle")}.`);Re.send({t:"trade",a:"buy",id:o.id})}))})):U("p",{class:"dim"},"Nothing yet. Build something at home, choose Change, then \u201CMake an object\u201D, and it can be the first."),e.length?[U("h3",{},"What you own"),U("p",{class:"dim"},"Place these from the Mine tab while building. They come with you through gates."),U("ul",{},...e.map((o,a)=>U("li",{},s(n[a]),U("span",{},o.n,U("small",{},o.by===z.h?`Made by you, ${o.price<0?"not for sale":r(o)}`:`by ${o.mn}`)),o.by===z.h?pe("Price",()=>hv(o)):null,pe("Let go",()=>Ii(`Let go of ${o.n}? Copies already placed stay where they are.`,"Let go",()=>Re.send({t:"trade",a:"let",id:o.id})),"quiet"))))]:null])}function Au(i,e,t,n){let s=U("div",{class:"dialog plate"},U("p",{},i),...e,U("div",{class:"row",style:"margin-top:14px"},pe(t,()=>{n()!==!1&&s.remove()}),pe("Cancel",()=>s.remove(),"quiet")));document.body.append(s),s.querySelector("input")?.focus()}var Np=i=>U("input",{id:"pr",type:"number",min:0,max:999,value:i,placeholder:"Leave empty to keep it to yourself"});function hv(i){let e=Np(i.price<0?"":i.price);Au(`Candles for ${i.n}? Zero means free. Empty takes it off the stall.`,[e],"Set price",()=>{Re.send({t:"trade",a:"price",id:i.id,v:e.value===""?-1:+e.value|0})})}function gc(i){let e=[],t=Gs(),n=Yr(),s=(a,l,...c)=>e.push(Mn(a,l,...c)),r=z.friends.f.filter(a=>a.on);if(z.news.length){let a=z.news.splice(0);for(let l of a.slice(-12).reverse())s(`${l.w} ${l.k==="dm"?"wrote to you: ":""}${l.m}`,zr(l.at,t),l.k==="dm"?pe("Reply",()=>{ln(),mc(l.h)}):l.k==="friend"?pe("See",()=>Ru()):null);Xo()}let o=e.length?[U("h3",{},"Since you were last here"),U("ul",{},...e.splice(0))]:[];for(let a of z.events.filter(l=>l.when-t<86400).slice(0,2))s(a.title,a.when<t?"Happening now":fu(a.when),pe("Go",()=>Qn(a.home?{k:"home",id:a.home}:{k:""})));for(let a of r.slice(0,3))s(`${a.n} is here`,"Your friend",pe("Join them",()=>Qn({k:"friend",h:a.h})));if(n.length>r.length){let a=n.filter(l=>Math.hypot(l.tx,l.tz)<45).length;s(a?`${On(a,"person is","people are")} on the green`:`${On(n.length,"person is","people are")} around town`,"Say hello",pe("Go",()=>Qn({k:""})))}z.home&&bu()&&s("Save your key","It is the only way back in if this browser clears its data",pe("Save",Mu)),z.home||s("Take a free home","It comes furnished, and it stays yours",pe("Choose",Jo)),z.board.mine||s(z.board.q||"Today\u2019s question",z.board.n?`${On(z.board.n,"answer")} so far. Yours unlocks them.`:"Be the first to answer",pe("Answer",Pu)),z.thirsty.length&&s(z.thirsty[0]===1?"The shared garden is thirsty":`${ee.homes.get(z.thirsty[0])?.n||"A home"} has a thirsty plant`,"Watering makes it bloom sooner",pe("Go",()=>Qn({k:"home",id:z.thirsty[0]}))),z.runs.best?s(`Beat ${z.runs.best.n}\u2019s lantern run`,`${(z.runs.best.ms/1e3).toFixed(1)} seconds. You race their ghost.`,pe("Go",()=>Qn({k:"run"}))):s("Set the first lantern run","Whoever comes next races your ghost",pe("Go",()=>Qn({k:"run"}))),z.market?.length&&s("Look at the stall",`${On(z.market.length,"object")} made by people here. You have ${On(z.coins,"candle")}.`,pe("Look",Tu)),s("Add to the music table",z.music?.on?"It is playing now":"It is quiet at the moment",pe("Go",()=>Qn({k:"music"}))),s("Leave a drawing on the wall","Someone will see it, even if you miss each other",pe("Go",()=>Qn({k:"wall"}))),En("now","Right now",[...o,o.length?U("h3",{},"Things to do"):null,U("ul",{},...e.slice(0,7)),!n.length&&!wn?[U("h3",{},"It is quiet"),U("p",{class:"dim"},"Towns come alive when people pick a time. Send the link, or plan an evening."),U("div",{class:"row"},pe("Copy the link",()=>kr(xc())),pe("Plan something",Iu))]:null])}var xc=i=>location.origin+location.pathname+(i||z.role&&z.staff.invite?"#":"")+new URLSearchParams({...i?{visit:i}:{},...z.role&&z.staff.invite?{invite:z.staff.invite}:{}});function Ru(){let i=z.friends,e=new Set(i.f.map(n=>n.h)),t=Yr().sort((n,s)=>n.n.localeCompare(s.n));En("people","People",[i.asks.length?[U("h3",{},"Would like to be friends"),U("ul",{},...i.asks.map(n=>Mn(n.n,null,pe("Accept",()=>Re.send({t:"friend",a:"ask",h:n.h})),pe("No",()=>Re.send({t:"friend",a:"no",h:n.h}),"quiet"))))]:null,U("h3",{},"Here now"),t.length?U("ul",{},...t.map(n=>Mn(vu(n),n.r==="host"?"Host":n.r?"Helper":e.has(n.h)?"Friend":null,pe("More",()=>Zo(n.h))))):U("p",{class:"dim"},"Only you at the moment."),U("h3",{},"Friends"),i.f.length?U("ul",{},...i.f.map(n=>Mn(n.n,n.on?"Here now":"Last here "+zr(n.seen,Gs()),n.on?pe("Join",()=>Qn({k:"friend",h:n.h})):null,pe("More",()=>Zo(n.h),"quiet")))):U("p",{class:"dim"},"Tap someone, then \u201CBe friends\u201D. Friends can find each other, write privately and build together."),i.blocked.length?[U("h3",{},"Blocked"),U("ul",{},...i.blocked.map(n=>Mn(n.n,null,pe("Unblock",()=>Re.send({t:"block",h:n.h,on:!1}),"quiet"))))]:null,wn?null:U("p",{},pe("Copy a link to invite people",()=>kr(xc())))])}function Zo(i){let e=[...z.people.values()].find(o=>o.h===i),t=z.friends.f.find(o=>o.h===i),n=e?.n||t?.n||"Someone",s=e?.home||t?.home,r=ee.data.get(z.home);En("person",e?vu(e):n,[U("div",{class:"seg",style:"flex-direction:column"},t?pe("Write privately",()=>{ln(),mc(i)}):pe("Be friends",()=>Re.send({t:"friend",a:"ask",h:i})),t&&e?pe("Go to them",()=>Qn({k:"friend",h:i})):null,s&&ee.homes.has(s)?pe("Visit their home",()=>Qn({k:"home",id:s})):null,t&&z.home?pe(r?.b.some(o=>o.h===i)?"Stop them building at your place":"Let them build at your place",()=>{Re.send({t:"home",a:"builder",h:i,on:!r?.b.some(o=>o.h===i)}),St("Done.")}):null,t&&z.coins?pe("Give them candles",()=>{let o=U("input",{id:"gv",type:"number",min:1,max:z.coins,value:Math.min(5,z.coins)});Au(`How many? You have ${z.coins}.`,[o],"Give",()=>{Re.send({t:"trade",a:"give",h:i,v:+o.value|0})})}):null,t?pe("End the friendship",()=>Ii(`End your friendship with ${n}?`,"End it",()=>{Re.send({t:"friend",a:"drop",h:i}),ln()})):null),U("h3",{},"If something is wrong"),U("p",{class:"dim"},"Blocking works both ways and takes effect at once: you vanish from each other completely."),U("div",{class:"row"},pe("Block",()=>{Re.send({t:"block",h:i,on:!0}),ln(),St(`You and ${n} can no longer see or hear each other.`)},"bad"),pe("Report to the host",()=>uv(i,n),"quiet")),z.role&&i!==z.h?[U("h3",{},"Host"),U("div",{class:"seg"},pe("Mute 1 hour",()=>Re.send({t:"host",a:"mute",h:i,v:60})),pe("Unmute",()=>Re.send({t:"host",a:"mute",h:i,v:0})),pe("Send out",()=>Re.send({t:"host",a:"kick",h:i})),pe("Clear their marks",()=>Ii(`Remove everything ${n} drew and wrote?`,"Remove it",()=>Re.send({t:"host",a:"clean",h:i}))),pe("Ban",()=>Ii(`Ban ${n}? Their home is packed away and what they drew and wrote is removed.`,"Ban",()=>{Re.send({t:"host",a:"ban",h:i}),ln()})),z.role==="host"?pe(e?.r==="helper"?"Remove as helper":"Make a helper",()=>Re.send({t:"host",a:"role",h:i,on:e?.r!=="helper"})):null)]:null],{arg:i})}function uv(i,e){let t=U("textarea",{rows:3,maxLength:300,id:"why"});En("report",`Report ${e}`,[U("label",{htmlFor:"why"},"What happened?"),t,U("p",{class:"dim"},"The host also gets the last few messages said near you."),pe("Send report",()=>{Re.send({t:"report",h:i,m:t.value}),ln()})])}function Jo(){if(!z.home){let s=[["Cottage","Fireplace, sofa, red roof"],["Workshop","Desk with a computer, books, green roof"],["Studio","Your own music box, a table for friends"]];return En("home","Take a home",[U("p",{},"Pick one to start from. You can change every wall later. Homes are free, one each, and nobody can sell you a better spot."),U("ul",{},...s.map(([r,o],a)=>Mn(r,o,pe("This one",()=>Re.send({t:"claim",v:a})))))])}let i=ee.homes.get(z.home),e=ee.data.get(z.home);if(!i)return;let t=ee.homeAt(k.x,k.z)?.id===z.home,n=U("input",{value:i.n,maxLength:40,id:"hname",onchange:s=>Re.send({t:"home",a:"name",n:s.target.value})});En("home",i.n,[U("div",{class:"row"},t?pe("Build",Hp):pe("Go home",()=>Qn({k:"home",id:z.home})),wn?null:pe("Copy link to it",()=>kr(xc(z.home)),"quiet")),U("label",{htmlFor:"hname"},"Name on the gate"),n,U("label",{},"Who can come in"),U("div",{class:"seg"},...["Everyone","Friends","Only me"].map((s,r)=>pe(s,()=>Re.send({t:"home",a:"access",v:r}),i.a===r?"on":""))),U("h3",{},"Guestbook"),Fp(e,z.home,!0),e?.b.length?[U("h3",{},"Building with you"),U("ul",{},...e.b.map(s=>Mn(s.n,null,pe("Stop",()=>Re.send({t:"home",a:"builder",h:s.h,on:!1}),"quiet"))))]:null,U("h3",{},"Your home as a file"),U("p",{class:"dim"},"It belongs to you. Keep a copy, or bring it to another town."),U("div",{class:"row"},wn?pe("Copy it",()=>kr(pp(),"Your home is on the clipboard.")):pe("Save a copy",()=>Hr("my-duskgreen-home.json",pp(),"application/json")),pe("Load one",fv,"quiet")),wn?null:[U("p",{class:"dim"},"Or as a 3D model that Blender, Godot and most other tools open."),pe("Save as GLB",async()=>Hr("duskgreen-home.glb",await lp(ee.data.get(z.home).p),"model/gltf-binary"),"quiet")]]),e||Gp(z.home)}var pp=()=>JSON.stringify({duskgreen:1,name:ee.homes.get(z.home)?.n,pieces:(ee.data.get(z.home)?.p||[]).map(i=>i.slice(1))});function fv(){let i=U("input",{type:"file",accept:".json,application/json",onchange:async()=>{try{let e=JSON.parse(await i.files[0].text());if(!Array.isArray(e.pieces)||!e.pieces.every(t=>Array.isArray(t)&&t.length===6&&t.every(Number.isInteger)))throw 0;Ii(`Replace your home with this one (${On(e.pieces.length,"piece")})?`,"Replace",()=>Re.send({t:"import",ps:e.pieces.map(t=>[0,...t])}))}catch{St("That is not a saved Duskgreen home.")}}});i.click()}function Fp(i,e,t){let n=i?.book||[];return n.length?U("ul",{},...n.map((s,r)=>Mn(s.m,`${s.n}, ${zr(s.at,Gs())}${s.fl>=0?`, with a ${Nr[s.fl][0].toLowerCase()}`:""}`,t?pe("Remove",()=>Re.send({t:"home",a:"unbook",v:r}),"quiet"):null)).reverse()):U("p",{class:"dim"},t?"Nobody has written yet. A link to your home is the best way to change that.":"Nobody has written here yet.")}function Cu(i){let e=ee.homes.get(i),t=ee.data.get(i);if(!e)return ln();let n=-1,s=U("textarea",{rows:2,maxLength:240,id:"gb",placeholder:"I liked your\u2026"}),r=z.blooms.map((a,l)=>[a,l]).filter(([a])=>a),o=U("div",{class:"seg"},...r.map(([a,l])=>pe(`${Nr[l][0]} (${a})`,c=>{n=n===l?-1:l;for(let u of o.children)u.classList.toggle("on",u===c.target&&n===l)})));En("visit",e.n,[U("p",{class:"dim"},e.on?`${e.on}\u2019s home. ${e.in?"They are here now.":"Last here "+zr(e.seen,Gs())+"."}`:"An example to look around in."),U("label",{htmlFor:"gb"},"Leave a note for them"),s,r.length?[U("label",{},"Leave a flower with it"),o]:null,U("p",{},pe("Sign the guestbook",()=>{if(!s.value.trim())return s.focus();Re.send({t:"book",id:i,m:s.value,v:n}),s.value="",s.blur(),St("Signed. They will see it when they are next here.")})),U("h3",{},"Guestbook"),Fp(t,i)],{arg:i})}function Iu(){let i=new Date(Date.now()+864e5);i.setHours(20,0,0,0);let e=new Date(i-i.getTimezoneOffset()*6e4).toISOString().slice(0,16),t=U("input",{id:"evt",maxLength:80,placeholder:"Music table evening"}),n=U("input",{id:"evw",type:"datetime-local",value:e}),s=U("select",{id:"eva"},U("option",{value:""},"On the green"),z.home?U("option",{value:"1"},"At my place"):null);En("events","Plans",[U("p",{class:"dim"},"A place feels alive when people turn up together. Pick a time; a bell rings for everyone here when it starts."),z.events.length?U("ul",{},...z.events.map(r=>Mn(r.title,`${r.when<Gs()?"Happening now":fu(r.when)}, ${r.home?ee.homes.get(r.home)?.n||"a home":"on the green"}. ${On(r.going,"person","people")} going.`,pe(r.me?"Going":"I\u2019ll come",()=>Re.send({t:"event",a:"going",id:r.id,on:!r.me}),r.me?"on":""),wn?null:pe("To calendar",()=>dv(r),"quiet"),r.by===z.h||z.role?pe("Cancel",()=>Ii(`Call off \u201C${r.title}\u201D?`,"Call it off",()=>Re.send({t:"event",a:"del",id:r.id})),"quiet"):null))):U("p",{},"Nothing planned yet."),U("h3",{},"Plan something"),U("label",{htmlFor:"evt"},"What"),t,U("label",{htmlFor:"evw"},"When"),n,U("label",{htmlFor:"eva"},"Where"),s,U("p",{},pe("Add the plan",()=>{let r=new Date(n.value).getTime()/1e3;if(!t.value.trim())return t.focus();Re.send({t:"event",a:"add",m:t.value,w:Math.round(r)||0,on:!!s.value}),t.value="",document.activeElement.blur()}))])}function dv(i){let e=n=>new Date(n*1e3).toISOString().replace(/[-:]|\.\d+/g,""),t=n=>n.replace(/[\\;,]/g,s=>"\\"+s);Hr("duskgreen-plan.ics",["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Duskgreen//EN","BEGIN:VEVENT",`UID:${i.id}-${i.when}@${location.host}`,`DTSTAMP:${e(Date.now()/1e3)}`,`DTSTART:${e(i.when)}`,`DTEND:${e(i.when+5400)}`,`SUMMARY:${t(i.title)}`,`DESCRIPTION:${t(xc(i.home))}`,"END:VEVENT","END:VCALENDAR",""].join(`\r
`),"text/calendar")}function Pu(){let i=z.board,e=U("textarea",{rows:2,maxLength:200,id:"ans",value:i.mine||""});En("board",i.q||"Today\u2019s question",[U("label",{htmlFor:"ans"},i.mine?"Your answer":"Answer to see what everyone else said"),e,U("p",{},pe(i.mine?"Change it":"Pin it up",()=>{if(!e.value.trim())return e.focus();Re.send({t:"answer",m:e.value}),e.blur()})),i.answers?[U("h3",{},"Today"),U("ul",{},...i.answers.map(t=>Mn(t.m,t.n)))]:U("p",{class:"dim"},`${On(i.n||0,"answer")} so far.`),i.ya?.length?[U("h3",{},`Last time: ${i.yq}`),U("ul",{},...i.ya.map(t=>Mn(t.m,t.n)))]:null])}function Op(){let i=z.runs;En("run","Lantern run",[U("p",{},"One lap of the green, lantern to lantern. You race the ghost of the best run so far."),U("p",{},pe("Start",()=>{Re.send({t:"run"})})),i.best?U("p",{},`Best ever: ${i.best.n}, ${(i.best.ms/1e3).toFixed(1)} s`):null,U("h3",{},"Today"),i.today.length?U("ul",{},...i.today.map((e,t)=>Mn(`${t+1}. ${e.n}`,null,U("b",{},(e.ms/1e3).toFixed(1)+" s")))):U("p",{class:"dim"},"Nobody has run today.")])}var os={c:10,r:1},Pi=null;function fc(){Pi?.isConnected&&Pi.getContext("2d").drawImage(ee.wallCv,0,0)}function pv(){Pi=U("canvas",{id:"draw",width:192,height:96,"aria-label":"Drawing wall"});let i=null,e=[],t=0,n=l=>{let c=Pi.getBoundingClientRect();return[Math.max(0,Math.min(191,Math.floor((l.clientX-c.left)/c.width*192))),Math.max(0,Math.min(95,Math.floor((l.clientY-c.top)/c.height*96)))]},s=()=>{e.length>=2&&(Re.send({t:"draw",c:os.c,r:os.r,pts:e}),e=e.slice(-2),i||(e=[]))};Pi.onpointerdown=l=>{Pi.setPointerCapture(l.pointerId),i=n(l),e=[...i],r(i),s(),clearInterval(t),t=setInterval(()=>e.length>2&&s(),90)};let r=l=>{let c=[];Bp(l,os.r,(u,h)=>c.push([u,h])),ee.drawWall(c,os.c),fc()};Pi.onpointermove=l=>{if(!i)return;let c=n(l);c[0]===i[0]&&c[1]===i[1]||(r([...i,...c]),i=c,e.push(...c),e.length>=100&&s())},Pi.onpointerup=Pi.onpointercancel=()=>{clearInterval(t),e.length>2&&s(),i=null,e=[]};let o=U("div",{class:"sw"},...Vo.map((l,c)=>U("button",{style:`background:${l}`,"aria-label":`Colour ${c+1}`,class:c===os.c?"on":"",onclick:u=>{os.c=c;for(let h of o.children)h.classList.toggle("on",h===u.target)}}))),a=U("div",{class:"seg"},...["Fine","Medium","Broad","Huge"].map((l,c)=>pe(l,u=>{os.r=[0,1,3,6][c];for(let h of a.children)h.classList.toggle("on",h===u.target)},[0,1,3,6][c]===os.r?"on":"")));En("draw","The drawing wall",[Pi,U("p",{},o),a,U("p",{class:"dim"},"One wall, shared by everyone, kept between visits.")],{wide:!0}),fc()}function Bp(i,e,t){let n=(o,a)=>{for(let l=-e;l<=e;l++)for(let c=-e;c<=e;c++)c*c+l*l<=e*e+(e>>1)&&o+c>=0&&o+c<192&&a+l>=0&&a+l<96&&t(o+c,a+l)},[s,r]=i;n(s,r);for(let o=2;o+1<i.length;o+=2){let a=i[o],l=i[o+1],c=Math.abs(a-s),u=-Math.abs(l-r),h=a<s?-1:1,d=l<r?-1:1,p=c+u;for(;s!==a||r!==l;){let x=2*p;x>=u&&(p+=u,s+=h),x<=c&&(p+=c,r+=d),n(s,r)}}}var si={id:0,tr:3},Yn=null,mp=-1,Yo=i=>i?ee.data.get(i)?.music:z.music;function gp(i){si.id=i;let e=Yo(i);if(!e)return;Yn=U("div",{id:"seq"});let t=null,n=o=>{let a=document.elementFromPoint(o.clientX,o.clientY);return a?.dataset?.s&&Yn.contains(a)?a:null},s=o=>{let a=+o.dataset.s,l=+o.dataset.v,c=Yo(i);!!(c.g[si.tr][a]>>l&1)!==t&&(c.g[si.tr][a]^=1<<l,o.classList.toggle("on",t),t&&Yh(si.tr,l),Re.send({t:"music",id:i,a:"note",c:si.tr,r:a,v:l,on:t}))};Yn.onpointerdown=o=>{let a=n(o);a&&(Yn.setPointerCapture(o.pointerId),t=!a.classList.contains("on"),s(a))},Yn.onpointermove=o=>{if(t===null)return;let a=n(o);a&&s(a)},Yn.onpointerup=Yn.onpointercancel=()=>t=null;for(let o=7;o>=0;o--)for(let a=0;a<16;a++)Yn.append(U("b",{"data-s":a,"data-v":o,class:a%4?"":"q"}));let r=U("div",{class:"seg"},...qh.map((o,a)=>pe(o.n,l=>{si.tr=a;for(let c of r.children)c.classList.toggle("on",c===l.target);yu()},a===si.tr?"on":"")));En("music",i?"Music box":"Music table",[r,U("p",{},Yn),U("div",{class:"row"},pe(e.on?"Stop":"Play",o=>{let a=!Yo(i).on;Re.send({t:"music",id:i,a:"on",on:a}),o.target.textContent=a?"Stop":"Play"}),U("input",{type:"range",min:50,max:180,value:e.bpm,"aria-label":"Speed",onchange:o=>{Re.send({t:"music",id:i,a:"bpm",v:+o.target.value}),o.target.blur()}}),pe("Clear",()=>Re.send({t:"music",id:i,a:"clear",c:si.tr}),"quiet")),U("p",{class:"dim"},i?"Plays for anyone who stops by.":"Everyone at the table edits the same loop, and it is still here tomorrow. Every note fits, so you cannot get it wrong.")],{wide:!0}),yu()}function yu(){let i=Yo(si.id);if(!(!Yn?.isConnected||!i)){Yn.style.setProperty("--c",qh[si.tr].c);for(let e of Yn.children)e.classList.toggle("on",!!(i.g[si.tr][e.dataset.s]>>e.dataset.v&1))}}var mv=["Wave","Laugh","Clap","Cheer","Nod","Shake head","Bow","Open arms"];function gv(){if(oi==="emote")return ln();En("emote","Gestures",[U("div",{class:"seg"},...mv.map((i,e)=>pe(i,()=>{Re.send({t:"emote",v:e}),innerWidth<700&&ln()}))),U("p",{}),U("div",{class:"seg"},pe("Dance",()=>{k.pose=5,ln()}),pe("Sit",()=>{k.pose=4,ln()}),pe("Lie down",()=>{k.pose=6,ln()}))])}function dc(){let i=U("input",{id:"yn",value:rt.get("name")||"",maxLength:24,onchange:r=>{r.target.value.trim()&&(rt.set("name",r.target.value.trim()),e())}}),e=()=>{rt.set("look",JSON.stringify(tn)),k.av.setLook(tn),clearTimeout(e.t),e.t=setTimeout(()=>Re.send({t:"look",n:rt.get("name"),look:tn}),350)},t=ss.map((r,o)=>r.of[0][0]==="#"?[U("label",{},r.n),U("div",{class:"sw"},...r.of.map((a,l)=>U("button",{style:`background:${a}`,"aria-label":`${r.n} ${l+1}`,class:tn[o]===l?"on":"",onclick:c=>{tn[o]=l;for(let u of c.target.parentNode.children)u.classList.toggle("on",u===c.target);e()}})))]:U("div",{class:"pickrow"},U("button",{"aria-label":`Previous ${r.n}`,onclick:a=>n(a,o,-1)},"\u2039"),U("span",{},U("b",{},r.n),U("br"),U("span",{},r.of[tn[o]])),U("button",{"aria-label":`Next ${r.n}`,onclick:a=>n(a,o,1)},"\u203A"))),n=(r,o,a)=>{let l=ss[o].of.length;tn[o]=(tn[o]+a+l)%l,r.target.parentNode.querySelector("span span").textContent=ss[o].of[tn[o]],e()},s=(...r)=>r;wt.face=!0,En("you","You",[U("label",{htmlFor:"yn"},"Name"),i,U("p",{class:"dim"},`Shown as ${rt.get("name")}#${(z.h||"").slice(0,4)}. The part after # comes from your key, so nobody can pretend to be you.`),U("h3",{},"Look"),pe("Surprise me",()=>{tn=zh(),e(),dc()}),...t.flat(),wn?null:U("p",{},pe("Save my avatar as GLB",async()=>Hr("duskgreen-avatar.glb",await cp(k.av),"model/gltf-binary"),"quiet")),z.vr?[U("h3",{},"Headset"),U("p",{class:"dim"},"Left stick walks, right stick turns, trigger uses things, A jumps."),pe("Enter in VR",Dv)]:null,U("h3",{},"Sound"),U("input",{type:"range",min:0,max:100,value:rc.vol*100,"aria-label":"Volume",oninput:r=>{Xh(r.target.value/100),rt.set("vol",r.target.value)}}),ov(),U("h3",{},"Echoes"),U("p",{class:"dim"},"After you leave, others may see a faint, labelled replay of your last walk on the green. Never inside homes."),U("div",{class:"seg"},...["Leave one","Leave none"].map((r,o)=>pe(r,()=>{z.noecho=!!o,Re.send({t:"echo",on:!o}),dc()},!!z.noecho==!!o?"on":""))),wn?null:s(U("h3",{},"Your key"),U("p",{class:"dim"},"This is your whole account. Save it to use the same you on another device, and never show it to anyone."),bu()?U("p",{},U("b",{},"You have not saved a copy yet.")):null,U("div",{class:"row",style:"flex-wrap:wrap"},pe("Save my key",Mu),pe("Copy it",()=>{kr(Os(),"Copied. Keep it somewhere private."),rt.set("keysaved",Os().slice(0,8))},"quiet"),pe("Use a saved key",()=>{let r=U("input",{id:"ky",autocomplete:"off"}),o=U("div",{class:"dialog plate"},U("p",{},"Paste your saved key, or open the file. It replaces the one on this device."),r,U("input",{type:"file",accept:".txt,text/plain","aria-label":"Key file",style:"margin-top:8px",onchange:async a=>{r.value=(await a.target.files[0]?.text())?.match(/([0-9a-f]{8}-){7}[0-9a-f]{8}/i)?.[0]||"",r.value||St("There is no key in that file.")}}),U("div",{class:"row",style:"margin-top:12px"},pe("Use it",()=>{qd(r.value)?(rt.set("keysaved",Os().slice(0,8)),rt.set("homeTown",null),rt.set("keep","1"),location.reload()):St("That is not a whole key.")}),pe("Cancel",()=>o.remove(),"quiet")));document.body.append(o),r.focus()},"quiet"))),U("h3",{},"Leave for good"),pe("Delete everything I left here",()=>Ii("Delete your home, notes, drawings, friends and name from this town? This cannot be undone.","Delete it all",()=>Re.send({t:"forget",m:"forget me"})),"quiet"),wn?null:xv()])}function xv(){if(!z.role){let r=U("input",{id:"hc",autocomplete:"off",placeholder:"Host code"});return[U("h3",{},"Do you run this town?"),U("div",{class:"row"},r,pe("Become host",()=>{Re.send({t:"host",a:"claim",m:r.value.trim()}),r.blur()}))]}let i=z.staff,e=U("input",{id:"tn",value:z.town.name,maxLength:40}),t=U("input",{id:"tt",value:z.town.note||"",maxLength:200}),n=U("textarea",{id:"ru",rows:5,maxLength:800,value:z.rules||"",placeholder:`Be kind.
No advertising.`}),s=U("input",{id:"iv",value:i.invite||"",maxLength:40,placeholder:"Empty means anyone can come in"});return[U("h3",{},z.role==="host"?"You are the host":"You are a helper"),i.reports?.length?U("ul",{},...i.reports.map(r=>Mn(`${r.by} about ${r.name}: ${r.why||"no details"}`,r.lines?.join(`
`),pe("Person",()=>Zo(r.about),"quiet"),pe("Done",()=>Re.send({t:"host",a:"done",id:r.id}))))):U("p",{class:"dim"},"No reports."),z.role==="host"?[U("label",{htmlFor:"tn"},"Town name"),e,U("label",{htmlFor:"tt"},"Note everyone sees on arrival"),t,U("p",{},pe("Save",()=>{Re.send({t:"host",a:"name",n:e.value,m:t.value}),St("Saved.")})),U("label",{htmlFor:"ru"},"House rules, shown before anyone comes in"),n,U("p",{},pe("Save rules",()=>{Re.send({t:"host",a:"rules",m:n.value}),St("Saved. Everyone sees them the next time they come in.")})),U("label",{htmlFor:"iv"},"Invite code"),s,U("p",{},pe("Set code",()=>{Re.send({t:"host",a:"invite",m:s.value}),s.blur(),St(s.value?"Newcomers now need that code. Links you copy include it.":"Anyone can come in.")}))]:null,z.role==="host"?(()=>{let r=U("input",{id:"gu",placeholder:"https://town.example.org",autocomplete:"off"});return[U("h3",{},"Gates to other towns"),z.gates?.length?U("ul",{},...z.gates.map(o=>Mn(o.n,o.url,pe("Close",()=>{Re.send({t:"host",a:"ungate",m:o.url})},"quiet")))):null,r,U("p",{},pe("Open a gate",()=>{Re.send({t:"host",a:"gate",m:r.value}),r.blur()}))]})():null,pe("Wipe the drawing wall",()=>Ii("Wipe the whole wall?","Wipe it",()=>Re.send({t:"host",a:"wipe"})),"quiet"),Object.keys(i.bans||{}).length?[U("h3",{},"Banned"),U("ul",{},...Object.entries(i.bans).map(([r,o])=>Mn(o.name,null,pe("Unban",()=>Re.send({t:"host",a:"unban",h:r}),"quiet"))))]:null]}var yv=null,_v=()=>yv??=zp(kt.map((i,e)=>[[0,e,0,0,0,0,5]]));function zp(i){let e=document.createElement("canvas");e.width=e.height=92;let t=new Lr({canvas:e,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),n=new Ti,s=new vn(30,1,.1,50);n.add(new ws("#fff","#8a90b0",2.6));let r=new Es("#fff",2);r.position.set(3,5,4),n.add(r);let o=new ji({vertexColors:!0}),a=new Un({color:"#ffd27a"}),l=i.map(c=>{let u=kp(c,o,a);n.add(u);let h=new zn().setFromObject(u),d=h.getCenter(new G),p=h.getSize(new G).length()*1.75+.3;s.position.set(d.x+p*.5,d.y+p*.42,d.z+p*.76),s.lookAt(d),t.render(n,s);let x=e.toDataURL();return u.traverse(_=>_.geometry?.dispose()),u.removeFromParent(),x});return t.dispose(),t.forceContextLoss(),l}function kp(i,e,t){let n=new mn;for(let s of i){let r=kt[s[1]];if(r)for(let o of[!1,!0]){let a=on(r.p.map(c=>c[7]==="t"?c.with(7,is[s[6]]||is[0]):c),o);if(!a)continue;let l=new Ft(a,o?t:e);l.position.set(s[2]/2,s[3]/4,s[4]/2),l.rotation.y=s[5]*Math.PI/2,n.add(l)}}return n}function Hp(){let i=ee.homeAt(k.x,k.z),e=i&&ee.data.get(i.id);if(!e||!(i.id===z.home||e.b.some(a=>a.h===z.h)))return St("Stand inside a home you can build in.");ln(),document.body.classList.add("building"),k.pose=0,k.sit=null;let t=new mn,n=new Un({color:"#ffd27a",transparent:!0,opacity:.5,depthTest:!0}),s=new _o(new wo(new Ei(1,1,1)),new vr({color:"#fff3a8",depthTest:!1}));s.renderOrder=9,s.visible=!1,ee.scene.add(t,s);let r=nt={h:i,d:e,kind:16,col:17,rot:0,cat:"Rooms",at:null,lift:0,free:!1,sel:null,undo:[],mk:null,many:null,g:t,sm:s,mesh(){if(t.traverse(a=>a.geometry?.dispose()),t.clear(),this.mk){t.add(kp(gu(this.mk),n,n)),this.mkS=gu(this.mk).some(a=>kt[a[1]]?.s)?3:0;return}if(this.kind!==null)for(let a of[!1,!0]){let l=on(kt[this.kind].p,a);l&&t.add(new Ft(l,n))}},aim(a){let l=ee.pick(i,a,this.lift),c=this.mk?{s:this.mkS}:kt[this.kind];if(!l||!c)return;let u=c.s,h=l.piece&&(l.piece.top||u)&&(!l.ground||l.piece.t<l.ground.t)?l.piece:null,d=h||l.ground;if(!d)return;let p=d.x*2,x=d.z*2,_=Math.max(0,Math.round((h?u===2&&kt[h.piece[1]].s===1?h.piece[3]/4:h.top?h.y:h.piece[3]/4:this.lift)*4)+(h&&this.nudge||0)),g=(m,C)=>Math.round((m-C)/4)*4+C;u===1&&!this.free?(p=g(p,2),x=g(x,0)):u===2&&!this.free?this.rot&1?(p=g(p,0),x=g(x,0)):(p=g(p,2),x=g(x,2)):u===3&&!this.free?(p=g(p,0),x=g(x,0)):(p=Math.round(p),x=Math.round(x)),!(Math.abs(p)>20||Math.abs(x)>20||_>60)&&(this.at=[p,_,x],this.pos())},pos(){if(!this.at||this.kind===null&&!this.mk){t.visible=!1;return}let[a,l]=ee.toWorld(i,this.at[0]/2,this.at[2]/2);t.visible=!0,t.position.set(a,this.at[1]/4+.01,l),t.rotation.y=i.r+this.rot*Math.PI/2,t.scale.setScalar(1.01)},put(){if(!this.at||this.kind===null&&!this.mk)return St("Point at the ground first.");if(this.mk)return Re.send({t:"stamp",id:i.id,v:this.mk.id,p:[0,0,...this.at,this.rot,0]}),fn("place");if(e.p.length>=500)return St("This home is full at 500 pieces.");Re.send({t:"piece",id:i.id,a:"add",p:[0,this.kind,this.at[0],this.at[1],this.at[2],this.rot,this.col],r:1}),fn("place")},placed(a,l){l===1&&this.undo.push(["del",a]),l===2&&this.undo.forEach(c=>{c[1].tmp===a.slice(1).join()&&(c[1]=a)})},pickAt(a){let l=ee.pick(i,a,0),c=l?.piece?l.piece.piece[0]:null;if(this.many){c&&(this.many.has(c)?this.many.delete(c):this.many.add(c)),this.lines(),Hn(!0);return}this.sel=c,this.changed()},lines(){this.ml?.forEach(a=>a.removeFromParent()),this.ml=[...this.many||[]].map(a=>{let l=e.p.find(u=>u[0]===a);if(!l)return null;let c=s.clone();return c.visible=!0,o(c,l),ee.scene.add(c),c}).filter(Boolean)},object(){let a=[...this.many].map(g=>e.p.find(m=>m[0]===g)).filter(Boolean);if(!a.length)return St("Tap the pieces that belong to it first.");if(a.length>100)return St("An object can have up to 100 pieces.");let l=g=>(Math.min(...a.map(m=>m[g]))+Math.max(...a.map(m=>m[g])))/2,c=a.some(g=>kt[g[1]].s),u=c?4:1,h=Math.round(l(2)/u)*u,d=Math.round(l(4)/u)*u,p=Math.min(...a.map(g=>g[3])),x=U("input",{id:"mn",maxLength:40,placeholder:"What is it called?"}),_=Np("");Au("Make this one object. You sign it, so everyone can see it is your work.",[x,U("label",{htmlFor:"pr",style:"display:block;margin:12px 0 5px"},"Price in candles"),_],"Make it",()=>{if(!x.value.trim())return x.focus(),!1;Re.send({t:"make",...op(x.value.trim(),rt.get("name")||"",a.map(g=>[g[1],g[2]-h,g[3]-p,g[4]-d,g[5],g[6]])),v:_.value===""?-1:+_.value|0}),this.many=null,this.lines(),Hn(!0)})},get piece(){return this.sel&&e.p.find(a=>a[0]===this.sel)},edit(a){let l=this.piece;if(!l)return;let c=[...l];a(c),!(Math.abs(c[2])>20||Math.abs(c[4])>20||c[3]<0||c[3]>60)&&(this.undo.push(["set",l]),Re.send({t:"piece",id:i.id,a:"set",p:c}),fn("place"))},del(){let a=this.piece;a&&(this.undo.push(["add",a]),Re.send({t:"piece",id:i.id,a:"del",p:a}),this.sel=null,fn("take"),this.changed())},back(){let a=this.undo.pop();if(!a)return St("Nothing to undo.");if(a[0]==="unstamp")return Re.send({t:"unstamp",id:i.id,pts:a[1]}),fn("take");Re.send({t:"piece",id:i.id,a:a[0],p:a[1],r:0}),fn("take")},changed(){let a=this.piece;s.visible=!!a,a&&o(s,a),Hn()}};function o(a,l){let c=Ur(l,[kt[l[1]].box])[0],[u,h]=ee.toWorld(i,(c[0]+c[3])/2,(c[2]+c[5])/2);a.position.set(u,(c[1]+c[4])/2,h),a.rotation.y=i.r,a.scale.set(c[3]-c[0]+.06,c[4]-c[1]+.06,c[5]-c[2]+.06)}k.av.g.visible=!0,r.mesh(),ee.dirty=!0,wt.dist=Math.max(wt.dist,9),wt.pitch=Math.max(wt.pitch,.55),Be("#build").hidden=!1,Hn(!0),St(matchMedia("(pointer:coarse)").matches?"Tap where it should go, then Place.":"Click to place. R turns it. Right-drag or arrows look around.")}function yc(){nt&&(nt.g.traverse(i=>i.geometry?.dispose()),nt.g.removeFromParent(),nt.many=null,nt.lines(),nt.sm.geometry.dispose(),nt.sm.removeFromParent(),nt=null,Be("#build").hidden=!0,document.body.classList.remove("building"))}var xp="";function Hn(i){let e=nt;if(!e)return;let t=[e.cat,e.kind,e.col,e.sel,e.lift,e.free,e.d.p.length,e.piece?.join()].join("|");if(t===xp&&!i)return;xp=t;let n=_v(),s=["Build","Rooms","Outside","Fun"],r=Be("#build .bin")?.scrollLeft||0,o=Be("#build .sw")?.scrollLeft||0,a=e.piece;Be("#build").replaceChildren(U("div",{class:"cats"},...s.map(c=>pe(c,()=>{e.cat=c,e.sel=null,e.mk=null,e.many=null,e.lines(),e.kind=kt.findIndex(u=>u.g===c),e.mesh(),e.pos(),e.changed(),Hn(!0),Be("#build .bin").scrollLeft=0},e.kind!==null&&e.cat===c?"on":"")),z.own?.length?pe("Mine",()=>{e.cat="Mine",e.kind=null,e.sel=null,e.many=null,e.lines(),e.mk=z.own[0],e.mesh(),e.pos(),e.changed(),Hn(!0)},e.mk?"on":""):null,pe("Change",()=>{e.cat="Change",e.mk=null,e.kind=null,e.mesh(),e.pos(),Hn(!0)},e.kind===null&&!e.mk?"on":""),pe("Done",yc)),e.mk?U("div",{class:"bin"},...z.own.map((c,u)=>U("button",{class:c.id===e.mk.id?"on":"",onclick:()=>{e.mk=c,e.mesh(),e.pos(),Hn(!0)}},U("img",{src:xu(z.own)[u],alt:""}),c.n))):e.many?U("p",{style:"margin:6px 2px"},`Tap every piece that belongs to it. ${e.many.size} chosen.`):e.kind!==null?U("div",{class:"bin"},...kt.map((c,u)=>c.g===e.cat?U("button",{class:u===e.kind?"on":"",onclick:()=>{e.kind=u,e.mesh(),e.pos(),Hn()}},U("img",{src:n[u],alt:""}),c.n):null)):U("p",{style:"margin:6px 2px"},a?`${kt[a[1]].n} selected.`:"Tap a piece to move, paint or remove it."),U("div",{class:"sw"},...is.map((c,u)=>U("button",{style:`background:${c}`,"aria-label":`Paint ${u+1}`,class:(a?a[6]:e.col)===u?"on":"",onclick:()=>{e.col=u,a&&e.edit(h=>h[6]=u),Hn()}}))),e.many?U("div",{class:"acts"},pe("Make it one object",()=>e.object(),"on"),pe("Cancel",()=>{e.many=null,e.lines(),Hn(!0)})):e.kind!==null||e.mk?U("div",{class:"acts"},pe("Place",()=>e.put(),"on"),pe("Turn",()=>{e.rot=(e.rot+1)%4,e.pos()}),pe("Down",()=>{e.at&&(e.at[1]=Math.max(0,e.at[1]-1),e.lift=e.at[1]/4,e.pos())}),pe("Up",()=>{e.at&&(e.at[1]++,e.lift=e.at[1]/4,e.pos())}),pe(e.free?"Free":"Snaps",()=>{e.free=!e.free,Hn()}),pe("Undo",()=>e.back()),U("span",{style:"padding:10px 4px;font-size:14px"},`${e.d.p.length} of 500`)):U("div",{class:"acts"},...a?[pe("Remove",()=>e.del(),"bad"),pe("Turn",()=>e.edit(c=>c[5]=(c[5]+1)%4)),pe("Left",()=>lc(-1,0)),pe("Right",()=>lc(1,0)),pe("Away",()=>lc(0,-1)),pe("Closer",()=>lc(0,1)),pe("Up",()=>e.edit(c=>c[3]++)),pe("Down",()=>e.edit(c=>c[3]--)),pe("Another",()=>{e.kind=a[1],e.col=a[6],e.rot=a[5],e.cat=kt[a[1]].g,e.sel=null,e.mesh(),e.pos(),e.changed(),Hn(!0)})]:[],pe("Undo",()=>e.back()),pe("Make an object",()=>{e.sel=null,e.changed(),e.many=new Set,Hn(!0)})));let l=Be("#build .bin");l&&(l.scrollLeft=r),Be("#build .sw").scrollLeft=o}function lc(i,e){let t=wt.yaw-nt.h.r,n=Math.round(t/(Math.PI/2)),s=Math.round(Math.cos(n*Math.PI/2)),r=Math.round(Math.sin(n*Math.PI/2));nt.edit(o=>{o[2]+=i*s+e*r,o[4]+=-i*r+e*s})}var yi=null;function vv(){let i=(n,s,r)=>Math.hypot(k.x-n,k.z-s)<r;if(k.sit||k.pose)return{n:"Get up",f:()=>{k.sit=null,k.pose=0}};if(ls)return null;if(i(ee.ball.position.x,ee.ball.position.z,2.1))return{n:"Kick",f:()=>{Re.send({t:"kick",v:Math.round(k.yaw*100)}),fn("kick")}};let e=null,t=Gs();for(let n of Yr())if(n.av){let s=Math.hypot(n.x-k.x,n.z-k.z);s<2&&(!e||s<e.d)&&(e={d:s,n:`Say hello to ${n.n}`,ui:1,f:()=>Zo(n.h)})}for(let[n,s]of ee.data){let r=ee.homes.get(n);if(!r||Math.hypot(r.x-k.x,r.z-k.z)>18)continue;let[o,a]=ee.local(r,k.x,k.z),l=n===z.home||s.b.some(c=>c.h===z.h);for(let c of s.p){let u=kt[c[1]];if(c[1]!==Kl&&c[1]!==jl&&!u.sit)continue;let h=Math.hypot(c[2]/2-o,c[4]/2-a)+Math.abs(c[3]/4-k.y)*.7;if(h>1.7||e&&h>e.d)continue;if(u.sit){e={d:h+.4,n:`Sit on the ${u.n.toLowerCase()}`,f:()=>{let[g,m]=ee.toWorld(r,c[2]/2,c[4]/2);k.sit={x:g,y:c[3]/4+u.sit-.1,z:m},k.yaw=r.r+c[5]*Math.PI/2,k.pose=0}};continue}if(c[1]===jl){e={d:h,n:"Play the music box",ui:1,f:()=>gp(n)};continue}let d=s.plants[c[0]];if(!d){(l||n===1)&&(e={d:h,n:"Plant something",ui:1,f:()=>bv(n,c[0])});continue}let p=Hh(d,t),x=Nr[d.s][0].toLowerCase(),_=d.by===z.h?"your":`${d.name}\u2019s`;p===4&&(d.by===z.h||n!==1&&l)?e={d:h,n:`Pick the ${x}`,f:()=>Re.send({t:"plant",id:n,a:"pick",r:c[0]})}:p<4&&t-d.w>21600?e={d:h,n:`Water ${_} ${x}`,f:()=>{Re.send({t:"plant",id:n,a:"water",r:c[0]}),fn("good"),z.thirsty=z.thirsty.filter(g=>g!==n),St("Watered. It will bloom three hours sooner.")}}:e={d:h,n:p===4?`${d.name}\u2019s ${x}, in bloom`:`${d.name}\u2019s ${x}, ${["just planted","sprouting","growing","in bud"][p]}`,f:()=>St(p===4?"Whoever planted it can pick it and give it away.":"It grows in real time. Come back later.")}}n!==1&&n!==z.home&&Math.hypot(o-2,a-9.6)<2.4&&!e&&(e={d:2,n:"Sign the guestbook",ui:1,f:()=>Cu(n)})}if(e)return e;if(i(-9,11,2.8))return{n:"Look at the stall",ui:1,f:Tu};for(let n of ee.gates||[])if(i(n.x,n.z,1.9))return{n:n.g?`Travel to ${n.g.n}`:"Where does this go?",ui:1,f:()=>n.g?Eu(n.g.url):wu()};return i(9,11.4,2.6)?{n:"Read the board",ui:1,f:Pu}:Math.abs(k.x)<9&&k.z<-21&&k.z>-29.5?{n:"Draw on the wall",ui:1,f:pv}:i(21,-14,3.6)?{n:"Play the music table",ui:1,f:()=>gp(0)}:i(0,42,4)?{n:"Lantern run",f:Yt?()=>Re.send({t:"run"}):Op}:i(0,0,5)&&k.ground?{n:"Sit by the fire",f:()=>{let n=Math.round(Math.atan2(k.x,k.z)/(Math.PI/2))*(Math.PI/2);k.sit={x:Math.sin(n)*3.55,y:.4,z:Math.cos(n)*3.55},k.yaw=n+Math.PI}}:null}function bv(i,e){En("seeds","Plant something",[U("p",{class:"dim"},"It takes about 20 hours to bloom, less if people water it. Pick it, then leave it with a note at someone\u2019s home."),U("ul",{},...Nr.map(([t,n],s)=>U("li",{},U("i",{style:`width:22px;height:22px;border-radius:50%;background:${n}`}),U("span",{},t),pe("Plant",()=>{Re.send({t:"plant",id:i,a:"sow",r:e,v:s}),fn("place"),ln()}))))])}Be("#prompt").onclick=()=>yi?.f();var yp="";function Mv(){yi=z.in&&!nt?vv():null;let i=yi?.n||(ls?`${((performance.now()-ls.at)/1e3).toFixed(1)} s`:"");if(i===yp)return;yp=i;let e=Be("#prompt");e.hidden=!i,e.replaceChildren(yi?U("kbd",{},"E"):"",i)}function Sv(){St(matchMedia("(pointer:coarse)").matches?"Left thumb walks, right thumb looks. Tap the blue sign when one appears.":"W A S D to walk, drag to look, Enter to talk, E to use things."),setTimeout(()=>{z.in&&!oi&&gc()},7e3)}var Wr=[];function wv(){Wr.length=0,Wr.push([null,ee.solids]);for(let[i,e]of ee.data){let t=ee.homes.get(i);!t||Math.hypot(t.x-k.x,t.z-k.z)>19||((e.boxN!==e.p.length||e.boxV!==ee.ver)&&(e.box=e.p.flatMap(n=>kt[n[1]]?Ur(n).map(s=>s):[]),e.boxN=e.p.length,e.boxV=ee.ver),Wr.push([t,e.box]))}}ee.ver=0;var Ev=ee.rebuild.bind(ee);ee.rebuild=()=>{ee.ver++,Ev()};var zs=.3,Lu=.56,Tv=1.6;function Av(i,e,t){let n=0;for(let[s,r]of Wr){let[o,a]=s?ee.local(s,i,t):[i,t];for(let l of r)l[4]<=e+Lu&&l[4]>n&&o>l[0]-.18&&o<l[3]+.18&&a>l[2]-.18&&a<l[5]+.18&&(n=l[4])}return n}function Rv(i,e,t){for(let[n,s]of Wr){if(!n)continue;let[r,o]=ee.local(n,i,t);for(let a of s)if(a[1]>e+1.7&&r>a[0]&&r<a[3]&&o>a[2]&&o<a[5])return!0}return!1}function Cv(){for(let[i,e]of Wr){let[t,n]=i?ee.local(i,k.x,k.z):[k.x,k.z],s=!1;for(let r of e){if(r[4]<=k.y+Lu||r[1]>=k.y+Tv)continue;let o=Math.max(r[0],Math.min(r[3],t)),a=Math.max(r[2],Math.min(r[5],n)),l=t-o,c=n-a,u=Math.hypot(l,c);if(!(u>=zs))if(s=!0,u>1e-4)t=o+l/u*zs,n=a+c/u*zs;else{let h=t-r[0],d=r[3]-t,p=n-r[2],x=r[5]-n,_=Math.min(h,d,p,x);_===h?t=r[0]-zs:_===d?t=r[3]+zs:_===p?n=r[2]-zs:n=r[5]+zs}}s&&(i?[k.x,k.z]=ee.toWorld(i,t,n):(k.x=t,k.z=n))}}var _p=0;function vp(i,e){let t=ee.homeAt(i,e,.15);return!t||t.id===1||t.id===z.home||t.a===0||z.role||t.a===1&&z.friends.f.some(n=>n.h===t.o)||ee.data.get(t.id)?.b.some(n=>n.h===z.h)?!0:(performance.now()>_p&&(_p=performance.now()+4e3,St(`${t.n} is private right now.`)),!1)}function Iv(i){let e=ri.x,t=ri.y;(qn.has("KeyW")||qn.has("ArrowUp"))&&(t-=1),(qn.has("KeyS")||qn.has("ArrowDown"))&&(t+=1),qn.has("KeyA")&&(e-=1),qn.has("KeyD")&&(e+=1),qn.has("ArrowLeft")&&(wt.yaw+=i*2.2),qn.has("ArrowRight")&&(wt.yaw-=i*2.2);let n=Math.hypot(e,t),s=n>.12;if(s&&(k.sit||k.pose)&&(k.sit&&(k.x+=Math.sin(k.yaw)*.7,k.z+=Math.cos(k.yaw)*.7,k.y=Math.max(0,k.y-.3)),k.sit=null,k.pose=0),wv(),k.sit){k.x=k.sit.x,k.y=k.sit.y,k.z=k.sit.z,k.an=4;return}let r=s?n<.62||qn.has("ShiftLeft")||nt?3:7:0,o=Math.atan2(e,t)+wt.yaw;if(k.v=(k.v||0)+(r-(k.v||0))*Math.min(1,i*12),s){k.dir=o;let p=(o-k.yaw)%6.28319;p>Math.PI&&(p-=6.28319),p<-Math.PI&&(p+=6.28319),k.yaw+=p*Math.min(1,i*13),wt.face=!1}let a=Math.max(1,Math.ceil(k.v*i/.2)),l=Math.sin(k.dir||0)*k.v*i/a,c=Math.cos(k.dir||0)*k.v*i/a;if(k.v>.05)for(let p=0;p<a;p++){let x=k.x,_=k.z;if(k.x+=l,k.z+=c,Cv(),!vp(k.x,k.z)){if(k.x=x,k.z=_,!vp(x,_)){let g=ee.homeAt(x,_,.15);[k.x,k.z]=ee.toWorld(g,.5,11.5)}break}}let u=Math.hypot(k.x,k.z);u>480&&(k.x*=480/u,k.z*=480/u);let h=Av(k.x,k.y,k.z);k.vy-=22*i;let d=k.y+k.vy*i;d<=h?(d=k.vy<0&&k.y-h<Lu+.01&&k.y<h?k.y+(h-k.y)*Math.min(1,i*18):h,(k.y>=h||h-d<.01)&&(d=h),k.vy=0,k.ground=!0):k.ground&&d-h<.4&&k.vy<=0?(d=Math.max(h,k.y-i*7),k.vy=0):k.ground=!1,(qn.has("Space")||k.hop)&&k.ground&&(k.vy=7.6,k.ground=!1),k.hop=!1,k.y=d,k.an=!k.ground&&Math.abs(k.vy)>2?3:k.v>4.5?2:k.v>.4?1:k.pose||0}var bp=0;function Pv(i){if(i<bp)return;bp=i+100;let e=new DataView(new ArrayBuffer(9));e.setUint8(0,1),e.setInt16(1,Math.round(k.x*50),!0),e.setInt16(3,Math.round(k.y*50),!0),e.setInt16(5,Math.round(k.z*50),!0),e.setUint8(7,Math.round(k.yaw/6.28319*256)&255),e.setUint8(8,k.an);let t=[...new Uint8Array(e.buffer)].join();t!==k.sent&&(k.sent=t,Re.raw(e.buffer))}addEventListener("beforeunload",()=>Re.ws?.close());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Gr&&!Re.up&&Re.ws?.readyState!==0&&(Re.tries=0,Re.open())});var Hs=Be("#view"),Vs=new Map,Mp=new Io,Sp=new mt,_u=i=>(Sp.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Mp.setFromCamera(Sp,ee.cam),Mp.ray);Hs.oncontextmenu=i=>i.preventDefault();Hs.onpointerdown=i=>{if(oc(),!z.in)return;document.activeElement?.blur?.();try{Hs.setPointerCapture(i.pointerId)}catch{}let e=i.pointerType!=="mouse"&&i.clientX<innerWidth*.45&&![...Vs.values()].some(t=>t.stick);Vs.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,at:performance.now(),stick:e,b:i.button}),!Be("#say").hidden&&i.pointerType!=="mouse"&&qr()};Hs.onpointermove=i=>{let e=Vs.get(i.pointerId);if(!e){nt&&(nt.kind!==null||nt.mk)&&i.pointerType==="mouse"&&nt.aim(_u(i));return}let t=i.clientX-e.x,n=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,e.stick){let r=e.x-e.x0,o=e.y-e.y0,a=Math.hypot(r,o);if(a<8&&Be("#stick").hidden)return;let l=Math.min(1,54/(a||1));r*=l,o*=l,ri.x=r/54,ri.y=o/54;let c=Be("#stick");c.hidden=!1,c.style.left=e.x0+"px",c.style.top=e.y0+"px",c.firstChild.style.transform=`translate(${r}px,${o}px)`;return}let s=[...Vs.values()].filter(r=>!r.stick);if(s.length===2){let r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);e.pd&&(wt.dist=Vp(wt.dist*e.pd/r)),s.forEach(o=>o.pd=r);return}wt.yaw-=t*.0062,wt.pitch=Math.max(-.25,Math.min(1.35,wt.pitch+n*.005)),wt.face=!1};var Vp=i=>Math.max(2.2,Math.min(nt?24:15,i)),Lv=i=>{let e=Vs.get(i.pointerId);if(Vs.delete(i.pointerId),!e||(e.stick&&(ri.x=ri.y=0,Be("#stick").hidden=!0),i.type==="pointercancel"||Math.hypot(e.x-e.x0,e.y-e.y0)>9||performance.now()-e.at>450))return;if(nt){let s=_u(i);nt.kind===null&&!nt.mk?nt.pickAt(s):(nt.aim(s),i.pointerType==="mouse"&&e.b===0&&nt.put());return}let t=_u(i),n=null;for(let s of Yr()){if(!s.av)continue;let r=new G(s.x,s.y+.95,s.z),o=t.distanceToPoint(r),a=r.distanceTo(t.origin);o<.75&&a<35&&(!n||a<n.z)&&(n={p:s,z:a})}n&&Zo(n.p.h)};Hs.onpointerup=Hs.onpointercancel=Lv;Hs.addEventListener("wheel",i=>{i.preventDefault(),wt.dist=Vp(wt.dist*(1+Math.sign(i.deltaY)*.1))},{passive:!1});Be("#jump").append(Bs("jump"));Be("#jump").onpointerdown=i=>{i.preventDefault(),k.hop=!0};addEventListener("keydown",i=>{if(!z.in||document.querySelector(".dialog")){i.key==="Escape"&&document.querySelector(".dialog")?.remove();return}if(i.key==="Escape"){nt?yc():Be("#say").hidden?ln():qr();return}if(/INPUT|TEXTAREA|SELECT/.test(i.target.tagName)||i.ctrlKey||i.metaKey||i.altKey){nt&&(i.ctrlKey||i.metaKey)&&i.code==="KeyZ"&&(i.preventDefault(),nt.back());return}i.target.tagName==="BUTTON"&&(i.code==="Space"||i.code==="Enter")||((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),qn.add(i.code),!i.repeat&&(i.code==="Enter"&&(i.preventDefault(),mc()),i.code==="KeyE"&&!nt&&yi?.f(),i.code==="KeyB"&&!nt?Hp():nt&&(i.code==="KeyR"&&(nt.sel?nt.edit(e=>e[5]=(e[5]+1)%4):(nt.rot=(nt.rot+1)%4,nt.pos())),(i.code==="Delete"||i.code==="KeyX")&&nt.del(),i.code==="KeyF"&&nt.at&&(nt.at[1]++,nt.lift=nt.at[1]/4,nt.pos()),i.code==="KeyV"&&nt.at&&(nt.at[1]=Math.max(0,nt.at[1]-1),nt.lift=nt.at[1]/4,nt.pos()))))});addEventListener("keyup",i=>qn.delete(i.code));addEventListener("blur",()=>{qn.clear(),ri.x=ri.y=0,Vs.clear(),Be("#stick").hidden=!0});var Yt=null;async function Dv(){try{let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});ln(),yc(),ee.cam.clearViewOffset(),ee.r.xr.enabled=!0,ee.r.xr.setReferenceSpaceType("local-floor"),await ee.r.xr.setSession(i);let e=new mn;e.add(ee.cam),ee.scene.add(e),Yt={s:i,rig:e,yaw:k.yaw+Math.PI,sign:null,text:"",was:{}},k.av.g.visible=!1,k.sit=null,k.pose=0,ee.hole.value.w=1e-4,i.addEventListener("end",()=>{Yt.sign?.drop(),ee.scene.add(ee.cam),e.removeFromParent(),wt.yaw=Yt.yaw,Yt=null,ri.x=ri.y=0,ee.r.xr.enabled=!1,k.av.g.visible=!0,ee.resize()})}catch(i){St("The headset did not start: "+i.message)}}function Uv(i){let e=0,t=0,n=0,s=!1,r=!1;for(let c of Yt.s.inputSources){let u=c.gamepad;if(!u)continue;let h=u.axes[2]??u.axes[0]??0,d=u.axes[3]??u.axes[1]??0;c.handedness==="left"?(e=h,t=d):(n=h,r||=!!u.buttons[4]?.pressed),s||=!!u.buttons[0]?.pressed}ri.x=Math.abs(e)>.15?e:0,ri.y=Math.abs(t)>.15?t:0,Math.abs(n)>.7&&!Yt.was.t?(Yt.yaw-=Math.sign(n)*Math.PI/6,Yt.was.t=1):Math.abs(n)<.3&&(Yt.was.t=0),r&&!Yt.was.a&&(k.hop=!0),Yt.was.a=r;let o=yi&&!yi.ui;s&&!Yt.was.g&&o&&yi.f(),Yt.was.g=s,Yt.rig.position.set(k.x,k.y-(k.sit?.55:0),k.z),Yt.rig.rotation.y=Yt.yaw,Yt.rig.updateMatrixWorld(!0);let a=ee.r.xr.getCamera().getWorldDirection(ks);wt.yaw=Math.atan2(-a.x,-a.z),k.av.g.visible=!1;let l=yi?o?yi.n:yi.n+" (outside VR)":ls?"Run!":"";l!==Yt.text&&(Yt.text=l,Yt.sign?.drop(),Yt.sign=l?Fs([l],{size:30}):null,Yt.sign&&(Yt.sign.scale.multiplyScalar(.5),ee.scene.add(Yt.sign))),Yt.sign?.position.set(k.x-Math.sin(wt.yaw)*2,k.y+1.15,k.z-Math.cos(wt.yaw)*2)}var pc=new Set;function Gp(i){!pc.has(i)&&!ee.data.has(i)&&(pc.add(i),Re.send({t:"load",id:i}))}var cc=new Map,wp=performance.now(),Ep=0,ks=new G;function Nv(i){let e=i-wp;wp=i;let t=Math.min(.05,Math.max(0,e/1e3));document.visibilityState==="visible"&&e<250&&!Yt&&ee.tune(e),z.in?(Iv(t),Pv(i)):J_||(wt.yaw+=t*.05),k.av.g.position.set(k.x,k.y,k.z),k.av.g.rotation.y=k.yaw,k.av.step(t,k.an);for(let n of z.people.values()){if(!n.av)continue;let s=Math.min(1,t*11);n.x+=(n.tx-n.x)*s,n.y+=(n.ty-n.y)*s,n.z+=(n.tz-n.z)*s,n.av.g.position.set(n.x,n.y,n.z),Pp(n.av.g.rotation,n.tyaw,t),n.av.step(t,n.an);let r=Math.hypot(n.x-k.x,n.z-k.z),o=Yt?9:Math.hypot(n.x-ee.cam.position.x,n.y+1-ee.cam.position.y,n.z-ee.cam.position.z);n.av.g.visible=r>.7&&o>2.4,n.tag.visible=r<30&&o>4,n.tag.position.set(n.x,n.y+n.av.h+.34,n.z);let a=performance.now()-(n.talk||-9e9)<300;a!==n.sp&&(n.sp=a,n.tag.material.color.set(a?"#ffd27a":"#fff")),n.bub&&Tp(n),ei.on&&ei.place(n.id,n.x,n.y+1.5,n.z)}if(k.bub&&Tp(k),nv(t,i/1e3),_i&&Ip(_i.av,_i.p,.2,(performance.now()-_i.at)/1e3,t),ee.ball.position.lerp(ee.ballTo,Math.min(1,t*12)),ee.ball.rotation.z-=(ee.ballTo.x-ee.ball.position.x)*2,ee.ball.rotation.x+=(ee.ballTo.z-ee.ball.position.z)*2,ee.gt&&(ee.gt.value=i/1e3),Yt)Uv(t);else{let n=wt.yaw,s=wt.pitch,r=wt.dist,o=wt.face&&oi==="you";o?(n=k.yaw,s=.1,r=3.6):wt.face=!1,o!==wt.wasUp&&(wt.wasUp=o,wt.syaw=void 0),wt.d+=(r-wt.d)*Math.min(1,t*9);let a=k.y+1.45,l=Math.cos(s);ee.cam.position.set(k.x+Math.sin(n)*l*wt.d,Math.max(.25,a+Math.sin(s)*wt.d),k.z+Math.cos(n)*l*wt.d),ks.set(k.x,a,k.z);let c=innerWidth<700;ee.cam.lookAt(ks);let u=!as.hidden||nt;ee.cam.setViewOffset(innerWidth,innerHeight,u&&!c&&!nt?190:0,nt?innerHeight*.1:u&&c?innerHeight*.24:z.in?0:innerHeight*(c?.12:.08),innerWidth,innerHeight),ee.cam.updateMatrixWorld(),ks.set(k.x,k.y+1,k.z).applyMatrix4(ee.cam.matrixWorldInverse);let h=z.in&&Rv(k.x,k.y,k.z);ee.r_=(ee.r_||1.2)+((h?4.6:1.15)-(ee.r_||1.2))*Math.min(1,t*6),ee.hole.value.set(ks.x,ks.y,Math.min(-.5,ks.z),ee.r_)}if(i>Ep&&(Ep=i+200,z.in&&(Fv(),Mv(),ee.signs(k.x,k.z),Ov(),ei.on&&ei.ears(k.x,k.y+1.5,k.z,wt.yaw))),ee.dirty&&i>(ee.next||0)&&(ee.next=i+120,ee.rebuild()),oi==="music"&&Yn){let n=Yo(si.id),s=n?.on?Math.floor(Re.now()/(15e3/n.bpm))%16:-1;if(s!==mp){mp=s;for(let r of Yn.children)r.classList.toggle("t",+r.dataset.s===s)}}ee.draw()}var Tp=i=>{if(performance.now()>i.bubT){i.bub.drop(),i.bub=null;return}i.bub.position.set(i.x,i.y+i.av.h+.55+i.bub.scale.y/2,i.z)},Ap=-1,Rp=0;function Fv(){for(let e of ee.homes.values()){let t=Math.hypot(e.x-k.x,e.z-k.z);t<150?Gp(e.id):t>200&&ee.data.has(e.id)&&e.id!==z.home&&(ee.data.delete(e.id),pc.delete(e.id),Re.send({t:"drop",id:e.id}),ee.dirty=!0)}let i=ee.homeAt(k.x,k.z)?.id||0;i!==Ap&&(Ap=i,Vr(),oi==="home"&&an("home")),performance.now()>Rp&&(Rp=performance.now()+6e4,ee.dirty=!0)}function Ov(){let i=Re.now(),e=(t,n,s)=>{let r=cc.get(t),o=Math.max(0,1-s/34)**2;if(!r){if(o<.01||!n?.on)return;cc.set(t,r=new sc)}r.step(n,i,o*.8),o<.01&&(r.stop(),cc.delete(t))};e(0,z.music,Math.hypot(k.x-21,k.z+14));for(let[t,n]of ee.data){if(!n.music?.on&&!cc.has(t))continue;let s=n.p.find(l=>l[1]===jl),r=ee.homes.get(t);if(!r)continue;let[o,a]=s?ee.toWorld(r,s[2]/2,s[4]/2):[1e6,1e6];e(t,s?n.music:null,Math.hypot(k.x-o,k.z-a)*1.6)}}rt.get("vol")!==null&&Xh(rt.get("vol")/100);document.fonts?.load("700 30px Overpass").finally(()=>{ee.board("What brings you here?"),ee.r.setAnimationLoop(Nv),du&&/^https?:\/\//.test(du)&&Eu(du),Re.open()});navigator.xr?.isSessionSupported?.("immersive-vr").then(i=>z.vr=i).catch(()=>{});window.duskgreen={S:z,W:ee,me:k,cam:wt,net:Re,keys:qn,get build(){return nt},KINDS:kt};export{Bp as stroke};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
