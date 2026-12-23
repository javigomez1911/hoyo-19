(()=>{var qg=Object.create;var np=Object.defineProperty;var jg=Object.getOwnPropertyDescriptor;var Yg=Object.getOwnPropertyNames;var $g=Object.getPrototypeOf,Jg=Object.prototype.hasOwnProperty;var Zg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Kg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Yg(e))!Jg.call(n,s)&&s!==t&&np(n,s,{get:()=>e[s],enumerable:!(i=jg(e,s))||i.enumerable});return n};var Qg=(n,e,t)=>(t=n!=null?qg($g(n)):{},Kg(e||!n||!n.__esModule?np(t,"default",{value:n,enumerable:!0}):t,n));var o0=Zg((Bf,zf)=>{(function(n,e){typeof Bf=="object"&&typeof zf<"u"?zf.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(Bf,(function(){"use strict";function n(H,g){var m={label:0,sent:function(){if(R[0]&1)throw R[1];return R[1]},trys:[],ops:[]},E,L,R,X;return X={next:V(0),throw:V(1),return:V(2)},typeof Symbol=="function"&&(X[Symbol.iterator]=function(){return this}),X;function V(B){return function(se){return k([B,se])}}function k(B){if(E)throw new TypeError("Generator is already executing.");for(;m;)try{if(E=1,L&&(R=B[0]&2?L.return:B[0]?L.throw||((R=L.return)&&R.call(L),0):L.next)&&!(R=R.call(L,B[1])).done)return R;switch(L=0,R&&(B=[B[0]&2,R.value]),B[0]){case 0:case 1:R=B;break;case 4:return m.label++,{value:B[1],done:!1};case 5:m.label++,L=B[1],B=[0];continue;case 7:B=m.ops.pop(),m.trys.pop();continue;default:if(R=m.trys,!(R=R.length>0&&R[R.length-1])&&(B[0]===6||B[0]===2)){m=0;continue}if(B[0]===3&&(!R||B[1]>R[0]&&B[1]<R[3])){m.label=B[1];break}if(B[0]===6&&m.label<R[1]){m.label=R[1],R=B;break}if(R&&m.label<R[2]){m.label=R[2],m.ops.push(B);break}R[2]&&m.ops.pop(),m.trys.pop();continue}B=g.call(H,m)}catch(se){B=[6,se],L=0}finally{E=R=0}if(B[0]&5)throw B[1];return{value:B[0]?B[1]:void 0,done:!0}}}var e=(function(){function H(g,m){this.next=null,this.key=g,this.data=m,this.left=null,this.right=null}return H})();function t(H,g){return H>g?1:H<g?-1:0}function i(H,g,m){for(var E=new e(null,null),L=E,R=E;;){var X=m(H,g.key);if(X<0){if(g.left===null)break;if(m(H,g.left.key)<0){var V=g.left;if(g.left=V.right,V.right=g,g=V,g.left===null)break}R.left=g,R=g,g=g.left}else if(X>0){if(g.right===null)break;if(m(H,g.right.key)>0){var V=g.right;if(g.right=V.left,V.left=g,g=V,g.right===null)break}L.right=g,L=g,g=g.right}else break}return L.right=g.left,R.left=g.right,g.left=E.right,g.right=E.left,g}function s(H,g,m,E){var L=new e(H,g);if(m===null)return L.left=L.right=null,L;m=i(H,m,E);var R=E(H,m.key);return R<0?(L.left=m.left,L.right=m,m.left=null):R>=0&&(L.right=m.right,L.left=m,m.right=null),L}function r(H,g,m){var E=null,L=null;if(g){g=i(H,g,m);var R=m(g.key,H);R===0?(E=g.left,L=g.right):R<0?(L=g.right,g.right=null,E=g):(E=g.left,g.left=null,L=g)}return{left:E,right:L}}function o(H,g,m){return g===null?H:(H===null||(g=i(H.key,g,m),g.left=H),g)}function a(H,g,m,E,L){if(H){E(""+g+(m?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+L(H)+`
`);var R=g+(m?"    ":"\u2502   ");H.left&&a(H.left,R,!1,E,L),H.right&&a(H.right,R,!0,E,L)}}var l=(function(){function H(g){g===void 0&&(g=t),this._root=null,this._size=0,this._comparator=g}return H.prototype.insert=function(g,m){return this._size++,this._root=s(g,m,this._root,this._comparator)},H.prototype.add=function(g,m){var E=new e(g,m);this._root===null&&(E.left=E.right=null,this._size++,this._root=E);var L=this._comparator,R=i(g,this._root,L),X=L(g,R.key);return X===0?this._root=R:(X<0?(E.left=R.left,E.right=R,R.left=null):X>0&&(E.right=R.right,E.left=R,R.right=null),this._size++,this._root=E),this._root},H.prototype.remove=function(g){this._root=this._remove(g,this._root,this._comparator)},H.prototype._remove=function(g,m,E){var L;if(m===null)return null;m=i(g,m,E);var R=E(g,m.key);return R===0?(m.left===null?L=m.right:(L=i(g,m.left,E),L.right=m.right),this._size--,L):m},H.prototype.pop=function(){var g=this._root;if(g){for(;g.left;)g=g.left;return this._root=i(g.key,this._root,this._comparator),this._root=this._remove(g.key,this._root,this._comparator),{key:g.key,data:g.data}}return null},H.prototype.findStatic=function(g){for(var m=this._root,E=this._comparator;m;){var L=E(g,m.key);if(L===0)return m;L<0?m=m.left:m=m.right}return null},H.prototype.find=function(g){return this._root&&(this._root=i(g,this._root,this._comparator),this._comparator(g,this._root.key)!==0)?null:this._root},H.prototype.contains=function(g){for(var m=this._root,E=this._comparator;m;){var L=E(g,m.key);if(L===0)return!0;L<0?m=m.left:m=m.right}return!1},H.prototype.forEach=function(g,m){for(var E=this._root,L=[],R=!1;!R;)E!==null?(L.push(E),E=E.left):L.length!==0?(E=L.pop(),g.call(m,E),E=E.right):R=!0;return this},H.prototype.range=function(g,m,E,L){for(var R=[],X=this._comparator,V=this._root,k;R.length!==0||V;)if(V)R.push(V),V=V.left;else{if(V=R.pop(),k=X(V.key,m),k>0)break;if(X(V.key,g)>=0&&E.call(L,V))return this;V=V.right}return this},H.prototype.keys=function(){var g=[];return this.forEach(function(m){var E=m.key;return g.push(E)}),g},H.prototype.values=function(){var g=[];return this.forEach(function(m){var E=m.data;return g.push(E)}),g},H.prototype.min=function(){return this._root?this.minNode(this._root).key:null},H.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},H.prototype.minNode=function(g){if(g===void 0&&(g=this._root),g)for(;g.left;)g=g.left;return g},H.prototype.maxNode=function(g){if(g===void 0&&(g=this._root),g)for(;g.right;)g=g.right;return g},H.prototype.at=function(g){for(var m=this._root,E=!1,L=0,R=[];!E;)if(m)R.push(m),m=m.left;else if(R.length>0){if(m=R.pop(),L===g)return m;L++,m=m.right}else E=!0;return null},H.prototype.next=function(g){var m=this._root,E=null;if(g.right){for(E=g.right;E.left;)E=E.left;return E}for(var L=this._comparator;m;){var R=L(g.key,m.key);if(R===0)break;R<0?(E=m,m=m.left):m=m.right}return E},H.prototype.prev=function(g){var m=this._root,E=null;if(g.left!==null){for(E=g.left;E.right;)E=E.right;return E}for(var L=this._comparator;m;){var R=L(g.key,m.key);if(R===0)break;R<0?m=m.left:(E=m,m=m.right)}return E},H.prototype.clear=function(){return this._root=null,this._size=0,this},H.prototype.toList=function(){return u(this._root)},H.prototype.load=function(g,m,E){m===void 0&&(m=[]),E===void 0&&(E=!1);var L=g.length,R=this._comparator;if(E&&p(g,m,0,L-1,R),this._root===null)this._root=c(g,m,0,L),this._size=L;else{var X=d(this.toList(),h(g,m),R);L=this._size+L,this._root=f({head:X},0,L)}return this},H.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(H.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(H.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),H.prototype.toString=function(g){g===void 0&&(g=function(E){return String(E.key)});var m=[];return a(this._root,"",!0,function(E){return m.push(E)},g),m.join("")},H.prototype.update=function(g,m,E){var L=this._comparator,R=r(g,this._root,L),X=R.left,V=R.right;L(g,m)<0?V=s(m,E,V,L):X=s(m,E,X,L),this._root=o(X,V,L)},H.prototype.split=function(g){return r(g,this._root,this._comparator)},H.prototype[Symbol.iterator]=function(){var g,m,E;return n(this,function(L){switch(L.label){case 0:g=this._root,m=[],E=!1,L.label=1;case 1:return E?[3,6]:g===null?[3,2]:(m.push(g),g=g.left,[3,5]);case 2:return m.length===0?[3,4]:(g=m.pop(),[4,g]);case 3:return L.sent(),g=g.right,[3,5];case 4:E=!0,L.label=5;case 5:return[3,1];case 6:return[2]}})},H})();function c(H,g,m,E){var L=E-m;if(L>0){var R=m+Math.floor(L/2),X=H[R],V=g[R],k=new e(X,V);return k.left=c(H,g,m,R),k.right=c(H,g,R+1,E),k}return null}function h(H,g){for(var m=new e(null,null),E=m,L=0;L<H.length;L++)E=E.next=new e(H[L],g[L]);return E.next=null,m.next}function u(H){for(var g=H,m=[],E=!1,L=new e(null,null),R=L;!E;)g?(m.push(g),g=g.left):m.length>0?(g=R=R.next=m.pop(),g=g.right):E=!0;return R.next=null,L.next}function f(H,g,m){var E=m-g;if(E>0){var L=g+Math.floor(E/2),R=f(H,g,L),X=H.head;return X.left=R,H.head=H.head.next,X.right=f(H,L+1,m),X}return null}function d(H,g,m){for(var E=new e(null,null),L=E,R=H,X=g;R!==null&&X!==null;)m(R.key,X.key)<0?(L.next=R,R=R.next):(L.next=X,X=X.next),L=L.next;return R!==null?L.next=R:X!==null&&(L.next=X),E.next}function p(H,g,m,E,L){if(!(m>=E)){for(var R=H[m+E>>1],X=m-1,V=E+1;;){do X++;while(L(H[X],R)<0);do V--;while(L(H[V],R)>0);if(X>=V)break;var k=H[X];H[X]=H[V],H[V]=k,k=g[X],g[X]=g[V],g[V]=k}p(H,g,m,V,L),p(H,g,V+1,E,L)}}let y=(H,g)=>H.ll.x<=g.x&&g.x<=H.ur.x&&H.ll.y<=g.y&&g.y<=H.ur.y,x=(H,g)=>{if(g.ur.x<H.ll.x||H.ur.x<g.ll.x||g.ur.y<H.ll.y||H.ur.y<g.ll.y)return null;let m=H.ll.x<g.ll.x?g.ll.x:H.ll.x,E=H.ur.x<g.ur.x?H.ur.x:g.ur.x,L=H.ll.y<g.ll.y?g.ll.y:H.ll.y,R=H.ur.y<g.ur.y?H.ur.y:g.ur.y;return{ll:{x:m,y:L},ur:{x:E,y:R}}},v=Number.EPSILON;v===void 0&&(v=Math.pow(2,-52));let S=v*v,b=(H,g)=>{if(-v<H&&H<v&&-v<g&&g<v)return 0;let m=H-g;return m*m<S*H*g?0:H<g?-1:1};class T{constructor(){this.reset()}reset(){this.xRounder=new P,this.yRounder=new P}round(g,m){return{x:this.xRounder.round(g),y:this.yRounder.round(m)}}}class P{constructor(){this.tree=new l,this.round(0)}round(g){let m=this.tree.add(g),E=this.tree.prev(m);if(E!==null&&b(m.key,E.key)===0)return this.tree.remove(g),E.key;let L=this.tree.next(m);return L!==null&&b(m.key,L.key)===0?(this.tree.remove(g),L.key):g}}let w=new T,_=11102230246251565e-32,M=134217729,C=(3+8*_)*_;function A(H,g,m,E,L){let R,X,V,k,B=g[0],se=E[0],q=0,N=0;se>B==se>-B?(R=B,B=g[++q]):(R=se,se=E[++N]);let j=0;if(q<H&&N<m)for(se>B==se>-B?(X=B+R,V=R-(X-B),B=g[++q]):(X=se+R,V=R-(X-se),se=E[++N]),R=X,V!==0&&(L[j++]=V);q<H&&N<m;)se>B==se>-B?(X=R+B,k=X-R,V=R-(X-k)+(B-k),B=g[++q]):(X=R+se,k=X-R,V=R-(X-k)+(se-k),se=E[++N]),R=X,V!==0&&(L[j++]=V);for(;q<H;)X=R+B,k=X-R,V=R-(X-k)+(B-k),B=g[++q],R=X,V!==0&&(L[j++]=V);for(;N<m;)X=R+se,k=X-R,V=R-(X-k)+(se-k),se=E[++N],R=X,V!==0&&(L[j++]=V);return(R!==0||j===0)&&(L[j++]=R),j}function D(H,g){let m=g[0];for(let E=1;E<H;E++)m+=g[E];return m}function F(H){return new Float64Array(H)}let z=(3+16*_)*_,J=(2+12*_)*_,Q=(9+64*_)*_*_,$=F(4),U=F(8),Y=F(12),O=F(16),G=F(4);function le(H,g,m,E,L,R,X){let V,k,B,se,q,N,j,re,ce,pe,de,Le,fe,Ge,Ie,ge,Ke,pt,jt=H-L,kn=m-L,Ln=g-R,jn=E-R;Ge=jt*jn,N=M*jt,j=N-(N-jt),re=jt-j,N=M*jn,ce=N-(N-jn),pe=jn-ce,Ie=re*pe-(Ge-j*ce-re*ce-j*pe),ge=Ln*kn,N=M*Ln,j=N-(N-Ln),re=Ln-j,N=M*kn,ce=N-(N-kn),pe=kn-ce,Ke=re*pe-(ge-j*ce-re*ce-j*pe),de=Ie-Ke,q=Ie-de,$[0]=Ie-(de+q)+(q-Ke),Le=Ge+de,q=Le-Ge,fe=Ge-(Le-q)+(de-q),de=fe-ge,q=fe-de,$[1]=fe-(de+q)+(q-ge),pt=Le+de,q=pt-Le,$[2]=Le-(pt-q)+(de-q),$[3]=pt;let oi=D(4,$),ms=J*X;if(oi>=ms||-oi>=ms||(q=H-jt,V=H-(jt+q)+(q-L),q=m-kn,B=m-(kn+q)+(q-L),q=g-Ln,k=g-(Ln+q)+(q-R),q=E-jn,se=E-(jn+q)+(q-R),V===0&&k===0&&B===0&&se===0)||(ms=Q*X+C*Math.abs(oi),oi+=jt*se+jn*V-(Ln*B+kn*k),oi>=ms||-oi>=ms))return oi;Ge=V*jn,N=M*V,j=N-(N-V),re=V-j,N=M*jn,ce=N-(N-jn),pe=jn-ce,Ie=re*pe-(Ge-j*ce-re*ce-j*pe),ge=k*kn,N=M*k,j=N-(N-k),re=k-j,N=M*kn,ce=N-(N-kn),pe=kn-ce,Ke=re*pe-(ge-j*ce-re*ce-j*pe),de=Ie-Ke,q=Ie-de,G[0]=Ie-(de+q)+(q-Ke),Le=Ge+de,q=Le-Ge,fe=Ge-(Le-q)+(de-q),de=fe-ge,q=fe-de,G[1]=fe-(de+q)+(q-ge),pt=Le+de,q=pt-Le,G[2]=Le-(pt-q)+(de-q),G[3]=pt;let Ji=A(4,$,4,G,U);Ge=jt*se,N=M*jt,j=N-(N-jt),re=jt-j,N=M*se,ce=N-(N-se),pe=se-ce,Ie=re*pe-(Ge-j*ce-re*ce-j*pe),ge=Ln*B,N=M*Ln,j=N-(N-Ln),re=Ln-j,N=M*B,ce=N-(N-B),pe=B-ce,Ke=re*pe-(ge-j*ce-re*ce-j*pe),de=Ie-Ke,q=Ie-de,G[0]=Ie-(de+q)+(q-Ke),Le=Ge+de,q=Le-Ge,fe=Ge-(Le-q)+(de-q),de=fe-ge,q=fe-de,G[1]=fe-(de+q)+(q-ge),pt=Le+de,q=pt-Le,G[2]=Le-(pt-q)+(de-q),G[3]=pt;let Do=A(Ji,U,4,G,Y);Ge=V*se,N=M*V,j=N-(N-V),re=V-j,N=M*se,ce=N-(N-se),pe=se-ce,Ie=re*pe-(Ge-j*ce-re*ce-j*pe),ge=k*B,N=M*k,j=N-(N-k),re=k-j,N=M*B,ce=N-(N-B),pe=B-ce,Ke=re*pe-(ge-j*ce-re*ce-j*pe),de=Ie-Ke,q=Ie-de,G[0]=Ie-(de+q)+(q-Ke),Le=Ge+de,q=Le-Ge,fe=Ge-(Le-q)+(de-q),de=fe-ge,q=fe-de,G[1]=fe-(de+q)+(q-ge),pt=Le+de,q=pt-Le,G[2]=Le-(pt-q)+(de-q),G[3]=pt;let ol=A(Do,Y,4,G,O);return O[ol-1]}function ue(H,g,m,E,L,R){let X=(g-R)*(m-L),V=(H-L)*(E-R),k=X-V,B=Math.abs(X+V);return Math.abs(k)>=z*B?k:-le(H,g,m,E,L,R,B)}let _e=(H,g)=>H.x*g.y-H.y*g.x,ee=(H,g)=>H.x*g.x+H.y*g.y,me=(H,g,m)=>{let E=ue(H.x,H.y,g.x,g.y,m.x,m.y);return E>0?-1:E<0?1:0},Ee=H=>Math.sqrt(ee(H,H)),We=(H,g,m)=>{let E={x:g.x-H.x,y:g.y-H.y},L={x:m.x-H.x,y:m.y-H.y};return _e(L,E)/Ee(L)/Ee(E)},Re=(H,g,m)=>{let E={x:g.x-H.x,y:g.y-H.y},L={x:m.x-H.x,y:m.y-H.y};return ee(L,E)/Ee(L)/Ee(E)},qe=(H,g,m)=>g.y===0?null:{x:H.x+g.x/g.y*(m-H.y),y:m},Ut=(H,g,m)=>g.x===0?null:{x:m,y:H.y+g.y/g.x*(m-H.x)},Je=(H,g,m,E)=>{if(g.x===0)return Ut(m,E,H.x);if(E.x===0)return Ut(H,g,m.x);if(g.y===0)return qe(m,E,H.y);if(E.y===0)return qe(H,g,m.y);let L=_e(g,E);if(L==0)return null;let R={x:m.x-H.x,y:m.y-H.y},X=_e(R,g)/L,V=_e(R,E)/L,k=H.x+V*g.x,B=m.x+X*E.x,se=H.y+V*g.y,q=m.y+X*E.y,N=(k+B)/2,j=(se+q)/2;return{x:N,y:j}};class Qe{static compare(g,m){let E=Qe.comparePoints(g.point,m.point);return E!==0?E:(g.point!==m.point&&g.link(m),g.isLeft!==m.isLeft?g.isLeft?1:-1:he.compare(g.segment,m.segment))}static comparePoints(g,m){return g.x<m.x?-1:g.x>m.x?1:g.y<m.y?-1:g.y>m.y?1:0}constructor(g,m){g.events===void 0?g.events=[this]:g.events.push(this),this.point=g,this.isLeft=m}link(g){if(g.point===this.point)throw new Error("Tried to link already linked events");let m=g.point.events;for(let E=0,L=m.length;E<L;E++){let R=m[E];this.point.events.push(R),R.point=this.point}this.checkForConsuming()}checkForConsuming(){let g=this.point.events.length;for(let m=0;m<g;m++){let E=this.point.events[m];if(E.segment.consumedBy===void 0)for(let L=m+1;L<g;L++){let R=this.point.events[L];R.consumedBy===void 0&&E.otherSE.point.events===R.otherSE.point.events&&E.segment.consume(R.segment)}}}getAvailableLinkedEvents(){let g=[];for(let m=0,E=this.point.events.length;m<E;m++){let L=this.point.events[m];L!==this&&!L.segment.ringOut&&L.segment.isInResult()&&g.push(L)}return g}getLeftmostComparator(g){let m=new Map,E=L=>{let R=L.otherSE;m.set(L,{sine:We(this.point,g.point,R.point),cosine:Re(this.point,g.point,R.point)})};return(L,R)=>{m.has(L)||E(L),m.has(R)||E(R);let{sine:X,cosine:V}=m.get(L),{sine:k,cosine:B}=m.get(R);return X>=0&&k>=0?V<B?1:V>B?-1:0:X<0&&k<0?V<B?-1:V>B?1:0:k<X?-1:k>X?1:0}}}let gt=0;class he{static compare(g,m){let E=g.leftSE.point.x,L=m.leftSE.point.x,R=g.rightSE.point.x,X=m.rightSE.point.x;if(X<E)return 1;if(R<L)return-1;let V=g.leftSE.point.y,k=m.leftSE.point.y,B=g.rightSE.point.y,se=m.rightSE.point.y;if(E<L){if(k<V&&k<B)return 1;if(k>V&&k>B)return-1;let q=g.comparePoint(m.leftSE.point);if(q<0)return 1;if(q>0)return-1;let N=m.comparePoint(g.rightSE.point);return N!==0?N:-1}if(E>L){if(V<k&&V<se)return-1;if(V>k&&V>se)return 1;let q=m.comparePoint(g.leftSE.point);if(q!==0)return q;let N=g.comparePoint(m.rightSE.point);return N<0?1:N>0?-1:1}if(V<k)return-1;if(V>k)return 1;if(R<X){let q=m.comparePoint(g.rightSE.point);if(q!==0)return q}if(R>X){let q=g.comparePoint(m.rightSE.point);if(q<0)return 1;if(q>0)return-1}if(R!==X){let q=B-V,N=R-E,j=se-k,re=X-L;if(q>N&&j<re)return 1;if(q<N&&j>re)return-1}return R>X?1:R<X||B<se?-1:B>se?1:g.id<m.id?-1:g.id>m.id?1:0}constructor(g,m,E,L){this.id=++gt,this.leftSE=g,g.segment=this,g.otherSE=m,this.rightSE=m,m.segment=this,m.otherSE=g,this.rings=E,this.windings=L}static fromRing(g,m,E){let L,R,X,V=Qe.comparePoints(g,m);if(V<0)L=g,R=m,X=1;else if(V>0)L=m,R=g,X=-1;else throw new Error(`Tried to create degenerate segment at [${g.x}, ${g.y}]`);let k=new Qe(L,!0),B=new Qe(R,!1);return new he(k,B,[E],[X])}replaceRightSE(g){this.rightSE=g,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let g=this.leftSE.point.y,m=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:g<m?g:m},ur:{x:this.rightSE.point.x,y:g>m?g:m}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(g){return g.x===this.leftSE.point.x&&g.y===this.leftSE.point.y||g.x===this.rightSE.point.x&&g.y===this.rightSE.point.y}comparePoint(g){if(this.isAnEndpoint(g))return 0;let m=this.leftSE.point,E=this.rightSE.point,L=this.vector();if(m.x===E.x)return g.x===m.x?0:g.x<m.x?1:-1;let R=(g.y-m.y)/L.y,X=m.x+R*L.x;if(g.x===X)return 0;let V=(g.x-m.x)/L.x,k=m.y+V*L.y;return g.y===k?0:g.y<k?-1:1}getIntersection(g){let m=this.bbox(),E=g.bbox(),L=x(m,E);if(L===null)return null;let R=this.leftSE.point,X=this.rightSE.point,V=g.leftSE.point,k=g.rightSE.point,B=y(m,V)&&this.comparePoint(V)===0,se=y(E,R)&&g.comparePoint(R)===0,q=y(m,k)&&this.comparePoint(k)===0,N=y(E,X)&&g.comparePoint(X)===0;if(se&&B)return N&&!q?X:!N&&q?k:null;if(se)return q&&R.x===k.x&&R.y===k.y?null:R;if(B)return N&&X.x===V.x&&X.y===V.y?null:V;if(N&&q)return null;if(N)return X;if(q)return k;let j=Je(R,this.vector(),V,g.vector());return j===null||!y(L,j)?null:w.round(j.x,j.y)}split(g){let m=[],E=g.events!==void 0,L=new Qe(g,!0),R=new Qe(g,!1),X=this.rightSE;this.replaceRightSE(R),m.push(R),m.push(L);let V=new he(L,X,this.rings.slice(),this.windings.slice());return Qe.comparePoints(V.leftSE.point,V.rightSE.point)>0&&V.swapEvents(),Qe.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),E&&(L.checkForConsuming(),R.checkForConsuming()),m}swapEvents(){let g=this.rightSE;this.rightSE=this.leftSE,this.leftSE=g,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let m=0,E=this.windings.length;m<E;m++)this.windings[m]*=-1}consume(g){let m=this,E=g;for(;m.consumedBy;)m=m.consumedBy;for(;E.consumedBy;)E=E.consumedBy;let L=he.compare(m,E);if(L!==0){if(L>0){let R=m;m=E,E=R}if(m.prev===E){let R=m;m=E,E=R}for(let R=0,X=E.rings.length;R<X;R++){let V=E.rings[R],k=E.windings[R],B=m.rings.indexOf(V);B===-1?(m.rings.push(V),m.windings.push(k)):m.windings[B]+=k}E.rings=null,E.windings=null,E.consumedBy=m,E.leftSE.consumedBy=m.leftSE,E.rightSE.consumedBy=m.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let g=this.prev.consumedBy||this.prev;this._beforeState=g.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let g=this.beforeState();this._afterState={rings:g.rings.slice(0),windings:g.windings.slice(0),multiPolys:[]};let m=this._afterState.rings,E=this._afterState.windings,L=this._afterState.multiPolys;for(let V=0,k=this.rings.length;V<k;V++){let B=this.rings[V],se=this.windings[V],q=m.indexOf(B);q===-1?(m.push(B),E.push(se)):E[q]+=se}let R=[],X=[];for(let V=0,k=m.length;V<k;V++){if(E[V]===0)continue;let B=m[V],se=B.poly;if(X.indexOf(se)===-1)if(B.isExterior)R.push(se);else{X.indexOf(se)===-1&&X.push(se);let q=R.indexOf(B.poly);q!==-1&&R.splice(q,1)}}for(let V=0,k=R.length;V<k;V++){let B=R[V].multiPoly;L.indexOf(B)===-1&&L.push(B)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let g=this.beforeState().multiPolys,m=this.afterState().multiPolys;switch(At.type){case"union":{let E=g.length===0,L=m.length===0;this._isInResult=E!==L;break}case"intersection":{let E,L;g.length<m.length?(E=g.length,L=m.length):(E=m.length,L=g.length),this._isInResult=L===At.numMultiPolys&&E<L;break}case"xor":{let E=Math.abs(g.length-m.length);this._isInResult=E%2===1;break}case"difference":{let E=L=>L.length===1&&L[0].isSubject;this._isInResult=E(g)!==E(m);break}default:throw new Error(`Unrecognized operation type found ${At.type}`)}return this._isInResult}}class ye{constructor(g,m,E){if(!Array.isArray(g)||g.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=m,this.isExterior=E,this.segments=[],typeof g[0][0]!="number"||typeof g[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let L=w.round(g[0][0],g[0][1]);this.bbox={ll:{x:L.x,y:L.y},ur:{x:L.x,y:L.y}};let R=L;for(let X=1,V=g.length;X<V;X++){if(typeof g[X][0]!="number"||typeof g[X][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let k=w.round(g[X][0],g[X][1]);k.x===R.x&&k.y===R.y||(this.segments.push(he.fromRing(R,k,this)),k.x<this.bbox.ll.x&&(this.bbox.ll.x=k.x),k.y<this.bbox.ll.y&&(this.bbox.ll.y=k.y),k.x>this.bbox.ur.x&&(this.bbox.ur.x=k.x),k.y>this.bbox.ur.y&&(this.bbox.ur.y=k.y),R=k)}(L.x!==R.x||L.y!==R.y)&&this.segments.push(he.fromRing(R,L,this))}getSweepEvents(){let g=[];for(let m=0,E=this.segments.length;m<E;m++){let L=this.segments[m];g.push(L.leftSE),g.push(L.rightSE)}return g}}class ve{constructor(g,m){if(!Array.isArray(g))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ye(g[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let E=1,L=g.length;E<L;E++){let R=new ye(g[E],this,!1);R.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=R.bbox.ll.x),R.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=R.bbox.ll.y),R.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=R.bbox.ur.x),R.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=R.bbox.ur.y),this.interiorRings.push(R)}this.multiPoly=m}getSweepEvents(){let g=this.exteriorRing.getSweepEvents();for(let m=0,E=this.interiorRings.length;m<E;m++){let L=this.interiorRings[m].getSweepEvents();for(let R=0,X=L.length;R<X;R++)g.push(L[R])}return g}}class Oe{constructor(g,m){if(!Array.isArray(g))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof g[0][0][0]=="number"&&(g=[g])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let E=0,L=g.length;E<L;E++){let R=new ve(g[E],this);R.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=R.bbox.ll.x),R.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=R.bbox.ll.y),R.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=R.bbox.ur.x),R.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=R.bbox.ur.y),this.polys.push(R)}this.isSubject=m}getSweepEvents(){let g=[];for(let m=0,E=this.polys.length;m<E;m++){let L=this.polys[m].getSweepEvents();for(let R=0,X=L.length;R<X;R++)g.push(L[R])}return g}}class Me{static factory(g){let m=[];for(let E=0,L=g.length;E<L;E++){let R=g[E];if(!R.isInResult()||R.ringOut)continue;let X=null,V=R.leftSE,k=R.rightSE,B=[V],se=V.point,q=[];for(;X=V,V=k,B.push(V),V.point!==se;)for(;;){let N=V.getAvailableLinkedEvents();if(N.length===0){let ce=B[0].point,pe=B[B.length-1].point;throw new Error(`Unable to complete output ring starting at [${ce.x}, ${ce.y}]. Last matching segment found ends at [${pe.x}, ${pe.y}].`)}if(N.length===1){k=N[0].otherSE;break}let j=null;for(let ce=0,pe=q.length;ce<pe;ce++)if(q[ce].point===V.point){j=ce;break}if(j!==null){let ce=q.splice(j)[0],pe=B.splice(ce.index);pe.unshift(pe[0].otherSE),m.push(new Me(pe.reverse()));continue}q.push({index:B.length,point:V.point});let re=V.getLeftmostComparator(X);k=N.sort(re)[0].otherSE;break}m.push(new Me(B))}return m}constructor(g){this.events=g;for(let m=0,E=g.length;m<E;m++)g[m].segment.ringOut=this;this.poly=null}getGeom(){let g=this.events[0].point,m=[g];for(let B=1,se=this.events.length-1;B<se;B++){let q=this.events[B].point,N=this.events[B+1].point;me(q,g,N)!==0&&(m.push(q),g=q)}if(m.length===1)return null;let E=m[0],L=m[1];me(E,g,L)===0&&m.shift(),m.push(m[0]);let R=this.isExteriorRing()?1:-1,X=this.isExteriorRing()?0:m.length-1,V=this.isExteriorRing()?m.length:-1,k=[];for(let B=X;B!=V;B+=R)k.push([m[B].x,m[B].y]);return k}isExteriorRing(){if(this._isExteriorRing===void 0){let g=this.enclosingRing();this._isExteriorRing=g?!g.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let g=this.events[0];for(let L=1,R=this.events.length;L<R;L++){let X=this.events[L];Qe.compare(g,X)>0&&(g=X)}let m=g.segment.prevInResult(),E=m?m.prevInResult():null;for(;;){if(!m)return null;if(!E)return m.ringOut;if(E.ringOut!==m.ringOut)return E.ringOut.enclosingRing()!==m.ringOut?m.ringOut:m.ringOut.enclosingRing();m=E.prevInResult(),E=m?m.prevInResult():null}}}class it{constructor(g){this.exteriorRing=g,g.poly=this,this.interiorRings=[]}addInterior(g){this.interiorRings.push(g),g.poly=this}getGeom(){let g=[this.exteriorRing.getGeom()];if(g[0]===null)return null;for(let m=0,E=this.interiorRings.length;m<E;m++){let L=this.interiorRings[m].getGeom();L!==null&&g.push(L)}return g}}class He{constructor(g){this.rings=g,this.polys=this._composePolys(g)}getGeom(){let g=[];for(let m=0,E=this.polys.length;m<E;m++){let L=this.polys[m].getGeom();L!==null&&g.push(L)}return g}_composePolys(g){let m=[];for(let E=0,L=g.length;E<L;E++){let R=g[E];if(!R.poly)if(R.isExteriorRing())m.push(new it(R));else{let X=R.enclosingRing();X.poly||m.push(new it(X)),X.poly.addInterior(R)}}return m}}class at{constructor(g){let m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:he.compare;this.queue=g,this.tree=new l(m),this.segments=[]}process(g){let m=g.segment,E=[];if(g.consumedBy)return g.isLeft?this.queue.remove(g.otherSE):this.tree.remove(m),E;let L=g.isLeft?this.tree.add(m):this.tree.find(m);if(!L)throw new Error(`Unable to find segment #${m.id} [${m.leftSE.point.x}, ${m.leftSE.point.y}] -> [${m.rightSE.point.x}, ${m.rightSE.point.y}] in SweepLine tree.`);let R=L,X=L,V,k;for(;V===void 0;)R=this.tree.prev(R),R===null?V=null:R.key.consumedBy===void 0&&(V=R.key);for(;k===void 0;)X=this.tree.next(X),X===null?k=null:X.key.consumedBy===void 0&&(k=X.key);if(g.isLeft){let B=null;if(V){let q=V.getIntersection(m);if(q!==null&&(m.isAnEndpoint(q)||(B=q),!V.isAnEndpoint(q))){let N=this._splitSafely(V,q);for(let j=0,re=N.length;j<re;j++)E.push(N[j])}}let se=null;if(k){let q=k.getIntersection(m);if(q!==null&&(m.isAnEndpoint(q)||(se=q),!k.isAnEndpoint(q))){let N=this._splitSafely(k,q);for(let j=0,re=N.length;j<re;j++)E.push(N[j])}}if(B!==null||se!==null){let q=null;B===null?q=se:se===null?q=B:q=Qe.comparePoints(B,se)<=0?B:se,this.queue.remove(m.rightSE),E.push(m.rightSE);let N=m.split(q);for(let j=0,re=N.length;j<re;j++)E.push(N[j])}E.length>0?(this.tree.remove(m),E.push(g)):(this.segments.push(m),m.prev=V)}else{if(V&&k){let B=V.getIntersection(k);if(B!==null){if(!V.isAnEndpoint(B)){let se=this._splitSafely(V,B);for(let q=0,N=se.length;q<N;q++)E.push(se[q])}if(!k.isAnEndpoint(B)){let se=this._splitSafely(k,B);for(let q=0,N=se.length;q<N;q++)E.push(se[q])}}}this.tree.remove(m)}return E}_splitSafely(g,m){this.tree.remove(g);let E=g.rightSE;this.queue.remove(E);let L=g.split(m);return L.push(E),g.consumedBy===void 0&&this.tree.add(g),L}}let ct=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,bt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Z{run(g,m,E){At.type=g,w.reset();let L=[new Oe(m,!0)];for(let q=0,N=E.length;q<N;q++)L.push(new Oe(E[q],!1));if(At.numMultiPolys=L.length,At.type==="difference"){let q=L[0],N=1;for(;N<L.length;)x(L[N].bbox,q.bbox)!==null?N++:L.splice(N,1)}if(At.type==="intersection")for(let q=0,N=L.length;q<N;q++){let j=L[q];for(let re=q+1,ce=L.length;re<ce;re++)if(x(j.bbox,L[re].bbox)===null)return[]}let R=new l(Qe.compare);for(let q=0,N=L.length;q<N;q++){let j=L[q].getSweepEvents();for(let re=0,ce=j.length;re<ce;re++)if(R.insert(j[re]),R.size>ct)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let X=new at(R),V=R.size,k=R.pop();for(;k;){let q=k.key;if(R.size===V){let j=q.segment;throw new Error(`Unable to pop() ${q.isLeft?"left":"right"} SweepEvent [${q.point.x}, ${q.point.y}] from segment #${j.id} [${j.leftSE.point.x}, ${j.leftSE.point.y}] -> [${j.rightSE.point.x}, ${j.rightSE.point.y}] from queue.`)}if(R.size>ct)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(X.segments.length>bt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let N=X.process(q);for(let j=0,re=N.length;j<re;j++){let ce=N[j];ce.consumedBy===void 0&&R.insert(ce)}V=R.size,k=R.pop()}w.reset();let B=Me.factory(X.segments);return new He(B).getGeom()}}let At=new Z;var Ze={union:function(H){for(var g=arguments.length,m=new Array(g>1?g-1:0),E=1;E<g;E++)m[E-1]=arguments[E];return At.run("union",H,m)},intersection:function(H){for(var g=arguments.length,m=new Array(g>1?g-1:0),E=1;E<g;E++)m[E-1]=arguments[E];return At.run("intersection",H,m)},xor:function(H){for(var g=arguments.length,m=new Array(g>1?g-1:0),E=1;E<g;E++)m[E-1]=arguments[E];return At.run("xor",H,m)},difference:function(H){for(var g=arguments.length,m=new Array(g>1?g-1:0),E=1;E<g;E++)m[E-1]=arguments[E];return At.run("difference",H,m)}};return Ze}))});var zp=0,Wu=1,kp=2;var _a=1,Sc=2,Kr=3,Rs=0,dn=1,pn=2,nr=0,Qr=1,va=2,Xu=3,qu=4,Gp=5;var ir=100,Vp=101,Hp=102,Wp=103,Xp=104,qp=200,jp=201,Yp=202,$p=203,ju=204,Yu=205,Jp=206,Zp=207,Kp=208,Qp=209,em=210,tm=211,nm=212,im=213,sm=214,Gl=0,Vl=1,Hl=2,Fr=3,Wl=4,Xl=5,ql=6,jl=7,ya=0,rm=1,om=2,hi=0,$u=1,Ju=2,Zu=3,Ku=4,Qu=5,ef=6,Ma=7;var tf=300,os=301,Ps=302,ba=303,Sa=304,Ms=1e3,Pi=1001,Yl=1002,Jt=1003,Tc=1004;var nf=1005;var Dn=1006,am=1007;var sr=1008;var Hn=1009,sf=1010,rf=1011,eo=1012,wc=1013,Mi=1014,Bn=1015,bi=1016,Ec=1017,Ac=1018,rr=1020,of=35902,af=35899,lf=1021,cf=1022,Si=1023,Ni=1026,Bi=1027,Cc=1028,Rc=1029,Is=1030,Pc=1031;var Ic=1033,Ta=33776,wa=33777,Ea=33778,Aa=33779,Lc=35840,Nc=35841,Dc=35842,Uc=35843,Oc=36196,Fc=37492,Bc=37496,zc=37488,kc=37489,Ca=37490,Gc=37491,Vc=37808,Hc=37809,Wc=37810,Xc=37811,qc=37812,jc=37813,Yc=37814,$c=37815,Jc=37816,Zc=37817,Kc=37818,Qc=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,oh=36284,Ra=36285,ah=36286;var Xo=2300,$l=2301,zl=2302,Nu=2303,Du=2400,Uu=2401,Ou=2402;var lm=3200;var Pa=0,cm=1,as="",on="srgb",qo="srgb-linear",jo="linear",It="srgb";var kl=7680;var hm=519,um=512,fm=513,dm=514,hf=515,pm=516,mm=517,uf=518,ff=519,gm=35044,df=35048;var pf="300 es",li=2e3,Br=2001;function ex(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var tx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tx.Float16Array=Float16Array);function nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xm(){let n=Yo("canvas");return n.style.display="block",n}var ip={},zr=null;function mf(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function _m(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=_m(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=_m(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in ip||(ip[e]=!0,tt(...n))}function vm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ym={[Gl]:Gl,[Hl]:ql,[Wl]:Wl,[Fr]:Xl,[Vl]:Vl,[ql]:Hl,[jl]:jl,[Xl]:Fr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ou=Math.PI/180,Jl=180/Math.PI;function to(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function ix(n,e){return(n%e+e)%e}function au(n,e,t){return(1-t)*n+t*e}function lh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bf=class bf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bf.prototype.isVector2=!0;var xe=bf,Qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let x=l*f+c*d+h*p+u*y;x<0&&(f=-f,d=-d,p=-p,y=-y,x=-x);let v=1-a;if(x<.9995){let S=Math.acos(x),b=Math.sin(S);v=Math.sin(v*S)/b,a=Math.sin(a*S)/b,l=l*v+f*a,c=c*v+d*a,h=h*v+p*a,u=u*v+y*a}else{l=l*v+f*a,c=c*v+d*a,h=h*v+p*a,u=u*v+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sf=class Sf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sf.prototype.isVector3=!0;var W=Sf,lu=new W,sp=new Qt,Tf=class Tf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],x=s[3],v=s[6],S=s[1],b=s[4],T=s[7],P=s[2],w=s[5],_=s[8];return r[0]=o*y+a*S+l*P,r[3]=o*x+a*b+l*w,r[6]=o*v+a*T+l*_,r[1]=c*y+h*S+u*P,r[4]=c*x+h*b+u*w,r[7]=c*v+h*T+u*_,r[2]=f*y+d*S+p*P,r[5]=f*x+d*b+p*w,r[8]=f*v+d*T+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cu.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cu.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tf.prototype.isMatrix3=!0;var st=Tf,cu=new st,rp=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ox(){let n={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qo]:{primaries:e,whitePoint:i,transfer:jo,toXYZ:rp,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:It,toXYZ:rp,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var _t=ox();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,Zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Yo("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ax=0,kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hu(s[o].image)):r.push(hu(s[o]))}else r=hu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var lx=0,uu=new W,Un=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Dn,o=sr,a=Si,l=Hn,c=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=to(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=tf;Un.DEFAULT_ANISOTROPY=1;var wf=class wf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],x=l[6],v=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,T=(d+1)/2,P=(v+1)/2,w=(h+f)/4,_=(u+y)/4,M=(p+x)/4;return b>T&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=_/i):T>P?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=w/s,r=M/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=_/r,s=M/r),this.set(i,s,r,t),this}let S=Math.sqrt((x-p)*(x-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-p)/S,this.y=(u-y)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wf.prototype.isVector4=!0;var Bt=wf,Kl=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$o=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bc=class bc{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,x)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,y,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=f,v[3]=d,v[7]=p,v[11]=y,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cx,e,hx)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),xs.crossVectors(i,Yn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),xs.crossVectors(i,Yn)),xs.normalize(),cl.crossVectors(Yn,xs),s[0]=xs.x,s[4]=cl.x,s[8]=Yn.x,s[1]=xs.y,s[5]=cl.y,s[9]=Yn.y,s[2]=xs.z,s[6]=cl.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],x=i[10],v=i[14],S=i[3],b=i[7],T=i[11],P=i[15],w=s[0],_=s[4],M=s[8],C=s[12],A=s[1],D=s[5],F=s[9],z=s[13],J=s[2],Q=s[6],$=s[10],U=s[14],Y=s[3],O=s[7],G=s[11],le=s[15];return r[0]=o*w+a*A+l*J+c*Y,r[4]=o*_+a*D+l*Q+c*O,r[8]=o*M+a*F+l*$+c*G,r[12]=o*C+a*z+l*U+c*le,r[1]=h*w+u*A+f*J+d*Y,r[5]=h*_+u*D+f*Q+d*O,r[9]=h*M+u*F+f*$+d*G,r[13]=h*C+u*z+f*U+d*le,r[2]=p*w+y*A+x*J+v*Y,r[6]=p*_+y*D+x*Q+v*O,r[10]=p*M+y*F+x*$+v*G,r[14]=p*C+y*z+x*U+v*le,r[3]=S*w+b*A+T*J+P*Y,r[7]=S*_+b*D+T*Q+P*O,r[11]=S*M+b*F+T*$+P*G,r[15]=S*C+b*z+T*U+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],x=e[11],v=e[15],S=l*d-c*f,b=a*d-c*u,T=a*f-l*u,P=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(y*S-x*b+v*T)-i*(p*S-x*P+v*w)+s*(p*b-y*P+v*_)-r*(p*T-y*w+x*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],x=e[14],v=e[15],S=t*a-i*o,b=t*l-s*o,T=t*c-r*o,P=i*l-s*a,w=i*c-r*a,_=s*c-r*l,M=h*y-u*p,C=h*x-f*p,A=h*v-d*p,D=u*x-f*y,F=u*v-d*y,z=f*v-d*x,J=S*z-b*F+T*D+P*A-w*C+_*M;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/J;return e[0]=(a*z-l*F+c*D)*Q,e[1]=(s*F-i*z-r*D)*Q,e[2]=(y*_-x*w+v*P)*Q,e[3]=(f*w-u*_-d*P)*Q,e[4]=(l*A-o*z-c*C)*Q,e[5]=(t*z-s*A+r*C)*Q,e[6]=(x*T-p*_-v*b)*Q,e[7]=(h*_-f*T+d*b)*Q,e[8]=(o*F-a*A+c*M)*Q,e[9]=(i*A-t*F-r*M)*Q,e[10]=(p*w-y*T+v*S)*Q,e[11]=(u*T-h*w-d*S)*Q,e[12]=(a*C-o*D-l*M)*Q,e[13]=(t*D-i*C+s*M)*Q,e[14]=(y*b-p*P-x*S)*Q,e[15]=(h*P-u*b+f*S)*Q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,x=o*u,v=a*u,S=l*c,b=l*h,T=l*u,P=i.x,w=i.y,_=i.z;return s[0]=(1-(y+v))*P,s[1]=(d+T)*P,s[2]=(p-b)*P,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(f+v))*w,s[6]=(x+S)*w,s[7]=0,s[8]=(p+b)*_,s[9]=(x-S)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===li)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===li)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};bc.prototype.isMatrix4=!0;var Tt=bc,Sr=new W,mi=new Tt,cx=new W(0,0,0),hx=new W(1,1,1),xs=new W,cl=new W,Yn=new W,ap=new Tt,lp=new Qt,Jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lp.setFromEuler(this),this.setFromQuaternion(lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ux=0,cp=new W,Tr=new Qt,Zi=new Tt,hl=new W,Oo=new W,fx=new W,dx=new Qt,hp=new W(1,0,0),up=new W(0,1,0),fp=new W(0,0,1),dp={type:"added"},px={type:"removed"},wr={type:"childadded",child:null},fu={type:"childremoved",child:null},du=!0,pu=!0,en=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new Jn,i=new Qt,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new st}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=du,this.matrixWorldAutoUpdate=pu,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hl.copy(e):hl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Oo,hl,this.up):Zi.lookAt(hl,Oo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),wr.child=e,this.dispatchEvent(wr),wr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(px),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,dx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu=e}};en.DEFAULT_UP=new W(0,1,0);var $t=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),v=this._getHandJoint(c,y);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},js={h:0,s:0,l:0};function mu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=ix(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=mu(o,r,e+1/3),this.g=mu(o,r,e),this.b=mu(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Mm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return _t.workingToColorSpace(En.copy(this),e),Math.round(ft(En.r*255,0,255))*65536+Math.round(ft(En.g*255,0,255))*256+Math.round(ft(En.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=on){_t.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(js),gi.s===0&&(gi.h=js.h),js.s===0&&(js.h=gi.h);let i=au(gi.h,js.h,t),s=au(gi.s,js.s,t),r=au(gi.l,js.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ue;Ue.NAMES=Mm;var Zo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new W,Ki=new W,gu=new W,Qi=new W,Er=new W,Ar=new W,pp=new W,xu=new W,_u=new W,vu=new W,yu=new Bt,Mu=new Bt,bu=new Bt,Ko=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Ki.subVectors(i,t),gu.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Ki),l=xi.dot(gu),c=Ki.dot(Ki),h=Ki.dot(gu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yu.setScalar(0),Mu.setScalar(0),bu.setScalar(0),yu.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,i),bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(bu,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Ki.subVectors(e,t),xi.cross(Ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Ar.subVectors(r,i),xu.subVectors(e,i);let l=Er.dot(xu),c=Ar.dot(xu);if(l<=0&&c<=0)return t.copy(i);_u.subVectors(e,s);let h=Er.dot(_u),u=Ar.dot(_u);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Er,o);vu.subVectors(e,r);let d=Er.dot(vu),p=Ar.dot(vu);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ar,a);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return pp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(pp,a);let v=1/(x+y+f);return o=y*v,a=f*v,t.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fo),fl.subVectors(this.max,Fo),Cr.subVectors(e.a,Fo),Rr.subVectors(e.b,Fo),Pr.subVectors(e.c,Fo),!Su(gx,Cr,Rr,Pr,fl)))return!1;_s.subVectors(Rr,Cr),vs.subVectors(Pr,Rr),Ys.subVectors(Cr,Pr);let t=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-Ys.z,Ys.y,_s.z,0,-_s.x,vs.z,0,-vs.x,Ys.z,0,-Ys.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-Ys.y,Ys.x,0];return Su(t,Cr,Rr,Pr,fl)?(dl.crossVectors(_s,vs),t=[dl.x,dl.y,dl.z],Su(t,Cr,Rr,Pr,fl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new W,new W,new W,new W,new W,new W,new W,new W],_i=new W,ul=new Ui,Cr=new W,Rr=new W,Pr=new W,_s=new W,vs=new W,Ys=new W,Fo=new W,fl=new W,dl=new W,$s=new W,gx=[1,0,0,0,1,0,0,0,1];function Su(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new W,pl=new xe,xx=0,vn=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gm,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?gf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rx(e,this.array)}};var Hr=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},_x=new Ui,Bo=new W,Tu=new W,is=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_x.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Bo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Tu)),this.expandByPoint(Bo.copy(e.center).sub(Tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vx=0,ai=new Tt,wu=new en,Ir=new W,$n=new Ui,zo=new Ui,Ci=new W,ml=new W,gl=new W,Lt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ex(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,$n.min),gl.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(ml.addVectors($n.min,zo.min),gl.addVectors($n.max,zo.max),$n.expandByPoint(ml),$n.expandByPoint(gl)):($n.expandByPoint(zo.min),$n.expandByPoint(zo.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ci.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(e,c),Ci.add(Ir)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new W,l[C]=new W;let h=new W,u=new W,f=new W,d=new xe,p=new xe,y=new xe,x=new W,v=new W;function S(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let F=1/(p.x*y.y-y.x*p.y);isFinite(F)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(F),v.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(F),a[C].add(x),a[A].add(x),a[D].add(x),l[C].add(v),l[A].add(v),l[D].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){let D=b[C],F=D.start,z=D.count;for(let J=F,Q=Math.min(e.count,F+z);J<Q;J+=3)S(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let T=new W,P=new W,w=new W,_=new W;function M(C){w.fromBufferAttribute(s,C),_.copy(w);let A=a[C];T.copy(A),T.sub(w.multiplyScalar(w.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),P.crossVectors(_,A);let F=P.dot(l[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,F)}for(let C=0,A=i.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let v=0;v<h;v++)f[p++]=c[d++]}return new vn(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eu=new W,yx=new W,Mx=new st,vi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eu.subVectors(i,t).cross(yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mx.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bx=0,Oi=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=to(),this.name="",this.type="Material",this.blending=Qr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ju,this.blendDst=Yu,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new W,Au=new W,xl=new W,_l=new W,Qo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Au.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(Au);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xl),a=_l.dot(this.direction),l=-_l.dot(xl),c=_l.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Au).addScaledVector(xl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,x=t.z-o.z,v=i.x-o.x,S=i.y-o.y,b=i.z-o.z,T=Math.abs(l),P=Math.abs(c),w=Math.abs(h),_,M,C,A,D,F,z,J,Q,$,U,Y;if(T>=P&&T>=w?(C=l,F=u,Q=p,Y=v,l>=0?(_=c,M=h,A=f,D=d,z=y,J=x,$=S,U=b):(_=h,M=c,A=d,D=f,z=x,J=y,$=b,U=S)):P>=w?(C=c,F=f,Q=y,Y=S,c>=0?(_=h,M=l,A=d,D=u,z=x,J=p,$=b,U=v):(_=l,M=h,A=u,D=d,z=p,J=x,$=v,U=b)):(C=h,F=d,Q=x,Y=b,h>=0?(_=l,M=c,A=u,D=f,z=p,J=y,$=v,U=S):(_=c,M=l,A=f,D=u,z=y,J=p,$=S,U=v)),C===0)return null;let O=_/C,G=M/C,le=1/C,ue=A-O*F,_e=D-G*F,ee=z-O*Q,me=J-G*Q,Ee=$-O*Y,We=U-G*Y,Re=Ee*me-We*ee,qe=ue*We-_e*Ee,Ut=ee*_e-me*ue;if(s){if(Re<0||qe<0||Ut<0)return null}else if((Re<0||qe<0||Ut<0)&&(Re>0||qe>0||Ut>0))return null;let Je=Re+qe+Ut;if(Je===0)return null;let Qe=le*(Re*F+qe*Q+Ut*Y);return(Je>0?Qe<0:Qe>0)?null:this.at(Qe/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mp=new Tt,Js=new Qo,vl=new is,gp=new W,yl=new W,Ml=new W,bl=new W,xp=new W,_p=new W,vp=new W,Sl=new xe,Tl=new xe,wl=new xe,Cu=new Bt,El=new Bt,yp=new W,Al=new W,Ct=class extends en{constructor(e=new Lt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){El.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Cu.fromBufferAttribute(o[c],t),a?El.addScaledVector(Cu,u):El.addScaledVector(Cu.sub(i),u))}i.add(El)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(vl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(vl,gp)===null||Js.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),Js.copy(e.ray).applyMatrix4(mp),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let x=f[p],v=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let T=S,P=b;T<P;T+=3){let w=a.getX(T),_=a.getX(T+1),M=a.getX(T+2);s=Cl(this,v,e,i,c,h,u,w,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let x=p,v=y;x<v;x+=3){let S=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);s=Cl(this,o,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let x=f[p],v=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let T=S,P=b;T<P;T+=3){let w=T,_=T+1,M=T+2;s=Cl(this,v,e,i,c,h,u,w,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=p,v=y;x<v;x+=3){let S=x,b=x+1,T=x+2;s=Cl(this,o,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Sx(n,e,t,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Rs,a),l===null)return null;Al.copy(a),Al.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:n}}function Cl(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,yl),n.getVertexAttribute("position",l,Ml),n.getVertexAttribute("position",c,bl);let h=Sx(n,e,t,i,yl,Ml,bl,yp);if(h){let u=new W;Ko.getBarycoord(yp,yl,Ml,bl,u),s&&(n.getVertexAttribute("uv",a,Sl),n.getVertexAttribute("uv",l,Tl),n.getVertexAttribute("uv",c,wl),h.uv=new xe().addScaledVector(Sl,u.x).addScaledVector(Tl,u.y).addScaledVector(wl,u.z)),r&&(n.getVertexAttribute("uv1",a,Sl),n.getVertexAttribute("uv1",l,Tl),n.getVertexAttribute("uv1",c,wl),h.uv1=new xe().addScaledVector(Sl,u.x).addScaledVector(Tl,u.y).addScaledVector(wl,u.z)),o&&(n.getVertexAttribute("normal",a,xp),n.getVertexAttribute("normal",l,_p),n.getVertexAttribute("normal",c,vp),h.normal=new W().addScaledVector(xp,u.x).addScaledVector(_p,u.y).addScaledVector(vp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};Ko.getNormal(yl,Ml,bl,f.normal),h.face=f,h.barycoord=u}return h}var ea=class extends Un{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Jt,h=Jt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Tt,Mp=new Tt,Rl=[],bp=new Ui,Tx=new Tt,ko=new Ct,Go=new is,Fi=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),bp.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),Go.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),e.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Mp.multiplyMatrices(i,Lr),ko.matrixWorld=Mp,ko.raycast(e,Rl);for(let o=0,a=Rl.length;o<a;o++){let l=Rl[o];l.instanceId=r,l.object=this,t.push(l)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,Cc,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new is,wx=new xe(.5,.5),Pl=new W,bs=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],x=r[10],v=r[11],S=r[12],b=r[13],T=r[14],P=r[15];if(s[0].setComponents(c-o,d-h,v-p,P-S).normalize(),s[1].setComponents(c+o,d+h,v+p,P+S).normalize(),s[2].setComponents(c+a,d+u,v+y,P+b).normalize(),s[3].setComponents(c-a,d-u,v-y,P-b).normalize(),i)s[4].setComponents(l,f,x,T).normalize(),s[5].setComponents(c-l,d-f,v-x,P-T).normalize();else if(s[4].setComponents(c-l,d-f,v-x,P-T).normalize(),t===li)s[5].setComponents(c+l,d+f,v+x,P+T).normalize();else if(t===Br)s[5].setComponents(l,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=wx.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sp=new Tt,ec=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ks=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tp=new Tt,Fu=new Qo,Il=new is,Ll=new W,qr=class extends en{constructor(e=new Lt,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Tp.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(Tp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let x=c.getX(p);Ll.fromBufferAttribute(u,x),wp(Ll,x,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Ll.fromBufferAttribute(u,p),wp(Ll,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wp(n,e,t,i,s,r,o){let a=Fu.distanceSqToPoint(n);if(a<t){let l=new W;Fu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends Un{constructor(e=[],t=os,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zn=class extends Un{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Un{constructor(e,t,i=Mi,s,r,o,a=Jt,l=Jt,c,h=Ni,u=1){if(h!==Ni&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends ss{constructor(e,t=Mi,i=os,s,r,o=Jt,a=Jt,l,c=Ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function p(y,x,v,S,b,T,P,w,_,M,C){let A=T/_,D=P/M,F=T/2,z=P/2,J=w/2,Q=_+1,$=M+1,U=0,Y=0,O=new W;for(let G=0;G<$;G++){let le=G*D-z;for(let ue=0;ue<Q;ue++){let _e=ue*A-F;O[y]=_e*S,O[x]=le*b,O[v]=J,c.push(O.x,O.y,O.z),O[y]=0,O[x]=0,O[v]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(ue/_),u.push(1-G/M),U+=1}}for(let G=0;G<M;G++)for(let le=0;le<_;le++){let ue=f+le+Q*G,_e=f+le+Q*(G+1),ee=f+(le+1)+Q*(G+1),me=f+(le+1)+Q*G;l.push(ue,_e,me),l.push(_e,ee,me),Y+=6}a.addGroup(d,Y,C),d+=Y,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ci=class n extends Lt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,y=s+1,x=new W,v=new W;for(let S=0;S<=p;S++){let b=0,T=0,P=0,w=0;if(S<=i){let C=S/i,A=C*Math.PI/2;T=-h-e*Math.cos(A),P=e*Math.sin(A),w=-e*Math.cos(A),b=C*u}else if(S<=i+r){let C=(S-i)/r;T=-h+C*t,P=e,w=0,b=u+C*f}else{let C=(S-i-r)/i,A=C*Math.PI/2;T=h+e*Math.sin(A),P=e*Math.cos(A),w=e*Math.sin(A),b=u+f+C*u}let _=Math.max(0,Math.min(1,b/d)),M=0;S===0?M=-.5/s:S===p&&(M=.5/s);for(let C=0;C<=s;C++){let A=C/s,D=A*Math.PI*2,F=Math.sin(D),z=Math.cos(D);v.x=-P*z,v.y=T,v.z=P*F,a.push(v.x,v.y,v.z),x.set(-P*z,w,P*F),x.normalize(),l.push(x.x,x.y,x.z),c.push(A+M,_)}if(S>0){let C=(S-1)*y;for(let A=0;A<s;A++){let D=C+A,F=C+A+1,z=S*y+A,J=S*y+A+1;o.push(D,F,z),o.push(F,J,z)}}}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},rs=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wt=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],x=i/2,v=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function S(){let T=new W,P=new W,w=0,_=(t-e)/i;for(let M=0;M<=r;M++){let C=[],A=M/r,D=A*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,J=z*l+a,Q=Math.sin(J),$=Math.cos(J);P.x=D*Q,P.y=-A*i+x,P.z=D*$,u.push(P.x,P.y,P.z),T.set(Q,_,$).normalize(),f.push(T.x,T.y,T.z),d.push(z,1-A),C.push(p++)}y.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=y[C][M],D=y[C+1][M],F=y[C+1][M+1],z=y[C][M+1];(e>0||C!==0)&&(h.push(A,D,z),w+=3),(t>0||C!==r-1)&&(h.push(D,F,z),w+=3)}c.addGroup(v,w,0),v+=w}function b(T){let P=p,w=new xe,_=new W,M=0,C=T===!0?e:t,A=T===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,x*A,0),f.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let J=F/s*l+a,Q=Math.cos(J),$=Math.sin(J);_.x=C*$,_.y=x*A,_.z=C*Q,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=Q*.5+.5,w.y=$*.5*A+.5,d.push(w.x,w.y),p++}for(let F=0;F<s;F++){let z=P+F,J=D+F;T===!0?h.push(J,J+1,z):h.push(J+1,J,z),M+=3}c.addGroup(v,M,T===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class n extends wt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tc=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new W,T=new W,P=new W;for(let w=0;w<t.length;w+=3)d(t[w+0],b),d(t[w+1],T),d(t[w+2],P),l(b,T,P,S)}function l(S,b,T,P){let w=P+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let C=S.clone().lerp(T,M/w),A=b.clone().lerp(T,M/w),D=w-M;for(let F=0;F<=D;F++)F===0&&M===w?_[M][F]=C:_[M][F]=C.clone().lerp(A,F/D)}for(let M=0;M<w;M++)for(let C=0;C<2*(w-M)-1;C++){let A=Math.floor(C/2);C%2===0?(f(_[M][A+1]),f(_[M+1][A]),f(_[M][A])):(f(_[M][A+1]),f(_[M+1][A+1]),f(_[M+1][A]))}}function c(S){let b=new W;for(let T=0;T<r.length;T+=3)b.x=r[T+0],b.y=r[T+1],b.z=r[T+2],b.normalize().multiplyScalar(S),r[T+0]=b.x,r[T+1]=b.y,r[T+2]=b.z}function h(){let S=new W;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let T=x(S)/2/Math.PI+.5,P=v(S)/Math.PI+.5;o.push(T,1-P)}p(),u()}function u(){for(let S=0;S<o.length;S+=6){let b=o[S+0],T=o[S+2],P=o[S+4],w=Math.max(b,T,P),_=Math.min(b,T,P);w>.9&&_<.1&&(b<.2&&(o[S+0]+=1),T<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){let T=S*3;b.x=e[T+0],b.y=e[T+1],b.z=e[T+2]}function p(){let S=new W,b=new W,T=new W,P=new W,w=new xe,_=new xe,M=new xe;for(let C=0,A=0;C<r.length;C+=9,A+=6){S.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),T.set(r[C+6],r[C+7],r[C+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),P.copy(S).add(b).add(T).divideScalar(3);let D=x(P);y(w,A+0,S,D),y(_,A+2,b,D),y(M,A+4,T,D)}}function y(S,b,T,P){P<0&&S.x===1&&(o[b]=S.x-1),T.x===0&&T.z===0&&(o[b]=P/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new Tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends Kn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends jr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ep=new W,Ap=new W,Ru=new xf,Pu=new xf,Iu=new xf,Ss=class extends Kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ap.subVectors(s[0],s[1]).add(s[0]),c=Ap);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),Ru.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,x),Pu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,x),Iu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,x)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Iu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ru.calc(l),Pu.calc(l),Iu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ex(n,e){let t=1-n;return t*t*e}function Ax(n,e){return 2*(1-n)*n*e}function Cx(n,e){return n*n*e}function Ho(n,e,t,i){return Ex(n,e)+Ax(n,t)+Cx(n,i)}function Rx(n,e){let t=1-n;return t*t*t*e}function Px(n,e){let t=1-n;return 3*t*t*n*e}function Ix(n,e){return 3*(1-n)*n*n*e}function Lx(n,e){return n*n*n*e}function Wo(n,e,t,i,s){return Rx(n,e)+Px(n,t)+Ix(n,i)+Lx(n,s)}var sa=class extends Kn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wo(e,s.x,r.x,o.x,a.x),Wo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Kn{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wo(e,s.x,r.x,o.x,a.x),Wo(e,s.y,r.y,o.y,a.y),Wo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends Kn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Kn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Kn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Kn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y),Ho(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Cp(a,l.x,c.x,h.x,u.x),Cp(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:Ss,CubicBezierCurve:sa,CubicBezierCurve3:ic,EllipseCurve:jr,LineCurve:ra,LineCurve3:sc,QuadraticBezierCurve:oa,QuadraticBezierCurve3:aa,SplineCurve:la}),oc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ra(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new oa(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new sa(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new la(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new jr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends Qs{constructor(e){super(e),this.uuid=to(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qs().fromJSON(s))}return this}};function Nx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=bm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Bx(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ca(r,o,t,a,l,c,0),o}function bm(n,e,t,i,s){let r;if(s===$x(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Rp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Rp(o/i|0,n[o],n[o+1],r);return r&&Yr(r,r.next)&&(ua(r),r=r.next),r}function er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Yr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ca(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Hx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ux(n,i,s,r):Dx(n)){e.push(l.i,n.i,c.i),ua(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ox(er(n),e),ca(n,e,t,i,s,r,2)):o===2&&Fx(n,e,t,i,s,r):ca(er(n),e,t,i,s,r,1);break}}}function Dx(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Vo(s,a,r,l,o,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ux(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),x=Math.max(h,u,f),v=Bu(d,p,e,t,i),S=Bu(y,x,e,t,i),b=n.prevZ,T=n.nextZ;for(;b&&b.z>=v&&T&&T.z<=S;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&Vo(a,h,l,u,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0||(b=b.prevZ,T.x>=d&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Vo(a,h,l,u,c,f,T.x,T.y)&&Yt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;b&&b.z>=v;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&Vo(a,h,l,u,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;T&&T.z<=S;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Vo(a,h,l,u,c,f,T.x,T.y)&&Yt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Ox(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Yr(i,s)&&Tm(i,t,t.next,s)&&ha(i,s)&&ha(s,i)&&(e.push(i.i,t.i,s.i),ua(t),ua(t.next),t=n=s),t=t.next}while(t!==n);return er(t)}function Fx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qx(o,a)){let l=wm(o,a);o=er(o,o.next),l=er(l,l.next),ca(o,e,t,i,s,r,0),ca(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=bm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xx(c))}s.sort(zx);for(let r=0;r<s.length;r++)t=kx(s[r],t);return t}function zx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function kx(n,e){let t=Gx(n,e);if(!t)return e;let i=wm(t,n);return er(i,i.next),er(t,t.next)}function Gx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Yr(n,t))return t;do{if(Yr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Sm(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ha(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Vx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Vx(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function Hx(n,e,t,i){let s=n;do s.z===0&&(s.z=Bu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wx(s)}function Wx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Bu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Vo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Sm(n,e,t,i,s,r,o,a)}function qx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!jx(n,e)&&(ha(n,e)&&ha(e,n)&&Yx(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Yr(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Yr(n,e){return n.x===e.x&&n.y===e.y}function Tm(n,e,t,i){let s=Dl(Yt(n,e,t)),r=Dl(Yt(n,e,i)),o=Dl(Yt(t,i,n)),a=Dl(Yt(t,i,e));return!!(s!==r&&o!==a||s===0&&Nl(n,t,e)||r===0&&Nl(n,i,e)||o===0&&Nl(t,n,i)||a===0&&Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Dl(n){return n>0?1:n<0?-1:0}function jx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ha(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function Yx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wm(n,e){let t=zu(n.i,n.x,n.y),i=zu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Rp(n,e,t,i){let s=zu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $x(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ku=class{static triangulate(e,t,i=2){return Nx(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Pp(e),Ip(i,e);let o=e.length;t.forEach(Pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ip(i,t[l]);let a=ku.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ip(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ts=class n extends Lt{constructor(e=new Gn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Jx,b,T=!1,P,w,_,M;if(v){b=v.getSpacedPoints(h),T=!0,f=!1;let he=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(h,he),w=new W,_=new W,M=new W}f||(x=0,d=0,p=0,y=0);let C=a.extractPoints(c),A=C.shape,D=C.holes;!Li.isClockWise(A)&&(A=A.reverse());for(let he=0,ye=D.length;he<ye;he++){let ve=D[he];Li.isClockWise(ve)&&(D[he]=ve.reverse())}function z(he){let ve=10000000000000001e-36,Oe=he[0];for(let Me=1;Me<=he.length;Me++){let it=Me%he.length,He=he[it],at=He.x-Oe.x,ct=He.y-Oe.y,bt=at*at+ct*ct,Z=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Oe.x),Math.abs(Oe.y)),At=ve*Z*Z;if(bt<=At){he.splice(it,1),Me--;continue}Oe=He}}z(A),D.forEach(z);let J=D.length,Q=A;for(let he=0;he<J;he++){let ye=D[he];A=A.concat(ye)}function $(he,ye,ve){return ye||et("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ye,ve)}let U=A.length;function Y(he,ye,ve){let Oe,Me,it,He=he.x-ye.x,at=he.y-ye.y,ct=ve.x-he.x,bt=ve.y-he.y,Z=He*He+at*at,At=He*bt-at*ct;if(Math.abs(At)>Number.EPSILON){let ht=Math.sqrt(Z),Ot=Math.sqrt(ct*ct+bt*bt),be=ye.x-at/ht,qt=ye.y+He/ht,Ze=ve.x-bt/Ot,H=ve.y+ct/Ot,g=((Ze-be)*bt-(H-qt)*ct)/(He*bt-at*ct);Oe=be+He*g-he.x,Me=qt+at*g-he.y;let m=Oe*Oe+Me*Me;if(m<=2)return new xe(Oe,Me);it=Math.sqrt(m/2)}else{let ht=!1;He>Number.EPSILON?ct>Number.EPSILON&&(ht=!0):He<-Number.EPSILON?ct<-Number.EPSILON&&(ht=!0):Math.sign(at)===Math.sign(bt)&&(ht=!0),ht?(Oe=-at,Me=He,it=Math.sqrt(Z)):(Oe=He,Me=at,it=Math.sqrt(Z/2))}return new xe(Oe/it,Me/it)}let O=[];for(let he=0,ye=Q.length,ve=ye-1,Oe=he+1;he<ye;he++,ve++,Oe++)ve===ye&&(ve=0),Oe===ye&&(Oe=0),O[he]=Y(Q[he],Q[ve],Q[Oe]);let G=[],le,ue=O.concat();for(let he=0,ye=J;he<ye;he++){let ve=D[he];le=[];for(let Oe=0,Me=ve.length,it=Me-1,He=Oe+1;Oe<Me;Oe++,it++,He++)it===Me&&(it=0),He===Me&&(He=0),le[Oe]=Y(ve[Oe],ve[it],ve[He]);G.push(le),ue=ue.concat(le)}let _e;if(x===0)_e=Li.triangulateShape(Q,D);else{let he=[],ye=[];for(let ve=0;ve<x;ve++){let Oe=ve/x,Me=d*Math.cos(Oe*Math.PI/2),it=p*Math.sin(Oe*Math.PI/2)+y;for(let He=0,at=Q.length;He<at;He++){let ct=$(Q[He],O[He],it);qe(ct.x,ct.y,-Me),Oe===0&&he.push(ct)}for(let He=0,at=J;He<at;He++){let ct=D[He];le=G[He];let bt=[];for(let Z=0,At=ct.length;Z<At;Z++){let ht=$(ct[Z],le[Z],it);qe(ht.x,ht.y,-Me),Oe===0&&bt.push(ht)}Oe===0&&ye.push(bt)}}_e=Li.triangulateShape(he,ye)}let ee=_e.length,me=p+y;for(let he=0;he<U;he++){let ye=f?$(A[he],ue[he],me):A[he];T?(_.copy(P.normals[0]).multiplyScalar(ye.x),w.copy(P.binormals[0]).multiplyScalar(ye.y),M.copy(b[0]).add(_).add(w),qe(M.x,M.y,M.z)):qe(ye.x,ye.y,0)}for(let he=1;he<=h;he++)for(let ye=0;ye<U;ye++){let ve=f?$(A[ye],ue[ye],me):A[ye];T?(_.copy(P.normals[he]).multiplyScalar(ve.x),w.copy(P.binormals[he]).multiplyScalar(ve.y),M.copy(b[he]).add(_).add(w),qe(M.x,M.y,M.z)):qe(ve.x,ve.y,u/h*he)}for(let he=x-1;he>=0;he--){let ye=he/x,ve=d*Math.cos(ye*Math.PI/2),Oe=p*Math.sin(ye*Math.PI/2)+y;for(let Me=0,it=Q.length;Me<it;Me++){let He=$(Q[Me],O[Me],Oe);qe(He.x,He.y,u+ve)}for(let Me=0,it=D.length;Me<it;Me++){let He=D[Me];le=G[Me];for(let at=0,ct=He.length;at<ct;at++){let bt=$(He[at],le[at],Oe);T?qe(bt.x,bt.y+b[h-1].y,b[h-1].x+ve):qe(bt.x,bt.y,u+ve)}}}Ee(),We();function Ee(){let he=s.length/3;if(f){let ye=0,ve=U*ye;for(let Oe=0;Oe<ee;Oe++){let Me=_e[Oe];Ut(Me[2]+ve,Me[1]+ve,Me[0]+ve)}ye=h+x*2,ve=U*ye;for(let Oe=0;Oe<ee;Oe++){let Me=_e[Oe];Ut(Me[0]+ve,Me[1]+ve,Me[2]+ve)}}else{for(let ye=0;ye<ee;ye++){let ve=_e[ye];Ut(ve[2],ve[1],ve[0])}for(let ye=0;ye<ee;ye++){let ve=_e[ye];Ut(ve[0]+U*h,ve[1]+U*h,ve[2]+U*h)}}i.addGroup(he,s.length/3-he,0)}function We(){let he=s.length/3,ye=0;Re(Q,ye),ye+=Q.length;for(let ve=0,Oe=D.length;ve<Oe;ve++){let Me=D[ve];Re(Me,ye),ye+=Me.length}i.addGroup(he,s.length/3-he,1)}function Re(he,ye){let ve=he.length;for(;--ve>=0;){let Oe=ve,Me=ve-1;Me<0&&(Me=he.length-1);for(let it=0,He=h+x*2;it<He;it++){let at=U*it,ct=U*(it+1),bt=ye+Oe+at,Z=ye+Me+at,At=ye+Me+ct,ht=ye+Oe+ct;Je(bt,Z,At,ht)}}}function qe(he,ye,ve){l.push(he),l.push(ye),l.push(ve)}function Ut(he,ye,ve){Qe(he),Qe(ye),Qe(ve);let Oe=s.length/3,Me=S.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);gt(Me[0]),gt(Me[1]),gt(Me[2])}function Je(he,ye,ve,Oe){Qe(he),Qe(ye),Qe(Oe),Qe(ye),Qe(ve),Qe(Oe);let Me=s.length/3,it=S.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);gt(it[0]),gt(it[1]),gt(it[3]),gt(it[1]),gt(it[2]),gt(it[3])}function Qe(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function gt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new n(i,e.options)}},Jx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],x=e[r*3+1],v=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-u),new xe(f,1-p),new xe(y,1-v)]:[new xe(a,1-l),new xe(h,1-u),new xe(d,1-p),new xe(x,1-v)]}};function Zx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fa=class n extends tc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fn=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],y=[],x=[];for(let v=0;v<h;v++){let S=v*f-o;for(let b=0;b<c;b++){let T=b*u-r;p.push(T,-S,0),y.push(0,0,1),x.push(b/a),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let S=0;S<a;S++){let b=S+c*v,T=S+c*(v+1),P=S+1+c*(v+1),w=S+1+c*v;d.push(b,T,w),d.push(T,P,w)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yi=class n extends Lt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new W,p=new xe;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){let v=r+x/i*o;d.x=u*Math.cos(v),d.y=u*Math.sin(v),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let x=y*(i+1);for(let v=0;v<i;v++){let S=v+x,b=S,T=S+i+1,P=S+i+2,w=S+1;a.push(b,T,w),a.push(T,P,w)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ws=class n extends Lt{constructor(e=new Gn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,v=p.length;x<v;x++){let S=p[x];Li.isClockWise(S)===!0&&(p[x]=S.reverse())}let y=Li.triangulateShape(d,p);for(let x=0,v=p.length;x<v;x++){let S=p[x];d=d.concat(S)}for(let x=0,v=d.length;x<v;x++){let S=d[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,v=y.length;x<v;x++){let S=y[x],b=S[0]+u,T=S[1]+u,P=S[2]+u;i.push(b,T,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Kx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Kx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Qn=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,f=new W,d=[],p=[],y=[],x=[];for(let v=0;v<=i;v++){let S=[],b=v/i,T=o+b*a,P=e*Math.cos(T),w=Math.sqrt(e*e-P*P),_=0;v===0&&o===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=s+C*r;u.x=-w*Math.cos(A),u.y=P,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),x.push(C+_,1-b),S.push(c++)}h.push(S)}for(let v=0;v<i;v++)for(let S=0;S<t;S++){let b=h[v][S+1],T=h[v][S],P=h[v+1][S],w=h[v+1][S+1];(v!==0||o>0)&&d.push(b,T,w),(v!==i-1||l<Math.PI)&&d.push(T,P,w)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nt=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new W,d=new W,p=new W;for(let y=0;y<=i;y++){let x=o+y/i*a;for(let v=0;v<=s;v++){let S=v/s*r;d.x=(e+t*Math.cos(x))*Math.cos(S),d.y=(e+t*Math.cos(x))*Math.sin(S),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(v/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=s;x++){let v=(s+1)*y+x-1,S=(s+1)*(y-1)+x-1,b=(s+1)*(y-1)+x,T=(s+1)*y+x;l.push(v,S,T),l.push(S,b,T)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var tr=class n extends Lt{constructor(e=new aa(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new xe,h=new W,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function y(){for(let b=0;b<t;b++)x(b);x(r===!1?t:0),S(),v()}function x(b){h=e.getPointAt(b/t,h);let T=o.normals[b],P=o.binormals[b];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,M=Math.sin(_),C=-Math.cos(_);l.x=C*T.x+M*P.x,l.y=C*T.y+M*P.y,l.z=C*T.z+M*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function v(){for(let b=1;b<=t;b++)for(let T=1;T<=s;T++){let P=(s+1)*(b-1)+(T-1),w=(s+1)*b+(T-1),_=(s+1)*b+T,M=(s+1)*(b-1)+T;p.push(P,w,M),p.push(w,_,M)}}function S(){for(let b=0;b<=t;b++)for(let T=0;T<=s;T++)c.x=b/t,c.y=T/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Lp(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let s in i)e[s]=i[s]}return e}function Lp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _f(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var ch={clone:or,merge:Rn},e_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e_,this.fragmentShader=t_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var da=class extends Oi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ei=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,a=2*t-i;break;case Ou:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:o=e,l=2*i-t;break;case Ou:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,x=y*p,v=-f*x+2*f*y-f*p,S=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-d)*x+(1.5+d)*y+.5*p,T=d*x-d*y;for(let P=0;P!==a;++P)r[P]=v*o[h+P]+S*o[c+P]+b*o[l+P]+T*o[u+P];return r}},uc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends Es{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],x=o[l+p],v=d*f+p*2,S=u[v],b=u[v+1],T=e*f+p*2,P=h[T],w=h[T+1],_=i_(i,t,S,P,s);r[p]=Em(_,y,b,w,x)}return r}};function Em(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function n_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function i_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Em(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=n_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ul(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case $l:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break;case Nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ul(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ul(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=$l;var As=class extends ti{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Xo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="color";var mc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="number";var gc=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},pa=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ti{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Xo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="vector";var _c=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new _c,vc=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$r=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lu=new Tt,Up=new W,Op=new W,yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ol=new W,Fl=new Qt,Ri=new W,ga=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,Fl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ol,Fl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new W,Fp=new xe,Bp=new xe,An=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,Bp),t.subVectors(Bp,Fp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ou*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xa=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gu=class extends yc{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dr=-90,Ur=1,Zr=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new An(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new An(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new An(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new An(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new An(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Mc=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",s_=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",r_="[^"+vf.replace("\\.","")+"]",o_=/((?:WC+[\/:])*)/.source.replace("WC",yf),a_=/(WCOD+)?/.source.replace("WCOD",r_),l_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),c_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),h_=new RegExp("^"+o_+a_+l_+c_+"$"),u_=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Vu=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s_,"")}static parseTrackName(e){let t=h_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(i)||Bl.includes(t.objectIndex)||Bl.includes(s)||Bl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Vu;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dT=new Float32Array(1);var Ef=class Ef{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ef.prototype.isMatrix2=!0;var Hu=Ef;function Mf(n,e,t,i){let s=f_(i);switch(t){case lf:return n*e;case Cc:return n*e/s.components*s.byteLength;case Rc:return n*e/s.components*s.byteLength;case Is:return n*e*2/s.components*s.byteLength;case Pc:return n*e*2/s.components*s.byteLength;case cf:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case Ic:return n*e*4/s.components*s.byteLength;case Ta:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Uc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Dc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case Fc:case zc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Ca:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ra:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f_(n){switch(n){case Hn:case sf:return{byteLength:1,components:1};case eo:case rf:case bi:return{byteLength:2,components:1};case Ec:case Ac:return{byteLength:2,components:4};case Mi:case wc:case Bn:return{byteLength:4,components:1};case of:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $m(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function y_(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],x=f[p];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let x=f[p];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,W_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_v=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,vv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,ry=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,By=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,Gy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qy=`#define TOON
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
}`,jy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Yy=`uniform float size;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Zy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Ky=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:M_,alphahash_pars_fragment:b_,alphamap_fragment:S_,alphamap_pars_fragment:T_,alphatest_fragment:w_,alphatest_pars_fragment:E_,aomap_fragment:A_,aomap_pars_fragment:C_,batching_pars_vertex:R_,batching_vertex:P_,begin_vertex:I_,beginnormal_vertex:L_,bsdfs:N_,iridescence_fragment:D_,bumpmap_pars_fragment:U_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:z_,color_fragment:k_,color_pars_fragment:G_,color_pars_vertex:V_,color_vertex:H_,common:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:q_,displacementmap_vertex:j_,emissivemap_fragment:Y_,emissivemap_pars_fragment:$_,colorspace_fragment:J_,colorspace_pars_fragment:Z_,envmap_fragment:K_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:fv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:dv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:xv,lights_physical_pars_fragment:_v,lights_fragment_begin:vv,lights_fragment_maps:yv,lights_fragment_end:Mv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:Sv,logdepthbuf_pars_fragment:Tv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Ev,map_fragment:Av,map_pars_fragment:Cv,map_particle_fragment:Rv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Nv,morphcolor_vertex:Dv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Fv,normal_fragment_begin:Bv,normal_fragment_maps:zv,normal_pars_fragment:kv,normal_pars_vertex:Gv,normal_vertex:Vv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Wv,clearcoat_normal_fragment_maps:Xv,clearcoat_pars_fragment:qv,iridescence_pars_fragment:jv,opaque_fragment:Yv,packing:$v,premultiplied_alpha_fragment:Jv,project_vertex:Zv,dithering_fragment:Kv,dithering_pars_fragment:Qv,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:ly,skinnormal_vertex:cy,specularmap_fragment:hy,specularmap_pars_fragment:uy,tonemapping_fragment:fy,tonemapping_pars_fragment:dy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:xy,uv_vertex:_y,worldpos_vertex:vy,background_vert:yy,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:Sy,cube_vert:Ty,cube_frag:wy,depth_vert:Ey,depth_frag:Ay,distance_vert:Cy,distance_frag:Ry,equirect_vert:Py,equirect_frag:Iy,linedashed_vert:Ly,linedashed_frag:Ny,meshbasic_vert:Dy,meshbasic_frag:Uy,meshlambert_vert:Oy,meshlambert_frag:Fy,meshmatcap_vert:By,meshmatcap_frag:zy,meshnormal_vert:ky,meshnormal_frag:Gy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:jy,points_vert:Yy,points_frag:$y,shadow_vert:Jy,shadow_frag:Zy,sprite_vert:Ky,sprite_frag:Qy},Na=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:nr});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===sr&&(t.minFilter=Dn),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Ct(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===os||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(n,e,t){return new Na(n,{minFilter:sr,generateMipmaps:e,type:bi,colorSpace:qo,depthBuffer:t})}function io(n,e,t){return new Vn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:dn,blending:nr,depthTest:!1,depthWrite:!1})}function Cm(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rm(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e1=256,Pm=256,t1=512,Rf=class{constructor(e){this._cubeMapGenerator=new fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lh(6/r),16),e1),a=Math.min(2*o,Pm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=dh(o,!1,!1),i.texture.minFilter=Dn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===os||e.mapping===Ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lh(s),Pm),t1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function n1(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ki={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ki.physical={uniforms:Rn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var hh={r:0,b:0,g:0},i1=new Tt,Jm=new st;Jm.set(-1,0,0,0,1,0,0,0,1);function s1(n,e,t,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let _=w.mapping;(_===os||_===Ps||_===ba||_===Sa)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(P):w=e.get(w)}return w}function x(P){let w=P.background,_=d.get(P);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(P,_));let M=P.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==M){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Rf(n)),_.renderTarget=p.fromTexture(w,M,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function v(P){let w=!1,_=y(P);_===null?b(o,a):_&&_.isColor&&(b(_,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,w){let _=y(w);_&&_.isCubeTexture?(c===void 0&&(c=new Ct(new Cn(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:or(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jm),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ct(new Fn(2,2),new Vn({name:"BackgroundMaterial",uniforms:or(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function b(P,w){P.getRGB(hh,_f(n)),t.buffers.color.setClear(hh.r,hh.g,hh.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(P,w=1){o.set(P),a=w,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,b(o,a)},render:v,addToRenderList:S,dispose:T}}function r1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,F,z,J,Q){let $=!1,U=u(D,J,z,F);r!==U&&(r=U,c(r.object)),$=d(D,J,z,Q),$&&p(D,J,z,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,T(D,F,z,J),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,F,z,J){let Q=J.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let U=D.isInstancedMesh===!0?D.id:0,Y=$[U];Y===void 0&&(Y={},$[U]=Y);let O=Y[z.id];O===void 0&&(O={},Y[z.id]=O);let G=O[Q];return G===void 0&&(G=f(l()),O[Q]=G),G}function f(D){let F=[],z=[],J=[];for(let Q=0;Q<t;Q++)F[Q]=0,z[Q]=0,J[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:J,object:D,attributes:{},index:null}}function d(D,F,z,J){let Q=r.attributes,$=F.attributes,U=0,Y=z.getAttributes();for(let O in Y)if(Y[O].location>=0){let le=Q[O],ue=$[O];if(ue===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),le===void 0||le.attribute!==ue||ue&&le.data!==ue.data)return!0;U++}return r.attributesNum!==U||r.index!==J}function p(D,F,z,J){let Q={},$=F.attributes,U=0,Y=z.getAttributes();for(let O in Y)if(Y[O].location>=0){let le=$[O];le===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));let ue={};ue.attribute=le,le&&le.data&&(ue.data=le.data),Q[O]=ue,U++}r.attributes=Q,r.attributesNum=U,r.index=J}function y(){let D=r.newAttributes;for(let F=0,z=D.length;F<z;F++)D[F]=0}function x(D){v(D,0)}function v(D,F){let z=r.newAttributes,J=r.enabledAttributes,Q=r.attributeDivisors;z[D]=1,J[D]===0&&(n.enableVertexAttribArray(D),J[D]=1),Q[D]!==F&&(n.vertexAttribDivisor(D,F),Q[D]=F)}function S(){let D=r.newAttributes,F=r.enabledAttributes;for(let z=0,J=F.length;z<J;z++)F[z]!==D[z]&&(n.disableVertexAttribArray(z),F[z]=0)}function b(D,F,z,J,Q,$,U){U===!0?n.vertexAttribIPointer(D,F,z,Q,$):n.vertexAttribPointer(D,F,z,J,Q,$)}function T(D,F,z,J){y();let Q=J.attributes,$=z.getAttributes(),U=F.defaultAttributeValues;for(let Y in $){let O=$[Y];if(O.location>=0){let G=Q[Y];if(G===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let le=G.normalized,ue=G.itemSize,_e=e.get(G);if(_e===void 0)continue;let ee=_e.buffer,me=_e.type,Ee=_e.bytesPerElement,We=me===n.INT||me===n.UNSIGNED_INT||G.gpuType===wc;if(G.isInterleavedBufferAttribute){let Re=G.data,qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Ut=G.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Je=0;Je<O.locationSize;Je++)v(O.location+Je,Re.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Je=0;Je<O.locationSize;Je++)x(O.location+Je);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Je=0;Je<O.locationSize;Je++)b(O.location+Je,ue/O.locationSize,me,le,qe*Ee,(Ut+ue/O.locationSize*Je)*Ee,We)}else{if(G.isInstancedBufferAttribute){for(let Re=0;Re<O.locationSize;Re++)v(O.location+Re,G.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Re=0;Re<O.locationSize;Re++)x(O.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Re=0;Re<O.locationSize;Re++)b(O.location+Re,ue/O.locationSize,me,le,ue*Ee,ue/O.locationSize*Re*Ee,We)}}else if(U!==void 0){let le=U[Y];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(O.location,le);break;case 3:n.vertexAttrib3fv(O.location,le);break;case 4:n.vertexAttrib4fv(O.location,le);break;default:n.vertexAttrib1fv(O.location,le)}}}}S()}function P(){C();for(let D in i){let F=i[D];for(let z in F){let J=F[z];for(let Q in J){let $=J[Q];for(let U in $)h($[U].object),delete $[U];delete J[Q]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let z in F){let J=F[z];for(let Q in J){let $=J[Q];for(let U in $)h($[U].object),delete $[U];delete J[Q]}}delete i[D.id]}function _(D){for(let F in i){let z=i[F];for(let J in z){let Q=z[J];if(Q[D.id]===void 0)continue;let $=Q[D.id];for(let U in $)h($[U].object),delete $[U];delete Q[D.id]}}}function M(D){for(let F in i){let z=i[F],J=D.isInstancedMesh===!0?D.id:0,Q=z[J];if(Q!==void 0){for(let $ in Q){let U=Q[$];for(let Y in U)h(U[Y].object),delete U[Y];delete Q[$]}delete z[J],Object.keys(z).length===0&&delete i[F]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:S}}function o1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function a1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==Bn&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:T,maxSamples:P,samples:w}}function l1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vi,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,v=n.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let S=r?0:i,b=S*4,T=v.clippingState||null;l.value=T,T=h(p,f,b,d);for(let P=0;P!==b;++P)T[P]=t[P];v.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,p!==!0||x===null){let v=d+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<v)&&(x=new Float32Array(v));for(let b=0,T=d;b!==y;++b,T+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var Im=256,c1=3,h1=20,Zm=256,Km=16,u1=3,f1=new W,d1=new Ue,ph=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=f1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(d1));let x=new Zr(i,s,h);return x.position.copy(a),x.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Im,lh(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Ps?this._setSize(e.image.length===0?Im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=dh(e,!1,!1),i=Math.log2(e)-c1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p1(),this._integrationMaterial=m1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Km);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-u1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function p1(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m1(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g1(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function x1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ba||d===Sa)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Na(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ba||d===Sa,y=d===os||d===Ps;if(p||y){let x=t.get(f),v=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return i===null&&(i=new ph(n)),x=p?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let S=f.image;return p&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new ph(n)),x=p?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,d){return d===ba?f.mapping=os:d===Sa&&(f.mapping=Ps),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function _1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function v1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)e.update(y[x],n.ARRAY_BUFFER)}function u(p){let y=p.index,x=p.attributes.position,v=0;if(x===void 0)return;let S=y!==null?y.count:x.count-1,b=x.count>=65535?Wr:Hr,T=new b(Math.ceil(S/3)*6,1),P=T.array;if(y!==null){let _=y.array;v=y.version;for(let M=0,C=0;M<S;M+=3){let A=_[M+0],D=_[M+1],F=_[M+2];P[C++]=A,P[C++]=D,P[C++]=D,P[C++]=F,P[C++]=F,P[C++]=A}}else{v=x.version;for(let _=0,M=0;_<S;_+=3){let C=_+0,A=_+1,D=_+2;P[M++]=C,P[M++]=A,P[M++]=A,P[M++]=D,P[M++]=D,P[M++]=C}}T.version=v;let w=r.get(p);w&&e.remove(w),r.set(p,T)}function f(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function y1(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let x=0;x<d;x++)y+=f[x];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function M1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b1(n,e,t){let i=new WeakMap,s=new Bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let T=a.attributes.position.count*b,P=1;T>e.maxTextureSize&&(P=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*P*4*u),_=new $o(w,T,P,u);_.type=Bn,_.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let D=x[A],F=v[A],z=S[A],J=T*P*4*A;for(let Q=0;Q<D.count;Q++){let $=Q*M;d===!0&&(s.fromBufferAttribute(D,Q),w[J+$+0]=s.x,w[J+$+1]=s.y,w[J+$+2]=s.z,w[J+$+3]=0),p===!0&&(s.fromBufferAttribute(F,Q),w[J+$+4]=s.x,w[J+$+5]=s.y,w[J+$+6]=s.z,w[J+$+7]=0),y===!0&&(s.fromBufferAttribute(z,Q),w[J+$+8]=s.x,w[J+$+9]=s.y,w[J+$+10]=s.z,w[J+$+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new xe(T,P)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function S1(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var T1={[$u]:"LINEAR_TONE_MAPPING",[Ju]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};function w1(n,e,t,i,s,r){let o=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Lt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let u=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(h,u),d=new xa(-1,1,1,-1,0,1),p=null,y=null,x=!1,v,S=null,b=[],T=!1,P=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let M=0;M<b.length;M++){let C=b[M];C.setSize&&C.setSize(w,_)}},this.setEffects=function(w){b=w,T=b.length>0&&b[0].isRenderPass===!0;let _=o.width,M=o.height;b.length>0&&a===null&&(a=new On(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new On(_,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ss(_,M),r===!0&&(c.format=Bi,c.type=rr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let D=b[A];D.setSize&&D.setSize(_,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,_){if(x||w.toneMapping===hi&&b.length===0)return!1;if(S=_,_!==null){let M=_.width,C=_.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return T===!1&&w.setRenderTarget(o),v=w.toneMapping,w.toneMapping=hi,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=v,x=!0;let _=performance.now(),M=(_-P)/1e3;P=_;let C=o,A=a;for(let D=0;D<b.length;D++){let F=b[D];F.enabled!==!1&&(F.render(w,A,C,M),F.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},_t.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let D=T1[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(S),w.render(f,d),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qm=new Un,e0=new ss(1,1),t0=new na(1),n0=new $o,i0=new Ql,s0=new ta,Lm=[],Nm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Om=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gh(n,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function P1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Om.set(i),n.uniformMatrix2fv(this.addr,!1,Om),gn(t,i)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Um.set(i),n.uniformMatrix3fv(this.addr,!1,Um),gn(t,i)}}function L1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Dm.set(i),n.uniformMatrix4fv(this.addr,!1,Dm),gn(t,i)}}function N1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function xh(n){return n.version===0&&(n.compareFunction=ff,n.needsUpdate=!0),n}function G1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(e0):r=Qm,t.setTexture2D(e||r,s)}function V1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||i0,s)}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(t0):r=s0,t.setTextureCube(e||r,s)}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||n0,s)}function X1(n){switch(n){case 5126:return E1;case 35664:return A1;case 35665:return C1;case 35666:return R1;case 35674:return P1;case 35675:return I1;case 35676:return L1;case 5124:case 35670:return N1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return O1;case 5125:return F1;case 36294:return B1;case 36295:return z1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(n,e){n.uniform1fv(this.addr,e)}function j1(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function Y1(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function $1(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function J1(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z1(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K1(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q1(n,e){n.uniform1iv(this.addr,e)}function eM(n,e){n.uniform2iv(this.addr,e)}function tM(n,e){n.uniform3iv(this.addr,e)}function nM(n,e){n.uniform4iv(this.addr,e)}function iM(n,e){n.uniform1uiv(this.addr,e)}function sM(n,e){n.uniform2uiv(this.addr,e)}function rM(n,e){n.uniform3uiv(this.addr,e)}function oM(n,e){n.uniform4uiv(this.addr,e)}function aM(n,e,t){let i=this.cache,s=e.length,r=gh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=xh(e0):o=Qm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function lM(n,e,t){let i=this.cache,s=e.length,r=gh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||i0,r[o])}function cM(n,e,t){let i=this.cache,s=e.length,r=gh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xh(t0):o=s0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function hM(n,e,t){let i=this.cache,s=e.length,r=gh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||n0,r[o])}function uM(n){switch(n){case 5126:return q1;case 35664:return j1;case 35665:return Y1;case 35666:return $1;case 35674:return J1;case 35675:return Z1;case 35676:return K1;case 5124:case 35670:return Q1;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}var Pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}},If=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}},Lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Af=/(\w+)(\])?(\[|\.)?/g;function Fm(n,e){n.seq.push(e),n.map[e.id]=e}function fM(n,e,t){let i=n.name,s=i.length;for(Af.lastIndex=0;;){let r=Af.exec(i),o=Af.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(t,c===void 0?new Pf(a,n,e):new If(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Lf(a),Fm(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var dM=37297,pM=0;function mM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zm=new st;function gM(n){_t._getMatrix(zm,_t.workingColorSpace,n);let e=`mat3( ${zm.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case jo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mM(n.getShaderSource(e),a)}else return r}function xM(n,e){let t=gM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _M={[$u]:"Linear",[Ju]:"Reinhard",[Zu]:"Cineon",[Ku]:"ACESFilmic",[ef]:"AgX",[Ma]:"Neutral",[Qu]:"Custom"};function vM(n,e){let t=_M[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uh=new W;function yM(){_t.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),e=uh.y.toFixed(4),t=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function bM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function SM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function La(n){return n!==""}function Gm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(n){return n.replace(TM,wM)}function wM(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nf(t)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(n){return n.replace(EM,AM)}function AM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var CM={[_a]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function RM(n){return CM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[Ps]:"ENVMAP_MODE_REFRACTION"};function IM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[ya]:"ENVMAP_BLENDING_MULTIPLY",[rm]:"ENVMAP_BLENDING_MIX",[om]:"ENVMAP_BLENDING_ADD"};function NM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":LM[n.combine]||"ENVMAP_BLENDING_NONE"}function DM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=RM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IM(t),u=NM(t),f=MM(t),d=bM(r),p=s.createProgram(),y,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),x.length>0&&(x+=`
`)):(y=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),x=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?lt.tonemapping_pars_fragment:"",t.toneMapping!==hi?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,xM("linearToOutputTexel",t.outputColorSpace),yM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=Nf(o),o=Gm(o,t),o=Vm(o,t),a=Nf(a),a=Gm(a,t),a=Vm(a,t),o=Hm(o),a=Hm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=v+y+o,b=v+x+a,T=Bm(s,s.VERTEX_SHADER,S),P=Bm(s,s.FRAGMENT_SHADER,b);s.attachShader(p,T),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(T)||"",z=s.getShaderInfoLog(P)||"",J=D.trim(),Q=F.trim(),$=z.trim(),U=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,P);else{let O=km(s,T,"vertex"),G=km(s,P,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+J+`
`+O+`
`+G)}else J!==""?tt("WebGLProgram: Program Info Log:",J):(Q===""||$==="")&&(Y=!1);Y&&(A.diagnostics={runnable:U,programLog:J,vertexShader:{log:Q,prefix:y},fragmentShader:{log:$,prefix:x}})}s.deleteShader(T),s.deleteShader(P),_=new no(s,p),M=SM(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,dM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=P,this}var UM=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uf(e),t.set(e,i)),i}},Uf=class{constructor(e){this.id=UM++,this.code=e,this.usedTimes=0}};function OM(n){return n===Is||n===Ca||n===Ra}function FM(n,e,t,i,s,r){let o=new Jo,a=new Df,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,C,A,D,F){let z=A.fog,J=D.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||Q,$),Y=f[_.type],O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let G=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,le=G!==void 0?G.length:0,ue=0;J.morphAttributes.position!==void 0&&(ue=1),J.morphAttributes.normal!==void 0&&(ue=2),J.morphAttributes.color!==void 0&&(ue=3);let _e,ee,me,Ee;if(Y){let ge=ki[Y];_e=ge.vertexShader,ee=ge.fragmentShader}else{_e=_.vertexShader,ee=_.fragmentShader;let ge=a.getVertexShaderStage(_),Ke=a.getFragmentShaderStage(_);a.update(_,ge,Ke),me=ge.id,Ee=Ke.id}let We=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),qe=D.isInstancedMesh===!0,Ut=D.isBatchedMesh===!0,Je=!!_.map,Qe=!!_.matcap,gt=!!U,he=gt&&U.isPMREMTexture===!0,ye=!!_.aoMap,ve=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,it=!!_.displacementMap,He=!!_.emissiveMap,at=!!_.metalnessMap,ct=!!_.roughnessMap,bt=_.anisotropy>0,Z=_.clearcoat>0,At=_.diffuseRoughness>0,ht=_.dispersion>0,Ot=_.retroreflectivity>0,be=_.iridescence>0,qt=_.sheen>0,Ze=_.transmission>0,H=bt&&!!_.anisotropyMap,g=Z&&!!_.clearcoatMap,m=Z&&!!_.clearcoatNormalMap,E=Z&&!!_.clearcoatRoughnessMap,L=At&&!!_.diffuseRoughnessMap,R=be&&!!_.iridescenceMap,X=be&&!!_.iridescenceThicknessMap,V=qt&&!!_.sheenColorMap,k=qt&&!!_.sheenRoughnessMap,B=!!_.specularMap,se=!!_.specularColorMap,q=!!_.specularIntensityMap,N=Ze&&!!_.transmissionMap,j=Ze&&!!_.thicknessMap,re=!!_.gradientMap,ce=!!_.alphaMap,pe=_.alphaTest>0,de=!!_.alphaHash,Le=!!_.extensions,fe=hi;_.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Ge=he?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ie={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:ee,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:Ut,batchingColor:Ut&&D._colorsTexture!==null,instancing:qe,instancingColor:qe&&D.instanceColor!==null,instancingMorph:qe&&D.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Je,matcap:Qe,envMap:gt,envMapMode:gt&&U.mapping,envMapPMREM:he,envMapMaxLod:he?Ge.length-1:null,envMapSize:he?Ge[0].width:null,aoMap:ye,lightMap:ve,bumpMap:Oe,normalMap:Me,displacementMap:it,emissiveMap:He,normalMapObjectSpace:Me&&_.normalMapType===cm,normalMapTangentSpace:Me&&_.normalMapType===Pa,packedNormalMap:Me&&_.normalMapType===Pa&&OM(_.normalMap.format),metalnessMap:at,roughnessMap:ct,anisotropy:bt,anisotropyMap:H,clearcoat:Z,clearcoatMap:g,clearcoatNormalMap:m,clearcoatRoughnessMap:E,diffuseRoughness:At,diffuseRoughnessMap:L,dispersion:ht,retroreflection:Ot,iridescence:be,iridescenceMap:R,iridescenceThicknessMap:X,sheen:qt,sheenColorMap:V,sheenRoughnessMap:k,specularMap:B,specularColorMap:se,specularIntensityMap:q,transmission:Ze,transmissionMap:N,thicknessMap:j,gradientMap:re,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:pe,alphaHash:de,combine:_.combine,mapUv:Je&&d(_.map.channel),aoMapUv:ye&&d(_.aoMap.channel),lightMapUv:ve&&d(_.lightMap.channel),bumpMapUv:Oe&&d(_.bumpMap.channel),normalMapUv:Me&&d(_.normalMap.channel),displacementMapUv:it&&d(_.displacementMap.channel),emissiveMapUv:He&&d(_.emissiveMap.channel),metalnessMapUv:at&&d(_.metalnessMap.channel),roughnessMapUv:ct&&d(_.roughnessMap.channel),anisotropyMapUv:H&&d(_.anisotropyMap.channel),clearcoatMapUv:g&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:m&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:E&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:R&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:V&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:k&&d(_.sheenRoughnessMap.channel),specularMapUv:B&&d(_.specularMap.channel),specularColorMapUv:se&&d(_.specularColorMap.channel),specularIntensityMapUv:q&&d(_.specularIntensityMap.channel),transmissionMapUv:N&&d(_.transmissionMap.channel),thicknessMapUv:j&&d(_.thicknessMap.channel),alphaMapUv:ce&&d(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Me||bt),vertexNormals:!!J.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(Je||ce),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||J.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Je&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(x(M,_),v(M,_)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let M=f[_.type],C;if(M){let A=ki[M];C=ch.clone(A.uniforms)}else C=_.uniforms;return C}function b(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new DM(n,M,_,s),c.push(C),h.set(M,C)),C}function T(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:b,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:w}}function BM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,x,v){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:v},n[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=p,S.materialVariant=o(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=x,S.group=v),e++,S}function l(f,d,p,y,x,v,S){S.reversedDepth===!0&&(x=-x);let b=a(f,d,p,y,x,v);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,y,x,v){let S=a(f,d,p,y,x,v);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,d){t.length>1&&t.sort(f||zM),i.length>1&&i.sort(d||Xm),s.length>1&&s.sort(d||Xm)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qm,n.set(i,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ue};break;case"SpotLight":t={position:new W,direction:new W,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function VM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var HM=0;function WM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function XM(n){let e=new GM,t=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Tt,o=new Tt;function a(c){let h=0,u=0,f=0,d=0,p=0,y=0,x=0,v=0,S=0,b=0,T=0,P=0,w=0,_=0,M=0,C=0;c.sort(WM);for(let D=0,F=c.length;D<F;D++){let z=c[D],J=z.color,Q=z.intensity,$=z.distance,U=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Is?U=z.shadow.map.texture:U=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=J.r*Q,u+=J.g*Q,f+=J.b*Q;else if(z.isSunLight){let Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let O=z.shadow,G=t.get(z);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=U;let le=O.getViewportCount();for(let ue=0;ue<le;ue++)i.sunShadowMatrix[y+ue]=O.getMatrix(ue),i.sunShadowCascade[y+ue]=O._cascadeData[ue];y+=le,p++}i.sun[d]=Y,d++}else if(z.isDirectionalLight){let Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let O=z.shadow,G=t.get(z);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.directionalShadow[x]=G,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=z.shadow.matrix,P++}i.directional[x]=Y,x++}else if(z.isSpotLight){let Y=e.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(J).multiplyScalar(Q),Y.distance=$,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,i.spot[S]=Y;let O=z.shadow;if(z.map&&(i.spotLightMap[M]=z.map,M++,O.updateMatrices(z),z.castShadow&&C++),i.spotLightMatrix[S]=O.matrix,z.castShadow){let G=t.get(z);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.spotShadow[S]=G,i.spotShadowMap[S]=U,_++}S++}else if(z.isRectAreaLight){let Y=e.get(z);Y.color.copy(J).multiplyScalar(Q),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),i.rectArea[b]=Y,b++}else if(z.isPointLight){let Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let O=z.shadow,G=t.get(z);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=z.shadow.matrix,w++}i.point[v]=Y,v++}else if(z.isHemisphereLight){let Y=e.get(z);Y.skyColor.copy(z.color).multiplyScalar(Q),Y.groundColor.copy(z.groundColor).multiplyScalar(Q),i.hemi[T]=Y,T++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==x||A.pointLength!==v||A.spotLength!==S||A.rectAreaLength!==b||A.hemiLength!==T||A.numSunShadows!==p||A.numDirectionalShadows!==P||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=x,i.spot.length=S,i.rectArea.length=b,i.point.length=v,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=x,A.pointLength=v,A.spotLength=S,A.rectAreaLength=b,A.hemiLength=T,A.numSunShadows=p,A.numDirectionalShadows=P,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=M,i.version=HM++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,x=0,v=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let T=c[S];if(T.isSunLight){let P=i.sun[u];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(v),u++}else if(T.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),f++}else if(T.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),p++}else if(T.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(T.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),d++}else if(T.isHemisphereLight){let P=i.hemi[x];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:i}}function jm(n){let e=new XM(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(n),e.set(s,[a])):r>=o.length?(a=new jm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$M=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],JM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Ym=new Tt,Ia=new W,Cf=new W;function ZM(n,e,t){let i=new bs,s=new xe,r=new xe,o=new Bt,a=new lc,l=new cc,c={},h=t.maxTextureSize,u={[Rs]:dn,[dn]:Rs,[pn]:pn},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:jM,fragmentShader:YM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ct(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let v=this.type;this.render=function(w,_,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Sc&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(nr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=v!==this.type;z&&_.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(Q=>Q.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,Q=w.length;J<Q;J++){let $=w[J],U=$.shadow;if(U===void 0){tt("WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();s.multiply(Y),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Kr){if($.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new On(s.x,s.y,{format:Is,type:bi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),U.map.texture.name=$.name+".shadowMap",U.map.depthTexture=new ss(s.x,s.y,Bn),U.map.depthTexture.name=$.name+".shadowMapDepth",U.map.depthTexture.format=Ni,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt}else $.isPointLight?(U.map=new Na(s.x),U.map.depthTexture=new na(s.x,Mi)):(U.map=new On(s.x,s.y),U.map.depthTexture=new ss(s.x,s.y,Mi)),U.map.depthTexture.name=$.name+".shadowMap",U.map.depthTexture.format=Ni,this.type===_a?(U.map.depthTexture.compareFunction=O?uf:hf,U.map.depthTexture.minFilter=Dn,U.map.depthTexture.magFilter=Dn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let G=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();$.isPointLight!==!0&&U.updateMatrices($,M);let le=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ue=0;ue<G;ue++){let _e=U.getCamera(ue);if($.isPointLight){let ee=U.camera,me=U.matrix,Ee=$.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),Ia.setFromMatrixPosition($.matrixWorld),ee.position.copy(Ia),Cf.copy(ee.position),Cf.add($M[ue]),ee.up.copy(JM[ue]),ee.lookAt(Cf),ee.updateMatrixWorld(),me.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Ym.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ym,ee.coordinateSystem,ee.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(U.map),n.clear());let ee=U.getViewport(ue);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),F.viewport(o)}i=U.getFrustum(ue),T(_,M,_e,$,le,this.type)}U.isPointLightShadow!==!0&&this.type===Kr&&S(U,M),U.needsUpdate=!1}v=this.type,x.needsUpdate=!1,n.setRenderTarget(C,A,D)};function S(w,_){let M=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new On(s.x,s.y,{format:Is,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,M,d,y,null)}function b(w,_,M,C){let A=null,D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=A.uuid,z=_.uuid,J=c[F];J===void 0&&(J={},c[F]=J);let Q=J[z];Q===void 0&&(Q=A.clone(),J[z]=Q,_.addEventListener("dispose",P)),A=Q}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Kr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=n.properties.get(A);F.light=M}return A}function T(w,_,M,C,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Kr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let J=e.update(w),Q=w.material;if(Array.isArray(Q)){let $=J.groups;for(let U=0,Y=$.length;U<Y;U++){let O=$[U],G=Q[O.materialIndex];if(G&&G.visible){let le=b(w,G,C,D);w.onBeforeShadow(n,w,_,M,J,le,O),n.renderBufferDirect(M,null,J,le,w,O),w.onAfterShadow(n,w,_,M,J,le,O)}}}else if(Q.visible){let $=b(w,Q,C,D);w.onBeforeShadow(n,w,_,M,J,$,null),n.renderBufferDirect(M,null,J,$,w,null),w.onAfterShadow(n,w,_,M,J,$,null)}}let z=w.children;for(let J=0,Q=z.length;J<Q;J++)T(z[J],_,M,C,A,D)}function P(w){w.target.removeEventListener("dispose",P);for(let M in c){let C=c[M],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function KM(n,e){function t(){let N=!1,j=new Bt,re=null,ce=new Bt(0,0,0,0);return{setMask:function(pe){re!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),re=pe)},setLocked:function(pe){N=pe},setClear:function(pe,de,Le,fe,Ge){Ge===!0&&(pe*=fe,de*=fe,Le*=fe),j.set(pe,de,Le,fe),ce.equals(j)===!1&&(n.clearColor(pe,de,Le,fe),ce.copy(j))},reset:function(){N=!1,re=null,ce.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,re=null,ce=null,pe=null;return{setReversed:function(de){if(j!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),j=de;let fe=pe;pe=null,this.setClear(fe)}},getReversed:function(){return j},setTest:function(de){de?Re(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(de){re!==de&&!N&&(n.depthMask(de),re=de)},setFunc:function(de){if(j&&(de=ym[de]),ce!==de){switch(de){case Gl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=de}},setLocked:function(de){N=de},setClear:function(de){pe!==de&&(pe=de,j&&(de=1-de),n.clearDepth(de))},reset:function(){N=!1,re=null,ce=null,pe=null,j=!1}}}function s(){let N=!1,j=null,re=null,ce=null,pe=null,de=null,Le=null,fe=null,Ge=null;return{setTest:function(Ie){N||(Ie?Re(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){j!==Ie&&!N&&(n.stencilMask(Ie),j=Ie)},setFunc:function(Ie,ge,Ke){(re!==Ie||ce!==ge||pe!==Ke)&&(n.stencilFunc(Ie,ge,Ke),re=Ie,ce=ge,pe=Ke)},setOp:function(Ie,ge,Ke){(de!==Ie||Le!==ge||fe!==Ke)&&(n.stencilOp(Ie,ge,Ke),de=Ie,Le=ge,fe=Ke)},setLocked:function(Ie){N=Ie},setClear:function(Ie){Ge!==Ie&&(n.clearStencil(Ie),Ge=Ie)},reset:function(){N=!1,j=null,re=null,ce=null,pe=null,de=null,Le=null,fe=null,Ge=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,x=!1,v=null,S=null,b=null,T=null,P=null,w=null,_=null,M=new Ue(0,0,0),C=0,A=!1,D=null,F=null,z=null,J=null,Q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=Y>=2);let G=null,le={},ue=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),ee=new Bt().fromArray(ue),me=new Bt().fromArray(_e);function Ee(N,j,re,ce){let pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(N,de),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<re;Le++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(j+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}let We={};We[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Re(n.DEPTH_TEST),o.setFunc(Fr),Me(!1),it(Wu),Re(n.CULL_FACE),ve(nr);function Re(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function qe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ut(N,j){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===j&&f[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),f[n.DRAW_FRAMEBUFFER]=j,f[n.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(n.bindFramebuffer(N,j),f[N]=j,!0)}function Je(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function Qe(N,j){let re=p,ce=!1;if(N){re=d.get(j),re===void 0&&(re=[],d.set(j,re));let pe=N.textures;if(re.length!==pe.length||re[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Le=pe.length;de<Le;de++)re[de]=n.COLOR_ATTACHMENT0+de;re.length=pe.length,ce=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ce=!0);ce&&n.drawBuffers(re)}function gt(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let he={[ir]:n.FUNC_ADD,[Vp]:n.FUNC_SUBTRACT,[Hp]:n.FUNC_REVERSE_SUBTRACT};he[Wp]=n.MIN,he[Xp]=n.MAX;let ye={[qp]:n.ZERO,[jp]:n.ONE,[Yp]:n.SRC_COLOR,[ju]:n.SRC_ALPHA,[em]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Jp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[Yu]:n.ONE_MINUS_SRC_ALPHA,[Qp]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[nm]:n.ONE_MINUS_CONSTANT_COLOR,[im]:n.CONSTANT_ALPHA,[sm]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(N,j,re,ce,pe,de,Le,fe,Ge,Ie){if(N===nr){x===!0&&(qe(n.BLEND),x=!1);return}if(x===!1&&(Re(n.BLEND),x=!0),N!==Gp){if(N!==v||Ie!==A){if((S!==ir||P!==ir)&&(n.blendEquation(n.FUNC_ADD),S=ir,P=ir),Ie)switch(N){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",N);break}else switch(N){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",N);break}b=null,T=null,w=null,_=null,M.set(0,0,0),C=0,v=N,A=Ie}return}pe=pe||j,de=de||re,Le=Le||ce,(j!==S||pe!==P)&&(n.blendEquationSeparate(he[j],he[pe]),S=j,P=pe),(re!==b||ce!==T||de!==w||Le!==_)&&(n.blendFuncSeparate(ye[re],ye[ce],ye[de],ye[Le]),b=re,T=ce,w=de,_=Le),(fe.equals(M)===!1||Ge!==C)&&(n.blendColor(fe.r,fe.g,fe.b,Ge),M.copy(fe),C=Ge),v=N,A=!1}function Oe(N,j){N.side===pn?qe(n.CULL_FACE):Re(n.CULL_FACE);let re=N.side===dn;j&&(re=!re),Me(re),N.blending===Qr&&N.transparent===!1?ve(nr):ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;a.setTest(ce),ce&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function it(N){N!==zp?(Re(n.CULL_FACE),N!==F&&(N===Wu?n.cullFace(n.BACK):N===kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),F=N}function He(N){N!==z&&(U&&n.lineWidth(N),z=N)}function at(N,j,re){N?(Re(n.POLYGON_OFFSET_FILL),(J!==j||Q!==re)&&(J=j,Q=re,o.getReversed()&&(j=-j,re=-re),n.polygonOffset(j,re))):qe(n.POLYGON_OFFSET_FILL)}function ct(N){N?Re(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function bt(N){N===void 0&&(N=n.TEXTURE0+$-1),G!==N&&(n.activeTexture(N),G=N)}function Z(N,j,re){re===void 0&&(G===null?re=n.TEXTURE0+$-1:re=G);let ce=le[re];ce===void 0&&(ce={type:void 0,texture:void 0},le[re]=ce),(ce.type!==N||ce.texture!==j)&&(G!==re&&(n.activeTexture(re),G=re),n.bindTexture(N,j||We[N]),ce.type=N,ce.texture=j)}function At(){let N=le[G];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function Ot(){try{n.compressedTexImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function be(){try{n.texSubImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function qt(){try{n.texSubImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function Ze(){try{n.compressedTexSubImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function H(){try{n.compressedTexSubImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function g(){try{n.texStorage2D(...arguments)}catch(N){et("WebGLState:",N)}}function m(){try{n.texStorage3D(...arguments)}catch(N){et("WebGLState:",N)}}function E(){try{n.texImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function L(){try{n.texImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function R(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function X(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function V(N){ee.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ee.copy(N))}function k(N){me.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function B(N,j){let re=c.get(j);re===void 0&&(re=new WeakMap,c.set(j,re));let ce=re.get(N);ce===void 0&&(ce=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,ce,ce),re.set(N,ce))}function se(N,j,re){let pe=c.get(j).get(N);l[pe]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,re),l[pe]=re)}function q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,le={},f={},l={},d=new WeakMap,p=[],y=null,x=!1,v=null,S=null,b=null,T=null,P=null,w=null,_=null,M=new Ue(0,0,0),C=0,A=!1,D=null,F=null,z=null,J=null,Q=null,ee.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Re,disable:qe,bindFramebuffer:Ut,getBoundFramebuffer:Je,drawBuffers:Qe,useProgram:gt,setBlending:ve,setMaterial:Oe,setFlipSided:Me,setCullFace:it,setLineWidth:He,setPolygonOffset:at,setScissorTest:ct,activeTexture:bt,bindTexture:Z,unbindTexture:At,compressedTexImage2D:ht,compressedTexImage3D:Ot,texImage2D:E,texImage3D:L,pixelStorei:X,getParameter:R,updateUBOMapping:B,uniformBlockBinding:se,texStorage2D:g,texStorage3D:m,texSubImage2D:be,texSubImage3D:qt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:H,scissor:V,viewport:k,reset:q}}function QM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(g=>p.delete(g)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(g,m){return x?new OffscreenCanvas(g,m):Yo("canvas")}function S(g,m,E){let L=1,R=H(g);if((R.width>E||R.height>E)&&(L=E/Math.max(R.width,R.height)),L<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){let X=Math.floor(L*R.width),V=Math.floor(L*R.height);f===void 0&&(f=v(X,V));let k=m?v(X,V):f;return k.width=X,k.height=V,k.getContext("2d").drawImage(g,0,0,X,V),tt("WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+X+"x"+V+")."),k}else return"data"in g&&tt("WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),g;return g}function b(g){return g.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:g.generateMipmaps}function T(g){n.generateMipmap(g)}function P(g){return g.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?n.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(g,m,E,L,R,X=!1){if(g!==null){if(n[g]!==void 0)return n[g];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let V;L&&(V=e.get("EXT_texture_norm16"),V||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=m;if(m===n.RED&&(E===n.FLOAT&&(k=n.R32F),E===n.HALF_FLOAT&&(k=n.R16F),E===n.UNSIGNED_BYTE&&(k=n.R8),E===n.UNSIGNED_SHORT&&V&&(k=V.R16_EXT),E===n.SHORT&&V&&(k=V.R16_SNORM_EXT)),m===n.RED_INTEGER&&(E===n.UNSIGNED_BYTE&&(k=n.R8UI),E===n.UNSIGNED_SHORT&&(k=n.R16UI),E===n.UNSIGNED_INT&&(k=n.R32UI),E===n.BYTE&&(k=n.R8I),E===n.SHORT&&(k=n.R16I),E===n.INT&&(k=n.R32I)),m===n.RG&&(E===n.FLOAT&&(k=n.RG32F),E===n.HALF_FLOAT&&(k=n.RG16F),E===n.UNSIGNED_BYTE&&(k=n.RG8),E===n.UNSIGNED_SHORT&&V&&(k=V.RG16_EXT),E===n.SHORT&&V&&(k=V.RG16_SNORM_EXT)),m===n.RG_INTEGER&&(E===n.UNSIGNED_BYTE&&(k=n.RG8UI),E===n.UNSIGNED_SHORT&&(k=n.RG16UI),E===n.UNSIGNED_INT&&(k=n.RG32UI),E===n.BYTE&&(k=n.RG8I),E===n.SHORT&&(k=n.RG16I),E===n.INT&&(k=n.RG32I)),m===n.RGB_INTEGER&&(E===n.UNSIGNED_BYTE&&(k=n.RGB8UI),E===n.UNSIGNED_SHORT&&(k=n.RGB16UI),E===n.UNSIGNED_INT&&(k=n.RGB32UI),E===n.BYTE&&(k=n.RGB8I),E===n.SHORT&&(k=n.RGB16I),E===n.INT&&(k=n.RGB32I)),m===n.RGBA_INTEGER&&(E===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),E===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),E===n.UNSIGNED_INT&&(k=n.RGBA32UI),E===n.BYTE&&(k=n.RGBA8I),E===n.SHORT&&(k=n.RGBA16I),E===n.INT&&(k=n.RGBA32I)),m===n.RGB&&(E===n.UNSIGNED_SHORT&&V&&(k=V.RGB16_EXT),E===n.SHORT&&V&&(k=V.RGB16_SNORM_EXT),E===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),E===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),m===n.RGBA){let B=X?jo:_t.getTransfer(R);E===n.FLOAT&&(k=n.RGBA32F),E===n.HALF_FLOAT&&(k=n.RGBA16F),E===n.UNSIGNED_BYTE&&(k=B===It?n.SRGB8_ALPHA8:n.RGBA8),E===n.UNSIGNED_SHORT&&V&&(k=V.RGBA16_EXT),E===n.SHORT&&V&&(k=V.RGBA16_SNORM_EXT),E===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),E===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function _(g,m){let E;return g?m===null||m===Mi||m===rr?E=n.DEPTH24_STENCIL8:m===Bn?E=n.DEPTH32F_STENCIL8:m===eo&&(E=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Mi||m===rr?E=n.DEPTH_COMPONENT24:m===Bn?E=n.DEPTH_COMPONENT32F:m===eo&&(E=n.DEPTH_COMPONENT16),E}function M(g,m){return b(g)===!0||g.isFramebufferTexture&&g.minFilter!==Jt&&g.minFilter!==Dn?Math.log2(Math.max(m.width,m.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?m.mipmaps.length:1}function C(g){let m=new WeakRef(g);i.get(g).__ref=m,p.add(m),y.register(g,m,m)}function A(g){let m=i.get(g).__ref;m!==void 0&&(p.delete(m),y.unregister(m))}function D(g){z(g.target)}function F(g){J(g.target)}function z(g){g.removeEventListener("dispose",D),A(g),$(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&u.delete(g)}function J(g){g.removeEventListener("dispose",F),A(g),Y(g)}function Q(){for(let g of p){let m=g.deref();m!==void 0&&(m.isRenderTarget===!0?J(m):z(m))}p.clear(),u.clear()}function $(g){let m=i.get(g);if(m.__webglInit===void 0)return;let E=g.source,L=d.get(E);if(L){let R=L[m.__cacheKey];R.usedTimes--,R.usedTimes===0&&U(g),Object.keys(L).length===0&&d.delete(E)}i.remove(g)}function U(g){let m=i.get(g);n.deleteTexture(m.__webglTexture);let E=g.source,L=d.get(E);delete L[m.__cacheKey],o.memory.textures--}function Y(g){let m=i.get(g);m.__depthDisposeCallback&&m.__depthDisposeCallback();let E=g.depthTexture;if(E&&E.renderTarget===g&&z(E),g.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(m.__webglFramebuffer[R]))for(let X=0;X<m.__webglFramebuffer[R].length;X++)n.deleteFramebuffer(m.__webglFramebuffer[R][X]);else n.deleteFramebuffer(m.__webglFramebuffer[R]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[R])}else{if(Array.isArray(m.__webglFramebuffer))for(let R=0;R<m.__webglFramebuffer.length;R++)n.deleteFramebuffer(m.__webglFramebuffer[R]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let R=0;R<m.__webglColorRenderbuffer.length;R++)m.__webglColorRenderbuffer[R]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[R]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=g.textures;for(let R=0,X=L.length;R<X;R++){let V=i.get(L[R]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(L[R])}i.remove(g)}let O=0;function G(){O=0}function le(){return O}function ue(g){O=g}function _e(){let g=O;return g>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,g}function ee(g){let m=[];return m.push(g.wrapS),m.push(g.wrapT),m.push(g.wrapR||0),m.push(g.magFilter),m.push(g.minFilter),m.push(g.anisotropy),m.push(g.internalFormat),m.push(g.format),m.push(g.type),m.push(g.generateMipmaps),m.push(g.mipmapsAutoUpdate),m.push(g.premultiplyAlpha),m.push(g.flipY),m.push(g.unpackAlignment),m.push(g.colorSpace),m.join()}function me(g,m){let E=i.get(g);if(g.isVideoTexture&&qt(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&E.__version!==g.version){let L=g.image;if(L===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(E,g,m);return}}else g.isExternalTexture&&(E.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,E.__webglTexture,n.TEXTURE0+m)}function Ee(g,m){let E=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&E.__version!==g.version){ve(E,g,m);return}else g.isExternalTexture&&(E.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,E.__webglTexture,n.TEXTURE0+m)}function We(g,m){let E=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&E.__version!==g.version){ve(E,g,m);return}t.bindTexture(n.TEXTURE_3D,E.__webglTexture,n.TEXTURE0+m)}function Re(g,m){let E=i.get(g);if(g.version>0&&E.__version!==g.version){Oe(E,g,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+m)}let qe={[Ms]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},Ut={[Jt]:n.NEAREST,[Tc]:n.NEAREST_MIPMAP_NEAREST,[nf]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[am]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},Je={[um]:n.NEVER,[ff]:n.ALWAYS,[fm]:n.LESS,[hf]:n.LEQUAL,[dm]:n.EQUAL,[uf]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function Qe(g,m){let E=m.magFilter,L=m.minFilter;if(m.type===Bn&&m.format!==Ni&&m.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((E!==Jt||L!==Jt&&L!==Tc)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),E=Jt,L=L!==Jt&&L!==Dn&&m.mipmaps.length>0?Tc:Jt),n.texParameteri(g,n.TEXTURE_WRAP_S,qe[m.wrapS]),n.texParameteri(g,n.TEXTURE_WRAP_T,qe[m.wrapT]),(g===n.TEXTURE_3D||g===n.TEXTURE_2D_ARRAY)&&n.texParameteri(g,n.TEXTURE_WRAP_R,qe[m.wrapR]),n.texParameteri(g,n.TEXTURE_MAG_FILTER,Ut[E]),n.texParameteri(g,n.TEXTURE_MIN_FILTER,Ut[L]),m.compareFunction&&(n.texParameteri(g,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(g,n.TEXTURE_COMPARE_FUNC,Je[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Jt||m.minFilter!==nf&&m.minFilter!==sr||m.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");n.texParameterf(g,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function gt(g,m){let E=!1;g.__webglInit===void 0&&(g.__webglInit=!0,m.addEventListener("dispose",D),C(m));let L=m.source,R=d.get(L);R===void 0&&(R={},d.set(L,R));let X=ee(m);if(X!==g.__cacheKey){R[X]===void 0&&(R[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,E=!0),R[X].usedTimes++;let V=R[g.__cacheKey];V!==void 0&&(R[g.__cacheKey].usedTimes--,V.usedTimes===0&&U(m)),g.__cacheKey=X,g.__webglTexture=R[X].texture}return E}function he(g,m,E){return Math.floor(Math.floor(g/E)/m)}function ye(g,m,E,L){let X=g.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,m.width,m.height,E,L,m.data);else{X.sort((q,N)=>q.start-N.start);let V=0;for(let q=1;q<X.length;q++){let N=X[V],j=X[q],re=N.start+N.count,ce=he(j.start,m.width,4),pe=he(N.start,m.width,4);j.start<=re+1&&ce===pe&&he(j.start+j.count-1,m.width,4)===ce?N.count=Math.max(N.count,j.start+j.count-N.start):(++V,X[V]=j)}X.length=V+1;let k=t.getParameter(n.UNPACK_ROW_LENGTH),B=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,m.width);for(let q=0,N=X.length;q<N;q++){let j=X[q],re=Math.floor(j.start/4),ce=Math.ceil(j.count/4),pe=re%m.width,de=Math.floor(re/m.width),Le=ce,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,de),t.texSubImage2D(n.TEXTURE_2D,0,pe,de,Le,fe,E,L,m.data)}g.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function ve(g,m,E){let L=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(L=n.TEXTURE_3D);let R=gt(g,m),X=m.source;t.bindTexture(L,g.__webglTexture,n.TEXTURE0+E);let V=i.get(X);if(X.version!==V.__version||R===!0){if(t.activeTexture(n.TEXTURE0+E),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let fe=_t.getPrimaries(_t.workingColorSpace),Ge=m.colorSpace===as?null:_t.getPrimaries(m.colorSpace),Ie=m.colorSpace===as||fe===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment);let B=S(m.image,!1,s.maxTextureSize);B=Ze(m,B);let se=r.convert(m.format,m.colorSpace),q=r.convert(m.type),N=w(m.internalFormat,se,q,m.normalized,m.colorSpace,m.isVideoTexture);Qe(L,m);let j,re=m.mipmaps,ce=m.isVideoTexture!==!0,pe=V.__version===void 0||R===!0,de=X.dataReady,Le=M(m,B);if(m.isDepthTexture)N=_(m.format===Bi,m.type),pe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,N,B.width,B.height):t.texImage2D(n.TEXTURE_2D,0,N,B.width,B.height,0,se,q,null));else if(m.isDataTexture)if(re.length>0){ce&&pe&&t.texStorage2D(n.TEXTURE_2D,Le,N,re[0].width,re[0].height);for(let fe=0,Ge=re.length;fe<Ge;fe++)j=re[fe],ce?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,j.width,j.height,se,q,j.data):t.texImage2D(n.TEXTURE_2D,fe,N,j.width,j.height,0,se,q,j.data);m.generateMipmaps=!1}else ce?(pe&&t.texStorage2D(n.TEXTURE_2D,Le,N,B.width,B.height),de&&ye(m,B,se,q)):t.texImage2D(n.TEXTURE_2D,0,N,B.width,B.height,0,se,q,B.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){ce&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,N,re[0].width,re[0].height,B.depth);for(let fe=0,Ge=re.length;fe<Ge;fe++)if(j=re[fe],m.format!==Si)if(se!==null)if(ce){if(de)if(m.layerUpdates.size>0){let Ie=Mf(j.width,j.height,m.format,m.type);for(let ge of m.layerUpdates){let Ke=j.data.subarray(ge*Ie/j.data.BYTES_PER_ELEMENT,(ge+1)*Ie/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,ge,j.width,j.height,1,se,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,j.width,j.height,B.depth,se,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,N,j.width,j.height,B.depth,0,j.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,j.width,j.height,B.depth,se,q,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,N,j.width,j.height,B.depth,0,se,q,j.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{ce&&pe&&t.texStorage2D(n.TEXTURE_2D,Le,N,re[0].width,re[0].height);for(let fe=0,Ge=re.length;fe<Ge;fe++)j=re[fe],m.format!==Si?se!==null?ce?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,j.width,j.height,se,j.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,N,j.width,j.height,0,j.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,j.width,j.height,se,q,j.data):t.texImage2D(n.TEXTURE_2D,fe,N,j.width,j.height,0,se,q,j.data)}else if(m.isDataArrayTexture)if(ce){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,N,B.width,B.height,B.depth),de)if(m.layerUpdates.size>0){let fe=Mf(B.width,B.height,m.format,m.type);for(let Ge of m.layerUpdates){let Ie=B.data.subarray(Ge*fe/B.data.BYTES_PER_ELEMENT,(Ge+1)*fe/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,B.width,B.height,1,se,q,Ie)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,se,q,B.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,B.width,B.height,B.depth,0,se,q,B.data);else if(m.isData3DTexture)ce?(pe&&t.texStorage3D(n.TEXTURE_3D,Le,N,B.width,B.height,B.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,se,q,B.data)):t.texImage3D(n.TEXTURE_3D,0,N,B.width,B.height,B.depth,0,se,q,B.data);else if(m.isFramebufferTexture){if(pe)if(ce)t.texStorage2D(n.TEXTURE_2D,Le,N,B.width,B.height);else{let fe=B.width,Ge=B.height;for(let Ie=0;Ie<Le;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,N,fe,Ge,0,se,q,null),fe>>=1,Ge>>=1}}else if(m.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),B.hasAttribute("drawable")||B.setAttribute("drawable",""),B.parentNode!==fe){fe.appendChild(B),u.add(m),fe.onpaint=Ke=>{let pt=Ke.changedElements;for(let jt of u)pt.includes(jt.image)&&(jt.needsUpdate=!0)},fe.requestPaint();return}let Ge;try{Ge=fe.getElementImageDefaultSize(B)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;fe.requestPaint();return}let Ie=Math.ceil(Ge.width),ge=Math.ceil(Ge.height);if(Ie===0||ge===0)return;(pe||g.__width!==Ie||g.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),g.__width=Ie,g.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,B,{width:Ie,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&pe){let fe=H(re[0]);t.texStorage2D(n.TEXTURE_2D,Le,N,fe.width,fe.height)}for(let fe=0,Ge=re.length;fe<Ge;fe++)j=re[fe],ce?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,se,q,j):t.texImage2D(n.TEXTURE_2D,fe,N,se,q,j);m.generateMipmaps=!1}else if(ce){if(pe){let fe=H(B);t.texStorage2D(n.TEXTURE_2D,Le,N,fe.width,fe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,q,B)}else t.texImage2D(n.TEXTURE_2D,0,N,se,q,B);b(m)&&m.mipmapsAutoUpdate===!0&&T(L),V.__version=X.version,m.onUpdate&&m.onUpdate(m)}g.__version=m.version}function Oe(g,m,E){if(m.image.length!==6)return;let L=gt(g,m),R=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,g.__webglTexture,n.TEXTURE0+E);let X=i.get(R);if(R.version!==X.__version||L===!0){t.activeTexture(n.TEXTURE0+E);let V=_t.getPrimaries(_t.workingColorSpace),k=m.colorSpace===as?null:_t.getPrimaries(m.colorSpace),B=m.colorSpace===as||V===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let se=m.isCompressedTexture||m.image[0].isCompressedTexture,q=m.image[0]&&m.image[0].isDataTexture,N=[];for(let ge=0;ge<6;ge++)!se&&!q?N[ge]=S(m.image[ge],!0,s.maxCubemapSize):N[ge]=q?m.image[ge].image:m.image[ge],N[ge]=Ze(m,N[ge]);let j=N[0],re=r.convert(m.format,m.colorSpace),ce=r.convert(m.type),pe=w(m.internalFormat,re,ce,m.normalized,m.colorSpace),de=m.isVideoTexture!==!0,Le=X.__version===void 0||L===!0,fe=R.dataReady,Ge=M(m,j);Qe(n.TEXTURE_CUBE_MAP,m);let Ie;if(m.isDepthTexture){if(pe=_(m.format===Bi,m.type),Le)if(de)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,j.width,j.height,0,re,ce,null)}else if(se){de&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,j.width,j.height);for(let ge=0;ge<6;ge++){Ie=N[ge].mipmaps;for(let Ke=0;Ke<Ie.length;Ke++){let pt=Ie[Ke];m.format!==Si?re!==null?de?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,pt.width,pt.height,re,pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,pe,pt.width,pt.height,0,pt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,pt.width,pt.height,re,ce,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,pe,pt.width,pt.height,0,re,ce,pt.data)}}}else{if(Ie=m.mipmaps,de&&Le){Ie.length>0&&Ge++;let ge=H(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(q){de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,N[ge].width,N[ge].height,re,ce,N[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,N[ge].width,N[ge].height,0,re,ce,N[ge].data);for(let Ke=0;Ke<Ie.length;Ke++){let jt=Ie[Ke].image[ge].image;de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,jt.width,jt.height,re,ce,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,pe,jt.width,jt.height,0,re,ce,jt.data)}}else{de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,re,ce,N[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,re,ce,N[ge]);for(let Ke=0;Ke<Ie.length;Ke++){let pt=Ie[Ke];de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,re,ce,pt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,pe,re,ce,pt.image[ge])}}}b(m)&&m.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),X.__version=R.version,m.onUpdate&&m.onUpdate(m)}g.__version=m.version}function Me(g,m,E,L,R,X){let V=r.convert(E.format,E.colorSpace),k=r.convert(E.type),B=w(E.internalFormat,V,k,E.normalized,E.colorSpace),se=i.get(m),q=i.get(E);if(q.__renderTarget=m,!se.__hasExternalTextures){let N=Math.max(1,m.width>>X),j=Math.max(1,m.height>>X);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,X,B,N,j,m.depth,0,V,k,null):t.texImage2D(R,X,B,N,j,0,V,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,g),be(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,R,q.__webglTexture,0,Ot(m)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,R,q.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(g,m,E){if(n.bindRenderbuffer(n.RENDERBUFFER,g),m.depthBuffer){let L=m.depthTexture,R=L&&L.isDepthTexture?L.type:null,X=_(m.stencilBuffer,R),V=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(m)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(m),X,m.width,m.height):E?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(m),X,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,X,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,g)}else{let L=m.textures;for(let R=0;R<L.length;R++){let X=L[R],V=r.convert(X.format,X.colorSpace),k=r.convert(X.type),B=w(X.internalFormat,V,k,X.normalized,X.colorSpace);be(m)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(m),B,m.width,m.height):E?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(m),B,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,B,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(g,m,E){let L=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,g),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let R=i.get(m.depthTexture);R.__renderTarget=m;let X=L?m.depthTexture.image[0]:m.depthTexture.image;(!R.__webglTexture||X.width!==m.width||X.height!==m.height)&&(X.width=m.width,X.height=m.height,m.depthTexture.needsUpdate=!0),L?Re(m.depthTexture,0):me(m.depthTexture,0);let V=R.__webglTexture,k=Ot(m),B=L?n.TEXTURE_CUBE_MAP_POSITIVE_X+E:n.TEXTURE_2D,se=m.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(m.depthTexture.format===Ni)be(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,B,V,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,se,B,V,0);else if(m.depthTexture.format===Bi)be(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,B,V,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,se,B,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(g){let m=i.get(g),E=g.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==g.depthTexture){let L=g.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),L){let R=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,L.removeEventListener("dispose",R)};L.addEventListener("dispose",R),m.__depthDisposeCallback=R}m.__boundDepthTexture=L}if(g.depthTexture&&!m.__autoAllocateDepthBuffer)if(E)for(let L=0;L<6;L++)He(m.__webglFramebuffer[L],g,L);else g.texture.mipmaps.length>0?He(m.__webglFramebuffer[0],g,0):He(m.__webglFramebuffer,g,0);else if(E){m.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[L]),m.__webglDepthbuffer[L]===void 0)m.__webglDepthbuffer[L]=n.createRenderbuffer(),it(m.__webglDepthbuffer[L],g,!1);else{let R=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=m.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,X)}}else if(g.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),it(m.__webglDepthbuffer,g,!1);else{let R=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,X)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(g,m,E){let L=i.get(g);m!==void 0&&Me(L.__webglFramebuffer,g,g.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),E!==void 0&&at(g)}function bt(g){let m=g.texture,E=i.get(g),L=i.get(m);g.addEventListener("dispose",F),C(g);let R=g.textures,X=g.isWebGLCubeRenderTarget===!0,V=R.length>1;if(V||(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=m.version,o.memory.textures++),X){E.__webglFramebuffer=[];for(let k=0;k<6;k++)if(m.mipmaps.length>0){E.__webglFramebuffer[k]=[];for(let B=0;B<m.mipmaps.length;B++)E.__webglFramebuffer[k][B]=n.createFramebuffer()}else E.__webglFramebuffer[k]=n.createFramebuffer()}else{if(m.mipmaps.length>0){E.__webglFramebuffer=[];for(let k=0;k<m.mipmaps.length;k++)E.__webglFramebuffer[k]=n.createFramebuffer()}else E.__webglFramebuffer=n.createFramebuffer();if(V)for(let k=0,B=R.length;k<B;k++){let se=i.get(R[k]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(g.samples>0&&be(g)===!1){E.__webglMultisampledFramebuffer=n.createFramebuffer(),E.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let k=0;k<R.length;k++){let B=R[k];E.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,E.__webglColorRenderbuffer[k]);let se=r.convert(B.format,B.colorSpace),q=r.convert(B.type),N=w(B.internalFormat,se,q,B.normalized,B.colorSpace,g.isXRRenderTarget===!0),j=Ot(g);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,E.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),g.depthBuffer&&(E.__webglDepthRenderbuffer=n.createRenderbuffer(),it(E.__webglDepthRenderbuffer,g,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,m);for(let k=0;k<6;k++)if(m.mipmaps.length>0)for(let B=0;B<m.mipmaps.length;B++)Me(E.__webglFramebuffer[k][B],g,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,B);else Me(E.__webglFramebuffer[k],g,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(m)?T(n.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}else if(V){for(let k=0,B=R.length;k<B;k++){let se=R[k],q=i.get(se),N=n.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(N=g.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,q.__webglTexture),Qe(N,se),Me(E.__webglFramebuffer,g,se,n.COLOR_ATTACHMENT0+k,N,0),b(se)&&T(N)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(k=g.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,L.__webglTexture),Qe(k,m),m.mipmaps.length>0)for(let B=0;B<m.mipmaps.length;B++)Me(E.__webglFramebuffer[B],g,m,n.COLOR_ATTACHMENT0,k,B);else Me(E.__webglFramebuffer,g,m,n.COLOR_ATTACHMENT0,k,0);b(m)?T(k):m.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}g.depthBuffer&&at(g)}function Z(g){let m=g.textures;for(let E=0,L=m.length;E<L;E++){let R=m[E];if(b(R)&&R.mipmapsAutoUpdate===!0){let X=P(g),V=i.get(R).__webglTexture;t.bindTexture(X,V),T(X),t.unbindTexture()}}}let At=[];function ht(g){if(g.samples>0){if(be(g)===!1){let m=g.textures,E=g.width,L=g.height,R=n.COLOR_BUFFER_BIT,X=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(g),k=m.length>1;if(k)for(let se=0;se<m.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let se=0;se<m.length;se++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[se]);let q=i.get(m[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,E,L,0,0,E,L,R,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+se),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&At.push(X),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let se=0;se<m.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,V.__webglColorRenderbuffer[se]);let q=i.get(m[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&l){let m=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function Ot(g){return Math.min(s.maxSamples,g.samples)}function be(g){let m=i.get(g);return g.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function qt(g){let m=o.render.frame;h.get(g)!==m&&(h.set(g,m),g.update())}function Ze(g,m){let E=g.colorSpace,L=g.format,R=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||E!==qo&&E!==as&&(_t.getTransfer(E)===It?(L!==Si||R!==Hn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",E)),m}function H(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(c.width=g.naturalWidth||g.width,c.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(c.width=g.displayWidth,c.height=g.displayHeight):(c.width=g.width,c.height=g.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=G,this.getTextureUnits=le,this.setTextureUnits=ue,this.setTexture2D=me,this.setTexture2DArray=Ee,this.setTexture3D=We,this.setTextureCube=Re,this.rebindTextures=ct,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be,this.dispose=Q}function eb(n,e){function t(i,s=as){let r,o=_t.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return n.BYTE;if(i===rf)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===cf)return n.RGB;if(i===Si)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===Ta||i===wa||i===Ea||i===Aa)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Nc||i===Dc||i===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Fc||i===Bc||i===zc||i===kc||i===Ca||i===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Fc)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===jc||i===Yc||i===$c||i===Jc||i===Zc||i===Kc||i===Qc||i===eh||i===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===oh||i===Ra||i===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vn({vertexShader:tb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",x=new Of,v={},S=t.getContextAttributes(),b=null,T=null,P=[],w=[],_=new xe,M=null,C=null,A=new An;A.viewport=new Bt;let D=new An;D.viewport=new Bt;let F=[A,D],z=new Mc,J=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=P[ee];return me===void 0&&(me=new Gr,P[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=P[ee];return me===void 0&&(me=new Gr,P[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=P[ee];return me===void 0&&(me=new Gr,P[ee]=me),me.getHandSpace()};function $(ee){let me=w.indexOf(ee.inputSource);if(me===-1)return;let Ee=P[me];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,c||o),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function U(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<P.length;ee++){let me=w[ee];me!==null&&(w[ee]=null,P[ee].disconnect(me))}J=null,Q=null,x.reset();for(let ee in v)delete v[ee];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,T=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),C!==null){let ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,We=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=S.stencil?Bi:Ni,We=S.stencil?rr:Mi);let qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new On(f.textureWidth,f.textureHeight,{format:Si,type:Hn,depthTexture:new ss(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new On(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(ee){for(let me=0;me<ee.removed.length;me++){let Ee=ee.removed[me],We=w.indexOf(Ee);We>=0&&(w[We]=null,P[We].disconnect(Ee))}for(let me=0;me<ee.added.length;me++){let Ee=ee.added[me],We=w.indexOf(Ee);if(We===-1){for(let qe=0;qe<P.length;qe++)if(qe>=w.length){w.push(Ee),We=qe;break}else if(w[qe]===null){w[qe]=Ee,We=qe;break}if(We===-1)break}let Re=P[We];Re&&Re.connect(Ee)}}function O(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let me=ee.near,Ee=ee.far;x.texture!==null&&(x.depthNear>0&&(me=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),z.near=D.near=A.near=me,z.far=D.far=A.far=Ee,(J!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),J=z.near,Q=z.far),z.layers.mask=ee.layers.mask|6,A.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let We=ee.parent,Re=z.cameras;O(z,We);for(let qe=0;qe<Re.length;qe++)O(Re[qe],We);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),G(ee,z,We)};function G(ee,me,Ee){Ee===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Jl*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ee){return v[ee]};let le=null;function ue(ee,me){if(h=me.getViewerPose(c||o),p=me,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let We=!1;Ee.length!==z.cameras.length&&(z.cameras.length=0,We=!0);for(let Je=0;Je<Ee.length;Je++){let Qe=Ee[Je],gt=null;if(d!==null)gt=d.getViewport(Qe);else{let ye=u.getViewSubImage(f,Qe);gt=ye.viewport,Je===0&&(e.setRenderTargetTextures(T,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(T))}let he=F[Je];he===void 0&&(he=new An,he.layers.enable(Je),he.viewport=new Bt,F[Je]=he),he.matrix.fromArray(Qe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Qe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(gt.x,gt.y,gt.width,gt.height),Je===0&&(z.matrix.copy(he.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),We===!0&&z.cameras.push(he)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Je=u.getDepthInformation(Ee[0]);Je&&Je.isValid&&Je.texture&&x.init(Je,s.renderState)}if(Re&&Re.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Je=0;Je<Ee.length;Je++){let Qe=Ee[Je].camera;if(Qe){let gt=v[Qe];gt||(gt=new ia,v[Qe]=gt);let he=u.getCameraImage(Qe);gt.sourceTexture=he}}}}for(let Ee=0;Ee<P.length;Ee++){let We=w[Ee],Re=P[Ee];We!==null&&Re!==void 0&&Re.update(We,me,c||o)}le&&le(ee,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let _e=new $m;_e.setAnimationLoop(ue),this.setAnimationLoop=function(ee){le=ee},this.dispose=function(){}}},ib=new Tt,r0=new st;r0.set(-1,0,0,0,1,0,0,0,1);function sb(n,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function i(x,v){v.color.getRGB(x.fogColor.value,_f(n)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,S,b,T){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),u(x,v)):v.isMeshPhongMaterial?(r(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),f(x,v),v.isMeshPhysicalMaterial&&d(x,v,T)):v.isMeshMatcapMaterial?(r(x,v),p(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),y(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(o(x,v),v.isLineDashedMaterial&&a(x,v)):v.isPointsMaterial?l(x,v,S,b):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===dn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===dn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let S=e.get(v),b=S.envMap,T=S.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(r0),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function o(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function a(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,S,b){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*S,x.scale.value=b*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function u(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function f(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function d(x,v,S){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===dn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,v){v.matcap&&(x.matcap.value=v.matcap)}function y(x,v){let S=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rb(n,e,t,i){let s={},r={};function o(S,b){let T=b.program;i.uniformBlockBinding(S,T,s[S.id])}function a(S,b){let T=s[S.id];T===void 0&&(p(S),T=l(S),s[S.id]=T,S.addEventListener("dispose",x));let P=b.program;i.updateUBOMapping(S,P);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let b=n.createBuffer(),T=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,T,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],T=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,_=T.length;w<_;w++){let M=T[w];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],w,C,P);else h(M,w,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,b,T,P){if(f(S,b,T,P)===!0){let w=S.__offset,_=S.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let A=_[C],D=y(A,!0);u(A,S.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function u(S,b,T){typeof S=="number"||typeof S=="boolean"?b[T]=S:S.isMatrix3?(b[T]=S.elements[0],b[T+1]=S.elements[1],b[T+2]=S.elements[2],b[T+3]=0,b[T+4]=S.elements[3],b[T+5]=S.elements[4],b[T+6]=S.elements[5],b[T+7]=0,b[T+8]=S.elements[6],b[T+9]=S.elements[7],b[T+10]=S.elements[8],b[T+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-T),T):S.toArray(b,T)}function f(S,b,T,P){let w=S.value,_=b+"_"+T;if(Array.isArray(w)){P[_]===void 0&&(P[_]=[]);let M=P[_],C=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(C=!0);return C}return d(w,P,_)}function d(S,b,T){if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:ArrayBuffer.isView(S)?b[T]=S.slice():b[T]=S.clone(),!0;{let P=b[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return b[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function p(S){let b=S.uniforms,T=0,P=16;for(let _=0,M=b.length;_<M;_++){let C=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,D=C.length;A<D;A++){let F=C[A],z=Array.isArray(F.value)?F.value:[F.value],J=Array.isArray(b[_])||Array.isArray(F.value),Q=T;for(let U=0,Y=z.length;U<Y;U++){let O=z[U],G=y(O,J),le=T%P,ue=le%G.boundary,_e=le+ue;T+=ue,_e!==0&&P-_e<G.storage&&(T+=P-_e),U===0&&(Q=T),T+=G.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((T-Q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Q}}let w=T%P;return w>0&&(T+=P-w),S.__size=T,S.__cache={},this}function y(S,b){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(S){let b=S.target;b.removeEventListener("dispose",x),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function v(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:v}}var ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function ab(){return zi===null&&(zi=new ea(ob,16,16,Is,bi),zi.name="DFG_LUT",zi.minFilter=Dn,zi.magFilter=Dn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var mh=class{constructor(e={}){let{canvas:t=xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=d,x=new Set([Ic,Pc,Rc]),v=new Set([Hn,Mi,eo,rr,Ec,Ac]),S=new Uint32Array(4),b=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,_=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,F=null,z=null,J=null,Q=null;this._outputColorSpace=on;let $=0,U=0,Y=null,O=-1,G=null,le=new Bt,ue=new Bt,_e=null,ee=new Ue(0),me=0,Ee=t.width,We=t.height,Re=1,qe=null,Ut=null,Je=new Bt(0,0,Ee,We),Qe=new Bt(0,0,Ee,We),gt=!1,he=new bs,ye=new ec,ve=!1,Oe=!1,Me=new Tt,it=new W,He=new Bt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function bt(){return Y===null?Re:1}let Z=i;function At(I,K){return t.getContext(I,K)}let ht,Ot,be,qt,Ze,H,g,m,E,L,R,X,V,k,B,se,q,N,j,re,ce,pe,de;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),Z===null){let K="webgl2";if(Z=At(K,I),Z===null)throw At(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(I){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),et("WebGLRenderer: "+I.message),I}function Le(){ht=new _1(Z),ht.init(),ce=new eb(Z,ht),Ot=new a1(Z,ht,e,ce),be=new KM(Z,ht),Ot.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),z=Z.createFramebuffer(),J=Z.createFramebuffer(),Q=Z.createFramebuffer(),qt=new M1(Z),Ze=new BM,H=new QM(Z,ht,be,Ze,Ot,ce,qt),g=new x1(A),m=new y_(Z),pe=new r1(Z,m),E=new v1(Z,m,qt,pe),L=new S1(Z,E,m,pe,qt),N=new b1(Z,Ot,H),B=new l1(Ze),R=new FM(A,g,ht,Ot,pe,B),X=new sb(A,Ze),V=new kM,k=new qM(ht),q=new s1(A,g,be,L,p,l),se=new ZM(A,L,Ot),de=new rb(Z,qt,Ot,be),j=new o1(Z,ht,qt),re=new y1(Z,ht,qt),qt.programs=R.programs,A.capabilities=Ot,A.extensions=ht,A.properties=Ze,A.renderLists=V,A.shadowMap=se,A.state=be,A.info=qt}y!==Hn&&(C=new w1(y,t.width,t.height,a,s,r));let fe=new Ff(A,Z);this.xr=fe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let I=ht.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ht.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(I){I===void 0||I===Re||(Re=I,this.setSize(Ee,We,!1))},this.getSize=function(I){return I.set(Ee,We)},this.setSize=function(I,K,oe=!0){if(fe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=I,We=K,t.width=Math.floor(I*Re),t.height=Math.floor(K*Re),oe===!0&&(t.style.width=I+"px",t.style.height=K+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(Ee*Re,We*Re).floor()},this.setDrawingBufferSize=function(I,K,oe){Ee=I,We=K,Re=oe,t.width=Math.floor(I*oe),t.height=Math.floor(K*oe),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(y===Hn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(le)},this.getViewport=function(I){return I.copy(Je)},this.setViewport=function(I,K,oe,ne){I.isVector4?Je.set(I.x,I.y,I.z,I.w):Je.set(I,K,oe,ne),be.viewport(le.copy(Je).multiplyScalar(bt()).round())},this.getScissor=function(I){return I.copy(Qe)},this.setScissor=function(I,K,oe,ne){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,K,oe,ne),be.scissor(ue.copy(Qe).multiplyScalar(bt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(I){be.setScissorTest(gt=I)},this.setOpaqueSort=function(I){qe=I},this.setTransparentSort=function(I){Ut=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,oe=!0){let ne=0;if(I){let ie=!1;if(Y!==null){let Ae=Y.texture.format;ie=x.has(Ae)}if(ie){let Ae=Y.texture.type,Be=v.has(Ae),Ce=q.getClearColor(),Ne=q.getClearAlpha(),Ye=Ce.r,nt=Ce.g,xt=Ce.b;Be?(S[0]=Ye,S[1]=nt,S[2]=xt,S[3]=Ne,Z.clearBufferuiv(Z.COLOR,0,S)):(b[0]=Ye,b[1]=nt,b[2]=xt,b[3]=Ne,Z.clearBufferiv(Z.COLOR,0,b))}else ne|=Z.COLOR_BUFFER_BIT}K&&(ne|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),q.dispose(),V.dispose(),k.dispose(),H.dispose(),Ze.dispose(),g.dispose(),L.dispose(),E.dispose(),pe.dispose(),de.dispose(),R.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",oi),fe.removeEventListener("sessionend",ms),Ji.stop()};function Ge(I){I.preventDefault(),mf("WebGLRenderer: Context Lost."),D=!0}function Ie(){mf("WebGLRenderer: Context Restored."),D=!1;let I=qt.autoReset,K=se.enabled,oe=se.autoUpdate,ne=se.needsUpdate,ie=se.type;Le(),qt.autoReset=I,se.enabled=K,se.autoUpdate=oe,se.needsUpdate=ne,se.type=ie}function ge(I){et("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ke(I){let K=I.target;K.removeEventListener("dispose",Ke),pt(K)}function pt(I){jt(I),Ze.remove(I)}function jt(I){let K=Ze.get(I).programs;K!==void 0&&(K.forEach(function(oe){R.releaseProgram(oe)}),(I.isShaderMaterial||I.isNodeMaterial)&&R.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,oe,ne,ie,Ae){K===null&&(K=at);let Be=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ce=Hg(I,K,oe,ne,ie);be.setMaterial(ne,Be);let Ne=oe.index,Ye=1;if(ne.wireframe===!0){if(Ne=E.getWireframeAttribute(oe),Ne===void 0)return;Ye=2}let nt=oe.drawRange,xt=oe.attributes.position,Ve=nt.start*Ye,ut=(nt.start+nt.count)*Ye;Ae!==null&&(Ve=Math.max(Ve,Ae.start*Ye),ut=Math.min(ut,(Ae.start+Ae.count)*Ye)),Ne!==null?(Ve=Math.max(Ve,0),ut=Math.min(ut,Ne.count)):xt!=null&&(Ve=Math.max(Ve,0),ut=Math.min(ut,xt.count));let Kt=ut-Ve;if(Kt<0||Kt===1/0)return;pe.setup(ie,ne,Ce,oe,Ne);let kt,Ft=j;if(Ne!==null&&(kt=m.get(Ne),Ft=re,Ft.setIndex(kt)),ie.isMesh)ne.wireframe===!0?(be.setLineWidth(ne.wireframeLinewidth*bt()),Ft.setMode(Z.LINES)):Ft.setMode(Z.TRIANGLES);else if(ie.isLine){let Sn=ne.linewidth;Sn===void 0&&(Sn=1),be.setLineWidth(Sn*bt()),ie.isLineSegments?Ft.setMode(Z.LINES):ie.isLineLoop?Ft.setMode(Z.LINE_LOOP):Ft.setMode(Z.LINE_STRIP)}else ie.isPoints?Ft.setMode(Z.POINTS):ie.isSprite&&Ft.setMode(Z.TRIANGLES);if(ie.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Sn=ie._multiDrawStarts,ze=ie._multiDrawCounts,Nn=ie._multiDrawCount,Rt=Ne?m.get(Ne).bytesPerElement:1,Xs=Ze.get(ne).currentProgram.getUniforms();for(let Tn=0;Tn<Nn;Tn++)Xs.setValue(Z,"_gl_DrawID",Tn),Ft.render(Sn[Tn]/Rt,ze[Tn])}else if(ie.isInstancedMesh)Ft.renderInstances(Ve,Kt,ie.count);else if(oe.isInstancedBufferGeometry){let Sn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ze=Math.min(oe.instanceCount,Sn);Ft.renderInstances(Ve,Kt,ze)}else Ft.render(Ve,Kt)};function kn(I,K,oe,ne){F!==null&&I.isNodeMaterial&&F.setObject(ne,I),ve===!0&&B.setState(I,oe,!1),I.transparent===!0&&I.side===pn&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,Uo(I,K,ne),I.side=Rs,I.needsUpdate=!0,Uo(I,K,ne),I.side=pn):Uo(I,K,ne)}this.compile=function(I,K,oe=null){oe===null&&(oe=I),F!==null&&F.renderStart(I,K,oe),w=k.get(oe),w.init(K),M.push(w),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),I!==oe&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,ve=B.init(this.clippingPlanes,Oe),ve===!0&&B.setGlobalState(this.clippingPlanes,K),F!==null&&se.render(w.state.shadowsArray,oe,K);let ne=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ae=ie.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let Ce=Ae[Be];kn(Ce,oe,K,ie),ne.add(Ce)}else kn(Ae,oe,K,ie),ne.add(Ae)}),w=M.pop(),F!==null&&F.renderEnd(),ne},this.compileAsync=function(I,K,oe=null){let ne=this.compile(I,K,oe);return new Promise(ie=>{function Ae(){if(ne.forEach(function(Be){let Ne=Ze.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&ne.delete(Be)}),ne.size===0){ie(I);return}setTimeout(Ae,10)}ht.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ln=null;function jn(I){Ln&&Ln(I)}function oi(){Ji.stop()}function ms(){Ji.start()}let Ji=new $m;Ji.setAnimationLoop(jn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(I){Ln=I,fe.setAnimationLoop(I),I===null?Ji.stop():Ji.start()},fe.addEventListener("sessionstart",oi),fe.addEventListener("sessionend",ms),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(I,K);let oe=fe.enabled===!0&&fe.isPresenting===!0,ne=C!==null&&(Y===null||oe)&&C.begin(A,Y);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(K),K=fe.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,K,Y),w=k.get(I,M.length),w.init(K),w.state.textureUnits=H.getTextureUnits(),M.push(w),Me.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ye.setFromArrayCamera(K):he.setFromProjectionMatrix(Me,li,K.reversedDepth),Oe=this.localClippingEnabled,ve=B.init(this.clippingPlanes,Oe),P=V.get(I,_.length),P.init(),_.push(P),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Be=A.xr.getDepthSensingMesh();Be!==null&&Do(Be,K,-1/0,A.sortObjects)}Do(I,K,0,A.sortObjects),P.finish(),F!==null&&F.updateLights(w.state.lightsArray),A.sortObjects===!0&&P.sort(qe,Ut),ct=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ct&&q.addToRenderList(P,I),this.info.autoReset===!0&&this.info.reset(),ve===!0&&B.beginShadows();let ie=w.state.shadowsArray;if(se.render(ie,I,K),ve===!0&&B.endShadows(),(ne&&C.hasRenderPass())===!1){let Be=P.opaque,Ce=P.transmissive;if(w.setupLights(),K.isArrayCamera){let Ne=K.cameras;if(Ce.length>0)for(let Ye=0,nt=Ne.length;Ye<nt;Ye++){let xt=Ne[Ye];$d(Be,Ce,I,xt)}ct&&q.render(I);for(let Ye=0,nt=Ne.length;Ye<nt;Ye++){let xt=Ne[Ye];ol(P,I,xt,xt.viewport)}}else Ce.length>0&&$d(Be,Ce,I,K),ct&&q.render(I),ol(P,I,K)}Y!==null&&U===0&&(H.updateMultisampleRenderTarget(Y),H.updateRenderTargetMipmap(Y)),ne&&C.end(A),I.isScene===!0&&I.onAfterRender(A,I,K),pe.resetDefaultState(),O=-1,G=null,M.pop(),M.length>0?(w=M[M.length-1],H.setTextureUnits(w.state.textureUnits),ve===!0&&B.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,F!==null&&F.renderEnd()};function Do(I,K,oe,ne){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)oe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){let Be=K.isArrayCamera?ye:he;if(!I.frustumCulled||I.intersectsFrustum(Be)){ne&&He.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Me);let Ce=L.update(I),Ne=I.material;Ne.visible&&P.push(I,Ce,Ne,oe,He.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let Be=K.isArrayCamera?ye:he;if(!I.frustumCulled||I.intersectsFrustum(Be)){let Ce=L.update(I),Ne=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),He.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),He.copy(Ce.boundingSphere.center)),He.applyMatrix4(I.matrixWorld).applyMatrix4(Me)),Array.isArray(Ne)){let Ye=Ce.groups;for(let nt=0,xt=Ye.length;nt<xt;nt++){let Ve=Ye[nt],ut=Ne[Ve.materialIndex];ut&&ut.visible&&P.push(I,Ce,ut,oe,He.z,Ve,K)}}else Ne.visible&&P.push(I,Ce,Ne,oe,He.z,null,K)}}}let Ae=I.children;for(let Be=0,Ce=Ae.length;Be<Ce;Be++)Do(Ae[Be],K,oe,ne)}function ol(I,K,oe,ne){let{opaque:ie,transmissive:Ae,transparent:Be}=I;w.setupLightsView(oe),ve===!0&&B.setGlobalState(A.clippingPlanes,oe),ne&&be.viewport(le.copy(ne)),ie.length>0&&al(ie,K,oe),Ae.length>0&&al(Ae,K,oe),Be.length>0&&al(Be,K,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function $d(I,K,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let Ve=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new On(1,1,{generateMipmaps:!0,type:Ve?bi:Hn,minFilter:sr,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[ne.id],Be=ne.viewport||le;Ae.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);let Ce=A.getRenderTarget(),Ne=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Ae),A.getClearColor(ee),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),ct&&q.render(oe);let nt=A.toneMapping;A.toneMapping=hi;let xt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),ve===!0&&B.setGlobalState(A.clippingPlanes,ne),al(I,oe,ne),H.updateMultisampleRenderTarget(Ae),H.updateRenderTargetMipmap(Ae),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ut=0,Kt=K.length;ut<Kt;ut++){let kt=K[ut],{object:Ft,geometry:Sn,material:ze,group:Nn}=kt;if(ze.side===pn&&Ft.layers.test(ne.layers)){let Rt=ze.side;ze.side=dn,ze.needsUpdate=!0,Jd(Ft,oe,ne,Sn,ze,Nn),ze.side=Rt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(H.updateMultisampleRenderTarget(Ae),H.updateRenderTargetMipmap(Ae))}A.setRenderTarget(Ce,Ne,Ye),A.setClearColor(ee,me),xt!==void 0&&(ne.viewport=xt),A.toneMapping=nt}function al(I,K,oe){let ne=K.isScene===!0?K.overrideMaterial:null;for(let ie=0,Ae=I.length;ie<Ae;ie++){let Be=I[ie],{object:Ce,geometry:Ne,group:Ye}=Be,nt=Be.material;nt.allowOverride===!0&&ne!==null&&(nt=ne),Ce.layers.test(oe.layers)&&Jd(Ce,K,oe,Ne,nt,Ye)}}function Jd(I,K,oe,ne,ie,Ae){F!==null&&ie.isNodeMaterial&&F.setObject(I,ie),I.onBeforeRender(A,K,oe,ne,ie,Ae),I.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(A,K,oe,ne,I,Ae),ie.transparent===!0&&ie.side===pn&&ie.forceSinglePass===!1?(ie.side=dn,ie.needsUpdate=!0,A.renderBufferDirect(oe,K,ne,ie,I,Ae),ie.side=Rs,ie.needsUpdate=!0,A.renderBufferDirect(oe,K,ne,ie,I,Ae),ie.side=pn):A.renderBufferDirect(oe,K,ne,ie,I,Ae),I.onAfterRender(A,K,oe,ne,ie,Ae)}function Zd(I){let K=0;for(let oe of I)oe.texture!==null&&K++;return K}function Uo(I,K,oe){K.isScene!==!0&&(K=at);let ne=Ze.get(I),ie=w.state.lights,Ae=w.state.shadowsArray,Be=ie.state.version,Ce=R.getParameters(I,ie.state,Ae,K,oe,w.state.lightProbeGridArray),Ne=R.getProgramCacheKey(Ce),Ye=ne.programs;ne.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,ne.fog=K.fog;let nt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ne.envMap=g.get(I.envMap||ne.environment,nt),ne.envMapRotation=ne.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ye===void 0&&(I.addEventListener("dispose",Ke),Ye=new Map,ne.programs=Ye,ne.programVariants=new Map);let xt=Ye.get(Ne);if(xt!==void 0){if(ne.currentProgram===xt&&ne.lightsStateVersion===Be)return Qd(I,Ce),xt}else Ce.uniforms=R.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,oe,Ce),I.onBeforeCompile(Ce,A),xt=R.acquireProgram(Ce,Ne),Ye.set(Ne,xt),ne.uniforms=Ce.uniforms;let Ve=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=B.uniform),Qd(I,Ce),ne.needsLights=Xg(I),ne.lightsStateVersion=Be,ne.needsLights&&(Ve.ambientLightColor.value=ie.state.ambient,Ve.sunLights.value=ie.state.sun,Ve.sunLightShadows.value=ie.state.sunShadow,Ve.directionalLights.value=ie.state.directional,Ve.directionalLightShadows.value=ie.state.directionalShadow,Ve.spotLights.value=ie.state.spot,Ve.spotLightShadows.value=ie.state.spotShadow,Ve.rectAreaLights.value=ie.state.rectArea,Ve.ltc_1.value=ie.state.rectAreaLTC1,Ve.ltc_2.value=ie.state.rectAreaLTC2,Ve.pointLights.value=ie.state.point,Ve.pointLightShadows.value=ie.state.pointShadow,Ve.hemisphereLights.value=ie.state.hemi,Ve.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ve.sunShadowCascade.value=ie.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ie.state.spotLightMatrix,Ve.spotLightMap.value=ie.state.spotLightMap,Ve.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=Zd(w.state.lightProbeGridArray),ne.currentProgram=xt,ne.uniformsList=null,xt}function Vg(I,K,oe,ne,ie){let Ae=Ze.get(I),Be=Ae.currentProgram.id+","+ne+","+ie,Ce=Ae.programVariants.get(Be);return Ce===void 0?(Ce=Uo(I,K,oe),Ae.programVariants.set(Be,Ce)):(Ae.currentProgram=Ce,Ae.uniformsList=null,Ae.outputColorSpace=ne,Ae.toneMapping=ie),Ce}function Kd(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=no.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Qd(I,K){let oe=Ze.get(I);oe.outputColorSpace=K.outputColorSpace,oe.batching=K.batching,oe.batchingColor=K.batchingColor,oe.instancing=K.instancing,oe.instancingColor=K.instancingColor,oe.instancingMorph=K.instancingMorph,oe.skinning=K.skinning,oe.morphTargets=K.morphTargets,oe.morphNormals=K.morphNormals,oe.morphColors=K.morphColors,oe.morphTargetsCount=K.morphTargetsCount,oe.numClippingPlanes=K.numClippingPlanes,oe.numIntersection=K.numClipIntersection,oe.vertexAlphas=K.vertexAlphas,oe.vertexTangents=K.vertexTangents,oe.toneMapping=K.toneMapping}function Hg(I,K,oe,ne,ie){K.isScene!==!0&&(K=at),H.resetTextureUnits();let Ae=K.fog,Be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?K.environment:null,Ce=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_t.workingColorSpace,Ne=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ye=g.get(ne.envMap||Be,Ne),nt=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,xt=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ve=!!oe.morphAttributes.position,ut=!!oe.morphAttributes.normal,Kt=!!oe.morphAttributes.color,kt=hi;ne.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(kt=A.toneMapping);let Ft=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Sn=Ft!==void 0?Ft.length:0,ze=Ze.get(ne),Nn=w.state.lights;if(ve===!0&&(Oe===!0||I!==G)){let Vt=I===G&&ne.id===O;B.setState(ne,I,Vt)}let Rt=!1,Xs=!1;ne.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Nn.state.version||ie.isBatchedMesh&&ze.batching===!1||!ie.isBatchedMesh&&ze.batching===!0||ie.isBatchedMesh&&ze.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ze.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ze.instancing===!1||!ie.isInstancedMesh&&ze.instancing===!0||ie.isSkinnedMesh&&ze.skinning===!1||!ie.isSkinnedMesh&&ze.skinning===!0||ie.isInstancedMesh&&ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ze.instancingMorph===!1&&ie.morphTexture!==null||ze.envMap!==Ye||ne.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==B.numPlanes||ze.numIntersection!==B.numIntersection)||ze.vertexAlphas!==nt||ze.vertexTangents!==xt||ze.morphTargets!==Ve||ze.morphNormals!==ut||ze.morphColors!==Kt||ze.morphTargetsCount!==Sn||ze.numLightProbeGrids!==Zd(w.state.lightProbeGridArray)?Rt=!0:(ze.outputColorSpace!==Ce||ze.toneMapping!==kt)&&(Xs=!0):(Rt=!0,ze.__version=ne.version);let Tn=ze.currentProgram;(Rt===!0||Xs===!0)&&(Tn=Xs===!0?Vg(ne,K,ie,Ce,kt):Uo(ne,K,ie),F&&ne.isNodeMaterial&&F.onUpdateProgram(ne,Tn,ze));let ll=!1,gs=!1,qs=!1,St=Tn.getUniforms(),_n=ze.uniforms;if(be.useProgram(Tn.program)&&(ll=!0,gs=!0,qs=!0),ne.id!==O&&(O=ne.id,gs=!0),ll||G!==I){be.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),St.setValue(Z,"projectionMatrix",I.projectionMatrix),St.setValue(Z,"viewMatrix",I.matrixWorldInverse);let fn=St.map.cameraPosition;fn!==void 0&&fn.setValue(Z,it.setFromMatrixPosition(I.matrixWorld)),Ot.logarithmicDepthBuffer&&St.setValue(Z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&St.setValue(Z,"isOrthographic",I.isOrthographicCamera===!0),G!==I&&(G=I,gs=!0,qs=!0)}if(ze.needsLights&&(Nn.state.sunShadowMap.length>0&&St.setValue(Z,"sunShadowMap",Nn.state.sunShadowMap,H),Nn.state.directionalShadowMap.length>0&&St.setValue(Z,"directionalShadowMap",Nn.state.directionalShadowMap,H),Nn.state.spotShadowMap.length>0&&St.setValue(Z,"spotShadowMap",Nn.state.spotShadowMap,H),Nn.state.pointShadowMap.length>0&&St.setValue(Z,"pointShadowMap",Nn.state.pointShadowMap,H)),ie.isSkinnedMesh){St.setOptional(Z,ie,"bindMatrix"),St.setOptional(Z,ie,"bindMatrixInverse");let Vt=ie.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(Z,"boneTexture",Vt.boneTexture,H))}ie.isBatchedMesh&&(St.setOptional(Z,ie,"batchingTexture"),St.setValue(Z,"batchingTexture",ie._matricesTexture,H),St.setOptional(Z,ie,"batchingIdTexture"),St.setValue(Z,"batchingIdTexture",ie._indirectTexture,H),St.setOptional(Z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&St.setValue(Z,"batchingColorTexture",ie._colorsTexture,H));let pi=oe.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&N.update(ie,oe,Tn),(gs||ze.receiveShadow!==ie.receiveShadow)&&(ze.receiveShadow=ie.receiveShadow,St.setValue(Z,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&K.environment!==null&&(_n.envMapIntensity.value=K.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=ab()),gs){if(St.setValue(Z,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&Wg(_n,qs),Ae&&ne.fog===!0&&X.refreshFogUniforms(_n,Ae),X.refreshMaterialUniforms(_n,ne,Re,We,w.state.transmissionRenderTarget[I.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Vt=T,fn=0;for(let Ai of w.state.lightProbeGridArray)Ai.texture!==null&&(Vt.textures[fn]=Ai.texture,Vt.min[fn]=Ai.boundingBox.min,Vt.max[fn]=Ai.boundingBox.max,Vt.resolution[fn]=Ai.resolution,Vt.intensity[fn]=Ai.intensity,fn++);for(let Ai in Vt)Vt[Ai].length=fn;_n.probesSH.value=Vt.textures,_n.probesMin.value=Vt.min,_n.probesMax.value=Vt.max,_n.probesResolution.value=Vt.resolution,_n.probesIntensity.value=Vt.intensity}no.upload(Z,Kd(ze),_n,H)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(no.upload(Z,Kd(ze),_n,H),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&St.setValue(Z,"center",ie.center),St.setValue(Z,"modelViewMatrix",ie.modelViewMatrix),St.setValue(Z,"normalMatrix",ie.normalMatrix),St.setValue(Z,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Vt=ne.uniformsGroups;for(let fn=0,Ai=Vt.length;fn<Ai;fn++){let tp=Vt[fn];de.update(tp,Tn),de.bind(tp,Tn)}}return Tn}function Wg(I,K){I.ambientLightColor.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Xg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(I,K,oe){let ne=Ze.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Ze.get(I.texture).__webglTexture=K,Ze.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let oe=Ze.get(I);oe.__webglFramebuffer=K,oe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,oe=0){Y=I,$=K,U=oe;let ne=null,ie=!1,Ae=!1;if(I){let Ce=Ze.get(I);if(Ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(Z.FRAMEBUFFER,Ce.__webglFramebuffer),le.copy(I.viewport),ue.copy(I.scissor),_e=I.scissorTest,be.viewport(le),be.scissor(ue),be.setScissorTest(_e),O=-1;return}else if(Ce.__webglFramebuffer===void 0)H.setupRenderTarget(I);else if(Ce.__hasExternalTextures)H.rebindTextures(I,Ze.get(I.texture).__webglTexture,Ze.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let nt=I.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&Ze.has(nt)&&(I.width!==nt.image.width||I.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(I)}}let Ne=I.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let Ye=Ze.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?ne=Ye[K][oe]:ne=Ye[K],ie=!0):I.samples>0&&H.useMultisampledRTT(I)===!1?ne=Ze.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?ne=Ye[oe]:ne=Ye,le.copy(I.viewport),ue.copy(I.scissor),_e=I.scissorTest}else le.copy(Je).multiplyScalar(Re).round(),ue.copy(Qe).multiplyScalar(Re).round(),_e=gt;if(oe!==0&&(ne=z),be.bindFramebuffer(Z.FRAMEBUFFER,ne)&&be.drawBuffers(I,ne),be.viewport(le),be.scissor(ue),be.setScissorTest(_e),ie){let Ce=Ze.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce.__webglTexture,oe)}else if(Ae){let Ce=K;for(let Ne=0;Ne<I.textures.length;Ne++){let Ye=Ze.get(I.textures[Ne]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ne,Ye.__webglTexture,oe,Ce)}}else if(I!==null&&oe!==0){let Ce=Ze.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ce.__webglTexture,oe)}O=-1};function ep(I){let K=Ze.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=Ot.textureFormatReadable(I.format),K.__typeReadable=Ot.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,oe,ne,ie,Ae,Be,Ce=0){if(!(I&&I.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ye=be.getBoundFramebuffer(Z.READ_FRAMEBUFFER);be.bindFramebuffer(Z.READ_FRAMEBUFFER,Ne);try{let nt=I.textures[Ce],xt=nt.format,Ve=nt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ce);let ut=ep(nt);if(ut.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-ne&&oe>=0&&oe<=I.height-ie&&Z.readPixels(K,oe,ne,ie,ce.convert(xt),ce.convert(Ve),Ae)}finally{be.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(I,K,oe,ne,ie,Ae,Be,Ce=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(K>=0&&K<=I.width-ne&&oe>=0&&oe<=I.height-ie){let Ye=be.getBoundFramebuffer(Z.READ_FRAMEBUFFER);be.bindFramebuffer(Z.READ_FRAMEBUFFER,Ne);let nt=I.textures[Ce],xt=nt.format,Ve=nt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ce);let ut=ep(nt);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Kt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ae.byteLength,Z.STREAM_READ),Z.readPixels(K,oe,ne,ie,ce.convert(xt),ce.convert(Ve),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);let kt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await vm(Z,kt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Kt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ae),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Kt),Z.deleteSync(kt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,oe=0){let ne=Math.pow(2,-oe),ie=Math.floor(I.image.width*ne),Ae=Math.floor(I.image.height*ne),Be=K!==null?K.x:0,Ce=K!==null?K.y:0;H.setTexture2D(I,0),be.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,oe,0,0,Be,Ce,ie,Ae),be.unbindTexture()},this.copyTextureToTexture=function(I,K,oe=null,ne=null,ie=0,Ae=0){let Be,Ce,Ne,Ye,nt,xt,Ve,ut,Kt,kt=I.isCompressedTexture?I.mipmaps[Ae]:I.image;if(oe!==null)Be=oe.max.x-oe.min.x,Ce=oe.max.y-oe.min.y,Ne=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,nt=oe.min.y,xt=oe.isBox3?oe.min.z:0;else{let St=Math.pow(2,-ie);Be=Math.floor(I.width*St),Ce=Math.floor(I.height*St),I.isDataArrayTexture?Ne=kt.depth:I.isData3DTexture?Ne=Math.floor(kt.depth*St):Ne=1,Ye=0,nt=0,xt=0}ne!==null?(Ve=ne.x,ut=ne.y,Kt=ne.z):(Ve=0,ut=0,Kt=0);let Ft=ce.convert(K.format),Sn=ce.convert(K.type),ze;K.isData3DTexture?(H.setTexture3D(K,0),ze=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(H.setTexture2DArray(K,0),ze=Z.TEXTURE_2D_ARRAY):(H.setTexture2D(K,0),ze=Z.TEXTURE_2D),be.activeTexture(Z.TEXTURE0),be.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),be.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),be.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let Nn=be.getParameter(Z.UNPACK_ROW_LENGTH),Rt=be.getParameter(Z.UNPACK_IMAGE_HEIGHT),Xs=be.getParameter(Z.UNPACK_SKIP_PIXELS),Tn=be.getParameter(Z.UNPACK_SKIP_ROWS),ll=be.getParameter(Z.UNPACK_SKIP_IMAGES);be.pixelStorei(Z.UNPACK_ROW_LENGTH,kt.width),be.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,kt.height),be.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),be.pixelStorei(Z.UNPACK_SKIP_ROWS,nt),be.pixelStorei(Z.UNPACK_SKIP_IMAGES,xt);let gs=I.isDataArrayTexture||I.isData3DTexture,qs=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let St=Ze.get(I),_n=Ze.get(K),pi=Ze.get(St.__renderTarget),Vt=Ze.get(_n.__renderTarget);be.bindFramebuffer(Z.READ_FRAMEBUFFER,pi.__webglFramebuffer),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let fn=0;fn<Ne;fn++)gs&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ze.get(I).__webglTexture,ie,xt+fn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ze.get(K).__webglTexture,Ae,Kt+fn)),Z.blitFramebuffer(Ye,nt,Ye+Be,nt+Ce,Ve,ut,Ve+Be,ut+Ce,Z.DEPTH_BUFFER_BIT,Z.NEAREST);be.bindFramebuffer(Z.READ_FRAMEBUFFER,null),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||Ze.has(I)){let St=Ze.get(I),_n=Ze.get(K);be.bindFramebuffer(Z.READ_FRAMEBUFFER,J),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Q);for(let pi=0;pi<Ne;pi++)gs?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,St.__webglTexture,ie,xt+pi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,St.__webglTexture,ie),qs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_n.__webglTexture,Ae,Kt+pi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,_n.__webglTexture,Ae),ie!==0?Z.blitFramebuffer(Ye,nt,Ye+Be,nt+Ce,Ve,ut,Ve+Be,ut+Ce,Z.COLOR_BUFFER_BIT,Z.NEAREST):qs?Z.copyTexSubImage3D(ze,Ae,Ve,ut,Kt+pi,Ye,nt,Be,Ce):Z.copyTexSubImage2D(ze,Ae,Ve,ut,Ye,nt,Be,Ce);be.bindFramebuffer(Z.READ_FRAMEBUFFER,null),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else qs?I.isDataTexture||I.isData3DTexture?Z.texSubImage3D(ze,Ae,Ve,ut,Kt,Be,Ce,Ne,Ft,Sn,kt.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(ze,Ae,Ve,ut,Kt,kt.width,kt.height,Ne,Ft,kt.data):Z.texSubImage3D(ze,Ae,Ve,ut,Kt,Be,Ce,Ne,Ft,Sn,kt):I.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ae,Ve,ut,Be,Ce,Ft,Sn,kt.data):I.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ae,Ve,ut,kt.width,kt.height,Ft,kt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ae,Ve,ut,Be,Ce,Ft,Sn,kt);be.pixelStorei(Z.UNPACK_ROW_LENGTH,Nn),be.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rt),be.pixelStorei(Z.UNPACK_SKIP_PIXELS,Xs),be.pixelStorei(Z.UNPACK_SKIP_ROWS,Tn),be.pixelStorei(Z.UNPACK_SKIP_IMAGES,ll),Ae===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(ze),be.unbindTexture()},this.initRenderTarget=function(I){Ze.get(I).__webglFramebuffer===void 0&&H.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?H.setTextureCube(I,0):I.isData3DTexture?H.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?H.setTexture2DArray(I,0):H.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){$=0,U=0,Y=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var kf=Qg(o0(),1),a0=kf.default.default||kf.default,Mt=(n,e,t,i=Math.max(28,Math.round(t*14)))=>[Array.from({length:i},(s,r)=>[n+t*Math.cos(r/i*Math.PI*2),e+t*Math.sin(r/i*Math.PI*2)])],_h=n=>[n],Fe=(n,e,t,i,s=.55)=>{if(n>t&&([n,t]=[t,n]),e>i&&([e,i]=[i,e]),s=Math.min(s,(t-n)/2-.01,(i-e)/2-.01),s<=0)return[[[n,e],[t,e],[t,i],[n,i]]];let r=[],o=[[t-s,i-s,0],[n+s,i-s,1],[n+s,e+s,2],[t-s,e+s,3]];for(let[a,l,c]of o)for(let h=0;h<=6;h++){let u=(c+h/6)*Math.PI/2;r.push([a+s*Math.cos(u),l+s*Math.sin(u)])}return[r]},Gf=n=>(typeof n[0][0][0]=="number"?[n]:n).map(e=>e.map(t=>t.map(([i,s])=>[Math.round(i*1e4)/1e4,Math.round(s*1e4)/1e4]))),an=(...n)=>a0.union(...n.map(Gf)),oo=(n,...e)=>a0.difference(Gf(n),...e.map(Gf)),ar=(n,e)=>{let t=[];return n.forEach(([i,s],r)=>{if(t.push([Array.from({length:32},(u,f)=>[i+(e/2+.0013)*Math.cos((f+.37)/16*Math.PI),s+(e/2+.0013)*Math.sin((f+.37)/16*Math.PI)])]),!r)return;let[o,a]=n[r-1],l=Math.hypot(i-o,s-a),c=-(s-a)/l*e/2,h=(i-o)/l*e/2;t.push([[[o+c,a+h],[i+c,s+h],[i-c,s-h],[o-c,a-h]]])}),an(...t)},vh=(n,e=10)=>{let t=[],i=s=>n[Math.max(0,Math.min(n.length-1,s))];for(let s=0;s<n.length-1;s++)for(let r=0;r<e;r++){let o=r/e,a=i(s-1),l=i(s),c=i(s+1),h=i(s+2);t.push(l.map((u,f)=>.5*(2*l[f]+(c[f]-a[f])*o+(2*a[f]-5*l[f]+4*c[f]-h[f])*o*o+(3*l[f]-a[f]-3*c[f]+h[f])*o**3)))}return t.push(n[n.length-1]),t},ao=n=>n.map(e=>e.map(t=>{let i=[];for(let s of t)(!i.length||Math.hypot(s[0]-i[i.length-1][0],s[1]-i[i.length-1][1])>.004)&&i.push(s);for(;i.length>1&&Math.hypot(i[0][0]-i[i.length-1][0],i[0][1]-i[i.length-1][1])<.004;)i.pop();return i}).filter(t=>t.length>2)),Da=n=>typeof n[0][0][0]=="number"?[n]:n;function Ua(n){let e=[],t=1e9,i=-1e9,s=1e9,r=-1e9;for(let a of n)for(let l of a)for(let c=0;c<l.length;c++){let h=l[c],u=l[(c+1)%l.length];e.push(h[0],h[1],u[0],u[1]),t=Math.min(t,h[0]),i=Math.max(i,h[0]),s=Math.min(s,h[1]),r=Math.max(r,h[1])}let o=(a,l)=>{if(a<t||a>i||l<s||l>r)return!1;let c=!1;for(let h=0;h<e.length;h+=4){let u=e[h+1],f=e[h+3];u>l!=f>l&&a<(e[h+2]-e[h])*(l-u)/(f-u)+e[h]&&(c=!c)}return c};return o.caja=[t,s,i,r],o}var Oa=(n,e,t,i)=>t*Math.exp(-(((n-e)/i)**2)),xn=(n,e,t)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)},lb=(()=>{let n=[];for(let t=0;t<=6;t++)n.push([0,.16,-4.7-t*.15]);for(let t=1;t<=40;t++){let i=t/40*Math.PI*2;n.push([.62*t/40,.16+1.35-1.35*Math.cos(i),-5.6-1.35*Math.sin(i)])}for(let t=1;t<=5;t++)n.push([.62,.16,-5.6-t*.15]);return n})(),Vf=(...n)=>vh(n,12),Ti=vh([[0,1],[0,-2],[0,-6],[2.4,-9.2],[6,-9.6],[8.6,-7],[8.8,-3.4],[11.4,-.8],[14.6,-2.4],[15,-6.4],[15,-10],[15,-12.5]],8),Fa=[0];for(let n=1;n<Ti.length;n++)Fa.push(Fa[n-1]+Math.hypot(Ti[n][0]-Ti[n-1][0],Ti[n][1]-Ti[n-1][1]));var cb=(n,e)=>{let t=1e9,i=0;for(let s=1;s<Ti.length;s++){let r=Ti[s-1],o=Ti[s][0]-r[0],a=Ti[s][1]-r[1],l=Fa[s]-Fa[s-1],c=Math.max(0,Math.min(1,((n-r[0])*o+(e-r[1])*a)/(l*l))),h=(n-r[0]-o*c)**2+(e-r[1]-a*c)**2;h<t&&(t=h,i=Fa[s-1]+l*c)}return i},hb=(n,e)=>{let t=cb(n,e);return 2.8-2.5*xn(t,3.5,12)+1*xn(t,14.5,20)-1.3*xn(t,22,29)},ub=(n,e)=>{let t=[0];for(let i=1;i<n.length;i++)t.push(t[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));return(i,s)=>{let r=1e9,o=0;for(let a=1;a<n.length;a++){let l=n[a-1],c=n[a][0]-l[0],h=n[a][1]-l[1],u=t[a]-t[a-1],f=Math.max(0,Math.min(1,((i-l[0])*c+(s-l[1])*h)/(u*u))),d=(i-l[0]-c*f)**2+(s-l[1]-h*f)**2;d<r&&(r=d,o=t[a-1]+u*f)}return e(o)}},yh=vh([[0,1.1],[0,-2],[.4,-5],[3.2,-7.4],[3.4,-10.4],[.2,-12.6],[-3,-14.6],[-3,-17.6],[-1,-20],[-1,-22.5]],8),lo=Array.from({length:60},(n,e)=>{let t=e/59,i=Math.PI/2+t*Math.PI*3.15,s=6.3-5*t;return[Math.cos(i)*s,-6.3+Math.sin(i)*s]}),fb=(n,e,t)=>_h(Array.from({length:72},(i,s)=>{let r=s/72*Math.PI*2;return[n+t*16*Math.sin(r)**3,e+t*(13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))*-1]})),ui=[{n:"El arranque",par:2,mundo:0,tee:[0,0],copa:[1.7,-10.9],ruta:[[0,0],[.6,-7.5],[1.7,-10.9]],pisos:[{forma:an(Fe(-1.5,-10,1.5,1.2),Mt(1.1,-10.6,2.5))}],zonas:[{t:"arena",forma:Mt(-.6,-11.3,.85)}],obst:[{t:"poste",x:-.35,z:-5.2,r:.42,v:"roca"}],regalos:[[.9,-6.5]]},{n:"La ola",par:2,mundo:0,tee:[0,0],copa:[0,-13.6],ruta:[[0,0],[0,-13.6]],pisos:[{forma:Fe(-1.6,-15.2,1.6,1.2),h:(n,e)=>Oa(e,-4.6,.5,1.15)+Oa(e,-8.8,.72,1.25)}],regalos:[[.8,-11]]},{n:"El muelle",par:3,mundo:0,tee:[0,0],copa:[5.4,-13.8],ruta:[[0,0],[0,-6.6],[5,-6.9],[5.2,-13.8]],agua:!0,pisos:[{forma:an(ar([[0,0],[0,-6.8],[5,-6.8],[5,-13]],2.1),Mt(5.2,-13.7,2.1)),madera:1,abrir:[Fe(-2,-5,2,-1.6,0),Fe(1.6,-9,3.4,-4.6,0),Fe(3,-10.9,7,-8.6,0)]}],regalos:[[2.5,-6.8]]},{n:"Los cangrejos",par:2,mundo:0,tee:[0,0],copa:[0,-12],ruta:[[0,0],[0,-12]],pisos:[{forma:Fe(-2.2,-13.6,2.2,1.2)}],zonas:[{t:"arena",forma:Mt(-2,-9.8,1.1)},{t:"arena",forma:Mt(2,-9.8,1.1)}],obst:[{t:"cangrejo",x:0,z:-4,am:1.4,per:3.4},{t:"cangrejo",x:0,z:-7.4,am:1.4,per:2.7,f:2}],regalos:[[0,-5.7]]},{n:"El caracol",par:4,mundo:0,tee:[lo[2][0],lo[2][1]],copa:[0,-6.3],ruta:[...lo.filter((n,e)=>e%5===0),[0,-6.3]],pisos:[{forma:an(ar(lo,2.1),Mt(0,-6.3,1.45)),h:(n,e)=>.13*Math.hypot(n,e+6.3)}],regalos:[[lo[26][0],lo[26][1]]]},{n:"Salto del delf\xEDn",par:3,mundo:0,tee:[0,0],copa:[1.3,-14.4],ruta:[[0,0],[0,-6],[0,-11],[1.3,-14.4]],agua:!0,pisos:[{forma:Fe(-1.6,-6,1.6,1.2,.3),h:(n,e)=>e<-3.2?.32*(-3.2-e)*xn(-e,3.2,3.7):0,abrir:[Fe(-1.5,-6.5,1.5,-5.7,0)]},{forma:Mt(0,-13,3.7),alto:.55,abrir:[Fe(-2.5,-11.2,2.5,-8.5,0)]}],obst:[{t:"poste",x:-1.5,z:-14,r:.38,v:"roca"}],regalos:[[0,-3]]},{n:"El rehilete",par:2,mundo:1,tee:[0,0],copa:[0,-12],ruta:[[0,0],[0,-12]],pisos:[{forma:oo(Fe(-1.7,-13.6,1.7,1.2),Fe(-2,-7.4,-.72,-5.6,0),Fe(.72,-7.4,2,-5.6,0))}],obst:[{t:"rehilete",x:0,z:-5.25,y:1.75,L:1.72,w:1.25,n:4}],regalos:[[-.9,-9.5]]},{n:"El callej\xF3n",par:3,mundo:1,tee:[0,0],copa:[3,-15.2],ruta:[[0,0],[0,-4],[3,-6.6],[0,-9.4],[3,-12.2],[3,-15.2]],pisos:[{forma:ar([[0,.2],[0,-4],[3,-6.6],[0,-9.4],[3,-12.2],[3,-15.4]],2.3)}],regalos:[[0,-9.4]]},{n:"El kiosco",par:3,mundo:1,tee:[0,0],copa:[0,-8.6],ruta:[[0,0],[0,-8.6]],pisos:[{forma:an(Fe(-1.3,-6,1.3,1.2),Mt(0,-8.6,4.4)),h:(n,e)=>.62*(1-xn(Math.hypot(n,e+8.6),1.25,3))}],obst:Array.from({length:6},(n,e)=>({t:"poste",x:Math.cos(e*Math.PI/3)*1.55,z:-8.6+Math.sin(e*Math.PI/3)*1.55,r:.1,v:"columna",alto:2.4,y0:.3})),regalos:[[3.1,-10]]},{n:"Los topes",par:3,mundo:1,tee:[0,0],copa:[-2.6,-15.6],ruta:[[0,0],[0,-13.5],[-2.6,-15.6]],pisos:[{forma:an(Fe(-1.5,-16.8,1.5,1.2),Fe(-4.2,-17,1.5,-13.8)),h:(n,e)=>[3,6,9,11.5].reduce((t,i,s)=>t+Oa(e,-i,.15+s*.035,.36),0)}],zonas:[{t:"arena",forma:Mt(-1,-7.5,.55)},{t:"arena",forma:Mt(.9,-10.3,.55)}],regalos:[[.6,-15.2]]},{n:"El carrusel",par:3,mundo:1,tee:[0,0],copa:[0,-15.4],ruta:[[0,0],[2,-7],[0,-11],[0,-15.4]],pisos:[{forma:an(Fe(-1.3,-5,1.3,1.2),Mt(0,-7.2,3.7),Fe(-1.3,-16.8,1.3,-9.8))}],obst:[{t:"poste",x:0,z:-7.2,r:.7,v:"carrusel"},{t:"barra",x:0,z:-7.2,L:3.1,r0:.7,n:3,w:.85}],regalos:[[-2.6,-8.2]]},{n:"Las tuber\xEDas",par:3,mundo:1,tee:[0,0],copa:[1.2,-14.4],ruta:[[0,0],[-2,-4.4],[2.3,-11.6],[1.2,-14.4]],pisos:[{forma:Fe(-3,-5.1,3,1.2)},{forma:Mt(0,-13,3.6)}],zonas:[{t:"arena",forma:Mt(0,-12.6,.95)}],rieles:[{t:"tubo",col:0,en:[-2,-4.65],r:.36,dir:[0,-1],sal:[-.36,-.93],vs:3.3,pts:Vf([-2,.16,-4.65],[-2,.16,-5.4],[-1.4,.5,-6.6],[.6,1.1,-8],[2,.8,-9.2],[2.2,.3,-10.4],[2,.2,-11.2])},{t:"tubo",col:1,en:[0,-4.65],r:.36,dir:[0,-1],sal:[0,-1],vs:5,pts:Vf([0,.16,-4.65],[0,.16,-5.4],[0,.2,-7.4],[0,.2,-9],[0,.2,-10.2])},{t:"tubo",col:2,en:[2,-4.65],r:.36,dir:[0,-1],sal:[-.3,-.95],vs:5,pts:Vf([2,.16,-4.65],[2,.16,-5.4],[1.4,.25,-6.6],[-.6,.3,-8],[-2,.25,-9.2],[-2.2,.2,-10.4],[-2.1,.2,-11.2])}],regalos:[[-1.8,-14.2]]},{n:"El pinball",par:3,mundo:2,tee:[0,0],copa:[0,-13.4],ruta:[[0,0],[0,-13.4]],pisos:[{forma:oo(an(Fe(-2.9,-11.5,2.9,1.2),Mt(0,-12.4,2.4)),_h([[-2.95,-9.6],[-2.95,-12],[-1.5,-12]]),_h([[2.95,-9.6],[1.5,-12],[2.95,-12]]))}],obst:[[0,-4],[-1.6,-6],[1.6,-6],[0,-8.1],[-1.9,-9.3],[1.9,-9.3]].map(([n,e],t)=>({t:"bumper",x:n,z:e,r:.42,k:4.2,c:t%3})),regalos:[[0,-6]]},{n:"El rizo",par:2,mundo:2,tee:[0,0],copa:[.6,-13.6],ruta:[[0,0],[0,-4.6],[.62,-6.5],[.6,-13.6]],pisos:[{forma:an(Fe(-1.4,-3.6,1.4,1.2),Fe(-.5,-5,.5,-3.2,.05))},{forma:an(Fe(.12,-7.5,1.12,-5.9,.05),Fe(-1.1,-15,2.3,-7))}],zonas:[{t:"turbo",forma:Fe(-.45,-3.9,.45,-2.9,.1),d:[0,-1],f:9}],rieles:[{t:"rizo",en:[0,-4.7],r:.3,dir:[0,-1],sal:[0,-1],pts:lb}],regalos:[[.6,-9]]},{n:"Carros chocones",par:3,mundo:2,tee:[0,0],copa:[0,-13.2],ruta:[[0,0],[0,-13.2]],pisos:[{forma:Fe(-2.8,-14.8,2.8,1.2,1.2)}],obst:[{t:"carro",x:0,z:-3.6,ax:1.9,per:4.2,c:0},{t:"carro",x:0,z:-6.3,ax:-1.9,per:3.5,f:1,c:1},{t:"carro",x:0,z:-9,ax:1.9,per:3,f:2.4,c:2},{t:"poste",x:-1.4,z:-11.4,r:.3,v:"poste"},{t:"poste",x:1.4,z:-11.4,r:.3,v:"poste"}],regalos:[[0,-7.6]]},{n:"El hombre bala",par:3,mundo:2,tee:[0,0],copa:[.9,-17],ruta:[[0,0],[0,-4.8],[0,-13],[.9,-17]],pisos:[{forma:Fe(-1.8,-5.6,1.8,1.2)},{forma:Mt(0,-16,4.1),alto:.7}],zonas:[{t:"arena",forma:Mt(-1.9,-17.4,1)}],rieles:[{t:"canon",en:[0,-4.75],r:.5,dir:[0,-1],boca:[0,1.2,-6.4],vh:9.2,vv:7,am:.3,per:4}],regalos:[[0,-14]]},{n:"Monta\xF1a rusa",par:4,mundo:2,postes:!0,tee:[0,.2],copa:[15,-12.2],ruta:[...Ti.filter((n,e)=>e>2&&e%5===0),[15,-12.2]],pisos:[{forma:an(ar(Ti,2.2),Mt(15,-12.2,1.8)),h:hb,alto:.42}],zonas:[{t:"turbo",forma:Mt(8.7,-5.2,.8),d:[.05,1],f:11}],regalos:[[14.9,-4.8]]},{n:"El coraz\xF3n",par:4,mundo:2,tee:[0,0],copa:[0,-14.2],ruta:[[0,0],[0,-14.2]],pisos:[{forma:an(Fe(-1.3,-9.6,1.3,1.2),fb(0,-13.6,.31)),h:(n,e)=>Oa(e,-4.2,.45,1)+.32*xn(Math.hypot(n,e+14.2),.6,4.5)*xn(-e,7,9.5)}],zonas:[{t:"turbo",forma:Fe(-.6,-7.3,.6,-6.2,.1),d:[0,-1],f:6}],obst:[{t:"orbita",x:0,z:-14.2,R:1.75,n:3,r:.3,w:.9,v:"corazon"}],regalos:[[-3,-15]]},{n:"Puente colgante",par:2,mundo:3,tee:[0,0],copa:[0,-14],ruta:[[0,0],[0,-14]],agua:!0,pisos:[{forma:an(Fe(-1.5,-2,1.5,1.2),Fe(-.95,-12.5,.95,-1),Mt(0,-13.4,2.4)),h:(n,e)=>.75*(1-xn(-e,1.8,6.4)+xn(-e,6.6,11.2)),abrir:[Fe(-1.2,-9.8,1.2,-3.2,0)],tablas:[-11.2,-1.8]}],regalos:[[0,-9]]},{n:"Los troncos",par:3,mundo:3,tee:[0,0],copa:[0,-13],ruta:[[0,0],[0,-13]],pisos:[{forma:Fe(-1.8,-14.6,1.8,1.2)}],obst:[{t:"pendulo",x:0,z:-3.8,L:3,am:.85,per:3,r:.42},{t:"pendulo",x:0,z:-6.6,L:3,am:.85,per:2.6,f:1.5,r:.42},{t:"pendulo",x:0,z:-9.4,L:3,am:.85,per:2.2,f:3,r:.42}],regalos:[[0,-8]]},{n:"Las terrazas",par:3,mundo:3,tee:[0,0],copa:[2.2,-14.8],ruta:[[0,0],[0,-4],[2.6,-5.2],[2.4,-9.6],[-.4,-11],[-.4,-14.4],[2.2,-14.8]],pisos:[{forma:Fe(-1.5,-5,1.5,1.2),h:()=>1.8,abrir:[Fe(.6,-5.6,1.8,-2.6,0)],alto:.3},{forma:Fe(1.35,-10.4,4.2,-2.6),h:()=>1.1,abrir:[Fe(1.2,-10.8,1.7,-8,0)],alto:.3},{forma:Fe(-2,-16.2,1.5,-8),h:()=>.45,abrir:[Fe(1.2,-16,1.8,-13,0)],alto:.3},{forma:Fe(1.35,-16.4,3.6,-12.8),alto:.3}],regalos:[[3.3,-5]]},{n:"El cenote",par:3,mundo:3,tee:[0,0],copa:[0,-12.6],ruta:[[0,0],[0,-2.2],[-3.4,-5],[-3.5,-9],[0,-12.6]],agua:!0,pisos:[{forma:oo(an(Fe(-1.2,-3,1.2,1.2),Mt(0,-7.4,5.2),Mt(0,-12.4,1.7)),Mt(0,-7.3,2.1)),h:(n,e)=>.5+.05*Math.max(0,Math.hypot(n,e+7.3)-2.1)+.5*xn(Math.hypot(n,e+7.3),3.9,5.4)*xn(Math.abs(n),1.6,3),abrir:[Mt(0,-7.3,2.3)]}],regalos:[[4,-7.4]]},{n:"Piedra rodante",par:3,mundo:3,tee:[0,0],copa:[2.9,-14.6],ruta:[[0,0],[0,-13.6],[2.9,-14.6]],pisos:[{forma:an(Fe(-1.7,-16,1.7,1.2),Fe(-1.7,-16,4.2,-13)),h:(n,e)=>1.3*xn(-e,2,12.5)}],obst:[{t:"rueda",de:[-.7,-15.2],a:[-.7,2],per:6.4,r:.62,h:(n,e)=>1.3*xn(-e,2,12.5),v:"piedra"},{t:"rueda",de:[.75,-12.6],a:[.75,2],per:6.4,f:3.2,r:.62,h:(n,e)=>1.3*xn(-e,2,12.5),v:"piedra"}],regalos:[[.2,-7]]},{n:"La pir\xE1mide",par:3,mundo:3,tee:[0,0],copa:[0,-13.6],ruta:[[0,0],[0,-13.6]],pisos:[{forma:an(Fe(-1.7,-4,1.7,1.2),Fe(-.95,-10,.95,-3),Fe(-2.5,-15.4,2.5,-9)),h:(n,e)=>2.3*xn(-e,3.4,9.2)}],zonas:[{t:"turbo",forma:Fe(-.7,-3.7,.7,-2.6,.1),d:[0,-1],f:9}],obst:[{t:"compuerta",x:0,z:-10.9,w:1.6,y:2.3,per:4},{t:"poste",x:-1.65,z:-10.9,r:.5,v:"columnaMaya",alto:1.6,y0:2.3},{t:"poste",x:1.65,z:-10.9,r:.5,v:"columnaMaya",alto:1.6,y0:2.3}],regalos:[[1.7,-14.6]]},{n:"Lago congelado",par:2,mundo:4,tee:[0,0],copa:[0,-12.4],ruta:[[0,0],[0,-12.4]],pisos:[{forma:an(Fe(-1.4,-4,1.4,1.2),Mt(0,-6.8,3.9),Fe(-1.7,-14,1.7,-9.6))}],zonas:[{t:"hielo",forma:Mt(0,-6.8,3.4)}],obst:[{t:"poste",x:-1,z:-5.8,r:.42,v:"mono"},{t:"poste",x:1.2,z:-8,r:.42,v:"mono"}],regalos:[[-2.4,-7.4]]},{n:"La avalancha",par:3,mundo:4,tee:[0,0],copa:[0,-14],ruta:[[0,0],[0,-14]],pisos:[{forma:Fe(-1.9,-15.6,1.9,1.2),abrir:[Fe(-2.2,-5,2.2,-3.6,0),Fe(-2.2,-8.2,2.2,-6.8,0),Fe(-2.2,-11.4,2.2,-10,0)]}],obst:[{t:"rueda",de:[-4.6,-4.3],a:[4.6,-4.3],per:3.6,r:.55,v:"nieve"},{t:"rueda",de:[4.6,-7.5],a:[-4.6,-7.5],per:3.1,f:1,r:.55,v:"nieve"},{t:"rueda",de:[-4.6,-10.7],a:[4.6,-10.7],per:2.7,f:2,r:.55,v:"nieve"}],regalos:[[0,-9.1]]},{n:"El trineo",par:3,mundo:4,postes:!0,tee:[0,.2],copa:[-1,-22.2],ruta:[...yh.filter((n,e)=>e%6===0&&e>5),[-1,-22.2]],pisos:[{forma:an(ar(yh,2.2),Mt(-1,-22.2,1.9)),h:ub(yh,n=>3-2.4*xn(n,3,22)-.5*xn(n,24,27)),alto:.5}],zonas:[{t:"hielo",forma:ar(yh.slice(12,34),1.4)}],regalos:[[3.3,-8.9]]},{n:"Los trampolines",par:3,mundo:4,tee:[0,0],copa:[.8,-17.8],ruta:[[0,0],[0,-4.4],[0,-10],[0,-14],[.8,-17.8]],pisos:[{forma:Fe(-1.5,-5,1.5,1.2),h:()=>.5,abrir:[Fe(-1.4,-5.4,1.4,-4.7,0)]},{forma:Fe(-2,-11.4,2,-7),h:()=>.5,abrir:[Fe(-1.8,-7.3,1.8,-6.6,0),Fe(-1.8,-11.8,1.8,-11.1,0)]},{forma:Mt(0,-16.6,3.2),h:()=>.5,abrir:[Fe(-2.2,-14.4,2.2,-13,0)]}],zonas:[{t:"salto",forma:Mt(0,-4.1,.62),d:[0,-1],v:5,f:6.2},{t:"salto",forma:Mt(0,-10.4,.62),d:[0,-1],v:5.2,f:6.2}],regalos:[[1.3,-9]]},{n:"La ventisca",par:3,mundo:4,tee:[0,0],copa:[0,-15.4],ruta:[[0,0],[0,-15.4]],pisos:[{forma:an(Fe(-1.5,-14,1.5,1.2),Mt(0,-15.2,2.3)),abrir:[Fe(1.2,-6.2,2,-3,0),Fe(-2,-11.4,-1.2,-8.2,0)]}],zonas:[{t:"aire",forma:Fe(-1.5,-6.6,1.5,-2.6,0),d:[1,0],f:1.7},{t:"aire",forma:Fe(-1.5,-11.8,1.5,-7.8,0),d:[-1,0],f:1.7}],regalos:[[0,-7.2]]},{n:"Salto de esqu\xED",par:3,mundo:4,postes:!0,tee:[0,0],copa:[0,-19],ruta:[[0,0],[0,-9.8],[0,-14],[0,-19]],pisos:[{forma:Fe(-1.3,-10,1.3,1.2,.3),h:(n,e)=>3.6-3.2*xn(-e,1.4,8)+.75*xn(-e,8,10.6),abrir:[Fe(-1.2,-10.5,1.2,-9.7,0)],alto:.4},{forma:Mt(0,-17.4,4.6),h:(n,e)=>.035*(n*n+(e+19)**2)*.5,alto:.6,abrir:[Fe(-3.4,-14.6,3.4,-12,0)]}],obst:[{t:"poste",x:-2,z:-18.4,r:.42,v:"mono"},{t:"poste",x:2,z:-18.4,r:.42,v:"mono"}],regalos:[[0,-15.5]]}],l0={n:"Hoyo 19",par:1,mundo:1,tee:[0,0],copa:[0,-12.5],ruta:[[0,0],[0,-12.5]],pisos:[{forma:an(Fe(-1.7,-10,1.7,1.2),Mt(0,-12.5,4)),h:(n,e)=>Oa(e,-5,.4,1.2)+.03*Math.max(0,Math.hypot(n,e+12.5)-.6)}],regalos:[]},Mh=["La playa","El pueblo","La feria","La selva","La nevada"];var Pt=.16,Ls=.3,vt=1/240,bh=18,Th=13,db=.3,pb=1.9,mb=.28,gb=.5;function h0(n){let e={...n,pisos:n.pisos.map(i=>{let s=ao(Da(i.forma)),r=i.h||(()=>0),o=(i.abrir||[]).map(l=>Ua(Da(l))),a=[];if(i.borde!==!1)for(let l of s)for(let c of l)for(let h=0;h<c.length;h++){let u=c[h],f=c[(h+1)%c.length],d=Math.max(1,Math.ceil(Math.hypot(f[0]-u[0],f[1]-u[1])/.45));if(!o.length){a.push([u[0],u[1],f[0],f[1]]);continue}let p=null;for(let y=0;y<=d;y++){let x=y/d,v=(y+.5)/d,S=y===d||o.some(b=>b(u[0]+(f[0]-u[0])*v,u[1]+(f[1]-u[1])*v));!S&&p===null&&(p=x),S&&p!==null&&(a.push([u[0]+(f[0]-u[0])*p,u[1]+(f[1]-u[1])*p,u[0]+(f[0]-u[0])*x,u[1]+(f[1]-u[1])*x]),p=null)}}return{...i,multi:s,h:r,dentro:Ua(s),paredes:a,abrirF:o,alto:i.alto||db}})};e.zonas=(n.zonas||[]).map(i=>({...i,multi:ao(Da(i.forma)),dentro:Ua(ao(Da(i.forma)))})),e.obst=n.obst||[],e.rieles=(n.rieles||[]).map(i=>{if(!i.pts)return i;let s=[0];for(let r=1;r<i.pts.length;r++)s.push(s[r-1]+Math.hypot(...i.pts[r].map((o,a)=>o-i.pts[r-1][a])));return{...i,s,L:s[s.length-1]}}),e.fondo=n.fondo??-.55,e.copaY=Gi(e,n.copa[0],n.copa[1],99)?.y??0,e.teeY=Gi(e,n.tee[0],n.tee[1],99)?.y??0,e.rs=[0];let t=n.ruta;for(let i=1;i<t.length;i++)e.rs.push(e.rs[i-1]+Math.hypot(t[i][0]-t[i-1][0],t[i][1]-t[i-1][1]));return e}function Gi(n,e,t,i){let s=null;for(let r of n.pisos)if(r.dentro(e,t)){let o=r.h(e,t);o<=i+.22&&(!s||o>s.y)&&(s={y:o,p:r})}return s}var co=.02,Sh=(n,e,t)=>[(n.h(e+co,t)-n.h(e-co,t))/(2*co),(n.h(e,t+co)-n.h(e,t-co))/(2*co)],cr=(n,e,t)=>({x:n,y:e,z:t,vx:0,vy:0,vz:0,suelo:!0,quieta:!0,q:0,r:Pt,riel:null,hielo:!1,viento:null,iman:!1,dentro:!1,rx:0,rz:0}),ls=Math.PI*2,Hf=(n,e)=>Math.max(0,Math.min(1,.5+Math.sin(e/n.per*ls+(n.f||0))*2.2));function lr(n,e){switch(n.t){case"poste":return[{ax:n.x,az:n.z,bx:n.x,bz:n.z,r:n.r,e:.75,y1:n.alto??1.5}];case"bumper":return[{ax:n.x,az:n.z,bx:n.x,bz:n.z,r:n.r,e:.8,k:n.k??6,y1:.8}];case"cangrejo":{let t=n.x+Math.sin(e/n.per*ls+(n.f||0))*n.am;return[{ax:t-.28,az:n.z,bx:t+.28,bz:n.z,r:.32,e:.8,y1:.7}]}case"carro":{let t=Math.sin(e/n.per*ls+(n.f||0)),i=n.x+(n.ax||0)*t,s=n.z+(n.az||0)*t;return[{ax:i-(n.az?0:.3),az:s-(n.az?.3:0),bx:i+(n.az?0:.3),bz:s+(n.az?.3:0),r:.42,e:.9,k:2.5,y1:.8}]}case"barra":{let t=e*n.w+(n.f||0),i=[];for(let s=0;s<n.n;s++){let r=t+s/n.n*ls;i.push({ax:n.x+Math.cos(r)*(n.r0||0),az:n.z+Math.sin(r)*(n.r0||0),bx:n.x+Math.cos(r)*n.L,bz:n.z+Math.sin(r)*n.L,r:.1,e:.6,y1:.6})}return i}case"orbita":{let t=e*n.w+(n.f||0);return Array.from({length:n.n},(i,s)=>{let r=t+s/n.n*ls,o=n.x+Math.cos(r)*n.R,a=n.z+Math.sin(r)*n.R;return{ax:o,az:a,bx:o,bz:a,r:n.r,e:.8,y1:.9}})}case"pendulo":{let t=Math.sin(e/n.per*ls+(n.f||0))*n.am,i=n.x+Math.sin(t)*n.L;return[{ax:i,az:n.z,bx:i,bz:n.z,r:n.r,e:.8,k:1.5,y0:n.L*(1-Math.cos(t))-.1,y1:n.r*2}]}case"rueda":{let t=((e+(n.f||0))/n.per%1+1)%1,i=n.de[0]+(n.a[0]-n.de[0])*t,s=n.de[1]+(n.a[1]-n.de[1])*t;return[{ax:i,az:s,bx:i,bz:s,r:n.r,e:.7,k:1,y0:n.h?n.h(i,s)-.1:-.1,y1:n.r*2}]}case"compuerta":{let t=Hf(n,e);return[{ax:t>.3?999:n.x-n.w/2,az:n.z,bx:t>.3?999:n.x+n.w/2,bz:n.z,r:.16,e:.5,y0:n.y||0,y1:1.2}]}case"rehilete":{let t=[],i=e*n.w;for(let s=0;s<n.n;s++){let r=(i+s/n.n*ls)%ls,o=Math.cos(r),a=n.y-.22,l=o>.05&&n.L*o>=a?n.x+a*Math.tan(r):999;t.push({ax:l,az:n.z,bx:l,bz:n.z,r:.13,e:.5,y1:3})}return t}}return[]}function c0(n,e,t,i,s,r,o){let a=(n.vx-r)*e+(n.vz-o)*t;if(a>=0)return 0;let l=-(1+i)*a+(s||0);n.vx+=l*e,n.vz+=l*t;let c=Math.hypot(n.vx,n.vz);return c>15&&(n.vx*=15/c,n.vz*=15/c),n.quieta=!1,n.q=0,-a}function wh(n,e,t,i,s){if(n.dentro)return;if(n.riel){xb(n,e,t,i);return}let r=n.r,o=null;if(n.suelo&&(o=Gi(e,n.x,n.z,n.y-r),o||(n.suelo=!1)),n.suelo){let[h,u]=Sh(o.p,n.x,n.z),f=1+h*h+u*u,d=bh*5/7/f,p=pb,y=mb,x=-h*d,v=-u*d;n.hielo&&(p*=.3,y*=.45);for(let b of e.zonas)(!b.p||e.pisos[b.p]===o.p)&&b.dentro(n.x,n.z)&&(b.t==="arena"?(p=7.5,y=1.3):b.t==="hielo"?(p=.35,y=.1):b.t==="turbo"&&(x+=b.d[0]*b.f,v+=b.d[1]*b.f,n.tb||(n.tb=1,i("turbo"))));if(!n.quieta){for(let b of e.zonas)if((b.t==="aire"||b.t==="salto")&&(b.p===void 0||e.pisos[b.p]===o.p)&&b.dentro(n.x,n.z))if(b.t==="aire")x+=b.d[0]*b.f,v+=b.d[1]*b.f;else{let T=Math.max(b.v,Math.hypot(n.vx,n.vz)*.55),P=Math.hypot(n.vx,n.vz)||1,w=n.vx/P*.35+b.d[0],_=n.vz/P*.35+b.d[1],M=Math.hypot(w,_);n.vx=w/M*T,n.vz=_/M*T,n.vy=b.f,n.y+=.03,n.suelo=!1,i("salto",b);return}}if(n.viento&&!n.quieta&&(x+=n.viento[0],v+=n.viento[1]),n.iman&&!n.quieta){let b=e.copa[0]-n.x,T=e.copa[1]-n.z,P=Math.hypot(b,T);if(P<3.2&&P>.05){let w=5.5*(1-P/3.6),_=Math.hypot(n.vx,n.vz);x+=b/P*w-n.vx*.5,v+=T/P*w-n.vz*.5,_<.5&&(p*=.4)}}let S=Math.hypot(x,v);if(n.quieta&&S>p*1.05&&(n.quieta=!1,n.q=0),n.quieta)n.y=o.y+r;else{n.vx+=x*vt,n.vz+=v*vt;let b=Math.hypot(n.vx,n.vz),T=Math.max(0,b-(p+y*b)*vt);b>0&&(n.vx*=T/b,n.vz*=T/b),T<.09&&S<p?(n.q+=vt,n.q>.12&&(n.vx=n.vz=n.vy=0,n.quieta=!0,n.tb=0,i("quieta"))):n.q=0;let P=h*n.vx+u*n.vz,w=n.x+n.vx*vt,_=n.z+n.vz*vt,M=n.y+P*vt-.5*bh*vt*vt;n.rx+=n.vz*vt/r,n.rz-=n.vx*vt/r,n.x=w,n.z=_;let C=Gi(e,w,_,n.y-r);!C||C.y+r<M-.0012?(n.suelo=!1,n.vy=P,n.y=M):(n.y=C.y+r,n.vy=P)}}else{n.quieta=!1,n.viento&&(n.vx+=n.viento[0]*vt,n.vz+=n.viento[1]*vt),n.vy-=bh*vt;let h=n.y;n.x+=n.vx*vt,n.y+=n.vy*vt,n.z+=n.vz*vt,n.rx+=n.vz*vt/r,n.rz-=n.vx*vt/r;let u=Gi(e,n.x,n.z,h-r);if(u&&n.y-r<=u.y){let[f,d]=Sh(u.p,n.x,n.z),p=Math.sqrt(1+f*f+d*d),y=-f/p,x=1/p,v=-d/p,S=n.vx*y+n.vy*x+n.vz*v;if(n.y=u.y+r,S<-1.4){let b=-1.36*S;n.vx=(n.vx+b*y)*.97,n.vy+=b*x,n.vz=(n.vz+b*v)*.97,i("bote",-S)}else n.vx-=S*y,n.vz-=S*v,n.vy=0,n.suelo=!0}}for(let h of e.pisos){let u=h.dentro.caja;if(!(n.x<u[0]-.6||n.x>u[2]+.6||n.z<u[1]-.6||n.z>u[3]+.6))for(let f of h.paredes){let d=f[2]-f[0],p=f[3]-f[1],y=Math.max(0,Math.min(1,((n.x-f[0])*d+(n.z-f[1])*p)/(d*d+p*p))),x=f[0]+d*y,v=f[1]+p*y,S=n.x-x,b=n.z-v,T=Math.hypot(S,b);if(T>=r||T<1e-6)continue;let P=h.h(x,v);if(n.y-r>P+h.alto||n.y+r<P-.15)continue;n.x=x+S/T*r,n.z=v+b/T*r;let w=c0(n,S/T,b/T,.72,0,0,0);w>.35&&i("pared",w)}}for(let h of e.obst){let u=lr(h,t),f=lr(h,t-vt);for(let d=0;d<u.length;d++){let p=u[d],y=f[d],x=p.bx-p.ax,v=p.bz-p.az,S=x*x+v*v,b=S?Math.max(0,Math.min(1,((n.x-p.ax)*x+(n.z-p.az)*v)/S)):0,T=p.ax+x*b,P=p.az+v*b,w=n.x-T,_=n.z-P,M=Math.hypot(w,_),C=r+p.r;if(M>=C||M<1e-6)continue;let A=p.y0??h.y0??0;if(n.y-r>A+p.y1||n.y+r<A)continue;let D=y.ax+(y.bx-y.ax)*b,F=y.az+(y.bz-y.az)*b,z=(T-D)/vt,J=(P-F)/vt;Math.abs(z)+Math.abs(J)>40&&(z=J=0),n.x=T+w/M*C,n.z=P+_/M*C,c0(n,w/M,_/M,p.e,p.k,z,J)>.1&&i(p.k>3?"bumper":"golpeado",h)}}if(s&&!n.quieta){let h=n.x-s.x,u=n.z-s.z,f=Math.hypot(h,u),d=r+s.r;if(f<d&&f>1e-5&&Math.abs(n.y-s.y)<d){let p=h/f,y=u/f,x=n.vx*p+n.vz*y;x<-.05&&(n.x=s.x+p*d,n.z=s.z+y*d,n.vx-=.94*x*p,n.vz-=.94*x*y,i("choque",{vx:.94*x*p,vz:.94*x*y}))}}if(n.suelo&&!n.quieta)for(let h of e.rieles){let u=n.x-h.en[0],f=n.z-h.en[1];if(u*u+f*f>h.r*h.r)continue;let d=Math.hypot(n.vx,n.vz),p=n.vx*h.dir[0]+n.vz*h.dir[1];if(!(p<=.1||h.t==="rizo"&&p<d*.5||n.r>Pt)){n.riel=h,n.rs=0,n.rv=h.t==="rizo"?d:h.v||7,n.rt=0,i(h.t);return}}let a=e.copa[0]-n.x,l=e.copa[1]-n.z,c=Math.hypot(a,l);if(c<Ls&&n.r<=Pt&&Math.abs(n.y-r-e.copaY)<.16){let h=Math.hypot(n.vx,n.vz),u=n.iman?9:6.2*(1-.55*c/Ls);if(h<u){n.dentro=!0,n.vx=n.vz=n.vy=0,i("copa");return}n.vx+=a/c*9*vt,n.vz+=l/c*9*vt,n.lab||(n.lab=1,i("labio"))}else n.lab=0;n.y<e.fondo&&i("fuera")}function xb(n,e,t,i){let s=n.riel;if(n.rt+=vt,n.quieta=!1,s.t==="canon"){let h=Math.min(1,n.rt/.25);if(n.x+=(s.boca[0]-n.x)*h*.1,n.z+=(s.boca[2]-n.z)*h*.1,n.y+=(s.boca[1]-n.y)*h*.1,n.rt>.9){let u=Wf(s,t);n.x=s.boca[0],n.y=s.boca[1],n.z=s.boca[2],n.vx=Math.sin(u)*s.vh,n.vz=-Math.cos(u)*s.vh,n.vy=s.vv,n.suelo=!1,n.riel=null,i("disparo")}return}if(n.rs+=n.rv*vt,n.rs<0){n.riel=null,n.x=s.en[0]-s.dir[0]*(s.r+.05),n.z=s.en[1]-s.dir[1]*(s.r+.05),n.y=s.pts[0][1],n.vx=-s.dir[0]*Math.abs(n.rv),n.vz=-s.dir[1]*Math.abs(n.rv),n.vy=0,n.suelo=!0,n.y=(Gi(e,n.x,n.z,n.y)?.y??0)+n.r;return}let r=1;for(;r<s.s.length-1&&s.s[r]<n.rs;)r++;let o=s.pts[r-1],a=s.pts[r],l=s.s[r]-s.s[r-1],c=Math.min(1,(n.rs-s.s[r-1])/l);if(n.x=o[0]+(a[0]-o[0])*c,n.y=o[1]+(a[1]-o[1])*c,n.z=o[2]+(a[2]-o[2])*c,n.rx-=n.rv*vt/n.r,s.t==="rizo"&&(n.rv-=bh*gb*(a[1]-o[1])/l*vt+.4*vt),n.rs>=s.L){let h=s.t==="rizo"?n.rv:s.vs||4.5,u=s.sal;n.riel=null,n.vx=u[0]*h,n.vz=u[1]*h,n.vy=0,n.suelo=!1,i("sale")}}var Wf=(n,e)=>Math.sin(e/n.per*ls)*n.am;function Eh(n,e,t){let i=n.ruta,s=1e9,r=null;for(let o=1;o<i.length;o++){let a=i[o][0]-i[o-1][0],l=i[o][1]-i[o-1][1],c=n.rs[o]-n.rs[o-1],h=Math.max(0,Math.min(1,((e-i[o-1][0])*a+(t-i[o-1][1])*l)/(c*c))),u=Math.hypot(e-i[o-1][0]-a*h,t-i[o-1][1]-l*h),f=u*1.2+n.rs[n.rs.length-1]-n.rs[o-1]-c*h;(u<4?f+u*2<s:f+u*6<s)&&(s=u<4?f+u*2:f+u*6,r=i[o],c*(1-h)<1.2&&o<i.length-1&&(r=i[o+1]))}return{d:s,hacia:r}}var ka=new Set,Xf=[],qf=!1,m0=0,Kf=0;function Qf(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length;ka.size&&ka.clear(),m0=Kf=0;let r=g0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a=0,l=0,c=0;if(i&&(r=Sb(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}for(u0(r,o,a,l,c);Xf.length;)u0(Xf.pop(),o,a,l,c);return o}function g0(n,e,t,i,s){let r=null,o=Ob(n,e,t,i);if(m0+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=e;a<t;a+=i)r=p0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=p0(a/i|0,n[a],n[a+1],r);return r&&Ga(r,r.next)&&(Ha(r),r=r.next),r}function ur(n,e=n){let t=e===n,i=n,s;do s=!1,i!==i.next&&(ka.size===0||!ka.has(i))&&(Ga(i,i.next)||Zt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),qf=!0,Ha(i),i=i.prev,s=!0):(t||i!==e)&&(i=i.next,s=!t);while(s||i!==e);return e}function u0(n,e,t,i,s){s&&Pb(n,t,i,s);let r=n,o=!1,a=s?_b(n):!1,l=0;for(;n.prev!==n.next;){let c=n.prev,h=n.next,u=Zt(c,n,h);if(u<0&&(a||(s?yb(n,t,i,s):vb(n)))){e.push(c.i,n.i,h.i),l-=u,Ha(n),n=h,r=h;continue}if(a=!1,n=h,n===r){if(qf=!1,n=ur(n),qf){r=n;continue}if(!o){n=Mb(n,e),r=n,o=!0;continue}bb(n);break}}Kf+=l}function _b(n){let e=n;do{if(Zt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function vb(n){let e=n.prev,t=n,i=n.next,s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&!(s===p.x&&a===p.y)&&Ph(s,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yb(n,e,t,i){let s=n.prev,r=n,o=n.next,a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),x=Math.max(h,u,f),v=Jf(d,p,e,t,i),S=Jf(y,x,e,t,i),b=n.prevZ;for(;b&&b.z>=v;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=x&&b!==o&&!(a===b.x&&h===b.y)&&Ph(a,h,l,u,c,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let T=n.nextZ;for(;T&&T.z<=S;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=x&&T!==o&&!(a===T.x&&h===T.y)&&Ph(a,h,l,u,c,f,T.x,T.y)&&Zt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Mb(n,e){let t=n,i=!1;do{let s=t.prev,r=t.next.next;v0(s,t,t.next,r,!1)&&Va(s,r)&&Va(r,s)&&(e.push(s.i,t.i,r.i),Kf+=Math.abs(Zt(s,t,r)),Ha(t),Ha(t.next),t=n=r,i=!0),t=t.next}while(t!==n);return i?ur(t):t}function bb(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Nb(e,t)){let i=y0(e,t);e=ur(e,e.next),i=ur(i,i.next),Xf.push(i,e);return}t=t.next}e=e.next}while(e!==n)}var jf=!1;function Sb(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=g0(n,a,l,i,!1);c===c.next&&ka.add(c),s.push(Lb(c))}s.sort(Tb),Eb(n.length/i,e.length),_0(t,t),jf=!0;for(let r=0;r<s.length;r++)t=wb(s[r],t);return jf=!1,ur(t)}function Tb(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function wb(n,e){let t=Cb(n,e);if(!t)return e;let i=y0(t,n),s=i.next;_0(t,s.next),ur(i.prev,i);let r=t.prev;return Zt(r,t,n)===0&&(r.x-t.x)*(n.x-t.x)+(r.y-t.y)*(n.y-t.y)<0?t:ur(t,t.next)}var x0=16,nn=new Float64Array(0),Rh=0,Yf=[],$f=[];function Eb(n,e){let t=Math.ceil((n+2*e)/x0)+e+2;nn.length<t*4&&(nn=new Float64Array(t*4)),Rh=0}function _0(n,e){let t=n;do{let i=Rh++;Yf[i]=t;let s=t.x,r=t.y,o=t.x,a=t.y,l=0;do{let h=t.next;t.z=i,h.x<s&&(s=h.x),h.x>o&&(o=h.x),h.y<r&&(r=h.y),h.y>a&&(a=h.y),t=h}while(++l<x0&&t!==e);$f[i]=t;let c=i*4;nn[c]=s,nn[c+1]=r,nn[c+2]=o,nn[c+3]=a}while(t!==e)}function Ab(n,e){let t=n.z*4;e.x<nn[t]&&(nn[t]=e.x),e.y<nn[t+1]&&(nn[t+1]=e.y),e.x>nn[t+2]&&(nn[t+2]=e.x),e.y>nn[t+3]&&(nn[t+3]=e.y)}function f0(n){let e=$f[n];for(;e.prev.next!==e;)e=e.next;return $f[n]=e,e}function d0(n){let e=Yf[n];for(;e.prev.next!==e;)e=e.next;return Yf[n]=e,e}function Cb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Ga(n,t))return t;for(let f=0,d=0;f<Rh;f++,d+=4){if(s<nn[d+1]||s>nn[d+3]||nn[d]>i||nn[d+2]<=r)continue;let p=f0(f);t=d0(f);do{if(Ga(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let y=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=i&&y>r&&(r=y,o=t.x<t.next.x?t:t.next,y===i))return o}t=t.next}while(t!==p)}if(!o)return null;let a=o.x,l=o.y,c=Math.min(s,l),h=Math.max(s,l),u=1/0;for(let f=0,d=0;f<Rh;f++,d+=4){if(nn[d+2]<a||nn[d]>i||nn[d+3]<c||nn[d+1]>h)continue;let p=f0(f);t=d0(f);do{if(i>=t.x&&t.x>=a&&i!==t.x&&Ph(s<l?i:r,s,a,l,s<l?r:i,s,t.x,t.y)){let y=Math.abs(s-t.y)/(i-t.x);(Va(t,n)||t.y===s&&t.next.y===s&&t.next.x>i)&&(y<u||y===u&&(t.x>o.x||t.x===o.x&&Rb(o,t)))&&(o=t,u=y)}t=t.next}while(t!==p)}return o}function Rb(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}var ni=[],ho=[],hr=new Uint32Array(0),Ba=new Uint32Array(0),za=new Uint32Array(256);function Pb(n,e,t,i){let s=n,r=0;do s.z=Jf(s.x,s.y,e,t,i),ni[r++]=s,s=s.next;while(s!==n);Ib(r);let o=null;for(let a=0;a<r;a++){let l=ni[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,ni.fill(null,0,r),ho.fill(null,0,r)}function Ib(n){if(n<=32){for(let e=1;e<n;e++){let t=ni[e],i=t.z,s=e-1;for(;s>=0&&ni[s].z>i;)ni[s+1]=ni[s],s--;ni[s+1]=t}return}hr.length<n&&(hr=new Uint32Array(n),Ba=new Uint32Array(n),ho=new Array(n));for(let e=0;e<n;e++)hr[e]=ni[e].z;Ah(n,ni,hr,ho,Ba,0),Ah(n,ho,Ba,ni,hr,8),Ah(n,ni,hr,ho,Ba,16),Ah(n,ho,Ba,ni,hr,24)}function Ah(n,e,t,i,s,r){za.fill(0);for(let a=0;a<n;a++)za[t[a]>>>r&255]++;let o=0;for(let a=0;a<256;a++){let l=za[a];za[a]=o,o+=l}for(let a=0;a<n;a++){let l=t[a],c=za[l>>>r&255]++;i[c]=e[a],s[c]=l}}function Jf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Lb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ph(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Nb(n,e){let t=Ga(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Va(n,e)&&Va(e,n)&&(Zt(n.prev,n,e.prev)!==0||Zt(n,e.prev,e)!==0))&&!Db(n,e)&&(t||Ub(n,e))}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ga(n,e){return n.x===e.x&&n.y===e.y}function v0(n,e,t,i,s=!0){let r=Zt(n,e,t),o=Zt(n,e,i),a=Zt(t,i,n),l=Zt(t,i,e);return(r>0&&o<0||r<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(r===0&&Ch(n,t,e)||o===0&&Ch(n,i,e)||a===0&&Ch(t,n,i)||l===0&&Ch(t,e,i)):!1}function Ch(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Db(n,e){let t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),s=Math.min(n.y,e.y),r=Math.max(n.y,e.y),o=n;do{let a=o.next;if(o.x>i&&a.x>i||o.x<t&&a.x<t||o.y>r&&a.y>r||o.y<s&&a.y<s){o=a;continue}if(o.i!==n.i&&a.i!==n.i&&o.i!==e.i&&a.i!==e.i&&v0(o,a,n,e))return!0;o=a}while(o!==n);return!1}function Va(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Ub(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do{let o=t.next;t.y>r!=o.y>r&&s<(o.x-t.x)*(r-t.y)/(o.y-t.y)+t.x&&(i=!i),t=o}while(t!==n);return i}function y0(n,e){let t=Zf(n.i,n.x,n.y),i=Zf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function p0(n,e,t,i){let s=Zf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),jf&&Ab(n.prev,n.next)}function Zf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Ob(n,e,t,i){let s=n[e+1],r=0;for(let o=e,a=t-i;o<t;o+=i)r+=(n[a]-n[o])*(n[o+1]-s+(n[a+1]-s)),a=o;return r}function b0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=M0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=M0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function M0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new vn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Fb=new Float64Array(1),vA=new Int32Array(Fb.buffer);var uo={value:new W(0,0,-9)},T0=n=>(n.onBeforeCompile=e=>{e.uniforms.uBola=uo,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBola;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 q=-vViewPosition; float k=q.z/uBola.z; if(vViewPosition.z<3. && uBola.z<-1. && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>smoothstep(1.4,3.,vViewPosition.z)*4.) discard;
      if(k<.82){ float d=length(q.xy-uBola.xy*k)/(.3+.45*k); if(d<1.){ vec2 g=mod(gl_FragCoord.xy,4.); float u=mod(g.x*2.+g.y*3.+floor(g.x*.5)+floor(g.y*.5)*2.,8.)/8.; if(u>d*d-.1) discard; } } }`)},n),ed=T0(new ei({vertexColors:!0})),td=new ei({vertexColors:!0}),Vi=T0(new ei({vertexColors:!0,side:pn})),nd=new tn({vertexColors:!0,toneMapped:!1}),Ih=new Ue,S0=new W,Bb=new Jn,zb=new Qt,kb=new W,Et=class{constructor(){this.l=[],this.base=new Tt,this.pila=[]}en(e,t,i,s=0,r=1,o,a=0,l=0){return this.pila.push(this.base.clone()),this.base.multiply(new Tt().compose(S0.set(e,t,i).clone(),new Qt().setFromEuler(new Jn(a,s,l)),new W(r,r,r))),o(this),this.base=this.pila.pop(),this}geo(e,t,i=0,s=0,r=0,o=0,a=0,l=0,c=1,h=c,u=c){e=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(e.attributes))f!=="position"&&f!=="normal"&&f!=="color"&&e.deleteAttribute(f);if(!e.attributes.color){Ih.set(t);let f=e.attributes.position.count,d=new Float32Array(f*3);for(let p=0;p<f;p++)d[p*3]=Ih.r,d[p*3+1]=Ih.g,d[p*3+2]=Ih.b;e.setAttribute("color",new vn(d,3))}return e.applyMatrix4(new Tt().compose(S0.set(i,s,r),zb.setFromEuler(Bb.set(o,a,l)),kb.set(c,h,u))),e.applyMatrix4(this.base),this.l.push(e),this}caja(e,t,i,s,r,o,a,l=0,c=0,h=0){return this.geo(new Cn(r,o,a),e,t,i+o/2,s,c,l,h)}cil(e,t,i,s,r,o,a,l=14,c=0,h=0){return this.geo(new wt(o,r,a,l),e,t,i+a/2,s,c,0,h)}bola(e,t,i,s,r,o=1,a=1,l=1,c=14){return this.geo(new Qn(r,c,Math.ceil(c*.7)),e,t,i,s,0,0,0,a,o,l)}malla(e=ed,t=!0){if(!this.l.length)return new $t;let i=new Ct(b0(this.l),e);return this.l.forEach(s=>s.dispose()),i.castShadow=i.receiveShadow=t,i}},fr=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,dr=(n,e,t)=>"#"+new Ue(n).lerp(new Ue(e),t).getHexString();var Gb=[{fieltro:"#4ea56c",claro:"#5bb479",borde:["#fbf4e4"],falda:"#d9b98a",arena:"#f0d49a",marca:"#fffaf0"},{fieltro:"#6a9a3e",claro:"#79a94b",borde:["#e23d80","#f2b632","#1fa6a0","#ee7032"],falda:"#b5673f",arena:"#e2b877",marca:"#fff6e0"},{fieltro:"#1f7f7c",claro:"#2a918c",borde:["#d9332f","#fbeed3"],falda:"#6d2a35",arena:"#d9b27a",marca:"#ffeec9"},{fieltro:"#3f9150",claro:"#4b9f5b",borde:["#d8c9a3","#c9b88f","#dfd2b0"],falda:"#a08c67",arena:"#dcb878",marca:"#fff6e0"},{fieltro:"#3b8fa8",claro:"#489cb4",borde:["#d8403c","#ffffff"],falda:"#8d5638",arena:"#ffffff",marca:"#ffffff"}];function Vb(n,e,t,i){let[s,r,o,a]=n.dentro.caja,l=.1,c=o-s+l*2,h=a-r+l*2,u=Math.min(110,2048/Math.max(c,h)),f=document.createElement("canvas");f.width=Math.ceil(c*u),f.height=Math.ceil(h*u);let d=f.getContext("2d"),p=fr(91+t*7),y=b=>(b-s+l)*u,x=b=>(b-r+l)*u,v=b=>{d.beginPath();for(let T of b)for(let P of T)P.forEach((w,_)=>_?d.lineTo(y(w[0]),x(w[1])):d.moveTo(y(w[0]),x(w[1]))),d.closePath()};if(n.madera){d.fillStyle="#c98f55",d.fillRect(0,0,f.width,f.height);for(let b=Math.floor(r)-1;b<a+1;b+=.34){d.fillStyle=["#c58a50","#d19a62","#bb8049","#cc9359"][Math.floor(p()*4)],d.fillRect(0,x(b),f.width,.34*u),d.fillStyle="rgba(70,38,16,.55)",d.fillRect(0,x(b),f.width,.028*u),d.strokeStyle="rgba(90,50,20,.16)",d.lineWidth=1;for(let T=0;T<5;T++){let P=x(b+.05+p()*.27);d.beginPath(),d.moveTo(0,P);for(let w=0;w<f.width;w+=40)d.lineTo(w,P+(p()-.5)*3);d.stroke()}}}else{d.fillStyle=i.fieltro,d.fillRect(0,0,f.width,f.height),d.save(),d.fillStyle=i.claro;let b=.8*u;d.translate(f.width/2,f.height/2),d.rotate(-.5);let T=f.width+f.height;for(let w=-T;w<T;w+=b*2)d.fillRect(w,-T,b,T*2);d.restore();let P=Math.min(42e3,f.width*f.height/45);for(let w=0;w<P;w++){d.fillStyle=p()<.5?"rgba(255,255,230,.07)":"rgba(0,30,20,.08)";let _=1+p()*2;d.fillRect(p()*f.width,p()*f.height,_,3-_*.6)}}if(n.tablas){let[b,T]=n.tablas;for(let P=b;P<T;P+=.3)d.fillStyle=["#c08a52","#cf9d64","#b57f49","#c79259"][Math.floor(p()*4)],d.fillRect(0,x(P),f.width,.3*u),d.fillStyle="rgba(50,28,12,.75)",d.fillRect(0,x(P),f.width,.045*u)}for(let b of e.zonas)if(b.t==="hielo"){v(b.multi),d.save(),d.clip(),d.fillStyle="#c9ecf7",d.fillRect(0,0,f.width,f.height);let[T,P,w,_]=b.dentro.caja;d.fillStyle="rgba(255,255,255,.5)";for(let M=0;M<12;M++){let C=y(T+p()*(w-T)),A=x(P+p()*(_-P)),D=(.5+p()*1.6)*u;d.beginPath(),d.moveTo(C,A),d.lineTo(C+D,A-D*.55),d.lineTo(C+D+.14*u,A-D*.5),d.lineTo(C+.1*u,A+.1*u),d.fill()}d.strokeStyle="rgba(70,140,175,.55)";for(let M=0;M<9;M++){let C=y(T+p()*(w-T)),A=x(P+p()*(_-P)),D=p()*6.28;d.lineWidth=(.012+p()*.02)*u,d.beginPath(),d.moveTo(C,A);for(let F=0;F<5;F++)D+=(p()-.5)*1.2,C+=Math.cos(D)*.4*u,A+=Math.sin(D)*.4*u,d.lineTo(C,A);d.stroke()}v(b.multi),d.strokeStyle="#ffffff",d.lineWidth=.18*u,d.stroke(),d.restore()}else if(b.t==="arena"){v(b.multi),d.save(),d.clip(),d.fillStyle=i.arena,d.fillRect(0,0,f.width,f.height);let[T,P,w,_]=b.dentro.caja;for(let M=0;M<1800;M++)d.fillStyle=["rgba(150,100,40,.25)","rgba(255,255,240,.4)","rgba(190,140,70,.25)"][M%3],d.fillRect(y(T+p()*(w-T)),x(P+p()*(_-P)),2,2);d.strokeStyle="rgba(160,110,50,.3)",d.lineWidth=.05*u;for(let M=0;M<6;M++){d.beginPath();let C=P+(_-P)*(M+.5)/6;for(let A=T;A<w;A+=.1)d.lineTo(y(A),x(C+Math.sin(A*5)*.05));d.stroke()}v(b.multi),d.strokeStyle="rgba(110,70,25,.55)",d.lineWidth=.16*u,d.stroke(),d.restore()}else if(b.t==="turbo"){let[T,P,w,_]=b.dentro.caja;d.save(),v(b.multi),d.clip(),d.fillStyle="#e8452c",d.fillRect(0,0,f.width,f.height),d.translate(y((T+w)/2),x((P+_)/2)),d.rotate(Math.atan2(b.d[0],-b.d[1])),d.strokeStyle="#ffe9b8",d.lineWidth=.13*u,d.lineJoin="miter";for(let M=-4;M<5;M++)d.beginPath(),d.moveTo(-.55*u,(M*.34+.28)*u),d.lineTo(0,M*.34*u),d.lineTo(.55*u,(M*.34+.28)*u),d.stroke();d.restore()}if(d.strokeStyle=d.fillStyle=i.marca,d.globalAlpha=.85,n.dentro(...e.tee)){d.lineWidth=.05*u;let b=y(e.tee[0]),T=x(e.tee[1]);d.strokeRect(b-.5*u,T-.34*u,u,.68*u),d.beginPath(),d.arc(b,T,.05*u,0,7),d.fill()}n.dentro(...e.copa)&&(d.globalAlpha=.5,d.lineWidth=.045*u,d.setLineDash([.16*u,.12*u]),d.beginPath(),d.arc(y(e.copa[0]),x(e.copa[1]),.78*u,0,7),d.stroke(),d.setLineDash([])),d.globalAlpha=1,d.lineJoin="round",v(n.multi);for(let b=0;b<9;b++)d.strokeStyle="rgba(8,24,30,.05)",d.lineWidth=(.08+b*.085)*u,d.stroke();let S=new Zn(f);return S.colorSpace=on,S.anisotropy=8,S.flipY=!1,{t:S,uv:(b,T)=>[y(b)/f.width,x(T)/f.height]}}function Hb(n,e,t,i){let r=n.dentro(...e.copa)&&Math.abs(n.h(...e.copa)-e.copaY)<.01?ao(oo(n.multi.map(p=>p.map(y=>[...y,y[0]])),Mt(e.copa[0],e.copa[1],Ls,30))):n.multi,o=[];for(let p of r){let y=[],x=[];p.forEach((S,b)=>{b&&x.push(y.length/2),S.forEach(T=>y.push(T[0],T[1]))});let v=Qf(y,x);for(let S=0;S<v.length;S+=3)o.push([0,1,2].map(b=>[y[v[S+b]*2],y[v[S+b]*2+1]]))}if(n.h.length){let y=(S,b)=>(S[0]-b[0])**2+(S[1]-b[1])**2,x=(S,b)=>[(S[0]+b[0])/2,(S[1]+b[1])/2],v=o;for(o=[];v.length;){let[S,b,T]=v.pop(),P=[y(S,b),y(b,T),y(T,S)],w=Math.max(...P);if(w<.3*.3)o.push([S,b,T]);else if(w===P[0]){let _=x(S,b);v.push([S,_,T],[_,b,T])}else if(w===P[1]){let _=x(b,T);v.push([S,b,_],[S,_,T])}else{let _=x(T,S);v.push([S,b,_],[_,b,T])}}}let{t:a,uv:l}=Vb(n,e,t,i),c=[],h=[],u=[];for(let p of o){let[y,x,v]=p,S=(x[0]-y[0])*(v[1]-y[1])-(x[1]-y[1])*(v[0]-y[0]);for(let b of S>0?[y,v,x]:p){let[T,P]=Sh(n,b[0],b[1]),w=Math.hypot(T,1,P);c.push(b[0],n.h(b[0],b[1]),b[1]),h.push(-T/w,1/w,-P/w),u.push(...l(b[0],b[1]))}}let f=new Lt;f.setAttribute("position",new $e(c,3)),f.setAttribute("normal",new $e(h,3)),f.setAttribute("uv",new $e(u,2));let d=new Ct(f,new ei({map:a}));return d.receiveShadow=!0,d.castShadow=!0,d}function w0(n,e,t,i,s){let r=[],o=[],a=new Ue,l=0;for(let h=0;h<e.length-(s?0:1);h++){let u=e[h],f=e[(h+1)%e.length],d=i(l);l+=Math.hypot(f.x-u.x,f.z-u.z);for(let p=0;p<t.length-1;p++){let y=(T,[P,w])=>[T.x+T.nx*P,w===null?T.base:T.y+w,T.z+T.nz*P],x=y(u,t[p]),v=y(f,t[p]),S=y(u,t[p+1]),b=y(f,t[p+1]);r.push(...x,...v,...S,...v,...b,...S),a.set(typeof d=="string"?d:d[p]);for(let T=0;T<6;T++)o.push(a.r,a.g,a.b)}}let c=new Lt;c.setAttribute("position",new $e(r,3)),c.setAttribute("color",new $e(o,3)),c.computeVertexNormals(),n.l.push(c)}function Wb(n){let e=n.paredes,t=[],i=null,s=(r,o,a,l)=>Math.abs(r-a)+Math.abs(o-l)<1e-6;for(let r of e)i&&s(i[i.length-1][0],i[i.length-1][1],r[0],r[1])?i.push([r[2],r[3]]):(i=[[r[0],r[1]],[r[2],r[3]]],t.push(i));return t.map(r=>{let o=r[r.length-1],a=r.length>3&&s(o[0],o[1],r[0][0],r[0][1]);return a&&r.pop(),{l:r,cer:a}})}function E0(n,e,t,i,s){let r=[];for(let p=0;p<e.length-(t?0:1);p++){let y=e[p],x=e[(p+1)%e.length],v=Math.max(1,Math.ceil(Math.hypot(x[0]-y[0],x[1]-y[1])/i));for(let S=0;S<v;S++)r.push([y[0]+(x[0]-y[0])*S/v,y[1]+(x[1]-y[1])*S/v])}t||r.push(e[e.length-1]);let o=r.length,a=(p,y)=>{let x=Math.hypot(y[0]-p[0],y[1]-p[1])||1;return[(y[1]-p[1])/x,-(y[0]-p[0])/x]},l=Math.floor(o/3),c=a(r[l],r[l+1]),h=(r[l][0]+r[l+1][0])/2,u=(r[l][1]+r[l+1][1])/2,f=n.dentro(h+c[0]*.02,u+c[1]*.02)?-1:1,d=r.map((p,y)=>{let x=y||t?a(r[(y-1+o)%o],p):null,v=y<o-1||t?a(p,r[(y+1)%o]):null,S=x||v,b=v||x,T=S[0]+b[0],P=S[1]+b[1],w=Math.hypot(T,P)||1;T/=w,P/=w;let _=Math.max(.55,T*S[0]+P*S[1]);return{x:p[0],z:p[1],nx:T/_*f,nz:P/_*f,y:n.h(p[0],p[1]),base:s}});return f>0?d:d.reverse()}function A0(n,e){let t=new $t,i=Gb[n.mundo],s=new Et,r=[];n.pisos.forEach((c,h)=>{t.add(Hb(c,n,h,i));let u=i.borde,f=c.alto,d=n.postes||n.agua?null:e;for(let{l:p,cer:y}of Wb(c)){let x=E0(c,p,y,c.h.length?.3:1,e),v=[[0,-.12],[0,f-.05],[.05,f],[.2,f],[.25,f-.05],[.25,n.postes||n.agua?-.24:null]],S=u.length;if(w0(s,x,v,b=>S===1?u[0]:u[Math.floor(b/1.01)%S],y),n.mundo===2)for(let b=0;b<x.length;b+=c.h.length?2:1)r.push([x[b].x+x[b].nx*.125,x[b].y+f+.05,x[b].z+x[b].nz*.125])}for(let p of c.multi)for(let y of p){let x=E0(c,y,!0,c.h.length?.3:2,e);w0(s,x,[[0,-.005],[0,n.postes||n.agua?-.24:null]].reverse().map(v=>v).reverse(),()=>c.madera?"#8a5a30":i.falda,!0)}if(n.postes||n.agua){let p=n.ruta;for(let y=1;y<p.length;y++){let x=Math.hypot(p[y][0]-p[y-1][0],p[y][1]-p[y-1][1]),v=Math.ceil(x/1.5);for(let S=0;S<v;S++){let b=S/v,T=p[y-1][0]+(p[y][0]-p[y-1][0])*b,P=p[y-1][1]+(p[y][1]-p[y-1][1])*b,w=-(p[y][1]-p[y-1][1])/x,_=(p[y][0]-p[y-1][0])/x;for(let M of[-.85,.85]){let C=T+w*M,A=P+_*M;if(c.dentro(C,A)){let D=c.h(C,A);s.cil(n.mundo===2?"#fbeed3":"#7d5530",C,e-1,A,.09,.08,D-e+.9,8)}}}}}});let o=n.copaY,a=new Ct(new wt(Ls,Ls,.5,30,1,!0),new tn({color:"#0c1a18",side:dn}));a.position.set(n.copa[0],o-.25,n.copa[1]),t.add(a),s.geo(new yi(0,Ls,30),"#050d0c",n.copa[0],o-.45,n.copa[1],-Math.PI/2),s.geo(new Nt(Ls+.012,.022,8,36),"#ffffff",n.copa[0],o,n.copa[1],Math.PI/2);let l=s.malla(td);return t.add(l),t.userData.focos=r,t}function C0(n,e,t){let i=new $t,s=new Et;s.cil("#fffdf5",0,-.4,0,.028,.022,2.6,8),s.bola(e,0,2.24,0,.06),i.add(s.malla(td));let r=document.createElement("canvas");r.width=256,r.height=160;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,256,160),o.fillStyle="#fff8e8",o.font="112px Shrikhand",o.textAlign="center",o.textBaseline="middle",o.fillText(n,112,86);let a=new Zn(r);a.colorSpace=on,t&&(a.wrapS=Ms,a.repeat.x=-1);let l=new Fn(.95,.56,12,4);l.translate(.475,0,0);let c=l.attributes.position;for(let f=0;f<c.count;f++){let d=c.getX(f)/.95;c.setY(f,c.getY(f)*(1-d*.35))}let h=c.array.slice(),u=new Ct(l,new ei({map:a,side:pn}));return u.position.y=1.9,u.castShadow=!0,i.add(u),i.userData.mover=f=>{for(let d=0;d<c.count;d++)c.setZ(d,Math.sin(h[d*3]*6-f*6)*.09*h[d*3]);c.needsUpdate=!0},i}var sd=[{arriba:"#3aa6dc",abajo:"#c9eef0",niebla:"#bfe9ea",sol:"#fff1d6",ps:3.1,hc:"#d9f3ff",hs:"#e8c991",ph:1.55,dir:[7,13,6],lejos:[34,85]},{arriba:"#5a78b8",abajo:"#ffc48a",niebla:"#f7bd8c",sol:"#ffd9a8",ps:2.9,hc:"#dfe4ff",hs:"#dba27c",ph:1.7,dir:[-10,9,5],lejos:[32,80]},{arriba:"#0c1636",abajo:"#3d5583",niebla:"#1a2b52",sol:"#ffe2b0",ps:2.5,hc:"#b9c8f0",hs:"#b57a5a",ph:1.6,dir:[5,13,7],lejos:[36,90]},{arriba:"#4fa8b8",abajo:"#e6efb0",niebla:"#b9d9a4",sol:"#fff0c2",ps:3.2,hc:"#e4f7d8",hs:"#7f9a4e",ph:1.6,dir:[-6,13,6],lejos:[26,74]},{arriba:"#4d86c6",abajo:"#f8d9d6",niebla:"#d9e3f0",sol:"#fff0dc",ps:2.5,hc:"#e6f0ff",hs:"#9db4d8",ph:1.75,dir:[8,11,7],lejos:[32,84]}];function N0(n){let e=sd[n],t=new Qn(110,24,14),i=new Vn({side:dn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ue(e.arriba)},b:{value:new Ue(e.abajo)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.55,p.y)),1.);
#include <colorspace_fragment>
}`}),s=new Ct(t,i);return s.frustumCulled=!1,s.renderOrder=-10,s}function Lh(n,e,t,i,s,r,o,a,l,c){let u=[],f=[],d=new Ue(a),p=new Ue(l),y=[];for(let T=0;T<=6;T++){let P=T/6,w=o*Math.sin(Math.PI*Math.min(1,.12+P*.9));y.push([P*r*(1-.25*P*c),.35*Math.sin(P*2.2)*r*.4-c*P*P*r*.55,w])}let x=Math.cos(s),v=Math.sin(s),S=(T,P,w)=>u.push(e+T*x-w*v,t+P,i+T*v+w*x);for(let T=0;T<6;T++)for(let P of[-1,1]){let[w,_,M]=y[T],[C,A,D]=y[T+1],F=P>0?d:p;S(w,_,0),S(C,A,0),S(w,_-M*.5,M*P),S(C,A,0),S(C,A-D*.5,D*P),S(w,_-M*.5,M*P);for(let z=0;z<6;z++)f.push(F.r,F.g,F.b)}let b=new Lt;b.setAttribute("position",new $e(u,3)),b.setAttribute("color",new $e(f,3)),b.computeVertexNormals(),b.applyMatrix4(n.base),n.l.push(b)}function Xb(n,e,t,i,s,r,o=1){let a=(3.6+r()*1.8)*o,l=.5+r()*.7,c=r()*6.28,h=t,u=s-.1,f=i,d=9;for(let y=0;y<d;y++){let x=(y+1)/d,v=t+Math.cos(c)*l*x*x*1.5,S=i+Math.sin(c)*l*x*x*1.5,b=s+a*x,T=Math.hypot(v-h,b-u,S-f),P=new wt(.1*o*(1.35-x*.6),.115*o*(1.5-x*.6),T*1.03,8);P.translate(0,T/2,0),P.applyQuaternion(new Qt().setFromUnitVectors(new W(0,1,0),new W(v-h,b-u,S-f).normalize())),P.translate(h,u,f),n.geo(P,y%2?"#a87a4c":"#96693e"),h=v,u=b,f=S}for(let y=0;y<3;y++)n.bola("#6b4425",h+Math.cos(y*2.1)*.16,u-.1,f+Math.sin(y*2.1)*.16,.12*o,1.1);let p=10;for(let y=0;y<p;y++)Lh(e,h,u,f,y/p*6.283+r()*.3,(1.9+r()*.5)*o,.33*o,"#3f9a4f","#2f8246",.75+y%2*.5)}function fo(n,e,t,i,s,r,o="#9c9a94"){let a=new fa(s,1),l=a.attributes.position,c=new Map;for(let h=0;h<l.count;h++){let u=[l.getX(h),l.getY(h),l.getZ(h)].map(d=>d.toFixed(2)).join();c.has(u)||c.set(u,.82+r()*.3);let f=c.get(u);l.setXYZ(h,l.getX(h)*f,l.getY(h)*f*.8,l.getZ(h)*f)}a.computeVertexNormals(),n.geo(a,o,e,t,i)}function qb(n,e,t,i,s,r,o){n.en(e,t,i,o,1,a=>{a.cil("#fff8ea",0,0,0,.035,.035,2.1,8);let l=10;for(let c=0;c<l;c++){let h=new mt(1.15,.5,3,1,!0,c/l*6.2832,6.2832/l);a.geo(h,c%2?s:r,0,2.05,0);let u=new mt(1.14,.48,3,1,!0,c/l*6.2832,6.2832/l);u.scale(1,1,1);let f=u.index.array;for(let d=0;d<f.length;d+=3)[f[d],f[d+1]]=[f[d+1],f[d]];u.computeVertexNormals(),a.geo(u,dr(c%2?s:r,"#5a3a2a",.35),0,2.03,0)}a.bola("#fff8ea",0,2.32,0,.06)},.14)}var jb=(n,e,t,i,s,r,o)=>n.en(e,t,i,s,1,a=>{for(let l=0;l<6;l++)a.caja(l%2?r:o,0,0,-.75+l*.3,.85,.035,.3)});function Yb(n,e,t,i,s,r){n.en(e,t,i,s,1,o=>{let a=new Gn;a.moveTo(-1.5,.55),a.lineTo(1.7,.7),a.quadraticCurveTo(1.2,-.1,.7,-.2),a.lineTo(-1.2,-.2),a.closePath();let l=new Ts(a,{depth:.8,bevelEnabled:!0,bevelSize:.12,bevelThickness:.16,bevelSegments:2});l.translate(0,0,-.4),o.geo(l,r),o.caja("#fff8ea",0,.6,0,2.6,.07,1.02),o.caja("#f7d9a0",-.5,.66,0,.9,.6,.66),o.caja("#3b7ea1",-.5,.9,0,.92,.22,.68),o.caja("#d9432f",-.5,1.26,0,1.1,.08,.84),o.cil("#7d5530",.5,.6,0,.04,.03,2.2,6)})}var R0=["#e2467f","#f0a93a","#2a9d97","#e8693a","#4a78c0","#f4e2bd","#8f5bb0","#d94f3d"];function P0(n,e,t,i,s,r,o,a){let l=2.4+o()*1.4,c=2.3+o()*1.7,h=2.2,u=R0[Math.floor(o()*R0.length)],f=dr(u,"#ffffff",.75),d=dr(u,"#4a1a20",.45);n.en(t,i,s,r,1,p=>{p.caja(u,0,0,0,l,c,h),p.caja(d,0,0,.02,l+.04,.42,h+.02),p.caja(f,0,c-.12,0,l+.16,.16,h+.16);let y=Math.floor(o()*3);if(y===0)for(let v=0;v<5;v++)p.caja(u,-l/2+.25+v*(l-.5)/4,c,h/2-.1,.28,.26,.2);else if(y===1)for(let v=0;v<Math.floor(l/.22);v++)p.cil("#b9552f",-l/2+.1+v*.22,c-.14,h/2+.2,.1,.1,.7,6,1.1);else p.caja(u,0,c,h/2-.1,l*.5,.35,.2),p.bola(f,0,c+.45,h/2-.1,.13);let x=(o()-.5)*(l-1.6);p.caja(f,x,0,h/2,.86,1.52,.08),p.caja(dr("#6b3a1f",u,.2),x,0,h/2+.03,.66,1.4,.08),p.bola("#f2c14e",x+.22,.7,h/2+.09,.04);for(let v of[-1,1]){let S=x+v*1.05;if(!(Math.abs(S)>l/2-.35)){p.caja(f,S,.8,h/2,.66,.92,.07),(e||p).caja(e?"#ffdd8a":"#27405a",S,.88,h/2+.02,.5,.74,.07);for(let b=-1;b<2;b++)p.caja("#2a211d",S+b*.16,.84,h/2+.08,.025,.82,.025);p.caja("#b9552f",S,.68,h/2+.1,.66,.12,.2);for(let b=0;b<4;b++)p.bola(["#e23d5f","#ff8fb0","#4d9148","#f5c242"][b],S-.22+b*.15,.85,h/2+.12,.09)}}})}function $b(n,e,t,i,s){n.en(e,t,i,s,1,r=>{let o="#f3d9a4",a="#fff7e4",l="#c4553a";r.caja(o,0,0,-1.6,4,4,5),r.caja(o,0,0,1,3,4.6,.6),r.caja(a,0,4.5,1,3.2,.18,.75);let c=new wt(1.1,1.1,.5,20,1,!1,-Math.PI/2,Math.PI);r.geo(c,o,0,4.6,1,Math.PI/2,0,0),r.caja(a,0,0,1.3,1.5,2.3,.1),r.caja("#6b3a1f",0,0,1.34,1.15,2.05,.1),r.cil("#4a78c0",0,3.4,1.28,.5,.5,.1,18,Math.PI/2);for(let h of[-1,1]){r.caja(o,h*2.2,0,.8,1.4,5,1.4),r.caja(a,h*2.2,5,.8,1.6,.16,1.6),r.caja(l,h*2.2,5.16,.8,1.15,1.25,1.15);for(let u of[0,1])r.caja("#3a2430",h*2.2,5.35,.8,u?.5:1.2,.8,u?1.2:.5);r.caja(a,h*2.2,6.4,.8,1.35,.14,1.35),r.bola("#e9a23b",h*2.2,6.52,.8,.58,1.1),r.cil(a,h*2.2,7.1,.8,.03,.03,.55,6),r.caja(a,h*2.2,7.4,.8,.3,.06,.06)}r.bola("#2a9d97",0,4,-2.4,1.5,.95),r.cil(a,0,5.3,-2.4,.25,.2,.5,10),r.bola("#e9a23b",0,5.9,-2.4,.22)})}function Jb(n,e,t,i,s,r=1){n.en(e,t,i,s()*6,r,o=>{let a="#4c8a55";o.cil(a,0,0,0,.2,.19,1.7,9),o.bola(a,0,1.7,0,.19);for(let[l,c]of[[1,.7],[-1,1]])o.cil(a,l*.18,c,0,.12,.12,.42,8,0,-l*1.57),o.bola(a,l*.5,c+.2,0,.13),o.cil(a,l*.5,c+.2,0,.125,.12,.6,8),o.bola(a,l*.5,c+.8,0,.12);o.bola("#ff6f91",0,1.9,0,.09)})}function I0(n,e,t,i,s,r=1){for(let o=0;o<13;o++)Lh(n,e,t,i,o*2.4,(.7+o%3*.18)*r,.13*r,"#6fae95","#589a83",-.5-o%4*.32)}function Zb(n,e,t,i,s,r){n.cil("#6e4a34",e,t,i,.2,.12,1.8,8);for(let o=0;o<9;o++){let a=s()*6.28,l=s()*.95;n.bola(r[o%r.length],e+Math.cos(a)*l,t+1.9+s()*1.1,i+Math.sin(a)*l,.55+s()*.3,.85,1,1,9)}}function Kb(n,e,t,i,s){n.cil("#b9552f",e,t,i,.16,.24,.36,12),n.cil("#d06a40",e,t+.32,i,.27,.27,.08,12);for(let r=0;r<6;r++)n.bola(["#4d9148","#e23d5f","#5da354","#ff9db8","#f5c242","#4d9148"][r],e+(s()-.5)*.34,t+.48+s()*.16,i+(s()-.5)*.34,.11,1,1,1,7)}function Qb(n,e,t,i,s,r,o=9){let a=u=>[t[0]+(i[0]-t[0])*u,s-Math.sin(u*Math.PI)*.55,t[1]+(i[1]-t[1])*u],l=Math.hypot(i[0]-t[0],i[1]-t[1]),c=(i[0]-t[0])/l,h=(i[1]-t[1])/l;for(let u of[t,i])e.cil("#6e4a34",u[0],-.5,u[1],.07,.06,s+.6,8),e.bola("#f2c14e",u[0],s+.15,u[1],.11);for(let u=0;u<20;u++){let f=a(u/20),d=a((u+1)/20),p=new wt(.012,.012,Math.hypot(d[0]-f[0],d[1]-f[1],d[2]-f[2]),4);p.applyQuaternion(new Qt().setFromUnitVectors(new W(0,1,0),new W(d[0]-f[0],d[1]-f[1],d[2]-f[2]).normalize())),p.translate((f[0]+d[0])/2,(f[1]+d[1])/2,(f[2]+d[2])/2),e.geo(p,"#fff3d9")}for(let u=0;u<o;u++){let f=a((u+.5)/o),d=l/o*.43,p=.62,y=new Gn;y.moveTo(-d,0),y.lineTo(d,0),y.lineTo(d,-p);let x=4;for(let b=0;b<x;b++){let T=d-b*2*d/x;y.quadraticCurveTo(T-d/x,-p-.16,T-2*d/x,-p)}y.lineTo(-d,0);let v=(b,T,P)=>{let w=new Qs;w.moveTo(b,T+P*1.3),w.lineTo(b+P,T),w.lineTo(b,T-P*1.3),w.lineTo(b-P,T),y.holes.push(w)};v(0,-p*.48,d*.3);for(let b of[-1,1])for(let T of[.24,.74])v(b*d*.58,-p*T,d*.15);let S=new ws(y,3);S.rotateY(-Math.atan2(h,c)),n.geo(S,r[u%r.length],f[0],f[1],f[2])}}function eS(n,e,t,i,s,r,o,a,l=1){n.en(t,i,s,r,l,c=>{for(let u=0;u<12;u++){let f=u%2?o:a,d=u/12*6.2832,p=6.2832/12;c.geo(new wt(1.7,1.7,1.7,2,1,!0,d,p),f,0,.85,0),c.geo(new mt(2,1.5,2,1,!0,d,p),f,0,2.45,0),c.geo(new wt(2,1.98,.24,2,1,!0,d,p),u%2?a:o,0,1.6,0)}c.cil("#fbeed3",0,3.1,0,.04,.03,.7,6),c.geo(new mt(.16,.5,4),o,.22,3.68,0,0,0,-1.57),c.caja("#24172e",0,0,1.62,.9,1.3,.2)})}function tS(n,e,t,i,s,r,o,a,l){n.en(t,i,s,r,1,c=>{c.caja("#8a4a2f",0,0,0,2.2,.85,.9);for(let h=0;h<8;h++)c.caja(h%2?o:a,-.963+h*.275,.05,.46,.275,.75,.03);c.caja("#fbeed3",0,.85,0,2.35,.08,1.05);for(let h of[-1,1])c.cil("#fbeed3",h*1.05,.85,.35,.04,.04,1.35,6);c.caja("#5d2c3b",0,.85,-.42,2.2,1.4,.08);for(let h=0;h<8;h++)c.caja(h%2?o:a,-1.05+h*.3,2.12,.1,.3,.06,1.35,0,.28);for(let h=0;h<6;h++)c.bola(["#ffb3c7","#9adbe0","#ffd98a"][h%3],-.85+h*.34,1.15+h%2*.1,-.1,.17,1.15)})}function L0(n,e,t,i,s,r=1){n.en(e,t,i,s()*6,r,o=>{o.cil("#8a6f55",0,0,0,.42,.24,4.2,9);for(let l=0;l<5;l++){let c=l*1.257;o.geo(new mt(.2,1.6,4),"#7b6149",Math.cos(c)*.38,.7,Math.sin(c)*.38,Math.sin(c)*-.28,0,Math.cos(c)*.28)}let a=["#2f7d43","#3c8f4b","#27693a","#4f9f4a"];for(let l=0;l<11;l++){let c=s()*6.28,h=.3+s()*1.5;o.bola(a[l%4],Math.cos(c)*h,4+s()*1.3,Math.sin(c)*h,.8+s()*.5,.62,1,1,9)}for(let l=0;l<6;l++){let c=s()*6.28,h=1+s();o.cil("#4d8a3a",Math.cos(c)*h,2.3+s()*.8,Math.sin(c)*h,.025,.025,1.8,4)}})}function nS(n,e,t,i,s,r=1){for(let a=0;a<9;a++)Lh(n,e,t,i,a/9*6.283+s()*.3,(.85+s()*.3)*r,.16*r,"#4aa153","#368a45",.25+a%2*.5)}function D0(n,e,t,i,s,r=1){for(let o=0;o<7;o++)Lh(n,e,t+.1,i,o*2.4,(1.5+s()*.5)*r,.34*r,"#6cb84f","#58a445",-.35-o%3*.3)}function iS(n,e,t,i,s,r){D0(e,t,i,s,r,.5);for(let o=0;o<4;o++)n.geo(new mt(.08,.34,5),o%2?"#f2a52e":"#dd3b36",t+(o%2?.1:-.1),i+.6+o*.15,s,0,0,o%2?-1:1)}function sS(n,e,t,i,s,r=1){n.en(e,t,i,s,r,o=>{let a=["#cbbb92","#bfae84","#d3c49d"];for(let l=0;l<7;l++){let c=9-l*1.05;o.caja(a[l%3],0,l*.8,0,c,.8,c),o.caja("#a89a72",0,l*.8+.7,0,c+.12,.1,c+.12)}for(let l=0;l<19;l++)o.caja(l%2?"#dccfaa":"#d0c199",0,l*.295,4.72-l*.197,2,.3,.5);for(let l of[-1,1])for(let c=0;c<7;c++)o.caja("#b3a379",l*1.15,c*.8,4.55-c*.525,.32,.86,.6);o.caja("#d3c49d",0,5.6,0,2.5,1.5,2.1),o.caja("#2f2a22",0,5.6,1.04,.8,1.05,.06),o.caja("#b8452f",0,6.72,1.04,2.52,.22,.06),o.caja("#cbbb92",0,7.1,0,2.8,.2,2.4),o.caja("#bfae84",0,7.3,0,1.9,.95,.4);for(let l=0;l<4;l++)o.caja("#5c9a49",-3+l*1.9,.78*(1+l%3),4.2-l*.4,.7,.12,.5)})}function rS(n,e,t,i,s){n.en(e,t,i,s,1,r=>{r.caja("#a9a08a",0,0,0,1.3,1.25,1.1),r.bola("#a9a08a",0,1.2,0,.68,.75,1,.85),r.caja("#958c76",0,1.12,.08,1.42,.24,1.12),r.caja("#b8ae96",0,.5,.56,.26,.42,.2),r.caja("#8a816b",0,.26,.56,.62,.14,.12);for(let o of[-1,1])r.caja("#8a816b",o*.34,.78,.55,.32,.16,.08),r.caja("#b8ae96",o*.68,.5,0,.16,.5,.3);r.bola("#6aa050",.4,1.55,-.1,.3,.3)})}function id(n,e,t,i,s,r=1,o=null){if(n.en(e,t,i,s()*6,r,a=>{a.cil("#6e4a34",0,0,0,.17,.14,.7,7);for(let l=0;l<4;l++){let c=1.12-l*.24,h=.5+l*.62;a.geo(new mt(c,1.05,9),l%2?"#2f7d63":"#286e58",0,h+.5,0),a.geo(new mt(c*.7,.6,9),"#f5fbff",0,h+.76,0)}}),o){for(let c=0;c<26;c++){let h=c/26,u=c*1.1,f=(1.05-h*.85)*r;o.bola(["#ff5a4e","#ffd257","#5fd0ff","#8dea8a"][c%4],e+Math.cos(u)*f,t+(.75+h*2.3)*r,i+Math.sin(u)*f,.085*r,1,1,1,7)}let a=new Gn;for(let c=0;c<10;c++){let h=c*Math.PI/5,u=c%2?.13:.3;a[c?"lineTo":"moveTo"](Math.sin(h)*u*r,Math.cos(h)*u*r)}let l=new Ts(a,{depth:.08,bevelEnabled:!1});o.geo(l,"#ffe27a",e,t+3.6*r,i)}}function U0(n,e,t,i,s,r="#d8403c"){n.en(e,t,i,s,1,o=>{o.bola("#fbfdff",0,.36,0,.42,.92,1,1,16),o.bola("#fbfdff",0,.92,0,.28,1,1,1,14),o.geo(new mt(.055,.3,8),"#ef7f2e",0,.93,.38,1.5708);for(let a of[-1,1])o.bola("#23222c",a*.1,1.02,.24,.035),o.cil("#6e4a34",a*.36,.5,0,.022,.015,.5,5,0,-a*1);for(let a=0;a<3;a++)o.bola("#23222c",0,.28+a*.16,.41-a*.02,.032);o.geo(new Nt(.25,.07,8,18),r,0,.72,0,1.5708),o.caja(r,.14,.42,.3,.12,.32,.05),o.cil("#2c2a38",0,1.14,0,.27,.27,.05,16),o.cil("#2c2a38",0,1.18,0,.19,.18,.3,16),o.cil(r,0,1.2,0,.195,.195,.08,16)})}function oS(n,e,t,i,s,r,o){let a=["#9b5a34","#8a4c2d","#a8653b"][Math.floor(o()*3)];n.en(t,i,s,r,.95+o()*.25,l=>{for(let u=0;u<6;u++)l.geo(new wt(.19,.19,3.1,8),u%2?a:dr(a,"#ffffff",.1),0,.2+u*.35,1.05,0,0,1.5708);l.caja(a,0,0,0,3,2.15,2.1);let c=new Gn;c.moveTo(-1.5,0),c.lineTo(1.5,0),c.lineTo(0,1.5),c.closePath();let h=new Ts(c,{depth:2.1,bevelEnabled:!1});h.translate(0,0,-1.05),l.geo(h,dr(a,"#ffffff",.1),0,2.15,0);for(let u of[-1,1])l.geo(new Cn(2.6,.12,3),"#6b3b26",u*.93,2.72,0,0,0,-u*.785),l.geo(new Cn(2.55,.22,2.95),"#f7fbff",u*1,2.86,0,0,0,-u*.785);l.caja("#d8403c",0,0,1.2,.74,1.4,.1),l.caja("#fff",0,1.42,1.2,.9,.1,.16),l.geo(new Nt(.17,.06,8,16),"#2f7d4d",0,1,1.28),l.caja("#8d8a92",.9,2.6,-.4,.42,1.6,.42),l.caja("#f7fbff",.9,4.2,-.4,.5,.12,.5)}),e.en(t,i,s,r,1,l=>{for(let c of[-1,1])l.caja("#ffd98a",c*1,.8,1.26,.55,.6,.06)})}function O0(n,e){let t=new $t,i=new Et,s=new Et,r=new Et,o=fr(n.num*977+5),a=-.5,l=[],c=n.mundo,h=[];n.pisos.forEach(w=>w.multi.forEach(_=>_.forEach(M=>M.forEach((C,A)=>{let D=M[(A+1)%M.length];h.push([C[0],C[1],D[0],D[1]])}))));let u=(w,_)=>{if(n.pisos.some(C=>C.dentro(w,_)))return 0;let M=1e9;for(let C of h){let A=C[2]-C[0],D=C[3]-C[1],F=Math.max(0,Math.min(1,((w-C[0])*A+(_-C[1])*D)/(A*A+D*D||1)));M=Math.min(M,(w-C[0]-A*F)**2+(_-C[1]-D*F)**2)}for(let C of n.rieles)if(C.pts)for(let A of C.pts)M=Math.min(M,(w-A[0])**2+(_-A[2])**2);return Math.sqrt(M)},f=n.pisos.reduce((w,_)=>{let M=_.dentro.caja;return[Math.min(w[0],M[0]),Math.min(w[1],M[1]),Math.max(w[2],M[2]),Math.max(w[3],M[3])]},[1e9,1e9,-1e9,-1e9]),d=(f[0]+f[2])/2,p=(f[1]+f[3])/2,y=(f[2]-f[0])/2,x=(f[3]-f[1])/2,v=[],S=(w,_,M,C)=>{for(let A=0;A<90;A++){let D=d+(o()-.5)*2*(y+_),F=p+(o()-.5)*2*(x+_),z=u(D,F);if(!(z<w||z>_||F>n.tee[1]+1&&Math.abs(D-n.tee[0])<2.6&&w>1.2)&&!(C&&!C(D,F))&&!v.some(J=>Math.hypot(J[0]-D,J[1]-F)<M+J[2]))return v.push([D,F,M]),[D,F]}return null},b=w=>l.push(w);if(c===0){let M=document.createElement("canvas");M.width=M.height=1024;let C=M.getContext("2d"),A=O=>(O-d+90/2)/90*1024,D=O=>(O-p+90/2)/90*1024;C.fillStyle="#000",C.fillRect(0,0,1024,1024);let F=[];if(n.agua)F.push([n.tee[0],n.tee[1]+1.6,3.4],[n.copa[0]+.6,n.copa[1]-2.6,4]),n.num===6?F.push([-3.8,-2.5,2.6]):F.push([-4.5,-9.5,2.6]);else for(let O=0;O<n.ruta.length*3;O++){let G=O/(n.ruta.length*3-1)*(n.ruta.length-1),le=Math.min(n.ruta.length-2,Math.floor(G)),ue=G-le;F.push([n.ruta[le][0]*(1-ue)+n.ruta[le+1][0]*ue+(o()-.5)*1.5,n.ruta[le][1]*(1-ue)+n.ruta[le+1][1]*ue+(o()-.5),5+o()*1.6])}n.agua||F.push([d,p,Math.min(y,x)+4.2]);let z=(O,G)=>{C.beginPath();for(let[le,ue,_e]of F){C.moveTo(A(le+_e+G),D(ue));for(let ee=1;ee<=40;ee++){let me=ee/40*6.2832,Ee=_e+G+Math.sin(me*3+le)*.28+Math.sin(me*5+ue)*.16;C.lineTo(A(le+Math.cos(me)*Ee),D(ue+Math.sin(me)*Ee))}}C.fill()};for(let O=30;O>=0;O--){let G=Math.round(255*(1-O/31));C.fillStyle=`rgb(${G},${G},${G})`,z(0,O*.26)}let J=new Zn(M);J.flipY=!1;let Q=new Ct(new Fn(90*2.4,90*2.4,1,1).rotateX(-Math.PI/2),new Vn({fog:!0,uniforms:ch.merge([Pe.fog,{m:{value:null},t:{value:0},c:{value:new xe(d,p)}}]),vertexShader:`varying vec2 w;
#include <fog_pars_vertex>
void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D m;uniform float t;uniform vec2 c;varying vec2 w;
#include <fog_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){vec2 u=(w-c)/${90 .toFixed(1)}+.5;float o=n(w*.7+t*.25)*.6+n(w*1.9-t*.3)*.4;float d=texture2D(m,clamp(u,.001,.999)+(o-.5)*.006).r;
      vec3 k=mix(vec3(.012,.30,.47),vec3(.03,.52,.60),smoothstep(0.,.5,d));k=mix(k,vec3(.22,.78,.74),smoothstep(.45,.86,d));
      float r=smoothstep(.60,.64,n(vec2(w.x*.9+t*.22,w.y*2.4+o*1.6-t*.1)))*.17;k+=r*vec3(.5,.8,.8);
      float f=d*9.-t*.32+o*1.1;float e=smoothstep(.80,.95,fract(f))*smoothstep(.52,.9,d);k=mix(k,vec3(.93,1.,.97),e*.75);
      k=mix(k,vec3(.95,1.,.98),smoothstep(.93,.975,d+o*.03)*.85);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}`}));Q.material.uniforms.m.value=J,Q.position.y=-.72,t.add(Q),b(O=>Q.material.uniforms.t.value=O);for(let[O,G,le]of F){let ue=new wt(1,1.13,.5,40,1),_e=ue.attributes.position;for(let ee=0;ee<_e.count;ee++){let me=Math.atan2(_e.getZ(ee),_e.getX(ee)),Ee=Math.hypot(_e.getX(ee),_e.getZ(ee));if(Ee>.5){let We=(le+Math.sin(me*3+O)*.28+Math.sin(me*5+G)*.16)*Ee;_e.setX(ee,Math.cos(me)*We),_e.setZ(ee,Math.sin(me)*We)}}ue.computeVertexNormals(),i.geo(ue,"#f3d9a2",O,-.75-o()*.004,G)}let $=(O,G)=>F.some(le=>Math.hypot(le[0]-O,le[1]-G)<le[2]-.5),U=(O,G)=>!F.some(le=>Math.hypot(le[0]-O,le[1]-G)<le[2]+1.2);for(let O=0;O<9;O++){let G=S(2,6,1.1,$);G&&Xb(i,s,G[0],G[1],a,o,.85+o()*.3)}let Y=[["#e8493a","#fff6e4"],["#f2b632","#fff6e4"],["#2a7fb8","#fff6e4"]];for(let O=0;O<3;O++){let G=S(1.9,5,1.2,$);G&&(qb(i,G[0],a,G[1],...Y[O],o()*6),jb(i,G[0]+.7,a+.02,G[1]+.5,o()*3,Y[(O+1)%3][0],"#fff6e4"))}for(let O=0;O<12;O++){let G=S(.6,6,.5,$);G&&fo(i,G[0],a+.05,G[1],.16+o()*.3,o,o()<.5?"#a9a59b":"#c0b7a4")}for(let O=0;O<10;O++){let G=S(.6,5,.4,$);G&&I0(s,G[0],a,G[1],o,.45+o()*.4)}for(let O=0;O<6;O++){let G=S(.5,4,.4,$);if(G){let le=["#f28a6a","#ffd0b0","#ef6f7d"][O%3];for(let ue=0;ue<5;ue++)i.geo(new mt(.055,.2,5),le,G[0]+Math.cos(ue*1.257)*.1,a+.04,G[1]+Math.sin(ue*1.257)*.1,1.57,0,-ue*1.257+1.57);i.bola(le,G[0],a+.04,G[1],.07,.6)}}[["#d9432f",0],["#2a7fb8",2]].forEach(([O,G],le)=>{let ue=S(5,14,3,U);if(!ue)return;let _e=new Et;Yb(_e,0,0,0,0,O);let ee=_e.malla();ee.position.set(ue[0],-.65,ue[1]),ee.rotation.y=o()*6,t.add(ee),b(me=>{ee.position.y=-.62+Math.sin(me*1.1+G)*.06,ee.rotation.z=Math.sin(me*.9+G)*.05})});for(let O=0;O<5;O++){let G=O*1.3+3.6,le=48+o()*14;i.bola(O%2?"#5f9f86":"#77af95",d+Math.cos(G)*le,-2,p-Math.abs(Math.sin(G))*le,8+o()*5,.55,1.5,1,14)}for(let O=0;O<6;O++)P(d+(o()-.5)*90,16+o()*8,p-40-o()*25,"#ffffff");if(n.num===6){let O=new Et,G="#4f86a8";for(let le=0;le<9;le++){let ue=le/8,_e=(ue-.5)*1.5;O.bola(G,Math.sin(_e)*1.1,Math.cos(_e)*1.1-1.1,0,.3*Math.sin(.35+ue*2.35),1,1.3,1,12)}O.bola("#dfeef2",.1,-.14,0,.2,.6,2.2),O.geo(new mt(.06,.3,8),G,.98,-.5,0,0,0,-2.3),O.geo(new mt(.13,.4,4),G,-.1,.3,0,0,0,.5,1,1,.35);for(let le of[-1,1])O.geo(new mt(.1,.4,4),G,-.92,-.5,le*.16,le*1.2,0,1);for(let le of[-1,1])O.bola("#142530",.72,-.16,le*.2,.035);for(let[le,ue]of[[3.4,0],[-3.4,1.4]]){let _e=O.l.length?O.malla():null;if(!_e)break;let ee=_e.clone();t.add(ee),b(me=>{let Ee=(me+ue)%3.4/1.5;ee.visible=Ee<1,ee.position.set(le+.3,-.8+Math.sin(Ee*Math.PI)*2.1,-5.4-Ee*5),ee.rotation.set(0,Math.PI/2,0),ee.rotateZ((.5-Ee)*1.9+0)})}}}if(c===1){T("#d9a066",(M,C,A)=>{M.fillStyle="#d6a877",M.fillRect(0,0,C,C);for(let D=0;D<26;D++)for(let F=0;F<26;F++){let z=C/26;M.fillStyle=["#e2ba8b","#dfb585","#e6c094","#dcb081"][Math.floor(A()*4)],M.beginPath(),M.ellipse((D+.5+F%2*.5)*z%C,(F+.5)*z,z*(.42+A()*.05),z*(.4+A()*.05),A()*3,0,7),M.fill()}},7);let w=15;for(let M=0;M<w;M++){let C=-Math.PI*.02-M/(w-1)*Math.PI*.96,A=d+Math.cos(C)*(y+7.6),D=p+1+Math.sin(C)*(x+6.6);Math.abs(M-7)<.6||P0(i,null,A,a,D,Math.atan2(d-A,p-D),o)}$b(i,d,a,p-x-9.5,0);for(let M of[-1,1])for(let C=0;C<3;C++){let A=d+M*(y+7.5),D=p+x-1-C*3.4;P0(i,null,A,a,D,-M*Math.PI/2,o)}let _=["#e23d80","#f2b632","#1fa6a0","#ee7032","#8f5bb0","#fff3d9"];for(let M=0;M<4;M++){let C=p+x-2-M*(2*x+1)/3.2;for(let A of[-1,1]){let D=d+A*(y+2.1),F=d+A*(y+5.6);u(D,C)>1&&Qb(s,i,[D,C],[F,C-1.6],3.1,_,6)}}for(let M=0;M<5;M++){let C=S(2.4,5,1.3);C&&Zb(i,C[0],a,C[1],o,M%2?["#a884d8","#9671cc","#bb9be4"]:["#5f9448","#6fa653","#4f8340"])}for(let M=0;M<9;M++){let C=S(1,5,.6);C&&(o()<.5?Jb(i,C[0],a,C[1],o,.55+o()*.35):I0(s,C[0],a,C[1],o,1))}for(let M=0;M<14;M++){let C=S(.55,3,.35);C&&Kb(i,C[0],a,C[1],o)}for(let M=0;M<4;M++){let C=S(1.6,4,.8);C&&(i.cil("#3a2a2a",C[0],a,C[1],.09,.05,2,8),i.caja("#3a2a2a",C[0],a+2,C[1],.3,.06,.3),r.caja("#ffe2a0",C[0],a+2.06,C[1],.22,.32,.22),i.geo(new mt(.25,.22,4),"#3a2a2a",C[0],a+2.49,C[1],0,.78,0))}for(let M=0;M<7;M++){let C=Math.PI+.25+M*.45,A=52;i.geo(new mt(13+o()*7,9+o()*8,7),M%2?"#a7718f":"#b98096",d+Math.cos(C)*A,1,p+Math.sin(C)*A)}for(let M=0;M<5;M++)P(d+(o()-.5)*90,17+o()*8,p-45-o()*20,"#ffe2c4")}if(c===2){T("#3a3560",(U,Y,O)=>{U.fillStyle="#3f5876",U.fillRect(0,0,Y,Y);for(let G=0;G<12;G++)for(let le=0;le<12;le++){let ue=Y/12;U.fillStyle=(G+le)%2?"#4a6685":"#41597a",U.fillRect(G*ue,le*ue,ue-2,ue-2)}for(let G=0;G<90;G++)U.save(),U.translate(O()*Y,O()*Y),U.rotate(O()*6),U.fillStyle=["#e8574a","#f2c14e","#46b5b0","#fbeed3","#ee86a8"][G%5],U.globalAlpha=.75,U.fillRect(0,0,7,4),U.restore()},8);let w=6.2,_=new $t,M=new Et,C=new Et;for(let U of[-.45,.45]){M.geo(new Nt(w,.09,6,48),"#fbeed3",0,0,U),M.geo(new Nt(w*.62,.06,6,40),"#e8574a",0,0,U);for(let Y=0;Y<12;Y++){let O=Y/12*6.2832;M.geo(new wt(.045,.045,w,5).translate(0,w/2,0),"#fbeed3",0,0,U,0,0,O);for(let G=2;G<8;G++)C.bola(["#ffd77a","#ff9d8a","#a8f0ea"][G%3],-Math.sin(O)*w*G/8,Math.cos(O)*w*G/8,U*1.15,.08,1,1,1,6)}for(let Y=0;Y<48;Y++)C.bola(Y%2?"#ffe7a8":"#ff8f7a",Math.cos(Y/48*6.2832)*w,Math.sin(Y/48*6.2832)*w,U*1.2,.1,1,1,1,6)}_.add(M.malla(),C.malla(nd,!1));let A=d-y-5,D=p-x-7;_.position.set(A,w+1.4,D),_.rotation.y=.45,t.add(_);let F=[];for(let U=0;U<12;U++){let Y=new Et,O=["#e8574a","#f2c14e","#2f9c98","#ee86a8"][U%4];Y.cil(O,0,-.95,0,.3,.5,.5,12),Y.cil("#fbeed3",0,-.47,0,.52,.52,.06,12),Y.geo(new mt(.62,.35,12),O,0,.2,0),Y.cil("#fbeed3",0,-.5,0,.03,.03,.6,5);let G=Y.malla();_.add(G),F.push(G)}b(U=>{let Y=U*.11;_.children[0].rotation.z=_.children[1].rotation.z=Y,F.forEach((O,G)=>O.position.set(-Math.sin(Y+G/12*6.2832)*w,Math.cos(Y+G/12*6.2832)*w,0))}),i.en(A,a,D,.45,1,U=>{for(let Y of[-1,1])for(let O of[-1,1]){let G=new wt(.12,.16,w+2.5,8);U.geo(G,"#e8574a",Y*1.6,(w+1.9)/2,O*.9,0,0,Y*.25)}});let z=[["#d9332f","#fbeed3"],["#2f9c98","#fbeed3"],["#f0a93a","#a5304a"],["#ee86a8","#fbeed3"]];for(let U=0;U<5;U++){let Y=-.15-U/4*(Math.PI-.3),O=d+Math.cos(Y)*(y+8.5)+2.5,G=p+Math.sin(Y)*(x+8);Math.hypot(O-A,G-D)>6.5&&eS(i,r,O,a,G,Math.atan2(d-O,p-G),...z[U%4],1.1+o()*.5)}for(let U=0;U<7;U++){let Y=U%2?1:-1,O=d+Y*(y+4.6),G=p+x-1-Math.floor(U/2)*5;u(O,G)>2.2&&(tS(i,r,O,a,G,-Y*Math.PI/2,...z[U%4],o),v.push([O,G,1.6]))}let J=[];for(let U=0;U<4;U++)for(let Y of[-1,1]){let O=d+Y*(y+2.4),G=p+x-U*(2*x)/3;u(O,G)>.8&&(J.push([O,G,Y]),i.cil("#fbeed3",O,a,G,.07,.05,4.1,8),i.bola("#f2c14e",O,3.65,G,.12))}for(let U of J)for(let Y of J)if(U[2]===Y[2]&&U!==Y&&U[1]>Y[1]&&U[1]-Y[1]<2*x/3+.1)for(let O=0;O<=14;O++){let G=O/14,le=3.6-Math.sin(G*Math.PI)*.8,ue=U[0]+(Y[0]-U[0])*G,_e=U[1]+(Y[1]-U[1])*G;r.bola(["#ffe3a0","#ffb08f","#ffe3a0","#b9f2ec"][O%4],ue,le,_e,.085,1.2,1,1,7),i.cil("#241c3c",ue,le+.06,_e,.03,.03,.08,5)}for(let U=0;U<6;U++){let Y=S(1.2,4,.8);if(Y)for(let O=0;O<5;O++){let G=O*1.26,le=["#e8574a","#f2c14e","#46b5b0","#ee86a8","#fbeed3"][O],ue=Y[0]+Math.cos(G)*.25,_e=Y[1]+Math.sin(G)*.25,ee=1.2+O%3*.28;i.bola(le,ue,ee,_e,.22,1.2,1,1,12),i.cil("#fbeed3",Y[0]+Math.cos(G)*.12,a,Y[1]+Math.sin(G)*.12,.008,.008,ee+.3,4)}}let Q=new Float32Array(500*3);for(let U=0;U<500;U++){let Y=o()*6.28,O=.1+o()*.9,G=Math.sqrt(1-O*O);Q.set([Math.cos(Y)*G*100,O*100,Math.sin(Y)*G*100],U*3)}let $=new Lt;$.setAttribute("position",new vn(Q,3)),t.add(new qr($,new Ks({color:"#fff3d6",size:1.7,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8}))),i.bola("#fff1cf",34,46,-70,5);{let U=document.createElement("canvas");U.width=U.height=128;let Y=U.getContext("2d"),O=Y.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,196,120,.75)"),O.addColorStop(.45,"rgba(255,160,90,.28)"),O.addColorStop(1,"rgba(255,140,80,0)"),Y.fillStyle=O,Y.fillRect(0,0,128,128);let G=new Zn(U);G.colorSpace=on;let le=[...J.map(ee=>[ee[0],ee[1],7]),...v.map(ee=>[ee[0],ee[1],5.5]),[A,D,20],[d,p,Math.max(y,x)*3.4]],ue=new Fi(new Fn(1,1).rotateX(-Math.PI/2),new tn({map:G,transparent:!0,depthWrite:!1,blending:va,opacity:.55,fog:!1}),le.length),_e=new en;le.forEach((ee,me)=>{_e.position.set(ee[0],a+.01+me*8e-4,ee[1]),_e.scale.set(ee[2],1,ee[2]),_e.updateMatrix(),ue.setMatrixAt(me,_e.matrix)}),t.add(ue)}if(e.length){let U=new Fi(new Qn(.055,8,6),new tn({toneMapped:!1}),e.length),Y=new en,O=new Ue("#ffe7a6"),G=new Ue("#ff9f7d"),le=new Ue("#7d5a3a");e.forEach((_e,ee)=>{Y.position.set(..._e),Y.updateMatrix(),U.setMatrixAt(ee,Y.matrix),U.setColorAt(ee,O)}),t.add(U);let ue=-1;b(_e=>{let ee=Math.floor(_e*3);if(ee!==ue){ue=ee;for(let me=0;me<e.length;me++)U.setColorAt(me,(me+ee)%3?me%2?O:G:le);U.instanceColor.needsUpdate=!0}})}}function T(w,_,M){let A=document.createElement("canvas");A.width=A.height=1024,_(A.getContext("2d"),1024,fr(77));let D=new Zn(A);D.colorSpace=on,D.wrapS=D.wrapT=Ms,D.repeat.set(200/M,200/M),D.anisotropy=8;let F=new Ct(new Fn(200,200).rotateX(-Math.PI/2),new ei({map:D}));F.position.set(d,a,p),F.receiveShadow=!0,t.add(F)}function P(w,_,M,C){let A=new Et;for(let F=0;F<6;F++)A.bola(C,(F-2.5)*1.7,Math.sin(F*2.1)*.5,(o()-.5)*1.5,1.5+o(),.62,1.2,1,10);let D=A.malla(new ei({vertexColors:!0,fog:!1,emissive:C,emissiveIntensity:.35}),!1);D.position.set(w,_,M),t.add(D),b(F=>D.position.x=w+Math.sin(F*.02+M)*6)}if(c===3){if(T("#5c8a3f",(_,M,C)=>{_.fillStyle="#6d9a48",_.fillRect(0,0,M,M);for(let A=0;A<900;A++)_.fillStyle=["#7aa851","#628e41","#84b05a","#739f4b"][A%4],_.beginPath(),_.ellipse(C()*M,C()*M,10+C()*26,7+C()*16,C()*3,0,7),_.fill();for(let A=0;A<700;A++){_.strokeStyle=["#8fbd62","#56813a"][A%2],_.lineWidth=2;let D=C()*M,F=C()*M;_.beginPath(),_.moveTo(D,F),_.lineTo(D+(C()-.5)*8,F-9),_.stroke()}},9),sS(i,d+(n.num===24?0:2),a,p-x-10.5,0,n.num===24?1.5:1.2),n.agua){let _=n.num===22,M=new Ct(_?new rs(2.4,40).rotateX(-1.5708):new Fn(70,6.4).rotateX(-1.5708),new Vn({uniforms:{t:{value:0}},vertexShader:"varying vec2 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float a=n(w*vec2(.8,2.2)+vec2(t*.9,0.)),b=n(w*2.3-vec2(t*1.1,.4*t));vec3 k=mix(vec3(.01,.30,.36),vec3(.03,.52,.50),a);k=mix(k,vec3(.75,1.,.92),smoothstep(.7,.76,a*.5+b*.5));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));if(M.position.set(_?0:d,a+.03,_?-7.3:-6.5),t.add(M),b(C=>M.material.uniforms.t.value=C),!_)for(let C=0;C<26;C++){let A=C%2?1:-1;fo(i,d-26+C*2+o(),a,-6.5+A*(3.2+o()*.4),.3+o()*.35,o,C%3?"#9a9684":"#84806f")}}let w=(_,M)=>!(n.num===19&&Math.abs(M+6.5)<4);for(let _=0;_<16;_++){let M=S(3.2,9,1.7,w);M&&L0(i,M[0],a,M[1],o,.8+o()*.5)}for(let _=0;_<22;_++){let M=S(.9,6,.7,w);M&&(o()<.5?nS(s,M[0],a,M[1],o,1):D0(s,M[0],a,M[1],o,.7))}for(let _=0;_<9;_++){let M=S(.8,4,.6,w);M&&iS(i,s,M[0],a,M[1],o)}for(let _=0;_<9;_++){let M=S(.7,5,.5,w);M&&(fo(i,M[0],a+.1,M[1],.25+o()*.35,o,"#9c9784"),i.bola("#6aa050",M[0],a+.32,M[1],.2,.4))}for(let _=0;_<3;_++){let M=S(1.8,4,1.1,w);M&&rS(i,M[0],a,M[1],Math.atan2(d-M[0],p+x-M[1]))}for(let _=0;_<26;_++){let M=_/26*6.283,C=1.7+o()*.3;L0(i,d+Math.cos(M)*(y+13)*C*.72,a,p+Math.sin(M)*(x+12)*C*.72-2,o,1.5+o()*.6)}for(let _=0;_<3;_++){let M=new Et,C=["#d9332f","#2a7fb8","#d9332f"][_];M.bola(C,0,0,0,.13,.85,2),M.bola(C,0,.08,.25,.1),M.geo(new mt(.045,.13,6),"#2b2622",0,.06,.37,1.9),M.geo(new mt(.07,.6,4),"#2a7fb8",0,0,-.5,-1.5708);let A=M.malla(),D=[-1,1].map(F=>{let z=new Et;z.geo(new Cn(.5,.02,.26),"#f2b632",F*.28,0,0),z.geo(new Cn(.32,.021,.2),"#2a7fb8",F*.5,0,-.03);let J=z.malla();return A.add(J),J});t.add(A),b(F=>{let z=F*(.35+_*.06)+_*2.1,J=y+5+_;A.position.set(d+Math.cos(z)*J,4+_*.7+Math.sin(F+_)*.3,p+Math.sin(z)*J),A.rotation.y=-z,D.forEach((Q,$)=>Q.rotation.z=Math.sin(F*11+_)*.7*($?1:-1))})}if(n.num===21)for(let[_,M,C,A,D]of[[1.36,1.75,-3.8,2.2,1.5708],[1.36,1.05,-9.2,2.2,-1.5708],[1.42,.4,-14.4,2.4,1.5708]])for(let F of[-1,1])i.caja("#8f866e",_,M-.1,C+F*(A/2+.16),.4,.55,.3);if(n.tablas===void 0&&n.pisos[0].tablas){let _=A=>n.pisos[0].h(0,A),[M,C]=n.pisos[0].tablas;for(let A of[-1,1]){for(let F of[M,C])i.cil("#7a5233",A*1.1,a,F,.1,.08,2.6,8),i.bola("#b8452f",A*1.1,2.1,F,.13);let D=[];for(let F=0;F<=20;F++){let z=M+(C-M)*F/20;D.push(new W(A*1.08,Math.max(_(z)+.55,.55+Math.abs(F/10-1)**2*1.35),z)),F%2&&F<20&&i.cil("#c9a56c",A*1.05,_(z),z,.02,.02,D[F].y-_(z),5)}i.geo(new tr(new Ss(D),40,.035,6),"#c9a56c")}}}if(c===4){T("#eaf2fb",($,U,Y)=>{$.fillStyle="#eef4fb",$.fillRect(0,0,U,U);for(let O=0;O<260;O++)$.fillStyle=["#e2ecf7","#f7fbff","#dde9f6"][O%3],$.beginPath(),$.ellipse(Y()*U,Y()*U,20+Y()*60,10+Y()*24,.3,0,7),$.fill()},14);for(let $=0;$<9;$++){let U=-.1-$/8*2.94,Y=44+o()*10,O=15+o()*15,G=d+Math.cos(U)*Y,le=p+Math.sin(U)*Y,ue=new mt(12+o()*5,O,7,6),_e=ue.attributes.position;for(let ee=0;ee<_e.count;ee++){let me=1+Math.sin(ee*7.3+$)*.09;_e.setX(ee,_e.getX(ee)*me),_e.setZ(ee,_e.getZ(ee)*me)}ue.computeVertexNormals(),i.geo(ue,$%2?"#8ba3c4":"#7f98bc",G,O/2-1.5,le),i.geo(new mt(6.6,O*.47,7),"#fbfdff",G,O*.79-1.3,le)}let w=7;for(let $=0;$<w;$++){let U=-.25-$/(w-1)*2.64,Y=d+Math.cos(U)*(y+7.5),O=p+Math.sin(U)*(x+6.5);u(Y,O)>3.4&&(oS(i,r,Y,a,O,Math.atan2(d-Y,p-O),o),v.push([Y,O,2.4]))}{let $=S(3,6,2);$&&id(i,$[0],a,$[1],o,1.75,r)}for(let $=0;$<30;$++){let U=S(2.4,9,1.2);U&&id(i,U[0],a,U[1],o,.75+o()*.75)}for(let $=0;$<30;$++){let U=$/30*6.283;id(i,d+Math.cos(U)*(y+13+o()*5),a,p+Math.sin(U)*(x+13+o()*5),o,1.3+o()*.8)}for(let $=0;$<3;$++){let U=S(1.1,3.5,.8);U&&U0(i,U[0],a,U[1],Math.atan2(n.tee[0]-U[0],n.tee[1]+3-U[1]),["#d8403c","#2f7d63","#f2b632"][$])}for(let $=0;$<14;$++){let U=S(.6,5,.5);U&&i.bola("#f8fbff",U[0],a,U[1],.45+o()*.5,.42,1.2)}for(let $=0;$<6;$++){let U=S(.6,3,.5);if(U){let Y=["#d8403c","#f2b632","#2f7d63"][$%3],O=.34+o()*.2;i.caja(Y,U[0],a,U[1],.5,O,.5,.4),i.caja("#fff",U[0],a,U[1],.52,O+.01,.1,.4),i.caja("#fff",U[0],a,U[1],.1,O+.01,.52,.4),i.geo(new Nt(.1,.03,6,12),"#fff",U[0],a+O+.08,U[1])}}let _=700,M=new Float32Array(_*3),C=[];for(let $=0;$<_;$++)M[$*3]=d+(o()-.5)*30,M[$*3+1]=o()*12,M[$*3+2]=p+(o()-.5)*36,C.push(.5+o()*.7);let A=new Lt;A.setAttribute("position",new vn(M,3));let D=document.createElement("canvas");D.width=D.height=32;let F=D.getContext("2d");F.fillStyle="#fff",F.beginPath(),F.arc(16,16,14,0,7),F.fill();let z=new qr(A,new Ks({color:"#ffffff",size:.11,map:new Zn(D),transparent:!0,alphaTest:.4}));z.frustumCulled=!1,t.add(z);let J=n.n==="La ventisca"?3.4:.5,Q=0;b($=>{let U=Math.min(.05,Math.max(0,$-Q));Q=$;for(let Y=0;Y<_;Y++){M[Y*3+1]-=C[Y]*U*1.5;let O=M[Y*3+2];M[Y*3]+=(J>1?O>-7.2?J:-J:Math.sin($*.5+Y)*J)*U,M[Y*3+1]<-.4&&(M[Y*3+1]=12);let G=M[Y*3]-d;G>15&&(M[Y*3]-=30),G<-15&&(M[Y*3]+=30)}A.attributes.position.needsUpdate=!0})}for(let w of n.zonas)if(w.t==="aire"||w.t==="salto"){let _=w.dentro.caja,M=(_[0]+_[2])/2,C=(_[1]+_[3])/2,A=n.pisos.find(D=>D.dentro(M,C))?.h(M,C)??0;if(w.t==="aire"){let D=[];for(let $=0;$<9;$++){let U=new Ct(new Fn(.7,.05).rotateX(-1.5708),new tn({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1}));t.add(U),D.push(U)}b($=>D.forEach((U,Y)=>{let O=($*.9+Y*.37)%1;U.position.set(w.d[0]>0?_[0]+O*(_[2]-_[0]):_[2]-O*(_[2]-_[0]),A+.03+Y%3*.12,_[1]+(Y+.5)/9*(_[3]-_[1])),U.material.opacity=Math.sin(O*Math.PI)*.85}));let F=w.d[0]>0?_[0]-1.1:_[2]+1.1,z=new Et;for(let $=0;$<4;$++){let U=new Cn(.32,1.05,.05);U.translate(0,.55,0),U.rotateY(.5),U.rotateZ($*1.5708),z.geo(U,$%2?"#ffffff":"#d8403c")}z.bola("#f2b632",0,0,0,.16);let J=z.malla(Vi);J.position.set(F,1.2,C);let Q=new $t;Q.rotation.y=1.5708,Q.position.copy(J.position),J.position.set(0,0,0),Q.add(J),t.add(Q),i.cil("#6e4a34",F-w.d[0]*.15,a,C,.11,.08,1.75,8),b($=>J.rotation.z=$*12)}else{let D=new Et,F=(_[2]-_[0])/2;D.geo(new Nt(F,.09,10,30),"#d8403c",0,.05,0,1.5708),D.cil("#f7c84a",0,0,0,F,F,.045,30);for(let J of[0,.22]){let Q=new Gn;Q.moveTo(-.26,J-.1),Q.lineTo(0,J+.14),Q.lineTo(.26,J-.1),Q.lineTo(.26,J-.2),Q.lineTo(0,J+.04),Q.lineTo(-.26,J-.2);let $=new ws(Q);$.rotateX(-1.5708),$.rotateY(Math.atan2(-w.d[0],-w.d[1])),D.geo($,"#d8403c",0,.052,0)}let z=D.malla(Vi);z.position.set(M,A,C),t.add(z),b(J=>{let Q=J-(w.sg??-9);z.scale.y=Q<.6?1+Math.sin(Q*26)*3*Math.exp(-Q*7):1})}}return aS(n,t,i,b),t.add(i.malla(ed)),s.l.length&&t.add(s.malla(Vi)),r.l.length&&t.add(r.malla(nd,!1)),t.userData={mover:(w,_)=>l.forEach(M=>M(w,_)),caja:f,dist:u},t}var rd=(n,e=.16)=>{let t=new Gn;t.moveTo(0,-.9),t.bezierCurveTo(-1.6,.1,-.95,1.15,0,.45),t.bezierCurveTo(.95,1.15,1.6,.1,0,-.9);let i=new Ts(t,{depth:e,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:14});return i.translate(0,0,-e/2),i.scale(n,n,n),i};function aS(n,e,t,i){let s=["#d9432f","#f2b632","#2a9d97"];for(let r of n.obst){let o=r.y0??(r.x!==void 0?n.pisos.find(l=>l.dentro(r.x,r.z))?.h(r.x,r.z)??0:0);if(r.t==="poste"){if(r.v==="roca"){let l=fr(Math.round(r.x*100+900));fo(t,r.x,o+.12,r.z,r.r*1.12,l,"#a7a196"),fo(t,r.x+r.r*.5,o+.02,r.z+r.r*.45,r.r*.42,l,"#bdb5a4")}else if(r.v==="mono")U0(t,r.x,o,r.z,0);else if(r.v==="columnaMaya"){for(let l=0;l<4;l++)t.caja(l%2?"#bfae84":"#d3c49d",r.x,o+l*.42,r.z,.86-l%2*.08,.42,.86-l%2*.08);t.caja("#b8452f",r.x,o+.95,r.z+.4,.4,.3,.06),t.caja("#cbbb92",r.x*.5,o+1.68,r.z,2.7,.4,.9),t.caja("#bfae84",r.x,o+2.08,r.z,.5,.3,.6)}else if(r.v==="columna")t.cil("#fff7e4",r.x,o-.3,r.z,.1,.085,2.5,12),t.cil("#e23d80",r.x,o+0,r.z,.15,.13,.2,12),t.cil("#e23d80",r.x,o+2.1,r.z,.1,.16,.14,12);else if(r.v==="carrusel"){t.cil("#fbeed3",r.x,o,r.z,.7,.62,.5,24),t.cil("#e23d80",r.x,o+.5,r.z,.2,.16,1.4,14);for(let l=0;l<10;l++)t.geo(new mt(1.25,.55,2,1,!0,l/10*6.2832,.6283),l%2?"#f2b632":"#e23d80",r.x,o+2.1,r.z);t.bola("#f2b632",r.x,o+2.42,r.z,.11)}else t.cil("#fbeed3",r.x,o,r.z,r.r,r.r,.5,18),t.cil("#d9332f",r.x,o+.16,r.z,r.r*1.02,r.r*1.02,.16,18),t.bola("#f2c14e",r.x,o+.5,r.z,r.r*.9,.5);continue}let a=new $t;if(a.position.y=o,e.add(a),r.t==="pendulo"){for(let h of[-1,1])t.geo(new wt(.09,.12,r.L+1.3,8),"#7a5233",h*2.65,(r.L+.3)/2,r.z,0,0,h*.08);t.geo(new wt(.09,.09,5.6,8),"#8a6040",0,r.L+.55,r.z,0,0,1.5708);let l=new Et;for(let h of[-1,1])l.cil("#d8bf8a",0,-r.L+.2,h*.3,.025,.025,r.L-.2,5);l.geo(new wt(r.r,r.r,1,16),"#96693e",0,-r.L,0,1.5708);for(let h of[-1,1])l.geo(new wt(r.r*.86,r.r*.86,.03,16),"#e3bd84",0,-r.L,h*.5,1.5708),l.geo(new Nt(r.r*.45,.02,5,18),"#b98750",0,-r.L,h*.52),l.geo(new Nt(r.r+.01,.05,6,18),"#b8452f",0,-r.L,h*.28);let c=l.malla();a.add(c),a.position.set(r.x,r.L+.55,r.z),c.position.y=0,i((h,u)=>{c.rotation.z=Math.sin(u/r.per*Math.PI*2+(r.f||0))*r.am})}if(r.t==="rueda"){let l=new Et,c=fr(Math.round(r.per*90));if(r.v==="nieve"){l.bola("#f6faff",0,0,0,r.r,1,1,1,18);for(let y=0;y<12;y++){let x=c()*6.28,v=c()*2-1,S=Math.sqrt(1-v*v);l.bola(y%3?"#dbe8f6":"#c4d7ec",Math.cos(x)*S*r.r*.82,v*r.r*.82,Math.sin(x)*S*r.r*.82,.16,1,1,1,7)}}else{fo(l,0,0,0,r.r*1.06,c,"#a39a84");for(let y=0;y<5;y++){let x=y*2.2;l.bola("#7c9a55",Math.cos(x)*r.r*.75,Math.sin(x*1.7)*r.r*.5,Math.sin(x)*r.r*.75,.16,.8,1,1,7)}}let h=l.malla();e.add(h);let u=Math.hypot(r.a[0]-r.de[0],r.a[1]-r.de[1]),f=(r.a[0]-r.de[0])/u,d=(r.a[1]-r.de[1])/u,p=new W(d,0,-f);if(i((y,x)=>{let v=lr(r,x)[0],S=Math.hypot(v.ax-r.de[0],v.az-r.de[1]),b=Math.min(1,S/.5,(u-S)/.5);h.position.set(v.ax,(r.h?r.h(v.ax,v.az):0)+r.r*.8,v.az),h.scale.setScalar(Math.max(.01,b)),h.setRotationFromAxisAngle(p,S/r.r)}),r.v==="nieve")for(let y of[r.de,r.a])t.bola("#f8fbff",y[0],-.5,y[1],1,.9,1.1)}if(r.t==="compuerta"){let l=new Et;l.caja("#a59468",0,0,0,r.w+.5,1.15,.3),l.caja("#b8452f",0,.84,.16,r.w+.3,.16,.02);for(let h=0;h<4;h++)l.geo(new Nt(.15,.035,6,4),"#7f7150",-.6+h*.4,.45,.16);let c=l.malla();a.add(c),i((h,u)=>a.position.set(r.x,r.y-.02+Hf(r,u)*1.12,r.z))}if(r.t==="bumper"){let l=new Et,c=s[r.c%3];l.cil("#fbeed3",0,0,0,r.r*.8,r.r*.8,.35,24),l.geo(new Nt(r.r*.86,.08,10,28),c,0,.2,0,1.5708),l.cil(c,0,.33,0,r.r,r.r*.92,.1,24),l.geo(new wt(r.r*.55,r.r*.55,.02,5),"#fff3d9",0,.45,0);let h=l.malla();a.add(h),a.position.set(r.x,o,r.z),r.golpe=0,i(u=>{let f=Math.max(0,1-(u-(r.sg??-9))*4);h.scale.set(1+f*.22,1-f*.2,1+f*.22)})}if(r.t==="cangrejo"){let l=new Et,c="#e8553a";l.bola(c,0,.28,0,.34,.62,1.35,1,18),l.bola("#ffb08a",0,.2,.08,.3,.5,1.2,.95,14);for(let u of[-1,1]){l.cil(c,u*.14,.4,.14,.025,.025,.2,6),l.bola("#fff",u*.14,.64,.15,.075),l.bola("#1c1c24",u*.14,.65,.21,.038),l.geo(new ci(.055,.22,4,8),c,u*.5,.3,.2,.6,0,-u*.8),l.bola(c,u*.62,.44,.32,.15,1.1,.8,1.1,12),l.geo(new mt(.07,.2,8),c,u*.56,.6,.36,.3,0,u*.3),l.geo(new mt(.06,.18,8),c,u*.7,.58,.36,.3,0,-u*.3);for(let f=0;f<3;f++)l.geo(new ci(.03,.22,3,6),"#cf4530",u*(.44+f*.02),.12,-.14+f*.14,0,0,u*.7)}let h=l.malla();a.add(h),i((u,f)=>{let d=lr(r,f)[0];a.position.set((d.ax+d.bx)/2,o+Math.abs(Math.sin(u*11))*.04,r.z),h.rotation.z=Math.sin(u*11)*.06})}if(r.t==="carro"){let l=new Et,c=s[r.c%3];l.geo(new ci(.42,.6,6,18),"#2a2140",0,.14,0,1.5708,0,1.5708,1,1,.38),l.geo(new ci(.34,.56,6,18),c,0,.28,0,1.5708,0,1.5708,1,1,.6),l.caja("#fbeed3",-.22,.42,0,.16,.34,.5),l.bola("#fbeed3",.5,.34,.15,.06),l.bola("#fbeed3",.5,.34,-.15,.06),l.geo(new Nt(.1,.02,6,14),"#241c3c",.14,.55,0,0,1.2,0),l.cil("#fbeed3",-.36,.3,0,.015,.015,1.5,5),l.geo(new mt(.1,.3,4),c,-.5,1.72,0,0,0,1.57),a.add(l.malla());let h=0;i((u,f)=>{let d=lr(r,f)[0],p=(d.ax+d.bx)/2;a.position.set(p,o,(d.az+d.bz)/2);let y=p-h;if(h=p,Math.abs(y)>1e-4){let x=y>0?0:Math.PI;a.rotation.y+=(x-a.rotation.y)*.15}})}if(r.t==="barra"){a.position.set(r.x,o,r.z);for(let l=0;l<r.n;l++){let c=new Et,h=["#e8693a","#2a9d97","#8f5bb0"][l%3];c.geo(new wt(.075,.075,r.L,10),"#fbeed3",r.L/2,.2,0,0,0,1.5708),c.geo(new wt(.08,.08,.2,10),"#e23d80",r.L*.55,.2,0,0,0,1.5708);let u=r.L-.45;c.cil("#f2c14e",u,.2,0,.03,.03,1.15,8),c.geo(new ci(.17,.38,5,12),h,u,.68,0,1.5708),c.geo(new ci(.09,.28,4,10),h,u,.92,.3,.5),c.geo(new ci(.075,.18,4,10),h,u,1.08,.46,1.9),c.geo(new Cn(.05,.34,.12),"#fff3d9",u,.98,.2,.5);for(let p of[-1,1])for(let y of[-1,1])c.geo(new ci(.045,.26,3,8),h,u+p*.09,.42,y*.2,y*.5);c.caja("#f2b632",u,.82,0,.3,.07,.26);let f=c.malla();f.rotation.y=-l/r.n*Math.PI*2,f.scale.z=-1;let d=new $t;d.add(f),f.scale.z=1,a.add(d)}i((l,c)=>a.rotation.y=-(c*r.w+(r.f||0)))}if(r.t==="orbita"){let l=Array.from({length:r.n},(c,h)=>{let u=new Et;u.geo(rd(.36,.3),["#e8455f","#ffb3c7","#f2b632"][h%3],0,.5,0),u.cil("#fbeed3",0,0,0,.24,.2,.1,16);let f=u.malla();return e.add(f),f});i((c,h)=>lr(r,h).forEach((u,f)=>{l[f].position.set(u.ax,o+Math.abs(Math.sin(c*3+f))*.08,u.az),l[f].rotation.y=c*1.4+f}))}if(r.t==="rehilete"){t.caja("#e2467f",-1.2,-.5,-6.5,.96,1.75,1.8),t.caja("#e2467f",1.2,-.5,-6.5,.96,1.75,1.8),t.caja("#e2467f",0,1,-6.5,3.36,1.9,1.8),t.caja("#fff3d9",0,1,-5.59,1.7,.14,.1);for(let u of[-1,1])t.caja("#fff3d9",u*.78,0,-5.59,.14,1.05,.1);t.caja("#fff3d9",0,2.85,-6.5,3.6,.16,2.04);for(let u=0;u<6;u++)t.caja("#e2467f",-1.45+u*.58,3,-5.7,.3,.28,.2);for(let u of[-1,1])t.caja("#fff3d9",u*1.2,.35,-5.58,.5,.62,.06),t.caja("#27405a",u*1.2,.4,-5.56,.38,.52,.06);let l=new Et,c=["#f2b632","#1fa6a0","#ee7032","#8f5bb0"];for(let u=0;u<r.n;u++){let f=new Lt,d=r.L;f.setAttribute("position",new $e([0,0,0,0,d,0,.78,d*.5,.3,0,0,0,.78,d*.5,.3,0,d,0],3)),f.computeVertexNormals(),f.rotateZ(-u/r.n*Math.PI*2),l.geo(f,c[u%4]);let p=new Cn(.07,d,.05);p.translate(0,d/2,-.02),p.rotateZ(-u/r.n*Math.PI*2),l.geo(p,"#fff3d9")}l.bola("#fff3d9",0,0,.1,.17),l.bola("#e23d80",0,0,.22,.1);let h=l.malla(Vi);a.add(h),a.position.set(r.x,r.y,r.z),i((u,f)=>h.rotation.z=-(f*r.w+Math.PI))}}if(n.n==="El kiosco"){t.geo(new Nt(1.55,.07,8,6),"#fff7e4",0,2.7,-8.6,1.5708,0,0);for(let o=0;o<6;o++){let a=o*Math.PI/3,l=1.75,c=new wt(.035,.035,l,6);t.geo(c,"#e23d80",Math.cos(a)*.78,2.7+.38,-8.6+Math.sin(a)*.78,Math.sin(a)*-1.1,0,Math.cos(a)*1.1)}t.bola("#f2b632",0,2.7+.8,-8.6,.15)}for(let r of n.rieles){if(r.t==="tubo"){let o=["#e23d80","#2a9d97","#f0a93a"][r.col],a=new Ss(r.pts.map(c=>new W(c[0],c[1]+.02,c[2]))),l=r.pts.length;t.geo(new tr(a,60,.25,14),o);for(let c=1;c<8;c++){let h=a.getPointAt(c/8),u=a.getTangentAt(c/8),f=new Nt(.27,.045,8,18);f.applyQuaternion(new Qt().setFromUnitVectors(new W(0,0,1),u)),f.translate(h.x,h.y,h.z),t.geo(f,"#fff3d9")}for(let c of[0,1]){let h=a.getPointAt(c),u=a.getTangentAt(c);for(let[d,p,y]of[[.31,.07,"#fff3d9"]]){let x=new Nt(d,p,10,24);x.applyQuaternion(new Qt().setFromUnitVectors(new W(0,0,1),u)),x.translate(h.x,h.y+.06,h.z),t.geo(x,y)}let f=new rs(.27,20);f.applyQuaternion(new Qt().setFromUnitVectors(new W(0,0,1),u.clone().multiplyScalar(c?1:-1))),f.translate(h.x+u.x*(c?.02:-.02),h.y+.06,h.z+u.z*(c?.02:-.02)),t.geo(f,"#1d1420")}}if(r.t==="rizo"){let o=[],a=[],l=new Ue("#e8574a"),c=new Ue("#fbeed3"),h=r.pts,u=[0,.16+1.35,-5.6],f=h.map((x,v)=>{if(v<=6||v>=h.length-6)return[0,1,0];let S=0,b=u[1]-x[1],T=u[2]-x[2],P=Math.hypot(b,T);return[S,b/P,T/P]}),d=.4;for(let x=1;x<h.length;x++){let v=[x-1,x].map(b=>[-d,d].map(T=>[h[b][0]+T,h[b][1]-f[b][1]*Pt,h[b][2]-f[b][2]*Pt]));o.push(...v[0][0],...v[0][1],...v[1][0],...v[0][1],...v[1][1],...v[1][0]);let S=Math.floor(x/2)%2?l:c;for(let b=0;b<6;b++)a.push(S.r,S.g,S.b)}let p=new Lt;p.setAttribute("position",new $e(o,3)),p.setAttribute("color",new $e(a,3)),p.computeVertexNormals();let y=new Ct(p,Vi);y.castShadow=y.receiveShadow=!0,e.add(y);for(let x of[-d,d])t.geo(new tr(new Ss(h.map((v,S)=>new W(v[0]+x,v[1]-f[S][1]*(Pt-.06),v[2]-f[S][2]*(Pt-.06)))),120,.055,8),"#f2c14e")}if(r.t==="canon"){let o=new Et;o.geo(new wt(.44,.56,2,22).translate(0,.45,0),"#d9332f"),o.geo(new Nt(.47,.1,10,26),"#f2c14e",0,1.42,0,1.5708),o.geo(new Nt(.54,.07,10,26),"#fbeed3",0,.3,0,1.5708),o.geo(new rs(.4,22),"#17101f",0,1.46,0,-1.5708),o.bola("#d9332f",0,-.55,0,.56);let a=o.malla(),l=new $t;a.rotation.x=-.93,a.position.y=-.15,l.add(a),l.position.set(r.boca[0],.85,r.boca[2]+.75),e.add(l);for(let c of[-1,1])t.geo(new wt(.55,.55,.14,20),"#f2c14e",c*.75,.15,-5.75,0,0,1.5708),t.geo(new wt(.18,.18,.2,14),"#d9332f",c*.75,.15,-5.75,0,0,1.5708);t.geo(new yi(.34,.5,30),"#ffe9b8",r.en[0],.012,r.en[1],-1.5708),i((c,h)=>{l.rotation.y=-Wf(r,h)})}}}var mr=["#2f7fd6","#ee5f96","#e0442f","#f2b632","#3fa65a","#25a6a0","#f07f2e","#8d5fc4"],z0=["Franja","Futbol","Sand\xEDa","Corazones","Caramelo","Lunares"],fi=(1+Math.sqrt(5))/2,pr=[[0,1,fi],[0,1,-fi],[0,-1,fi],[0,-1,-fi],[1,fi,0],[1,-fi,0],[-1,fi,0],[-1,-fi,0],[fi,0,1],[-fi,0,1],[fi,0,-1],[-fi,0,-1]].map(n=>{let e=Math.hypot(...n);return n.map(t=>t/e)}),k0=[];for(let n=0;n<12;n++)for(let e=n+1;e<12;e++)for(let t=e+1;t<12;t++){let i=(s,r)=>pr[s].reduce((o,a,l)=>o+a*pr[r][l],0);if(i(n,e)>.4&&i(e,t)>.4&&i(n,t)>.4){let s=[0,1,2].map(o=>pr[n][o]+pr[e][o]+pr[t][o]),r=Math.hypot(...s);k0.push(s.map(o=>o/r))}}function lS(n,e,t=256){let i=document.createElement("canvas"),s=t/2;i.width=t,i.height=s;let r=i.getContext("2d"),o=r.createImageData(t,s),a=new Ue(e),l=d=>{let p=new Ue(d).convertLinearToSRGB();return[p.r*255,p.g*255,p.b*255]},c=l(e),h=l("#"+a.clone().multiplyScalar(.45).getHexString()),u=[255,250,238],f=[40,32,38];for(let d=0;d<s;d++)for(let p=0;p<t;p++){let y=(d+.5)/s*Math.PI,x=(p+.5)/t*Math.PI*2,v=-Math.cos(x)*Math.sin(y),S=Math.cos(y),b=Math.sin(x)*Math.sin(y),T=c;if(n===0)T=Math.abs(S)<.34?u:c;else if(n===1){let w=-1;for(let C of pr)w=Math.max(w,C[0]*v+C[1]*S+C[2]*b);let _=-1,M=-1;for(let C of k0){let A=C[0]*v+C[1]*S+C[2]*b;A>_?(M=_,_=A):A>M&&(M=A)}T=w>.925?c:_-M<.018?f:u}else if(n===2)T=Math.sin(x*8+Math.sin(S*14)*.55)>.25||Math.abs(S)>.97?h:c;else if(n===3){T=c;for(let[w,_,M]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]]){if(w*v+_*S+M*b<.6)continue;let A=Math.abs(w)?b:v,D=Math.abs(_)?b:S;A/=.42,D=D/.42+.12,(A*A+D*D-.62)**3-A*A*D**3*2.2<0&&(T=u)}}else if(n===4)T=Math.sin(x*4+S*4.5)>0?c:u;else{T=c;for(let w of pr)w[0]*v+w[1]*S+w[2]*b>.95&&(T=u)}let P=(d*t+p)*4;o.data[P]=T[0],o.data[P+1]=T[1],o.data[P+2]=T[2],o.data[P+3]=255}return r.putImageData(o,0,0),i}function G0(n,e){let t=new Zn(lS(n,e));t.colorSpace=on,t.anisotropy=4;let i=new $t,s=new Ct(new Qn(Pt,28,20),new da({map:t,shininess:70,specular:"#555555"}));s.castShadow=!0,i.add(s);let r=new Ct(new yi(Pt*1.55,Pt*1.95,32).rotateX(-Math.PI/2),new tn({color:e,transparent:!0,opacity:.8,depthWrite:!1}));return r.position.y=-Pt+.012,r.renderOrder=2,i.add(r),i.userData={m:s,a:r,q:new Qt,px:0,pz:0},i}var F0=new W,B0=new Qt;function od(n,e,t,i,s){let r=n.userData,o=e-n.position.x,a=i-n.position.z,l=Math.hypot(o,a);n.position.set(e,t,i),l>1e-5&&l<1.5&&(F0.set(a/l,0,-o/l),B0.setFromAxisAngle(F0,l/s),r.m.quaternion.premultiply(B0));let c=s/Pt;r.m.scale.setScalar(r.m.scale.x+(c-r.m.scale.x)*.2),r.a.position.y=-s+.012,r.a.scale.setScalar(c)}var V0=[["Sin nada",0],["Gorra",0],["Mo\xF1o",0],["Charro",15],["Gato",30],["Navide\xF1o",45],["Chef",70],["Vaquero",100],["Corona",150]],H0=[["Sencilla",0],["Confeti",20],["Corazones",40],["Burbujas",60],["Fuego",90],["Arco\xEDris",130]],W0=[0,0,0,10,25,50];function X0(n,e){if(!n)return null;let t=new Et,i=new $t;if(n===1&&(t.geo(new Qn(.125,16,8,0,6.3,0,1.57),e,0,0,0),t.geo(new wt(.115,.115,.018,16,1,!1,-1.3,2.6),"#fff6e2",0,.012,.07,0,0,0,1,1,1.5),t.bola("#fff6e2",0,.125,0,.016)),n===2){for(let r of[-1,1])t.geo(new mt(.075,.13,12),"#ee5f96",r*.075,.04,0,0,0,r*1.57,1,1,.55),t.geo(new mt(.03,.1,8),"#c93f77",r*.03,-.005,.02,0,0,r*.5,1,1,.5);t.bola("#c93f77",0,.04,0,.034)}if(n===3){t.cil("#d8a95c",0,0,0,.29,.2,.03,28),t.geo(new Nt(.285,.026,8,30),"#a8332e",0,.035,0,1.5708),t.geo(new mt(.12,.25,16),"#d8a95c",0,.145,0),t.geo(new Nt(.115,.02,8,20),"#a8332e",0,.045,0,1.5708);for(let r=0;r<10;r++)t.bola("#fff3d9",Math.cos(r*.628)*.235,.036,Math.sin(r*.628)*.235,.014)}if(n===4){for(let r of[-1,1])t.geo(new mt(.062,.13,4),"#3b2f3a",r*.085,.035,0,0,.78,-r*.3),t.geo(new mt(.036,.085,4),"#ff9db8",r*.086,.03,.02,0,.78,-r*.3);t.geo(new Nt(.13,.012,6,20,3.14),"#3b2f3a",0,-.05,0)}if(n===5&&(t.geo(new Nt(.12,.034,8,22),"#ffffff",0,0,0,1.5708),t.geo(new mt(.115,.2,14),"#d5302e",0,.1,0),t.geo(new mt(.06,.16,10),"#d5302e",.06,.19,0,0,0,-1),t.bola("#ffffff",.135,.22,0,.04)),n===6){t.cil("#ffffff",0,0,0,.1,.11,.12,16);for(let r=0;r<6;r++)t.bola("#ffffff",Math.cos(r*1.047)*.075,.16,Math.sin(r*1.047)*.075,.07);t.bola("#ffffff",0,.2,0,.08)}if(n===7){t.geo(new wt(.24,.24,.02,24),"#7a4a2a",0,.01,0,0,0,0,1,1,.8);for(let r of[-1,1])t.geo(new wt(.05,.05,.02,12),"#7a4a2a",r*.21,.03,0,0,0,r*.8,1,1,3);t.cil("#7a4a2a",0,.015,0,.125,.1,.13,16),t.cil("#2a1a1e",0,.02,0,.128,.124,.03,16)}if(n===8){t.cil("#f2b632",0,-.01,0,.115,.12,.06,16);for(let r=0;r<6;r++){let o=r*1.047;t.geo(new mt(.036,.1,6),"#f2b632",Math.cos(o)*.105,.09,Math.sin(o)*.105),t.bola(["#d5302e","#2f7fd6"][r%2],Math.cos(o)*.118,.02,Math.sin(o)*.118,.018)}}let s=t.malla(Vi);return i.add(s),i}var gr=["#cf2f2a","#f2b632","#1fa6a0","#ee5f96","#fff3db","#2f7fd6"].map(n=>new Ue(n)),cS=["#ffdf6b","#ff9a35","#e8452c"].map(n=>new Ue(n)),Wa=class{constructor(e,t,i,s){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({v:0})),this.m=new Fi(t,s,i),this.m.frustumCulled=!1,this.m.setColorAt(0,new Ue("#fff")),this.m.instanceMatrix.setUsage(df),e.add(this.m),this.o=new en}pon(e,t,i,s,r,o,a,l,c,h=9,u=0,f=0){let d=this.p[this.i];Object.assign(d,{x:e,y:t,z:i,vx:s,vy:r,vz:o,e:a,v:l,v0:l,g:h,giro:u,roce:f,a:Math.random()*6}),this.m.setColorAt(this.i,c),this.m.instanceColor.needsUpdate=!0,this.i=(this.i+1)%this.n}paso(e,t){let i=this.o,s=!1;for(let r=0;r<this.n;r++){let o=this.p[r];if(o.v<=0){o.v!==-9&&(o.v=-9,i.scale.setScalar(0),i.updateMatrix(),this.m.setMatrixAt(r,i.matrix),s=!0);continue}s=!0,o.v-=e,o.vy-=o.g*e;let a=1-o.roce*e;o.vx*=a,o.vy*=a,o.vz*=a,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,i.position.set(o.x,o.y,o.z);let l=Math.max(0,o.v/o.v0);i.scale.setScalar(o.e*Math.min(1,l*2.2)),o.giro?(o.a+=e*o.giro,i.rotation.set(o.a,o.a*.7,o.a*1.3)):t&&i.quaternion.copy(t.quaternion),i.updateMatrix(),this.m.setMatrixAt(r,i.matrix)}s&&(this.m.instanceMatrix.needsUpdate=!0)}};function q0(n){let e=new Wa(n,new Qn(1,8,6),260,new tn({fog:!1})),t=new Wa(n,new Fn(1,.6),320,new tn({side:pn,fog:!1})),i=new Wa(n,rd(1,.1),60,new tn({fog:!1})),s=(l=1)=>(Math.random()-.5)*2*l,r=new Ue,o=[],a={polvo(l,c,h,u,f,d=1){r.set(f);for(let p=0;p<u;p++)e.pon(l,c,h,s(1.2*d),Math.random()*1.6*d,s(1.2*d),.035+Math.random()*.045,.35+Math.random()*.3,r,3,0,2)},agua(l,c,h){for(let u=0;u<34;u++){let f=Math.random()*6.28,d=.5+Math.random()*1.3;r.set(u%3?"#dff8f6":"#7fd6d6"),e.pon(l,c,h,Math.cos(f)*d,2.5+Math.random()*3.2,Math.sin(f)*d,.04+Math.random()*.07,.7+Math.random()*.3,r,11)}a.anillo(l,c+.03,h,"#ffffff",1.6),a.anillo(l,c+.04,h,"#ffffff",.9)},confeti(l,c,h,u=70,f=1){for(let d=0;d<u;d++)t.pon(l,c,h,s(2.2*f),3+Math.random()*4.2*f,s(2.2*f),.1+Math.random()*.07,1.5+Math.random()*1.2,gr[d%6],5.5,6+Math.random()*6,.9)},corazones(l,c,h,u=10){for(let f=0;f<u;f++)i.pon(l+s(.3),c,h+s(.3),s(.7),1.2+Math.random()*1.6,s(.7),.09+Math.random()*.08,1.1+Math.random()*.6,gr[f%2?3:0],.4,0,1)},cohete(l,c,h){let u=gr[Math.floor(Math.random()*6)];for(let f=0;f<46;f++){let d=Math.random()*6.28,p=s(1),y=Math.sqrt(1-p*p)*3.6;e.pon(l,c,h,Math.cos(d)*y,p*3.6,Math.sin(d)*y,.1,1+Math.random()*.5,f%5?u:gr[4],2.2,0,1.4)}},chispa(l,c,h,u,f=10){r.set(u);for(let d=0;d<f;d++)e.pon(l,c,h,s(2.6),Math.random()*2.6,s(2.6),.045,.35+Math.random()*.2,r,6)},anillo(l,c,h,u,f=1){let d=new Ct(new yi(.86,1,40).rotateX(-1.5708),new tn({color:u,transparent:!0,depthWrite:!1,side:pn,fog:!1}));d.position.set(l,c,h),d.scale.setScalar(.01),n.add(d),o.push({m:d,t:0,r:f})},estela(l,c,h,u,f,d,p){l===0?(r.set(f).lerp(gr[4],.45),e.pon(c,h,u,0,0,0,.085,.32,r,0)):l===1?t.pon(c,h,u,s(.5),.8+Math.random(),s(.5),.1,.8,gr[Math.floor(Math.random()*6)],3,8):l===2?Math.random()<.5&&i.pon(c,h,u,s(.2),.5,s(.2),.075,.8,gr[Math.random()<.5?0:3],0):l===3?(r.set(Math.random()<.5?"#c8f3f4":"#ffffff"),e.pon(c+s(.08),h,u+s(.08),s(.2),.7+Math.random()*.5,s(.2),.03+Math.random()*.06,.9,r,-.4)):l===4?e.pon(c+s(.05),h,u+s(.05),s(.2),.6+Math.random()*.6,s(.2),.07+Math.random()*.06,.36,cS[Math.floor(Math.random()*3)],-1):(r.setHSL(p*.7%1,.75,.58),e.pon(c,h,u,0,0,0,.1,.6,r,0))},paso(l,c){l=Math.min(l,.05),e.paso(l,c),t.paso(l),i.paso(l,c),o=o.filter(h=>(h.t+=l*1.9,h.t>=1?(n.remove(h.m),h.m.geometry.dispose(),h.m.material.dispose(),!1):(h.m.scale.setScalar(h.r*(1-(1-h.t)**3)),h.m.material.opacity=1-h.t,!0)))}};return a}var Xa=(n,e)=>`<svg viewBox="0 0 48 48" stroke="#2a1a1e" stroke-width="2.6"><circle cx="24" cy="24" r="20" fill="${n}" stroke="none"/>${e}</svg>`,hS='<path d="M16 18v4M32 18v4" stroke-width="4"/>',Nh=['<svg viewBox="0 0 48 48" stroke="none"><path d="M24 42C6 29 4 19 8 12c4-6 12-5 16 2 4-7 12-8 16-2 4 7 2 17-16 30z" fill="#dc3a4b"/><path d="M12 16c1-3 4-4 6-3" stroke="#ffc9cd" stroke-width="3" fill="none"/></svg>',Xa("#ffb3c7",'<path d="M13 20q3-4 6 0M29 20q3-4 6 0"/><path d="M24 27c5 0 5 4 1 4 4 0 4 5-1 5" stroke="#b3203a" stroke-width="3"/><path d="M40 8c-2-4-7-1-4 3l4 4 4-4c3-4-2-7-4-3z" fill="#dc3a4b" stroke="none"/>'),Xa("#f7c545",'<path d="M12 21l6-4M12 17l6 4M36 21l-6-4M36 17l-6 4"/><path d="M13 27h22c0 14-22 14-22 0z" fill="#2a1a1e" stroke="none"/><path d="M18 35c3-3 9-3 12 0-3 3-9 3-12 0z" fill="#e8574a" stroke="none"/>'),Xa("#9ccbe8",hS+'<path d="M17 34q7-7 14 0"/><path d="M14 25v13M34 25v13" stroke="#2f7fd6" stroke-width="5"/>'),Xa("#ef6a4a",'<path d="M12 16l8 4M36 16l-8 4"/><path d="M17 23v2M31 23v2" stroke-width="4"/><path d="M15 34l4-3 5 3 5-3 4 3"/>'),Xa("#86c98f",'<path d="M12 18h9M27 18h9" stroke-width="3.5"/><path d="M18 20v3M33 20v3" stroke-width="4"/><path d="M16 31q8 5 17-3"/>')],po=n=>`<svg viewBox="0 0 32 32" stroke="#2a1a1e" stroke-width="2.3">${n}</svg>`,j0={hielo:po('<path d="M16 4v24M6 10l20 12M26 10L6 22M12 6l4 3 4-3M12 26l4-3 4 3" stroke="#2f7fd6"/>'),viento:po('<path d="M4 12h16a4 4 0 1 0-4-4M4 18h21a4 4 0 1 1-4 4M4 24h9" stroke="#17807b"/>'),gigante:po('<circle cx="18" cy="17" r="11" fill="#ee5f96"/><circle cx="5" cy="26" r="2.5" fill="#fff"/><path d="M12 12q2-3 6-3" stroke="#fff"/>'),espejo:po('<path d="M16 4v24" stroke-dasharray="3 4"/><path d="M12 10L4 16l8 6zM20 10l8 6-8 6z" fill="#8d5fc4"/>'),iman:po('<path d="M7 5v12a9 9 0 0 0 18 0V5h-6v12a3 3 0 0 1-6 0V5z" fill="#dc3a4b"/><path d="M7 10h6M19 10h6"/>'),repetir:po('<path d="M8 13h11a6 6 0 1 1 0 12h-6M13 7l-6 6 6 6" stroke="#cf2f2a" stroke-width="3"/>')};var ad=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};let i=typeof global<"u"?global:void 0;if(i&&typeof i.WebSocket<"u")return{type:"native",wsConstructor:i.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let s=globalThis.process;if(s){let r=s.versions;if(r&&r.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},ld=ad;var Y0="2.121.0";var $0=`realtime-js/${Y0}`,Dh="1.0.0",cd="2.0.0",J0=cd;var Z0=1e4,K0=15e3,Q0=1e4;var eg=100;var Hi={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Uh={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var qa={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var Oh=class n{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=n.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??n.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let i=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(i))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,i;let s=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,s)}_encodeJsonUserBroadcastPush(e){var t,i;let s=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:{},o=new TextEncoder().encode(JSON.stringify(s)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,o)}_encodeUserBroadcastPush(e,t,i){var s,r;let o=new TextEncoder,a=o.encode(e.topic),l=o.encode((s=e.ref)!==null&&s!==void 0?s:""),c=o.encode((r=e.join_ref)!==null&&r!==void 0?r:""),h=o.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},f=o.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(c.length>255)throw new Error(`joinRef length ${c.length} exceeds maximum of 255`);if(l.length>255)throw new Error(`ref length ${l.length} exceeds maximum of 255`);if(a.length>255)throw new Error(`topic length ${a.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`userEvent length ${h.length} exceeds maximum of 255`);if(f.length>255)throw new Error(`metadata length ${f.length} exceeds maximum of 255`);let d=this.USER_BROADCAST_PUSH_META_LENGTH+c.length+l.length+a.length+h.length+f.length,p=new ArrayBuffer(this.HEADER_LENGTH+d),y=new DataView(p),x=new Uint8Array(p),v=0;y.setUint8(v++,this.KINDS.userBroadcastPush),y.setUint8(v++,c.length),y.setUint8(v++,l.length),y.setUint8(v++,a.length),y.setUint8(v++,h.length),y.setUint8(v++,f.length),y.setUint8(v++,t),x.set(c,v),v+=c.length,x.set(l,v),v+=l.length,x.set(a,v),v+=a.length,x.set(h,v),v+=h.length,x.set(f,v),v+=f.length;var S=new Uint8Array(p.byteLength+i.byteLength);return S.set(new Uint8Array(p),0),S.set(new Uint8Array(i),p.byteLength),S.buffer}decode(e,t){if(this._isArrayBuffer(e)){let i=this._binaryDecode(e);return t(i)}if(typeof e=="string"){let i=JSON.parse(e),[s,r,o,a,l]=i;return t({join_ref:s,ref:r,topic:o,event:a,payload:l})}return t({})}_binaryDecode(e){let t=new DataView(e),i=t.getUint8(0),s=new TextDecoder;if(i===this.KINDS.userBroadcast)return this._decodeUserBroadcast(e,t,s)}_decodeUserBroadcast(e,t,i){let s=t.getUint8(1),r=t.getUint8(2),o=t.getUint8(3),a=t.getUint8(4),l=this.HEADER_LENGTH+4,c=i.decode(e.slice(l,l+s));l=l+s;let h=i.decode(e.slice(l,l+r));l=l+r;let u=i.decode(e.slice(l,l+o));l=l+o;let f=e.slice(l,e.byteLength),d=a===this.JSON_ENCODING?JSON.parse(i.decode(f)):f,p={type:this.BROADCAST_EVENT,event:h,payload:d};return o>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([i])=>t.includes(i)))}};Oh.DEFAULT_METADATA_KEYS=["persist"];var tg=Oh;var Gt;(function(n){n.abstime="abstime",n.bool="bool",n.date="date",n.daterange="daterange",n.float4="float4",n.float8="float8",n.int2="int2",n.int4="int4",n.int4range="int4range",n.int8="int8",n.int8range="int8range",n.json="json",n.jsonb="jsonb",n.money="money",n.numeric="numeric",n.oid="oid",n.reltime="reltime",n.text="text",n.time="time",n.timestamp="timestamp",n.timestamptz="timestamptz",n.timetz="timetz",n.tsrange="tsrange",n.tstzrange="tstzrange"})(Gt||(Gt={}));var ud=(n,e,t={})=>{var i;let s=(i=t.skipTypes)!==null&&i!==void 0?i:[];return e?Object.keys(e).reduce((r,o)=>(r[o]=uS(o,n,e,s),r),{}):{}},uS=(n,e,t,i)=>{let s=e.find(a=>a.name===n),r=s?.type,o=t[n];return r&&!i.includes(r)?ng(r,o):hd(o)},ng=(n,e)=>{if(n.charAt(0)==="_"){let t=n.slice(1,n.length);return mS(e,t)}switch(n){case Gt.bool:return fS(e);case Gt.float4:case Gt.float8:case Gt.int2:case Gt.int4:case Gt.int8:case Gt.numeric:case Gt.oid:return dS(e);case Gt.json:case Gt.jsonb:return pS(e);case Gt.timestamp:return gS(e);case Gt.abstime:case Gt.date:case Gt.daterange:case Gt.int4range:case Gt.int8range:case Gt.money:case Gt.reltime:case Gt.text:case Gt.time:case Gt.timestamptz:case Gt.timetz:case Gt.tsrange:case Gt.tstzrange:return hd(e);default:return hd(e)}},hd=n=>n,fS=n=>{switch(n){case"t":return!0;case"f":return!1;default:return n}},dS=n=>{if(typeof n=="string"){let e=parseFloat(n);if(!Number.isNaN(e))return e}return n},pS=n=>{if(typeof n=="string")try{return JSON.parse(n)}catch{return n}return n},mS=(n,e)=>{if(typeof n!="string")return n;let t=n.length-1,i=n[t];if(n[0]==="{"&&i==="}"){let r,o=n.slice(1,t);try{r=JSON.parse("["+o+"]")}catch{r=o?o.split(","):[]}return r.map(a=>ng(e,a))}return n},gS=n=>typeof n=="string"?n.replace(" ","T"):n,Fh=n=>{let e=new URL(n);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var xo=n=>typeof n=="function"?n:function(){return n},_S=typeof self<"u"?self:null,go=typeof window<"u"?window:null,Wi=_S||go||globalThis,vS="2.0.0",yS=1e4,MS=1e3,bS=100,Xi={connecting:0,open:1,closing:2,closed:3},Wn={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},cs={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},fd={longpoll:"longpoll",websocket:"websocket"},SS={complete:4},dd="base64url.bearer.phx.",Bh=class{constructor(n,e,t,i){this.channel=n,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=i,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(n){this.timeout=n,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(n,e){return this.hasReceived(n)&&e(this.receivedResp.response),this.recHooks.push({status:n,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:n,response:e,_ref:t}){this.recHooks.filter(i=>i.status===n).forEach(i=>i.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,n=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=n,this.matchReceive(n)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(n){return this.receivedResp&&this.receivedResp.status===n}trigger(n,e){this.channel.trigger(this.refEvent,{status:n,response:e})}},ig=class{constructor(n,e){this.callback=n,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},TS=class{constructor(n,e,t){this.state=Wn.closed,this.topic=n,this.params=xo(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Bh(this,cs.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new ig(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=Wn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(i=>i.send()),this.pushBuffer=[]}),this.joinPush.receive("error",i=>{this.state=Wn.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=Wn.closed,this.socket.remove(this)}),this.onError(i=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.isJoining()&&this.joinPush.reset(),this.state=Wn.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Bh(this,cs.leave,xo({}),this.timeout).send(),this.state=Wn.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(cs.reply,(i,s)=>{this.trigger(this.replyEventName(s),i)})}join(n=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=n,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(n=>n.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=Wn.closed,this.bindings=[]}onClose(n){this.on(cs.close,n)}onError(n){return this.on(cs.error,e=>n(e))}on(n,e){let t=this.bindingRef++;return this.bindings.push({event:n,ref:t,callback:e}),t}off(n,e){this.bindings=this.bindings.filter(t=>!(t.event===n&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(n,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${n}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let i=new Bh(this,n,function(){return e},t);return this.canPush()?i.send():(i.startTimeout(),this.pushBuffer.push(i)),i}leave(n=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=Wn.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(cs.close,"leave")},t=new Bh(this,cs.leave,xo({}),n);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(n,e,t){return e}filterBindings(n,e,t){return!0}isMember(n,e,t,i){return this.topic!==n?!1:i&&i!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:n,event:e,payload:t,joinRef:i}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(n=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=Wn.joining,this.joinPush.resend(n))}trigger(n,e,t,i){let s=this.onMessage(n,e,t,i);if(e&&!s)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let r=this.bindings.filter(o=>o.event===n&&this.filterBindings(o,e,t));for(let o=0;o<r.length;o++)r[o].callback(s,t,i||this.joinRef())}replyEventName(n){return`chan_reply_${n}`}isClosed(){return this.state===Wn.closed}isErrored(){return this.state===Wn.errored}isJoined(){return this.state===Wn.joined}isJoining(){return this.state===Wn.joining}isLeaving(){return this.state===Wn.leaving}},kh=class{static request(n,e,t,i,s,r,o){if(Wi.XDomainRequest){let a=new Wi.XDomainRequest;return this.xdomainRequest(a,n,e,i,s,r,o)}else if(Wi.XMLHttpRequest){let a=new Wi.XMLHttpRequest;return this.xhrRequest(a,n,e,t,i,s,r,o)}else{if(Wi.fetch&&Wi.AbortController)return this.fetchRequest(n,e,t,i,s,r,o);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(n,e,t,i,s,r,o){let a={method:n,headers:t,body:i},l=null;if(s){l=new AbortController;let c=setTimeout(()=>l.abort(),s);a.signal=l.signal}return Wi.fetch(e,a).then(c=>c.text()).then(c=>this.parseJSON(c)).then(c=>o&&o(c)).catch(c=>{c.name==="AbortError"&&r?r():o&&o(null)}),l}static xdomainRequest(n,e,t,i,s,r,o){return n.timeout=s,n.open(e,t),n.onload=()=>{let a=this.parseJSON(n.responseText);o&&o(a)},r&&(n.ontimeout=r),n.onprogress=()=>{},n.send(i),n}static xhrRequest(n,e,t,i,s,r,o,a){n.open(e,t,!0),n.timeout=r;for(let[l,c]of Object.entries(i))n.setRequestHeader(l,c);return n.onerror=()=>a&&a(null),n.onreadystatechange=()=>{if(n.readyState===SS.complete&&a){let l=this.parseJSON(n.responseText);a(l)}},o&&(n.ontimeout=o),n.send(s),n}static parseJSON(n){if(!n||n==="")return null;try{return JSON.parse(n)}catch{return console&&console.log("failed to parse JSON response",n),null}}static serialize(n,e){let t=[];for(var i in n){if(!Object.prototype.hasOwnProperty.call(n,i))continue;let s=e?`${e}[${i}]`:i,r=n[i];typeof r=="object"?t.push(this.serialize(r,s)):t.push(encodeURIComponent(s)+"="+encodeURIComponent(r))}return t.join("&")}static appendParams(n,e){if(Object.keys(e).length===0)return n;let t=n.match(/\?/)?"&":"?";return`${n}${t}${this.serialize(e)}`}},wS=n=>{let e="",t=new Uint8Array(n),i=t.byteLength;for(let s=0;s<i;s++)e+=String.fromCharCode(t[s]);return btoa(e)},mo=class{constructor(n,e){e&&e.length===2&&e[1].startsWith(dd)&&(this.authToken=atob(e[1].slice(dd.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(n),this.readyState=Xi.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(n){return n.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+fd.websocket),"$1/"+fd.longpoll)}endpointURL(){return kh.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(n,e,t){this.close(n,e,t),this.readyState=Xi.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Xi.open||this.readyState===Xi.connecting}poll(){let n={Accept:"application/json"};this.authToken&&(n["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",n,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:i,messages:s}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=i}else t=0;switch(t){case 200:s.forEach(r=>{setTimeout(()=>this.onmessage({data:r}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Xi.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(n){typeof n!="string"&&(n=wS(n)),this.currentBatch?this.currentBatch.push(n):this.awaitingBatchAck?this.batchBuffer.push(n):(this.currentBatch=[n],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(n,e=0){this.awaitingBatchAck=!0;let t=e+bS,i=n.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},i.join(`
`),()=>this.onerror("timeout"),s=>{!s||s.status!==200?(this.awaitingBatchAck=!1,this.onerror(s&&s.status),this.closeAndRetry(1011,"internal server error",!1)):t<n.length?this.batchSend(n,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(n,e,t){for(let s of this.reqs)s.abort();this.readyState=Xi.closed;let i=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:n,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",i)):this.onclose(i)}ajax(n,e,t,i,s){let r,o=()=>{this.reqs.delete(r),i()};r=kh.request(n,this.endpointURL(),e,t,this.timeout,o,a=>{this.reqs.delete(r),this.isActive()&&s(a)}),this.reqs.add(r)}},sg=class ja{constructor(e,t={}){let i=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(i.state,s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel.joinRef(),this.state=ja.syncState(this.state,s,r,o),this.pendingDiffs.forEach(l=>{this.state=ja.syncDiff(this.state,l,r,o)}),this.pendingDiffs=[],a()}),this.channel.on(i.diff,s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=ja.syncDiff(this.state,s,r,o),a())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return ja.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,i,s){let r=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let o=Object.create(null),a=Object.create(null);return this.map(r,(l,c)=>{t[l]||(a[l]=c)}),this.map(t,(l,c)=>{let h=r[l];if(h){let u=c.metas.map(y=>y.phx_ref),f=h.metas.map(y=>y.phx_ref),d=c.metas.filter(y=>f.indexOf(y.phx_ref)<0),p=h.metas.filter(y=>u.indexOf(y.phx_ref)<0);d.length>0&&(o[l]=c,o[l].metas=d),p.length>0&&(a[l]=this.clone(h),a[l].metas=p)}else o[l]=c}),this.syncDiff(r,{joins:o,leaves:a},i,s)}static syncDiff(e,t,i,s){e=this.toNullProtoObj(e);let{joins:r,leaves:o}=this.clone(t);return i||(i=function(){}),s||(s=function(){}),this.map(r,(a,l)=>{let c=e[a];if(e[a]=this.clone(l),c){let h=e[a].metas.map(f=>f.phx_ref),u=c.metas.filter(f=>h.indexOf(f.phx_ref)<0);e[a].metas.unshift(...u)}i(a,c,l)}),this.map(o,(a,l)=>{let c=e[a];if(!c)return;let h=l.metas.map(u=>u.phx_ref);c.metas=c.metas.filter(u=>h.indexOf(u.phx_ref)<0),s(a,c,l),c.metas.length===0&&delete e[a]}),e}static list(e,t){return t||(t=function(i,s){return s}),this.map(e,(i,s)=>t(i,s))}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(i=>{t[i]=e[i]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},zh={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(n,e){if(n.payload.constructor===ArrayBuffer)return e(this.binaryEncode(n));{let t=[n.join_ref,n.ref,n.topic,n.event,n.payload];return e(JSON.stringify(t))}},decode(n,e){if(n.constructor===ArrayBuffer)return e(this.binaryDecode(n));{let[t,i,s,r,o]=JSON.parse(n);return e({join_ref:t,ref:i,topic:s,event:r,payload:o})}},binaryEncode(n){let{join_ref:e,ref:t,event:i,topic:s,payload:r}=n,o=new TextEncoder,a=o.encode(e),l=o.encode(t),c=o.encode(s),h=o.encode(i);this.assertFieldSize(a.byteLength,"join_ref"),this.assertFieldSize(l.byteLength,"ref"),this.assertFieldSize(c.byteLength,"topic"),this.assertFieldSize(h.byteLength,"event");let u=this.META_LENGTH+a.byteLength+l.byteLength+c.byteLength+h.byteLength,f=new ArrayBuffer(this.HEADER_LENGTH+u),d=new Uint8Array(f),p=new DataView(f),y=0;p.setUint8(y++,this.KINDS.push),p.setUint8(y++,a.byteLength),p.setUint8(y++,l.byteLength),p.setUint8(y++,c.byteLength),p.setUint8(y++,h.byteLength),d.set(a,y),y+=a.byteLength,d.set(l,y),y+=l.byteLength,d.set(c,y),y+=c.byteLength,d.set(h,y),y+=h.byteLength;var x=new Uint8Array(f.byteLength+r.byteLength);return x.set(d,0),x.set(new Uint8Array(r),f.byteLength),x.buffer},assertFieldSize(n,e){if(n>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${n} bytes`)},binaryDecode(n){let e=new DataView(n),t=e.getUint8(0),i=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(n,e,i);case this.KINDS.reply:return this.decodeReply(n,e,i);case this.KINDS.broadcast:return this.decodeBroadcast(n,e,i)}},decodePush(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),o=this.HEADER_LENGTH+this.META_LENGTH-1,a=t.decode(n.slice(o,o+i));o=o+i;let l=t.decode(n.slice(o,o+s));o=o+s;let c=t.decode(n.slice(o,o+r));o=o+r;let h=n.slice(o,n.byteLength);return{join_ref:a,ref:null,topic:l,event:c,payload:h}},decodeReply(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),o=e.getUint8(4),a=this.HEADER_LENGTH+this.META_LENGTH,l=t.decode(n.slice(a,a+i));a=a+i;let c=t.decode(n.slice(a,a+s));a=a+s;let h=t.decode(n.slice(a,a+r));a=a+r;let u=t.decode(n.slice(a,a+o));a=a+o;let f=n.slice(a,n.byteLength),d={status:u,response:f};return{join_ref:l,ref:c,topic:h,event:cs.reply,payload:d}},decodeBroadcast(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),r=this.HEADER_LENGTH+2,o=t.decode(n.slice(r,r+i));r=r+i;let a=t.decode(n.slice(r,r+s));r=r+s;let l=n.slice(r,n.byteLength);return{join_ref:null,ref:null,topic:o,event:a,payload:l}}},rg=class{constructor(n,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||yS,this.transport=e.transport||Wi.WebSocket||mo,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Wi&&Wi.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=zh.encode.bind(zh),this.defaultDecoder=zh.decode.bind(zh),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==mo?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let i=null;go&&go.addEventListener&&(go.addEventListener("pagehide",s=>{this.conn&&(this.disconnect(),i=this.connectClock)}),go.addEventListener("pageshow",s=>{i===this.connectClock&&(i=null,this.connect())}),go.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=s=>e.rejoinAfterMs?e.rejoinAfterMs(s):[1e3,2e3,5e3][s-1]||1e4,this.reconnectAfterMs=s=>e.reconnectAfterMs?e.reconnectAfterMs(s):[10,50,100,150,200,250,500,1e3,2e3][s-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(s,r,o)=>{console.log(`${s}: ${r}`,o)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=xo(e.params||{}),this.endPoint=`${n}/${fd.websocket}`,this.vsn=e.vsn||vS,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new ig(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&xo(e.authToken)}getLongPollTransport(){return mo}replaceTransport(n){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=n}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let n=kh.appendParams(kh.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return n.charAt(0)!=="/"?n:n.charAt(1)==="/"?`${this.protocol()}:${n}`:`${this.protocol()}://${location.host}${n}`}disconnect(n,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,n&&n()},e,t)}connect(n){n&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=xo(n)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==mo?this.connectWithFallback(mo,this.longPollFallbackMs):this.transportConnect())}log(n,e,t){this.logger&&this.logger(n,e,t)}hasLogger(){return this.logger!==null}onOpen(n){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,n]),e}onClose(n){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,n]),e}onError(n){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,n]),e}onMessage(n){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,n]),e}onHeartbeat(n){this.heartbeatCallback=n}ping(n){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let i=this.onMessage(s=>{s.ref===e&&(this.off([i]),n(Date.now()-t))});return!0}transportName(n){return n===mo?"LongPoll":n.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let n;this.authToken&&(n=["phoenix",`${dd}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),n),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(n){return this.sessionStore&&this.sessionStore.getItem(n)}storeSession(n,e){this.sessionStore&&this.sessionStore.setItem(n,e)}connectWithFallback(n,e=2500){clearTimeout(this.fallbackTimer);let t=!1,i=!0,s,r,o=this.transportName(n),a=l=>{this.log("transport",`falling back to ${o}...`,l),this.off([s,r]),i=!1,this.replaceTransport(n),this.transportConnect()};if(this.getSession(`phx:fallback:${o}`))return a("memorized");this.fallbackTimer=setTimeout(a,e),r=this.onError(l=>{this.log("transport","error",l),i&&!t&&(clearTimeout(this.fallbackTimer),a(l))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!i){let l=this.transportName(n);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${l}`,"true"),this.log("transport",`established ${l} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(a,e),this.ping(l=>{this.log("transport","connected to primary after",l),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(n){this.log("error","error in heartbeat callback",n)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),MS,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(n,e,t){if(!this.conn)return n&&n();let i=this.conn;this.waitForBufferDone(i,()=>{e?i.close(e,t||""):i.close(),this.waitForSocketClosed(i,()=>{this.conn===i&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),n&&n()})})}waitForBufferDone(n,e,t=1){if(t===5||!n.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(n,e,t+1)},150*t)}waitForSocketClosed(n,e,t=1){if(t===5||n.readyState===Xi.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(n,e,t+1)},150*t)}onConnClose(n){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",n),this.triggerChanError(n),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",n)}onConnError(n){this.hasLogger()&&this.log("transport","error",n);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",n,e,t),(e===this.transport||t>0)&&this.triggerChanError(n)}triggerChanError(n){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(cs.error,n)})}connectionState(){switch(this.conn&&this.conn.readyState){case Xi.connecting:return"connecting";case Xi.open:return"open";case Xi.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(n){this.off(n.stateChangeRefs),this.channels=this.channels.filter(e=>e!==n)}off(n){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>n.indexOf(t)===-1)}channel(n,e={}){let t=new TS(n,e,this);return this.channels.push(t),t}push(n){if(this.hasLogger()){let{topic:e,event:t,payload:i,ref:s,join_ref:r}=n;this.log("push",`${e} ${t} (${r}, ${s})`,i)}this.isConnected()?this.encode(n,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(n,e=>this.conn.send(e)))}makeRef(){let n=this.ref+1;return n===this.ref?this.ref=0:this.ref=n,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(n){this.log("error","error in heartbeat callback",n)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(n){this.log("error","error in heartbeat callback",n)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(n=>n()),this.sendBuffer=[])}onConnMessage(n){this.decode(n.data,e=>{let{topic:t,event:i,payload:s,ref:r,join_ref:o}=e;if(r&&r===this.pendingHeartbeatRef){let a=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(s.status==="ok"?"ok":"error",a)}catch(l){this.log("error","error in heartbeat callback",l)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${s.status||""} ${t} ${i} ${r&&"("+r+")"||""}`.trim(),s);for(let a=0;a<this.channels.length;a++){let l=this.channels[a];l.isMember(t,i,s,o)&&l.trigger(i,s,r,o)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(n,...e){try{this.stateChangeCallbacks[n].forEach(([t,i])=>{try{i(...e)}catch(s){this.log("error",`error in ${n} callback`,s)}})}catch(t){this.log("error",`error triggering ${n} callbacks`,t)}}leaveOpenTopic(n){let e=this.channels.find(t=>t.topic===n&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${n}"`),e.leave())}};var Ya=class n{constructor(e,t){let i=AS(t);this.presence=new sg(e.getChannel(),i),this.presence.onJoin((s,r,o)=>{let a=n.onJoinPayload(s,r,o);e.getChannel().trigger("presence",a)}),this.presence.onLeave((s,r,o)=>{let a=n.onLeavePayload(s,r,o);e.getChannel().trigger("presence",a)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return n.transformState(this.presence.state)}static transformState(e){return e=ES(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{let s=e[i];return t[i]=Gh(s),t},{})}static onJoinPayload(e,t,i){let s=og(t),r=Gh(i);return{event:"join",key:e,currentPresences:s,newPresences:r}}static onLeavePayload(e,t,i){let s=og(t),r=Gh(i);return{event:"leave",key:e,currentPresences:s,leftPresences:r}}};function Gh(n){return n.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),i=Object.defineProperties({},t);return i.presence_ref=i.phx_ref,delete i.phx_ref,delete i.phx_ref_prev,i})}function ES(n){return JSON.parse(JSON.stringify(n))}function AS(n){return n?.events&&{events:n.events}}function og(n){return n?.metas?Gh(n):[]}var pd;(function(n){n.SYNC="sync",n.JOIN="join",n.LEAVE="leave"})(pd||(pd={}));var _o=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Ya(this.channel.channelAdapter,t)}};function ag(n){if(n instanceof Error)return n;if(typeof n=="string")return new Error(n);if(n&&typeof n=="object"){let e=n;if(typeof e.code=="number"){let t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:n})}return new Error("channel error: transport failure",{cause:n})}return new Error("channel error: connection lost")}var $a=class{constructor(e,t,i){let s=CS(i);this.channel=e.getSocket().channel(t,s),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,i){let s;try{s=this.channel.push(e,t,i)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>eg){let r=this.channel.pushBuffer.shift();r.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${r.event}`,r.payload())}return s}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Hi.joined}isJoined(){return this.state===Hi.joined}isJoining(){return this.state===Hi.joining}isClosed(){return this.state===Hi.closed}isLeaving(){return this.state===Hi.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function CS(n){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},n.config)}}var RS=/[,()"\\]/,PS=n=>RS.test(n)||n!==n.trim(),IS=n=>`"${n.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,lg=n=>{let e=n===null?"null":String(n);return PS(e)?IS(e):e},LS=n=>n===null?"null":String(n),NS=(n,e)=>{if(n==="in"){let t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(s=>lg(s)).join(",")})`}return n==="is"?`is.${LS(e)}`:`${n}.${lg(e)}`},vo=class{constructor(){this.filters=[]}add(e,t,i,s=!1){let r=s?"not.":"";return this.filters.push(`${e}=${r}${NS(t,i)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,i){return this.add(e,t,i,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var md;(function(n){n.ALL="*",n.INSERT="INSERT",n.UPDATE="UPDATE",n.DELETE="DELETE"})(md||(md={}));var Ns;(function(n){n.BROADCAST="broadcast",n.PRESENCE="presence",n.POSTGRES_CHANGES="postgres_changes",n.SYSTEM="system"})(Ns||(Ns={}));var qi;(function(n){n.SUBSCRIBED="SUBSCRIBED",n.TIMED_OUT="TIMED_OUT",n.CLOSED="CLOSED",n.CHANNEL_ERROR="CHANNEL_ERROR"})(qi||(qi={}));var yo=class n{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},i){var s,r;if(this.topic=e,this.params=t,this.socket=i,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new $a(this.socket.socketAdapter,e,this.params),this.presence=new _o(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Fh(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((r=(s=this.params.config)===null||s===void 0?void 0:s.broadcast)===null||r===void 0)&&r.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var i,s,r,o;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:a,presence:l,private:c,postgres_changes_options:h}}=this.params,u=(s=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(x=>x.filter))!==null&&s!==void 0?s:[],f=!!this.bindings[Ns.PRESENCE]&&this.bindings[Ns.PRESENCE].length>0||((r=this.params.config.presence)===null||r===void 0?void 0:r.enabled)===!0,d={},p=Object.assign({broadcast:a,presence:Object.assign(Object.assign({},l),{enabled:f}),postgres_changes:u,private:c},h?{postgres_changes_options:h}:{});this.socket.accessTokenValue&&(d.access_token=this.socket.accessTokenValue),this._onError(x=>{e?.(qi.CHANNEL_ERROR,ag(x))}),this._onClose(()=>e?.(qi.CLOSED)),this.updateJoinPayload(Object.assign({config:p},d)),this._updateFilterMessage();let y=h?.wait&&u.length>0?Math.max(t,((o=h.timeout)!==null&&o!==void 0?o:K0)+Q0):t;this.channelAdapter.subscribe(y).receive("ok",async({postgres_changes:x})=>{if(this.socket._isManualToken()||this.socket.setAuth(),x===void 0){e?.(qi.SUBSCRIBED);return}this._updatePostgresBindings(x,e)}).receive("error",x=>{this.state=Hi.errored;let v=Object.values(x).join(", ")||"error";e?.(qi.CHANNEL_ERROR,new Error(v,{cause:x}))}).receive("timeout",()=>{e?.(qi.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var i;let s=this.bindings.postgres_changes,r=(i=s?.length)!==null&&i!==void 0?i:0,o=[];for(let a=0;a<r;a++){let l=s[a],{filter:{event:c,schema:h,table:u,filter:f}}=l,d=e&&e[a];if(d&&d.event===c&&n.isFilterValueEqual(d.schema,h)&&n.isFilterValueEqual(d.table,u)&&n.isFilterValueEqual(d.filter,f))o.push(Object.assign(Object.assign({},l),{id:d.id}));else{this.unsubscribe(),this.state=Hi.errored,t?.(qi.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=o,this.state!=Hi.errored&&t&&t(qi.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){let s=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),r=e===Ns.PRESENCE||e===Ns.POSTGRES_CHANGES;if(s&&r)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,i)}async httpSend(e,t,i={}){var s;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));let r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),o={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":r?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(o.Authorization=`Bearer ${this.socket.accessTokenValue}`);let a=new URL(this.broadcastEndpointURL);if(a.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&a.searchParams.set("private","true"),i.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let u=typeof i.persist=="object"?i.persist.ttl:void 0;u===void 0?a.searchParams.set("persist","true"):a.searchParams.set("persist[ttl]",String(u))}let l={method:"POST",headers:o,body:r?t:JSON.stringify(t)},c=await this._fetchWithTimeout(a.toString(),l,(s=i.timeout)!==null&&s!==void 0?s:this.timeout);if(c.status===202)return{success:!0};if(c.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let h=c.statusText;try{let u=await c.json();h=u.error||u.message||h}catch{}return Promise.reject(new Error(h))}async send(e,t={}){var i,s;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===Dh)){let r=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",r):console.error(r),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let r="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",r):console.warn(r);let{event:o,payload:a}=e;if(e.persist){let h="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}let l={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(l.Authorization=`Bearer ${this.socket.accessTokenValue}`);let c={method:"POST",headers:l,body:JSON.stringify({messages:[{topic:this.subTopic,event:o,payload:a,private:this.private}]})};try{let h=await this._fetchWithTimeout(this.broadcastEndpointURL,c,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((s=h.body)===null||s===void 0?void 0:s.cancel()),h.ok?"ok":"error"}catch(h){return h instanceof Error&&h.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var o,a,l,c;let h=this.channelAdapter.push(e.type,e,(o=t.timeout)!==null&&o!==void 0?o:this.timeout);e.type==="broadcast"&&!(!((c=(l=(a=this.params)===null||a===void 0?void 0:a.config)===null||l===void 0?void 0:l.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),h.receive("ok",()=>r("ok")),h.receive("error",u=>r(e.persist&&typeof u?.error=="string"?u.error:"error")),h.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,i){let s=new AbortController,r=setTimeout(()=>s.abort(),i),o=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),o}_on(e,t,i){var s;let r=e.toLocaleLowerCase(),o=t?.filter;if((o instanceof vo||typeof o=="object"&&o!==null&&typeof o.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:o.build()})),r===Ns.POSTGRES_CHANGES&&((s=this.bindings[r])===null||s===void 0?void 0:s.find(h=>n.isSamePostgresFilter(h.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;let a=this.channelAdapter.on(e,i),l={type:r,filter:t,callback:i,ref:a};return this.bindings[r]?this.bindings[r].push(l):this.bindings[r]=[l],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,i)=>{var s,r,o,a,l,c,h;let u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,i))return!1;let f=(s=this.bindings[u])===null||s===void 0?void 0:s.find(d=>d.ref===e.ref);if(!f)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in f){let d=f.id,p=(r=f.filter)===null||r===void 0?void 0:r.event;return d&&((o=t.ids)===null||o===void 0?void 0:o.includes(d))&&(p==="*"||p?.toLocaleLowerCase()===((a=t.data)===null||a===void 0?void 0:a.type.toLocaleLowerCase()))}else{let d=(c=(l=f?.filter)===null||l===void 0?void 0:l.event)===null||c===void 0?void 0:c.toLocaleLowerCase();return d==="*"||d===((h=t?.event)===null||h===void 0?void 0:h.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){let{close:i,error:s,leave:r,join:o}=Uh;return t&&[i,s,r,o].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,i)=>{if(typeof t=="object"&&"ids"in t){let s=t.data,{schema:r,table:o,commit_timestamp:a,type:l,errors:c}=s;return Object.assign(Object.assign({},{schema:r,table:o,commit_timestamp:a,eventType:l,new:{},old:{},errors:c}),this._getPayloadRecords(s))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let t in e.bindings)for(let i of e.bindings[t])this._on(i.type,i.filter,i.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var i,s,r,o;let a=(s=(i=e?.select)===null||i===void 0?void 0:i.join())!==null&&s!==void 0?s:void 0,l=(o=(r=t?.select)===null||r===void 0?void 0:r.join())!==null&&o!==void 0?o:void 0;return e?.event===t?.event&&n.isFilterValueEqual(e?.schema,t?.schema)&&n.isFilterValueEqual(e?.table,t?.table)&&n.isFilterValueEqual(e?.filter,t?.filter)&&a===l}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=ud(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=ud(e.columns,e.old_record)),t}};var Ja=class{constructor(e,t){this.socket=new rg(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,i,s=1e4){return new Promise(r=>{setTimeout(()=>r("timeout"),s),this.socket.disconnect(()=>{e(),r("ok")},t,i)})}push(e){this.socket.push(e)}log(e,t,i){this.socket.log(e,t,i)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==qa.connecting}isDisconnecting(){return this.socket.connectionState()==qa.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var cg={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},US=[1e3,2e3,5e3,1e4],OS=1e4;function FS(){let n=new Map;return{get length(){return n.size},clear(){n.clear()},getItem(e){return n.has(e)?n.get(e):null},key(e){var t;return(t=Array.from(n.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){n.delete(e)},setItem(e,t){n.set(e,String(t))}}}function BS(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return FS()}var zS=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,Mo=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var i;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new tg,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=r=>r?(...o)=>r(...o):(...o)=>fetch(...o),!(!((i=t?.params)===null||i===void 0)&&i.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;let s=this._initializeOptions(t);this.socketAdapter=new Ja(e,s),this.httpEndpoint=Fh(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async i=>{let s=await i.unsubscribe();return i.teardown(),s}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,i){this.socketAdapter.log(e,t,i)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||qa.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let i=`realtime:${e}`,s=this.getChannels().find(r=>r.topic===i);if(s)return s;{let r=new yo(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(r),r}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,i=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=i);try{await i}finally{this._authPromise===i&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let i,s=!1;if(e)i=e,s=!0;else if(this.accessToken)try{i=await this.accessToken()}catch(r){this.log("error","Error fetching access token from callback",r),i=this.accessTokenValue}else i=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:s&&(this._manuallySetToken=!0),this.accessTokenValue!=i&&(this.accessTokenValue=i,this.channels.forEach(r=>{let o={access_token:i,version:$0};r.updateJoinPayload(o),r.joinedOnce&&r.channelAdapter.isJoined()&&r.channelAdapter.push(Uh.access_token,{access_token:i})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,i)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,i))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let i=new Blob([zS],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}_initializeOptions(e){var t,i,s,r,o,a,l,c,h,u,f,d;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(i=e?.accessToken)!==null&&i!==void 0?i:null;let p={};p.timeout=(s=e?.timeout)!==null&&s!==void 0?s:Z0,p.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:cg.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(o=e?.disconnectOnEmptyChannelsAfterMs)!==null&&o!==void 0?o:2*((a=e?.heartbeatIntervalMs)!==null&&a!==void 0?a:cg.HEARTBEAT_INTERVAL),p.transport=(l=e?.transport)!==null&&l!==void 0?l:ld.getWebSocketConstructor(),p.params=e?.params,p.logger=e?.logger,p.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),p.sessionStorage=(c=e?.sessionStorage)!==null&&c!==void 0?c:BS(),p.reconnectAfterMs=(h=e?.reconnectAfterMs)!==null&&h!==void 0?h:(S=>US[S-1]||OS);let y,x,v=(u=e?.vsn)!==null&&u!==void 0?u:J0;switch(v){case Dh:y=(S,b)=>b(JSON.stringify(S)),x=(S,b)=>b(JSON.parse(S));break;case cd:y=this.serializer.encode.bind(this.serializer),x=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${v}`)}if(p.vsn=v,p.encode=(f=e?.encode)!==null&&f!==void 0?f:y,p.decode=(d=e?.decode)!==null&&d!==void 0?d:x,p.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,p.params=Object.assign(Object.assign({},p.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,p.autoSendHeartbeat=!this.worker}return p}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var kS="wss://npznphicfubuwexsbivt.supabase.co/realtime/v1",GS="sb_publishable_V864ijg1EeaAMc0lIYBlTw_3i2aPYtB",Vh="ABCDEFGHJKMNPQRTUVWXYZ2346789",hg=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>Vh[n%Vh.length]).join("");function ug(n,e,t){let i=new Mo(kS,{params:{apikey:GS},heartbeatIntervalMs:15e3}),s=!1,r=!0,o=null,a=0,l=()=>{if(!r)return;let h=o=i.channel("hoyo19-"+n,{config:{broadcast:{self:!1,ack:!1}}});h.on("broadcast",{event:"m"},({payload:u})=>{u&&typeof u=="object"&&e(u)}),h.subscribe(u=>{h!==o||!r||(s=u==="SUBSCRIBED",t(s),(u==="CHANNEL_ERROR"||u==="TIMED_OUT"||u==="CLOSED")&&(clearTimeout(a),a=setTimeout(()=>{h===o&&!s&&r&&(o=null,i.removeChannel(h).catch(()=>{}),l())},2500)))})};l();let c=()=>{!document.hidden&&r&&!i.isConnected()&&i.connect()};return document.addEventListener("visibilitychange",c),addEventListener("online",c),{manda:h=>{s&&o&&o.send({type:"broadcast",event:"m",payload:h})},get ok(){return s},salir(){r=!1,document.removeEventListener("visibilitychange",c),removeEventListener("online",c),clearTimeout(a),i.disconnect()}}}var yt=null,To,Ds,gd,si={efectos:!0,musica:!0};try{Object.assign(si,JSON.parse(localStorage.getItem("h19-sonido")||"{}"))}catch{}var Hh=()=>{try{localStorage.setItem("h19-sonido",JSON.stringify(si))}catch{}yt&&(To.gain.value=si.efectos?.9:0,Ds.gain.setTargetAtTime(si.musica?.3:0,yt.currentTime,.15))};function Za(){if(!yt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;yt=new n;let e=yt.createDynamicsCompressor();e.connect(yt.destination),To=yt.createGain(),Ds=yt.createGain(),To.connect(e);let t=yt.createDelay(.6),i=yt.createGain(),s=yt.createGain();t.delayTime.value=.27,i.gain.value=.26,s.gain.value=.22,Ds.connect(e),Ds.connect(t),t.connect(i),i.connect(t),t.connect(s),s.connect(e),gd=yt.createBuffer(1,yt.sampleRate,yt.sampleRate);let r=gd.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;Hh(),setInterval(HS,60)}yt.state!=="running"&&yt.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{yt&&(document.hidden?yt.suspend():yt.resume().catch(()=>{}))});function sn(n,e,t,i,s="sine",r=0,o=To){let a=yt.createOscillator(),l=yt.createGain(),c=yt.currentTime+r;a.type=s,a.frequency.setValueAtTime(n,c),e!==n&&a.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+t),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(i,c+.004),l.gain.exponentialRampToValueAtTime(1e-4,c+t),a.connect(l).connect(o),a.start(c),a.stop(c+t+.02)}function Xn(n,e,t,i,s=1,r=0,o="bandpass"){let a=yt.createBufferSource(),l=yt.createBiquadFilter(),c=yt.createGain(),h=yt.currentTime+r;a.buffer=gd,a.loop=!0,l.type=o,l.Q.value=s,l.frequency.setValueAtTime(n,h),l.frequency.exponentialRampToValueAtTime(e,h+t),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(i,h+Math.min(.03,t*.2)),c.gain.exponentialRampToValueAtTime(1e-4,h+t),a.connect(l).connect(c).connect(To),a.start(h,Math.random()*.5),a.stop(h+t+.02)}var yn=(n,e,t=0,i=To)=>{let s=440*2**((n-69)/12);sn(s,s,.55,e,"sine",t,i),sn(s*3.93,s*3.93,.09,e*.32,"sine",t,i)},VS={golpe:n=>{Xn(2600,1400,.05,.25+n*.5,1.5),sn(520,260,.08,.2+n*.35,"triangle")},pared:n=>{let e=Math.min(1,n/8);Xn(900,500,.06,.12+e*.5,2),sn(230+Math.random()*40,140,.09,.12+e*.4,"triangle")},bote:n=>{sn(150,80,.1,Math.min(.5,n*.07),"sine"),Xn(500,300,.06,Math.min(.3,n*.04))},choque:()=>{Xn(3400,2500,.04,.6,2),sn(900,700,.07,.4,"triangle")},golpeado:()=>{sn(200,110,.14,.4,"triangle"),Xn(700,400,.08,.3)},bumper:()=>{yn(84,.35),yn(91,.25,.05),sn(300,600,.1,.15,"triangle")},turbo:()=>Xn(500,3800,.5,.35,2.5),tubo:()=>{Xn(300,900,.7,.35,5),sn(130,260,.6,.12)},sale:()=>{sn(260,520,.12,.3),Xn(900,1500,.12,.25)},rizo:()=>Xn(400,2400,.8,.28,3),canon:()=>{for(let n=0;n<6;n++)Xn(5e3,4e3,.05,.12,3,n*.13)},disparo:()=>{sn(140,34,.5,.9),Xn(900,90,.5,.8,.7,0,"lowpass")},salto:()=>{sn(180,620,.25,.4,"triangle"),yn(79,.25,.05)},cuenta:()=>yn(72,.4),ya:()=>{yn(84,.45),yn(88,.35)},labio:()=>{sn(620,480,.05,.2,"triangle"),sn(600,460,.05,.14,"triangle",.06)},agua:()=>{Xn(1400,350,.55,.6,.8);for(let n=0;n<4;n++)sn(300+n*120,700+n*150,.08,.13,"sine",.15+n*.07)},fuera:()=>{sn(300,110,.4,.3,"triangle")},copa:()=>{sn(260,130,.1,.5,"triangle"),sn(220,120,.08,.35,"triangle",.1),sn(200,110,.07,.22,"triangle",.17),[72,76,79,84].forEach((n,e)=>yn(n,.32,.22+e*.075))},uno:()=>[72,76,79,84,88,91,96].forEach((n,e)=>yn(n,.34,.2+e*.07)),regalo:()=>[79,83,86,91].forEach((n,e)=>yn(n,.28,e*.055)),trampa:()=>{sn(500,160,.35,.25,"triangle"),yn(63,.3,.08),yn(62,.3,.2)},poder:()=>[67,74,79].forEach((n,e)=>yn(n,.28,e*.06)),toque:()=>Xn(1800,1300,.035,.2,2),reaccion:()=>{yn(83,.25),yn(88,.22,.07)},gana:()=>[60,64,67,72,67,72,76,79,84].forEach((n,e)=>yn(n,.36,e*.11)),cohete:()=>{sn(400,1500,.5,.05),Xn(300,90,.7,.35,.7,.5,"lowpass")}},Wt=(n,e=.5)=>{yt&&yt.state==="running"&&si.efectos&&VS[n]?.(e)},xd=[{v:104,n:8,ac:[[48,64,67,72],[53,65,69,72],[55,62,67,71],[48,64,67,72],[45,64,69,72],[53,65,69,72],[55,65,67,71],[48,64,67,72]],bajo:[1,0,0,1,0,0,1,0],ritmo:[0,0,1,0,1,0,0,1],mel:"76 . 79 . . 76 74 .|72 . . 77 . 76 74 .|74 . 71 . . 74 79 .|76 . . . . . 79 81|84 . 83 81 . 79 76 .|77 . 81 . . 79 77 .|79 . 77 74 . 71 74 .|72 . . . . . . ."},{v:138,n:6,ac:[[43,62,67,71],[43,62,67,71],[50,62,66,69],[50,62,66,72],[50,60,66,69],[50,62,66,72],[43,62,67,71],[48,64,67,72]],bajo:[1,0,0,0,0,0],ritmo:[0,0,1,0,1,0],mel:"79 . 78 . 79 .|83 . . . 79 .|81 . 78 . 74 .|72 . . . . .|78 . 76 . 78 .|81 . . . 78 .|79 . 74 . 71 .|72 . 76 . 79 ."},{v:150,n:6,ac:[[45,60,64,69],[40,59,64,68],[45,60,64,69],[50,62,65,69],[45,60,64,69],[40,59,62,68],[45,60,64,69],[40,59,64,68]],bajo:[1,0,0,0,0,0],ritmo:[0,0,1,0,1,0],mel:"88 . 84 . 81 .|83 . . 84 83 .|81 . 84 . 88 .|89 . . . 86 .|88 . 84 . 81 .|80 . 83 . 86 .|84 . 81 . . .|80 . 83 . 88 ."},{v:112,n:8,ac:[[45,60,64,67],[45,60,64,67],[50,62,65,69],[45,60,64,67],[43,59,62,67],[41,60,65,69],[40,59,64,67],[45,60,64,69]],bajo:[1,0,0,1,0,1,0,0],ritmo:[0,1,0,0,1,0,1,0],mel:"69 . 72 . 76 . . 74|72 . 69 . . 67 69 .|74 . 77 . 81 . 77 .|76 . . . 72 . 69 .|79 . 76 . 74 . . 71|72 . 69 . 65 . 69 .|71 . 74 . 76 . 79 .|81 . . . . . . ."},{v:126,n:6,ac:[[48,64,67,72],[45,64,69,72],[53,65,69,72],[55,62,67,71],[52,64,67,71],[45,64,69,72],[50,62,65,69],[55,65,67,71]],bajo:[1,0,0,0,0,0],ritmo:[0,0,1,0,1,0],mel:"91 . . 88 . 84|88 . . 84 . .|89 . 88 86 . 84|86 . . . . .|88 . . 91 . 95|93 . . 88 . .|86 . 89 93 . 91|95 . . . . ."}];xd.forEach(n=>n.mel=n.mel.split("|").flatMap(e=>e.trim().split(" ").map(t=>t==="."?0:+t)));var ii=null,bo=0,So=0,fg=n=>{ii!==xd[n]&&(ii=n===null?null:xd[n],bo=0,yt&&(So=yt.currentTime+.1))};function HS(){if(!yt||yt.state!=="running"||!ii)return;So<yt.currentTime-.3&&(So=yt.currentTime+.05);let n=30/ii.v;for(;So<yt.currentTime+.16;){let e=Math.floor(bo/ii.n)%ii.ac.length,t=bo%ii.n,i=ii.ac[e],s=So-yt.currentTime,r=Math.floor(bo/ii.mel.length)%4;if(si.musica){if(ii.bajo[t]){let a=440*2**((i[0]-69)/12);sn(a,a,.4,.34,"triangle",s,Ds)}ii.ritmo[t]&&i.slice(1).forEach(a=>yn(a,.1,s,Ds));let o=ii.mel[bo%ii.mel.length];o&&r!==3&&yn(o,.24,s+Math.random()*.008,Ds),r===3&&t%2===0&&yn(i[1+t/2%3]+12,.12,s,Ds)}bo++,So+=n}}var ae=n=>document.getElementById(n),Ud=["localhost","127.0.0.1"].includes(location.hostname),Sd=new URLSearchParams(location.search),Td="h19-"+(Ud&&Sd.get("p")?Sd.get("p")+"-":""),Jh=(n,e)=>{try{return JSON.parse(localStorage.getItem(Td+n))??e}catch{return e}},yr=(n,e)=>{try{e===null?localStorage.removeItem(Td+n):localStorage.setItem(Td+n,JSON.stringify(e))}catch{}},Od=matchMedia("(prefers-reduced-motion: reduce)").matches,rn=()=>performance.now()/1e3,bn=(n,e,t)=>Math.max(e,Math.min(t,n)),fs=n=>n.reduce((e,t)=>e+(t||0),0),ot=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},je={id:Math.random().toString(36).slice(2,10),nombre:"",col:0,dis:0,som:0,est:0,estrellas:0,mejor:{},hist:{},...Jh("perfil",{})},zs=()=>yr("perfil",je);zs();var Co=()=>({id:je.id,n:je.nombre,c:je.col,d:je.dis,s:je.som,e:je.est}),wd=n=>({id:String(n.id||"").slice(0,12),n:String(n.n||"Rival").slice(0,12),c:bn(n.c|0,0,7),d:bn(n.d|0,0,5),s:bn(n.s|0,0,8),e:bn(n.e|0,0,5)}),Qa={clasico:["Cl\xE1sico","Gana quien haga menos golpes."],carrera:["Carrera","Gana el hoyo quien la meta primero, sin importar los golpes."],caos:["Caos","Menos golpes, pero cada quien empieza cada hoyo con una trampa."]},Ed=["invita los tacos","escoge la pel\xEDcula","da un masaje de diez minutos","prepara el desayuno","manda un audio cantando","invita el helado","cumple un antojo","cuenta un secreto","escoge la pr\xF3xima cita","lava los trastes una semana","escribe una carta a mano","baila una canci\xF3n completa"],Ad=[...Mh.map((n,e)=>[n,()=>[0,1,2,3,4,5].map(t=>e*6+t)]),["Mezcla de 9",()=>WS()],["Gran tour de 30",()=>ui.map((n,e)=>e)]];function WS(){return Mh.flatMap((e,t)=>[0,1,2,3,4,5].map(i=>t*6+i).sort(()=>Math.random()-.5).slice(0,2)).sort(()=>Math.random()-.5).slice(0,9).sort((e,t)=>Math.floor(e/6)-Math.floor(t/6)||e-t)}var ks={hielo:["Hielo","Su pr\xF3ximo tiro resbala",1],viento:["Viento","Su pr\xF3ximo tiro se desv\xEDa",1],gigante:["Bola gigante","No cabe en la copa",1],espejo:["Espejo","Apunta al rev\xE9s",1],iman:["Im\xE1n","La copa jala tu bola",0],repetir:["Repetir","Borra tu \xFAltimo tiro",0]},Se={rec:5,modo:"clasico",trampas:!0,espejo:!1,apuesta:Ed[Math.floor(Math.random()*Ed.length)],l:[],...Jh("cfg",{}),pid:0},dt="inicio",un=!1,rt=!1,Lo=null,$i=null,De=null,Fd=0,jh=9e9,eu=!1,Cd=()=>({g:[],tc:[],hecho:!1,trampa:null,prox:{},s:{agua:0,tr:0,ch:0},caja:!1}),Te=Cd(),Xe=0,ke=null,te=null,ri=null,Pn=null,zt=null,Wh=0,ds=!1,Gs=0,Tg=0,Ro=!1;var Yi=0,Mr=()=>Date.now()/1e3+Fd,Vs=()=>Se.l.length,qn=()=>Xe>=Vs(),di=()=>De&&De.e,wi=ae("lienzo"),In=new mh({canvas:wi,antialias:!0,powerPreference:"high-performance"});In.shadowMap.enabled=!0;In.shadowMap.type=Sc;In.toneMapping=Ma;var Mn=new An(52,1,.1,250),we={x:0,y:0,z:0,yaw:0,pitch:.74,dist:6.6,ty:0,mapa:0,intro:0,temblor:0},Dt=null,xr=null,_r=null,Xt=null,Zh=[],hs=null,Us=null,Eo=0,XS=null,us=1,Fs=1,Bd=()=>{us=innerWidth,Fs=innerHeight,In.setPixelRatio(Math.min(devicePixelRatio||1,[2,1.5,1.1][Eo])),In.setSize(us,Fs,!1),Mn.aspect=us/Fs,Mn.fov=us>Fs?44:52,Mn.updateProjectionMatrix()};addEventListener("resize",Bd);Bd();function qS(){Dt&&(Dt.traverse(n=>{n.geometry&&n.geometry.dispose(),n.isInstancedMesh&&n.dispose(),n.isLight&&n.shadow?.map&&n.shadow.map.dispose();for(let e of[].concat(n.material||[])){e.map?.dispose();for(let t in e.uniforms||{})e.uniforms[t].value?.isTexture&&e.uniforms[t].value.dispose();[Vi].includes(e)||e.dispose()}}),Dt=null)}function Po(n){let e=G0(n.d,mr[n.c]),t=X0(n.s,mr[n.c]);return t&&(t.position.y=Pt*.82,e.add(t)),e.userData.som=t,e.userData.p=JSON.stringify(n),e}function tu(n,e){qS(),Dt=new Vr,ke={...h0(n),num:e};let t=ke.mundo,i=sd[t];Dt.add(N0(t)),Dt.fog=new Zo(i.niebla,...i.lejos),Dt.add(new $r(i.hc,i.hs,i.ph));let s=A0(ke,-.5);xr=O0(ke,s.userData.focos),Dt.add(s,xr),_r=C0(e===31?19:dt==="juego"&&!rt?Xe+1:e,"#cf2f2a",Se.espejo&&dt==="juego"),_r.position.set(ke.copa[0],ke.copaY,ke.copa[1]),Dt.add(_r);let r=xr.userData.caja,o=(r[0]+r[2])/2,a=(r[1]+r[3])/2,l=Math.max(r[2]-r[0],r[3]-r[1])/2+3,c=XS=new Jr(i.sol,i.ps);if(c.position.set(o+i.dir[0],i.dir[1]+2,a+i.dir[2]),c.target.position.set(o,0,a),c.castShadow=!0,c.shadow.mapSize.setScalar(Eo>1?1024:2048),Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.5,far:50}),c.shadow.normalBias=.03,c.shadow.bias=-5e-4,Dt.add(c,c.target),Xt=q0(Dt),Zh=[],dt==="juego"&&!rt&&Se.trampas&&e!==31)for(let[u,f]of ke.regalos||[]){let d=new Et;d.caja("#cf2f2a",0,-.17,0,.34,.34,.34),d.caja("#fff3db",0,-.175,0,.36,.35,.09),d.caja("#fff3db",0,-.175,0,.09,.35,.36);for(let x of[-1,1])d.geo(new Nt(.075,.025,6,14),"#fff3db",x*.07,.22,0,0,0,x*.5);let p=d.malla(),y=Gi(ke,u,f,99)?.y??0;p.position.set(u,y+.4,f),Dt.add(p),Zh.push({g:p,x:u,y,z:f})}hs=new Fi(new rs(.05,14).rotateX(-1.5708),new tn({color:"#ffffff",fog:!1,depthWrite:!1,transparent:!0,opacity:.95}),18),hs.frustumCulled=!1,hs.visible=!1,Dt.add(hs);let h=new Gn;h.moveTo(0,.24),h.lineTo(.19,-.1),h.lineTo(0,0),h.lineTo(-.19,-.1),Us=new Ct(new ws(h).rotateX(-1.5708),new tn({color:"#fff",side:pn,fog:!1})),Us.visible=!1,Dt.add(Us),wi.classList.toggle("espejo",dt==="juego"&&Se.espejo),fg(t)}var wg=n=>n>=Se.l.length?[l0,31]:[ui[Se.l[n]],Se.l[n]+1],jS=()=>rt?0:un?-.32:.32;function Kh(n,e){Xe=n;let[t,i]=wg(n);tu(t,i),Te.hecho=!1,Te.caja=!1,ds=!1,Gs=0,Ro=!1,Yi=0,Te.g[n]=Te.g[n]||0,Qh=0;let s=ke.tee[0]+jS(),r=[s,(Gi(ke,s,ke.tee[1],99)?.y??ke.teeY)+Pt,ke.tee[1]],o=e?.pos||r;te=cr(...o),ri={x:o[0],y:o[1],z:o[2]},Pn=Po(Co()),Pn.position.set(...o),Dt.add(Pn),zt=null,De&&(zt=Po(De.p),Dt.add(zt),De.buf=[]),e?.hecho&&(Te.hecho=!0,te.dentro=!0),Se.modo==="caos"&&!rt&&!e&&!qn()&&Gd(!0),we.x=o[0],we.y=o[1],we.z=o[2],zd(!0),we.mapa=0,we.dist=6.6,we.pitch=.74,we.intro=e||Od?0:1,we.introT=rn();let a=ke.par;ae("h-num").textContent=qn()?"19":n+1,ae("h-nom").textContent=ke.n,ae("h-par").textContent=qn()?"Un tiro cada quien":`Par ${a} \xB7 ${n+1} de ${Vs()}`,il(ke.n,qn()?"Un tiro cada quien: gana quien quede m\xE1s cerca":(n%6===0&&!rt?Mh[ke.mundo]+" \xB7 ":"")+"Par "+a,2400),ae("mini").hidden=!0,ae("ayuda").hidden=je.tiros!==void 0||!!e,Hs(),nu(),Ws(),cn(),YS=0}var YS=0,Qh=0;function zd(n){let e=Eh(ke,te.x,te.z).hacia,t=Math.atan2(e[0]-te.x,-(e[1]-te.z));if(we.ty=t,n)we.yaw=t;else{for(;we.ty-we.yaw>Math.PI;)we.ty-=2*Math.PI;for(;we.ty-we.yaw<-Math.PI;)we.ty+=2*Math.PI}}var Rd=()=>Se.modo==="carrera"&&!rt?99:10,Pd=()=>Se.modo==="carrera"&&!rt&&!qn()?ps[Xe]??1/0:0,ps={},Xh=0,No=()=>dt==="juego"&&te&&te.quieta&&!te.dentro&&!Te.hecho&&!Gs&&!we.intro&&Mr()>=Pd()&&!Yi;function kd(n,e){if(!No())return;let t=Te.prox;Te.prox={},ri={x:te.x,y:te.y,z:te.z},Ro=!1,te.hielo=!!t.hielo,te.iman=!!t.iman,te.viento=t.viento?(()=>{let i=Math.random()*6.28;return[Math.cos(i)*2.4,Math.sin(i)*2.4]})():null,t.gigante&&(te.r=Pt*2.1,te.y+=te.r-Pt),te.quieta=!1,te.vx=Math.sin(n)*e,te.vz=-Math.cos(n)*e,te.q=0,ds=!0,Tg=rn(),Te.g[Xe]++,je.tiros=(je.tiros||0)+1,ae("ayuda").hidden=!0,Wt("golpe",e/Th),Xt.polvo(te.x,te.y-te.r*.6,te.z,5+e,"#fff3db",.5+e/Th),e>9&&(we.temblor=.12),navigator.vibrate?.(8+e),Ei({t:"g"}),Hs(),cn(),Ws(),zs()}function dg(){te.r>Pt&&(te.y-=te.r-Pt,te.r=Pt),te.hielo=!1,te.viento=null,te.iman=!1;let n=ds;if(ds=!1,Ro||(ri={x:te.x,y:te.y,z:te.z}),Ro=!1,qn()&&n)return Te.tc[Xe]=Math.hypot(te.x-ke.copa[0],te.z-ke.copa[1]),nl();if(n&&Te.g[Xe]>=Rd())return zn("Diez golpes: seguimos al que sigue","malo"),nl();n&&zd(),cn(),Ws()}function nl(){Te.hecho=!0,!qn()&&Te.tc[Xe]===void 0&&(Te.tc[Xe]=te.dentro?Mr():0),cn(),Ws(),Hs(),nu()}var $S=(n,e)=>n===1?"\xA1Hoyo en uno!":{[-3]:"Albatros",[-2]:"\xA1Eagle!",[-1]:"\xA1Birdie!",0:"Par",1:"Bogey",2:"Doble bogey"}[n-e]||`${n} golpes`;function JS(){ds=!1;let n=Te.g[Xe],[e,t]=ke.copa,i=ke.copaY;if(te.r>Pt&&(te.r=Pt),te.iman=!1,te.hielo=!1,te.viento=null,qn())Te.tc[Xe]=0,il("\xA1Adentro!","Imposible quedar m\xE1s cerca",2200);else{il($S(n,ke.par),n===1?"De esos que se presumen toda la semana":`${n} golpe${n>1?"s":""}`,2300);let s=n===1?5:n<ke.par?3:n===ke.par?2:1;je.estrellas+=s,Te.est=(Te.est||0)+s;let r=Se.l[Xe]+(Se.espejo?"e":"");(!je.mejor[r]||n<je.mejor[r])&&(je.mejor[r]=n),zs()}Wt(n===1?"uno":"copa"),Xt.confeti(e,i+.2,t,n===1?160:n<ke.par?90:45,n===1?1.4:1),Xt.anillo(e,i+.03,t,"#fff3db",1.7),n===1&&Eg(6),navigator.vibrate?.([20,40,30]),Ei({t:"c",g:n}),nl()}function Eg(n){for(let e=0;e<n;e++)setTimeout(()=>{Dt&&(Wt("cohete"),setTimeout(()=>Dt&&Xt.cohete(ke.copa[0]+(Math.random()-.5)*9,4+Math.random()*3,ke.copa[1]-2-Math.random()*5),500))},e*420)}function ZS(){let n=ke.agua||ke.mundo===0;Gs=rn(),Wt(n?"agua":"fuera"),n?Xt.agua(te.x,-.4,te.z):Xt.polvo(te.x,-.3,te.z,16,ke.mundo===4?"#ffffff":"#e8c79a"),te.vx=te.vy=te.vz=0,te.quieta=!0,Pn.visible=!1;let e=ds&&!qn();e&&(Te.s.agua++,Te.g[Xe]++,Se.modo==="carrera"&&!rt&&Te.g[Xe]--),zn(e?Se.modo==="carrera"&&!rt?n?"\xA1Al agua! De regreso":"Se sali\xF3. De regreso":n?"\xA1Al agua! Un golpe m\xE1s":"Se sali\xF3. Un golpe m\xE1s":"Te sacaron: regresas sin castigo","malo"),Hs(),cn()}function KS(){Gs=0,Pn.visible=!0;let n=ds,e=cr(ri.x,ri.y,ri.z);if(Object.assign(te,e),ds=!1,Pn.position.set(te.x,te.y,te.z),qn()&&n)return Te.tc[Xe]=99,nl();if(Te.g[Xe]>=Rd())return Te.g[Xe]=Rd(),zn("Diez golpes: seguimos al que sigue","malo"),nl();cn(),Ws()}var QS=(n,e)=>{if(n==="quieta")return void(Os="quieta");if(n==="copa")return void(Os="copa");if(n==="fuera")return void(Os="fuera");if(n==="choque"){Ei({t:"ch",...e}),Te.s.ch++,Wt("choque"),Xt.chispa(te.x,te.y,te.z,"#fff3db",14),we.temblor=.16,navigator.vibrate?.(25);return}if(n==="pared"){Wt("pared",e),e>3&&(Xt.chispa(te.x,te.y,te.z,"#fff3db",Math.min(10,e)),e>7&&(we.temblor=.1));return}if(n==="bumper"||n==="golpeado"){e&&typeof e=="object"&&(e.sg=rn()),Wt(n),Xt.chispa(te.x,te.y,te.z,n==="bumper"?"#f2b632":"#fff3db",12);return}if(n==="salto"){e.sg=rn(),Wt("salto"),Xt.anillo(te.x,te.y-Pt+.05,te.z,"#fff3db",1.1);return}n==="turbo"&&Xt.polvo(te.x,te.y,te.z,10,"#f2b632"),n==="disparo"&&(Xt.polvo(te.x,te.y,te.z,30,"#fff3db",2.2),we.temblor=.35),n==="bote"&&e>2&&Xt.polvo(te.x,te.y-Pt,te.z,6,"#fff3db",.7),Wt(n,e)},Os=null;function Gd(n){let e=Object.keys(ks);Te.trampa=e[Math.floor(Math.random()*e.length)],n||(Wt("regalo"),zn("Te toc\xF3: "+ks[Te.trampa][0],"bueno")),nu()}function nu(){let n=Te.trampa,e=n&&!rt&&dt==="juego"&&!qn();ae("b-trampa").hidden=!e,e&&(ae("t-ico").innerHTML=j0[n],ae("t-nom").textContent=ks[n][0],ae("t-des").textContent=ks[n][1])}ae("b-trampa").onclick=()=>{let n=Te.trampa;if(n){if(n==="repetir"){if(!te.quieta||Te.hecho||!Te.g[Xe]||Gs||!Te.antes)return zn("\xDAsala despu\xE9s de tirar, con la bola quieta");Te.g[Xe]=Math.max(0,Te.g[Xe]-1),Object.assign(te,cr(Te.antes.x,Te.antes.y,Te.antes.z)),ri={...Te.antes},Te.antes=null,zd(),zn("Ese tiro nunca pas\xF3","bueno")}else if(n==="iman"){if(Te.hecho)return zn("Gu\xE1rdala para el siguiente hoyo");Te.prox.iman=1,zn("Tu pr\xF3ximo tiro lleva im\xE1n","bueno")}else{if(!De)return;Ei({t:"tr",k:n}),zn(`Le mandaste ${ks[n][0].toLowerCase()} a ${De.p.n}`,"bueno")}Te.s.tr++,Te.trampa=null,Wt("poder"),nu(),Hs(),cn(),Ws()}};var Ei=n=>$i&&$i.manda({...n,de:je.id}),Ag=0;function cn(){$i&&(Ag=rn(),Ei({t:"e",p:Co(),h:un,sala:eu,pid:Se.pid,i:Xe,g:Te.g,tc:Te.tc,ok:Te.hecho,s:Te.s,b:te?[te.x,te.y,te.z,te.r,te.quieta?1:0,te.dentro?1:0]:null,listo:dt==="juego"&&!we.intro,...un?{cfg:Se,sal:ps}:{}}))}setInterval(()=>{$i&&rn()-Ag>1.4&&cn(),$i&&!un&&De&&Ei({t:"pi",a:Date.now()/1e3}),Ig()},1500);function Cg(n){return!n||typeof n!="object"?Se:{rec:bn(n.rec|0,0,6),modo:Qa[n.modo]?n.modo:"clasico",trampas:!!n.trampas,espejo:!!n.espejo,apuesta:String(n.apuesta||"").slice(0,60),pid:+n.pid||0,l:Array.isArray(n.l)?n.l.slice(0,30).filter(e=>Number.isInteger(e)&&e>=0&&e<ui.length):[]}}function Rg(n){if(!n.de||n.de===je.id)return;if(n.t==="llena"){n.a===je.id&&(ru(),Vd("Esa partida ya tiene a dos personas. Pide otro c\xF3digo."));return}if(!De||De.p.id!==n.de){if(n.t!=="e")return;if(De&&(rn()-De.visto<25||dt!=="sala")){un&&Ei({t:"llena",a:n.de});return}if(!!n.h===un)return;let i=!De;De={p:wd(n.p),e:null,buf:[],visto:rn()},!un&&De.p.c===je.col&&(je.col=De.p.c===1?0:1,zs()),(i||dt==="sala")&&Wt("regalo"),el(),cn()}let e=De,t=e.perdido;if(e.visto=rn(),t&&(e.perdido=!1,zn(`${e.p.n} regres\xF3`,"bueno")),n.t==="e"){let i=wd(n.p),s=JSON.stringify(i)!==JSON.stringify(e.p);if(e.p=i,e.e={i:n.i|0,g:Array.isArray(n.g)?n.g.map(Number):[],tc:Array.isArray(n.tc)?n.tc:[],ok:!!n.ok,s:n.s||{},pid:+n.pid||0,sala:!!n.sala,listo:!!n.listo},Array.isArray(n.b)&&n.b.every(Number.isFinite)&&e.e.i===Xe&&(e.q=n.b,n.b[4]&&e.buf.push([rn(),...n.b])),n.h&&!un){let r=Se.pid;Se=Cg(n.cfg),n.sal&&(ps=n.sal),Se.pid&&Se.pid!==r&&Se.l.length?Wd():dt==="sala"&&el()}s?(dt==="sala"&&el(),dt==="juego"&&Dt&&(zt&&Dt.remove(zt),zt=Po(i),Dt.add(zt))):dt==="juego"&&!zt&&Dt&&(zt=Po(i),Dt.add(zt)),dt==="juego"&&(Hs(),Ig())}if(n.t==="p"&&n.i===Xe&&Array.isArray(n.b)&&n.b.every(Number.isFinite)){let i=n.a-rn();e.dt=e.dt===void 0?i:Math.max(e.dt,i),e.buf.push([n.a-e.dt,...n.b]),e.buf.length>40&&e.buf.shift(),e.q=n.b}if(n.t==="pi"&&un&&Ei({t:"po",a:n.a,n:Date.now()/1e3}),n.t==="po"&&!un){let i=Date.now()/1e3,s=i-n.a;s<jh?(jh=s,Fd=n.n-(n.a+i)/2):jh+=.002}if(dt!=="juego"){n.t==="r"&&Ld("el",n);return}n.t==="ch"&&te&&te.quieta&&!te.dentro&&!Te.hecho&&!Gs&&Number.isFinite(n.vx)&&Number.isFinite(n.vz)&&(te.vx=bn(n.vx,-14,14),te.vz=bn(n.vz,-14,14),te.quieta=!1,te.q=0,Ro=!0,ln=null,Wt("choque"),Xt.chispa(te.x,te.y,te.z,"#fff3db",14),we.temblor=.2,zn(`${e.p.n} te empuj\xF3`,"malo"),navigator.vibrate?.(40)),n.t==="tr"&&ks[n.k]?.[2]&&(Te.prox[n.k]=1,Wt("trampa"),zn(`${e.p.n} te mand\xF3 ${ks[n.k][0].toLowerCase()}: ${{hielo:"tu pr\xF3ximo tiro resbala",viento:"tu pr\xF3ximo tiro se desv\xEDa",gigante:"tu pr\xF3ximo tiro no cabe en la copa",espejo:"apuntas al rev\xE9s en tu pr\xF3ximo tiro"}[n.k]}`,"malo"),Xt.anillo(te.x,te.y,te.z,"#cf2f2a",1.6),Hs()),n.t==="c"&&e.e?.i===Xe&&(Wt("labio"),Te.hecho||zn(Se.modo==="carrera"?`${e.p.n} la meti\xF3 primero`:`${e.p.n} termin\xF3 con ${n.g|0}`),Xt.confeti(ke.copa[0],ke.copaY+.2,ke.copa[1],40)),n.t==="r"&&Ld("el",n),n.t==="adios"&&(e.visto=-99)}var Pg=n=>{let e=di();if(!e)return 0;let t=Te.tc[n],i=e.tc[n];return!t&&!i?0:t&&i?t<i?1:-1:t?1:-1};function Ig(){if(dt!=="juego"||!Dt)return;let n=di();if(De&&!De.perdido&&rn()-De.visto>7&&(De.perdido=!0,zn(`${De.p.n} perdi\xF3 la conexi\xF3n. Aqu\xED esperamos.`),Hs()),un&&Se.modo==="carrera"&&!rt&&!ps[Xe]&&!we.intro&&n&&n.i===Xe&&n.listo&&(ps[Xe]=Mr()+3.4,cn()),Yi)return;let e=!1;if(rt?e=Te.hecho:n&&n.pid===Se.pid&&(Se.modo==="carrera"&&!qn()&&!Te.hecho&&(n.tc[Xe]||n.i>Xe)&&(Te.hecho=!0,Te.tc[Xe]=Te.tc[Xe]??0,te.quieta=!0,te.vx=te.vz=te.vy=0,cn(),Ws()),e=Te.hecho&&(n.i>Xe||n.i===Xe&&n.ok)),!e){Te.hecho&&!rt&&!Qh&&!De?.perdido&&(Qh=rn());return}Yi=rn()+(rt?2.6:3.6);let t=Xe;setTimeout(()=>{Xe===t&&Yi&&eT()},900)}function eT(){if(dt!=="juego"||rt||!di()||qn())return;let n=ae("mini"),[e,t]=rl();n.replaceChildren(ot("span",{},je.nombre+" ",ot("b",{textContent:e})),ot("span",{},De.p.n+" ",ot("b",{textContent:t}))),n.hidden=!1}function rl(){let n=di(),e=Vs();if(Se.modo==="carrera"){let t=0,i=0;for(let s=0;s<e;s++){let r=Pg(s);r>0&&t++,r<0&&i++}return[t,i]}return[fs(Te.g.slice(0,e)),fs((n?.g||[]).slice(0,e))]}function tT(){Yi=1e9;let n=Xe+1;if(n<Vs())return Bs(()=>Kh(n));if(!rt&&n===Vs()){let[e,t]=rl();if(e===t)return Bs(()=>Kh(n))}Bs(nT)}var Bs=n=>{let e=ae("cortina");e.classList.add("cierra"),setTimeout(()=>{n(),setTimeout(()=>e.classList.remove("cierra"),90)},Od?60:460)},Ws=()=>{dt!=="juego"||rt||yr("partida",{sala:Lo,host:un,cfg:Se,idx:Xe,yo:{...Te,antes:null},hecho:Te.hecho,pos:te&&te.quieta&&!te.dentro?[te.x,te.y,te.z]:[ri.x,ri.y,ri.z],salidas:ps,riv:De?.p,cuando:Date.now()})};function nT(){dt="final",ae("hud").hidden=!0,ae("mini").hidden=!0;let n=di(),e=Vs(),t=ae("c-tabla");if(t.replaceChildren(),ae("b-fin").hidden=!1,rt){let i=fs(Te.g),s=fs(Se.l.map(r=>ui[r].par));ae("c-tit").textContent=i<s?"Tarjeta de lujo":i===s?"Justo en el par":"Recorrido completo",ae("c-sub").textContent=`${i} golpes, par ${s}. Ganaste ${Te.est||0} estrellas.`,ae("b-sig").textContent="Otra vez"}else{let[i,s]=rl(),r=Se.modo==="carrera"?i>s:i<s,o=i===s;if(o){let y=Te.tc[e]??99,x=n?.tc[e]??99;r=y===x?un:y<x}if(je.ultPid!==Se.pid){je.ultPid=Se.pid;let y=je.hist[De.p.id]||{yo:0,el:0};y[r?"yo":"el"]++,y.n=De.p.n,je.hist[De.p.id]=y,je.estrellas+=r?8:4,Te.est=(Te.est||0)+(r?8:4),zs()}let a=je.hist[De.p.id]||{yo:0,el:0},l=r?je.nombre:De.p.n,c=r?De.p.n:je.nombre;ae("c-tit").textContent=`Gan\xF3 ${l}`,ae("c-sub").textContent=Se.apuesta?`${c} ${Se.apuesta}.`:o?"Se defini\xF3 en el Hoyo 19.":"";let h=ot("div",{className:"gana"}),u=ot("canvas",{width:240,height:240});h.append(u),t.append(h),Bg(u,r?Co():De.p);let f=y=>y.slice(0,e).filter(x=>x===1).length,d=ot("ul",{id:"premios"}),p=(y,x,v,S)=>{!x&&!v||d.append(ot("li",{},y,ot("b",{textContent:x===v?`Empate, ${x} ${S}`:`${x>v?je.nombre:De.p.n}, ${Math.max(x,v)}`})))};p("M\xE1s hoyos en uno",f(Te.g),f(n?.g||[]),"cada quien"),p("M\xE1s chapuzones",Te.s.agua|0,n?.s.agua|0,"cada quien"),p("M\xE1s trampas",Te.s.tr|0,n?.s.tr|0,"cada quien"),p("M\xE1s choques",Te.s.ch|0,n?.s.ch|0,"cada quien"),d.append(ot("li",{},"Historial",ot("b",{textContent:`${je.nombre} ${a.yo}, ${De.p.n} ${a.el}`})),ot("li",{},"Tus estrellas",ot("b",{textContent:`+${Te.est||0}, llevas ${je.estrellas}`}))),t.append(d),ae("b-sig").textContent="Revancha",yr("partida",null),Wt("gana")}t.append(Lg()),ae("tarjeta").hidden=!1,ae("tarjeta").scrollTop=0,iu(ae("tarjeta")),Eg(rt?3:8),cn()}function Lg(){let n=ot("div",{className:"tabla"}),e=Vs(),t=di(),i=Se.modo==="carrera"&&!rt;for(let s=0;s<e;s+=10){let r=ot("table"),o=Se.l.slice(s,s+10),a=ot("tr",{},ot("th",{textContent:"Hoyo"}),...o.map((u,f)=>ot("th",{textContent:s+f+1})),ot("th",{textContent:"Total"})),l=ot("tbody"),c=(u,f,d,p)=>l.append(ot("tr",{},ot("th",{textContent:u}),...o.map((y,x)=>{let v=f[s+x];return ot("td",{},ot("span",{textContent:v||"\u2013",className:p||!v||i?"":v<ui[y].par?"bajo":v>ui[y].par?"alto":""}))}),ot("td",{className:"tot",textContent:d}))),h=rl();if(c("Par",Se.l.map(u=>ui[u].par),fs(Se.l.map(u=>ui[u].par)),1),i){let u=f=>Se.l.map((d,p)=>Pg(p)===f?1:0);c(je.nombre,u(1),h[0]),c(De.p.n,u(-1),h[1])}else c(je.nombre||"T\xFA",Te.g,fs(Te.g.slice(0,e))),De&&c(De.p.n,t?.g||[],h[1]);r.append(ot("thead",{},a),l),n.append(r)}return n}ae("b-sig").onclick=()=>{if(ae("tarjeta").hidden=!0,dt==="juego"){ae("hud").hidden=!1;return}Bs(()=>{rt?Io(!0):(Se={...Se,pid:un?0:Se.pid},Io())})};ae("b-fin").onclick=()=>{ru()};var iu=n=>{for(let e of["inicio","sala","tarjeta"])ae(e).hidden=ae(e)!==n},pg=0,mg=0;function zn(n,e=""){let t=ae("aviso");t.hidden=!0,t.offsetWidth,t.className=e,t.textContent=n,t.hidden=!1,clearTimeout(pg),pg=setTimeout(()=>t.hidden=!0,3200)}function il(n,e,t){let i=ae("titulo");i.replaceChildren(n,ot("small",{textContent:e||""})),i.hidden=!1,i.classList.remove("sale"),i.offsetWidth,i.classList.add("sale"),clearTimeout(mg),mg=setTimeout(()=>i.hidden=!0,t)}var Vd=n=>{ae("error").textContent=n,ae("error").hidden=!1},Id="";function Hs(){if(dt!=="juego")return;let n=di(),e=fs(Se.l.slice(0,Xe).map(l=>ui[l].par)),t=Se.modo==="carrera"&&!rt,i=rl(),s=(l,c,h,u,f,d)=>{let p=u-e,y=t?`${u} ${u===1?"punto":"puntos"}`:Xe===0||qn()?"":p===0?"par":p>0?"+"+p:"\u2212"+-p,x=ot("div",{className:d?"lejos":""},ot("i"),l,ot("b",{textContent:h}),ot("small",{textContent:[y,f].filter(Boolean).join(" \xB7 ")}));return x.style.setProperty("--c",mr[c]),x},r=Object.keys(Te.prox).map(l=>ks[l][0].toLowerCase()).join(", "),o=[s(rt?"Golpes":je.nombre,je.col,Te.g[Xe]||0,t?i[0]:fs(Te.g.slice(0,Xe)),Te.hecho?"listo":r)];De&&n&&o.push(s(De.p.n,De.p.c,n.i===Xe?n.g[Xe]||0:n.i>Xe?n.g[Xe]:0,t?i[1]:fs(n.g.slice(0,Xe)),De.perdido?"sin conexi\xF3n":n.ok&&n.i===Xe?"listo":"",De.perdido)),rt&&je.mejor[Se.l[Xe]+(Se.espejo?"e":"")]&&(o[0].querySelector("small").textContent+=(o[0].querySelector("small").textContent?" \xB7 ":"")+"mejor "+je.mejor[Se.l[Xe]+(Se.espejo?"e":"")]);let a=o.map(l=>l.outerHTML).join("");a!==Id&&(Id=a,ae("h-marc").replaceChildren(...o))}var Ka=0,iT=["Dise\xF1o","Sombrero","Estela"],sT=[z0.map((n,e)=>[n,W0[e]]),V0,H0],gg=["dis","som","est"];function Yh(){ae("colores").replaceChildren(...mr.map((e,t)=>{let i=ot("button",{type:"button",onclick:()=>{je.col=t,zs(),Wt("toque"),Yh()}},ot("i"));return i.style.setProperty("--c",e),i.setAttribute("aria-pressed",je.col===t),i.setAttribute("aria-label","Color "+["azul","rosa","rojo","mostaza","verde","turquesa","naranja","morado"][t]),i})),ae("taller").replaceChildren(...iT.map((e,t)=>{let i=ot("button",{type:"button",textContent:e,onclick:()=>{Ka=t,Wt("toque"),Yh(),ae("opciones").scrollLeft=0}});return i.setAttribute("aria-pressed",Ka===t),i}));let n=ae("opciones").scrollLeft;ae("opciones").replaceChildren(...sT[Ka].map(([e,t],i)=>{let s=je.estrellas>=t,r=ot("button",{type:"button",textContent:s?e:`${e}, ${t}`,className:s?"":"falta",onclick:()=>{if(!s){ae("nota").textContent=`${e} se desbloquea con ${t} estrellas. Llevas ${je.estrellas}.`;return}je[gg[Ka]]=i,zs(),Wt("toque"),Yh()}});return r.setAttribute("aria-pressed",je[gg[Ka]]===i),r})),ae("opciones").scrollLeft=n,ae("nota").textContent=je.estrellas?`Llevas ${je.estrellas} estrellas. Juega para desbloquear m\xE1s.`:"Cada hoyo te da estrellas para desbloquear m\xE1s.",$h=""}function su(){dt="inicio",rt=!1,eu=!1,ae("hud").hidden=!0,iu(ae("inicio")),ae("nombre").value=je.nombre,Yh(),Ng()}function Ng(){Se.l=[];let n=[0,5,10,20,24][Math.floor(Math.random()*5)];(!Dt||!ke||dt!=="fondo")&&tu(ui[n],n+1)}var Hd=()=>{let n=ae("nombre").value.trim();return ae("error").hidden=!0,n?(je.nombre=n,zs(),Za(),!0):(Vd("Escribe tu nombre para que sepan contra qui\xE9n juegan."),ae("nombre").focus(),!1)},_d=(n,e,t,i)=>ae(n).replaceChildren(...e.map(([s,r])=>{let o=ot("button",{type:"button",textContent:s,onclick:()=>{Wt("toque"),i(r),yr("cfg",{rec:Se.rec,modo:Se.modo,trampas:Se.trampas,espejo:Se.espejo,apuesta:Se.apuesta}),el(),cn()}});return o.setAttribute("aria-pressed",t(r)),o}));function el(){if(dt!=="sala")return;ae("s-codigo").textContent=Lo||"",ae("s-codigo").hidden=ae("s-invita").hidden=rt||!!De,ae("s-jug").hidden=rt,ae("s-titulo").textContent=rt?"Pr\xE1ctica":De?"Todo listo":un?"Invita a tu pareja":"Buscando la partida";let n=ae("s-jug");n.replaceChildren();for(let i of[Co(),De?.p]){if(!i){n.append(ot("div",{className:"nadie",textContent:un?"Falta que entre alguien":"Conectando\u2026"}));continue}let s=ot("canvas",{width:160,height:160});n.append(ot("div",{},s,i.n)),Bg(s,i)}let e=De&&je.hist[De.p.id];ae("s-hist").hidden=!e,e&&(ae("s-hist").textContent=`Partidas ganadas: ${je.nombre} ${e.yo}, ${De.p.n} ${e.el}`);let t=un||rt;ae("s-host").hidden=!t,ae("s-guest").hidden=t,ae("b-empezar").hidden=!t,ae("b-empezar").disabled=!rt&&!De,ae("b-empezar").textContent=rt||De?"Empezar":"Esperando rival",t?(_d("s-rec",Ad.map((i,s)=>[i[0],s]),i=>Se.rec===i,i=>Se.rec=i),ae("s-fmodo").hidden=ae("s-fap").hidden=rt,_d("s-modo",Object.keys(Qa).map(i=>[Qa[i][0],i]),i=>Se.modo===i,i=>{Se.modo=i,i==="caos"&&(Se.trampas=!0)}),ae("s-nmodo").textContent=Qa[Se.modo][1],_d("s-extra",rt?[["Espejo","espejo"]]:[["Trampas","trampas"],["Espejo","espejo"]],i=>Se[i],i=>Se[i]=!Se[i]),document.activeElement!==ae("s-apuesta")&&(ae("s-apuesta").value=Se.apuesta)):ae("s-guest").textContent=De?`${De.p.n} escoge el recorrido: ${Ad[Se.rec][0]}, modo ${Qa[Se.modo][0].toLowerCase()}${Se.trampas?", con trampas":""}${Se.espejo?", en espejo":""}.${Se.apuesta?` Quien pierda ${Se.apuesta}.`:""}`:"Si tarda, revisa que tu pareja siga en la sala."}ae("s-apuesta").oninput=n=>{Se.apuesta=n.target.value,cn()};ae("b-otra").onclick=()=>{let n=Ed.filter(e=>e!==Se.apuesta);Se.apuesta=n[Math.floor(Math.random()*n.length)],ae("s-apuesta").value=Se.apuesta,Wt("toque"),cn()};function Io(n){dt="sala",rt=!!n,eu=!0,ae("hud").hidden=!0,iu(ae("sala")),ae("sala").scrollTop=0,(!Dt||Se.l.length)&&Ng(),el(),cn()}function sl(n,e){Lo=n,un=e,jh=9e9,Fd=0,$i?.salir(),$i=ug(n,Rg,t=>{ae("error").hidden=!0,t?cn():dt==="juego"&&zn("Se fue la se\xF1al. Reconectando\u2026")}),history.replaceState(null,"",location.pathname+location.search+"#sala="+n),yr("sala",{cod:n,h:e}),Gg()}function ru(){Ei({t:"adios"});let n=$i;setTimeout(()=>n?.salir(),300),$i=null,De=null,Lo=null,un=!1,yr("partida",null),yr("sala",null),history.replaceState(null,"",location.pathname+location.search),ae("invitado").hidden=!0,Bs(su)}ae("f-inicio").onsubmit=n=>{if(n.preventDefault(),!Hd())return;let e=Ug();e?sl(e,!1):sl(hg(),!0),Se.pid=0,Io()};ae("b-solo").onclick=()=>{ae("nombre").value.trim()||(ae("nombre").value=je.nombre||"Yo"),Hd()&&Io(!0)};ae("b-codigo").onclick=()=>{ae("caja-codigo").hidden=!ae("caja-codigo").hidden,ae("caja-codigo").hidden||ae("codigo").focus()};ae("codigo").onkeydown=n=>{n.key==="Enter"&&(n.preventDefault(),ae("b-entrar").click())};ae("b-entrar").onclick=()=>{let n=ae("codigo").value.toUpperCase().trim();if(Hd()){if(n.length!==5||[...n].some(e=>!Vh.includes(e)))return Vd("El c\xF3digo tiene 5 letras o n\xFAmeros. Rev\xEDsalo.");sl(n,!1),Se.pid=0,Io()}};ae("b-salir").onclick=()=>{rt?Bs(su):ru()};var Dg=()=>location.origin+location.pathname+"#sala="+Lo;ae("b-mandar").onclick=async()=>{let n={title:"Hoyo 19",text:`${je.nombre} te reta en Hoyo 19. Entra desde tu celular:`,url:Dg()};if(navigator.share)try{await navigator.share(n)}catch{}else open("https://wa.me/?text="+encodeURIComponent(n.text+" "+n.url),"_blank","noopener")};ae("b-copiar").onclick=async()=>{try{await navigator.clipboard.writeText(Dg()),ae("b-copiar").textContent="Copiado"}catch{ae("b-copiar").textContent="Usa el c\xF3digo"}setTimeout(()=>ae("b-copiar").textContent="Copiar enlace",1800)};ae("b-empezar").onclick=()=>{!rt&&!De||(Za(),Se.l=Ad[Se.rec][1](),Se.pid=Date.now(),rt&&(Se.modo="clasico"),Wd())};function Wd(n){Te=n?{...Cd(),...n.yo}:Cd(),Xe=n?n.idx:0,te=null,n||(ps={},De&&(De.e=null,De.q=null));let e=()=>{dt="juego",eu=!1,Id="",iu(null),ae("hud").hidden=!1,ae("b-reac").hidden=rt,document.activeElement?.blur?.(),Kh(n?n.idx:0,n)};cn(),Bs(e)}var Ug=()=>{let n=/sala=([A-Z0-9]{5})/i.exec(location.hash);return n&&n[1].toUpperCase()},rT=["Casi, casi","Eso fue suerte","Te voy ganando","Qu\xE9 tiro","Fue sin querer","Te quiero"];ae("r-caras").replaceChildren(...Nh.map((n,e)=>{let t=ot("button",{type:"button",innerHTML:n,onclick:()=>Xd({k:e})});return t.setAttribute("aria-label",["Coraz\xF3n","Beso","Risa","Llanto","Enojo","Incr\xE9dulo"][e]),t}));ae("r-frases").replaceChildren(...rT.map(n=>ot("button",{type:"button",textContent:n,onclick:()=>Xd({x:n})})));ae("b-reac").onclick=()=>ae("reac").hidden=!ae("reac").hidden;ae("f-msj").onsubmit=n=>{n.preventDefault();let e=ae("msj").value.trim();e&&Xd({x:e}),ae("msj").value="",ae("msj").blur()};var Xd=n=>{Ei({t:"r",...n}),Ld("yo",n),ae("reac").hidden=!0},xg={};function Ld(n,e){if(dt!=="juego")return;let t=ae("globo-"+n);if(e.x)t.className="globo",t.textContent=String(e.x).slice(0,40);else if(Nh[e.k])t.className="globo cara",t.innerHTML=Nh[e.k];else return;if(t.hidden=!1,Wt("reaccion"),e.k<2){let i=n==="yo"?Pn:zt;i&&Xt.corazones(i.position.x,i.position.y+.4,i.position.z,12)}clearTimeout(xg[n]),xg[n]=setTimeout(()=>t.hidden=!0,3600)}var qd=()=>{ae("m-musica").textContent="M\xFAsica: "+(si.musica?"s\xED":"no"),ae("m-efectos").textContent="Efectos: "+(si.efectos?"s\xED":"no")};ae("b-menu").onclick=()=>{qd(),ae("menu").showModal()};ae("m-cerrar").onclick=()=>ae("menu").close();ae("m-musica").onclick=()=>{si.musica=!si.musica,Hh(),qd()};ae("m-efectos").onclick=()=>{si.efectos=!si.efectos,Hh(),qd()};ae("m-tarjeta").onclick=()=>{ae("menu").close(),ae("c-tit").textContent="Tarjeta",ae("c-sub").textContent=Se.apuesta&&!rt?`Quien pierda ${Se.apuesta}.`:"",ae("c-tabla").replaceChildren(Lg()),ae("b-sig").textContent="Seguir jugando",ae("b-fin").hidden=!0,ae("tarjeta").hidden=!1};var vd=0;ae("m-salir").onclick=n=>{if(rn()-vd>4){vd=rn(),n.target.textContent="Toca otra vez para abandonar",setTimeout(()=>ae("m-salir").textContent="Abandonar partida",4e3);return}vd=0,ae("menu").close(),rt?Bs(su):ru()};var vr=new Map,ln=null,tl=0,oT=n=>wi.classList.contains("espejo")?us-n:n,ji=new W,jd=(n,e,t)=>(ji.set(n,e,t).project(Mn),[oT((ji.x+1)/2*us),(1-ji.y)/2*Fs,ji.z<1]);wi.addEventListener("pointerdown",n=>{if(Za(),ae("reac").hidden=!0,dt==="juego"){try{wi.setPointerCapture(n.pointerId)}catch{}if(we.intro){we.intro=0,ae("titulo").hidden=!0,cn();return}if(vr.set(n.pointerId,{x:n.clientX,y:n.clientY}),vr.size>1){ln=null,tl=0;return}if(No()&&we.mapa<.5){let[e,t]=jd(te.x,te.y,te.z);Math.hypot(e-n.clientX,t-n.clientY)<95&&(ln={id:n.pointerId,x:n.clientX,y:n.clientY,p:0,a:0})}}});wi.addEventListener("pointermove",n=>{let e=vr.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,vr.size===2){let[r,o]=[...vr.values()],a=Math.hypot(r.x-o.x,r.y-o.y);tl&&(we.dist=bn(we.dist*tl/a,4,13)),tl=a;return}let s=wi.classList.contains("espejo")?-1:1;if(ln){let r=(n.clientX-ln.x)*s,o=n.clientY-ln.y;Te.prox.espejo&&(r=-r);let a=Math.hypot(r,o);if(ln.p=bn((a-14)/(Math.min(us,Fs,520)*.5),0,1),a>2){let l=Math.sin(we.yaw),c=-Math.cos(we.yaw),h=Math.cos(we.yaw),u=Math.sin(we.yaw);ln.a=Math.atan2(-h*r+l*o,-(-u*r+c*o))}}else we.yaw-=t*.0062*s,we.ty=we.yaw,we.pitch=bn(we.pitch+i*.004,.3,1.35)});var Og=n=>{if(vr.delete(n.pointerId)&&(tl=0,ln&&ln.id===n.pointerId)){let e=ln;ln=null,n.type==="pointerup"&&e.p>.015&&(Te.antes={x:te.x,y:te.y,z:te.z},kd(e.a,Fg(e.p)))}};wi.addEventListener("pointerup",Og);wi.addEventListener("pointercancel",Og);wi.addEventListener("wheel",n=>{we.dist=bn(we.dist*(1+n.deltaY*.001),4,13)},{passive:!0});var Fg=n=>.8+(Th-.8)*n**1.35;ae("b-mapa").onclick=()=>{we.mapaQ=!we.mapaQ};for(let n of["gesturestart","dblclick","contextmenu"])document.addEventListener(n,e=>e.preventDefault());document.addEventListener("touchmove",n=>{n.touches.length>1&&n.preventDefault()},{passive:!1});document.addEventListener("pointerdown",Za);var Ao=new Vr,Yd=new An(30,1,.1,10);Ao.background=new Ue("#fff3db");Ao.add(new $r("#ffffff","#e2c8a0",1.9));{let n=new Jr("#fff2dc",2.2);n.position.set(-2,4,3),Ao.add(n)}Yd.position.set(0,.28,1.2);Yd.lookAt(0,.085,0);var Nd=[],$h="",_g=null,vg=new On(240,240,{samples:4}),yg=new Uint8Array(57600*4),Mg=ot("canvas",{width:240,height:240});function bg(n,e,t){e.position.set(0,0,0),e.rotation.y=t,e.userData.a.visible=!1,Ao.add(e),uo.value.set(0,0,-.01);let i=In.toneMapping;In.toneMapping=hi,In.setRenderTarget(vg),In.render(Ao,Yd),In.readRenderTargetPixels(vg,0,0,240,240,yg),In.setRenderTarget(null),In.toneMapping=i,Ao.remove(e);let s=Mg.getContext("2d"),r=s.createImageData(240,240);for(let o=0;o<240;o++)for(let a=0;a<240;a++){let l=((239-o)*240+a)*4,c=(o*240+a)*4;for(let h=0;h<3;h++)r.data[c+h]=aT[yg[l+h]];r.data[c+3]=255}s.putImageData(r,0,0),n.getContext("2d").drawImage(Mg,0,0,n.width,n.height)}var aT=Array.from({length:256},(n,e)=>{let t=e/255;return Math.round(255*(t<.0031308?t*12.92:1.055*t**(1/2.4)-.055))}),Bg=(n,e)=>Nd.push([n,e]),Dd=rn(),Sg=0,yd=0,Md=0,bd=0,qh=new W,wo=new W;function zg(n,e){if(dt!=="juego"){let u=xr.userData.caja,f=(u[0]+u[2])/2,d=(u[1]+u[3])/2,p=Math.max(u[2]-u[0],u[3]-u[1])/2+3,y=dt==="final"?e*.12:Math.sin(e*.07)*.55;Mn.position.set(f+Math.sin(y)*p*1.35,p*.85,d+Math.cos(y)*p*1.35),Mn.lookAt(f,.5,d);return}let t=1-Math.exp(-n*7),i=Te.hecho&&!rt&&zt&&zt.visible&&di()?.i===Xe&&!di().ok&&rn()-(Qh||1e9)>1.2,s=i?zt.position:Pn.position;we.x+=(s.x-we.x)*t,we.y+=(s.y-we.y)*t*.8,we.z+=(s.z-we.z)*t,vr.size||(we.yaw+=(we.ty-we.yaw)*(1-Math.exp(-n*3.2))),we.mapa+=((we.mapaQ?1:0)-we.mapa)*(1-Math.exp(-n*6));let r=Math.sin(we.yaw),o=-Math.cos(we.yaw),a=we.dist*(us>Fs?.95:1.05),l=Math.cos(we.pitch),c=Math.sin(we.pitch);wo.set(we.x-r*a*l,we.y+a*c,we.z-o*a*l),qh.set(we.x+r*1.5,we.y,we.z+o*1.5);let h=xr.userData.caja;if(we.mapa>.002){let u=(h[0]+h[2])/2,f=(h[1]+h[3])/2,d=Math.hypot(h[2]-h[0],h[3]-h[1])/2+1,p=d/Math.tan(Mn.fov*Math.PI/360)/Math.min(1,Mn.aspect*1.5),y=we.mapa*we.mapa*(3-2*we.mapa);wo.lerp(ji.set(u-r*p*.42,p*.9,f-o*p*.42),y),qh.lerp(ji.set(u,0,f),y)}if(we.intro){let u=bn((e-we.introT)/2.7,0,1),f=u*u*(3-2*u),d=ke.ruta[ke.ruta.length-2],p=ke.copa[0]-d[0],y=ke.copa[1]-d[1],x=Math.hypot(p,y)||1;wo.lerp(ji.set(ke.copa[0]-p/x*1+Math.cos(u*2)*5.5,ke.copaY+3.4+Math.sin(u*3.14)*3.5,ke.copa[1]+4.4-u*2),1-f),qh.lerp(ji.set(ke.copa[0],ke.copaY+.5,ke.copa[1]),1-f),u>=1&&(we.intro=0,cn())}we.temblor>.004&&!Od&&(wo.x+=(Math.random()-.5)*we.temblor,wo.y+=(Math.random()-.5)*we.temblor,we.temblor*=Math.exp(-n*9)),Mn.position.copy(wo),Mn.lookAt(qh)}function lT(){let n=!!(ln&&ln.p>.015&&No());if(hs.visible=Us.visible=n,ae("fuerza").hidden=!n,!n)return;let e=Fg(ln.p),t={...cr(te.x,te.y,te.z),quieta:!1,vx:Math.sin(ln.a)*e,vz:-Math.cos(ln.a)*e},i=Mr(),s=new en,r=1+ln.p*3.2,o=r/14,a=0,l=0,c=o,h=te.x,u=te.z,f=!1;for(let x=0;x<700&&l<14&&!f;x++)wh(t,ke,i+x*vt,v=>{["fuera","copa","quieta","tubo","canon","rizo"].includes(v)&&(f=!0)}),a+=Math.hypot(t.x-h,t.z-u),h=t.x,u=t.z,a>=c&&(s.position.set(t.x,t.y-Pt+.035,t.z),s.scale.setScalar(1.25-l*.045),s.updateMatrix(),hs.setMatrixAt(l++,s.matrix),c+=o);hs.count=l,hs.instanceMatrix.needsUpdate=!0;let d=new Ue("#fff8ea").lerp(new Ue("#ff5a3c"),Math.max(0,ln.p-.35)/.65);hs.material.color.copy(d),Us.material.color.copy(d),Us.position.set(t.x,t.y-Pt+.04,t.z),Us.rotation.y=-Math.atan2(t.vx,-t.vz),Us.scale.setScalar(.8+ln.p*.7);let[p,y]=jd(te.x,te.y,te.z);ae("fuerza").style.transform=`translate(${p-32}px,${y+26}px)`,ae("fuerza").lastElementChild.textContent=Math.max(1,Math.round(ln.p*100))}var cT=Ud&&Sd.get("p")?n=>setTimeout(n,16):n=>requestAnimationFrame(n);function kg(){cT(kg);let n=rn(),e=Math.min(.1,n-Dd);if(Dd=n,!Dt)return;let t=Mr();if(yd++,dt==="juego"){if(Pd()&&!we.intro&&Xe<Vs()){let r=Pd()-t;if(r>0&&r<3.2){let o=Math.ceil(r);o!==Xh&&o<=3&&(Xh=o,il(String(o),"Gana quien la meta primero",900),Wt("cuenta"))}else r<=0&&Xh&&(Xh=0,il("\xA1Ya!","",700),Wt("ya"))}if(Gs)n-Gs>1.1&&KS();else if(!te.dentro){Wh=Math.min(Wh+e,.1);let r=di(),o=De&&De.q&&r&&r.i===Xe&&!r.ok&&(r.g[Xe]||0)>0&&De.q[4]&&!De.q[5]&&!De.perdido?{x:De.q[0],y:De.q[1],z:De.q[2],r:De.q[3]}:null,a=Math.floor(Wh/vt),l=t-a*vt;Wh-=a*vt,Os=null;let c=!te.quieta;if(!Te.hecho||c)for(;a-- >0&&!Os;){let h=te.r,u=te.quieta;wh(te,ke,l+=vt,QS,o&&Math.hypot(te.x-o.x,te.z-o.z)<3?o:null),u&&!te.quieta&&(Ro=!0)}if(Os==="quieta"?dg():Os==="copa"?JS():Os==="fuera"?ZS():!te.quieta&&ds&&n-Tg>22&&(te.vx=te.vz=te.vy=0,te.riel=null,Gi(ke,te.x,te.z,te.y+1)||Object.assign(te,cr(ri.x,ri.y,ri.z)),te.quieta=!0,dg()),!te.quieta){let h=Math.hypot(te.vx,te.vz);(h>.8||te.riel)&&Xt.estela(je.est,te.x,te.y,te.z,mr[je.col],h,n),h>1.4&&te.suelo&&ke.zonas.some(u=>u.t==="arena"&&u.dentro(te.x,te.z))&&Xt.polvo(te.x,te.y-Pt,te.z,2,"#f0d49a",.7)}for(let h of Zh)h.g.visible&&Math.hypot(te.x-h.x,te.z-h.z)<.52&&Math.abs(te.y-h.y)<1&&(h.g.visible=!1,Xt.confeti(h.x,h.y+.4,h.z,26,.6),Gd());$i&&(!te.quieta||c)&&n-Sg>.07&&(Sg=n,Ei({t:"p",i:Xe,a:n,b:[te.x,te.y,te.z,te.r,te.quieta?1:0,0].map(h=>Math.round(h*1e3)/1e3)}))}if(te.dentro)Pn.position.lerp(ji.set(ke.copa[0],ke.copaY-.3,ke.copa[1]),1-Math.exp(-e*11)),Pn.userData.a.visible=!1;else{od(Pn,te.x,te.y,te.z,te.r),Pn.userData.a.visible=te.suelo;let r=No();Pn.userData.a.material.opacity=r?.6+Math.sin(n*3)*.15:.25}if(zt){let r=De,o=di();if(zt.visible=!!o&&o.i===Xe&&!!r.q,zt.visible){let a=r.buf,l=n-.14,c=a.length-1;for(;c>0&&a[c][0]>l;)c--;let h=r.q;if(a.length&&c<a.length-1){let u=a[c],f=a[c+1],d=bn((l-u[0])/Math.max(.001,f[0]-u[0]),0,1);h=[1,2,3,4].map(p=>u[p]+(f[p]-u[p])*d)}if(o.ok&&r.q[5])zt.position.lerp(ji.set(ke.copa[0]+.08,ke.copaY-.3,ke.copa[1]),1-Math.exp(-e*11)),zt.userData.a.visible=!1;else{let u=zt.position.x;od(zt,h[0],h[1],h[2],h[3]||Pt),zt.userData.a.material.opacity=.4,Math.abs(zt.position.x-u)+Math.abs(h[4]||0)>.02&&!r.q[4]&&Xt.estela(r.p.e,h[0],h[1],h[2],mr[r.p.c],2,n)}}}for(let[r,o]of[[Pn,te],[zt,null]])if(r?.userData.som){let a=r.userData.som,l=r.userData.m.scale.x;a.position.y=Pt*.82*l,a.scale.setScalar(l),o&&(a.rotation.z+=(bn(-o.vx*.05,-.5,.5)-a.rotation.z)*.15,a.rotation.x+=(bn(o.vz*.05,-.5,.5)-a.rotation.x)*.15)}Zh.forEach(r=>{r.g.rotation.y=n*1.3,r.g.position.y=r.y+.42+Math.sin(n*2.4)*.06});let i=[Pn,zt].some(r=>r&&r.visible&&Math.hypot(r.position.x-ke.copa[0],r.position.z-ke.copa[1])<1.3),s=ke.copaY+(i?.75:0);_r.position.y+=(s-_r.position.y)*(1-Math.exp(-e*7)),Yi&&n>Yi&&(Yi=1e9,tT()),ae("b-trampa").disabled=!1}if(_r.userData.mover(n),xr.userData.mover(n,t),zg(e,n),Mn.updateMatrixWorld(),dt==="juego"?(uo.value.set(we.x,we.y,we.z).applyMatrix4(Mn.matrixWorldInverse),lT()):uo.value.set(0,0,-9),Xt.paso(e,Mn),dt==="juego"){let i=(s,r,o)=>{let a=ae(s);if(a.hidden&&s!=="etiqueta")return;let l=r&&r.visible,[c,h,u]=l?jd(r.position.x,r.position.y+.3,r.position.z):[0,0,!1];if(s==="etiqueta"){if(a.hidden=!u||!De||di()?.ok,a.hidden)return;a.textContent!==De.p.n&&(a.textContent=De.p.n,a.style.background="#2a1a1e")}a.style.transform=`translate(${bn(c-a.offsetWidth/2,6,us-a.offsetWidth-6)}px,${bn(h-o-a.offsetHeight,70,Fs-120)}px)`};i("etiqueta",zt,4),i("globo-yo",Pn,14),i("globo-el",zt,32)}if(dt==="inicio"&&(yd%2===0||!$h)){let i=JSON.stringify(Co());$h!==i&&($h=i,_g=Po(Co())),bg(ae("muestra"),_g,Math.sin(n*.9)*.7+.3)}for(;Nd.length;){let[i,s]=Nd.shift();bg(i,Po(s),.4)}In.shadowMap.autoUpdate=Eo<1||yd%2===0,In.render(Dt,Mn),!document.hidden&&e<.099&&(Md+=e,++bd>=90&&(Md/bd>.026&&Eo<2&&(Eo++,Bd()),Md=bd=0))}var hT=null;async function Gg(){try{document.hidden||(hT=await navigator.wakeLock?.request("screen"))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(Dd=rn(),(dt==="juego"||dt==="sala")&&Gg(),cn())});addEventListener("pagehide",Ws);function uT(){if(!No())return 0;let n=null,e=Eh(ke,te.x,te.z).hacia,t=Math.atan2(e[0]-te.x,-(e[1]-te.z));for(let i=0;i<40;i++){let s=t+(Math.random()-.5)*(i<28?.9:6),r=1.5+Math.random()*11,o={...cr(te.x,te.y,te.z),quieta:!1,vx:Math.sin(s)*r,vz:-Math.cos(s)*r},a=0,l=Mr();for(let h=0;h<2880&&!a;h++)wh(o,ke,l+=vt,u=>{u==="quieta"&&(a=1),u==="copa"&&(a=2),u==="fuera"&&(a=3)});let c=a===2?-5:a===1?Eh(ke,o.x,o.z).d:40;(!n||c<n.p)&&(n={p:c,a:s,v:r})}return Te.antes={x:te.x,y:te.y,z:te.z},kd(n.a,n.v),1}Ud&&(window.__h={robot:uT,llega:Rg,get:()=>({modo:dt,idx:Xe,yo:Te,b:te,cfg:Se,rival:De,host:un,solo:rt,H:ke,sala:Lo,salidas:ps,c:we,calidad:Eo,saltoHoyo:Yi,perfil:je}),tirar:kd,puedo:No,salta:()=>{we.intro=0},darTrampa:Gd,abrir:n=>Kh(n),ahora:Mr,capta:(n,e)=>(tu(ui[n],n+1),zg(.01,e),xr.userData.mover(3,3),_r.userData.mover(1),Xt.paso(.01,Mn),uo.value.set(0,0,-9),Mn.updateMatrixWorld(),In.render(Dt,Mn),new Promise(t=>wi.toBlob(t,"image/jpeg",.86))),info:()=>In.info});document.fonts.load("40px Shrikhand").catch(()=>{}).then(()=>{let n=Ug(),e=Jh("partida",null),t=Jh("sala",null);n&&e&&e.sala===n&&Date.now()-e.cuando<3*36e5&&e.riv?(Se=Cg(e.cfg),De={p:wd(e.riv),e:null,buf:[],visto:rn()},sl(n,e.host),rt=!1,ps=e.salidas||{},tu(...wg(e.idx)),Wd(e)):n&&t&&t.cod===n&&t.h&&je.nombre?(sl(n,!0),Io()):(su(),n&&(ae("invitado").hidden=!1,ae("invitado").textContent="Te invitaron a una partida. Escoge tu bola y entra.",ae("b-crear").textContent="Entrar a la partida",ae("b-codigo").hidden=!0)),kg()});addEventListener("hashchange",()=>location.reload());})();
/*! Bundled license information:

polygon-clipping/dist/polygon-clipping.umd.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation. All rights reserved.
      Licensed under the Apache License, Version 2.0 (the "License"); you may not use
      this file except in compliance with the License. You may obtain a copy of the
      License at http://www.apache.org/licenses/LICENSE-2.0
  
      THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
      KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
      WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
      MERCHANTABLITY OR NON-INFRINGEMENT.
  
      See the Apache Version 2.0 License for specific language governing permissions
      and limitations under the License.
      ***************************************************************************** *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
