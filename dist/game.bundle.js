(()=>{var od=Object.defineProperty,ld=Object.defineProperties;var cd=Object.getOwnPropertyDescriptors;var zc=Object.getOwnPropertySymbols;var hd=Object.prototype.hasOwnProperty,ud=Object.prototype.propertyIsEnumerable;var Hc=(i,t,e)=>t in i?od(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,Ve=(i,t)=>{for(var e in t||(t={}))hd.call(t,e)&&Hc(i,e,t[e]);if(zc)for(var e of zc(t))ud.call(t,e)&&Hc(i,e,t[e]);return i},yn=(i,t)=>ld(i,cd(t));var Ri=(i,t,e)=>new Promise((n,s)=>{var r=l=>{try{o(e.next(l))}catch(c){s(c)}},a=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,a);o((e=e.apply(i,t)).next())});var Ja="187";var fh=0,Fl=1,ph=2;var es=1,mh=2,ks=3,Gi=0,an=1,Nn=2,ns=0,zs=1,Ol=2,Bl=3,kl=4,gh=5;var is=100,xh=101,_h=102,yh=103,vh=104,Mh=200,Sh=201,bh=202,wh=203,zl=204,Hl=205,Th=206,Eh=207,Ah=208,Rh=209,Ch=210,Ph=211,Ih=212,Lh=213,Dh=214,ya=0,va=1,Ma=2,Is=3,Sa=4,ba=5,wa=6,Ta=7,$a=0,Nh=1,Uh=2,ni=0,Gl=1,Vl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Jl=300,ss=301,Hs=302,Ka=303,Qa=304,Ls=1e3,Qn=1001,Ea=1002,nn=1003,Fh=1004;var Ir=1005;var vn=1006,ja=1007;var gi=1008;var Sn=1009,$l=1010,Kl=1011,Gs=1012,to=1013,Wn=1014,Un=1015,Xn=1016,eo=1017,no=1018,rs=1020,Ql=35902,jl=35899,tc=1021,ec=1022,qn=1023,fi=1026,xi=1027,io=1028,so=1029,Vi=1030,ro=1031;var ao=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,Fr=37490,xo=37491,_o=37808,yo=37809,vo=37810,Mo=37811,So=37812,bo=37813,wo=37814,To=37815,Eo=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Io=37821,Lo=36492,Do=36494,No=36495,Uo=36283,Fo=36284,Or=36285,Oo=36286;var lr=2300,Aa=2301,xa=2302,Rl=2303,Cl=2400,Pl=2401,Il=2402;var Oh=3200;var Bo=0,Bh=1,_i="",Ye="srgb",cr="srgb-linear",hr="linear",we="srgb";var _a=7680;var kh=519,zh=512,Hh=513,Gh=514,nc=515,Vh=516,Wh=517,ic=518,sc=519,Xh=35044;var rc="300 es",Pn=2e3,Ds=2001;function dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=ur("canvas");return i.style.display="block",i}var Gc={},Ns=null;function ac(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function Yh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Yh(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Yh(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function or(...i){let t=i.join(" ");t in Gc||(Gc[t]=!0,qt(...i))}function Zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jh={[ya]:ya,[Ma]:wa,[Sa]:Sa,[Is]:ba,[va]:va,[wa]:Ma,[Ta]:Ta,[ba]:Is},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,Ra=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function pd(i,t){return(i%t+t)%t}function ol(i,t,e){return(1-e)*i+e*t}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,t){if(t.constructor===Float32Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gd(i,t){if(t.constructor===Float32Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dc=class dc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var he=dc,In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==m||h!==_){let p=l*u+c*m+h*_+d*M;p<0&&(u=-u,m=-m,_=-_,M=-M,p=-p);let f=1-o;if(p<.9995){let S=Math.acos(p),C=Math.sin(S);f=Math.sin(f*S)/C,o=Math.sin(o*S)/C,l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,d=d*f+M*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,d=d*f+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*m-c*u,t[e+1]=l*_+h*u+c*d-o*m,t[e+2]=c*_+h*m+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"YZX":this._x=u*h*d+c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d-u*m*_;break;case"XZY":this._x=u*h*d-c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d+u*m*_;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var G=fc,ll=new G,Vc=new In,pc=class pc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],_=n[8],M=s[0],p=s[3],f=s[6],S=s[1],C=s[4],w=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*M+o*S+l*R,r[3]=a*p+o*C+l*A,r[6]=a*f+o*w+l*x,r[1]=c*M+h*S+d*R,r[4]=c*p+h*C+d*A,r[7]=c*f+h*w+d*x,r[2]=u*M+m*S+_*R,r[5]=u*p+m*C+_*A,r[8]=u*f+m*w+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*d+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var jt=pc,cl=new jt,Wc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ce=xd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=ur("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var yd=0,ul=new G,Mn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=vn,a=gi,o=qn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Br(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Jl;Mn.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],_=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,w=(m+1)/2,R=(f+1)/2,A=(h+u)/4,x=(d+M)/4,b=(_+p)/4;return C>w&&C>R?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=A/n,r=x/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var Ne=mc,Pa=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Za=class Za{constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,_,M,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,_,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=_,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,_=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,_=c*h,M=c*d;e[0]=u+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,_=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,_=o*h,M=o*d;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=_*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+_,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,Md)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),$r.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=$r.x,s[8]=bn.x,s[1]=Ci.y,s[5]=$r.y,s[9]=bn.y,s[2]=Ci.z,s[6]=$r.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],_=n[2],M=n[6],p=n[10],f=n[14],S=n[3],C=n[7],w=n[11],R=n[15],A=s[0],x=s[4],b=s[8],B=s[12],D=s[1],O=s[5],X=s[9],$=s[13],I=s[2],Y=s[6],et=s[10],q=s[14],ht=s[3],J=s[7],rt=s[11],ut=s[15];return r[0]=a*A+o*D+l*I+c*ht,r[4]=a*x+o*O+l*Y+c*J,r[8]=a*b+o*X+l*et+c*rt,r[12]=a*B+o*$+l*q+c*ut,r[1]=h*A+d*D+u*I+m*ht,r[5]=h*x+d*O+u*Y+m*J,r[9]=h*b+d*X+u*et+m*rt,r[13]=h*B+d*$+u*q+m*ut,r[2]=_*A+M*D+p*I+f*ht,r[6]=_*x+M*O+p*Y+f*J,r[10]=_*b+M*X+p*et+f*rt,r[14]=_*B+M*$+p*q+f*ut,r[3]=S*A+C*D+w*I+R*ht,r[7]=S*x+C*O+w*Y+R*J,r[11]=S*b+C*X+w*et+R*rt,r[15]=S*B+C*$+w*q+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],_=t[3],M=t[7],p=t[11],f=t[15],S=l*m-c*u,C=o*m-c*d,w=o*u-l*d,R=a*m-c*h,A=a*u-l*h,x=a*d-o*h;return e*(M*S-p*C+f*w)-n*(_*S-p*R+f*A)+s*(_*C-M*R+f*x)-r*(_*w-M*A+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],_=t[12],M=t[13],p=t[14],f=t[15],S=e*o-n*a,C=e*l-s*a,w=e*c-r*a,R=n*l-s*o,A=n*c-r*o,x=s*c-r*l,b=h*M-d*_,B=h*p-u*_,D=h*f-m*_,O=d*p-u*M,X=d*f-m*M,$=u*f-m*p,I=S*$-C*X+w*O+R*D-A*B+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return t[0]=(o*$-l*X+c*O)*Y,t[1]=(s*X-n*$-r*O)*Y,t[2]=(M*x-p*A+f*R)*Y,t[3]=(u*A-d*x-m*R)*Y,t[4]=(l*D-a*$-c*B)*Y,t[5]=(e*$-s*D+r*B)*Y,t[6]=(p*w-_*x-f*C)*Y,t[7]=(h*x-u*w+m*C)*Y,t[8]=(a*X-o*D+c*b)*Y,t[9]=(n*D-e*X-r*b)*Y,t[10]=(_*A-M*w+f*S)*Y,t[11]=(d*w-h*A-m*S)*Y,t[12]=(o*B-a*O-l*b)*Y,t[13]=(e*O-n*B+s*b)*Y,t[14]=(M*C-_*R-p*S)*Y,t[15]=(h*R-d*C+u*S)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,_=r*d,M=a*h,p=a*d,f=o*d,S=l*c,C=l*h,w=l*d,R=n.x,A=n.y,x=n.z;return s[0]=(1-(M+f))*R,s[1]=(m+w)*R,s[2]=(_-C)*R,s[3]=0,s[4]=(m-w)*A,s[5]=(1-(u+f))*A,s[6]=(p+S)*A,s[7]=0,s[8]=(_+C)*x,s[9]=(p-S)*x,s[10]=(1-(u+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,d=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===Pn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ds)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===Pn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ds)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Za.prototype.isMatrix4=!0;var Ee=Za,xs=new G,zn=new Ee,vd=new G(0,0,0),Md=new G(1,1,1),Ci=new G,$r=new G,bn=new G,qc=new Ee,Yc=new In,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sd=0,Zc=new G,_s=new In,oi=new Ee,Kr=new G,er=new G,bd=new G,wd=new In,Jc=new G(1,0,0),$c=new G(0,1,0),Kc=new G(0,0,1),Qc={type:"added"},Td={type:"removed"},ys={type:"childadded",child:null},dl={type:"childremoved",child:null},Ue=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new pi,n=new In,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new jt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(er,Kr,this.up):oi.lookAt(Kr,er,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(oi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),ys.child=t,this.dispatchEvent(ys),ys.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>yn(Ve({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>Ve({},o)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new G(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=pd(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fl(a,r,t+1/3),this.g=fl(a,r,t),this.b=fl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.workingToColorSpace(dn.copy(this),t),Math.round(de(dn.r*255,0,255))*65536+Math.round(de(dn.g*255,0,255))*256+Math.round(de(dn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ye){ce.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Qr);let n=ol(Pi.h,Qr.h,e),s=ol(Pi.s,Qr.s,e),r=ol(Pi.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new zt;zt.NAMES=Kh;var pr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new G,li=new G,pl=new G,ci=new G,vs=new G,Ms=new G,jc=new G,ml=new G,gl=new G,xl=new G,_l=new Ne,yl=new Ne,vl=new Ne,Ni=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),li.subVectors(n,e),pl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(li),l=Hn.dot(pl),c=li.dot(li),h=li.dot(pl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _l.setScalar(0),yl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),li.subVectors(t,e),Hn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Hn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,n),Ms.subVectors(r,n),ml.subVectors(t,n);let l=vs.dot(ml),c=Ms.dot(ml);if(l<=0&&c<=0)return e.copy(n);gl.subVectors(t,s);let h=vs.dot(gl),d=Ms.dot(gl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(vs,a);xl.subVectors(t,r);let m=vs.dot(xl),_=Ms.dot(xl);if(_>=0&&m<=_)return e.copy(r);let M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ms,o);let p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return jc.subVectors(r,s),o=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(jc,o);let f=1/(p+M+u);return a=M*f,o=u*f,e.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ta.subVectors(this.max,nr),Ss.subVectors(t.a,nr),bs.subVectors(t.b,nr),ws.subVectors(t.c,nr),Ii.subVectors(bs,Ss),Li.subVectors(ws,bs),Zi.subVectors(Ss,ws);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];return!Ml(e,Ss,bs,ws,ta)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Ss,bs,ws,ta))?!1:(ea.crossVectors(Ii,Li),e=[ea.x,ea.y,ea.z],Ml(e,Ss,bs,ws,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new G,new G,new G,new G,new G,new G,new G,new G],Gn=new G,jr=new ti,Ss=new G,bs=new G,ws=new G,Ii=new G,Li=new G,Zi=new G,nr=new G,ta=new G,ea=new G,Ji=new G;function Ml(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new G,na=new he,Ad=0,Ze=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var gr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rd=new ti,ir=new G,Sl=new G,Ui=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Sl)),this.expandByPoint(ir.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cd=0,Cn=new Ee,bl=new Ue,Ts=new G,wn=new ti,sr=new ti,en=new G,rn=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(wn.min,sr.min),wn.expandByPoint(en),en.addVectors(wn.max,sr.max),wn.expandByPoint(en)):(wn.expandByPoint(sr.min),wn.expandByPoint(sr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),en.add(Ts)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new G,l[B]=new G;let h=new G,d=new G,u=new G,m=new he,_=new he,M=new he,p=new G,f=new G;function S(B,D,O){c[B]=c[D]=c[O]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,D),u.fromBufferAttribute(n,O),m.fromBufferAttribute(r,B),_.fromBufferAttribute(r,D),M.fromBufferAttribute(r,O),d.sub(h),u.sub(h),_.sub(m),M.sub(m);let X=1/(_.x*M.y-M.x*_.y);isFinite(X)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(X),f.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(X),o[B].add(p),o[D].add(p),o[O].add(p),l[B].add(f),l[D].add(f),l[O].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,D=C.length;B<D;++B){let O=C[B],X=O.start,$=O.count;for(let I=X,Y=X+$;I<Y;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let w=new G,R=new G,A=new G,x=new G;function b(B){A.fromBufferAttribute(s,B),x.copy(A);let D=o[B];w.copy(D),w.sub(A.multiplyScalar(A.dot(D))).normalize(),R.crossVectors(x,D);let X=R.dot(l[B])<0?-1:1;a.setXYZW(B,w.x,w.y,w.z,X)}for(let B=0,D=n.count;B<D;++B)c[B]&&b(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let f=0;f<h;f++)u[_++]=c[m++]}return new Ze(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new G,Pd=new G,Id=new jt,Vn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wl.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Id.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ld=0,Fi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=zs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Hl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new G,Tl=new G,ia=new G,sa=new G,La=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-a*a),d,u,m,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let M=1/h;d*=M,u*=M,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tl).addScaledVector(ia,u),m}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,p=e.z-a.z,f=n.x-a.x,S=n.y-a.y,C=n.z-a.z,w=Math.abs(l),R=Math.abs(c),A=Math.abs(h),x,b,B,D,O,X,$,I,Y,et,q,ht;if(w>=R&&w>=A?(B=l,X=d,Y=_,ht=f,l>=0?(x=c,b=h,D=u,O=m,$=M,I=p,et=S,q=C):(x=h,b=c,D=m,O=u,$=p,I=M,et=C,q=S)):R>=A?(B=c,X=u,Y=M,ht=S,c>=0?(x=h,b=l,D=m,O=d,$=p,I=_,et=C,q=f):(x=l,b=h,D=d,O=m,$=_,I=p,et=f,q=C)):(B=h,X=m,Y=p,ht=C,h>=0?(x=l,b=c,D=d,O=u,$=_,I=M,et=f,q=S):(x=c,b=l,D=u,O=d,$=M,I=_,et=S,q=f)),B===0)return null;let J=x/B,rt=b/B,ut=1/B,Nt=D-J*X,Yt=O-rt*X,K=$-J*Y,bt=I-rt*Y,Pt=et-J*ht,kt=q-rt*ht,Tt=Pt*bt-kt*K,Zt=Nt*kt-Yt*Pt,ge=K*Yt-bt*Nt;if(s){if(Tt<0||Zt<0||ge<0)return null}else if((Tt<0||Zt<0||ge<0)&&(Tt>0||Zt>0||ge>0))return null;let Gt=Tt+Zt+ge;if(Gt===0)return null;let pe=ut*(Tt*X+Zt*Y+ge*ht);return(Gt>0?pe<0:pe>0)?null:this.at(pe/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},th=new Ee,$i=new La,ra=new Ui,eh=new G,aa=new G,oa=new G,la=new G,El=new G,ca=new G,nh=new G,ha=new G,Ht=class extends Ue{constructor(t=new rn,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(El.fromBufferAttribute(d,t),a?ca.addScaledVector(El,h):ca.addScaledVector(El.sub(e),h))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(ra.containsPoint($i.origin)===!1&&($i.intersectSphere(ra,eh)===null||$i.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),$i.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let p=u[_],f=a[p.materialIndex],S=Math.max(p.start,m.start),C=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=S,R=C;w<R;w+=3){let A=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);s=ua(this,f,t,n,c,h,d,A,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=_,f=M;p<f;p+=3){let S=o.getX(p),C=o.getX(p+1),w=o.getX(p+2);s=ua(this,a,t,n,c,h,d,S,C,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let p=u[_],f=a[p.materialIndex],S=Math.max(p.start,m.start),C=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=S,R=C;w<R;w+=3){let A=w,x=w+1,b=w+2;s=ua(this,f,t,n,c,h,d,A,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=_,f=M;p<f;p+=3){let S=p,C=p+1,w=p+2;s=ua(this,a,t,n,c,h,d,S,C,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Dd(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,aa),i.getVertexPosition(l,oa),i.getVertexPosition(c,la);let h=Dd(i,t,e,n,aa,oa,la,nh);if(h){let d=new G;Ni.getBarycoord(nh,aa,oa,la,d),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,l,c,d,new he)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,l,c,d,new he)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Ni.getNormal(aa,oa,la,u.normal),h.face=u,h.barycoord=d}return h}var _r=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new Ee,ih=new Ee,da=[],sh=new ti,Nd=new Ee,rr=new Ht,ar=new Ui,Ln=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),sh.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),ar.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),ih.multiplyMatrices(n,Es),rr.matrixWorld=ih,rr.raycast(t,da);for(let a=0,o=da.length;a<o;a++){let l=da[a];l.instanceId=r,l.object=this,e.push(l)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,io,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new Ui,Ud=new he(.5,.5),fa=new G,Oi=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],_=r[8],M=r[9],p=r[10],f=r[11],S=r[12],C=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,m-h,f-_,R-S).normalize(),s[1].setComponents(c+a,m+h,f+_,R+S).normalize(),s[2].setComponents(c+o,m+d,f+M,R+C).normalize(),s[3].setComponents(c-o,m-d,f-M,R-C).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,m-u,f-p,R-w).normalize();else if(s[4].setComponents(c-l,m-u,f-p,R-w).normalize(),e===Pn)s[5].setComponents(c+l,m+u,f+p,R+w).normalize();else if(e===Ds)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Ud.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=new Ee,Da=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(rh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vr=class extends Mn{constructor(t=[],e=ss,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Mn{constructor(t,e,n=Wn,s,r,a,o=nn,l=nn,c,h=fi,d=1){if(h!==fi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends mi{constructor(t,e=Wn,n=ss,s,r,a=nn,o=nn,l,c=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},re=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function _(M,p,f,S,C,w,R,A,x,b,B){let D=w/x,O=R/b,X=w/2,$=R/2,I=A/2,Y=x+1,et=b+1,q=0,ht=0,J=new G;for(let rt=0;rt<et;rt++){let ut=rt*O-$;for(let Nt=0;Nt<Y;Nt++){let Yt=Nt*D-X;J[M]=Yt*S,J[p]=ut*C,J[f]=I,c.push(J.x,J.y,J.z),J[M]=0,J[p]=0,J[f]=A>0?1:-1,h.push(J.x,J.y,J.z),d.push(Nt/x),d.push(1-rt/b),q+=1}}for(let rt=0;rt<b;rt++)for(let ut=0;ut<x;ut++){let Nt=u+ut+Y*rt,Yt=u+ut+Y*(rt+1),K=u+(ut+1)+Y*(rt+1),bt=u+(ut+1)+Y*rt;l.push(Nt,Yt,bt),l.push(Yt,K,bt),ht+=6}o.addGroup(m,ht,B),m+=ht,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class i extends rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],_=0,M=[],p=n/2,f=0;S(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(m,2));function S(){let w=new G,R=new G,A=0,x=(e-t)/n;for(let b=0;b<=r;b++){let B=[],D=b/r,O=D*(e-t)+t;for(let X=0;X<=s;X++){let $=X/s,I=$*l+o,Y=Math.sin(I),et=Math.cos(I);R.x=O*Y,R.y=-D*n+p,R.z=O*et,d.push(R.x,R.y,R.z),w.set(Y,x,et).normalize(),u.push(w.x,w.y,w.z),m.push($,1-D),B.push(_++)}M.push(B)}for(let b=0;b<s;b++)for(let B=0;B<r;B++){let D=M[B][b],O=M[B+1][b],X=M[B+1][b+1],$=M[B][b+1];(t>0||B!==0)&&(h.push(D,O,$),A+=3),(e>0||B!==r-1)&&(h.push(O,X,$),A+=3)}c.addGroup(f,A,0),f+=A}function C(w){let R=_,A=new he,x=new G,b=0,B=w===!0?t:e,D=w===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,p*D,0),u.push(0,D,0),m.push(.5,.5),_++;let O=_;for(let X=0;X<=s;X++){let I=X/s*l+o,Y=Math.cos(I),et=Math.sin(I);x.x=B*et,x.y=p*D,x.z=B*Y,d.push(x.x,x.y,x.z),u.push(0,D,0),A.x=Y*.5+.5,A.y=et*.5*D+.5,m.push(A.x,A.y),_++}for(let X=0;X<s;X++){let $=R+X,I=O+X;w===!0?h.push(I,I+1,$):h.push(I+1,I,$),b+=3}c.addGroup(f,b,w===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},br=class i extends Bi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],_=[],M=[],p=[];for(let f=0;f<h;f++){let S=f*u-a;for(let C=0;C<c;C++){let w=C*d-r;_.push(w,-S,0),M.push(0,0,1),p.push(C/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let C=S+c*f,w=S+c*(f+1),R=S+1+c*(f+1),A=S+1+c*f;m.push(C,w,A),m.push(w,R,A)}this.setIndex(m),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ji=class i extends rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,u=new G,m=[],_=[],M=[],p=[];for(let f=0;f<=n;f++){let S=[],C=f/n,w=a+C*o,R=t*Math.cos(w),A=Math.sqrt(t*t-R*R),x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let B=b/e,D=s+B*r;d.x=-A*Math.cos(D),d.y=R,d.z=A*Math.sin(D),_.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),p.push(B+x,1-C),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let C=h[f][S+1],w=h[f][S],R=h[f+1][S],A=h[f+1][S+1];(f!==0||a>0)&&m.push(C,w,A),(f!==n-1||l<Math.PI)&&m.push(w,R,A)}this.setIndex(m),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ts=class i extends rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new G,m=new G,_=new G;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let f=0;f<=s;f++){let S=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(S),m.y=(t+e*Math.cos(p))*Math.sin(S),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),_.subVectors(m,u).normalize(),h.push(_.x,_.y,_.z),d.push(f/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let f=(s+1)*M+p-1,S=(s+1)*(M-1)+p-1,C=(s+1)*(M-1)+p,w=(s+1)*M+p;l.push(f,S,w),l.push(S,C,w)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ah(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ah(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function ah(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Qh={clone:as,merge:pn},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ue=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-n;break;case Il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,l=2*n-e;break;case Il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),M=_*_,p=M*_,f=-u*p+2*u*M-u*_,S=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*_+1,C=(-1-m)*p+(1.5+m)*M+.5*_,w=m*p-m*M;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+S*a[c+R]+C*a[l+R]+w*a[d+R];return r}},Ba=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ka=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),M=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let M=a[c+_],p=a[l+_],f=m*u+_*2,S=d[f],C=d[f+1],w=t*u+_*2,R=h[w],A=h[w+1],x=zd(n,e,S,R,s);r[_]=jh(x,M,C,A,p)}return r}};function jh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(oh(this.settings.inTangents,t),oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(lh(this.settings.inTangents,t),lh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let _=0;_!==n;++_){let M=e[d+_];if(M!==e[u+_]||M!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function oh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Aa;var zi=class extends En{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=lr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends En{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=lr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tu=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Al=new Ee,ch=new G,hh=new G,Er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(ch),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Al,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new G,ga=new In,Kn=new G,Ar=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ma,ga,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new G,uh=new he,dh=new he,fn=class extends Ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,uh,dh),e.subVectors(dh,uh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ll=class extends Er{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cr=class extends Ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dl=class extends Er{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rs=-90,Cs=1,Bs=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let a=new fn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new fn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ya=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",Hd=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Gd="[^"+cc.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",hc),Wd=/(WCOD+)?/.source.replace("WCOD",Gd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Yd=new RegExp("^"+Vd+Wd+Xd+qd+"$"),Zd=["material","materials","bones","map"],Nl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){let e=Yd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Nl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);var gc=class gc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Ul=gc;function uc(i,t,e,n){let s=Jd(n);switch(e){case tc:return i*t;case io:return i*t/s.components*s.byteLength;case so:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case ro:return i*t*2/s.components*s.byteLength;case ec:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case ao:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case uo:case fo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case Fr:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jd(i){switch(i){case Sn:case $l:return{byteLength:1,components:1};case Gs:case Kl:case Xn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Wn:case to:case Un:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);function Su(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){let _=d[u],M=d[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,d[u]=M)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let M=d[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Jf=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$f=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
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
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,v0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Kd,alphahash_pars_fragment:Qd,alphamap_fragment:jd,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:uf,bumpmap_pars_fragment:df,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:xf,color_pars_fragment:_f,color_pars_vertex:yf,color_vertex:vf,common:Mf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:bf,displacementmap_vertex:wf,emissivemap_fragment:Tf,emissivemap_pars_fragment:Ef,colorspace_fragment:Af,colorspace_pars_fragment:Rf,envmap_fragment:Cf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:If,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Vf,envmap_vertex:Df,fog_vertex:Nf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:kf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Gf,lights_toon_fragment:Wf,lights_toon_pars_fragment:Xf,lights_phong_fragment:qf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Jf,lights_fragment_begin:$f,lights_fragment_maps:Kf,lights_fragment_end:Qf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:xp,normal_pars_vertex:_p,normal_vertex:yp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Tp,packing:Ep,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:kp,skinnormal_vertex:zp,specularmap_fragment:Hp,specularmap_pars_fragment:Gp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:$p,background_vert:Kp,background_frag:Qp,backgroundCube_vert:jp,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distance_vert:r0,distance_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:x0,meshnormal_frag:_0,meshphong_vert:y0,meshphong_frag:v0,meshphysical_vert:M0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:T0,points_frag:E0,shadow_vert:A0,shadow_frag:R0,sprite_vert:C0,sprite_frag:P0},At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},si={basic:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:pn([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:pn([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:pn([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:pn([At.common,At.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:pn([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};si.physical={uniforms:pn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ko={r:0,b:0,g:0},I0=new Ee,bu=new jt;bu.set(-1,0,0,0,1,0,0,0,1);function L0(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function m(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let w=S.backgroundBlurriness>0;C=t.get(C,w)}return C}function _(S){let C=!1,w=m(S);w===null?p(a,o):w&&w.isColor&&(p(w,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,C){let w=m(C);w&&w.isCubeTexture?(c===void 0&&(c=new Ht(new re(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:as(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(C.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bu),c.material.toneMapped=ce.getTransfer(w.colorSpace)!==we,(h!==w||d!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ht(new ei(2,2),new Dn({name:"BackgroundMaterial",uniforms:as(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=ce.getTransfer(w.colorSpace)!==we,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,C){S.getRGB(ko,lc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,C,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),o=C,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:_,addToRenderList:M,dispose:f}}function D0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(O,X,$,I,Y){let et=!1,q=d(O,I,$,X);r!==q&&(r=q,c(r.object)),et=m(O,I,$,Y),et&&_(O,I,$,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,w(O,X,$,I),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function d(O,X,$,I){let Y=I.wireframe===!0,et=n[X.id];et===void 0&&(et={},n[X.id]=et);let q=O.isInstancedMesh===!0?O.id:0,ht=et[q];ht===void 0&&(ht={},et[q]=ht);let J=ht[$.id];J===void 0&&(J={},ht[$.id]=J);let rt=J[Y];return rt===void 0&&(rt=u(l()),J[Y]=rt),rt}function u(O){let X=[],$=[],I=[];for(let Y=0;Y<e;Y++)X[Y]=0,$[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:I,object:O,attributes:{},index:null}}function m(O,X,$,I){let Y=r.attributes,et=X.attributes,q=0,ht=$.getAttributes();for(let J in ht)if(ht[J].location>=0){let ut=Y[J],Nt=et[J];if(Nt===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Nt=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Nt=O.instanceColor)),ut===void 0||ut.attribute!==Nt||Nt&&ut.data!==Nt.data)return!0;q++}return r.attributesNum!==q||r.index!==I}function _(O,X,$,I){let Y={},et=X.attributes,q=0,ht=$.getAttributes();for(let J in ht)if(ht[J].location>=0){let ut=et[J];ut===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor));let Nt={};Nt.attribute=ut,ut&&ut.data&&(Nt.data=ut.data),Y[J]=Nt,q++}r.attributes=Y,r.attributesNum=q,r.index=I}function M(){let O=r.newAttributes;for(let X=0,$=O.length;X<$;X++)O[X]=0}function p(O){f(O,0)}function f(O,X){let $=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;$[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),Y[O]!==X&&(i.vertexAttribDivisor(O,X),Y[O]=X)}function S(){let O=r.newAttributes,X=r.enabledAttributes;for(let $=0,I=X.length;$<I;$++)X[$]!==O[$]&&(i.disableVertexAttribArray($),X[$]=0)}function C(O,X,$,I,Y,et,q){q===!0?i.vertexAttribIPointer(O,X,$,Y,et):i.vertexAttribPointer(O,X,$,I,Y,et)}function w(O,X,$,I){M();let Y=I.attributes,et=$.getAttributes(),q=X.defaultAttributeValues;for(let ht in et){let J=et[ht];if(J.location>=0){let rt=Y[ht];if(rt===void 0&&(ht==="instanceMatrix"&&O.instanceMatrix&&(rt=O.instanceMatrix),ht==="instanceColor"&&O.instanceColor&&(rt=O.instanceColor)),rt!==void 0){let ut=rt.normalized,Nt=rt.itemSize,Yt=t.get(rt);if(Yt===void 0)continue;let K=Yt.buffer,bt=Yt.type,Pt=Yt.bytesPerElement,kt=bt===i.INT||bt===i.UNSIGNED_INT||rt.gpuType===to;if(rt.isInterleavedBufferAttribute){let Tt=rt.data,Zt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,ge=rt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Gt=0;Gt<J.locationSize;Gt++)f(J.location+Gt,Tt.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Gt=0;Gt<J.locationSize;Gt++)p(J.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Gt=0;Gt<J.locationSize;Gt++)C(J.location+Gt,Nt/J.locationSize,bt,ut,Zt*Pt,(ge+Nt/J.locationSize*Gt)*Pt,kt)}else{if(rt.isInstancedBufferAttribute){for(let Tt=0;Tt<J.locationSize;Tt++)f(J.location+Tt,rt.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Tt=0;Tt<J.locationSize;Tt++)p(J.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Tt=0;Tt<J.locationSize;Tt++)C(J.location+Tt,Nt/J.locationSize,bt,ut,Nt*Pt,Nt/J.locationSize*Tt*Pt,kt)}}else if(q!==void 0){let ut=q[ht];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(J.location,ut);break;case 3:i.vertexAttrib3fv(J.location,ut);break;case 4:i.vertexAttrib4fv(J.location,ut);break;default:i.vertexAttrib1fv(J.location,ut)}}}}S()}function R(){B();for(let O in n){let X=n[O];for(let $ in X){let I=X[$];for(let Y in I){let et=I[Y];for(let q in et)h(et[q].object),delete et[q];delete I[Y]}}delete n[O]}}function A(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let $ in X){let I=X[$];for(let Y in I){let et=I[Y];for(let q in et)h(et[q].object),delete et[q];delete I[Y]}}delete n[O.id]}function x(O){for(let X in n){let $=n[X];for(let I in $){let Y=$[I];if(Y[O.id]===void 0)continue;let et=Y[O.id];for(let q in et)h(et[q].object),delete et[q];delete Y[O.id]}}}function b(O){for(let X in n){let $=n[X],I=O.isInstancedMesh===!0?O.id:0,Y=$[I];if(Y!==void 0){for(let et in Y){let q=Y[et];for(let ht in q)h(q[ht].object),delete q[ht];delete Y[et]}delete $[I],Object.keys($).length===0&&delete n[X]}}}function B(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function N0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==Un&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:w,maxSamples:R,samples:A}}function F0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,C=S*4,w=f.clippingState||null;l.value=w,w=h(_,u,C,m);for(let R=0;R!==C;++R)w[R]=e[R];f.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,_){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=l.value,_!==!0||p===null){let f=m+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,w=m;C!==M;++C,w+=4)a.copy(d[C]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Hr=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ns});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=vn),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},eu=256,O0=3,B0=20,wu=256,Tu=16,k0=3,z0=new G,H0=new zt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Ht(new re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=z0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(H0));let p=new Bs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(eu,$h(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Hs?this._setSize(t.image.length===0?eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nu(t,!1,!1),n=Math.log2(t)-O0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=iu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=V0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-k0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nu(i,t,e){return new Hr(i,{minFilter:gi,generateMipmaps:t,type:Xn,colorSpace:cr,depthBuffer:e})}function Gr(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:an,blending:ns,depthTest:!1,depthWrite:!1})}function G0(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`)}function V0(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function W0(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B0}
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
	`)}function iu(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function su(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ka||m===Qa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Hr(_.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===Ka||m===Qa,M=m===ss||m===Hs;if(_||M){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ho(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Ho(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Ka?u.mapping=ss:m===Qa&&(u.mapping=Hs),u}function l(u){let m=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function d(_){let M=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let S=M!==null?M.array.length:p.array.length/3-1,C=p.count>=65535?xr:gr,w=new C(Math.ceil(S/3)*6,1),R=w.array;if(M!==null){let x=M.array;f=M.version;for(let b=0,B=0;b<S;b+=3){let D=x[b+0],O=x[b+1],X=x[b+2];R[B++]=D,R[B++]=O,R[B++]=O,R[B++]=X,R[B++]=X,R[B++]=D}}else{f=p.version;for(let x=0,b=0;x<S;x+=3){let B=x+0,D=x+1,O=x+2;R[b++]=B,R[b++]=D,R[b++]=D,R[b++]=O,R[b++]=O,R[b++]=B}}w.version=f;let A=r.get(_);A&&t.remove(A),r.set(_,w)}function u(_){let M=r.get(_);if(M){let p=_.index;p!==null&&M.version<p.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Z0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let M=0;for(let p=0;p<m;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $0(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let B=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;m===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let w=o.attributes.position.count*C,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*R*4*d),x=new dr(A,w,R,d);x.type=Un,x.needsUpdate=!0;let b=C*4;for(let D=0;D<d;D++){let O=p[D],X=f[D],$=S[D],I=w*R*4*D;for(let Y=0;Y<O.count;Y++){let et=Y*b;m===!0&&(s.fromBufferAttribute(O,Y),A[I+et+0]=s.x,A[I+et+1]=s.y,A[I+et+2]=s.z,A[I+et+3]=0),_===!0&&(s.fromBufferAttribute(X,Y),A[I+et+4]=s.x,A[I+et+5]=s.y,A[I+et+6]=s.z,A[I+et+7]=0),M===!0&&(s.fromBufferAttribute($,Y),A[I+et+8]=s.x,A[I+et+9]=s.y,A[I+et+10]=s.z,A[I+et+11]=$.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new he(w,R)},n.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function K0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[Gl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function j0(i,t,e,n,s,r){let a=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,d),m=new Cr(-1,1,1,-1,0,1),_=null,M=null,p=!1,f,S=null,C=[],w=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let x=0;x<C.length;x++){let b=C[x];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){C=R,w=C.length>0&&C[0].isRenderPass===!0;let A=a.width,x=a.height;C.length>0&&o===null&&(o=new Tn(A,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(A,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&C.some(B=>B.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new mi(A,x),r===!0&&(c.format=xi,c.type=rs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let B=0;B<C.length;B++){let D=C[B];D.setSize&&D.setSize(A,x),b&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(R,A){if(p||R.toneMapping===ni&&C.length===0)return!1;if(S=A,A!==null){let x=A.width,b=A.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return w===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=ni,!0},this.hasRenderPass=function(){return w},this.end=function(R,A){R.toneMapping=f,p=!0;let x=a,b=o;for(let B=0;B<C.length;B++){let D=C[B];D.enabled!==!1&&(D.render(R,b,x,A),D.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(_!==R.outputColorSpace||M!==R.toneMapping){_=R.outputColorSpace,M=R.toneMapping,d.defines={},ce.getTransfer(_)===we&&(d.defines.SRGB_TRANSFER="");let B=Q0[M];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(S),R.render(u,m),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Eu=new Mn,Au=new mi(1,1),Ru=new Mr(1),Cu=new dr,Pu=new Ia,Iu=new vr,ru=[],au=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),Ke(e,n)}}function rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),Ke(e,n)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Ke(e,n)}}function om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Wo(i){return i.version===0&&(i.compareFunction=sc,i.needsUpdate=!0),i}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wo(Au):r=Eu,e.setTexture2D(t||r,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pu,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wo(Ru):r=Iu,e.setTextureCube(t||r,s)}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cu,s)}function ym(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}}function vm(i,t){i.uniform1fv(this.addr,t)}function Mm(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Sm(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function bm(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tm(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Em(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Cm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Im(i,t){i.uniform1uiv(this.addr,t)}function Lm(i,t){i.uniform2uiv(this.addr,t)}function Dm(i,t){i.uniform3uiv(this.addr,t)}function Nm(i,t){i.uniform4uiv(this.addr,t)}function Um(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wo(Au):a=Eu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fm(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pu,r[a])}function Om(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wo(Ru):a=Iu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bm(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cu,r[a])}function km(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return wm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function zm(i,t,e){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hu(e,c===void 0?new yc(o,i,t):new vc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Mc(o),hu(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hm=37297,Gm=0;function Vm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var du=new jt;function Wm(i){ce._getMatrix(du,ce.workingColorSpace,i);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vm(i.getShaderSource(t),o)}else return r}function Xm(i,t){let e=Wm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qm={[Gl]:"Linear",[Vl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Ym(i,t){let e=qm[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new G;function Zm(){ce.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function $m(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Km(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zr(i){return i!==""}function pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(Qm,jm)}function jm(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(tg,eg)}function eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ng={[es]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function ig(i){return ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[Hs]:"ENVMAP_MODE_REFRACTION"};function rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[$a]:"ENVMAP_BLENDING_MULTIPLY",[Nh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ag[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ig(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rg(e),d=og(e),u=Jm(e),m=$m(r),_=s.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(M=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?ae.tonemapping_pars_fragment:"",e.toneMapping!==ni?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Xm("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Sc(a),a=pu(a,e),a=mu(a,e),o=Sc(o),o=pu(o,e),o=mu(o,e),a=gu(a),o=gu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=f+M+a,C=f+p+o,w=uu(s,s.VERTEX_SHADER,S),R=uu(s,s.FRAGMENT_SHADER,C);s.attachShader(_,w),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",$=s.getShaderInfoLog(R)||"",I=O.trim(),Y=X.trim(),et=$.trim(),q=!0,ht=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,R);else{let J=fu(s,w,"vertex"),rt=fu(s,R,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+J+`
`+rt)}else I!==""?qt("WebGLProgram: Program Info Log:",I):(Y===""||et==="")&&(ht=!1);ht&&(D.diagnostics={runnable:q,programLog:I,vertexShader:{log:Y,prefix:M},fragmentShader:{log:et,prefix:p}})}s.deleteShader(w),s.deleteShader(R),x=new Vs(s,_),b=Km(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(_,Hm)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}var cg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wc(t),e.set(t,n)),n}},wc=class{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}};function hg(i){return i===Vi||i===Fr||i===Or}function ug(i,t,e,n,s,r){let a=new fr,o=new bc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,b,B,D,O,X){let $=D.fog,I=O.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||Y,et),ht=u[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let rt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ut=rt!==void 0?rt.length:0,Nt=0;I.morphAttributes.position!==void 0&&(Nt=1),I.morphAttributes.normal!==void 0&&(Nt=2),I.morphAttributes.color!==void 0&&(Nt=3);let Yt,K,bt,Pt;if(ht){let wt=si[ht];Yt=wt.vertexShader,K=wt.fragmentShader}else{Yt=x.vertexShader,K=x.fragmentShader;let wt=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,wt,xe),bt=wt.id,Pt=xe.id}let kt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Zt=O.isInstancedMesh===!0,ge=O.isBatchedMesh===!0,Gt=!!x.map,pe=!!x.matcap,ve=!!q,se=ve&&q.isPMREMTexture===!0,Le=!!x.aoMap,ke=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,Ae=!!x.displacementMap,fe=!!x.emissiveMap,mn=!!x.metalnessMap,gn=!!x.roughnessMap,xn=x.anisotropy>0,U=x.clearcoat>0,je=x.diffuseRoughness>0,Me=x.dispersion>0,Te=x.retroreflectivity>0,St=x.iridescence>0,ze=x.sheen>0,Vt=x.transmission>0,Xt=xn&&!!x.anisotropyMap,T=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,V=U&&!!x.clearcoatRoughnessMap,ft=je&&!!x.diffuseRoughnessMap,st=St&&!!x.iridescenceMap,_t=St&&!!x.iridescenceThicknessMap,vt=ze&&!!x.sheenColorMap,tt=ze&&!!x.sheenRoughnessMap,j=!!x.specularMap,yt=!!x.specularColorMap,P=!!x.specularIntensityMap,nt=Vt&&!!x.transmissionMap,Q=Vt&&!!x.thicknessMap,Mt=!!x.gradientMap,mt=!!x.alphaMap,gt=x.alphaTest>0,Bt=!!x.alphaHash,Qt=!!x.extensions,dt=ni;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Ut=se?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Jt={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:K,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:ge,batchingColor:ge&&O._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&O.instanceColor!==null,instancingMorph:Zt&&O.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:pe,envMap:ve,envMapMode:ve&&q.mapping,envMapPMREM:se,envMapMaxLod:se?Ut.length-1:null,envMapSize:se?Ut[0].width:null,aoMap:Le,lightMap:ke,bumpMap:Qe,normalMap:Re,displacementMap:Ae,emissiveMap:fe,normalMapObjectSpace:Re&&x.normalMapType===Bh,normalMapTangentSpace:Re&&x.normalMapType===Bo,packedNormalMap:Re&&x.normalMapType===Bo&&hg(x.normalMap.format),metalnessMap:mn,roughnessMap:gn,anisotropy:xn,anisotropyMap:Xt,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:je,diffuseRoughnessMap:ft,dispersion:Me,retroreflection:Te,iridescence:St,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:ze,sheenColorMap:vt,sheenRoughnessMap:tt,specularMap:j,specularColorMap:yt,specularIntensityMap:P,transmission:Vt,transmissionMap:nt,thicknessMap:Q,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:gt,alphaHash:Bt,combine:x.combine,mapUv:Gt&&m(x.map.channel),aoMapUv:Le&&m(x.aoMap.channel),lightMapUv:ke&&m(x.lightMap.channel),bumpMapUv:Qe&&m(x.bumpMap.channel),normalMapUv:Re&&m(x.normalMap.channel),displacementMapUv:Ae&&m(x.displacementMap.channel),emissiveMapUv:fe&&m(x.emissiveMap.channel),metalnessMapUv:mn&&m(x.metalnessMap.channel),roughnessMapUv:gn&&m(x.roughnessMap.channel),anisotropyMapUv:Xt&&m(x.anisotropyMap.channel),clearcoatMapUv:T&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(x.sheenRoughnessMap.channel),specularMapUv:j&&m(x.specularMap.channel),specularColorMapUv:yt&&m(x.specularColorMap.channel),specularIntensityMapUv:P&&m(x.specularIntensityMap.channel),transmissionMapUv:nt&&m(x.transmissionMap.channel),thicknessMapUv:Q&&m(x.thicknessMap.channel),alphaMapUv:mt&&m(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||xn),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Gt||mt),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:X.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function M(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)b.push(B),b.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(p(b,x),f(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function f(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let b=u[x.type],B;if(b){let D=si[b];B=Qh.clone(D.uniforms)}else B=x.uniforms;return B}function C(x,b){let B=h.get(b);return B!==void 0?++B.usedTimes:(B=new lg(i,b,x,s),c.push(B),h.set(b,B)),B}function w(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:A}}function dg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,M,p,f){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},i[t]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=_,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=p,S.group=f),t++,S}function l(u,m,_,M,p,f,S){S.reversedDepth===!0&&(p=-p);let C=o(u,m,_,M,p,f);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,m,_,M,p,f){let S=o(u,m,_,M,p,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,m){e.length>1&&e.sort(u||fg),n.length>1&&n.sort(m||_u),s.length>1&&s.sort(m||_u)}function d(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yu,i.set(n,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new zt};break;case"SpotLight":e={position:new G,direction:new G,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yg(i){let t=new mg,e=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Ee,a=new Ee;function o(c){let h=0,d=0,u=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let m=0,_=0,M=0,p=0,f=0,S=0,C=0,w=0,R=0,A=0,x=0,b=0,B=0,D=0;c.sort(_g);for(let X=0,$=c.length;X<$;X++){let I=c[X],Y=I.color,et=I.intensity,q=I.distance,ht=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vi?ht=I.shadow.map.texture:ht=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*et,d+=Y.g*et,u+=Y.b*et;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],et);D++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,ut=e.get(I);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=ht;let Nt=rt.getViewportCount();for(let Yt=0;Yt<Nt;Yt++)n.sunShadowMatrix[M+Yt]=rt.getMatrix(Yt),n.sunShadowCascade[M+Yt]=rt._cascadeData[Yt];M+=Nt,_++}n.sun[m]=J,m++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let rt=I.shadow,ut=e.get(I);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=ht,n.directionalShadowMatrix[p]=I.shadow.matrix,R++}n.directional[p]=J,p++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(Y).multiplyScalar(et),J.distance=q,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[S]=J;let rt=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,rt.updateMatrices(I),I.castShadow&&B++),n.spotLightMatrix[S]=rt.matrix,I.castShadow){let ut=e.get(I);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,n.spotShadow[S]=ut,n.spotShadowMap[S]=ht,x++}S++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(Y).multiplyScalar(et),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=J,C++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let rt=I.shadow,ut=e.get(I);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,ut.shadowCameraNear=rt.camera.near,ut.shadowCameraFar=rt.camera.far,n.pointShadow[f]=ut,n.pointShadowMap[f]=ht,n.pointShadowMatrix[f]=I.shadow.matrix,A++}n.point[f]=J,f++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(et),J.groundColor.copy(I.groundColor).multiplyScalar(et),n.hemi[w]=J,w++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let O=n.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==C||O.hemiLength!==w||O.numSunShadows!==_||O.numDirectionalShadows!==R||O.numPointShadows!==A||O.numSpotShadows!==x||O.numSpotMaps!==b||O.numLightProbes!==D)&&(n.sun.length=m,n.directional.length=p,n.spot.length=S,n.rectArea.length=C,n.point.length=f,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=D,O.sunLength=m,O.directionalLength=p,O.pointLength=f,O.spotLength=S,O.rectAreaLength=C,O.hemiLength=w,O.numSunShadows=_,O.numDirectionalShadows=R,O.numPointShadows=A,O.numSpotShadows=x,O.numSpotMaps=b,O.numLightProbes=D,n.version=xg++)}function l(c,h){let d=0,u=0,m=0,_=0,M=0,p=0,f=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let w=c[S];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(w.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),_++}else if(w.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function vu(i){let t=new yg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vu(i),t.set(s,[o])):r>=a.length?(o=new vu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],wg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Mu=new Ee,kr=new G,_c=new G;function Tg(i,t,e){let n=new Oi,s=new he,r=new he,a=new Ne,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,d={[Gi]:an,[an]:Gi,[Nn]:Nn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new rn;_.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ht(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let f=this.type;this.render=function(A,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===mh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let B=i.getRenderTarget(),D=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ns),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let $=f!==this.type;$&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=A.length;I<Y;I++){let et=A[I],q=et.shadow;if(q===void 0){qt("WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ht=q.getFrameExtents();s.multiply(ht),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||$===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ks){if(et.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Tn(s.x,s.y,{format:Vi,type:Xn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),q.map.texture.name=et.name+".shadowMap",q.map.depthTexture=new mi(s.x,s.y,Un),q.map.depthTexture.name=et.name+".shadowMapDepth",q.map.depthTexture.format=fi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn}else et.isPointLight?(q.map=new Hr(s.x),q.map.depthTexture=new Mr(s.x,Wn)):(q.map=new Tn(s.x,s.y),q.map.depthTexture=new mi(s.x,s.y,Wn)),q.map.depthTexture.name=et.name+".shadowMap",q.map.depthTexture.format=fi,this.type===es?(q.map.depthTexture.compareFunction=J?ic:nc,q.map.depthTexture.minFilter=vn,q.map.depthTexture.magFilter=vn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let rt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();et.isPointLight!==!0&&q.updateMatrices(et,b);let ut=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Nt=0;Nt<rt;Nt++){let Yt=q.getCamera(Nt);if(et.isPointLight){let K=q.camera,bt=q.matrix,Pt=et.distance||K.far;Pt!==K.far&&(K.far=Pt,K.updateProjectionMatrix()),kr.setFromMatrixPosition(et.matrixWorld),K.position.copy(kr),_c.copy(K.position),_c.add(bg[Nt]),K.up.copy(wg[Nt]),K.lookAt(_c),K.updateMatrixWorld(),bt.makeTranslation(-kr.x,-kr.y,-kr.z),Mu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Mu,K.coordinateSystem,K.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(q.map),i.clear());let K=q.getViewport(Nt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),X.viewport(a)}n=q.getFrustum(Nt),w(x,b,Yt,et,ut,this.type)}q.isPointLightShadow!==!0&&this.type===ks&&S(q,b),q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(B,D,O)};function S(A,x){let b=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new Tn(s.x,s.y,{format:Vi,type:Xn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,b,m,M,null)}function C(A,x,b,B){let D=null,O=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)D=O;else if(D=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=D.uuid,$=x.uuid,I=c[X];I===void 0&&(I={},c[X]=I);let Y=I[$];Y===void 0&&(Y=D.clone(),I[$]=Y,x.addEventListener("dispose",R)),D=Y}if(D.visible=x.visible,D.wireframe=x.wireframe,B===ks?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:d[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=b}return D}function w(A,x,b,B,D,O){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===ks)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=t.update(A),Y=A.material;if(Array.isArray(Y)){let et=I.groups;for(let q=0,ht=et.length;q<ht;q++){let J=et[q],rt=Y[J.materialIndex];if(rt&&rt.visible){let ut=C(A,rt,B,O);A.onBeforeShadow(i,A,x,b,I,ut,J),i.renderBufferDirect(b,null,I,ut,A,J),A.onAfterShadow(i,A,x,b,I,ut,J)}}}else if(Y.visible){let et=C(A,Y,B,O);A.onBeforeShadow(i,A,x,b,I,et,null),i.renderBufferDirect(b,null,I,et,A,null),A.onAfterShadow(i,A,x,b,I,et,null)}}let $=A.children;for(let I=0,Y=$.length;I<Y;I++)w($[I],x,b,B,D,O)}function R(A){A.target.removeEventListener("dispose",R);for(let b in c){let B=c[b],D=A.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function Eg(i,t){function e(){let P=!1,nt=new Ne,Q=null,Mt=new Ne(0,0,0,0);return{setMask:function(mt){Q!==mt&&!P&&(i.colorMask(mt,mt,mt,mt),Q=mt)},setLocked:function(mt){P=mt},setClear:function(mt,gt,Bt,Qt,dt){dt===!0&&(mt*=Qt,gt*=Qt,Bt*=Qt),nt.set(mt,gt,Bt,Qt),Mt.equals(nt)===!1&&(i.clearColor(mt,gt,Bt,Qt),Mt.copy(nt))},reset:function(){P=!1,Q=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,nt=!1,Q=null,Mt=null,mt=null;return{setReversed:function(gt){if(nt!==gt){let Bt=t.get("EXT_clip_control");gt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),nt=gt;let Qt=mt;mt=null,this.setClear(Qt)}},getReversed:function(){return nt},setTest:function(gt){gt?Tt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!P&&(i.depthMask(gt),Q=gt)},setFunc:function(gt){if(nt&&(gt=Jh[gt]),Mt!==gt){switch(gt){case ya:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=gt}},setLocked:function(gt){P=gt},setClear:function(gt){mt!==gt&&(mt=gt,nt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){P=!1,Q=null,Mt=null,mt=null,nt=!1}}}function s(){let P=!1,nt=null,Q=null,Mt=null,mt=null,gt=null,Bt=null,Qt=null,dt=null;return{setTest:function(Ut){P||(Ut?Tt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Ut){nt!==Ut&&!P&&(i.stencilMask(Ut),nt=Ut)},setFunc:function(Ut,Jt,wt){(Q!==Ut||Mt!==Jt||mt!==wt)&&(i.stencilFunc(Ut,Jt,wt),Q=Ut,Mt=Jt,mt=wt)},setOp:function(Ut,Jt,wt){(gt!==Ut||Bt!==Jt||Qt!==wt)&&(i.stencilOp(Ut,Jt,wt),gt=Ut,Bt=Jt,Qt=wt)},setLocked:function(Ut){P=Ut},setClear:function(Ut){dt!==Ut&&(i.clearStencil(Ut),dt=Ut)},reset:function(){P=!1,nt=null,Q=null,Mt=null,mt=null,gt=null,Bt=null,Qt=null,dt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],M=null,p=!1,f=null,S=null,C=null,w=null,R=null,A=null,x=null,b=new zt(0,0,0),B=0,D=!1,O=null,X=null,$=null,I=null,Y=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ht=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ht>=1):J.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ht>=2);let rt=null,ut={},Nt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),K=new Ne().fromArray(Nt),bt=new Ne().fromArray(Yt);function Pt(P,nt,Q,Mt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(P,gt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Q;Bt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(nt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let kt={};kt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(Is),Qe(!1),Re(Fl),Tt(i.CULL_FACE),Le(ns);function Tt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Zt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ge(P,nt){return u[P]!==nt?(i.bindFramebuffer(P,nt),u[P]=nt,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Gt(P,nt){let Q=_,Mt=!1;if(P){Q=m.get(nt),Q===void 0&&(Q=[],m.set(nt,Q));let mt=P.textures;if(Q.length!==mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Bt=mt.length;gt<Bt;gt++)Q[gt]=i.COLOR_ATTACHMENT0+gt;Q.length=mt.length,Mt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(Q)}function pe(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let ve={[is]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[_h]:i.FUNC_REVERSE_SUBTRACT};ve[yh]=i.MIN,ve[vh]=i.MAX;let se={[Mh]:i.ZERO,[Sh]:i.ONE,[bh]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[Th]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[Hl]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Ih]:i.ONE_MINUS_CONSTANT_COLOR,[Lh]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(P,nt,Q,Mt,mt,gt,Bt,Qt,dt,Ut){if(P===ns){p===!0&&(Zt(i.BLEND),p=!1);return}if(p===!1&&(Tt(i.BLEND),p=!0),P!==gh){if(P!==f||Ut!==D){if((S!==is||R!==is)&&(i.blendEquation(i.FUNC_ADD),S=is,R=is),Ut)switch(P){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}C=null,w=null,A=null,x=null,b.set(0,0,0),B=0,f=P,D=Ut}return}mt=mt||nt,gt=gt||Q,Bt=Bt||Mt,(nt!==S||mt!==R)&&(i.blendEquationSeparate(ve[nt],ve[mt]),S=nt,R=mt),(Q!==C||Mt!==w||gt!==A||Bt!==x)&&(i.blendFuncSeparate(se[Q],se[Mt],se[gt],se[Bt]),C=Q,w=Mt,A=gt,x=Bt),(Qt.equals(b)===!1||dt!==B)&&(i.blendColor(Qt.r,Qt.g,Qt.b,dt),b.copy(Qt),B=dt),f=P,D=!1}function ke(P,nt){P.side===Nn?Zt(i.CULL_FACE):Tt(i.CULL_FACE);let Q=P.side===an;nt&&(Q=!Q),Qe(Q),P.blending===zs&&P.transparent===!1?Le(ns):Le(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function Re(P){P!==fh?(Tt(i.CULL_FACE),P!==X&&(P===Fl?i.cullFace(i.BACK):P===ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),X=P}function Ae(P){P!==$&&(q&&i.lineWidth(P),$=P)}function fe(P,nt,Q){P?(Tt(i.POLYGON_OFFSET_FILL),(I!==nt||Y!==Q)&&(I=nt,Y=Q,a.getReversed()&&(nt=-nt,Q=-Q),i.polygonOffset(nt,Q))):Zt(i.POLYGON_OFFSET_FILL)}function mn(P){P?Tt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function gn(P){P===void 0&&(P=i.TEXTURE0+et-1),rt!==P&&(i.activeTexture(P),rt=P)}function xn(P,nt,Q){Q===void 0&&(rt===null?Q=i.TEXTURE0+et-1:Q=rt);let Mt=ut[Q];Mt===void 0&&(Mt={type:void 0,texture:void 0},ut[Q]=Mt),(Mt.type!==P||Mt.texture!==nt)&&(rt!==Q&&(i.activeTexture(Q),rt=Q),i.bindTexture(P,nt||kt[P]),Mt.type=P,Mt.texture=nt)}function U(){let P=ut[rt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Te(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function St(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Xt(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function V(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ft(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function st(P,nt){d[P]!==nt&&(i.pixelStorei(P,nt),d[P]=nt)}function _t(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function vt(P){bt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),bt.copy(P))}function tt(P,nt){let Q=c.get(nt);Q===void 0&&(Q=new WeakMap,c.set(nt,Q));let Mt=Q.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(nt,P.name),i.uniformBlockBinding(nt,Mt,Mt),Q.set(P,Mt))}function j(P,nt,Q){let mt=c.get(nt).get(P);l[mt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,Q),l[mt]=Q)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},rt=null,ut={},u={},l={},m=new WeakMap,_=[],M=null,p=!1,f=null,S=null,C=null,w=null,R=null,A=null,x=null,b=new zt(0,0,0),B=0,D=!1,O=null,X=null,$=null,I=null,Y=null,K.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Zt,bindFramebuffer:ge,drawBuffers:Gt,useProgram:pe,setBlending:Le,setMaterial:ke,setFlipSided:Qe,setCullFace:Re,setLineWidth:Ae,setPolygonOffset:fe,setScissorTest:mn,activeTexture:gn,bindTexture:xn,unbindTexture:U,compressedTexImage2D:je,compressedTexImage3D:Me,texImage2D:y,texImage3D:V,pixelStorei:st,getParameter:ft,updateUBOMapping:tt,uniformBlockBinding:j,texStorage2D:Xt,texStorage3D:T,texSubImage2D:Te,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:Vt,scissor:_t,viewport:vt,reset:yt}}function Ag(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function f(T,y){return p?new OffscreenCanvas(T,y):ur("canvas")}function S(T,y,V){let ft=1,st=Xt(T);if((st.width>V||st.height>V)&&(ft=V/Math.max(st.width,st.height)),ft<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let _t=Math.floor(ft*st.width),vt=Math.floor(ft*st.height);u===void 0&&(u=f(_t,vt));let tt=y?f(_t,vt):u;return tt.width=_t,tt.height=vt,tt.getContext("2d").drawImage(T,0,0,_t,vt),qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+vt+")."),tt}else return"data"in T&&qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function C(T){return T.generateMipmaps}function w(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,y,V,ft,st,_t=!1){if(T!==null){if(i[T]!==void 0)return i[T];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let vt;ft&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===i.RED&&(V===i.FLOAT&&(tt=i.R32F),V===i.HALF_FLOAT&&(tt=i.R16F),V===i.UNSIGNED_BYTE&&(tt=i.R8),V===i.UNSIGNED_SHORT&&vt&&(tt=vt.R16_EXT),V===i.SHORT&&vt&&(tt=vt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.R8UI),V===i.UNSIGNED_SHORT&&(tt=i.R16UI),V===i.UNSIGNED_INT&&(tt=i.R32UI),V===i.BYTE&&(tt=i.R8I),V===i.SHORT&&(tt=i.R16I),V===i.INT&&(tt=i.R32I)),y===i.RG&&(V===i.FLOAT&&(tt=i.RG32F),V===i.HALF_FLOAT&&(tt=i.RG16F),V===i.UNSIGNED_BYTE&&(tt=i.RG8),V===i.UNSIGNED_SHORT&&vt&&(tt=vt.RG16_EXT),V===i.SHORT&&vt&&(tt=vt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RG8UI),V===i.UNSIGNED_SHORT&&(tt=i.RG16UI),V===i.UNSIGNED_INT&&(tt=i.RG32UI),V===i.BYTE&&(tt=i.RG8I),V===i.SHORT&&(tt=i.RG16I),V===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),V===i.UNSIGNED_INT&&(tt=i.RGB32UI),V===i.BYTE&&(tt=i.RGB8I),V===i.SHORT&&(tt=i.RGB16I),V===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),V===i.UNSIGNED_INT&&(tt=i.RGBA32UI),V===i.BYTE&&(tt=i.RGBA8I),V===i.SHORT&&(tt=i.RGBA16I),V===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGB16_EXT),V===i.SHORT&&vt&&(tt=vt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){let j=_t?hr:ce.getTransfer(st);V===i.FLOAT&&(tt=i.RGBA32F),V===i.HALF_FLOAT&&(tt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(tt=j===we?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGBA16_EXT),V===i.SHORT&&vt&&(tt=vt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(T,y){let V;return T?y===null||y===Wn||y===rs?V=i.DEPTH24_STENCIL8:y===Un?V=i.DEPTH32F_STENCIL8:y===Gs&&(V=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===rs?V=i.DEPTH_COMPONENT24:y===Un?V=i.DEPTH_COMPONENT32F:y===Gs&&(V=i.DEPTH_COMPONENT16),V}function b(T,y){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==nn&&T.minFilter!==vn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function B(T){let y=new WeakRef(T);n.get(T).__ref=y,_.add(y),M.register(T,y,y)}function D(T){let y=n.get(T).__ref;y!==void 0&&(_.delete(y),M.unregister(y))}function O(T){$(T.target)}function X(T){I(T.target)}function $(T){T.removeEventListener("dispose",O),D(T),et(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function I(T){T.removeEventListener("dispose",X),D(T),ht(T)}function Y(){for(let T of _){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):$(y))}_.clear(),d.clear()}function et(T){let y=n.get(T);if(y.__webglInit===void 0)return;let V=T.source,ft=m.get(V);if(ft){let st=ft[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&q(T),Object.keys(ft).length===0&&m.delete(V)}n.remove(T)}function q(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let V=T.source,ft=m.get(V);delete ft[y.__cacheKey],a.memory.textures--}function ht(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&$(V),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(y.__webglFramebuffer[st]))for(let _t=0;_t<y.__webglFramebuffer[st].length;_t++)i.deleteFramebuffer(y.__webglFramebuffer[st][_t]);else i.deleteFramebuffer(y.__webglFramebuffer[st]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[st])}else{if(Array.isArray(y.__webglFramebuffer))for(let st=0;st<y.__webglFramebuffer.length;st++)i.deleteFramebuffer(y.__webglFramebuffer[st]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let st=0;st<y.__webglColorRenderbuffer.length;st++)y.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[st]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ft=T.textures;for(let st=0,_t=ft.length;st<_t;st++){let vt=n.get(ft[st]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ft[st])}n.remove(T)}let J=0;function rt(){J=0}function ut(){return J}function Nt(T){J=T}function Yt(){let T=J;return T>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function K(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function bt(T,y){let V=n.get(T);if(T.isVideoTexture&&ze(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ft=T.image;if(ft===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(V,T,y);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function Pt(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ke(V,T,y);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function kt(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ke(V,T,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Tt(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Qe(V,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let Zt={[Ls]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ge={[nn]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Gt={[zh]:i.NEVER,[sc]:i.ALWAYS,[Hh]:i.LESS,[nc]:i.LEQUAL,[Gh]:i.EQUAL,[ic]:i.GEQUAL,[Vh]:i.GREATER,[Wh]:i.NOTEQUAL};function pe(T,y){if(y.type===Un&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===vn||y.magFilter===ja||y.magFilter===Ir||y.magFilter===gi||y.minFilter===vn||y.minFilter===ja||y.minFilter===Ir||y.minFilter===gi)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Zt[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Zt[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Zt[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ge[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Ir&&y.minFilter!==gi||y.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ve(T,y){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",O),B(y));let ft=y.source,st=m.get(ft);st===void 0&&(st={},m.set(ft,st));let _t=K(y);if(_t!==T.__cacheKey){st[_t]===void 0&&(st[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),st[_t].usedTimes++;let vt=st[T.__cacheKey];vt!==void 0&&(st[T.__cacheKey].usedTimes--,vt.usedTimes===0&&q(y)),T.__cacheKey=_t,T.__webglTexture=st[_t].texture}return V}function se(T,y,V){return Math.floor(Math.floor(T/V)/y)}function Le(T,y,V,ft){let _t=T.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,ft,y.data);else{_t.sort((P,nt)=>P.start-nt.start);let vt=0;for(let P=1;P<_t.length;P++){let nt=_t[vt],Q=_t[P],Mt=nt.start+nt.count,mt=se(Q.start,y.width,4),gt=se(nt.start,y.width,4);Q.start<=Mt+1&&mt===gt&&se(Q.start+Q.count-1,y.width,4)===mt?nt.count=Math.max(nt.count,Q.start+Q.count-nt.start):(++vt,_t[vt]=Q)}_t.length=vt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,nt=_t.length;P<nt;P++){let Q=_t[P],Mt=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),gt=Mt%y.width,Bt=Math.floor(Mt/y.width),Qt=mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Bt,Qt,dt,V,ft,y.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function ke(T,y,V){let ft=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ft=i.TEXTURE_3D);let st=ve(T,y),_t=y.source;e.bindTexture(ft,T.__webglTexture,i.TEXTURE0+V);let vt=n.get(_t);if(_t.version!==vt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=ce.getPrimaries(ce.workingColorSpace),Ut=y.colorSpace===_i?null:ce.getPrimaries(y.colorSpace),Jt=y.colorSpace===_i||dt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=S(y.image,!1,s.maxTextureSize);j=Vt(y,j);let yt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),nt=A(y.internalFormat,yt,P,y.normalized,y.colorSpace,y.isVideoTexture);pe(ft,y);let Q,Mt=y.mipmaps,mt=y.isVideoTexture!==!0,gt=vt.__version===void 0||st===!0,Bt=_t.dataReady,Qt=b(y,j);if(y.isDepthTexture)nt=x(y.format===xi,y.type),gt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,nt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,nt,j.width,j.height,0,yt,P,null));else if(y.isDataTexture)if(Mt.length>0){mt&&gt&&e.texStorage2D(i.TEXTURE_2D,Qt,nt,Mt[0].width,Mt[0].height);for(let dt=0,Ut=Mt.length;dt<Ut;dt++)Q=Mt[dt],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,yt,P,Q.data):e.texImage2D(i.TEXTURE_2D,dt,nt,Q.width,Q.height,0,yt,P,Q.data);y.generateMipmaps=!1}else mt?(gt&&e.texStorage2D(i.TEXTURE_2D,Qt,nt,j.width,j.height),Bt&&Le(y,j,yt,P)):e.texImage2D(i.TEXTURE_2D,0,nt,j.width,j.height,0,yt,P,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){mt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,nt,Mt[0].width,Mt[0].height,j.depth);for(let dt=0,Ut=Mt.length;dt<Ut;dt++)if(Q=Mt[dt],y.format!==qn)if(yt!==null)if(mt){if(Bt)if(y.layerUpdates.size>0){let Jt=uc(Q.width,Q.height,y.format,y.type);for(let wt of y.layerUpdates){let xe=Q.data.subarray(wt*Jt/Q.data.BYTES_PER_ELEMENT,(wt+1)*Jt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,wt,Q.width,Q.height,1,yt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,j.depth,yt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,nt,Q.width,Q.height,j.depth,0,Q.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,j.depth,yt,P,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,nt,Q.width,Q.height,j.depth,0,yt,P,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{mt&&gt&&e.texStorage2D(i.TEXTURE_2D,Qt,nt,Mt[0].width,Mt[0].height);for(let dt=0,Ut=Mt.length;dt<Ut;dt++)Q=Mt[dt],y.format!==qn?yt!==null?mt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,nt,Q.width,Q.height,0,Q.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,yt,P,Q.data):e.texImage2D(i.TEXTURE_2D,dt,nt,Q.width,Q.height,0,yt,P,Q.data)}else if(y.isDataArrayTexture)if(mt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,nt,j.width,j.height,j.depth),Bt)if(y.layerUpdates.size>0){let dt=uc(j.width,j.height,y.format,y.type);for(let Ut of y.layerUpdates){let Jt=j.data.subarray(Ut*dt/j.data.BYTES_PER_ELEMENT,(Ut+1)*dt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,j.width,j.height,1,yt,P,Jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,yt,P,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,j.width,j.height,j.depth,0,yt,P,j.data);else if(y.isData3DTexture)mt?(gt&&e.texStorage3D(i.TEXTURE_3D,Qt,nt,j.width,j.height,j.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,yt,P,j.data)):e.texImage3D(i.TEXTURE_3D,0,nt,j.width,j.height,j.depth,0,yt,P,j.data);else if(y.isFramebufferTexture){if(gt)if(mt)e.texStorage2D(i.TEXTURE_2D,Qt,nt,j.width,j.height);else{let dt=j.width,Ut=j.height;for(let Jt=0;Jt<Qt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,nt,dt,Ut,0,yt,P,null),dt>>=1,Ut>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),j.parentNode!==dt){dt.appendChild(j),d.add(y),dt.onpaint=Ut=>{let Jt=Ut.changedElements;for(let wt of d)Jt.includes(wt.image)&&(wt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Jt=i.RGBA,wt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,wt,xe,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(mt&&gt){let dt=Xt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,nt,dt.width,dt.height)}for(let dt=0,Ut=Mt.length;dt<Ut;dt++)Q=Mt[dt],mt?Bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,yt,P,Q):e.texImage2D(i.TEXTURE_2D,dt,nt,yt,P,Q);y.generateMipmaps=!1}else if(mt){if(gt){let dt=Xt(j);e.texStorage2D(i.TEXTURE_2D,Qt,nt,dt.width,dt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,P,j)}else e.texImage2D(i.TEXTURE_2D,0,nt,yt,P,j);C(y)&&y.mipmapsAutoUpdate===!0&&w(ft),vt.__version=_t.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Qe(T,y,V){if(y.image.length!==6)return;let ft=ve(T,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let _t=n.get(st);if(st.version!==_t.__version||ft===!0){e.activeTexture(i.TEXTURE0+V);let vt=ce.getPrimaries(ce.workingColorSpace),tt=y.colorSpace===_i?null:ce.getPrimaries(y.colorSpace),j=y.colorSpace===_i||vt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let yt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,nt=[];for(let wt=0;wt<6;wt++)!yt&&!P?nt[wt]=S(y.image[wt],!0,s.maxCubemapSize):nt[wt]=P?y.image[wt].image:y.image[wt],nt[wt]=Vt(y,nt[wt]);let Q=nt[0],Mt=r.convert(y.format,y.colorSpace),mt=r.convert(y.type),gt=A(y.internalFormat,Mt,mt,y.normalized,y.colorSpace),Bt=y.isVideoTexture!==!0,Qt=_t.__version===void 0||ft===!0,dt=st.dataReady,Ut=b(y,Q);pe(i.TEXTURE_CUBE_MAP,y);let Jt;if(y.isDepthTexture){if(gt=x(y.format===xi,y.type),Qt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,gt,Q.width,Q.height,0,Mt,mt,null)}else if(yt){Bt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,gt,Q.width,Q.height);for(let wt=0;wt<6;wt++){Jt=nt[wt].mipmaps;for(let xe=0;xe<Jt.length;xe++){let Ge=Jt[xe];y.format!==qn?Mt!==null?Bt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe,0,0,Ge.width,Ge.height,Mt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe,gt,Ge.width,Ge.height,0,Ge.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe,0,0,Ge.width,Ge.height,Mt,mt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe,gt,Ge.width,Ge.height,0,Mt,mt,Ge.data)}}}else{if(Jt=y.mipmaps,Bt&&Qt){Jt.length>0&&Ut++;let wt=Xt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,gt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(P){Bt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,nt[wt].width,nt[wt].height,Mt,mt,nt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,gt,nt[wt].width,nt[wt].height,0,Mt,mt,nt[wt].data);for(let xe=0;xe<Jt.length;xe++){let on=Jt[xe].image[wt].image;Bt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe+1,0,0,on.width,on.height,Mt,mt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe+1,gt,on.width,on.height,0,Mt,mt,on.data)}}else{Bt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Mt,mt,nt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,gt,Mt,mt,nt[wt]);for(let xe=0;xe<Jt.length;xe++){let Ge=Jt[xe];Bt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe+1,0,0,Mt,mt,Ge.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,xe+1,gt,Mt,mt,Ge.image[wt])}}}C(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),_t.__version=st.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Re(T,y,V,ft,st,_t){let vt=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),j=A(V.internalFormat,vt,tt,V.normalized,V.colorSpace),yt=n.get(y),P=n.get(V);if(P.__renderTarget=y,!yt.__hasExternalTextures){let nt=Math.max(1,y.width>>_t),Q=Math.max(1,y.height>>_t);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,_t,j,nt,Q,y.depth,0,vt,tt,null):e.texImage2D(st,_t,j,nt,Q,0,vt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,st,P.__webglTexture,0,Te(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,st,P.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let ft=y.depthTexture,st=ft&&ft.isDepthTexture?ft.type:null,_t=x(y.stencilBuffer,st),vt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(y),_t,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(y),_t,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_t,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,T)}else{let ft=y.textures;for(let st=0;st<ft.length;st++){let _t=ft[st],vt=r.convert(_t.format,_t.colorSpace),tt=r.convert(_t.type),j=A(_t.internalFormat,vt,tt,_t.normalized,_t.colorSpace);St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(y),j,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,y,V){let ft=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(y.depthTexture);st.__renderTarget=y;let _t=ft?y.depthTexture.image[0]:y.depthTexture.image;(!st.__webglTexture||_t.width!==y.width||_t.height!==y.height)&&(_t.width=y.width,_t.height=y.height,y.depthTexture.needsUpdate=!0),ft?Tt(y.depthTexture,0):bt(y.depthTexture,0);let vt=st.__webglTexture,tt=Te(y),j=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,yt=y.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===fi)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,j,vt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,j,vt,0);else if(y.depthTexture.format===xi)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,j,vt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,j,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(T){let y=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let ft=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ft){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ft.removeEventListener("dispose",st)};ft.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=ft}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let ft=0;ft<6;ft++)fe(y.__webglFramebuffer[ft],T,ft);else T.texture.mipmaps.length>0?fe(y.__webglFramebuffer[0],T,0):fe(y.__webglFramebuffer,T,0);else if(V){y.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ft]),y.__webglDepthbuffer[ft]===void 0)y.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ae(y.__webglDepthbuffer[ft],T,!1);else{let st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ae(y.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(T,y,V){let ft=n.get(T);y!==void 0&&Re(ft.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&mn(T)}function xn(T){let y=T.texture,V=n.get(T),ft=n.get(y);T.addEventListener("dispose",X),B(T);let st=T.textures,_t=T.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=y.version,a.memory.textures++),_t){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let j=0;j<y.mipmaps.length;j++)V.__webglFramebuffer[tt][j]=i.createFramebuffer()}else V.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)V.__webglFramebuffer[tt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(vt)for(let tt=0,j=st.length;tt<j;tt++){let yt=n.get(st[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&St(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let j=st[tt];V.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let yt=r.convert(j.format,j.colorSpace),P=r.convert(j.type),nt=A(j.internalFormat,yt,P,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),Q=Te(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),pe(i.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Re(V.__webglFramebuffer[tt][j],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,j);else Re(V.__webglFramebuffer[tt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);C(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let tt=0,j=st.length;tt<j;tt++){let yt=st[tt],P=n.get(yt),nt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(nt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,P.__webglTexture),pe(nt,yt),Re(V.__webglFramebuffer,T,yt,i.COLOR_ATTACHMENT0+tt,nt,0),C(yt)&&w(nt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ft.__webglTexture),pe(tt,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Re(V.__webglFramebuffer[j],T,y,i.COLOR_ATTACHMENT0,tt,j);else Re(V.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,tt,0);C(y)?w(tt):y.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&mn(T)}function U(T){let y=T.textures;for(let V=0,ft=y.length;V<ft;V++){let st=y[V];if(C(st)&&st.mipmapsAutoUpdate===!0){let _t=R(T),vt=n.get(st).__webglTexture;e.bindTexture(_t,vt),w(_t),e.unbindTexture()}}}let je=[];function Me(T){if(T.samples>0){if(St(T)===!1){let y=T.textures,V=T.width,ft=T.height,st=i.COLOR_BUFFER_BIT,_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(T),tt=y.length>1;if(tt)for(let yt=0;yt<y.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<y.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let P=n.get(y[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,V,ft,0,0,V,ft,st,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&je.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let yt=0;yt<y.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let P=n.get(y[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Te(T){return Math.min(s.maxSamples,T.samples)}function St(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Vt(T,y){let V=T.colorSpace,ft=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==cr&&V!==_i&&(ce.getTransfer(V)===we?(ft!==qn||st!==Sn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",V)),y}function Xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=rt,this.getTextureUnits=ut,this.setTextureUnits=Nt,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=St,this.dispose=Y}function Rg(i,t){function e(n,s=_i){let r,a=ce.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Kl)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===ec)return i.RGB;if(n===qn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===io)return i.RED;if(n===so)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===ro)return i.RG_INTEGER;if(n===ao)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===Fr||n===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===yo||n===vo||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Do||n===No)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Fo||n===Or||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,_=null,M=typeof XRWebGLBinding<"u",p=new Tc,f={},S=e.getContextAttributes(),C=null,w=null,R=[],A=[],x=new he,b=null,B=null,D=new fn;D.viewport=new Ne;let O=new fn;O.viewport=new Ne;let X=[D,O],$=new Ya,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let bt=R[K];return bt===void 0&&(bt=new Fs,R[K]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(K){let bt=R[K];return bt===void 0&&(bt=new Fs,R[K]=bt),bt.getGripSpace()},this.getHand=function(K){let bt=R[K];return bt===void 0&&(bt=new Fs,R[K]=bt),bt.getHandSpace()};function et(K){let bt=A.indexOf(K.inputSource);if(bt===-1)return;let Pt=R[bt];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,c||a),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ht);for(let K=0;K<R.length;K++){let bt=A[K];bt!==null&&(A[K]=null,R[K].disconnect(bt))}I=null,Y=null,p.reset();for(let K in f)delete f[K];if(t.setRenderTarget(C),m=null,u=null,d=null,s=null,w=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),B!==null){let K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=function(K){return Ri(this,null,function*(){if(s=K,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ht),S.xrCompatible!==!0&&(yield e.makeXRCompatible()),b=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,Tt=null;S.depth&&(Tt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=S.stencil?xi:fi,kt=S.stencil?rs:Wn);let Zt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Tn(u.textureWidth,u.textureHeight,{format:qn,type:Sn,depthTexture:new mi(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Tn(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=yield s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}})},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ht(K){for(let bt=0;bt<K.removed.length;bt++){let Pt=K.removed[bt],kt=A.indexOf(Pt);kt>=0&&(A[kt]=null,R[kt].disconnect(Pt))}for(let bt=0;bt<K.added.length;bt++){let Pt=K.added[bt],kt=A.indexOf(Pt);if(kt===-1){for(let Zt=0;Zt<R.length;Zt++)if(Zt>=A.length){A.push(Pt),kt=Zt;break}else if(A[Zt]===null){A[Zt]=Pt,kt=Zt;break}if(kt===-1)break}let Tt=R[kt];Tt&&Tt.connect(Pt)}}function J(K,bt){bt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(bt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let bt=K.near,Pt=K.far;p.texture!==null&&(p.depthNear>0&&(bt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),$.near=O.near=D.near=bt,$.far=O.far=D.far=Pt,(I!==$.near||Y!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),I=$.near,Y=$.far),$.layers.mask=K.layers.mask|6,D.layers.mask=$.layers.mask&-5,O.layers.mask=$.layers.mask&-3;let kt=K.parent,Tt=$.cameras;J($,kt);for(let Zt=0;Zt<Tt.length;Zt++)J(Tt[Zt],kt);$.projectionMatrix.copy(D.projectionMatrix),$.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),rt(K,$,kt)};function rt(K,bt,Pt){Pt===null?K.matrix.copy(bt.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(bt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(bt.projectionMatrix),K.projectionMatrixInverse.copy(bt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ra*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(K){return f[K]};let ut=null;function Nt(K,bt){if(h=bt.getViewerPose(c||a),_=bt,h!==null){let Pt=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let kt=!1;Pt.length!==$.cameras.length&&($.cameras.length=0,kt=!0);for(let Gt=0;Gt<Pt.length;Gt++){let pe=Pt[Gt],ve=null;if(m!==null)ve=m.getViewport(pe);else{let Le=d.getViewSubImage(u,pe);ve=Le.viewport,Gt===0&&(t.setRenderTargetTextures(w,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(w))}let se=X[Gt];se===void 0&&(se=new fn,se.layers.enable(Gt),se.viewport=new Ne,X[Gt]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ve.x,ve.y,ve.width,ve.height),Gt===0&&($.matrix.copy(se.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),kt===!0&&$.cameras.push(se)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Gt=d.getDepthInformation(Pt[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Gt=0;Gt<Pt.length;Gt++){let pe=Pt[Gt].camera;if(pe){let ve=f[pe];ve||(ve=new Sr,f[pe]=ve);let se=d.getCameraImage(pe);ve.sourceTexture=se}}}}for(let Pt=0;Pt<R.length;Pt++){let kt=A[Pt],Tt=R[Pt];kt!==null&&Tt!==void 0&&Tt.update(kt,bt,c||a)}ut&&ut(K,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),_=null}let Yt=new Su;Yt.setAnimationLoop(Nt),this.setAnimationLoop=function(K){ut=K},this.dispose=function(){}}},Ig=new Ee,Lu=new jt;Lu.set(-1,0,0,0,1,0,0,0,1);function Lg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,lc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,C,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,S,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===an&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===an&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),C=S.envMap,w=S.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lu),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=C*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,t,e,n){let s={},r={};function a(S,C){let w=C.program;n.uniformBlockBinding(S,w,s[S.id])}function o(S,C){let w=s[S.id];w===void 0&&(_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p));let R=C.program;n.updateUBOMapping(S,R);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let C=i.createBuffer(),w=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],w=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let A=0,x=w.length;A<x;A++){let b=w[A];if(Array.isArray(b))for(let B=0,D=b.length;B<D;B++)h(b[B],A,B,R);else h(b,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,C,w,R){if(u(S,C,w,R)===!0){let A=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let B=0;B<x.length;B++){let D=x[B],O=M(D,!0);d(D,S.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function d(S,C,w){typeof S=="number"||typeof S=="boolean"?C[w]=S:S.isMatrix3?(C[w]=S.elements[0],C[w+1]=S.elements[1],C[w+2]=S.elements[2],C[w+3]=0,C[w+4]=S.elements[3],C[w+5]=S.elements[4],C[w+6]=S.elements[5],C[w+7]=0,C[w+8]=S.elements[6],C[w+9]=S.elements[7],C[w+10]=S.elements[8],C[w+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-w),w):S.toArray(C,w)}function u(S,C,w,R){let A=S.value,x=C+"_"+w;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);let b=R[x],B=!1;for(let D=0;D<A.length;D++)m(A[D],b,D)===!0&&(B=!0);return B}return m(A,R,x)}function m(S,C,w){if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{let R=C[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){let C=S.uniforms,w=0,R=16;for(let x=0,b=C.length;x<b;x++){let B=Array.isArray(C[x])?C[x]:[C[x]];for(let D=0,O=B.length;D<O;D++){let X=B[D],$=Array.isArray(X.value)?X.value:[X.value],I=Array.isArray(C[x])||Array.isArray(X.value),Y=w;for(let q=0,ht=$.length;q<ht;q++){let J=$[q],rt=M(J,I),ut=w%R,Nt=ut%rt.boundary,Yt=ut+Nt;w+=Nt,Yt!==0&&R-Yt<rt.storage&&(w+=R-Yt),q===0&&(Y=w),w+=rt.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((w-Y)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Y}}let A=w%R;return A>0&&(w+=R-A),S.__size=w,S.__cache={},this}function M(S,C){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(S){let C=S.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Ug(){return ii===null&&(ii=new _r(Ng,16,16,Vi,Xn),ii.name="DFG_LUT",ii.minFilter=vn,ii.magFilter=vn,ii.wrapS=Qn,ii.wrapT=Qn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Go=class{constructor(t={}){let{canvas:e=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Sn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=m,p=new Set([ao,ro,so]),f=new Set([Sn,Wn,Gs,rs,eo,no]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},R=null,A=null,x=[],b=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,X=null,$=null,I=null,Y=null;this._outputColorSpace=Ye;let et=0,q=0,ht=null,J=-1,rt=null,ut=new Ne,Nt=new Ne,Yt=null,K=new zt(0),bt=0,Pt=e.width,kt=e.height,Tt=1,Zt=null,ge=null,Gt=new Ne(0,0,Pt,kt),pe=new Ne(0,0,Pt,kt),ve=!1,se=new Oi,Le=new Da,ke=!1,Qe=!1,Re=new Ee,Ae=new G,fe=new Ne,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return ht===null?Tt:1}let U=n;function je(g,E){return e.getContext(g,E)}let Me,Te,St,ze,Vt,Xt,T,y,V,ft,st,_t,vt,tt,j,yt,P,nt,Q,Mt,mt,gt,Bt;try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ja}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let E="webgl2";if(U=je(E,g),U===null)throw je(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(g){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),$t("WebGLRenderer: "+g.message),g}function Qt(){Me=new q0(U),Me.init(),mt=new Rg(U,Me),Te=new U0(U,Me,t,mt),St=new Eg(U,Me),Te.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),$=U.createFramebuffer(),I=U.createFramebuffer(),Y=U.createFramebuffer(),ze=new J0(U),Vt=new dg,Xt=new Ag(U,Me,St,Vt,Te,mt,ze),T=new X0(D),y=new $d(U),gt=new D0(U,y),V=new Y0(U,y,ze,gt),ft=new K0(U,V,y,gt,ze),nt=new $0(U,Te,Xt),j=new F0(Vt),st=new ug(D,T,Me,Te,gt,j),_t=new Lg(D,Vt),vt=new pg,tt=new vg(Me),P=new L0(D,T,St,ft,_,l),yt=new Tg(D,ft,Te),Bt=new Dg(U,ze,Te,St),Q=new N0(U,Me,ze),Mt=new Z0(U,Me,ze),ze.programs=st.programs,D.capabilities=Te,D.extensions=Me,D.properties=Vt,D.renderLists=vt,D.shadowMap=yt,D.state=St,D.info=ze}M!==Sn&&(B=new j0(M,e.width,e.height,o,s,r));let dt=new Ec(D,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let g=Me.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=Me.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(g){g!==void 0&&(Tt=g,this.setSize(Pt,kt,!1))},this.getSize=function(g){return g.set(Pt,kt)},this.setSize=function(g,E,W=!0){if(dt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=g,kt=E,e.width=Math.floor(g*Tt),e.height=Math.floor(E*Tt),W===!0&&(e.style.width=g+"px",e.style.height=E+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,g,E)},this.getDrawingBufferSize=function(g){return g.set(Pt*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(g,E,W){Pt=g,kt=E,Tt=W,e.width=Math.floor(g*W),e.height=Math.floor(E*W),this.setViewport(0,0,g,E)},this.setEffects=function(g){if(M===Sn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let E=0;E<g.length;E++)if(g[E].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(ut)},this.getViewport=function(g){return g.copy(Gt)},this.setViewport=function(g,E,W,k){g.isVector4?Gt.set(g.x,g.y,g.z,g.w):Gt.set(g,E,W,k),St.viewport(ut.copy(Gt).multiplyScalar(xn()).round())},this.getScissor=function(g){return g.copy(pe)},this.setScissor=function(g,E,W,k){g.isVector4?pe.set(g.x,g.y,g.z,g.w):pe.set(g,E,W,k),St.scissor(Nt.copy(pe).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(g){St.setScissorTest(ve=g)},this.setOpaqueSort=function(g){Zt=g},this.setTransparentSort=function(g){ge=g},this.getClearColor=function(g){return g.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(g=!0,E=!0,W=!0){let k=0;if(g){let H=!1;if(ht!==null){let xt=ht.texture.format;H=p.has(xt)}if(H){let xt=ht.texture.type,Rt=f.has(xt),ct=P.getClearColor(),pt=P.getClearAlpha(),Ct=ct.r,Wt=ct.g,ne=ct.b;Rt?(S[0]=Ct,S[1]=Wt,S[2]=ne,S[3]=pt,U.clearBufferuiv(U.COLOR,0,S)):(C[0]=Ct,C[1]=Wt,C[2]=ne,C[3]=pt,U.clearBufferiv(U.COLOR,0,C))}else k|=U.COLOR_BUFFER_BIT}E&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),X=g},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P.dispose(),vt.dispose(),tt.dispose(),Xt.dispose(),Vt.dispose(),T.dispose(),ft.dispose(),V.dispose(),gt.dispose(),Bt.dispose(),st.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Qs),dt.removeEventListener("sessionend",$n),ln.stop()};function Ut(g){g.preventDefault(),ac("WebGLRenderer: Context Lost."),O=!0}function Jt(){ac("WebGLRenderer: Context Restored."),O=!1;let g=ze.autoReset,E=yt.enabled,W=yt.autoUpdate,k=yt.needsUpdate,H=yt.type;Qt(),ze.autoReset=g,yt.enabled=E,yt.autoUpdate=W,yt.needsUpdate=k,yt.type=H}function wt(g){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function xe(g){let E=g.target;E.removeEventListener("dispose",xe),Ge(E)}function Ge(g){on(g),Vt.remove(g)}function on(g){let E=Vt.get(g).programs;E!==void 0&&(E.forEach(function(W){st.releaseProgram(W)}),g.isShaderMaterial&&st.releaseShaderCache(g))}this.renderBufferDirect=function(g,E,W,k,H,xt){E===null&&(E=mn);let Rt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=lt(g,E,W,k,H);St.setMaterial(k,Rt);let pt=W.index,Ct=1;if(k.wireframe===!0){if(pt=V.getWireframeAttribute(W),pt===void 0)return;Ct=2}let Wt=W.drawRange,ne=W.attributes.position,Dt=Wt.start*Ct,le=(Wt.start+Wt.count)*Ct;xt!==null&&(Dt=Math.max(Dt,xt.start*Ct),le=Math.min(le,(xt.start+xt.count)*Ct)),pt!==null?(Dt=Math.max(Dt,0),le=Math.min(le,pt.count)):ne!=null&&(Dt=Math.max(Dt,0),le=Math.min(le,ne.count));let Oe=le-Dt;if(Oe<0||Oe===1/0)return;gt.setup(H,k,ct,W,pt);let Se,Ce=Q;if(pt!==null&&(Se=y.get(pt),Ce=Mt,Ce.setIndex(Se)),H.isMesh)k.wireframe===!0?(St.setLineWidth(k.wireframeLinewidth*xn()),Ce.setMode(U.LINES)):Ce.setMode(U.TRIANGLES);else if(H.isLine){let cn=k.linewidth;cn===void 0&&(cn=1),St.setLineWidth(cn*xn()),H.isLineSegments?Ce.setMode(U.LINES):H.isLineLoop?Ce.setMode(U.LINE_LOOP):Ce.setMode(U.LINE_STRIP)}else H.isPoints?Ce.setMode(U.POINTS):H.isSprite&&Ce.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let cn=H._multiDrawStarts,Ft=H._multiDrawCounts,_n=H._multiDrawCount,be=pt?y.get(pt).bytesPerElement:1,qi=Vt.get(k).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)qi.setValue(U,"_gl_DrawID",hn),Ce.render(cn[hn]/be,Ft[hn])}else if(H.isInstancedMesh)Ce.renderInstances(Dt,Oe,H.count);else if(W.isInstancedBufferGeometry){let cn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ft=Math.min(W.instanceCount,cn);Ce.renderInstances(Dt,Oe,Ft)}else Ce.render(Dt,Oe)};function Xi(g,E,W,k){X!==null&&g.isNodeMaterial&&X.setObject(k,g),ke===!0&&j.setState(g,W,!1),g.transparent===!0&&g.side===Nn&&g.forceSinglePass===!1?(g.side=an,g.needsUpdate=!0,N(g,E,k),g.side=Gi,g.needsUpdate=!0,N(g,E,k),g.side=Nn):N(g,E,k)}this.compile=function(g,E,W=null){W===null&&(W=g),X!==null&&X.renderStart(g,E,W),A=tt.get(W),A.init(E),b.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(E.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),g!==W&&g.traverseVisible(function(H){H.isLight&&H.layers.test(E.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),Qe=this.localClippingEnabled,ke=j.init(this.clippingPlanes,Qe),ke===!0&&j.setGlobalState(this.clippingPlanes,E),X!==null&&yt.render(A.state.shadowsArray,W,E);let k=new Set;return g.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let ct=xt[Rt];Xi(ct,W,E,H),k.add(ct)}else Xi(xt,W,E,H),k.add(xt)}),A=b.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(g,E,W=null){let k=this.compile(g,E,W);return new Promise(H=>{function xt(){if(k.forEach(function(Rt){let pt=Vt.get(Rt).currentProgram;(pt===void 0||pt.isReady())&&k.delete(Rt)}),k.size===0){H(g);return}setTimeout(xt,10)}Me.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let $s=null;function Ks(g){$s&&$s(g)}function Qs(){ln.stop()}function $n(){ln.start()}let ln=new Su;ln.setAnimationLoop(Ks),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(g){$s=g,dt.setAnimationLoop(g),g===null?ln.stop():ln.start()},dt.addEventListener("sessionstart",Qs),dt.addEventListener("sessionend",$n),this.render=function(g,E){if(E!==void 0&&E.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(g,E);let W=dt.enabled===!0&&dt.isPresenting===!0,k=B!==null&&(ht===null||W)&&B.begin(D,ht);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(E),E=dt.getCamera()),g.isScene===!0&&g.onBeforeRender(D,g,E,ht),A=tt.get(g,b.length),A.init(E),A.state.textureUnits=Xt.getTextureUnits(),b.push(A),Re.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),E.isArrayCamera?Le.setFromArrayCamera(E):se.setFromProjectionMatrix(Re,Pn,E.reversedDepth),Qe=this.localClippingEnabled,ke=j.init(this.clippingPlanes,Qe),R=vt.get(g,x.length),R.init(),x.push(R),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Rt=D.xr.getDepthSensingMesh();Rt!==null&&Rn(Rt,E,-1/0,D.sortObjects)}Rn(g,E,0,D.sortObjects),R.finish(),X!==null&&X.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Zt,ge),gn=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,gn&&P.addToRenderList(R,g),this.info.autoReset===!0&&this.info.reset(),ke===!0&&j.beginShadows();let H=A.state.shadowsArray;if(yt.render(H,g,E),ke===!0&&j.endShadows(),(k&&B.hasRenderPass())===!1){let Rt=R.opaque,ct=R.transmissive;if(A.setupLights(),E.isArrayCamera){let pt=E.cameras;if(ct.length>0)for(let Ct=0,Wt=pt.length;Ct<Wt;Ct++){let ne=pt[Ct];tr(Rt,ct,g,ne)}gn&&P.render(g);for(let Ct=0,Wt=pt.length;Ct<Wt;Ct++){let ne=pt[Ct];js(R,g,ne,ne.viewport)}}else ct.length>0&&tr(Rt,ct,g,E),gn&&P.render(g),js(R,g,E)}ht!==null&&q===0&&(Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht)),k&&B.end(D),g.isScene===!0&&g.onAfterRender(D,g,E),gt.resetDefaultState(),J=-1,rt=null,b.pop(),b.length>0?(A=b[b.length-1],Xt.setTextureUnits(A.state.textureUnits),ke===!0&&j.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,X!==null&&X.renderEnd()};function Rn(g,E,W,k){if(g.visible===!1)return;if(g.layers.test(E.layers)){if(g.isGroup)W=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(E);else if(g.isLight)A.pushLight(g),g.castShadow&&A.pushShadow(g);else if(g.isSprite){let Rt=E.isArrayCamera?Le:se;if(!g.frustumCulled||g.intersectsFrustum(Rt)){k&&fe.setFromMatrixPosition(g.matrixWorld).applyMatrix4(Re);let ct=ft.update(g),pt=g.material;pt.visible&&R.push(g,ct,pt,W,fe.z,null,E)}}else if(g.isMesh||g.isLine||g.isPoints){let Rt=E.isArrayCamera?Le:se;if(!g.frustumCulled||g.intersectsFrustum(Rt)){let ct=ft.update(g),pt=g.material;if(k&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),fe.copy(g.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),fe.copy(ct.boundingSphere.center)),fe.applyMatrix4(g.matrixWorld).applyMatrix4(Re)),Array.isArray(pt)){let Ct=ct.groups;for(let Wt=0,ne=Ct.length;Wt<ne;Wt++){let Dt=Ct[Wt],le=pt[Dt.materialIndex];le&&le.visible&&R.push(g,ct,le,W,fe.z,Dt,E)}}else pt.visible&&R.push(g,ct,pt,W,fe.z,null,E)}}}let xt=g.children;for(let Rt=0,ct=xt.length;Rt<ct;Rt++)Rn(xt[Rt],E,W,k)}function js(g,E,W,k){let{opaque:H,transmissive:xt,transparent:Rt}=g;A.setupLightsView(W),ke===!0&&j.setGlobalState(D.clippingPlanes,W),k&&St.viewport(ut.copy(k)),H.length>0&&v(H,E,W),xt.length>0&&v(xt,E,W),Rt.length>0&&v(Rt,E,W),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function tr(g,E,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Dt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new Tn(1,1,{generateMipmaps:!0,type:Dt?Xn:Sn,minFilter:gi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let xt=A.state.transmissionRenderTarget[k.id],Rt=k.viewport||ut;xt.setSize(Rt.z*D.transmissionResolutionScale,Rt.w*D.transmissionResolutionScale);let ct=D.getRenderTarget(),pt=D.getActiveCubeFace(),Ct=D.getActiveMipmapLevel();D.setRenderTarget(xt),D.getClearColor(K),bt=D.getClearAlpha(),bt<1&&D.setClearColor(16777215,.5),D.clear(),gn&&P.render(W);let Wt=D.toneMapping;D.toneMapping=ni;let ne=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ke===!0&&j.setGlobalState(D.clippingPlanes,k),v(g,W,k),Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let le=0,Oe=E.length;le<Oe;le++){let Se=E[le],{object:Ce,geometry:cn,material:Ft,group:_n}=Se;if(Ft.side===Nn&&Ce.layers.test(k.layers)){let be=Ft.side;Ft.side=an,Ft.needsUpdate=!0,L(Ce,W,k,cn,Ft,_n),Ft.side=be,Ft.needsUpdate=!0,Dt=!0}}Dt===!0&&(Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt))}D.setRenderTarget(ct,pt,Ct),D.setClearColor(K,bt),ne!==void 0&&(k.viewport=ne),D.toneMapping=Wt}function v(g,E,W){let k=E.isScene===!0?E.overrideMaterial:null;for(let H=0,xt=g.length;H<xt;H++){let Rt=g[H],{object:ct,geometry:pt,group:Ct}=Rt,Wt=Rt.material;Wt.allowOverride===!0&&k!==null&&(Wt=k),ct.layers.test(W.layers)&&L(ct,E,W,pt,Wt,Ct)}}function L(g,E,W,k,H,xt){X!==null&&H.isNodeMaterial&&X.setObject(g,H),g.onBeforeRender(D,E,W,k,H,xt),g.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),H.onBeforeRender(D,E,W,k,g,xt),H.transparent===!0&&H.side===Nn&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,D.renderBufferDirect(W,E,k,H,g,xt),H.side=Gi,H.needsUpdate=!0,D.renderBufferDirect(W,E,k,H,g,xt),H.side=Nn):D.renderBufferDirect(W,E,k,H,g,xt),g.onAfterRender(D,E,W,k,H,xt)}function F(g){let E=0;for(let W of g)W.texture!==null&&E++;return E}function N(g,E,W){E.isScene!==!0&&(E=mn);let k=Vt.get(g),H=A.state.lights,xt=A.state.shadowsArray,Rt=H.state.version,ct=st.getParameters(g,H.state,xt,E,W,A.state.lightProbeGridArray),pt=st.getProgramCacheKey(ct),Ct=k.programs;k.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,k.fog=E.fog;let Wt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;k.envMap=T.get(g.envMap||k.environment,Wt),k.envMapRotation=k.environment!==null&&g.envMap===null?E.environmentRotation:g.envMapRotation,Ct===void 0&&(g.addEventListener("dispose",xe),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let ne=Ct.get(pt);if(ne!==void 0){if(k.currentProgram===ne&&k.lightsStateVersion===Rt)return ot(g,ct),ne}else ct.uniforms=st.getUniforms(g),X!==null&&g.isNodeMaterial&&X.build(g,W,ct),g.onBeforeCompile(ct,D),ne=st.acquireProgram(ct,pt),Ct.set(pt,ne),k.uniforms=ct.uniforms;let Dt=k.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Dt.clippingPlanes=j.uniform),ot(g,ct),k.needsLights=It(g),k.lightsStateVersion=Rt,k.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.sunLights.value=H.state.sun,Dt.sunLightShadows.value=H.state.sunShadow,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.sunShadowMatrix.value=H.state.sunShadowMatrix,Dt.sunShadowCascade.value=H.state.sunShadowCascade,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=F(A.state.lightProbeGridArray),k.currentProgram=ne,k.uniformsList=null,ne}function z(g,E,W,k,H){let xt=Vt.get(g),Rt=xt.currentProgram.id+","+k+","+H,ct=xt.programVariants.get(Rt);return ct===void 0?(ct=N(g,E,W),xt.programVariants.set(Rt,ct)):(xt.currentProgram=ct,xt.uniformsList=null,xt.outputColorSpace=k,xt.toneMapping=H),ct}function it(g){if(g.uniformsList===null){let E=g.currentProgram.getUniforms();g.uniformsList=Vs.seqWithValue(E.seq,g.uniforms)}return g.uniformsList}function ot(g,E){let W=Vt.get(g);W.outputColorSpace=E.outputColorSpace,W.batching=E.batching,W.batchingColor=E.batchingColor,W.instancing=E.instancing,W.instancingColor=E.instancingColor,W.instancingMorph=E.instancingMorph,W.skinning=E.skinning,W.morphTargets=E.morphTargets,W.morphNormals=E.morphNormals,W.morphColors=E.morphColors,W.morphTargetsCount=E.morphTargetsCount,W.numClippingPlanes=E.numClippingPlanes,W.numIntersection=E.numClipIntersection,W.vertexAlphas=E.vertexAlphas,W.vertexTangents=E.vertexTangents,W.toneMapping=E.toneMapping}function lt(g,E,W,k,H){E.isScene!==!0&&(E=mn),Xt.resetTextureUnits();let xt=E.fog,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?E.environment:null,ct=ht===null?D.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ce.workingColorSpace,pt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=T.get(k.envMap||Rt,pt),Wt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ne=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Dt=!!W.morphAttributes.position,le=!!W.morphAttributes.normal,Oe=!!W.morphAttributes.color,Se=ni;k.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Se=D.toneMapping);let Ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,cn=Ce!==void 0?Ce.length:0,Ft=Vt.get(k),_n=A.state.lights;if(ke===!0&&(Qe===!0||g!==rt)){let Be=g===rt&&k.id===J;j.setState(k,g,Be)}let be=!1,qi=!1;k.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==_n.state.version||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Ct||k.fog===!0&&Ft.fog!==xt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==j.numPlanes||Ft.numIntersection!==j.numIntersection)||Ft.vertexAlphas!==Wt||Ft.vertexTangents!==ne||Ft.morphTargets!==Dt||Ft.morphNormals!==le||Ft.morphColors!==Oe||Ft.morphTargetsCount!==cn||Ft.numLightProbeGrids!==F(A.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==ct||Ft.toneMapping!==Se)&&(qi=!0):(be=!0,Ft.__version=k.version);let hn=Ft.currentProgram;(be===!0||qi===!0)&&(hn=qi===!0?z(k,E,H,ct,Se):N(k,E,H),X&&k.isNodeMaterial&&X.onUpdateProgram(k,hn,Ft));let Jr=!1,Ai=!1,Yi=!1,me=hn.getUniforms(),sn=Ft.uniforms;if(St.useProgram(hn.program)&&(Jr=!0,Ai=!0,Yi=!0),k.id!==J&&(J=k.id,Ai=!0),Jr||rt!==g){St.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),me.setValue(U,"projectionMatrix",g.projectionMatrix),me.setValue(U,"viewMatrix",g.matrixWorldInverse);let tn=me.map.cameraPosition;tn!==void 0&&tn.setValue(U,Ae.setFromMatrixPosition(g.matrixWorld)),Te.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(U,"isOrthographic",g.isOrthographicCamera===!0),rt!==g&&(rt=g,Ai=!0,Yi=!0)}if(Ft.needsLights&&(_n.state.sunShadowMap.length>0&&me.setValue(U,"sunShadowMap",_n.state.sunShadowMap,Xt),_n.state.directionalShadowMap.length>0&&me.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,Xt),_n.state.spotShadowMap.length>0&&me.setValue(U,"spotShadowMap",_n.state.spotShadowMap,Xt),_n.state.pointShadowMap.length>0&&me.setValue(U,"pointShadowMap",_n.state.pointShadowMap,Xt)),H.isSkinnedMesh){me.setOptional(U,H,"bindMatrix"),me.setOptional(U,H,"bindMatrixInverse");let Be=H.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),me.setValue(U,"boneTexture",Be.boneTexture,Xt))}H.isBatchedMesh&&(me.setOptional(U,H,"batchingTexture"),me.setValue(U,"batchingTexture",H._matricesTexture,Xt),me.setOptional(U,H,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",H._indirectTexture,Xt),me.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",H._colorsTexture,Xt));let kn=W.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&nt.update(H,W,hn),(Ai||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,me.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&E.environment!==null&&(sn.envMapIntensity.value=E.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Ug()),Ai){if(me.setValue(U,"toneMappingExposure",D.toneMappingExposure),Ft.needsLights&&Et(sn,Yi),xt&&k.fog===!0&&_t.refreshFogUniforms(sn,xt),_t.refreshMaterialUniforms(sn,k,Tt,kt,A.state.transmissionRenderTarget[g.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Be=w,tn=0;for(let ai of A.state.lightProbeGridArray)ai.texture!==null&&(Be.textures[tn]=ai.texture,Be.min[tn]=ai.boundingBox.min,Be.max[tn]=ai.boundingBox.max,Be.resolution[tn]=ai.resolution,tn++);for(let ai in Be)Be[ai].length=tn;sn.probesSH.value=Be.textures,sn.probesMin.value=Be.min,sn.probesMax.value=Be.max,sn.probesResolution.value=Be.resolution}Vs.upload(U,it(Ft),sn,Xt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vs.upload(U,it(Ft),sn,Xt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(U,"center",H.center),me.setValue(U,"modelViewMatrix",H.modelViewMatrix),me.setValue(U,"normalMatrix",H.normalMatrix),me.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Be=k.uniformsGroups;for(let tn=0,ai=Be.length;tn<ai;tn++){let kc=Be[tn];Bt.update(kc,hn),Bt.bind(kc,hn)}}return hn}function Et(g,E){g.ambientLightColor.needsUpdate=E,g.lightProbe.needsUpdate=E,g.sunLights.needsUpdate=E,g.sunLightShadows.needsUpdate=E,g.directionalLights.needsUpdate=E,g.directionalLightShadows.needsUpdate=E,g.pointLights.needsUpdate=E,g.pointLightShadows.needsUpdate=E,g.spotLights.needsUpdate=E,g.spotLightShadows.needsUpdate=E,g.rectAreaLights.needsUpdate=E,g.hemisphereLights.needsUpdate=E}function It(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(g,E,W){let k=Vt.get(g);k.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Vt.get(g.texture).__webglTexture=E,Vt.get(g.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,E){let W=Vt.get(g);W.__webglFramebuffer=E,W.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(g,E=0,W=0){ht=g,et=E,q=W;let k=null,H=!1,xt=!1;if(g){let ct=Vt.get(g);if(ct.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(U.FRAMEBUFFER,ct.__webglFramebuffer),ut.copy(g.viewport),Nt.copy(g.scissor),Yt=g.scissorTest,St.viewport(ut),St.scissor(Nt),St.setScissorTest(Yt),J=-1;return}else if(ct.__webglFramebuffer===void 0)Xt.setupRenderTarget(g);else if(ct.__hasExternalTextures)Xt.rebindTextures(g,Vt.get(g.texture).__webglTexture,Vt.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Wt=g.depthTexture;if(ct.__boundDepthTexture!==Wt){if(Wt!==null&&Vt.has(Wt)&&(g.width!==Wt.image.width||g.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(g)}}let pt=g.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(xt=!0);let Ct=Vt.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ct[E])?k=Ct[E][W]:k=Ct[E],H=!0):g.samples>0&&Xt.useMultisampledRTT(g)===!1?k=Vt.get(g).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[W]:k=Ct,ut.copy(g.viewport),Nt.copy(g.scissor),Yt=g.scissorTest}else ut.copy(Gt).multiplyScalar(Tt).floor(),Nt.copy(pe).multiplyScalar(Tt).floor(),Yt=ve;if(W!==0&&(k=$),St.bindFramebuffer(U.FRAMEBUFFER,k)&&St.drawBuffers(g,k),St.viewport(ut),St.scissor(Nt),St.setScissorTest(Yt),H){let ct=Vt.get(g.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+E,ct.__webglTexture,W)}else if(xt){let ct=E;for(let pt=0;pt<g.textures.length;pt++){let Ct=Vt.get(g.textures[pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+pt,Ct.__webglTexture,W,ct)}}else if(g!==null&&W!==0){let ct=Vt.get(g.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,W)}J=-1};function te(g){let E=Vt.get(g);return(E.__readFormat!==g.format||E.__readType!==g.type)&&(E.__readFormat=g.format,E.__readType=g.type,E.__formatReadable=Te.textureFormatReadable(g.format),E.__typeReadable=Te.textureTypeReadable(g.type)),E}this.readRenderTargetPixels=function(g,E,W,k,H,xt,Rt,ct=0){if(!(g&&g.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Vt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Rt!==void 0&&(pt=pt[Rt],Array.isArray(pt)&&(pt=pt[0])),pt){St.bindFramebuffer(U.FRAMEBUFFER,pt);try{let Ct=g.textures[ct],Wt=Ct.format,ne=Ct.type;g.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Dt=te(Ct);if(Dt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=g.width-k&&W>=0&&W<=g.height-H&&U.readPixels(E,W,k,H,mt.convert(Wt),mt.convert(ne),xt)}finally{let Ct=ht!==null?Vt.get(ht).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=function(g,E,W,k,H,xt,Rt,ct=0){return Ri(this,null,function*(){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Vt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Rt!==void 0&&(pt=pt[Rt],Array.isArray(pt)&&(pt=pt[0])),pt)if(E>=0&&E<=g.width-k&&W>=0&&W<=g.height-H){St.bindFramebuffer(U.FRAMEBUFFER,pt);let Ct=g.textures[ct],Wt=Ct.format,ne=Ct.type;g.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Dt=te(Ct);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(E,W,k,H,mt.convert(Wt),mt.convert(ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Oe=ht!==null?Vt.get(ht).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Oe);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),yield Zh(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(le),U.deleteSync(Se),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")})},this.copyFramebufferToTexture=function(g,E=null,W=0){let k=Math.pow(2,-W),H=Math.floor(g.image.width*k),xt=Math.floor(g.image.height*k),Rt=E!==null?E.x:0,ct=E!==null?E.y:0;Xt.setTexture2D(g,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Rt,ct,H,xt),St.unbindTexture()},this.copyTextureToTexture=function(g,E,W=null,k=null,H=0,xt=0){let Rt,ct,pt,Ct,Wt,ne,Dt,le,Oe,Se=g.isCompressedTexture?g.mipmaps[xt]:g.image;if(W!==null)Rt=W.max.x-W.min.x,ct=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Wt=W.min.y,ne=W.isBox3?W.min.z:0;else{let me=Math.pow(2,-H);Rt=Math.floor(Se.width*me),ct=Math.floor(Se.height*me),g.isDataArrayTexture?pt=Se.depth:g.isData3DTexture?pt=Math.floor(Se.depth*me):pt=1,Ct=0,Wt=0,ne=0}k!==null?(Dt=k.x,le=k.y,Oe=k.z):(Dt=0,le=0,Oe=0);let Ce=mt.convert(E.format),cn=mt.convert(E.type),Ft;E.isData3DTexture?(Xt.setTexture3D(E,0),Ft=U.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(Xt.setTexture2DArray(E,0),Ft=U.TEXTURE_2D_ARRAY):(Xt.setTexture2D(E,0),Ft=U.TEXTURE_2D),St.activeTexture(U.TEXTURE0),St.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,E.flipY),St.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),St.pixelStorei(U.UNPACK_ALIGNMENT,E.unpackAlignment);let _n=St.getParameter(U.UNPACK_ROW_LENGTH),be=St.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=St.getParameter(U.UNPACK_SKIP_PIXELS),hn=St.getParameter(U.UNPACK_SKIP_ROWS),Jr=St.getParameter(U.UNPACK_SKIP_IMAGES);St.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),St.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),St.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),St.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),St.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let Ai=g.isDataArrayTexture||g.isData3DTexture,Yi=E.isDataArrayTexture||E.isData3DTexture;if(g.isDepthTexture){let me=Vt.get(g),sn=Vt.get(E),kn=Vt.get(me.__renderTarget),Be=Vt.get(sn.__renderTarget);St.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let tn=0;tn<pt;tn++)Ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(g).__webglTexture,H,ne+tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,xt,Oe+tn)),U.blitFramebuffer(Ct,Wt,Ct+Rt,Wt+ct,Dt,le,Dt+Rt,le+ct,U.DEPTH_BUFFER_BIT,U.NEAREST);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||g.isRenderTargetTexture||Vt.has(g)){let me=Vt.get(g),sn=Vt.get(E);St.bindFramebuffer(U.READ_FRAMEBUFFER,I),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let kn=0;kn<pt;kn++)Ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,H,ne+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,H),Yi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,xt,Oe+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,xt),H!==0?U.blitFramebuffer(Ct,Wt,Ct+Rt,Wt+ct,Dt,le,Dt+Rt,le+ct,U.COLOR_BUFFER_BIT,U.NEAREST):Yi?U.copyTexSubImage3D(Ft,xt,Dt,le,Oe+kn,Ct,Wt,Rt,ct):U.copyTexSubImage2D(Ft,xt,Dt,le,Ct,Wt,Rt,ct);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yi?g.isDataTexture||g.isData3DTexture?U.texSubImage3D(Ft,xt,Dt,le,Oe,Rt,ct,pt,Ce,cn,Se.data):E.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,xt,Dt,le,Oe,Rt,ct,pt,Ce,Se.data):U.texSubImage3D(Ft,xt,Dt,le,Oe,Rt,ct,pt,Ce,cn,Se):g.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Dt,le,Rt,ct,Ce,cn,Se.data):g.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Dt,le,Se.width,Se.height,Ce,Se.data):U.texSubImage2D(U.TEXTURE_2D,xt,Dt,le,Rt,ct,Ce,cn,Se);St.pixelStorei(U.UNPACK_ROW_LENGTH,_n),St.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be),St.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),St.pixelStorei(U.UNPACK_SKIP_ROWS,hn),St.pixelStorei(U.UNPACK_SKIP_IMAGES,Jr),xt===0&&E.generateMipmaps===!0&&E.mipmapsAutoUpdate===!0&&U.generateMipmap(Ft),St.unbindTexture()},this.initRenderTarget=function(g){Vt.get(g).__webglFramebuffer===void 0&&Xt.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Xt.setTextureCube(g,0):g.isData3DTexture?Xt.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Xt.setTexture2DArray(g,0):Xt.setTexture2D(g,0),St.unbindTexture()},this.resetState=function(){et=0,q=0,ht=null,St.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function oe(i,t){let e=new Array(i).fill(0);for(let[n,s,r]of t)for(let a=n;a<s&&a<i;a++)e[a]=r;return e}var Ac={width:76,halfDepth:4,theme:"kitchen",heights:oe(76,[[0,1,1],[1,17,2],[17,18,1],[28,29,1],[29,43,2],[43,44,1],[54,55,1],[55,73,2],[73,74,1],[62,66,4]]),cake:{x0:62,x1:66,h:2},start:{x0:5,x1:8},goal:{x0:62,x1:66},steam:[{cx:23,w:3.2,base:0,top:30,lift:15,phase:0},{cx:49,w:3.2,base:0,top:30,lift:15,phase:2.1},{cx:70,w:3,base:2,top:30,lift:15,phase:4}],trees:[],bounds:{minX:-40,maxX:110,maxY:26},camera:{offset:[7,5.5,15],roll:0,fov:45}},Fg=yn(Ve({},Ac),{cake:null,steam:void 0,heights:oe(76,[[0,1,1],[1,17,2],[17,18,1],[28,29,1],[29,43,2],[43,44,1],[54,55,1],[55,73,2],[73,74,1],[8,16,4]]),start:{x0:3,x1:6},goal:{x0:-50,x1:-46},noGoal:!0}),Fn=[{id:1,name:"First Flight",tagline:"Try to land!",width:30,halfDepth:4,heights:oe(30,[[0,2,1],[2,24,3],[24,26,2],[26,28,1]]),start:{x0:5,x1:8},goal:{x0:16,x1:20},trees:[[3,-3],[9,-4],[12,-3],[22,-4],[23,-3],[10,-2],[21,-2]],bounds:{minX:-40,maxX:70,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:2,name:"Island Hop",tagline:"Warm up!",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},arrow:{x:10.5,z:.4},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:3,name:"The Gate",tagline:"Adjusting Piece",width:62,halfDepth:4,heights:oe(62,[[0,2,1],[2,18,3],[18,20,2],[26,30,3],[38,40,2],[40,58,3],[58,60,1]]),ceil:oe(62,[[26,30,10]]),wallTop:36,start:{x0:5,x1:8},goal:{x0:46,x1:50},trees:[[3,-3],[12,-4],[16,-3],[41,-4],[43,-3],[54,-4],[56,-3]],bounds:{minX:-40,maxX:100,maxY:33},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:4,name:"Tight Squeeze",tagline:"Ring of Rocket",width:66,halfDepth:4,heights:oe(66,[[0,2,1],[2,18,3],[18,20,2],[26,27,2],[27,29,3],[29,31,9],[31,33,3],[33,34,2],[40,42,2],[42,62,3],[62,64,1]]),wall:{x0:29,x1:31,ground:3,lo:9,hi:12},ceil:oe(66,[[29,31,12]]),wallTop:34,start:{x0:5,x1:8},goal:{x0:50,x1:54},trees:[[3,-3],[12,-4],[16,-3],[44,-4],[47,-3],[58,-4],[60,-3]],bounds:{minX:-40,maxX:110,maxY:31},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:5,name:"Trust Issues",tagline:"Don't trust everything!",width:30,halfDepth:4,heights:oe(30,[[0,2,1],[2,24,3],[24,26,2],[26,28,1]]),start:{x0:5,x1:8},goal:{x0:16,x1:20},goalMoves:[{x0:10,x1:14}],trees:[[3,-3],[9,-4],[12,-3],[22,-4],[23,-3],[10,-2],[21,-2]],bounds:{minX:-40,maxX:70,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:6,name:"Hungry Rocket",tagline:"Run-Eat-Run",width:106,halfDepth:4,heights:oe(106,[[0,2,1],[2,16,3],[16,18,2],[28,30,2],[30,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,2],[84,86,2],[86,104,3],[104,106,1]]),start:{x0:5,x1:8},goal:{x0:94,x1:98},fuel:{max:100,burn:19,refill:22},fuelPads:[{x0:34,x1:38},{x0:62,x1:66}],trees:[[3,-3],[12,-4],[31,-4],[42,-3],[59,-4],[70,-3],[87,-4],[100,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:7,name:"Pressure Plate",tagline:"Think outside the box!",width:42,halfDepth:4,heights:oe(42,[[0,2,1],[2,38,3],[38,40,2],[40,42,1]]),start:{x0:4,x1:7},goal:{x0:25,x1:29},gate:{x0:16,x1:18,top:50,openH:7,openSpeed:1.5,closeSpeed:2.5,pad:{x0:9,x1:12}},trees:[[3,-3],[14,-4],[21,-3],[23,-4],[33,-4],[35,-3]],bounds:{minX:-40,maxX:100,maxY:90},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:8,name:"Night Flight",tagline:"Grandpa session!",width:100,halfDepth:4,night:!0,heights:oe(100,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,70,3],[70,72,2],[82,84,2],[84,96,3],[96,98,2]]),start:{x0:5,x1:8},goal:{x0:62,x1:66},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[40,-3],[60,-4],[68,-3],[86,-4],[92,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:9,name:"Windy Day",tagline:"It's cold today.",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wind:{dir:-1,a0:1,a1:7.5,y0:3,y1:26,thrustMin:.58},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:10,name:"Gale Force",tagline:"I SAID IT'S VERY COLD!!!",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wind:{dir:1,a0:1,a1:7.5,y0:3,y1:26,thrustMin:.58},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:11,name:"Slingshot effect",tagline:"This is why you shouldn't skip physics class.",width:56,halfDepth:4,heights:oe(56,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,52,3],[52,54,1]]),start:{x0:5,x1:8},goal:{x0:40,x1:44},landing:{vy:22,vx:13},sling:{h:4.2,spin:6.3,chargeTime:1.8,vMin:4,vMax:22},howto:{desktop:"Hold \u2191 to stop the spin &amp; charge power, release to launch &nbsp;\xB7&nbsp; \u2190 \u2192 rotate in flight &nbsp;\xB7&nbsp; One shot, no fuel!",touch:"Hold anywhere to charge power, release to launch &nbsp;\xB7&nbsp; \u25C0 \u25B6 rotate in flight"},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[47,-3],[49,-4]],bounds:{minX:-40,maxX:100,maxY:70},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:12,name:"Upside Down",tagline:"There's a glitch in the software.",width:76,halfDepth:4,heights:oe(76,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,1]]),start:{x0:5,x1:8},goal:{x0:63,x1:67},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[41,-3],[60,-4],[70,-3]],bounds:{minX:-40,maxX:120,maxY:60},camera:{offset:[7,5.5,15],roll:Math.PI,fov:45}},{id:13,name:"Moving Island",tagline:"Why won't it stay still?",width:76,halfDepth:4,heights:oe(76,[[0,2,1],[2,18,3],[18,20,2]]),mover:{bx:38,heights:oe(18,[[0,2,2],[2,16,3],[16,18,1]]),amp:7,period:6},start:{x0:5,x1:8},goal:{x0:44,x1:48},trees:[[3,-3],[12,-4],[16,-3]],bounds:{minX:-40,maxX:110,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:14,name:"Low Ceiling",tagline:"Duck!",width:78,halfDepth:4,heights:oe(78,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,74,3],[74,76,1]]),ceil:oe(78,[[0,78,8.5]]),wallTop:11.5,ceilK:[-4,-1],roof:!0,start:{x0:5,x1:8},goal:{x0:64,x1:68},trees:[],bounds:{minX:-1,maxX:79,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:15,name:"Lost Rocket",tagline:"The Lost rocket",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},blind:{camX:44,revealX:32},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:16,name:"Mirror Mirror",tagline:"Copycat!",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[27,30,7],[32,34,2],[34,54,3],[54,56,1]]),tall:oe(58,[[27,30,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},mirror:{axis:25.25},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The pale rocket copies you in reverse: don't touch it!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The pale rocket copies you in reverse: don't touch it!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:40},camera:{offset:[9,7,28],roll:0,fov:45}},{id:17,name:"Tower Landing",tagline:"Don't look down!",width:40,halfDepth:4,heights:oe(40,[[0,16,1],[24,28,1],[30,34,1],[28,30,32]]),tall:oe(40,[[28,30,1]]),tallK:[-1,1],start:{x0:5,x1:8},goal:{x0:28,x1:30},wind:{dir:-1,a0:.8,a1:5,y0:3,y1:80,thrustMin:.6},beamH:30,trees:[[3,-3],[12,-4],[25,-3],[32,-4]],bounds:{minX:-40,maxX:80,maxY:70},camera:{offset:[8,7,22],roll:0,fov:45}},{id:18,name:"Storm Cloud",tagline:"It's a bit cloudy",width:50,halfDepth:4,heights:oe(50,[[0,2,1],[2,16,3],[16,18,2],[26,28,2],[28,40,3],[40,42,2]]),mover:{bx:54,heights:oe(18,[[0,2,2],[2,16,3],[16,18,1]]),amp:6,period:7},storm:{period:6,warn:.8},start:{x0:5,x1:8},goal:{x0:60,x1:64},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Lightning: be on the ground when the clouds flash!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Lightning every 6 seconds: be on the ground when the clouds flash!"},trees:[[3,-3],[10,-4],[14,-3],[30,-4],[36,-3]],bounds:{minX:-40,maxX:140,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:19,name:"Wobbly Rocket",tagline:"Who left the fins loose?",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wobble:{k:.55,bias:.5,freq:.9},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The rocket wobbles: keep correcting it!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The rocket wobbles: keep correcting it!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:20,name:"Two Rockets",tagline:"Double trouble.",width:98,halfDepth:4,heights:oe(98,[[0,2,1],[2,16,3],[16,18,2],[24,26,2],[26,40,3],[40,42,2],[48,50,2],[50,64,3],[64,66,2],[72,74,3],[74,94,4],[94,96,3]]),start:{x0:5,x1:8},goal:{x0:56,x1:60},twin:{start:{x0:30,x1:33},goal:{x0:86,x1:90}},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Both rockets obey: land each on its own black &amp; white block!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Both rockets obey: land each on its own block!"},trees:[[3,-3],[12,-4],[28,-4],[37,-3],[52,-4],[60,-3],[78,-4],[91,-3]],bounds:{minX:-40,maxX:140,maxY:60},camera:{offset:[8,6.5,20],roll:0,fov:45}},{id:21,name:"Rocking Boat",tagline:"Land on the boat, they said.",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2]]),ship:{bx:34,cols:[0,0,0,0,0,0,0,0,0,1.2,1.2,1.2,1.2,1.2,0],base:2.4,waves:[[1.3,3.4,0],[.6,2.1,1.3],[.3,1.3,.7]]},landing:{vy:5,vx:4},start:{x0:5,x1:8},goal:{x0:38,x1:41},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The boat rocks on the waves: time your landing!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The boat rocks on the waves: time your landing!"},trees:[[3,-3],[12,-4],[16,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:22,name:"Gamble",tagline:"This is why you should never ignore advice from adults.",width:106,halfDepth:4,heights:oe(106,[[0,2,1],[2,16,3],[16,18,2],[28,30,2],[30,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,2],[84,86,2],[86,104,3],[104,106,1]]),start:{x0:5,x1:8},goal:{x0:94,x1:98},fuel:{max:100,burn:19,refill:22,drain:26},fuelPads:[{x0:30,x1:34},{x0:35,x1:39},{x0:40,x1:44},{x0:58,x1:62},{x0:63,x1:67},{x0:68,x1:72}],gamble:{groups:[[0,1,2],[3,4,5]]},trees:[[3,-3],[12,-4],[37,-4],[70,-3],[87,-4],[100,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:23,name:"Slam Dunk",tagline:"Basket-rocket!",width:78,halfDepth:4,heights:oe(78,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,74,3],[74,76,1]]),start:{x0:5,x1:8},goal:{x0:64,x1:68},hoop:{cx:66,rimY:8.6,r0:1.9,r1:1.45,depth:3.6,thick:.4},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Drop through the hoop from above and land on the pad!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Drop through the hoop from above and land on the pad!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[40,-3],[60,-4],[72,-3]],bounds:{minX:-40,maxX:110,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},yn(Ve({id:24,name:"Kitchen Chaos",tagline:"Don't burn dinner."},Ac),{howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Steam blows you up: steer through it, mind the ceiling, land on the cake!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Steam blows you up: steer through it, land on the cake!"}}),yn(Ve({id:25,name:"Cheap Material",tagline:"Cheap material effect:"},Ac),{heat:{up:.25,down:.1},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Thrusting heats the rocket: let it cool or it burns!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Thrusting heats the rocket: let it cool or it burns!"}}),{id:26,name:"Pirate Ship",tagline:"Arr, ye be warned.",width:110,halfDepth:4,heights:oe(110,[[0,2,1],[2,20,3],[20,22,2],[32,34,2],[34,48,3],[48,50,2],[58,60,2],[60,78,3],[78,80,2]]),start:{x0:5,x1:8},goal:{x0:66,x1:70},pirate:{bx:92,y:1.5,gravity:7,cannons:[{x:.9},{x:2.6},{x:4.3},{x:6}]},volleys:{first:3.5,gap:[2.2,3.4],aim:.8,safeX:27},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Dodge the cannonballs and land between volleys!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Dodge the cannonballs and land between volleys!"},trees:[[3,-3],[12,-4],[17,-3],[37,-4],[44,-3],[63,-4],[74,-3]],bounds:{minX:-40,maxX:120,maxY:60},camera:{offset:[9,7,21],roll:0,fov:45}},{id:27,name:"Save the Base",tagline:"Save the base!",width:110,halfDepth:4,heights:oe(110,[[0,2,1],[2,22,3],[22,24,2],[5,11,6],[34,36,2],[36,54,3],[54,56,2],[78,80,2],[80,98,3],[98,100,2]]),bunker:{x0:5,x1:11,base:3,door:7},start:{x0:6,x1:9},goal:{x0:-50,x1:-46},noGoal:!0,pirate:{bx:62,y:1.5,gravity:7,cannons:[{x:.9},{x:2.6},{x:4.3},{x:6}]},raid:{triggerX:34,slide:46,arrive:2.6,fuse:9,flight:2.6,target:{x:8,y:4.6},base:{x0:4.6,x1:11.4,top:6.3},shots:[0,1,2],gapT:.3},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Crash into the pirate ship before it fires at the base!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Crash into the pirate ship before it fires!"},trees:[[3,-3],[15,-4],[19,-3],[40,-4],[50,-3],[84,-4],[93,-3]],bounds:{minX:-40,maxX:135,maxY:60},camera:{offset:[9,7,21],roll:0,fov:45}},{id:28,name:"Simon Says",tagline:"Simon says",width:100,halfDepth:4,heights:oe(100,[[0,2,1],[2,18,3],[18,20,2],[28,30,2],[30,94,3],[94,96,2]]),start:{x0:5,x1:8},goal:{x0:-50,x1:-46},noGoal:!0,simon:{platforms:[{id:"green",x0:41,x1:45},{id:"yellow",x0:63,x1:67}],screen:{cx:54,w:18,h:9,y:4.2,z:-4},near:26,rounds:3},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Watch the screen, then land on the colours in the same order!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Watch the screen, then land on the colours in the same order!"},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[78,-4],[86,-3],[91,-4]],bounds:{minX:-40,maxX:130,maxY:60},camera:{offset:[9,7,23],roll:0,fov:45}},{id:29,name:"Insert a Coin",tagline:"Insert a coin!",width:56,halfDepth:4,heights:oe(56,[[0,2,1],[2,13,3],[13,15,2],[20,22,2],[22,33,3],[33,35,1],[40,42,2],[42,53,3],[53,55,1]]),start:{x0:5,x1:8},goal:{x0:46,x1:50},fuel:{max:100,burn:19,refill:22},fuelPads:[{x0:9,x1:13},{x0:26,x1:30}],coins:[{x:9,y:7.5},{x:11.5,y:9.5},{x:14,y:9.5},{x:16.5,y:10.5},{x:18.5,y:9.5},{x:21.5,y:8},{x:24,y:6.5},{x:27,y:9.5},{x:30,y:8},{x:33,y:9.5},{x:36,y:10.5},{x:38.5,y:9.5},{x:41.5,y:8},{x:44,y:6.5},{x:47,y:9}],retro:!0,howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block"},trees:[],bounds:{minX:-1,maxX:57,maxY:25},camera:{offset:[0,0,40],roll:0,fov:45,fixed:{cx:28,cy:9,halfW:32,halfH:14}}},yn(Ve({id:30,name:"Toasting",tagline:"Fast! I'm already late."},Fg),{toast:{x0:8,x1:16,top:4,thick:2,reach:5.5,rate:.9,sigma:1.3,end:3,win:.6},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Toast both ends of the bread with your flame: brown is good, black is burnt!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Toast both ends of the bread: brown is good, black is burnt!"}}),{id:31,name:"Ligma Gate",tagline:"Nice try",width:104,halfDepth:4,heights:oe(104,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,98,3],[98,100,1]]),start:{x0:5,x1:8},goal:{x0:62,x1:66},runner:{min:35,max:97,flee:12,speed:6.5},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The landing pad runs away from you: trap it against the edge of the island!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The landing pad runs away: trap it against the edge of the island!"},trees:[[3,-3],[12,-4],[16,-3],[40,-4],[52,-3],[72,-4],[84,-3],[94,-4]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:32,name:"Rainy Window",tagline:"Rain, it's done bro! \u{1F44D}",width:58,halfDepth:4,heights:oe(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},rain:!0,howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The window is rainy: land by feel!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The window is rainy: land by feel!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:33,name:"I'm Tired",tagline:"Build it. Weather it. Land it.",width:100,halfDepth:4,heights:oe(100,[[0,2,1],[2,18,3],[18,20,2]]),start:{x0:5,x1:8},goal:{x0:-80,x1:-76},noGoal:!0,trees:[[3,-3],[12,-4],[16,-3]],bounds:{minX:-40,maxX:140,maxY:55},camera:{offset:[9,7,22],roll:0,fov:45},architect:{minX:28,maxX:88,snap:2,steps:["ship","wall","goal","weather"],ship:{w:8,y:1.5,cannons:[{x:.9},{x:2.6},{x:4.3},{x:6}]},wall:{w:2,h:14},goal:{islandW:14,padW:4,h:3},weathers:[{id:"day",label:"Day time"},{id:"cloudy",label:"Cloudy time"},{id:"wind",label:"Air flowing"},{id:"night",label:"Night time"}],wind:{dir:-1,a0:.8,a1:5.5,y0:3,y1:24,thrustMin:.62},volleys:{first:4,gap:[2.8,4],aim:.75,safeX:24}},howto:{desktop:"\u2190 \u2192 move the piece &nbsp;\xB7&nbsp; \u2191 place it &nbsp;\xB7&nbsp; Ship \u2192 wall \u2192 winning pad \u2192 weather, then fly and land!",touch:"\u25C0 \u25B6 move the piece &nbsp;\xB7&nbsp; Hold to place &nbsp;\xB7&nbsp; Ship \u2192 wall \u2192 winning pad \u2192 weather, then fly and land!"}}];var Xo={v:[7.161,-.244,1.5,6.321,-.244,-1.5,7.161,-.244,-1.5,6.321,-.244,1.5,7.161,-.179,1.5,6.321,-.078,1.5,6.321,-.179,1.5,7.161,-.078,1.5,6.321,-.179,-1.5,7.161,-.179,-1.5,6.321,0,1.5,6.321,0,-1.5,6.321,-.078,-1.5,7.161,-.078,-1.5,7.161,0,1.5,6.321,.001,1.5,7.161,.001,1.5,7.161,0,-1.5,7.161,.001,-2.143,7.161,.001,-1.759,6.321,.001,-1.759,6.321,0,-1.759,6.321,.001,-1.5,7.161,.001,-1.5,7.161,0,-1.759,7.161,0,-2.143,6.321,.001,-2.143,6.321,0,-2.143,12.041,-.126,.598,9.677,-.157,1.512,12.041,-.151,.598,9.677,-.11,1.512,9.677,-.063,1.512,10.859,-.057,1.055,12.041,-.076,.598,12.041,-.052,.598,12.041,-.101,.598,9.61,-.47,1.512,6.984,-.321,1.542,7.7,-.47,1.512,7.227,-.321,1.542,2.125,-.052,-2.145,2.125,-.151,-2.145,1.489,-.151,-1.231,1.489,-.144,-1.231,1.489,-.138,-1.231,1.489,-.132,-1.231,1.489,-.126,-1.231,1.489,-.12,-1.231,1.489,-.114,-1.231,1.489,-.107,-1.231,1.489,-.101,-1.231,1.489,-.095,-1.231,1.489,-.089,-1.231,1.489,-.083,-1.231,1.489,-.076,-1.231,1.489,-.07,-1.231,1.489,-.064,-1.231,1.489,-.058,-1.231,1.489,-.052,-1.231,1.807,-.052,-1.688,9.063,-.161,-2.171,9.063,-.146,-2.171,10.135,-.101,-2.145,10.135,-.126,-2.145,3.64,-.642,-2.145,3.64,-.642,-1.231,3.64,-.448,-1.231,3.64,-.448,-2.145,1.174,-.005,-.674,1.221,-.005,-.688,1.221,-.052,-.688,1.127,-.052,-.659,1.127,-.005,-.659,1.726,-.371,-1.231,3.64,-.349,-2.145,3.64,-.47,-1.231,2.125,-.25,-2.145,1.561,-.47,.598,.237,-.371,-.317,1.561,-.47,-.317,.408,-.371,.141,.408,-.052,.141,0,-.101,-.317,.408,-.101,.141,0,-.098,-.317,0,-.095,-.317,0,-.092,-.317,0,-.089,-.317,0,-.086,-.317,0,-.083,-.317,0,-.079,-.317,0,-.076,-.317,0,-.073,-.317,0,-.07,-.317,0,-.067,-.317,0,-.064,-.317,0,-.061,-.317,0,-.058,-.317,0,-.055,-.317,.204,-.052,-.088,0,-.052,-.317,0,-.151,-.317,.237,-.163,-.317,.408,-.151,.141,3.804,-.204,1.512,2.487,-.371,.598,3.804,-.251,1.512,2.487,-.2,.598,2.487,-.151,.598,3.804,-.157,1.512,3.804,-.11,1.512,2.487,-.101,.598,2.487,-.052,.598,3.145,-.057,1.055,3.804,-.063,1.512,1.561,-.448,-.317,1.561,-.448,.598,4.313,-.408,1.512,3.804,-.345,1.512,4.821,-.47,1.512,2.49,-.371,-1.002,1.739,-.371,-.774,.988,-.371,-.545,1.726,-.225,-1.231,1.726,-.2,-1.231,1.726,-.175,-1.231,.237,-.237,-.317,.237,-.225,-.317,.237,-.213,-.317,.237,-.2,-.317,.237,-.188,-.317,.237,-.175,-.317,.188,-.151,-.374,.376,-.151,-.431,.563,-.151,-.488,.751,-.151,-.545,.939,-.151,-.602,1.127,-.151,-.659,1.314,-.151,-.717,0,-.148,-.317,0,-.144,-.317,0,-.141,-.317,0,-.138,-.317,0,-.135,-.317,0,-.132,-.317,0,-.129,-.317,0,-.126,-.317,0,-.123,-.317,0,-.12,-.317,0,-.117,-.317,0,-.114,-.317,0,-.11,-.317,0,-.107,-.317,0,-.104,-.317,.094,-.052,-.345,.188,-.052,-.374,.282,-.052,-.402,.376,-.052,-.431,.469,-.052,-.459,.563,-.052,-.488,.657,-.052,-.517,.751,-.052,-.545,.845,-.052,-.574,.939,-.052,-.602,1.033,-.052,-.631,1.314,-.052,-.717,1.408,-.052,-.745,3.803,-.71,-1.147,3.803,-.71,-1.977,3.64,-.642,.598,3.64,-.642,-.317,10.791,-.794,-2.145,10.791,-.448,-2.145,4.714,-.545,1.512,6.741,-.608,1.512,6.741,-.545,1.512,4.714,-.608,1.512,10.791,-.448,-.317,10.791,-.448,.598,10.791,-.448,-1.231,3.803,-.71,-.317,3.954,-.78,.436,3.803,-.71,.513,3.954,-.78,-.317,3.803,-.71,1.344,9.718,-.76,1.512,9.433,-.863,-1.977,9.433,-.863,1.344,4.53,-1.388,.594,3.954,-.78,1.188,4.53,-1.388,.138,3.954,-.78,-1.821,9.056,-.78,-1.821,9.056,-.78,1.188,3.954,-.78,-1.069,8.137,-.677,1.266,8.325,-.718,1.344,7.948,-.636,1.188,4.53,-1.388,-1.227,4.791,-1.404,-.637,4.53,-1.388,-.772,4.791,-1.404,-.957,7.616,-1.388,-1.227,7.616,-1.388,.594,4.53,-1.388,-.317,4.791,-1.404,.324,6.963,-1.404,-.957,6.963,-1.404,.324,4.791,-1.404,-.317,4.791,-1.404,.004,9.677,-.218,1.512,9.841,-.474,.598,12.041,-.375,.598,10.135,-.25,-1.231,9.841,-.509,-.317,9.841,-.349,-1.231,13.099,-.41,-.317,11.47,-.151,-.774,10.135,-.151,-1.231,10.135,-.138,-1.231,10.135,-.126,-1.231,10.135,-.114,-1.231,10.135,-.101,-1.231,10.135,-.089,-1.231,10.135,-.076,-1.231,10.135,-.064,-1.231,10.135,-.052,-1.231,10.803,-.052,-1.002,11.47,-.052,-.774,12.285,-.052,-.545,13.099,-.052,-.317,13.099,-.076,-.317,13.099,-.101,-.317,13.099,-.126,-.317,13.099,-.151,-.317,13.099,-.2,-.317,10.135,-.225,-1.231,10.135,-.2,-1.231,10.135,-.175,-1.231,10.135,-.151,-1.46,10.135,-.175,-1.46,10.135,-.151,-1.917,10.135,-.151,-2.145,10.135,-.151,-1.688,10.135,-.052,-1.345,10.135,-.052,-1.46,10.135,-.052,-1.574,10.135,-.052,-1.688,10.135,-.052,-1.802,10.135,-.052,-1.917,10.135,-.052,-2.031,10.135,-.076,-2.145,10.135,-.052,-2.145,9.841,-.349,-2.145,10.135,-.25,-2.145,10.135,-.25,-1.46,10.135,-.25,-1.688,9.169,-.391,1.512,13.769,-.41,.369,14.219,-.41,.141,12.041,-.225,.598,9.677,-.188,1.512,12.041,-.175,.598,12.041,-.2,.598,13.769,-.151,.369,13.769,-.175,.369,13.769,-.052,.369,13.769,-.076,.369,12.905,-.052,.483,13.769,-.101,.369,13.769,-.126,.369,14.219,-.126,.141,14.219,-.151,.141,14.219,-.101,.141,14.219,-.076,.141,13.659,-.052,-.088,14.219,-.052,.141,13.769,-.2,.369,13.769,-.225,.369,14.219,-.225,.141,14.219,-.2,.141,14.219,-.175,.141,.408,-.2,.141,1.447,-.052,.369,10.135,-.2,-1.46,10.135,-.225,-1.46,10.135,-.2,-2.145,10.135,-.225,-1.688,10.135,-.2,-1.688,10.135,-.175,-1.688,13.994,-.052,.255,9.718,-.545,1.512,6.741,-.47,1.512,5.781,-.47,1.512,7.356,-.301,1.542,6.741,-.321,1.542,6.498,-.321,1.542,6.255,-.321,1.542,6.126,-.305,1.542,5.997,-.289,1.542,5.997,-.278,1.542,5.997,-.266,1.542,5.997,-.254,1.542,5.997,-.242,1.542,5.997,-.23,1.542,5.997,-.218,1.542,6.741,-.218,1.542,7.484,-.218,1.542,7.484,-.23,1.542,7.484,-.242,1.542,7.484,-.25,1.542,7.484,-.257,1.542,7.484,-.269,1.542,7.484,-.281,1.542,3.804,-.298,1.512,5.272,-.063,1.512,6.741,-.063,1.512,9.677,-.312,1.512,9.677,-.265,1.512,8.209,-.063,1.512,8.887,-.295,-2.171,8.887,-.355,-2.171,5.16,-.355,-2.171,5.16,-.295,-2.171,4.25,-.236,-2.171,4.25,-.176,-2.171,4.25,-.117,-2.171,9.063,-.117,-2.171,9.063,-.131,-2.171,9.063,-.176,-2.171,9.063,-.206,-2.171,9.063,-.236,-2.171,6.13,-.052,-2.145,8.325,-.797,-1.977,8.325,-.552,-.317,7.983,-.442,-.317,7.983,-.442,1.187,9.09,-.586,1.187,9.09,-.586,-1.822,7.983,-.687,-1.822,8.171,-.728,-1.9,9.467,-.669,-1.977,8.359,-.77,-1.977,11.45,-.008,.826,10.859,-.005,1.055,10.859,-.011,1.055,11.45,-.002,.826,12.041,-.005,.598,1.925,-.005,-.902,1.972,-.005,-.917,1.972,-.052,-.917,1.878,-.052,-.888,1.878,-.005,-.888,5.272,-.017,1.512,6.007,-.017,1.512,6.741,-.017,1.512,.516,-.005,-.474,.563,-.005,-.488,.469,-.005,-.459,.423,-.005,-.445,.376,-.005,-.431,1.648,-.005,-1.46,1.807,-.005,-1.688,1.489,-.005,-1.231,2.206,-.005,-.988,2.253,-.005,-1.002,2.253,-.052,-1.002,2.159,-.052,-.974,2.159,-.005,-.974,8.133,-.005,-2.145,10.135,-.005,-2.145,6.13,-.005,-2.145,13.769,-.005,.369,13.882,-.005,.312,13.994,-.005,.255,2.3,-.005,-1.017,2.347,-.005,-1.031,2.347,-.052,-1.031,1.831,-.005,-.874,1.784,-.052,-.859,1.784,-.005,-.859,4.128,-.005,-2.145,2.125,-.005,-2.145,.408,-.005,.141,.927,-.005,.255,1.447,-.005,.369,.798,-.005,-.559,.845,-.005,-.574,.751,-.005,-.545,.204,-.005,-.088,.306,-.005,.026,10.135,-.005,-1.46,10.135,-.005,-1.517,10.135,-.005,-1.574,1.549,-.005,-.788,1.596,-.005,-.802,1.596,-.052,-.802,1.502,-.052,-.774,1.502,-.005,-.774,2.059,-.052,-1.174,1.774,-.005,-1.202,1.774,-.052,-1.202,1.917,-.005,-1.188,2.059,-.005,-1.174,0,-.005,-.317,.102,-.005,-.202,.047,-.005,-.331,.094,-.005,-.345,3.145,-.011,1.055,3.475,-.014,1.284,3.804,-.017,1.512,2.394,-.005,-1.045,2.441,-.005,-1.059,2.441,-.052,-1.059,12.692,-.005,-.431,13.099,-.005,-.317,12.285,-.005,-.545,11.877,-.005,-.659,11.47,-.005,-.774,.329,-.005,-.417,.282,-.005,-.402,12.905,-.005,.484,13.337,-.005,.426,10.135,-.005,-1.345,10.135,-.005,-1.402,13.379,-.005,-.202,13.659,-.005,-.088,.704,-.005,-.531,.657,-.005,-.517,1.967,-.005,.484,2.487,-.005,.598,.892,-.005,-.588,.939,-.005,-.602,10.135,-.005,-1.917,10.135,-.005,-1.974,10.135,-.005,-2.031,1.361,-.005,-.731,1.408,-.005,-.745,1.314,-.005,-.717,2.344,-.052,-1.145,2.202,-.005,-1.159,2.344,-.005,-1.145,11.136,-.005,-.888,10.803,-.005,-1.002,2.113,-.005,-.959,2.066,-.052,-.945,2.066,-.005,-.945,1.632,-.005,-1.217,.61,-.005,-.502,12.473,-.005,.541,2.488,-.005,-1.074,2.535,-.005,-1.088,2.535,-.052,-1.088,7.475,-.017,1.512,8.209,-.017,1.512,13.939,-.005,.026,14.219,-.005,.141,.986,-.005,-.617,1.033,-.005,-.631,1.643,-.005,-.817,1.69,-.005,-.831,1.69,-.052,-.831,1.737,-.005,-.845,1.268,-.005,-.702,2.816,-.008,.826,.235,-.005,-.388,.188,-.005,-.374,10.135,-.005,-1.231,10.135,-.005,-1.288,10.469,-.005,-1.117,2.582,-.005,-1.102,2.629,-.005,-1.117,2.629,-.052,-1.117,1.455,-.005,-.759,9.677,-.017,1.512,10.268,-.014,1.284,10.135,-.005,-1.688,10.135,-.005,-1.745,10.135,-.005,-1.802,10.135,-.005,-1.86,10.135,-.005,-1.631,.141,-.005,-.359,10.135,-.005,-2.088,2.019,-.005,-.931,4.538,-.017,1.512,14.107,-.005,.198,8.943,-.017,1.512,1.08,-.005,-.645,2.487,-.005,-1.131,1.966,-.005,-1.917,3.475,-.008,1.284,3.804,-.011,1.512,4.538,-.011,1.512,5.272,-.011,1.512,6.007,-.011,1.512,6.741,-.011,1.512,7.475,-.011,1.512,8.209,-.011,1.512,8.943,-.011,1.512,9.677,-.011,1.512,10.268,-.008,1.284,12.041,.001,.598,12.473,.001,.541,12.905,.001,.484,13.337,.001,.426,13.769,.001,.369,13.882,.001,.312,13.994,.001,.255,14.107,.001,.198,14.219,.001,.141,13.939,.001,.026,13.659,.001,-.088,13.379,.001,-.202,13.099,.001,-.317,12.692,.001,-.431,12.285,.001,-.545,11.877,.001,-.659,11.47,.001,-.774,11.136,.001,-.888,10.803,.001,-1.002,10.469,.001,-1.117,10.135,.001,-1.231,10.135,.001,-1.288,10.135,.001,-1.345,10.135,.001,-1.402,10.135,.001,-1.46,10.135,.001,-1.517,10.135,.001,-1.574,10.135,.001,-1.631,10.135,.001,-1.688,10.135,.001,-1.745,10.135,.001,-1.802,10.135,.001,-1.86,10.135,.001,-1.917,10.135,.001,-1.974,10.135,.001,-2.031,10.135,.001,-2.088,10.135,.001,-2.145,8.133,.001,-2.145,6.13,.001,-2.145,4.128,.001,-2.145,2.125,.001,-2.145,1.966,.001,-1.917,1.807,.001,-1.688,1.648,.001,-1.46,1.489,.001,-1.231,1.632,.001,-1.217,1.774,.001,-1.202,1.917,.001,-1.188,2.059,.001,-1.174,2.202,.001,-1.159,2.344,.001,-1.145,2.487,.001,-1.131,2.629,.001,-1.117,2.582,.001,-1.102,2.535,.001,-1.088,2.488,.001,-1.074,2.441,.001,-1.059,2.394,.001,-1.045,2.347,.001,-1.031,2.3,.001,-1.017,2.253,.001,-1.002,2.206,.001,-.988,2.159,.001,-.974,2.113,.001,-.959,2.066,.001,-.945,2.019,.001,-.931,1.972,.001,-.917,1.925,.001,-.902,1.878,.001,-.888,1.831,.001,-.874,1.784,.001,-.859,1.737,.001,-.845,1.69,.001,-.831,1.643,.001,-.817,1.596,.001,-.802,1.549,.001,-.788,1.502,.001,-.774,1.455,.001,-.759,1.408,.001,-.745,1.361,.001,-.731,1.314,.001,-.717,1.268,.001,-.702,1.221,.001,-.688,1.174,.001,-.674,1.127,.001,-.659,1.08,.001,-.645,1.033,.001,-.631,.986,.001,-.617,.939,.001,-.602,.892,.001,-.588,.845,.001,-.574,.798,.001,-.559,.751,.001,-.545,.704,.001,-.531,.657,.001,-.517,.61,.001,-.502,.563,.001,-.488,.516,.001,-.474,.469,.001,-.459,.423,.001,-.445,.376,.001,-.431,.329,.001,-.417,.282,.001,-.402,.235,.001,-.388,.188,.001,-.374,.141,.001,-.359,.094,.001,-.345,.047,.001,-.331,0,.001,-.317,.102,.001,-.202,.204,.001,-.088,.306,.001,.026,.408,.001,.141,.927,.001,.255,1.447,.001,.369,1.967,.001,.484,2.487,.001,.598,2.816,-.002,.826,3.145,-.005,1.055,13.584,-.25,.208,9.56,-.25,.065,13.584,-.25,.065,9.56,-.25,.351,13.584,-.25,.351,13.584,.832,.065,13.584,.964,.137,13.584,.832,.137,13.584,.964,.065,13.584,.092,.351,13.584,.434,.351,13.584,.434,.315,13.584,.434,.28,13.584,.434,.244,13.584,.434,.208,13.584,.434,.172,13.584,.434,.137,13.584,.434,.101,13.584,.434,.065,13.584,.092,.065,12.594,.3,.342,12.594,.122,.342,12.594,.122,.351,12.594,.3,.351,10.043,.434,-.099,10.043,-.25,-.099,9.56,.434,.065,9.56,.434,.351,12.601,-.25,-.245,12.601,.434,-.245,13.1,.434,-.099,13.1,-.25,-.099,9.56,.844,.106,9.751,.844,.31,9.56,.844,.31,9.751,.844,.106,10.542,.434,-.245,10.542,-.25,-.245,10.808,.434,-.099,11.572,.434,-.099,12.336,.434,-.099,10.195,.991,-.078,12.949,.991,-.078,13.1,.964,-.099,12.336,.964,-.099,11.572,.964,-.099,10.808,.964,-.099,10.043,.964,-.099,13.385,.991,.069,10.808,.832,-.099,10.043,.832,-.099,13.584,.567,.065,13.1,.567,-.099,13.1,.699,-.099,13.1,.832,-.099,13.584,.699,.065,9.56,.964,.351,13.584,.832,.351,13.584,.964,.351,13.584,.699,.351,13.584,.567,.351,10.043,.567,-.099,9.56,.964,.065,10.043,.699,-.099,13.385,.991,.327,9.759,1.048,.327,9.759,.991,.327,13.385,1.048,.327,9.759,1.048,.069,10.195,1.048,-.078,9.759,.991,.069,13.584,.964,.28,13.584,.964,.208,9.759,1.179,.327,9.759,1.179,.069,12.949,1.048,-.078,13.385,1.048,.069,13.584,.832,.208,13.584,.832,.28,13.584,.816,.274,13.325,.816,.208,13.584,.816,.208,13.325,.816,.274,13.584,.699,.137,13.584,.567,.137,13.325,.816,.142,13.584,.816,.142,13.584,.567,.208,13.584,.567,.28,13.584,.699,.28,13.584,.699,.142,13.325,.582,.142,13.584,.582,.142,13.325,.699,.142,13.325,.582,.274,13.325,.699,.274,13.584,.699,.274,13.584,.582,.274,13.584,.582,.208,13.325,.582,.208,13.325,.699,.208,12.336,.832,-.099,11.572,.832,-.099,11.572,.591,-.086,12.336,.591,-.086,12.336,.591,-.099,11.572,.591,-.099,10.158,.699,-.099,10.158,.591,-.086,10.158,.591,-.099,10.158,.699,-.086,11.572,.808,-.099,10.808,.808,-.086,10.808,.808,-.099,11.572,.808,-.086,10.808,.567,-.099,11.572,.567,-.099,12.985,.591,-.086,12.985,.699,-.086,12.985,.699,-.099,12.985,.591,-.099,12.336,.567,-.099,12.336,.808,-.099,12.336,.808,-.086,10.158,.808,-.099,10.158,.808,-.086,10.808,.591,-.086,10.808,.591,-.099,12.985,.808,-.099,11.572,.699,-.086,12.336,.699,-.086,10.808,.699,-.086,12.985,.808,-.086,10.078,1.234,.304,10.078,1.234,.092,13.385,1.179,.327,13.385,1.179,.069,13.066,1.234,.304,10.283,1.267,.289,12.861,1.267,.289,13.066,1.234,.092,10.426,1.285,.279,10.426,1.285,.117,10.283,1.267,.107,12.861,1.267,.107,12.381,1.304,.141,12.381,1.304,.255,12.718,1.285,.279,12.718,1.285,.117,10.871,1.321,.248,10.763,1.304,.255,12.273,1.321,.248,10.763,1.304,.141,11.1,1.383,.232,11.1,1.383,.165,10.871,1.321,.148,12.273,1.321,.148,12.044,1.383,.232,12.044,1.383,.165,9.56,.554,.31,9.56,.554,.106,9.751,.554,.106,9.751,.554,.31,10.65,-.056,.351,12.594,-.056,.351,10.65,.3,.351,12.594,-.056,.342,10.65,.3,.342,10.65,-.056,.342],t:[0,1,2,0,3,1,4,5,6,4,7,5,0,6,3,0,4,6,8,9,2,8,2,1,6,8,1,6,1,3,2,4,0,2,9,4,10,11,12,10,12,5,12,13,9,12,9,8,5,12,8,5,8,6,9,7,4,9,13,7,14,15,10,14,16,15,13,14,7,13,17,14,7,10,5,7,14,10,11,17,13,11,13,12,20,21,11,20,11,22,15,22,11,15,11,10,17,16,14,17,23,16,24,18,19,24,25,18,11,24,17,11,21,24,17,19,23,17,24,19,26,18,25,26,25,27,26,27,21,26,21,20,21,25,24,21,27,25,15,16,23,15,23,22,19,20,22,19,22,23,18,26,20,18,20,19,28,29,30,28,31,29,28,32,31,28,33,32,33,34,35,33,36,34,33,28,36,37,38,39,37,40,38,41,42,43,41,43,44,41,44,45,41,45,46,41,46,47,41,47,48,41,48,49,41,49,50,41,50,51,41,51,52,41,52,53,41,53,54,41,54,55,41,55,56,41,56,57,41,57,58,58,59,60,58,60,41,61,62,63,61,63,64,65,66,67,65,67,68,69,70,71,69,71,72,69,72,73,74,75,76,74,77,75,78,79,80,78,81,79,82,83,84,82,85,83,82,86,85,82,87,86,82,88,87,82,89,88,82,90,89,82,91,90,82,92,91,82,93,92,82,94,93,82,95,94,82,96,95,82,97,96,82,98,97,82,99,98,99,100,101,99,82,100,102,103,104,105,106,107,105,108,106,105,109,108,105,110,109,111,109,110,111,112,109,111,113,112,111,114,113,111,115,114,78,116,117,78,80,116,78,118,119,78,120,118,107,106,78,75,68,67,80,67,116,80,76,67,79,76,80,76,121,74,76,122,121,76,123,122,76,79,123,42,77,74,42,74,124,42,124,125,42,125,126,42,126,43,123,79,127,123,127,128,123,128,129,123,129,130,123,130,131,123,131,132,123,132,103,103,102,133,103,133,134,103,134,135,103,135,136,103,136,137,103,137,138,103,138,139,43,126,125,43,125,124,43,124,74,123,103,139,43,74,123,43,123,139,133,102,140,133,140,141,133,141,142,133,142,143,133,143,144,133,144,145,133,145,146,133,146,147,133,147,148,133,148,149,133,149,150,133,150,151,133,151,152,133,152,153,133,153,154,133,154,83,133,83,85,133,85,86,133,86,87,133,87,88,133,88,89,133,89,90,133,90,91,133,91,92,133,92,93,133,93,94,133,94,95,133,95,96,133,96,97,133,97,98,133,98,99,133,99,101,133,101,155,133,155,156,133,156,157,133,157,158,133,158,159,133,159,160,133,160,161,133,161,162,133,162,163,133,163,164,133,164,165,133,165,72,133,72,71,133,71,166,133,166,167,134,133,167,135,134,167,136,135,167,137,136,167,138,137,167,139,138,167,59,43,139,59,139,167,65,168,66,65,169,168,116,170,117,116,171,170,172,65,68,172,68,173,174,175,176,174,177,175,67,171,116,37,178,179,37,180,178,37,172,180,177,117,170,181,182,183,181,184,182,66,181,171,66,168,181,183,185,177,186,187,172,186,188,187,171,183,170,171,181,183,187,169,65,187,65,172,175,188,186,175,185,188,175,177,185,182,189,190,182,191,189,187,192,169,187,193,192,185,194,188,185,190,194,169,195,168,169,192,195,168,184,181,168,195,184,183,190,185,183,182,190,196,197,188,196,188,194,196,194,198,199,200,201,199,202,200,194,203,193,194,204,203,184,191,182,184,205,191,203,199,192,203,192,193,190,204,194,190,189,204,192,201,195,192,199,201,195,205,184,195,201,205,206,207,208,207,200,202,207,209,200,207,210,209,207,206,210,201,209,205,201,200,209,191,206,189,191,210,206,204,207,203,204,208,207,205,210,191,205,209,210,203,202,199,203,207,202,189,208,204,189,206,208,211,212,213,214,215,216,214,217,215,218,219,220,218,220,221,218,221,222,218,222,223,218,223,224,218,224,225,218,225,226,218,226,227,218,227,228,218,228,229,218,229,230,218,230,231,218,231,232,218,232,233,218,233,234,218,234,235,236,217,214,236,214,237,236,237,238,236,238,239,236,239,219,236,219,218,236,218,235,240,239,241,240,219,239,64,242,243,64,244,242,64,240,244,64,219,240,64,220,219,64,221,220,64,222,221,64,223,222,64,224,223,64,225,224,64,226,225,64,227,226,64,245,227,64,246,245,64,247,246,64,248,247,64,249,248,64,250,249,64,251,250,251,252,253,251,63,252,251,64,63,215,178,180,215,180,216,216,180,173,216,173,254,255,216,254,216,256,214,216,257,256,216,255,257,258,37,179,258,179,212,212,179,178,212,178,215,217,212,215,217,213,212,217,259,213,217,260,259,261,211,213,261,262,211,261,29,262,29,263,30,29,264,263,29,261,264,265,263,266,265,30,263,267,34,268,34,269,35,34,267,269,270,28,271,270,36,28,272,273,235,272,235,234,272,234,233,272,233,274,275,274,233,275,233,232,275,232,231,275,231,276,275,276,277,278,261,279,278,264,261,280,260,217,280,217,236,280,236,281,282,281,236,282,236,235,282,235,273,283,79,81,283,127,79,283,128,127,283,129,128,283,130,129,108,81,106,108,283,81,109,283,108,109,104,283,84,102,104,84,140,102,84,141,140,84,142,141,84,143,142,84,144,143,84,145,144,84,146,145,84,147,146,84,148,147,84,149,148,84,150,149,84,151,150,84,152,151,84,153,152,84,154,153,84,83,154,112,104,109,112,84,104,113,84,112,84,284,82,84,113,284,285,237,286,285,238,237,287,257,255,287,288,257,287,289,288,290,242,244,243,289,287,243,290,289,243,242,290,286,214,256,286,237,214,288,256,257,288,286,256,289,286,288,289,285,286,241,238,285,241,239,238,290,285,289,290,241,285,244,241,290,244,240,241,279,213,259,279,261,213,280,259,260,280,279,259,281,279,280,281,278,279,271,30,265,271,28,30,272,265,273,272,271,265,274,271,272,274,270,271,268,36,270,268,34,36,275,270,274,275,268,270,277,268,275,268,291,267,268,277,291,266,264,278,266,263,264,282,278,281,282,266,278,273,266,282,273,265,266,176,186,292,176,175,186,39,292,37,39,176,292,39,293,176,294,176,293,294,174,176,294,120,174,295,38,40,295,296,38,295,297,296,295,298,297,295,299,298,295,300,299,295,301,300,295,302,301,295,303,302,295,304,303,295,305,304,295,306,305,295,307,306,295,308,307,295,309,308,295,310,309,295,311,310,295,312,311,295,313,312,295,314,313,315,302,107,315,301,302,107,303,105,107,302,303,316,307,317,316,306,307,316,115,306,111,306,115,111,305,306,119,301,315,119,300,301,293,297,294,293,296,297,120,299,118,120,298,299,29,311,262,29,310,311,318,295,258,318,314,295,211,313,319,211,312,313,31,310,29,31,309,310,39,296,293,39,38,296,32,309,31,32,308,309,320,308,32,320,307,308,320,317,307,294,298,120,294,297,298,110,305,111,110,304,305,118,300,119,118,299,300,262,312,211,262,311,312,258,40,37,258,295,40,105,304,110,105,303,304,319,314,318,319,313,314,321,322,323,321,323,324,321,324,325,321,325,326,321,326,327,321,327,328,321,328,329,321,329,62,321,62,61,321,61,330,321,330,331,321,331,332,332,331,287,332,287,255,326,325,77,326,77,42,321,332,255,321,255,254,325,324,75,325,75,77,329,328,253,329,253,252,331,330,243,331,243,287,324,323,68,324,68,75,323,322,173,323,173,68,330,61,64,330,64,243,328,327,41,328,41,333,328,333,253,62,329,252,62,252,63,327,326,42,327,42,41,322,321,254,322,254,173,188,334,187,188,335,334,188,197,335,336,337,338,336,338,339,336,339,340,341,340,339,341,339,342,341,342,343,343,342,187,343,187,334,194,337,198,194,338,337,193,338,194,193,339,338,187,339,193,187,342,339,344,345,346,344,347,345,35,346,33,35,344,346,35,348,344,349,350,351,349,351,352,349,352,353,317,354,316,317,355,354,317,356,355,357,358,160,357,160,159,357,159,359,360,359,159,360,159,158,360,158,361,362,363,60,362,60,59,362,59,364,365,366,367,365,367,368,365,368,369,370,371,253,370,253,333,370,333,372,291,373,267,291,374,373,291,375,374,376,377,378,376,378,367,376,367,366,379,353,352,379,352,380,379,380,381,382,372,333,382,333,41,382,41,383,284,384,82,284,385,384,284,386,385,387,388,163,387,163,162,387,162,389,82,390,100,82,391,390,82,384,391,247,392,246,247,393,392,247,394,393,395,396,397,395,397,398,395,398,399,400,401,402,400,403,401,400,404,403,100,405,101,100,406,405,100,390,406,407,408,155,407,155,101,407,101,405,115,409,114,115,410,409,115,411,410,412,413,414,412,414,378,412,378,377,415,416,231,415,231,230,415,230,417,418,417,230,418,230,229,418,229,419,420,361,158,420,158,157,420,157,421,267,422,269,267,423,422,267,373,423,246,424,245,246,425,424,246,392,425,426,427,276,426,276,231,426,231,416,428,389,162,428,162,161,428,161,429,113,386,284,113,430,386,113,431,430,432,433,164,432,164,163,432,163,388,251,434,250,251,435,434,251,436,435,437,438,167,437,167,166,437,166,439,440,404,400,440,441,404,440,442,441,443,419,229,443,229,228,443,228,444,445,369,368,445,368,446,445,446,447,402,364,59,402,448,364,402,401,448,449,429,161,449,161,160,449,160,358,269,348,35,269,450,348,269,422,450,451,452,453,451,453,414,451,414,413,320,356,317,320,454,356,320,455,454,456,457,277,456,277,276,456,276,427,458,459,165,458,165,164,458,164,433,460,461,462,460,462,397,460,397,396,463,381,380,463,380,462,463,462,461,464,439,166,464,166,71,464,71,70,114,431,113,114,465,431,114,409,465,466,421,157,466,157,156,466,156,467,245,468,227,245,469,468,245,424,469,470,444,228,470,228,227,470,227,468,471,472,473,471,473,453,471,453,452,474,399,398,474,398,167,474,167,438,33,475,32,33,476,475,33,346,476,249,477,248,249,478,477,249,479,478,250,479,249,250,480,479,250,434,480,248,394,247,248,481,394,248,477,481,482,467,156,482,156,155,482,155,408,253,436,251,253,483,436,253,371,483,484,447,446,484,446,351,484,351,350,316,411,115,316,485,411,316,354,485,277,375,291,277,486,375,277,457,486,32,455,320,32,487,455,32,475,487,488,73,72,488,72,165,488,165,459,473,442,440,473,489,442,473,472,489,490,383,41,490,41,60,490,60,363,491,492,493,491,493,494,491,494,495,491,495,496,491,496,497,491,497,498,491,498,499,491,499,500,491,500,501,491,501,345,491,345,347,491,347,502,491,502,503,491,503,504,491,504,505,491,505,506,491,506,507,491,507,508,491,508,509,491,509,510,491,510,511,491,511,512,491,512,513,491,513,514,491,514,515,491,515,516,491,516,517,491,517,518,491,518,519,491,519,520,491,520,521,491,521,522,491,522,523,491,523,524,491,524,525,491,525,526,491,526,527,491,527,528,491,528,529,491,529,530,491,530,531,491,531,532,491,532,533,491,533,534,491,534,535,491,535,536,491,536,537,491,537,538,491,538,539,491,539,540,491,540,541,541,542,543,541,543,544,541,544,545,541,545,546,541,546,547,541,547,548,541,548,549,541,549,550,541,550,551,541,551,552,541,552,553,541,553,554,554,555,556,557,558,559,560,561,562,560,562,563,563,564,565,563,565,566,566,567,568,566,568,569,569,570,571,569,571,572,572,573,574,572,574,575,575,576,577,578,579,580,580,581,582,580,582,583,583,584,585,583,585,586,583,586,587,588,589,590,591,592,593,591,593,594,591,594,595,595,596,597,598,599,600,598,600,601,602,603,604,605,606,607,608,609,610,608,610,611,608,611,612,608,612,613,608,613,614,608,614,615,608,615,616,608,616,617,608,617,618,618,619,620,620,491,541,620,541,554,620,554,556,620,556,557,620,557,559,620,559,560,620,560,563,620,563,566,620,566,569,620,569,572,620,572,575,620,575,577,620,577,578,620,578,580,620,580,583,620,583,587,620,587,588,620,588,590,620,590,591,597,598,601,601,602,604,604,605,607,607,608,618,618,620,591,618,591,595,618,595,597,618,597,601,618,601,604,618,604,607,390,611,406,390,612,611,457,509,486,457,510,509,355,494,354,355,495,494,401,547,448,401,548,547,475,499,487,475,500,499,545,544,363,545,363,362,409,619,465,409,620,619,472,553,489,472,554,553,541,540,372,541,372,382,516,515,415,516,415,417,586,585,69,586,69,73,391,612,390,391,613,612,422,503,450,422,504,503,570,569,349,570,349,353,403,548,401,403,549,548,424,523,469,424,524,523,602,601,360,602,360,361,410,620,409,410,491,620,512,511,456,512,456,427,562,561,376,562,376,366,517,516,417,517,417,418,386,615,385,386,616,615,594,593,387,594,387,389,423,504,422,423,505,504,580,579,474,580,474,438,578,577,395,578,395,399,425,524,424,425,525,524,564,563,365,564,365,369,610,609,407,610,407,405,513,512,427,513,427,426,596,595,428,596,428,429,430,616,386,430,617,616,556,555,471,556,471,452,581,580,438,581,438,437,588,587,488,588,488,459,565,564,369,565,369,445,572,571,379,572,379,381,597,596,429,597,429,449,604,603,420,604,420,421,557,556,452,557,452,451,520,519,443,520,443,444,589,588,459,589,459,458,479,531,478,479,532,531,573,572,381,573,381,463,394,527,393,394,528,527,605,604,421,605,421,466,436,535,435,436,536,535,476,500,475,476,501,500,521,520,444,521,444,470,375,507,374,375,508,507,485,492,411,485,493,492,480,532,479,480,533,532,455,497,454,455,498,497,543,542,383,543,383,490,481,528,394,481,529,528,442,551,441,442,552,551,539,538,371,539,371,370,483,536,436,483,537,536,584,583,464,584,464,70,406,610,405,406,611,610,486,508,375,486,509,508,568,567,484,568,484,350,448,546,364,448,547,546,487,498,455,487,499,498,600,599,357,600,357,359,465,618,431,465,619,618,489,552,442,489,553,552,560,559,412,560,412,377,515,514,416,515,416,415,585,584,70,585,70,69,592,591,432,592,432,388,450,502,348,450,503,502,569,568,350,569,350,349,576,575,460,576,460,396,469,522,468,469,523,522,601,600,359,601,359,360,608,607,482,608,482,408,511,510,457,511,457,456,561,560,377,561,377,376,348,347,344,348,502,347,385,614,384,385,615,614,593,592,388,593,388,387,356,495,355,356,496,495,579,578,399,579,399,474,577,576,396,577,396,395,546,545,362,546,362,364,563,562,366,563,366,365,609,608,408,609,408,407,542,541,382,542,382,383,595,594,389,595,389,428,384,613,391,384,614,613,555,554,472,555,472,471,404,549,403,404,550,549,587,586,73,587,73,488,411,491,410,411,492,491,571,570,353,571,353,379,518,517,418,518,418,419,603,602,361,603,361,420,373,505,423,373,506,505,519,518,419,519,419,443,392,525,425,392,526,525,478,530,477,478,531,530,514,513,426,514,426,416,393,526,392,393,527,526,431,617,430,431,618,617,435,534,434,435,535,534,582,581,437,582,437,439,374,506,373,374,507,506,566,565,445,566,445,447,454,496,356,454,497,496,598,597,449,598,449,358,441,550,404,441,551,550,558,557,451,558,451,413,583,582,439,583,439,464,590,589,458,590,458,433,567,566,447,567,447,484,574,573,463,574,463,461,599,598,358,599,358,357,606,605,466,606,466,467,559,558,413,559,413,412,346,501,476,346,345,501,522,521,470,522,470,468,591,590,433,591,433,432,354,493,485,354,494,493,434,533,480,434,534,533,575,574,461,575,461,460,544,543,490,544,490,363,477,529,481,477,530,529,607,606,467,607,467,482,540,539,370,540,370,372,371,537,483,371,538,537,621,622,623,621,624,622,621,625,624,626,627,628,626,629,627,621,630,625,621,631,630,621,632,631,621,633,632,621,634,633,621,635,634,621,636,635,621,637,636,621,638,637,621,639,638,621,640,639,621,623,640,641,642,643,641,643,644,645,646,622,645,622,647,648,647,622,648,622,624,649,650,651,649,651,652,653,654,655,653,656,654,622,652,623,622,646,652,652,651,639,652,639,640,652,640,623,657,650,649,657,649,658,646,649,652,646,658,649,657,658,646,657,646,645,650,657,645,650,645,659,650,659,660,650,660,661,650,661,651,662,663,664,662,664,665,662,665,666,662,666,667,662,667,668,663,669,629,663,629,664,668,667,670,668,670,671,672,639,651,672,651,673,672,673,674,672,674,675,672,675,664,664,629,626,664,626,676,664,676,672,631,677,648,677,678,679,677,680,678,677,681,680,677,631,681,682,645,647,682,647,683,683,668,671,683,671,684,683,684,682,685,686,687,685,688,686,689,690,662,689,662,691,687,691,683,687,683,677,669,685,679,669,679,692,669,692,693,669,693,627,669,627,629,691,662,668,691,668,683,679,687,677,679,685,687,694,695,689,694,689,686,696,690,689,696,689,697,696,697,669,696,669,663,690,696,663,690,663,662,686,689,691,686,691,687,669,688,685,669,697,688,698,692,699,698,693,692,700,701,702,700,703,701,672,704,705,672,676,704,702,706,707,702,701,706,636,708,635,636,705,708,636,637,705,638,705,637,638,672,705,638,639,672,709,680,681,709,710,680,632,681,631,632,709,681,632,633,709,634,709,633,634,708,709,634,635,708,699,679,678,699,692,679,710,678,680,710,699,678,711,712,713,711,714,712,628,693,698,628,627,693,715,716,717,715,717,718,676,628,704,676,626,628,713,704,711,713,705,704,719,705,713,719,708,705,717,709,718,717,710,709,718,708,719,718,709,708,700,710,717,700,699,710,702,699,700,702,698,699,711,628,707,711,704,628,707,698,702,707,628,698,720,716,715,720,721,716,712,721,720,712,714,721,721,703,716,721,701,703,714,701,721,714,706,701,720,715,718,720,718,719,712,720,719,712,719,713,707,714,711,707,706,714,716,703,700,716,700,717,666,665,722,666,722,723,724,725,726,724,726,727,728,729,730,728,731,729,732,733,734,732,735,733,736,737,660,736,660,659,682,736,659,682,659,645,738,739,740,738,740,741,742,673,651,742,651,661,737,742,661,737,661,660,665,664,675,665,675,722,725,738,741,725,741,726,743,735,732,743,744,735,667,666,723,667,723,670,745,731,728,745,746,731,729,747,748,729,748,730,682,684,728,682,728,730,675,674,740,675,740,749,684,671,745,684,745,728,674,673,741,674,741,740,737,736,748,737,748,727,736,682,730,736,730,748,673,742,726,673,726,741,742,737,727,742,727,726,722,675,749,722,749,743,723,722,743,723,743,732,670,723,732,670,732,734,671,670,734,671,734,745,750,751,725,750,725,724,731,752,747,731,747,729,752,750,724,752,724,747,751,739,738,751,738,725,744,753,739,744,739,751,735,744,751,735,751,750,733,735,750,733,750,752,746,733,752,746,752,731,747,724,727,747,727,748,734,746,745,734,733,746,739,753,749,739,749,740,749,744,743,749,753,744,754,755,695,754,695,694,697,756,688,697,757,756,688,694,686,688,756,694,695,757,697,695,697,689,758,759,754,758,760,759,761,758,756,761,756,757,756,754,694,756,758,754,755,761,757,755,757,695,762,763,764,762,764,759,764,765,761,764,761,755,759,764,755,759,755,754,765,760,758,765,758,761,766,767,768,766,768,769,769,768,760,769,760,765,760,762,759,760,768,762,763,769,765,763,765,764,767,770,771,767,772,770,768,771,762,768,767,771,773,766,769,773,769,763,771,773,763,771,763,762,774,775,776,774,776,770,776,777,766,776,766,773,770,776,773,770,773,771,777,772,767,777,767,766,774,778,779,774,779,775,779,778,772,779,772,777,772,774,770,772,778,774,775,779,777,775,777,776,648,677,655,648,655,780,647,648,780,647,780,781,677,683,653,677,653,655,683,647,781,683,781,653,654,656,782,654,782,783,654,783,780,654,780,655,781,656,653,781,782,656,783,782,781,783,781,780,784,625,785,784,624,625,644,648,786,644,631,648,785,630,643,785,625,630,786,624,784,786,648,624,643,631,644,643,630,631,787,788,789,788,642,641,788,787,642,642,787,785,642,785,643,787,789,784,787,784,785,784,788,786,784,789,788,786,641,644,786,788,641],c:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]};var Lt={grass:[7127114,6469187,7653459],dirt:[9067061,8344111],sand:[15259802,14864524],stone:[9345711],pad:[16752412,16761178],white:[16119285],black:[1776415],plate:[16184300,15394524],plateRim:[5211895,6987007],cakeTop:[16748472,16777215],cream:[16770992,16241802],choc:[7027236],pot:[3883085,4541273],potDark:[2764086],soup:[14243115],conc:[7043674,6254160,7635811],roof:[5200452,5661258],parapet:[4015668],trunk:[8015403],blue:[3042303,5939967],leaf:[3120708,3650125],shallow:[15259802]};function qo(i){let t=new _e,e=i.width,n=i.halfDepth,s=[],r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=v=>v[Math.floor(a()*v.length)],l=(v,L,F,N)=>s.push([v,L,F,N]),{start:c,goal:h}=i,d=!!i.goalMoves||!!i.runner,u=i.twin,m=i.theme==="kitchen",_=!!i.aurora,M=!!i.night,p={green:[3066944,3921488],yellow:[16765503,16769126]},f=(v,L)=>{if(!i.simon||Math.abs(L)>2)return null;let F=i.simon.platforms.find(N=>v>=N.x0&&v<N.x1);return F?p[F.id][(v+L)%2===0?0:1]:null};for(let v=0;v<e;v++){let L=i.heights[v];if(L){if(i.tall&&i.tall[v]){let F=i.tallK||[-3,-1],N=v>=h.x0&&v<h.x1;for(let z=F[0];z<=F[1];z++)for(let it=-2;it<L;it++)l(v+.5,it+.5,z,it===L-1?N?(v+z)%2===0?Lt.white[0]:Lt.black[0]:Lt.pad[0]:o(Lt.stone));continue}if(m){let F=i.cake&&v>=i.cake.x0&&v<i.cake.x1,N=i.toast&&v>=i.toast.x0&&v<i.toast.x1,z=F?L-i.cake.h:N?L-i.toast.thick:L;for(let it=-n;it<=n;it++){let ot=F&&Math.abs(it)<=2,lt=ot?L:z,Et=Math.abs(it)===n||i.heights[v-1]===0||i.heights[v+1]===0||i.heights[v-1]===void 0;for(let It=0;It<lt;It++){let te=It===lt-1,g;ot&&It>=z?g=te?Lt.cakeTop[(v+it)%2===0?0:1]:It===z?Lt.cream[(v+it)%2===0?0:1]:Lt.choc[0]:te&&!ot&&v>=c.x0&&v<c.x1&&Math.abs(it)<=1?g=(v+it)%2===0?Lt.pad[0]:Lt.pad[1]:te&&Et?g=o(Lt.plateRim):g=o(Lt.plate),l(v+.5,It+.5,it,g)}}F&&v===Math.floor((i.cake.x0+i.cake.x1)/2)&&l(v+.5,L+.4,-2,14691130);continue}if(i.bunker&&v>=i.bunker.x0&&v<i.bunker.x1){let F=i.bunker;for(let N=-n;N<=n;N++)for(let z=-2;z<=L-1;z++){let it=z===L-1,ot;z<F.base?ot=z<0?o(Lt.sand):o(Lt.dirt):it?ot=v>=c.x0&&v<c.x1&&Math.abs(N)<=1?(v+N)%2===0?Lt.pad[0]:Lt.pad[1]:Math.abs(N)===n||v===F.x0||v===F.x1-1?o(Lt.parapet):o(Lt.roof):N===n&&v>=F.door&&v<F.door+2&&z<F.base+2?ot=Lt.black[0]:N===n&&z===F.base+1&&(v===F.x0+1||v===F.x1-2)?ot=2764602:ot=o(Lt.conc),l(v+.5,z+.5,N,ot)}continue}for(let F=-n;F<=n;F++){let N=i.wall,z=N&&v>=N.x0&&v<N.x1;if(z&&Math.abs(F)>1){for(let it=Math.max(-2,N.ground-4);it<N.ground;it++)l(v+.5,it+.5,F,it===N.ground-1?o(Lt.grass):o(Lt.dirt));continue}for(let it=z?-2:Math.max(-2,L-4);it<=L-1;it++){let ot=it===L-1,lt;z?lt=ot?Lt.pad[0]:o(Lt.stone):ot?!M&&(v>=c.x0&&v<c.x1||u&&v>=u.start.x0&&v<u.start.x1)&&Math.abs(F)<=1?lt=(v+F)%2===0?Lt.pad[0]:Lt.pad[1]:f(v,F)!==null?lt=f(v,F):i.fuelPads&&i.fuelPads.some(Et=>v>=Et.x0&&v<Et.x1)&&Math.abs(F)<=1?lt=(v+F)%2===0?Lt.blue[0]:Lt.blue[1]:!d&&(v>=h.x0&&v<h.x1||u&&v>=u.goal.x0&&v<u.goal.x1)&&Math.abs(F)<=2?lt=(v+F)%2===0?Lt.white[0]:Lt.black[0]:lt=L<=1?o(Lt.sand):o(Lt.grass):lt=L<=1||it<0?o(Lt.sand):it===L-2?o(Lt.dirt):o(Lt.stone.concat(Lt.dirt)),!ot&&it>=0&&L>1&&!z&&(lt=o(Lt.dirt)),l(v+.5,it+.5,F,lt)}}}}if(i.grid){let v=i.grid,L=[9345711,8621990,10003640],F=[7305872,6713734];for(let N=0;N<v.h;N++)for(let z=0;z<v.w;z++){if(l(z+.5,N+.5,-2,o(F)),!v.solid(z,N))continue;let it=!v.solid(z,N+1)&&N+1<v.h;for(let ot=-1;ot<=1;ot++){let lt;it&&N+1===c.y&&z>=c.x0&&z<c.x1?lt=(z+ot)%2===0?Lt.pad[0]:Lt.pad[1]:it&&N+1===h.y&&z>=h.x0&&z<h.x1?lt=(z+ot)%2===0?Lt.white[0]:Lt.black[0]:lt=o(it?L:L.concat(F)),l(z+.5,N+.5,ot,lt)}}}if(i.ceil)for(let v=0;v<e;v++){let L=i.ceil[v];if(L)for(let F=(i.ceilK||[-1,1])[0];F<=(i.ceilK||[-1,1])[1];F++)for(let N=L;N<(i.wallTop||36);N++)l(v+.5,N+.5,F,N===L?Lt.pad[0]:o(Lt.stone))}if(i.sling){let v=(c.x0+c.x1)/2,L=i.heights[Math.floor(v)],F=L+i.sling.h,N=2.1,z=new ue({color:10135485}),it=new ue({color:16752412}),ot=new Ht(new ts(N,.16,8,40),z);ot.position.set(v,F,0),ot.castShadow=!0;let lt=new Ht(new ts(N,.1,8,40),z);lt.position.set(v,F,-.55);let Et=new Ht(new re(.8,F-N-L,.8),z);Et.position.set(v,L+(F-N-L)/2,-.3),Et.castShadow=!0;let It=new Ht(new re(2.4,.35,1.6),it);It.position.set(v,L+.17,-.3),t.add(ot,lt,Et,It);for(let te=0;te<12;te++){let g=te/12*Math.PI*2,E=new Ht(new re(.22,te%3===0?.6:.35,.3),it);E.position.set(v+Math.sin(g)*(N+.35),F+Math.cos(g)*(N+.35),0),E.rotation.z=-g,t.add(E)}}let S=(v,L)=>v>=0&&v<e&&Math.abs(L)<=n&&i.heights[v]>0;for(let v=-2;v<e+2;v++)for(let L=-n-2;L<=n+2;L++){if(S(v,L))continue;let F=!1;for(let N=-1;N<=1;N++)for(let z=-1;z<=1;z++)S(v+N,L+z)&&(F=!0);F&&l(v+.5,-1.1,L,Lt.shallow[0])}let C=i.camera.offset[2]>=0?-1:1;for(let[v,L]of i.trees||[]){let F=C*Math.max(2,Math.abs(L)),N=i.heights[v];if(N){for(let z=0;z<3;z++)l(v+.5,N+z+.5,F,Lt.trunk[0]);for(let z=-1;z<=1;z++)for(let it=-1;it<=1;it++)l(v+.5+z,N+3.5,F+it,o(Lt.leaf)),(!z||!it)&&l(v+.5+z,N+4.5,F+it,o(Lt.leaf));l(v+.5,N+5.5,F,o(Lt.leaf))}}if(i.bunker){let v=i.bunker,L=i.heights[v.x0],F=v.x1-.5;for(let N=0;N<4;N++)l(F,L+N+.5,-3,10134445);l(F,L+4.5,-3,16726830);for(let N=1;N<=2;N++)for(let z=0;z<2;z++)l(F-N,L+2.5+z,-3,z?16119285:7043674)}for(let v of i.steam||[]){for(let L=-1;L<=1;L++)for(let F=-3;F<=-1;F++)for(let N=0;N<3;N++){let z=L===0&&F===-2;if(N===2&&z){l(v.cx+L,v.base+N+.2,F,Lt.soup[0]);continue}l(v.cx+L,v.base+N+.5,F,z?Lt.potDark[0]:o(Lt.pot))}l(v.cx-2,v.base+1.5,-2,Lt.potDark[0]),l(v.cx+2,v.base+1.5,-2,Lt.potDark[0])}let w=new ue({color:16777215}),R=new Ln(new re(1,1,1),w,s.length),A=new Ue,x=new zt;s.forEach(([v,L,F,N],z)=>{A.position.set(v,L,F),A.updateMatrix(),R.setMatrixAt(z,A.matrix),x.set(N);let it=.94+a()*.1;x.multiplyScalar(it),R.setColorAt(z,x)}),R.castShadow=R.receiveShadow=!0,t.add(R);let b=null,B=null,D=[],O=null,X=null,$=null,I="",Y=[[0,16243082,11035690],[.3,15119694,9392415],[.6,12548652,7356442],[.85,7225368,4400656],[1,1445898,1445898]],et=(v,L,F)=>{let N=L?2:1;v=Math.max(0,Math.min(1,v));let z=Y[0],it=Y[1];for(let ot=1;ot<Y.length;ot++)if(v<=Y[ot][0]){z=Y[ot-1],it=Y[ot];break}return F.setHex(z[N]).lerp(new zt(it[N]),(v-z[0])/(it[0]-z[0]||1))};if(i.toast){let v=i.toast,L=v.x1-v.x0;for(let z=0;z<v.thick;z++)for(let it=0;it<L;it++)for(let ot=-2;ot<=2;ot++)(it===0||it===L-1)&&Math.abs(ot)===2||D.push({i:it,k:ot,j:z,crust:it===0||it===L-1||Math.abs(ot)===2});O=new re(1,1,1),X=new ue({color:16777215}),B=new Ln(O,X,D.length),B.castShadow=B.receiveShadow=!0;let F=new Ue,N=new zt;D.forEach((z,it)=>{F.position.set(v.x0+z.i+.5,v.top-v.thick+z.j+.5,z.k),F.updateMatrix(),B.setMatrixAt(it,F.matrix),B.setColorAt(it,et(0,z.crust,N))}),b=new _e,b.add(B),b.position.y=30,t.add(b)}let q=null,ht=null;if(i.mover){let v=i.mover,L=[],F=h.x0-v.bx,N=h.x1-v.bx,z=v.heights.length;for(let Et=0;Et<z;Et++){let It=v.heights[Et];for(let te=-n;te<=n;te++)for(let g=Math.max(-2,It-4);g<=It-1;g++){let E=g===It-1,W;E?W=Et>=F&&Et<N&&Math.abs(te)<=2?(Et+te)%2===0?Lt.white[0]:Lt.black[0]:It<=1?o(Lt.sand):o(Lt.grass):W=It<=1||g<0?o(Lt.sand):g===It-2?o(Lt.dirt):o(Lt.stone.concat(Lt.dirt)),!E&&g>=0&&It>1&&(W=o(Lt.dirt)),L.push([Et+.5,g+.5,te,W])}}let it=(Et,It)=>Et>=0&&Et<z&&Math.abs(It)<=n&&v.heights[Et]>0;for(let Et=-2;Et<z+2;Et++)for(let It=-n-2;It<=n+2;It++){if(it(Et,It))continue;let te=!1;for(let g=-1;g<=1;g++)for(let E=-1;E<=1;E++)it(Et+g,It+E)&&(te=!0);te&&L.push([Et+.5,-1.1,It,Lt.shallow[0]])}ht=new Ln(new re(1,1,1),new ue({color:16777215}),L.length);let ot=new Ue,lt=new zt;L.forEach(([Et,It,te,g],E)=>{ot.position.set(Et,It,te),ot.updateMatrix(),ht.setMatrixAt(E,ot.matrix),lt.set(g),lt.multiplyScalar(.94+a()*.1),ht.setColorAt(E,lt)}),ht.castShadow=ht.receiveShadow=!0,q=new _e,q.add(ht),q.position.x=v.bx,t.add(q)}let J=null,rt=null,ut=null,Nt=null,Yt=null;if(i.ship){let v=i.ship,L=[8161176,4541269,9386548,15263980],F=Xo,N=new zt,z=new Float32Array(F.t.length*3),it=new Float32Array(F.t.length*3);F.t.forEach((W,k)=>{z.set([F.v[W*3],F.v[W*3+1],F.v[W*3+2]],k*3),N.set(L[F.c[Math.floor(k/3)]]),it.set([N.r,N.g,N.b],k*3)}),rt=new rn,rt.setAttribute("position",new Ze(z,3)),rt.setAttribute("color",new Ze(it,3)),rt.computeVertexNormals(),ut=new ue({vertexColors:!0,flatShading:!0});let ot=new Ht(rt,ut);ot.castShadow=ot.receiveShadow=!0,J=new _e,J.add(ot);let lt=h.x1-h.x0;Nt=new re(1,.12,1),Yt=new ue({color:16777215});let Et=new Ln(Nt,Yt,lt*3),It=new Ue,te=new zt,g=0;for(let W=0;W<lt;W++)for(let k=-1;k<=1;k++)It.position.set(h.x0-v.bx+W+.5,.06,k),It.updateMatrix(),Et.setMatrixAt(g,It.matrix),te.set((W+k)%2===0?Lt.white[0]:Lt.black[0]),Et.setColorAt(g++,te);Et.receiveShadow=!0,J.add(Et);let E=new Ht(new re(lt-.4,i.beamH||16,3.6),new He({color:16777215,transparent:!0,opacity:.14,depthWrite:!1}));E.position.set((h.x0+h.x1)/2-v.bx,(i.beamH||16)/2,0),J.add(E),J.position.set(v.bx,v.base,0),t.add(J)}let K=null,bt=[],Pt=null,kt=null,Tt=[],Zt=[],ge=null,Gt=0,pe=!1;if(i.pirate){let v=i.pirate,L=[7029795,10121280,4139028,8016944],F=Xo,N=new zt,z=new Float32Array(F.t.length*3),it=new Float32Array(F.t.length*3);F.t.forEach((H,xt)=>{z.set([F.v[H*3],F.v[H*3+1],F.v[H*3+2]],xt*3),N.set(L[F.c[Math.floor(xt/3)]]),it.set([N.r,N.g,N.b],xt*3)});let ot=new rn;ot.setAttribute("position",new Ze(z,3)),ot.setAttribute("color",new Ze(it,3)),ot.computeVertexNormals();let lt=new ue({vertexColors:!0,flatShading:!0});Tt.push(ot),Zt.push(lt);let Et=new Ht(ot,lt);Et.castShadow=Et.receiveShadow=!0,K=new _e,K.add(Et);let It=(H,xt,Rt,ct)=>{let pt=new re(H,xt,Rt),Ct=new ue({color:ct});Tt.push(pt),Zt.push(Ct);let Wt=new Ht(pt,Ct);return Wt.castShadow=!0,Wt};for(let H of v.cannons){let xt=It(1,.5,1,4861722);xt.position.set(H.x+.1,.25,0),K.add(xt);let Rt=new _e;Rt.position.set(H.x,.5,0);let ct=It(1.5,.46,.46,2829878);ct.position.set(-.75,0,0);let pt=It(.28,.64,.64,1711138);pt.position.set(-1.4,0,0),Rt.add(ct,pt),K.add(Rt),bt.push(Rt)}let te=It(.28,5.2,.28,3877402);te.position.set(11.4,4,0),K.add(te);let g=document.createElement("canvas");g.width=96,g.height=60;let E=g.getContext("2d");E.fillStyle="#111",E.fillRect(0,0,96,60),E.strokeStyle="#f2f2f2",E.lineWidth=6,E.lineCap="round",E.beginPath(),E.moveTo(18,10),E.lineTo(78,52),E.moveTo(78,10),E.lineTo(18,52),E.stroke(),E.fillStyle="#f2f2f2",E.beginPath(),E.arc(48,25,15,0,Math.PI*2),E.fill(),E.fillRect(39,34,18,11),E.fillStyle="#111",E.beginPath(),E.arc(42,25,4.5,0,Math.PI*2),E.arc(54,25,4.5,0,Math.PI*2),E.fill(),E.fillRect(47,31,2,5),kt=new Qi(g),Ye&&(kt.colorSpace=Ye),Pt=new Ht(new ei(3,1.9),new He({map:kt,side:Nn})),Pt.position.set(13.05,5.6,0),K.add(Pt),K.position.set(v.bx,v.y,0),K.visible=!i.raid,t.add(K);let W=new ji(.42,10,8),k=new ue({color:2303534});Tt.push(W),Zt.push(k),ge=new Ln(W,k,40),ge.count=0,ge.frustumCulled=!1,ge.castShadow=!0,t.add(ge)}let ve=new Ue,se=null,Le=null,ke=-1,Qe=[],Re=[],Ae=512,fe=256,mn=(v,L,F,N,z,it)=>{v.save(),v.translate(L,F),it&&v.rotate(Math.PI),v.scale(N/100,N/100),v.translate(-50,-50),v.fillStyle=z,v.strokeStyle="rgba(0,0,0,0.4)",v.lineWidth=3,v.lineJoin="round";let ot=(lt,Et,It,te,g)=>{v.beginPath(),v.moveTo(lt+g,Et),v.lineTo(lt+It-g,Et),v.quadraticCurveTo(lt+It,Et,lt+It,Et+g),v.lineTo(lt+It,Et+te-g),v.quadraticCurveTo(lt+It,Et+te,lt+It-g,Et+te),v.lineTo(lt+g,Et+te),v.quadraticCurveTo(lt,Et+te,lt,Et+te-g),v.lineTo(lt,Et+g),v.quadraticCurveTo(lt,Et,lt+g,Et),v.closePath(),v.fill(),v.stroke()};ot(2,46,20,50,4),ot(28,42,66,54,12),ot(30,6,22,46,10),v.beginPath();for(let lt=1;lt<4;lt++)v.moveTo(70,42+lt*13.5),v.lineTo(94,42+lt*13.5);v.stroke(),v.restore()},gn=v=>{let L=se,F="#2ecc40",N="#ffd23f",z=lt=>{L.font=lt+'px "Lilita One", system-ui, sans-serif',L.textAlign="center",L.textBaseline="middle"};if(L.fillStyle="#000",L.fillRect(0,0,Ae,fe),!v||v.phase==="idle"||v.phase==="pause")return;let it=i.simon,ot=lt=>lt==="green"?F:N;if(v.phase==="intro"){z(70),L.fillStyle="#fff",L.fillText("SIMON SAYS",Ae/2,fe*.42),z(30),L.fillStyle="#9aa3b2",L.fillText("watch carefully...",Ae/2,fe*.72);return}if(v.phase==="show"){v.lit&&(L.fillStyle=ot(v.lit),L.fillRect(0,0,Ae,fe),z(92),L.fillStyle="rgba(0,0,0,0.75)",L.fillText(v.lit.toUpperCase(),Ae/2,fe/2)),z(26),L.fillStyle=v.lit?"rgba(0,0,0,0.6)":"#556",L.fillText("ROUND "+v.round+" / "+it.rounds,Ae/2,26);return}if(v.phase==="input"){L.fillStyle="#0d1630",L.fillRect(0,0,Ae,fe),z(66),L.fillStyle="#fff",L.fillText("YOUR TURN",Ae/2,fe*.38);for(let lt=0;lt<v.round;lt++)L.beginPath(),L.arc(Ae/2+(lt-(v.round-1)/2)*56,fe*.72,17,0,Math.PI*2),L.fillStyle=lt<v.inIdx?"#fff":"#33405f",L.fill();z(24),L.fillStyle="#9aa3b2",L.fillText("ROUND "+v.round+" / "+it.rounds,Ae/2,26);return}if(v.phase==="ok"||v.phase==="done"){L.fillStyle="#0b2a14",L.fillRect(0,0,Ae,fe),mn(L,Ae*.3,fe/2,190,F,!1),z(v.phase==="done"?56:64),L.fillStyle="#fff",L.fillText(v.phase==="done"?"SIMON IS PROUD!":"CORRECT!",Ae*.64,fe/2);return}v.phase==="fail"&&(L.fillStyle="#2a0b0b",L.fillRect(0,0,Ae,fe),mn(L,Ae*.3,fe/2,190,"#ff4b3e",!0),z(64),L.fillStyle="#fff",L.fillText("WRONG!",Ae*.64,fe/2))};if(i.simon){let v=i.simon,L=v.screen,F=i.heights[Math.floor(L.cx)],N=document.createElement("canvas");N.width=Ae,N.height=fe,se=N.getContext("2d"),Le=new Qi(N),Ye&&(Le.colorSpace=Ye),gn(null),Le.needsUpdate=!0;let z=new re(L.w+.9,L.h+.9,.5),it=new ue({color:2303534}),ot=new Ht(z,it);ot.position.set(L.cx,L.y+L.h/2,L.z-.3),ot.castShadow=!0,t.add(ot);let lt=new He({map:Le}),Et=new ei(L.w,L.h),It=new Ht(Et,lt);It.position.set(L.cx,L.y+L.h/2,L.z-.02),t.add(It);let te=new re(.8,L.y-F+.3,.8);for(let g of[-L.w/2+2,L.w/2-2]){let E=new Ht(te,it);E.position.set(L.cx+g,F+(L.y-F+.3)/2-.15,L.z-.3),E.castShadow=!0,t.add(E)}Qe.push(z,Et,te),Re.push(it,lt);for(let g of v.platforms){let E=new Ht(new re(g.x1-g.x0-.4,6,4.4),new He({color:g.id==="green"?3066944:16765503,transparent:!0,opacity:.16,depthWrite:!1}));E.position.set((g.x0+g.x1)/2,i.heights[g.x0]+3,0),t.add(E),Qe.push(E.geometry),Re.push(E.material)}}let xn=h.x1-h.x0,U=h.y!==void 0?h.y:i.heights[h.x0],je=i.beamH||16,Me=new _e;t.add(Me);let Te=new Ht(new re(xn-.4,je,3.6),new He({color:16777215,transparent:!0,opacity:.14,depthWrite:!1}));if(Te.position.set((h.x0+h.x1)/2,U+je/2,0),q){let v=i.mover;Te.position.set((h.x0+h.x1)/2-v.bx,v.heights[Math.floor(h.x0-v.bx)]+je/2,0),q.add(Te)}else!M&&!i.ship&&!i.noGoal&&Me.add(Te);if(d){let v=new re(1,.12,1),L=new ue({color:16777215}),F=new Ln(v,L,xn*5),N=0,z=new Ue,it=new zt;for(let ot=h.x0;ot<h.x1;ot++)for(let lt=-2;lt<=2;lt++)z.position.set(ot+.5,U+.06,lt),z.updateMatrix(),F.setMatrixAt(N,z.matrix),it.set((ot+lt)%2===0?Lt.white[0]:Lt.black[0]),F.setColorAt(N++,it);F.receiveShadow=!0,Me.add(F)}if(u){let v=i.heights[u.goal.x0],L=new Ht(new re(u.goal.x1-u.goal.x0-.4,je,3.6),new He({color:10354612,transparent:!0,opacity:.16,depthWrite:!1}));L.position.set((u.goal.x0+u.goal.x1)/2,v+je/2,0),t.add(L)}for(let v of i.fuelPads||[]){let L=i.heights[v.x0],F=new Ht(new re(v.x1-v.x0-.4,6,2.6),new He({color:4033535,transparent:!0,opacity:.16,depthWrite:!1}));F.position.set((v.x0+v.x1)/2,L+3,0),t.add(F)}let St=[],ze=[],Vt=[];if(i.coins){let v=new Bi(.62,.62,.16,20).rotateX(Math.PI/2),L=new Bi(.4,.4,.2,20).rotateX(Math.PI/2),F=new ue({color:16765503,emissive:7031296}),N=new ue({color:14721280,emissive:4862464});ze.push(v,L),Vt.push(F,N),i.coins.forEach((z,it)=>{let ot=new _e;ot.add(new Ht(v,F),new Ht(L,N)),ot.position.set(z.x,z.y,0),ot.userData={i:it,t0:-1},t.add(ot),St.push(ot)})}let Xt=0,T=0,y=null,V=null,ft=null;if(i.gate){let v=i.gate,L=i.heights[v.x0],F=v.top-L;V=new _e;let N=new Ht(new re(v.x1-v.x0,F,3),new ue({color:9345711}));N.position.set((v.x0+v.x1)/2,L+F/2,0),N.castShadow=N.receiveShadow=!0;let z=new Ht(new re(v.x1-v.x0+.2,.6,3.2),new ue({color:16752412}));z.position.set((v.x0+v.x1)/2,L+.3,0),V.add(N,z),t.add(V),ft=new ue({color:14694970});let it=new Ht(new re(v.pad.x1-v.pad.x0,.12,3),ft);it.position.set((v.pad.x0+v.pad.x1)/2,L+.06,0),it.receiveShadow=!0,t.add(it)}let st=null;if(i.arrow){st=new He({color:16765503});let v=i.heights[Math.floor(i.arrow.x)]+.07,L=[];for(let N=0;N<5;N++)L.push([N,0]);for(let N=-2;N<=2;N++)L.push([5,N]);for(let N=-1;N<=1;N++)L.push([6,N]);L.push([7,0]);let F=new re(1,.14,1);for(let[N,z]of L){let it=new Ht(F,st);it.position.set(i.arrow.x+N,v,i.arrow.z+z),t.add(it)}}let _t=null,vt=null,tt=null,j=null,yt=null,P=0,nt=0,Q=[],Mt=e+140;if(i.storm){_t=new _e,t.add(_t),vt=new ue({color:2830138,emissive:0}),tt=new re(1,1,1);for(let v=0;v<20;v++){let L=new _e,F=5+Math.floor(a()*4);for(let N=0;N<F;N++){let z=new Ht(tt,vt);z.scale.set(4+a()*6,2+a()*2.2,3+a()*4),z.position.set((N-F/2)*3.6+a()*2,a()*1.6,a()*3),L.add(z)}L.position.set(-70+a()*Mt,12+a()*9,-(7+a()*14)),Q.push({cloud:L,by:L.position.y,sp:(.5+a()*1.3)*(a()<.35?-1:1),ph:a()*6.28}),_t.add(L)}yt=new He({color:15922943,transparent:!0,opacity:1,depthWrite:!1,fog:!1}),j=new _e,j.visible=!1,t.add(j)}let mt=[];if(i.hoop){let v=i.hoop,L=i.heights[Math.floor(v.cx)],F=ct=>{let pt=new ue({color:ct});return mt.push(pt),pt},N=(ct,pt,Ct,Wt,ne,Dt,le)=>{let Oe=new re(ct,pt,Ct),Se=new Ht(Oe,F(le));return Se.position.set(Wt,ne,Dt),Se.castShadow=!0,mt.push(Oe),t.add(Se),Se},z=-(v.r0+.14)-.2;N(5.4,3.3,.2,v.cx,v.rimY+1.15,z,16777215);let it=v.rimY+.75;N(2.4,.12,.08,v.cx,it+.75,z+.12,16726830),N(2.4,.12,.08,v.cx,it-.45,z+.12,16726830),N(.12,1.32,.08,v.cx-1.2,it+.15,z+.12,16726830),N(.12,1.32,.08,v.cx+1.2,it+.15,z+.12,16726830),N(.5,.14,.5,v.cx,v.rimY,z+.3,13620186),N(.5,v.rimY+.4-L,.5,v.cx,L+(v.rimY+.4-L)/2,z-.5,7041664),N(1.6,.25,1.6,v.cx,L+.12,z-.5,4936032);let ot=new Ht(new ts(v.r0+.14,.14,8,40),F(16734751));ot.rotation.x=Math.PI/2,ot.position.set(v.cx,v.rimY,0),ot.castShadow=!0,mt.push(ot.geometry),t.add(ot);let lt=12,Et=4,It=(ct,pt)=>{let Ct=(pt+ct%2*.5)*(Math.PI*2/lt),Wt=ct/Et,ne=v.r0+.02+(v.r1-v.r0-.02)*Wt;return new G(v.cx+Math.cos(Ct)*ne,v.rimY-.05-(v.depth-.05)*Wt,Math.sin(Ct)*ne)},te=new Bi(.035,.035,1,4),g=new He({color:16777215}),E=new Ln(te,g,lt*Et*2);mt.push(te,g);let W=new Ee,k=new G(0,1,0),H=new In,xt=0,Rt=(ct,pt)=>{let Ct=pt.clone().sub(ct),Wt=Ct.length();H.setFromUnitVectors(k,Ct.normalize()),W.compose(ct.clone().add(pt).multiplyScalar(.5),H,new G(1,Wt,1)),E.setMatrixAt(xt++,W)};for(let ct=0;ct<Et;ct++)for(let pt=0;pt<lt;pt++){let Ct=It(ct,pt);Rt(Ct,It(ct+1,pt)),Rt(Ct,It(ct+1,ct%2===0?(pt+lt-1)%lt:(pt+1)%lt))}t.add(E)}let gt=null,Bt=[];i.steam&&(gt=new Ln(new re(1,1,1),new He({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),i.steam.length*18),i.steam.forEach((L,F)=>{for(let N=0;N<18;N++)Bt.push({S:L,ci:F,off:N/18,rx:a()*2-1,rz:a()*2-1,sp:.8+a()*.4,spin:a()*3})}),t.add(gt));let Qt=new Ue,dt=new ue({color:3114716,flatShading:!0,transparent:!0,opacity:.86}),Ut=null;if(m){let v=document.createElement("canvas");v.width=v.height=64;let L=v.getContext("2d");L.fillStyle="#ffffff",L.fillRect(0,0,64,64),L.fillStyle="rgba(214,56,64,0.55)",L.fillRect(0,0,64,32),L.fillRect(0,0,32,64),Ut=new Qi(v),Ut.wrapS=Ut.wrapT=Ls,Ut.repeat.set(40,40),Ye&&(Ut.colorSpace=Ye),dt=new ue({map:Ut})}i.rain&&dt.color.setHex(5208732),_&&(dt.color.setHex(1196138),dt.emissive=new zt(401962));let Jt=new ei(240,240,80,80);Jt.rotateX(-Math.PI/2);let wt=new Ht(Jt,dt);wt.position.set(e/2,0,0),wt.receiveShadow=!0;let xe=Jt.attributes.position.array.slice(),Ge=new Ht(new ei(4e3,4e3).rotateX(-Math.PI/2),new ue({color:m?15313315:_?862789:i.rain?5208732:3114716}));Ge.position.set(e/2,-.15,0),t.add(wt,Ge);let on=new _e;on.visible=!1,t.add(on);let Xi=new ue({color:8257434,transparent:!0,opacity:.42,depthWrite:!1,flatShading:!0}),$s=new ue({color:16738922,transparent:!0,opacity:.42,depthWrite:!1,flatShading:!0}),Ks=new ue({color:12124104,transparent:!0,opacity:.5,depthWrite:!1,flatShading:!0}),Qs=new ue({color:16756912,transparent:!0,opacity:.5,depthWrite:!1,flatShading:!0}),$n=new _e;{let v=Xo,L=new zt(8257434),F=v.attributes.position,N=v.attributes.normal,z=v.attributes.color,it=new rn;if(it.setAttribute("position",F),N&&it.setAttribute("normal",N),z){let lt=z.array.slice(),Et=lt.length/3;for(let It=0;It<Et;It++)lt[It*3]=lt[It*3]*.25+.49,lt[It*3+1]=lt[It*3+1]*.25+.88,lt[It*3+2]=lt[It*3+2]*.25+.55;it.setAttribute("color",new Ze(lt,3))}let ot=new Ht(it,new ue({vertexColors:!!z,color:8257434,transparent:!0,opacity:.4,depthWrite:!1,flatShading:!0}));$n.add(ot);for(let lt of i.architect&&i.architect.ship?i.architect.ship.cannons:[{x:1},{x:3},{x:5}]){let Et=new Ht(new re(1.5,.4,.4),Xi);Et.position.set(lt.x-.75,.7,0),$n.add(Et)}$n.visible=!1,on.add($n)}let ln=new _e;ln.visible=!1,on.add(ln);let Rn=new _e;Rn.visible=!1,on.add(Rn);function js(v,L,F){for(;ln.children.length;)ln.remove(ln.children[0]);for(let N=0;N<v;N++)for(let z=0;z<L;z++)for(let it of[-1,0,1]){let ot=new Ht(new re(.96,.96,.96),F);ot.position.set(N+.5,z+.5,it),ln.add(ot)}}function tr(v,L,F,N,z){for(;Rn.children.length;)Rn.remove(Rn.children[0]);let it=Math.floor((v-L)/2);for(let ot=0;ot<v;ot++){let lt=ot===0||ot===v-1?Math.max(1,F-1):F;for(let Et=0;Et<lt;Et++)for(let It of[-2,-1,0,1,2]){let te=Et===lt-1&&ot>=it&&ot<it+L&&Math.abs(It)<=2,g=new Ht(new re(.96,.96,.96),te?z:N);g.position.set(ot+.5,Et+.5,It),Rn.add(g)}}}if(i.architect){let v=i.architect;js(v.wall.w,v.wall.h,Xi),tr(v.goal.islandW,v.goal.padW,v.goal.h,Xi,Ks)}return{group:t,setGate(v,L){V&&(V.position.y=v,ft.color.set(L?3854426:14694970))},setShip(v){J&&(J.position.y=v)},setSteam(v,L){gt&&(Bt.forEach((F,N)=>{let z=F.S,it=(v*.3*F.sp+F.off)%1,ot=z.base+3,lt=Math.min(z.top,24),Et=.55+.45*(.78+.22*Math.sin(L*1.7+z.phase)-.56)/.44,It=(.5+1.7*Math.sin(Math.PI*Math.min(1,it*1.04)))*(.65+.35*Et);Qt.position.set(z.cx+F.rx*z.w*.28*(.3+it)+Math.sin(it*7+F.spin)*.25,ot+it*(lt-ot),Math.min(.3,-1.9+it*2.2+F.rz*.3)),Qt.rotation.set(it*2+F.spin,it*3,0),Qt.scale.setScalar(Math.max(.01,It)),Qt.updateMatrix(),gt.setMatrixAt(N,Qt.matrix)}),gt.instanceMatrix.needsUpdate=!0)},setCoins(v,L){for(let F of St){let N=F.userData.i;if(v[N]){F.userData.t0<0&&(F.userData.t0=L);let z=(L-F.userData.t0)/.3;F.visible=z<1,F.scale.setScalar(1+Math.sin(Math.min(1,z)*Math.PI)*.6)}else F.userData.t0=-1,F.visible=!0,F.scale.setScalar(1);F.rotation.y=L*3.2+N*.7,F.position.y=i.coins[N].y+Math.sin(L*2.2+N)*.18}},setMover(v){q&&(q.position.x=i.mover.bx+v)},setArchMarker(v,L,F,N){if(!v||v==="weather"){on.visible=!1;return}on.visible=!0;let z=i.architect,it=F?Xi:$s,ot=F?Ks:Qs,lt=.06*Math.sin((N||0)*5);$n.visible=v==="ship",ln.visible=v==="wall",Rn.visible=v==="goal",v==="ship"?(((It,te)=>{It.traverse(g=>{g.isMesh&&(te&&(g.material===Ks||g.material===Qs)?g.material=ot:g.material&&g.material.transparent&&(g.material.vertexColors?(g.material.opacity=F?.4:.38,g.material.color.setHex(F?8257434:16738922)):g.material=it))})})($n,!1),$n.position.set(L,(z.ship.y||1.5)+lt,0)):v==="wall"?(js(z.wall.w,z.wall.h,it),ln.position.set(L,lt,0)):v==="goal"&&(tr(z.goal.islandW,z.goal.padW,z.goal.h,it,ot),Rn.position.set(L,lt,0))},setPirate(v,L,F,N){if(K){K.visible=L,K.position.x=v,!F&&pe&&(Gt=0),pe=!!F;for(let z=0;z<bt.length;z++)bt[z].rotation.z+=(-N[z]-bt[z].rotation.z)*.3}},setBalls(v){if(!ge)return;let L=Math.min(v.length,40);for(let F=0;F<L;F++)ve.position.set(v[F].x,v[F].y,0),ve.updateMatrix(),ge.setMatrixAt(F,ve.matrix);ge.count=L,ge.instanceMatrix.needsUpdate=!0},setScreen(v){!se||!v||v.v===ke||(ke=v.v,gn(v),Le.needsUpdate=!0)},setFlash(v){nt=v,vt&&vt.emissive.setRGB(v*.75,v*.8,v*.95)},strike(v){if(!j)return;for(;j.children.length;)j.children.pop().geometry.dispose();let L=v+(Math.random()*2-1)*7,F=26;for(;F>0;){let N=2+Math.random()*2.5,z=L+(Math.random()*2-1)*2.2,it=Math.hypot(z-L,N),ot=new Ht(new re(.34,it,.34),yt);ot.position.set((L+z)/2,F-N/2,-2),ot.rotation.z=Math.atan2(z-L,N),j.add(ot),L=z,F-=N}P=.55,j.visible=!0,yt.opacity=1},moveGoal(v){T=v.x0-h.x0},setGoalX(v){Me.position.x=v-h.x0},resetGoal(){Xt=T=0,Me.position.x=0,$=null},setToast(v,L){if(!B)return;$===null&&($=L);let F=L-$,N=Math.sqrt(2*24/45),z=0;if(F<N)z=24-.5*45*F*F;else if(F<N+.8){let lt=F-N;z=.9*Math.abs(Math.sin(Math.PI*lt/.4))*Math.exp(-lt*4.5)}b.position.y=z,b.rotation.z=F<N?.35*(1-F/N):0;let it=v.map(lt=>lt.toFixed(2)).join();if(it===I)return;I=it;let ot=new zt;D.forEach((lt,Et)=>B.setColorAt(Et,et(v[lt.i],lt.crust,ot))),B.instanceColor.needsUpdate=!0},update(v){let L=y===null?0:Math.min(.05,v-y);if(y=v,Xt!==T&&(Xt+=(T-Xt)*Math.min(1,L*3.5),Math.abs(T-Xt)<.01&&(Xt=T),Me.position.x=Xt),_t){for(let N of Q)N.cloud.position.x+=N.sp*L,N.cloud.position.x>Mt-70?N.cloud.position.x=-70:N.cloud.position.x<-70&&(N.cloud.position.x=Mt-70),N.cloud.position.y=N.by+Math.sin(v*.35+N.ph)*.9;P>0&&(P-=L,yt.opacity=Math.max(0,Math.min(1,P/.3)),P<=0&&(j.visible=!1))}if(st&&st.color.setHSL(.13,1,.5+.12*Math.sin(v*5)),_){let N=.5+.5*Math.sin(v*.35),z=.85+.15*Math.sin(v*.9);w.emissive.setHSL(.42+.26*N,.75,.16*z),dt.emissive.setHSL(.45+.2*N,.7,.09*z)}K&&(Pt.rotation.y=Math.sin(v*3.2)*.3,Pt.position.z=Math.sin(v*2.1)*.15,pe?(Gt+=L,K.position.y=i.pirate.y-Math.min(Gt*.9,3.4),K.rotation.z=-Math.min(Gt*.22,.5)):(K.position.y=i.pirate.y+Math.sin(v*1.3)*.06,K.rotation.z=0));let F=Jt.attributes.position.array;for(let N=0;N<F.length;N+=3)F[N+1]=m?0:Math.sin(xe[N]*.45+v*1.4)*.07+Math.cos(xe[N+2]*.5+v*1.1)*.07;Jt.attributes.position.needsUpdate=!0},dispose(){O&&(O.dispose(),X.dispose()),ze.forEach(v=>v.dispose()),Vt.forEach(v=>v.dispose()),Tt.forEach(v=>v.dispose()),Zt.forEach(v=>v.dispose()),kt&&kt.dispose(),ge&&ge.dispose(),Qe.forEach(v=>v.dispose()),Re.forEach(v=>v.dispose()),Le&&Le.dispose(),mt.forEach(v=>v.dispose()),gt&&(gt.geometry.dispose(),gt.material.dispose()),Ut&&Ut.dispose(),rt&&(rt.dispose(),ut.dispose(),Nt.dispose(),Yt.dispose()),vt&&(vt.dispose(),tt.dispose(),yt.dispose()),ht&&(ht.geometry.dispose(),ht.material.dispose()),R.geometry.dispose(),R.material.dispose(),Jt.dispose(),dt.dispose()}}}var Yo=13626111;function Du(i){let t=new Ht(new ji(900,24,16),new Dn({side:an,depthWrite:!1,fog:!1,uniforms:{top:{value:new zt(4034534)},bottom:{value:new zt(Yo)},time:{value:0},aurora:{value:0}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:["uniform vec3 top; uniform vec3 bottom; uniform float time; uniform float aurora; varying vec3 p;","float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }","float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }","vec3 curtain(float az, float e, float seed, float speed, float lift){","  float wave = noise(vec2(az * 2.2 + time * 0.05 * speed, seed)) * 0.32 + noise(vec2(az * 5.5 - time * 0.07 * speed, seed + 7.0)) * 0.12;","  float rel = e - (0.10 + lift + wave * 0.55);","  float body = smoothstep(0.0, 0.035, rel) * exp(-rel * 3.0);","  float rays = 0.5 + 0.5 * noise(vec2(az * 38.0 + time * 0.25 * speed, e * 2.5 - time * 0.08));","  float flow = noise(vec2(az * 7.0 + time * 0.1 * speed, e * 2.0 + seed));","  vec3 g = vec3(0.12, 1.0, 0.5), v = vec3(0.64, 0.26, 0.96);","  return mix(g, v, smoothstep(0.02, 0.28, rel + flow * 0.22)) * body * rays * (0.45 + flow);","}","void main(){","  vec3 n = normalize(p); float h = clamp(n.y, 0.0, 1.0);","  vec3 col = mix(bottom, top, pow(h, 0.55));","  if (aurora > 0.5) {","    float az = atan(n.x, -n.z), e = n.y;","    col += (curtain(az, e, 3.0, 1.0, 0.0) * 1.2 + curtain(az * 1.3 + 1.7, e, 11.0, 0.7, 0.07) * 0.8) * smoothstep(0.0, 0.05, e);","    vec2 g = vec2(az * 120.0, e * 120.0), id = floor(g), f = fract(g) - 0.5; float r = hash(id);","    float star = step(0.965, r) * smoothstep(0.2, 0.0, length(f)) * (0.55 + 0.45 * sin(time * (1.5 + r * 3.0) + r * 60.0)) * smoothstep(0.01, 0.08, e);","    col += vec3(0.85, 0.92, 1.0) * star * 1.2;","  }","  gl_FragColor = vec4(col, 1.0);","}"].join(`
`)}));t.renderOrder=-10,i.add(t);let e=new _e,n=new ue({color:16777215}),s=new re(1,1,1),r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let p=0;p<22;p++){let f=new _e,S=4+Math.floor(a()*4);for(let C=0;C<S;C++){let w=new Ht(s,n);w.scale.set(3+a()*5,1.5+a()*1.5,3+a()*3),w.position.set((C-S/2)*3.2+a()*2,a()*1.2,a()*3),f.add(w)}f.position.set(-60+a()*220,24+a()*18,-(25+a()*70)),f.userData.speed=.3+a()*.5,e.add(f)}i.add(e);let o=t.material.uniforms.top.value,l=t.material.uniforms.bottom.value,c=[o.getHex(),l.getHex()],h=[1843501,5857390],d=new zt(14411519),u=[4015443,8687003],m=[198170,928831],_=0,M=!1;return{horizon:l,setStorm(p){M=p,p&&(o.setHex(h[0]),l.setHex(h[1]),e.visible=!1)},setFlash(p){M&&(o.setHex(h[0]).lerp(d,p*.7),l.setHex(h[1]).lerp(d,p*.9))},setRain(p){p&&(o.setHex(u[0]),l.setHex(u[1]),e.visible=!1)},setAurora(p){t.material.uniforms.aurora.value=p?1:0,p&&(o.setHex(m[0]),l.setHex(m[1]),e.visible=!1)},setNight(p){o.setHex(p?66056:c[0]),l.setHex(p?263692:c[1]),e.visible=!p},update(p,f){_+=p,t.material.uniforms.time.value=_,t.position.copy(f);for(let S of e.children)S.position.x+=S.userData.speed*p,S.position.x>170&&(S.position.x=-70)}}}var Og=[15987699,14696506,5593958,3898336],Bg=.2;function Nu(i){return Ri(this,null,function*(){let t=yield(yield fetch(i)).json(),e=new Float32Array(t.t.length*3),n=new Float32Array(t.t.length*3),s=new zt;t.t.forEach((a,o)=>{e.set([t.v[a*3],t.v[a*3+1],t.v[a*3+2]],o*3),s.set(Og[t.c[Math.floor(o/3)]]),n.set([s.r,s.g,s.b],o*3)});let r=new rn;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(n,3)),r.computeVertexNormals(),r})}var qs=class{constructor(t,e=!1,n=null){this.group=new _e;let s=e?new ue({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.55,emissive:10470655,emissiveIntensity:.55}):new ue({vertexColors:!0,flatShading:!0});n!==null&&s.color.setHex(n),this.model=new Ht(t,s),this.model.scale.setScalar(Bg),this.model.castShadow=!e,this.group.add(this.model),this.flame=new _e;let r=(a,o,l)=>{let c=new br(a,o,5);return c.rotateX(Math.PI),c.translate(0,-o/2,0),new Ht(c,new He(e?{color:l,transparent:!0,opacity:.45}:{color:l}))};this.outer=r(.3,1.5,16742936),this.inner=r(.17,.95,16769354),this.flame.add(this.outer,this.inner),this.flame.position.y=-1.3,this.group.add(this.flame)}sync(t,e){let n=t.charging?t.charge*.1:0;this.group.position.set(t.x+(Math.random()-.5)*n,t.y+(Math.random()-.5)*n,0),this.group.rotation.z=-t.a;let s=t.thrusting&&t.state==="flying";if(this.flame.visible=s,s){let r=.85+Math.random()*.4;this.outer.scale.set(1+Math.random()*.2,r,1+Math.random()*.2),this.inner.scale.set(1,.9+Math.random()*.45,1),this.flame.rotation.y=e*9}}};var yi=[[-.66,-1.26],[.66,-1.26]],Wr=[[0,1.36],[-.3,.8],[.3,.8],[-.3,-.4],[.3,-.4]],Vr=1.26,Uu=9,kg=17,zg=2.3,Rc=15,Cc=6,Pc=.35,Fu=(i,t)=>Math.max(0,Math.min(1,(t-i.y0)/(i.y1-i.y0)));function Lc(i,t){let e=i.wind;return e?e.a0+(e.a1-e.a0)*Fu(e,t):0}function Hg(i,t){let e=i.wind;return e?e.dir*Lc(i,t):0}function Gg(i,t){let e=i.wind;return e?1-(1-e.thrustMin)*Fu(e,t):1}var Vg=(i,t)=>.78+.22*Math.sin(t*1.7+i.phase),Wg=[...yi,...Wr,[0,.3],[-.3,.2],[.3,.2],[0,-1.2]],Zo=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Ys=class{constructor(t){this.level=t,this.reset()}H(t){let e=this.level.ship;if(e){let r=Math.floor(t-e.bx);if(r>=0&&r<e.cols.length)return this.sy+e.cols[r]}let n=this.level.mover;if(n){let r=Math.floor(t-n.bx-this.off);if(r>=0&&r<n.heights.length)return n.heights[r]}let s=Math.floor(t);return s<0||s>=this.level.width?0:this.level.heights[s]}V(t){let e=this.level.mover;if(!e)return 0;let n=Math.floor(t-e.bx-this.off);return n>=0&&n<e.heights.length?this.moverV:0}shipLevel(t){let e=this.level.ship;if(!e)return 0;let n=e.base;for(let[s,r,a]of e.waves)n+=s*Math.sin(Math.PI*2*t/r+a);return n}onShip(t){let e=this.level.ship;if(!e)return!1;let n=Math.floor(t-e.bx);return n>=0&&n<e.cols.length}VY(t){return this.onShip(t)?this.sv:0}R(t){return this.onShip(t)?this.sRise:0}ceilReason(){let t=this.level;return t.wall?"Crashed into the wall! Turn the rocket sideways to fit through the hole.":t.roof?"Hit the stone ceiling! Stay low and skim along it.":"Crashed into the stone gate! Use the low door."}C(t){let e=Math.floor(t),n=this.level.ceil;return!n||e<0||e>=this.level.width?0:n[e]}S(t,e){return this.level.grid.solid(Math.floor(t),Math.floor(e))===1}reset(){let t=this.level;this.goal=Ve({},t.goal),this.goalMoves=(t.goalMoves||[]).map(e=>Ve({},e)),this.shiftTimer=0,this.shiftTo=null,this.shifted=null,this.heat=0,this.kt=0,this.fuel=t.fuel?t.fuel.max:0,this.refueling=!1,this.got=(t.coins||[]).map(()=>!1),this.coinCount=0,this.padDrain=this.rollPads(),this.st=0,this.sy=this.shipLevel(0),this.sv=0,this.sRise=0,this.mt=0,this.off=0,this.moverV=0,this.stormT=0,this.strikes=0,this.lift=0,this.padOn=!1,this.balls=[],this.ev=[],this.shots=[],this.cT=0,this.aim=t.pirate?t.pirate.cannons.map(()=>.3):[],this.nextAt=t.volleys?t.volleys.first:0,this.lastPat=-1,this.lastSig=-99,this.sx=t.pirate?t.pirate.bx+(t.raid?t.raid.slide:0):0,this.raidOn=!1,this.raidT=0,this.fired=!1,this.rammed=!1,this.toast=t.toast?{heat:new Array(t.toast.x1-t.toast.x0).fill(0),hit:null}:null,this.runV=0,this.runDir=1,this.simon=t.simon?this.simonInit():null,this.arch=t.architect?this.archInit():null,this.archPulse=0,this.x=(t.start.x0+t.start.x1)/2,this.y=t.sling?this.H(this.x)+t.sling.h:(t.grid?t.start.y:this.H(this.x))+Vr,this.charge=0,this.charging=!1,this.armed=!1,this.vx=0,this.vy=0,this.a=t.sling?Math.random()*Math.PI*2:0,this.w=0,this.state="ready",this.thrusting=!1,this.time=0,this.crash=null}angle(){return Zo(this.a)}safe(){return this.vy>-Rc&&Math.abs(this.vx)<Cc&&Math.abs(this.angle())<Pc}grounded(){return this.state==="ready"||this.state==="landed"||this.state==="won"}pts(t,e,n,s){let r=Math.sin(s),a=Math.cos(s);return t.map(([o,l])=>[e+o*a+l*r,n-o*r+l*a])}update(t,e){if(this.level.coins&&this.state!=="crashed"&&this.collect(),this.shiftTimer>0&&this.state!=="crashed"&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.shifted={from:this.goal,to:this.shiftTo},this.goal=this.shiftTo,this.shiftTo=null,this.shiftTimer=0)),this.level.gate&&this.state!=="crashed"&&this.updateGate(t),this.level.fuel&&this.state!=="crashed"){let r=this.level.fuel;this.refueling=!1,this.state==="landed"&&!e.up&&this.onFuelPad()&&(this.refueling=!0,this.padDrain&&this.padDrain[this.fuelPadIndex()]?this.fuel=Math.max(0,this.fuel-r.drain*t):this.fuel=Math.min(r.max,this.fuel+r.refill*t)),this.fuel<=0?(this.fuel=0,e=yn(Ve({},e),{up:!1})):e.up&&!this.grounded0()&&(this.fuel=Math.max(0,this.fuel-r.burn*t))}if(this.level.steam&&this.state!=="crashed"&&(this.kt+=t),this.level.heat&&this.state!=="crashed"&&this.state!=="won"&&this.updateHeat(t,e),this.level.storm&&this.state!=="crashed"&&this.state!=="won"&&this.updateStorm(t),this.level.pirate&&!(this.arch&&!this.arch.done)&&this.updatePirate(t),this.level.simon&&this.state!=="crashed"&&this.state!=="won"&&this.updateSimon(t),this.level.runner&&this.state!=="crashed"&&this.state!=="won"&&this.updateRunner(t),this.state==="crashed")return;if(this.level.mover&&this.updateMover(t),this.level.ship&&this.updateShip(t),this.state==="toppling")return this.topple(t);if(this.state==="won"){this.a+=(0-Zo(this.a))*Math.min(1,t*10),this.thrusting=!1;return}if(this.arch&&!this.arch.done)return this.updateArchitect(t,e);if(this.level.sling){if(this.state==="ready")return this.updateSling(t,e);e=yn(Ve({},e),{up:!1})}if(this.thrusting=!!e.up,this.grounded())if(e.up||this.steamAccel(this.x,this.y)>Uu)this.state="flying",this.vy=.5+this.VY(this.x),this.vx=this.V(this.x);else{this.a+=(0-Zo(this.a))*Math.min(1,t*10),this.w=0;return}this.time+=t;let n=Math.max(1,Math.ceil(t/(1/120))),s=t/n;for(let r=0;r<n&&this.state==="flying";r++)this.sub(s,e);this.toast&&this.state==="flying"&&this.updateToast(t),this.checkBounds(),this.checkNearGoal(),this.checkShip()}updateRunner(t){let e=this.level.runner,n=this.goal,s=n.x1-n.x0,r=(n.x0+n.x1)/2,a=r-this.x,o=Math.abs(a),l=0;o<e.flee&&(o>.4&&(this.runDir=Math.sign(a)),l=this.runDir*e.speed*(.55+.9*(1-o/e.flee))),this.runV+=(l-this.runV)*Math.min(1,t*8);let c=n.x0+this.runV*t;c<e.min?(c=e.min,this.runV=0):c>e.max-s&&(c=e.max-s,this.runV=0),n.x0=c,n.x1=c+s}updateToast(t){let e=this.level.toast,n=this.toast;if(n.hit=null,!this.thrusting)return;let s=Math.sin(this.a),r=Math.cos(this.a);if(r<.25)return;let a=this.x-1.26*s,o=this.y-1.26*r,l=(o-e.top)/r;if(l<0||l>e.reach)return;let c=a-s*l,h=Math.pow(1-l/e.reach,1.5)*Math.min(1,(r-.25)/.4);if(c<e.x0-2||c>e.x1+2)return;n.hit={x:c,y:e.top};for(let _=0;_<n.heat.length;_++){let M=e.x0+_+.5-c;n.heat[_]=Math.min(1.2,n.heat[_]+e.rate*h*Math.exp(-(M*M)/(2*e.sigma*e.sigma))*t)}if(n.heat.some(_=>_>=1)){this.doCrash("You burnt the toast! Use short, gentle bursts."),this.crash=yn(Ve({},this.crash),{x:c,y:e.top+.5,water:!1});return}let d=n.heat.length,u=e.end,m=(_,M)=>n.heat.slice(_,M).reduce((p,f)=>p+f,0)/(M-_);m(0,u)>=e.win&&m(d-u,d)>=e.win&&(this.state="won",this.vx=this.vy=0,this.thrusting=!1)}updateHeat(t,e){let n=this.level.heat,s=!!e.up&&(this.state==="ready"||this.state==="landed"||this.state==="flying");this.heat=Math.max(0,Math.min(1,this.heat+(s?n.up:-n.down)*t)),this.heat>=1&&this.doCrash("The cheap rocket overheated and burned up! Let the engine cool down.")}steamAccel(t,e){let n=this.level.steam;if(!n)return 0;let s=0;for(let r of n){let a=Math.max(0,Math.min(1,(r.w/2-Math.abs(t-r.cx))/.7));!a||e<r.base||(s+=r.lift*a*Math.max(0,Math.min(1,(r.top-e)/6))*Vg(r,this.kt))}return s}hoopHit(t,e){let n=this.level.hoop;if(!n)return!1;let s=n.rimY-n.depth;if(e<s||e>n.rimY+.25)return!1;let r=n.r1+(n.r0-n.r1)*(Math.min(e,n.rimY)-s)/n.depth,a=Math.abs(t-n.cx);return a>=r&&a<r+n.thick}updateStorm(t){this.stormT+=t,!(this.stormT<this.level.storm.period)&&(this.stormT-=this.level.storm.period,this.strikes++,this.state==="flying"&&this.doCrash("Struck by lightning! Be on the ground when the clouds flash."))}updateMover(t){let e=this.level.mover,n=this.onMover(this.x);this.mt+=t;let s=Math.PI*2/e.period,r=e.amp*Math.sin(s*this.mt),a=r-this.off;this.off=r,this.moverV=e.amp*s*Math.cos(s*this.mt),n&&(this.grounded()||this.state==="toppling")&&(this.x+=a,this.pivot&&this.state==="toppling"&&(this.pivot.wx+=a))}updateShip(t){if(t<=0)return;this.st+=t;let e=this.shipLevel(this.st),n=e-this.sy;this.sy=e,this.sv=n/t,this.sRise=Math.max(0,n),this.onShip(this.x)&&(this.grounded()||this.state==="toppling")&&(this.y+=n,this.pivot&&this.state==="toppling"&&(this.pivot.wy+=n))}onMover(t){let e=this.level.mover;if(!e)return!1;let n=Math.floor(t-e.bx-this.off);return n>=0&&n<e.heights.length}updateSling(t,e){let n=this.level.sling;if(this.thrusting=!1,this.w=0,e.up||(this.armed=!0),e.up&&this.armed){this.charging=!0,this.charge=Math.min(1,this.charge+t/n.chargeTime);return}if(this.charging){let s=n.vMin+this.charge*(n.vMax-n.vMin);this.vx=Math.sin(this.a)*s,this.vy=Math.cos(this.a)*s,this.charging=!1,this.state="flying";return}this.a+=n.spin*t}muzzleAt(t,e){let n=this.level.pirate;return[this.sx+n.cannons[t].x-Math.cos(e)*1.5,n.y+.5+Math.sin(e)*1.5]}updatePirate(t){let e=this.level,n=e.pirate,s=this.state!=="crashed"&&this.state!=="won";this.cT+=t,e.volleys&&s&&this.runVolleys(),e.raid&&s&&this.runRaid(t);for(let r of this.balls){if(r.vy-=n.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.age+=t,s&&e.raid&&!r.dead&&r.x>e.raid.base.x0&&r.x<e.raid.base.x1&&r.y<e.raid.base.top){this.baseHit(r);continue}if(s&&!r.dead){let[o,l]=Ic(this);if(Xg(r.x,r.y,o,l)<1){r.dead=!0,this.ev.push({t:"impact",x:r.x,y:r.y,water:!1}),this.doCrash("Hit by a cannonball! Dodge the volleys.");continue}}if(r.dead)continue;let a=this.H(r.x);r.y<a?(r.dead=!0,this.ev.push({t:"impact",x:r.x,y:a,water:!1})):r.y<-.2?(r.dead=!0,this.ev.push({t:"impact",x:r.x,y:0,water:!0})):(e.volleys&&r.x<e.volleys.safeX||r.age>14)&&(r.dead=!0)}this.balls.some(r=>r.dead)&&(this.balls=this.balls.filter(r=>!r.dead))}runVolleys(){let t=this.level.volleys,e=this.level.pirate;if(!this.shots.length){if(this.cT<this.nextAt)return;let n=qg(this.lastPat,this.lastSig,e.cannons.length,e.gravity);this.lastPat=n.pat,this.lastSig=n.sig,this.shots=n.shots;let s={};for(let r of this.shots)if(r.at=this.cT+t.aim+r.d,!s[r.c]){s[r.c]=1,this.aim[r.c]=r.e;let[a,o]=this.muzzleAt(r.c,r.e);this.ev.push({t:"aim",x:a,y:o})}return}for(let n=this.shots.length-1;n>=0;n--){let s=this.shots[n];if(this.cT<s.at)continue;this.shots.splice(n,1),this.aim[s.c]=s.e;let[r,a]=this.muzzleAt(s.c,s.e);this.balls.push({x:r,y:a,vx:-Math.cos(s.e)*s.v,vy:Math.sin(s.e)*s.v,age:0,dead:!1}),this.ev.push({t:"fire",x:r,y:a,e:s.e})}this.shots.length||(this.nextAt=this.cT+t.gap[0]+Math.random()*(t.gap[1]-t.gap[0]))}raidSolve(t,e,n){let s=this.level.raid,r=this.level.pirate,a=s.flight,o=.6,l=0,c=0,h=0,d=0;for(let u=0;u<4;u++)[l,c]=this.muzzleAt(t,o),h=(e-l)/a,d=(n-c+.5*r.gravity*a*a)/a,o=Math.atan2(d,-h);return{e:o,mx:l,my:c,vx:h,vy:d}}runRaid(t){let e=this.level.raid,n=this.level.pirate;if(!this.raidOn){if(this.x<e.triggerX)return;this.raidOn=!0,this.raidT=0,this.ev.push({t:"alarm"})}this.raidT+=t;let s=Math.min(1,this.raidT/e.arrive);if(this.sx=n.bx+e.slide*(1-s)*(1-s),!this.fired){for(let r=0;r<n.cannons.length;r++)this.aim[r]=this.raidSolve(r,e.target.x,e.target.y).e;this.raidT>=e.fuse&&s>=1&&(this.fired=!0,this.shots=e.shots.map((r,a)=>({c:r,at:this.raidT+a*e.gapT,k:a})))}for(let r=this.shots.length-1;r>=0;r--){let a=this.shots[r];if(this.raidT<a.at)continue;this.shots.splice(r,1);let o=this.raidSolve(a.c,e.target.x+(a.k-1)*1.3,e.target.y);this.aim[a.c]=o.e,this.balls.push({x:o.mx,y:o.my,vx:o.vx,vy:o.vy,age:0,dead:!1}),this.ev.push({t:"fire",x:o.mx,y:o.my,e:o.e})}}baseHit(t){let e=this.level.raid.base;t.dead=!0,this.ev.push({t:"impact",x:t.x,y:t.y,water:!1}),this.doCrash("The pirates blew up the base! Sink their ship before it fires."),this.crash=yn(Ve({},this.crash),{x:(e.x0+e.x1)/2,y:e.top,water:!1,base:!0})}checkShip(){let t=this.level,e=t.pirate;if(!(!e||this.state!=="flying"||t.raid&&!this.raidOn))for(let[n,s]of[...this.pts(yi,this.x,this.y,this.a),...this.pts(Wr,this.x,this.y,this.a)]){let r=Math.floor(n-this.sx);if(!(r<0||r>=15)&&s<e.y+(r>=9&&r<14?1.4:.05)&&s>-2)return this.hitShip()}}hitShip(){this.level.raid&&!this.fired?(this.rammed=!0,this.state="crashed",this.crash={reason:"You sank the pirate ship!",water:!1,x:this.x,y:this.y,vx:this.vx,vy:this.vy}):this.doCrash(this.level.raid?"Too late! The cannons had already fired.":"Rammed the pirate ship! Fly over it... or rather, stay away from it.")}simonInit(){let t=this.level.simon,e;do{e=[];for(let n=0;n<t.rounds;n++)e.push(t.platforms[Math.floor(Math.random()*t.platforms.length)].id)}while(new Set(e).size<2);return{seq:e,phase:"idle",round:1,t:0,inIdx:0,lit:null,v:0,key:""}}updateSimon(t){let e=this.level.simon,n=this.simon,s=1.45,r=1;if(n.phase==="idle")this.x>=e.screen.cx-e.near&&(n.phase="intro",n.t=0);else if(n.phase==="intro")n.t+=t,n.t>=1.6&&(n.phase="show",n.t=0);else if(n.phase==="show"){n.t+=t;let o=Math.floor(n.t/s);o>=n.round?(n.phase="input",n.inIdx=0,n.lit=null):n.lit=n.t-o*s<r?n.seq[o]:null}else n.phase==="ok"?(n.t+=t,n.t>=1.7&&(n.round++,n.phase="pause",n.t=0)):n.phase==="pause"&&(n.t+=t,n.t>=.7&&(n.phase="show",n.t=0));let a=n.phase+"|"+n.lit+"|"+n.round+"|"+n.inIdx;a!==n.key&&(n.key=a,n.v++)}checkSimon(){let t=this.level.simon,e=this.simon;if(!e||e.phase!=="input")return;let n=t.platforms.find(s=>this.x-.66>=s.x0-.05&&this.x+.66<=s.x1+.05);if(n){if(n.id!==e.seq[e.inIdx]){e.phase="fail",e.v++,this.doCrash("Simon didn't say that! Wrong platform.");return}e.inIdx++,e.v++,e.inIdx>=e.round&&(e.t=0,e.round>=t.rounds?(e.phase="done",this.state="won"):e.phase="ok")}}checkBounds(){if(this.state!=="flying")return;let t=this.level.bounds||{minX:-40,maxX:this.level.width+40,maxY:60};this.y>t.maxY?this.doCrash("Flew too high! The rocket left the safe airspace."):(this.x<t.minX||this.x>t.maxX)&&this.doCrash("Flew out of the map!")}sub(t,e){let n=this.x,s=this.y,r=this.a,a=((e.right?1:0)-(e.left?1:0))*zg,o=this.level.wobble;o&&(a+=o.k*Zo(this.a)+o.bias*Math.sin(this.time*o.freq)),this.w+=(a-this.w)*Math.min(1,t*10),this.a+=this.w*t;let l=e.up?kg*Gg(this.level,this.y):0;this.vx+=Math.sin(this.a)*l*t+Hg(this.level,this.y)*t,this.vy+=(Math.cos(this.a)*l-Uu+this.steamAccel(this.x,this.y))*t;let c=1-.08*t;this.vx*=c,this.vy*=c;let h=Math.hypot(this.vx,this.vy);h>22&&(this.vx*=22/h,this.vy*=22/h),this.x+=this.vx*t,this.y+=this.vy*t,this.level.grid?this.collideGrid(n,s,r):this.collide(n,s,r)}collide(t,e,n){let s=this.pts(yi,this.x,this.y,this.a),r=this.pts(yi,t,e,n),a=!1;for(let o=0;o<2;o++){let[l,c]=s[o],h=this.H(l);if(this.gateHit(l,c))return this.doCrash("Crashed into the gate!");{let d=this.C(l);if(d&&c>d)return this.doCrash(this.ceilReason())}if(h===0){if(c<0)return this.doCrash("Splashdown! The rocket fell into the water.",!0);continue}if(c<h)if(r[o][1]>=h-.001-this.R(l))a=!0;else{if(Math.abs(this.vx-this.V(l))>2.5)return this.doCrash("Crashed into the side of a block.");this.x=t,this.vx=this.V(l)}}for(let[o,l]of this.pts(Wr,this.x,this.y,this.a)){let c=this.H(o);if(this.gateHit(o,l))return this.doCrash("Crashed into the gate!");{let h=this.C(o);if(h&&l>h)return this.doCrash(this.ceilReason())}if(c===0){if(l<0)return this.doCrash("Splashdown! The rocket fell into the water.",!0);continue}if(l<c)return this.doCrash("The rocket body hit the ground. Land on the engine fins!")}if(this.level.hoop){for(let[o,l]of this.pts(Wg,this.x,this.y,this.a))if(this.hoopHit(o,l))return this.doCrash(l>this.level.hoop.rimY-.5?"Clank! The rocket hit the rim of the hoop.":"Tangled in the net! Come in from above and drop straight through the hoop.")}a&&this.touchdown()}collect(){let t=this.level.coins;for(let e=0;e<t.length;e++)!this.got[e]&&Math.hypot(t[e].x-this.x,t[e].y-this.y)<1.35&&(this.got[e]=!0,this.coinCount++,this.ev.push({t:"coin"}))}rollPads(){let t=this.level.gamble;if(!t)return null;let e=(this.level.fuelPads||[]).length;for(let n=0;n<200;n++){let s=Array.from({length:e},()=>Math.random()<.5);if(t.groups.every(r=>r.some(a=>s[a])&&r.some(a=>!s[a])))return s}return Array.from({length:e},(n,s)=>s%2===0)}fuelPadIndex(){return(this.level.fuelPads||[]).findIndex(t=>this.x-.66>=t.x0-.05&&this.x+.66<=t.x1+.05)}onFuelPad(){return(this.level.fuelPads||[]).some(t=>this.x-.66>=t.x0-.05&&this.x+.66<=t.x1+.05)}grounded0(){return this.state==="toppling"||this.state==="won"}updateGate(t){let e=this.level.gate;this.padOn=this.state==="landed"&&this.x>=e.pad.x0-.05&&this.x<=e.pad.x1+.05,this.lift=Math.max(0,Math.min(e.openH,this.lift+(this.padOn?e.openSpeed:-e.closeSpeed)*t))}gateHit(t,e){let n=this.level.gate;return!n||t<n.x0||t>=n.x1?!1:e>this.H(n.x0)+this.lift&&e<n.top+this.lift}collideGrid(t,e,n){let s=this.pts(yi,this.x,this.y,this.a),r=this.pts(yi,t,e,n),a=!1;for(let o=0;o<2;o++){let[l,c]=s[o];if(!this.S(l,c))continue;let h=Math.floor(c)+1;if(r[o][1]>=h-.001&&!this.S(l,h+.01))a=!0;else{if(Math.abs(this.vx)>2.5||this.vy>2.5)return this.doCrash("Crashed into the tunnel wall.");this.x=t,this.vx=0}}for(let[o,l]of this.pts(Wr,this.x,this.y,this.a))if(this.S(o,l))return this.doCrash("The rocket hit the tunnel wall. Stay in the middle!");a&&this.touchdownGrid()}touchdownGrid(){let t=this.angle();if(this.vy<=-Rc||Math.abs(this.vx)>=Cc)return this.doCrash("Too fast! Slow down before touchdown.");if(Math.abs(t)>=Pc)return this.doCrash("Lost balance! Land flat on both fins.");let e=r=>{let a=Math.floor(this.y-Vr+.3);for(;!this.S(r,a)&&a>0;)a--;for(;this.S(r,a+1);)a++;return a+1},n=e(this.x-.66),s=e(this.x+.66);if(n!==s)return this.doCrash("Lost balance! Land flat on both fins.");this.y=n+Vr,this.vx=0,this.vy=0,this.w=0,this.state="landed",this.checkGoal(n)}checkNearGoal(){if(this.state!=="flying"||!this.goalMoves.length||this.shiftTimer)return;let t=this.goal,e=t.y!==void 0?t.y:this.H(t.x0),n=this.y-Vr-e;this.vy<0&&n<2.5&&n>-.5&&this.x>t.x0-.5&&this.x<t.x1+.5&&(this.shiftTo=this.goalMoves.shift(),this.shiftTimer=.12)}checkGoal(t){let e=this.level.mover,n=e?{x0:this.goal.x0+this.off,x1:this.goal.x1+this.off}:this.goal;this.x-.66>=n.x0-.05&&this.x+.66<=n.x1+.05&&t===(n.y!==void 0?n.y:this.H(n.x0))&&(this.goalMoves.length&&!this.shiftTimer?(this.shiftTo=this.goalMoves.shift(),this.shiftTimer=.55):this.shiftTimer||(this.state="won"))}touchdown(){let t=this.angle(),e=this.level.landing||{};if(this.vy-this.VY(this.x)<=-(e.vy||Rc)||Math.abs(this.vx-(this.V(this.x-.66)||this.V(this.x+.66)))>=(e.vx||Cc))return this.doCrash("Too fast! Slow down before touchdown.");if(Math.abs(t)>=Pc)return this.startTopple(t>0?1:-1);let n=this.H(this.x-.66),s=this.H(this.x+.66);if(n!==s||n===0)return this.startTopple(n>s?-1:1,n>s?0:1);this.y=n+Vr,this.vx=0,this.vy=0,this.w=0,this.state="landed",this.checkGoal(n),this.checkSimon()}startTopple(t,e){let n=this.pts(yi,this.x,this.y,this.a);e===void 0&&(e=n[0][1]<n[1][1]?0:1);let[s]=n[e];this.pivot={wx:s,wy:Math.max(this.H(s),0),lx:yi[e][0],ly:yi[e][1]},this.state="toppling",this.vx=this.vy=0,this.w=t*.5,this.thrusting=!1}archInit(){return{step:0,cursor:this.level.architect.minX,weather:0,placed:{ship:null,wall:null,goal:null},upWas:!0,leftWas:!1,rightWas:!1,done:!1}}archStepName(){return this.level.architect.steps[this.arch.step]}archSnap(t){let e=this.level.architect,n=e.snap||2;return Math.round(t/n)*n}archSpan(t,e){let n=this.level.architect;return t==="ship"?[e,e+n.ship.w]:t==="wall"?[e,e+n.wall.w]:t==="goal"?[e,e+n.goal.islandW]:[e,e+1]}archOverlaps(t,e,n,s){return t<s&&n<e}archValid(t,e){let n=this.level.architect;if(e<n.minX||e>n.maxX)return!1;let[s,r]=this.archSpan(t,e);if(this.archOverlaps(s,r,0,24))return!1;let a=this.arch.placed;if(a.ship!=null){let[o,l]=this.archSpan("ship",a.ship);if(t!=="ship"&&this.archOverlaps(s,r,o-1,l+1))return!1}if(a.wall!=null){let[o,l]=this.archSpan("wall",a.wall);if(t!=="wall"&&this.archOverlaps(s,r,o-1,l+1))return!1}if(a.goal!=null){let[o,l]=this.archSpan("goal",a.goal);if(t!=="goal"&&this.archOverlaps(s,r,o-1,l+1))return!1}return!0}archCommit(t,e){let n=this.level.architect,s=this.level,r=s.width;if(t==="ship")this.arch.placed.ship=e,s.pirate={bx:e,y:n.ship.y,gravity:7,cannons:n.ship.cannons.map(a=>Ve({},a))},s.volleys=Ve({},n.volleys),this.sx=e,this.aim=s.pirate.cannons.map(()=>.3),this.nextAt=s.volleys.first,this.balls=[],this.shots=[],this.cT=0;else if(t==="wall"){this.arch.placed.wall=e;let a=n.wall.w,o=n.wall.h;s.tall?s.tall=s.tall.slice():s.tall=new Array(r).fill(0);for(let l=e;l<e+a&&l<r;l++)s.tall[l]=1,s.heights[l]=Math.max(s.heights[l]||0,o);s.tallK=s.tallK||[-2,1]}else if(t==="goal"){this.arch.placed.goal=e;let a=n.goal.islandW,o=n.goal.padW,l=n.goal.h,c=e+Math.floor((a-o)/2);for(let h=e;h<e+a&&h<r;h++){let d=h===e||h===e+a-1;s.heights[h]=d?Math.max(1,l-1):l}s.goal={x0:c,x1:c+o},this.goal={x0:c,x1:c+o},s.noGoal=!1}}archApplyWeather(t){let e=this.level.architect,n=this.level;delete n.night,delete n.storm,delete n.rain,delete n.wind,delete n.aurora,t==="night"?n.night=!0:t==="cloudy"?n.storm={period:1e9,warn:0}:t==="wind"&&(n.wind=Ve({},e.wind)),this.arch.done=!0,this.ev.push({t:"arch-ready",weather:t})}updateArchitect(t,e){let n=this.level.architect,s=this.arch;this.thrusting=!1,this.w=0,this.vx=0,this.vy=0,this.a+=(0-this.a)*Math.min(1,t*8),this.archPulse+=t;let r=n.steps[s.step];if(r==="weather")e.left&&!s.leftWas&&(s.weather=(s.weather+n.weathers.length-1)%n.weathers.length),e.right&&!s.rightWas&&(s.weather=(s.weather+1)%n.weathers.length);else{let a=n.snap||2;e.left&&!s.leftWas&&(s.cursor=this.archSnap(Math.max(n.minX,s.cursor-a))),e.right&&!s.rightWas&&(s.cursor=this.archSnap(Math.min(n.maxX,s.cursor+a)))}if(s.leftWas=!!e.left,s.rightWas=!!e.right,e.up&&!s.upWas)if(r==="weather")this.archApplyWeather(n.weathers[s.weather].id);else if(this.archValid(r,s.cursor)){if(this.archCommit(r,s.cursor),this.ev.push({t:"arch-place",kind:r,x:s.cursor}),s.step+=1,s.step<n.steps.length&&n.steps[s.step]!=="weather"){let a=r==="ship"?n.ship.w+4:r==="wall"?n.wall.w+4:4;s.cursor=this.archSnap(Math.min(n.maxX,s.cursor+a))}}else this.ev.push({t:"arch-invalid"});s.upWas=!!e.up}topple(t){this.thrusting=!1;let e=Math.sign(this.w)||1;this.w+=e*7*t,this.a+=this.w*t;let n=Math.sin(this.a),s=Math.cos(this.a),r=this.pivot;this.x=r.wx-(r.lx*s+r.ly*n),this.y=r.wy-(-r.lx*n+r.ly*s);for(let[a,o]of this.pts(Wr,this.x,this.y,this.a)){let l=this.H(a);if(o<l||l===0&&o<0)return this.doCrash("Tipped over! The top of the rocket hit the ground.",l===0)}Math.abs(this.a)>1.6&&this.doCrash("Tipped over! The top of the rocket hit the ground.")}doCrash(t,e=!1){this.level.fuel&&this.fuel<=0&&e&&(t="Out of fuel! The rocket dropped into the water. Refill on a blue pad."),this.level.theme==="kitchen"&&(e?t="Splat! The rocket fell off the plate.":/Flew too high/.test(t)&&(t="Bonk! The steam pushed the rocket into the kitchen ceiling."));let n=this.level.wall;n&&!e&&/side of a block|body hit the ground/.test(t)&&this.x>n.x0-2&&this.x<n.x1+2&&(t="Crashed into the wall! Turn the rocket sideways to fit through the hole."),this.state="crashed",this.crash={reason:t,water:e,x:this.x,y:Math.max(this.y,e?0:this.y),vx:this.vx,vy:this.vy}}};function Xg(i,t,e,n){let s=n[0]-e[0],r=n[1]-e[1],a=s*s+r*r,o=a?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/a)):0;return Math.hypot(i-(e[0]+s*o),t-(e[1]+r*o))}var Pe=(i,t)=>i+Math.random()*(t-i);function qg(i,t,e,n){let s=(c,h,d,u)=>({c:c%e,d:h,e:u,v:Math.max(12,Math.min(30,Math.sqrt(d*n/Math.sin(2*u)))),D:d}),r=[()=>{let c=Pe(26,56),h=Pe(.2,.32),d=Pe(.16,.24);return[0,1,2,3].map(u=>s(u,0,c+Pe(-2,2),h+u*d))},()=>{let c=Pe(14,24),h=Pe(8,13),d=Pe(.35,.6);return[0,1,2,3].map(u=>s(u,u*.32,c+u*h,d))},()=>{let c=Pe(46,58),h=Pe(8,13),d=Pe(.35,.6);return[0,1,2,3].map(u=>s(u,u*.32,c-u*h,d))},()=>[0,1,2].map(c=>s(c+1,c*.22,Pe(12,56),Pe(.95,1.2))),()=>[0,1,2].map(c=>s(c,c*.4,Pe(24,34),Pe(.12,.2))),()=>{let c=Pe(14,30),h=c+Pe(14,26);return[s(0,0,c,Pe(.3,.5)),s(2,0,c+Pe(3,6),Pe(.6,.8)),s(1,.9,h,Pe(.3,.5)),s(3,.9,h+Pe(3,6),Pe(.6,.8))]},()=>Array.from({length:5},(c,h)=>s(Math.floor(Pe(0,e)),Pe(0,1.4),Pe(12,58),Pe(.18,1.05)))],a,o,l;for(let c=0;c<30&&(a=Math.floor(Math.random()*r.length),!(a!==i&&(o=r[a](),l=o.reduce((h,d)=>h+d.D+20*d.e,0)/o.length,Math.abs(l-t)>=5)));c++);return o.sort((c,h)=>c.d-h.d),{pat:a,sig:l,shots:o}}var Ic=i=>{let t=Math.sin(i.a),e=Math.cos(i.a);return[[i.x-1.26*t,i.y-1.26*e],[i.x+1.36*t,i.y+1.36*e]]};function Yg(i,t,e,n){let s=[t[0]-i[0],t[1]-i[1]],r=[n[0]-e[0],n[1]-e[1]],a=[i[0]-e[0],i[1]-e[1]],o=s[0]*s[0]+s[1]*s[1],l=r[0]*r[0]+r[1]*r[1],c=r[0]*a[0]+r[1]*a[1],h=S=>Math.max(0,Math.min(1,S)),d=s[0]*a[0]+s[1]*a[1],u=s[0]*r[0]+s[1]*r[1],m=o*l-u*u,_=m>1e-9?h((u*c-d*l)/m):0,M=(u*_+c)/l;M<0?(M=0,_=h(-d/o)):M>1&&(M=1,_=h((u-d)/o));let p=i[0]+s[0]*_-(e[0]+r[0]*M),f=i[1]+s[1]*_-(e[1]+r[1]*M);return Math.hypot(p,f)}function Ou(i,t,e=.62){let[n,s]=Ic(i),[r,a]=Ic(t);return Yg(n,s,r,a)<e*2}var Jo=class{constructor(t,e=260){let n=new re(1,1,1);this.items=[];for(let s=0;s<e;s++){let r=new Ht(n,new He({color:16777215}));r.visible=!1,t.add(r),this.items.push({m:r,vx:0,vy:0,vz:0,life:0,max:1,size:.2,g:0,spin:0})}this.next=0,this.night=!1}emit(t,e,n,s,r,a,o,l,c,h=0){let d=this.items[this.next];this.next=(this.next+1)%this.items.length,d.m.position.set(t,e,n),d.m.material.color.set(c),d.m.visible=!0,d.m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),Object.assign(d,{vx:s,vy:r,vz:a,life:o,max:o,size:l,g:h,spin:(Math.random()-.5)*8})}exhaust(t){let e=-Math.sin(t.a),n=-Math.cos(t.a);for(let s=0;s<2;s++){let r=5+Math.random()*4,a=()=>(Math.random()-.5)*1.6;this.emit(t.x+e*1.5+a()*.15,t.y+n*1.5,a()*.15,e*r+t.vx*.4+a(),n*r+t.vy*.4+a(),a()*.6,.3+Math.random()*.25,.16+Math.random()*.14,Math.random()<.5?16747039:16767291)}!this.night&&Math.random()<.35&&this.emit(t.x+e*1.7,t.y+n*1.7,0,e*3+(Math.random()-.5),n*3,Math.random()-.5,.8,.28,10134445)}launch(t,e){let n=-Math.sin(t.a),s=-Math.cos(t.a),r=14+Math.round(e*26);for(let a=0;a<r;a++){let o=4+Math.random()*(6+e*10),l=()=>(Math.random()-.5)*3;this.emit(t.x+n*1.4,t.y+s*1.4,0,n*o+l(),s*o+l(),l()*.6,.35+Math.random()*.4,.16+Math.random()*.2,a%3===0?16777215:a%2?16747039:16767291)}}explode(t,e,n){let s=[15987699,14696506,5593958,3898336];for(let r=0;r<40;r++){let a=Math.random()*Math.PI*2,o=3+Math.random()*7;this.emit(t,e,0,Math.cos(a)*o,Math.sin(a)*o+3,(Math.random()-.5)*6,1.6+Math.random(),.2+Math.random()*.25,s[r%4],14)}for(let r=0;r<45;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*8;this.emit(t,e,0,Math.cos(a)*o,Math.sin(a)*o,(Math.random()-.5)*6,.5+Math.random()*.5,.25+Math.random()*.3,n?r%2?12576511:5220592:r%2?16742936:16767291,n?12:2)}}cannon(t,e,n){let s=-Math.cos(n),r=Math.sin(n);for(let a=0;a<12;a++){let o=3+Math.random()*6,l=()=>(Math.random()-.5)*2.5;this.emit(t,e,0,s*o+l(),r*o+l(),l()*.5,.25+Math.random()*.2,.16+Math.random()*.14,a%2?16767291:16747039)}for(let a=0;a<6;a++)this.emit(t+s*.3,e+r*.3,(Math.random()-.5)*.8,s*(1+Math.random()*2),r*(1+Math.random()*2)+.6,Math.random()-.5,.9+Math.random()*.4,.4+Math.random()*.3,9080729)}aimPuff(t,e){for(let n=0;n<2;n++)this.emit(t,e,0,Math.random()-.5,.6+Math.random(),(Math.random()-.5)*.5,.7,.3,12172999)}impact(t,e,n){for(let s=0;s<16;s++){let r=Math.random()*Math.PI,a=2+Math.random()*5;this.emit(t,e,0,Math.cos(r)*a,Math.sin(r)*a+2,(Math.random()-.5)*3,.5+Math.random()*.4,.18+Math.random()*.2,n?s%2?12576511:5220592:s%3===0?16756782:s%2?8344111:9080729,12)}}confetti(t,e){let n=[16735581,16767291,5227519,8315009,16777215];for(let s=0;s<70;s++)this.emit(t,e+1,0,(Math.random()-.5)*9,5+Math.random()*8,(Math.random()-.5)*6,1.6+Math.random(),.18,n[s%5],9)}clear(){for(let t of this.items)t.life=0,t.m.visible=!1}update(t){for(let e of this.items)if(!(e.life<=0)){if(e.life-=t,e.life<=0){e.m.visible=!1;continue}e.vy-=e.g*t,e.m.position.x+=e.vx*t,e.m.position.y+=e.vy*t,e.m.position.z+=e.vz*t,e.m.rotation.x+=e.spin*t,e.m.rotation.y+=e.spin*t,e.m.scale.setScalar(e.size*Math.max(.05,e.life/e.max))}}};var os=class{constructor(t,e,n=90){this.level=e,this.dir=e.wind.dir,this.group=new _e,t.add(this.group);let s=new re(1,.06,.06);this.items=[];for(let r=0;r<n;r++){let a=new Ht(s,new He({color:16777215,transparent:!0,opacity:.3,depthWrite:!1}));this.group.add(a),this.items.push({m:a,k:.8+Math.random()*.4,y:0,x:0})}this.cx=0,this.cy=6,this.items.forEach(r=>this.respawn(r,!0))}respawn(t,e){t.y=Math.max(1,this.cy+(Math.random()*2-1)*15),t.x=this.cx+(e?(Math.random()*2-1)*32:-this.dir*32),t.m.position.z=-3+Math.random()*7}update(t,e,n){this.cx=e,this.cy=n;for(let s of this.items){let r=Lc(this.level,s.y),a=Math.min(1,r/this.level.wind.a1);s.x+=this.dir*(2+r*4)*s.k*t,(Math.abs(s.x-e)>32||Math.abs(s.y-n)>16)&&this.respawn(s,!1),s.m.position.x=s.x,s.m.position.y=s.y,s.m.scale.x=.8+a*5*s.k,s.m.material.opacity=.08+a*.5}}dispose(t){t.remove(this.group);for(let e of this.items)e.m.material.dispose();this.items[0].m.geometry.dispose()}};var $o=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.on=!1,this.t=0,this.drops=[],this.dots=[],this.streaks=[],this.w=1,this.h=1,this.S=1,this.resize()}setOn(t){t!==this.on&&(this.on=t,this.cv.classList.toggle("hidden",!t),t?this.seed():this.ctx.clearRect(0,0,this.w,this.h))}resize(){this.w=this.cv.width=Math.max(2,Math.round(innerWidth*.6)),this.h=this.cv.height=Math.max(2,Math.round(innerHeight*.6)),this.on&&this.seed()}seed(){let{w:t,h:e}=this,n=Math.min(t,e)/360;this.u=n,this.drops=[],this.dots=[],this.streaks=[];for(let s=0;s<26;s++)this.drops.push(this.newDrop(Math.random()*e));for(let s=0;s<160;s++)this.dots.push(this.newDot(!0));for(let s=0;s<70;s++)this.streaks.push({x:Math.random()*t,y:Math.random()*e,l:(14+Math.random()*26)*n,v:(500+Math.random()*400)*n,a:.05+Math.random()*.08})}newDrop(t){let e=this.u,n=(5+Math.random()*9)*e;return{x:Math.random()*this.w,y:t,r:n,vy:0,wait:Math.random()*3,run:0,trail:[],sway:Math.random()*6}}newDot(t){let e=this.u;return{x:Math.random()*this.w,y:Math.random()*this.h,r:(1.2+Math.random()*2.4)*e,life:t?Math.random()*12:0,max:8+Math.random()*10}}update(t){if(!this.on||t<=0)return;let{w:e,h:n,u:s}=this;this.t+=t;for(let r=0;r<this.drops.length;r++){let a=this.drops[r];a.run>0?(a.run-=t,a.vy=Math.min(a.vy+260*s*t,(70+a.r*7)*s),a.x+=Math.sin(this.t*2+a.sway)*6*s*t,a.y+=a.vy*t,a.trail.push([a.x,a.y]),a.trail.length>28&&a.trail.shift(),a.run<=0&&(a.vy=0)):(a.wait-=t,a.vy=0,a.trail.length&&a.trail.shift(),a.wait<=0&&(a.run=.6+Math.random()*1.6,a.wait=1+Math.random()*4)),a.y-a.r>n&&(this.drops[r]=this.newDrop(-a.r-Math.random()*40*s))}for(let r=0;r<this.dots.length;r++){let a=this.dots[r];a.life+=t,a.life>a.max&&(this.dots[r]=this.newDot(!1))}for(let r of this.streaks)r.y+=r.v*t,r.x-=r.v*.12*t,r.y>n&&(r.y=-r.l,r.x=Math.random()*e+n*.1)}draw(t){if(!this.on)return;let e=this.ctx,{w:n,h:s,u:r}=this,a=t.width/n;e.clearRect(0,0,n,s),e.lineCap="round";for(let c of this.streaks)e.strokeStyle=`rgba(220,232,255,${c.a})`,e.lineWidth=Math.max(1,r*.9),e.beginPath(),e.moveTo(c.x,c.y),e.lineTo(c.x+c.l*.12,c.y+c.l),e.stroke();for(let c of this.dots){let h=Math.min(1,c.life/.6,(c.max-c.life)/2);e.globalAlpha=Math.max(0,h)*.9,e.fillStyle="rgba(20,30,48,0.35)",e.beginPath(),e.arc(c.x,c.y+c.r*.2,c.r,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.arc(c.x-c.r*.3,c.y-c.r*.35,c.r*.3,0,7),e.fill()}e.globalAlpha=1;for(let c of this.drops){if(c.trail.length>1){e.strokeStyle="rgba(210,225,245,0.16)",e.lineWidth=c.r*.5,e.beginPath(),e.moveTo(c.trail[0][0],c.trail[0][1]);for(let[m,_]of c.trail)e.lineTo(m,_);e.stroke()}let h=c.r,d=h*a*1.9;e.save(),e.beginPath(),e.ellipse(c.x,c.y,h*.86,h,0,0,7),e.clip(),e.translate(c.x,c.y),e.scale(-1,-1);try{e.drawImage(t,c.x*a-d,c.y*a-d,d*2,d*2,-h,-h,h*2,h*2)}catch(m){}e.restore();let u=e.createRadialGradient(c.x-h*.25,c.y-h*.3,h*.1,c.x,c.y,h);u.addColorStop(0,"rgba(255,255,255,0.18)"),u.addColorStop(.7,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(10,20,40,0.5)"),e.fillStyle=u,e.beginPath(),e.ellipse(c.x,c.y,h*.86,h,0,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.beginPath(),e.arc(c.x-h*.3,c.y-h*.4,h*.18,0,7),e.fill()}for(let[c,h]of[[0,s],[n,s],[0,0],[n,0]]){let d=e.createRadialGradient(c,h,0,c,h,Math.min(n,s)*.55);d.addColorStop(0,"rgba(225,235,248,0.28)"),d.addColorStop(1,"rgba(225,235,248,0)"),e.fillStyle=d,e.fillRect(0,0,n,s)}let o=Math.max(6,r*14),l=o*1.8;e.fillStyle="#2b2118",e.fillRect(0,0,n,o),e.fillRect(0,0,o,s),e.fillRect(n-o,0,o,s),e.fillRect(0,s-l,n,l),e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(o,o,n-o*2,2),e.fillRect(o,o,2,s-o-l),e.fillStyle="#3d2f22",e.fillRect(0,s-l,n,o*.45)}};var Zg="assets/audio/thrust.mp3",Jg="assets/audio/explosion.mp3";var Ko=class{constructor(){this.ctx=null,this.buf={},this.raw={},this.want=!1,this.thrust=null,this._fetch("thrust",Zg),this._fetch("explosion",Jg);let t=()=>this.unlock();for(let e of["pointerdown","keydown","touchend"])addEventListener(e,t,{passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}_fetch(t,e){this.raw[t]=fetch(e).then(n=>n.arrayBuffer()).catch(()=>null)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;for(let e of Object.keys(this.raw))this.raw[e].then(n=>n&&new Promise((s,r)=>this.ctx.decodeAudioData(n,s,r))).then(n=>{n&&(this.buf[e]=n)}).catch(()=>{})}this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume(),this.rainWant&&!this.rain&&this._startRain()}setThrust(t){this.want=t,!(!this.ctx||!this.buf.thrust)&&(t&&!this.thrust?this._startThrust():!t&&this.thrust?this._stopThrust():t&&this.thrust&&this._keepScheduled())}_segment(t,e,n){let s=this.ctx,r=this.buf.thrust,a=this.thrust,o=s.createBufferSource(),l=s.createGain();o.buffer=r,o.connect(l),l.connect(a.master);let c=r.duration-e,h={src:o,gain:l,start:t,end:t+c};if(n){let d=new Float32Array(32).map((u,m)=>Math.sin(m/31*Math.PI/2));l.gain.setValueAtTime(0,t),l.gain.setValueCurveAtTime(d,t,.45)}return o.start(t,e),a.segs.push(h),h}_fadeOutSeg(t){let e=new Float32Array(32).map((n,s)=>Math.cos(s/31*Math.PI/2));t.gain.gain.setValueCurveAtTime(e,t.end-.45,.45)}_startThrust(){let t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.6,e+.02),n.connect(t.destination),this.thrust={master:n,segs:[]};let s=this._segment(e+.005,0,!1);this._queueNext(s)}_queueNext(t){let e=t.end-.45;return this._fadeOutSeg(t),this._segment(e,1,!0)}_keepScheduled(){let t=this.thrust,e=this.ctx.currentTime;t.segs=t.segs.filter(s=>s.end>e);let n=t.segs[t.segs.length-1];n&&n.start<=e&&this._queueNext(n)}_stopThrust(){let t=this.thrust,e=this.ctx,n=e.currentTime;this.thrust=null,t.master.gain.cancelScheduledValues(n),t.master.gain.setValueAtTime(t.master.gain.value,n),t.master.gain.linearRampToValueAtTime(0,n+.12);for(let s of t.segs)try{s.src.stop(n+.15)}catch(r){}setTimeout(()=>{try{t.master.disconnect()}catch(s){}},300)}_noise(){let t=this.ctx;if(!this.noise){let e=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.noise=e}return this.noise}setRain(t){this.rainWant=t,this.ctx&&(t&&!this.rain?this._startRain():!t&&this.rain&&this._stopRain())}_startRain(){let t=this.ctx,e=t.currentTime,n=t.createGain(),s=[];n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.5,e+1.5),n.connect(t.destination);let r=(c,h,d)=>{let u=t.createBufferSource(),m=t.createBiquadFilter(),_=t.createBiquadFilter(),M=t.createGain();return u.buffer=this._noise(),u.loop=!0,m.type="highpass",m.frequency.value=c,_.type="lowpass",_.frequency.value=h,M.gain.value=d,u.connect(m),m.connect(_),_.connect(M),M.connect(n),u.start(e,Math.random()*3),s.push(u),M};r(900,6500,.16);let a=r(300,2200,.1),o=t.createOscillator(),l=t.createGain();o.frequency.value=.17,l.gain.value=.05,o.connect(l),l.connect(a.gain),o.start(e),s.push(o),this.rain={master:n,parts:s}}_stopRain(){let t=this.rain,e=this.ctx,n=e.currentTime;this.rain=null,t.master.gain.cancelScheduledValues(n),t.master.gain.setValueAtTime(t.master.gain.value,n),t.master.gain.linearRampToValueAtTime(1e-4,n+.6);for(let s of t.parts)try{s.stop(n+.7)}catch(r){}setTimeout(()=>{try{t.master.disconnect()}catch(s){}},900)}thunder(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;if(!this.noise){let s=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.noise=s}let n=(s,r,a,o,l,c,h)=>{let d=t.createBufferSource(),u=t.createBiquadFilter(),m=t.createGain(),_=e+h;d.buffer=this.noise,u.type=s,u.frequency.setValueAtTime(r,_),u.frequency.exponentialRampToValueAtTime(a,_+c),m.gain.setValueAtTime(1e-4,_),m.gain.exponentialRampToValueAtTime(o,_+l),m.gain.exponentialRampToValueAtTime(1e-4,_+c),d.connect(u),u.connect(m),m.connect(t.destination),d.start(_,Math.random()*.5),d.stop(_+c+.1)};n("highpass",3e3,500,.8,.004,.4,0),n("lowpass",1100,70,1,.04,2.8,.06),n("lowpass",420,45,.85,.45,2.6,.55)}boom(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;if(!this.noise){let l=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),c=l.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1;this.noise=l}let n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(150,e),n.frequency.exponentialRampToValueAtTime(38,e+.28),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.9,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+.34),n.connect(s),s.connect(t.destination),n.start(e),n.stop(e+.4);let r=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(1600,e),a.frequency.exponentialRampToValueAtTime(120,e+.4),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.7,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+.45),r.connect(a),a.connect(o),o.connect(t.destination),r.start(e,Math.random()*.5),r.stop(e+.5)}coin(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;[[988,0],[1319,.07]].forEach(([n,s])=>{let r=t.createOscillator(),a=t.createGain();r.type="square",r.frequency.setValueAtTime(n,e+s),a.gain.setValueAtTime(1e-4,e+s),a.gain.exponentialRampToValueAtTime(.16,e+s+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+s+(s?.22:.08)),r.connect(a),a.connect(t.destination),r.start(e+s),r.stop(e+s+.25)})}alarm(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;for(let n=0;n<3;n++){let s=t.createOscillator(),r=t.createGain(),a=e+n*.22;s.type="square",s.frequency.setValueAtTime(n%2?520:740,a),r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.18,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.18),s.connect(r),r.connect(t.destination),s.start(a),s.stop(a+.2)}}explode(){if(!this.ctx||!this.buf.explosion)return;let t=this.ctx.createBufferSource(),e=this.ctx.createGain();t.buffer=this.buf.explosion,e.gain.value=.9,t.connect(e),e.connect(this.ctx.destination),t.start()}};var ku=["Mission Failed!","I wasn't expecting that. ","Is this even possible?","You can do it!","Don't worry.","You tried atleast.","Don't Try this at home!","Just don't use physics here!","No Goddd Please, Noo!","Complete it, ASAP!","chill aliens are not visiting us!","now that's the problem!","this was not physics fault!","39+71 is not equal 100","Checkmate!","You died, Respawn?","Try something Else!",";(","Aura negative.","Stop wasting the fuel!","Please say it's AI.","It's a small mistake. The mistake:","Do we need to replace this level?","Another loss \u{1F940}","When you don't buy a subscription to that app.","Gravity: +1, You: 0","The ground came out of nowhere.","Houston, we have a problem.","That wasn't a landing, that was a delivery.","Skill issue? Maybe. Physics issue? Definitely.","Rocket insurance expired yesterday.","The first rocket landing was done in 2015. People before that:","Accuracy: 0%, Confidence: 100%","Bro tried.","Hold on, let me blame the wind.","Task failed successfully.","Even the fish felt that.","Next time, try braking before the ground.","Bro, that was the expensive one.","GG (Good Glitch)","Ctrl+Z doesn't work on rockets. \u{1F62D}\u270C\uFE0F","Loading second attempt\u2026 99%","POV: you pressed the wrong button. \u{1F940}","Yooo, why did that rocket crash in particle form?","Don't worry, I'm just taking a loan for another rocket.","The pad was RIGHT THERE.","Error 404: Landing not found.","This is why AI can't surpass us!"],zu=["Winning arc be like.","Aura: 1000+","Is this the power of the god?","Tung tung tung Sahur!","Correct.","Wait, tomorrow is my exam!","Energy drink effect:","Motivational contents:","You are incredible."," My levels are many, my equals are none!","How?","Done.","777","Great!","When you buy a subscription to that app:","Life then:","yOOO!!!","Smooth like butter.","Space agencies are calling.","Pilot license: approved.","Touchdown! Chef's kiss.","Easy. (It wasn't.)","One small step for me\u2026","That's what I call a soft landing.","Rocket scientist unlocked.","Gravity lost this round.","Main character energy.","Waiting for season 2","Is it a bird? Is it a plane? No, it's a flex. \u{1F525}","Landing so good it deserves a replay. \u{1F480}\u{1F525}","W landing.","Score 100/100 or land a rocket. Bro, next day \u{1F62D}:"],Bu=new Map;function Hu(i){let t;do t=Math.floor(Math.random()*i.length);while(i.length>1&&Bu.get(i)===t);return Bu.set(i,t),i[t].trim()}var Ot=i=>document.getElementById(i),Gu={menu:Ot("menu"),levels:Ot("levels"),result:Ot("result"),pause:Ot("pause")},Si={completed:[],best:{}};try{Si=Object.assign(Si,JSON.parse(localStorage.getItem("ltr_progress")||"{}"))}catch(i){}var $g=()=>{try{localStorage.setItem("ltr_progress",JSON.stringify(Si))}catch(i){}},ri=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover: hover)").matches;function sl(){document.body.classList.toggle("touch",ri);let i=innerHeight>innerWidth;typeof at<"u"&&at&&at.howto?Ot("howto").innerHTML=ri?at.howto.touch:at.howto.desktop:Ot("howto").innerHTML=ri?"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Land on the black &amp; white block"+(i?"<br>Turn your phone sideways (landscape) for the best view":""):"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Land on the black &amp; white block",ri||Ot("touch").classList.add("hidden")}addEventListener("touchstart",()=>{ri||(ri=!0,sl())},{once:!0,passive:!0});addEventListener("contextmenu",i=>i.preventDefault());var An=new Go({canvas:Ot("c"),antialias:!0});An.setPixelRatio(Math.min(devicePixelRatio,innerWidth>1600?1:2));An.shadowMap.enabled=!0;An.shadowMap.type=es;var ye=new mr;ye.fog=new pr(Yo,80,320);var Ie=new fn(45,1,.1,1500),Xr=new Tr(16777215,8035520,1.5);ye.add(Xr);var Bn=new Pr(16773334,2.4);Bn.castShadow=!0;Bn.shadow.mapSize.set(1024,1024);Object.assign(Bn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:90});Bn.shadow.bias=-5e-4;Bn.shadow.normalBias=.03;ye.add(Bn,Bn.target);var us=Du(ye),wi=new $o(Ot("rain")),Js=new Rr(16751164,0,26,2);Js.position.set(0,0,2);ye.add(Js);var Yu=!1,jo=0,Mi=0,cs=null,Nc=1.5,hs=-1,el=0,Vu=0;function qr(i,t,e,n){Yu=i,Xe.night=i,t=!!t&&!i,e=!!e&&!i,n=!!n&&!i,Nc=i?.008:t?.8:e?.95:n?1:1.5,Xr.intensity=Nc,Xr.color.setHex(e?9429967:16777215),Xr.groundColor.setHex(e?4865434:8035520),Bn.visible=!i,Bn.intensity=t?.9:e?.55:n?1.1:2.4,Bn.color.setHex(e?11123967:n?14542320:16773334),us.setNight(i),us.setStorm(t),us.setAurora(e),us.setRain(n),ye.fog.color.setHex(i?197898:t?5857390:e?928831:n?8687003:Yo),ye.fog.near=i?25:t||n?55:80,ye.fog.far=i?130:t?260:n?240:320,jo=0,Mi=0,cs=null,Js.intensity=0,hs=-1,el=0,Fc(0)}function Fc(i){i===0&&Vu===0||(Vu=i,Xr.intensity=Nc+i*4,ee&&ee.setFlash(i),us.setFlash(i),i>0&&ye.fog.color.copy(us.horizon),Ot("stormFlash").style.opacity=(i*.55).toFixed(3))}var Xe=new Jo(ye),On=new Ko,Kt="menu",Wi=0,at,ee,Z,fs,Qo,Fe=null,ie=null,Yn=null,tl=!1,Oc=!1,Yr=1,Je=null,Zn=null,Ti={left:!1,right:!1,up:!1},ps={left:!1,right:!1,up:!1},Jn=new G,uv=new G,nl=!1,vi=0,ds=0,bi=null,ls=-1;function Ei(i){for(let e in Gu)Gu[e].classList.toggle("hidden",e!==i);let t=i==="menu"||i==="game";Ot("howto").classList.toggle("hidden",!t),Ot("levelTag").classList.toggle("hidden",!t),i!=="game"&&Ot("intro").classList.add("hidden"),Ot("btnPause").classList.toggle("hidden",i!=="game"),Ot("btnResume").classList.toggle("hidden",i!=="pause")}function Wu(){ee&&(ye.remove(ee.group),ee.dispose()),ee=qo(at),ye.add(ee.group),at.wind?(Fe&&(Fe.dispose(ye),Fe=null),Fe=new os(ye,at)):Fe&&(Fe.dispose(ye),Fe=null),qr(!!at.night,!!at.storm,!!at.aurora,!!at.rain),document.body.classList.toggle("rainy",!!at.rain),wi.setOn(!!at.rain)}var Zs=null;function Kg(){if(!Z||!Z.arch||Z.arch.done||!at.architect){Zs!==null&&(Zs=null);return}if(at.architect.steps[Z.arch.step]!=="weather"){Zs!==null&&(Zs=null,qr(!!at.night,!!at.storm,!!at.aurora,!!at.rain),Fe&&(Fe.dispose(ye),Fe=null),at.wind&&(Fe=new os(ye,at)));return}let t=at.architect.weathers[Z.arch.weather].id;if(Zs===t)return;Zs=t;let e=t==="night",n=t==="cloudy",s=t==="wind";qr(e,n,!1,!1),Fe&&(Fe.dispose(ye),Fe=null),s&&(Fe=new os(ye,{wind:at.architect.wind}))}function Qg(){if(!at.architect||!Z||!Z.arch||Z.arch.done)return null;let i=at.architect,t=i.steps[Z.arch.step],e={ship:"cannon ship",wall:"wall pillar",goal:"winning pad island",weather:"weather"};if(t==="weather"){let r=i.weathers[Z.arch.weather];return{desktop:`\u2190 \u2192 change weather (${r.label}) &nbsp;\xB7&nbsp; \u2191 start the flight`,touch:`\u25C0 \u25B6 change weather (${r.label}) &nbsp;\xB7&nbsp; Hold to start`}}let s=Z.archValid(t,Z.arch.cursor)?"\u2191 to place":"\u2191 blocked \u2014 move clear of other pieces";return{desktop:`\u2190 \u2192 move the ${e[t]} &nbsp;\xB7&nbsp; ${s}`,touch:`\u25C0 \u25B6 move the ${e[t]} &nbsp;\xB7&nbsp; ${s}`}}function Bc(i){Wi=i,at=JSON.parse(JSON.stringify(Fn[i])),Fn[i].camera&&Fn[i].camera.roll===Math.PI&&(at.camera.roll=Math.PI),ee&&(ye.remove(ee.group),ee.dispose()),ee=qo(at),ye.add(ee.group),Ie.fov=at.camera.fov,Ie.updateProjectionMatrix(),qr(!!at.night,!!at.storm,!!at.aurora,!!at.rain),sl(),ju(),document.body.classList.toggle("rainy",!!at.rain),wi.setOn(!!at.rain),Fe&&(Fe.dispose(ye),Fe=null),at.wind&&(Fe=new os(ye,at)),Xe.clear(),rl(),Ot("levelTag").textContent="Level "+at.id+" \xB7 "+at.name}function rl(){if(Fn[Wi].architect&&(at=JSON.parse(JSON.stringify(Fn[Wi])),Fn[Wi].camera&&Fn[Wi].camera.roll===Math.PI&&(at.camera.roll=Math.PI),ee&&(ye.remove(ee.group),ee.dispose()),ee=qo(at),ye.add(ee.group),qr(!!at.night,!!at.storm,!!at.aurora,!!at.rain),document.body.classList.toggle("rainy",!!at.rain),wi.setOn(!!at.rain),Fe&&(Fe.dispose(ye),Fe=null)),Z=new Ys(at),nl=!!at.blind,fs&&(fs.group.visible=!0,fs.sync(Z,0)),at.mirror){let i=at.mirror.axis,t=at.start;Je=new Ys(yn(Ve({},at),{start:{x0:2*i-t.x1,x1:2*i-t.x0},goal:{x0:-999,x1:-998}})),Zn&&(Zn.group.visible=!0,Zn.sync(Je,0))}else Je=null,Zn&&(Zn.group.visible=!1);at.twin?(ie=new Ys(yn(Ve({},at),{start:at.twin.start,goal:at.twin.goal})),Yn&&(Yn.group.visible=!0,Yn.sync(ie,0))):(ie=null,Yn&&(Yn.group.visible=!1)),tl=!1,Oc=!1,Yr=1,Xe.clear(),ds=0,hs=-1,el=0,Fc(0),ee&&ee.resetGoal&&ee.resetGoal(),e1()}function Zu(){let i=at.camera.offset,t=Math.max(1,1.5-Ie.aspect*.5+(Ie.aspect<1?(1-Ie.aspect)*.8:0));return new G(i[0]*t,i[1]*t,i[2]*t)}function jg(){let i=at.camera.fixed,t=Math.tan(Ie.fov*Math.PI/360);return Math.max(i.halfW/(t*Ie.aspect),i.halfH/t)}var Ju=()=>at.camera.fixed?new G(0,0,jg()):Zu().multiplyScalar(Yr);function $u(){if(Z&&Z.arch&&!Z.arch.done)return 1.55;if(!ie)return 1;let i=Zu().length()*Math.tan(Ie.fov*Math.PI/360)*Ie.aspect;return Math.max(1,(Math.abs(Z.x-ie.x)/2+9)/(i*.9))}var t1=()=>!!Je&&Je.state!=="crashed";function Ku(){if(at.camera.fixed)return new G(at.camera.fixed.cx,at.camera.fixed.cy,0);if(Z&&Z.arch&&!Z.arch.done){let i=at.architect,t=i.steps[Z.arch.step];if(t==="weather"){let n=[Z.x,i.minX,i.maxX];Z.arch.placed.ship!=null&&n.push(Z.arch.placed.ship+i.ship.w/2),Z.arch.placed.goal!=null&&n.push(Z.arch.placed.goal+i.goal.islandW/2);let s=n.reduce((r,a)=>r+a,0)/n.length;return new G(s,9,0)}let e=Z.arch.cursor;return t==="ship"?e+=i.ship.w/2:t==="wall"?e+=i.wall.w/2:t==="goal"&&(e+=i.goal.islandW/2),new G(e,t==="wall"?10:7,0)}if(ie)return new G((Z.x+ie.x)/2+1.5,Math.max(Z.y,ie.y,4)+1,0);if(nl)return new G(at.blind.camX,5,0);if(t1()){let i=Ju(),t=Math.hypot(i.x,i.y,i.z)*Math.tan(Ie.fov*Math.PI/360)*Ie.aspect*.95,e=Math.max(Z.x-t,Math.min(Z.x+t,at.mirror.axis));return new G(e,Math.max(Z.y,Je.y,4)+1,0)}return new G(Z.x+1.5,Math.max(Z.y,4)+1,0)}function Qu(i){if(Kt==="menu"||Kt==="levels"){let s=new G(at.blind?at.blind.camX:(at.start.x0+at.start.x1)/2+3,4.5,0),r=Math.sin(vi*.25)*.55;Ie.position.set(s.x+Math.sin(r)*19,s.y+6,Math.cos(r)*19),Ie.up.set(0,1,0),Ie.lookAt(s.x-(Ie.aspect>1?5:0),s.y,0);return}let t=Ku(),e=i?1-Math.exp(-4*i):1;Yr+=($u()-Yr)*e,Jn.lerp(t,e),Ie.position.copy(Jn).add(Ju());let n=at.camera.roll||0;Ie.up.set(Math.sin(n),Math.cos(n),0),Ie.lookAt(Jn)}function e1(){Yr=$u(),Jn.copy(Ku()),Qu(0)}var Xu=An.getPixelRatio();function ju(){let i=!!(at&&at.retro);An.setPixelRatio(i?Math.min(Xu,288/innerHeight):Xu),An.domElement.style.imageRendering=i?"pixelated":"",An.setSize(innerWidth,innerHeight,!1)}function td(){let i=innerWidth,t=innerHeight;ju(),Ie.aspect=i/t,Ie.updateProjectionMatrix(),sl(),wi.resize()}addEventListener("resize",td);function ed(){Kt="menu",rl(),Ei("menu"),Ot("touch").classList.add("hidden")}function ms(){rl(),Kt="playing",Ei("game"),Ot("introLevel").textContent="Level "+at.id,Ot("introTag").textContent=at.tagline||"";let i=Ot("intro");i.classList.remove("hidden"),i.style.animation="none",i.offsetWidth,i.style.animation="",ri&&Ot("touch").classList.remove("hidden")}function nd(){let i=Ot("grid");i.innerHTML="";let t=Math.max(6,...Fn.map(s=>s.id)),e=t>6?4:3,n=Math.ceil(t/e)*e;i.style.gridTemplateColumns=`repeat(${e}, 130px)`;for(let s=1;s<=n;s++){let r=Fn.findIndex(l=>l.id===s),a=Fn[r],o=document.createElement("button");if(o.className="card"+(a?"":" locked")+(a&&r===Wi?" selected":""),a){let l=Si.completed.includes(a.id);o.innerHTML=`<b>${a.id}</b><span>${a.name}</span><i>${l?"\u2605 Cleared":"Ready"}</i>`,o.onclick=()=>{Bc(r),Kt="menu",Ei("menu")}}else o.innerHTML=`<b>${s}</b><span>Coming soon</span><i>\u{1F512}</i>`,o.disabled=!0;i.appendChild(o)}}function id(){Kt==="playing"&&(Kt="paused",ps.up=!1,Zr=null,Ei("pause"),Ot("touch").classList.add("hidden"))}function Uc(){Kt==="paused"&&(Kt="playing",Ei("game"),ri&&Ot("touch").classList.remove("hidden"))}Ot("btnPause").onclick=id;Ot("btnResume").onclick=Uc;Ot("btnPauseRetry").onclick=ms;Ot("btnPauseMenu").onclick=ed;Ot("btnPlay").onclick=ms;Ot("btnLevels").onclick=()=>{nd(),Kt="levels",Ei("levels")};Ot("btnBack").onclick=ed;Ot("btnRetry").onclick=()=>{ms()};Ot("btnNext").onclick=()=>{Bc(Wi+1),ms()};Ot("btnResultLevels").onclick=()=>{nd(),Kt="levels",rl(),Ei("levels")};function n1(i,t){Kt="result",ds=0;let e=Ot("polaroidCap");if(e.textContent=i?"Perfect Victory!":at.blind?"WHERE IS THE ROCKET!!?":"Mission failed!",e.className=i?"win":"lose",Ot("polaroid").classList.toggle("hidden",!bi),bi){Ot("polaroidImg").src=bi;let a=Ot("polaroid");a.style.animation="none",a.offsetWidth,a.style.animation=""}let n=Hu(i?zu:ku);Ot("polaroidLine").textContent=n;let s=Ot("resLine");s.textContent=n,s.classList.toggle("hidden",!!bi),s.style.animation="none",s.offsetWidth,s.style.animation="";{let a=Ot("coinsWon"),o=i&&!!at.coins;a.classList.toggle("hidden",!o),o&&(a.textContent="\u{1FA99} Coins collected: "+Z.coinCount+" / "+at.coins.length)}let r=i&&!!Fn[Wi+1];Ot("btnNext").classList.toggle("hidden",!r),Ot("btnRetry").textContent="Retry",Ot("btnResultLevels").classList.toggle("hidden",i&&r),Ei("result"),Ot("touch").classList.add("hidden")}function i1(){let i=!!at.blind&&Z.state==="crashed";i&&(Xe.clear(),An.render(ye,Ie));let t=An.domElement,e=i?{x:Jn.x,y:Jn.y}:Z.crash||{x:Z.x,y:Z.y},n=new G(e.x,Math.max(e.y,.5),0).project(Ie),s=Math.min(t.width,t.height)*.8,r=(n.x*.5+.5)*t.width-s/2,a=(-n.y*.5+.5)*t.height-s/2;r=Math.max(0,Math.min(t.width-s,r)),a=Math.max(0,Math.min(t.height-s,a));let o=document.createElement("canvas");o.width=o.height=480;let l=o.getContext("2d");if(l.drawImage(t,r,a,s,s,0,0,480,480),at.rain&&wi.on){let h=wi.cv.width/t.width;l.drawImage(wi.cv,r*h,a*h,s*h,s*h,0,0,480,480)}try{bi=o.toDataURL("image/jpeg",.9)}catch(h){bi=null}let c=Ot("flash");c.classList.remove("hidden"),c.style.animation="none",c.offsetWidth,c.style.animation="",setTimeout(()=>c.classList.add("hidden"),400)}var Zr=null;function s1(i){let t=An.domElement.getBoundingClientRect();return[Z,ie].some(e=>{if(!e)return!1;let n=new G(e.x,e.y,0).project(Ie),s=t.left+(n.x*.5+.5)*t.width,r=t.top+(-n.y*.5+.5)*t.height;return Math.hypot(i.clientX-s,i.clientY-r)<Math.max(70,t.height*.14)})}An.domElement.addEventListener("pointerdown",i=>{Kt!=="playing"||Zr!==null||i.pointerType==="mouse"&&!ri&&!s1(i)||(Zr=i.pointerId,ps.up=!0,i.preventDefault())});var sd=i=>{i.pointerId===Zr&&(Zr=null,ps.up=!1)};addEventListener("pointerup",sd);addEventListener("pointercancel",sd);var il={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up"},r1={37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",13:"Enter",27:"Escape",461:"Escape",10009:"Escape",65:"KeyA",68:"KeyD",87:"KeyW",32:"Space",82:"KeyR"},rd=i=>i.code||r1[i.keyCode]||"";addEventListener("keydown",i=>{let t=rd(i);if(il[t]&&(Ti[il[t]]=!0,Kt==="playing"&&i.preventDefault()),t==="KeyR"&&(Kt==="playing"||Kt==="result"||Kt==="paused")&&ms(),t==="Enter")if(Kt==="result"){let e=Ot("btnNext");(e.classList.contains("hidden")?Ot("btnRetry"):e).click()}else Kt==="menu"?ms():Kt==="paused"&&Uc();t==="Escape"&&(Kt==="playing"?id():Kt==="paused"&&Uc())});addEventListener("keyup",i=>{let t=rd(i);il[t]&&(Ti[il[t]]=!1)});addEventListener("blur",()=>{Ti.left=Ti.right=Ti.up=!1});for(let i of document.querySelectorAll("#touch button")){let t=i.dataset.k,e=n=>s=>{s.preventDefault(),ps[t]=n,i.classList.toggle("down",n)};i.addEventListener("pointerdown",e(!0)),i.addEventListener("pointerup",e(!1)),i.addEventListener("pointerleave",e(!1)),i.addEventListener("pointercancel",e(!1))}function Dc(){Oc=!0,Xe.confetti(Z.x,Z.y),Mi=1.6,cs=[Z.x,Z.y+1],ds=1.1,bi=null,ls=.45;let i=ie?Math.max(Z.time,ie.time):Z.time;Z.pending=["win",`Landed in ${i.toFixed(1)} seconds.`],Si.completed.includes(at.id)||Si.completed.push(at.id),(!Si.best[at.id]||i<Si.best[at.id])&&(Si.best[at.id]=i),$g()}var qu=performance.now();function ad(i){let t=Math.min(.033,(i-qu)/1e3);if(qu=i,Kt==="paused"&&(t=0),vi+=t,Kt==="playing"||Kt==="result"){let e=Z.state,n={left:Ti.left||ps.left,right:Ti.right||ps.right,up:Ti.up||ps.up};if(Z.update(t,n),Z.ev.length){for(let o of Z.ev.splice(0))if(o.t==="fire")On.boom(),Xe.cannon(o.x,o.y,o.e);else if(o.t==="aim")Xe.aimPuff(o.x,o.y);else if(o.t==="impact")Xe.impact(o.x,o.y,o.water);else if(o.t==="alarm")On.alarm();else if(o.t==="coin")On.coin();else if(o.t==="arch-place")On.coin(),Wu();else if(o.t!=="arch-invalid"){if(o.t==="arch-ready"){Wu(),sl(),Ot("introLevel").textContent="Level "+at.id,Ot("introTag").textContent="Fly and land on the pad!";let l=Ot("intro");l.classList.remove("hidden"),l.style.animation="none",l.offsetWidth,l.style.animation=""}}}for(let o of Z.balls)Math.random()<.5&&Xe.emit(o.x,o.y,0,0,.3,0,.35,.2,9080729);if(Z.toast&&Z.toast.hit&&Math.random()<.55){let o=at.toast,l=Z.toast.hit.x,c=Math.max(0,Math.min(Z.toast.heat.length-1,Math.floor(l-o.x0)));Xe.emit(l+(Math.random()-.5)*.9,o.top+.3,(Math.random()-.5)*1.6,(Math.random()-.5)*.6,1.3+Math.random(),0,.8,.22+Math.random()*.16,Z.toast.heat[c]>.75?2763306:15263976)}let s=ie?ie.state:"";ie&&ie.update(t,n),Je&&Je.state!=="crashed"&&(Je.update(t,{left:n.right,right:n.left,up:n.up}),Je.thrusting&&Je.state==="flying"&&Xe.exhaust(Je),Kt==="playing"&&(Z.state==="flying"||Z.state==="toppling")&&Ou(Z,Je)&&(Je.doCrash("Hit the player."),Z.doCrash("Smashed into your own reflection!")),Je.state==="crashed"&&(Zn.group.visible=!1,On.explode(),Xe.explode(Je.crash.x,Je.crash.y,Je.crash.water))),at.storm&&Z.strikes!==el&&(el=Z.strikes,hs=0,On.thunder(),ee.strike(Z.x)),Z.shifted&&(ee.moveGoal(Z.shifted.to),Z.shifted=null);let r=Z.thrusting&&Z.state==="flying";e==="ready"&&Z.state==="flying"&&at.sling&&Xe.launch(Z,(Math.hypot(Z.vx,Z.vy)-at.sling.vMin)/(at.sling.vMax-at.sling.vMin));let a=!!ie&&ie.thrusting&&ie.state==="flying";if(On.setThrust(Kt==="playing"&&(r||a||Z.charging)),r&&Xe.exhaust(Z),a&&Xe.exhaust(ie),Kt==="playing"&&e!==Z.state&&(Z.state==="crashed"?(fs.group.visible=!1,On.explode(),Xe.explode(Z.crash.x,Z.crash.y,Z.crash.water),Mi=.9,cs=[Z.crash.x,Math.max(Z.crash.y,1)],ds=.45,bi=null,ls=.3,Z.pending=["crash",Z.crash.reason],Z.rammed&&(On.explode(),Xe.explode(Z.crash.x+1.5,Z.crash.y+.5,!1),Dc())):Z.state==="won"&&(!ie||ie.state==="won"?Dc():Xe.confetti(Z.x,Z.y))),ie&&Kt==="playing"&&(ie.state==="crashed"&&!tl&&(tl=!0,Yn.group.visible=!1,On.explode(),Xe.explode(ie.crash.x,ie.crash.y,ie.crash.water),Z.state!=="crashed"&&!Z.pending&&(Mi=.9,cs=[ie.crash.x,Math.max(ie.crash.y,1)],ds=.45,bi=null,ls=.3,Z.crash=ie.crash,Z.pending=["crash",ie.crash.reason],Z.state!=="won"&&(Z.state="crashed"))),Z.state==="crashed"&&ie.state!=="crashed"&&ie.state!=="won"&&(tl=!0,ie.state="crashed",ie.crash={x:ie.x,y:ie.y,water:!1,reason:"",vx:0,vy:0}),ie.state==="won"&&s!=="won"&&(Z.state==="won"&&!Oc?Dc():Xe.confetti(ie.x,ie.y))),Z.pending&&Kt==="playing"&&(ds-=t,ds<=0)){let[o,l]=Z.pending;Z.pending=null,n1(o==="win",l)}}Kt!=="playing"&&On.setThrust(!1);{let e=Kt==="playing"||Kt==="result"?Qg():null;e&&(Ot("howto").innerHTML=ri?e.touch:e.desktop)}{let e=!!at.fuel&&Kt!=="menu"&&Kt!=="levels",n=Ot("fuel");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,Z.fuel/at.fuel.max));Ot("fuelBar").style.width=(s*100).toFixed(1)+"%",n.classList.toggle("low",s<.25),n.classList.toggle("empty",s<=0),n.classList.toggle("refill",Z.refueling)}}{let e=!!at.sling&&Kt!=="menu"&&Kt!=="levels";Ot("power").classList.toggle("hidden",!e),e&&(Ot("powerBar").style.clipPath=`inset(0 ${(100-Math.max(0,Math.min(1,Z.charge))*100).toFixed(1)}% 0 0)`)}{let e=!!at.heat&&Kt!=="menu"&&Kt!=="levels",n=Ot("temp");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,Z.heat));Ot("tempBar").style.clipPath=`inset(0 ${(100-s*100).toFixed(1)}% 0 0)`,n.classList.toggle("hot",s>.8)}}if(Z.toast&&ee.setToast(Z.toast.heat,vi),at.runner&&ee.setGoalX(Z.goal.x0),On.setRain(!!at.rain&&Kt!=="menu"&&Kt!=="levels"),ee.setCoins&&ee.setCoins(Z.got,vi),ee.setSteam&&ee.setSteam(vi,Z.kt),ee.setGate&&ee.setGate(Z.lift,Z.padOn),nl&&Z.x>=at.blind.revealX&&(nl=!1),at.storm&&Kt!=="menu"&&Kt!=="levels"){let e=0;if(hs>=0){hs+=t;let n=hs;e=n<.09?1:n<.16?.12:n<.3?1:Math.max(0,1-(n-.3)/.5),n>.8&&(hs=-1,e=0)}else if(Z.state!=="crashed"&&Z.state!=="won"){let n=at.storm.period-Z.stormT,s=at.storm.warn||.8;n<s&&(n<s&&n>s-.08||n<s*.62&&n>s*.62-.08||n<s*.25&&n>s*.25-.08)&&(e=.3)}Fc(Kt==="paused"?0:e)}if(ee.setArchMarker)if(Z.arch&&!Z.arch.done){let e=at.architect.steps[Z.arch.step];e==="weather"?ee.setArchMarker(null):ee.setArchMarker(e,Z.arch.cursor,Z.archValid(e,Z.arch.cursor),Z.archPulse)}else ee.setArchMarker(null);Kg(),ee.setPirate&&ee.setPirate(Z.sx,at.raid?Z.raidOn:!0,Z.rammed,Z.aim),ee.setBalls&&ee.setBalls(Z.balls),ee.setScreen&&ee.setScreen(Z.simon);{let e=!!at.raid&&Z.raidOn&&Kt!=="menu"&&Kt!=="levels",n=Ot("cannon");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,Z.fired?1:Z.raidT/at.raid.fuse));Ot("cannonBar").style.clipPath=`inset(0 ${(100-s*100).toFixed(1)}% 0 0)`,n.classList.toggle("hot",s>.75)}}if(ee.setShip&&ee.setShip(Z.sy),ee.setMover&&ee.setMover(Z.off),fs.sync(Z,vi),ie&&Yn.group.visible&&Yn.sync(ie,vi),Je&&Zn.group.visible&&Zn.sync(Je,vi),Yu){let e=Z.thrusting&&Z.state==="flying";jo+=((e?1:0)-jo)*Math.min(1,t*(e?18:9)),Mi=Math.max(0,Mi-t);let n=-Math.sin(Z.a),s=-Math.cos(Z.a);Mi>0&&cs?Js.position.set(cs[0],cs[1],3):Js.position.set(Z.x+n*1.6,Z.y+s*1.6,2),Js.intensity=jo*(24+Math.random()*5)+(Mi>0?110*Math.min(1,Mi/.5):0)}Xe.update(t),ee.update(vi),Fe&&Fe.update(t,Jn.x,Jn.y),Qu(t),Bn.position.set(Jn.x-14,Jn.y+26,16),Bn.target.position.copy(Jn),us.update(t,Ie.position),An.render(ye,Ie),at.rain&&(wi.update(t),wi.draw(An.domElement)),ls>0&&(ls-=t,ls<=0&&(ls=-1,i1())),requestAnimationFrame(ad)}(function(){return Ri(this,null,function*(){td(),Qo=yield Nu("assets/rocket.json"),fs=new qs(Qo),ye.add(fs.group),Yn=new qs(Qo,!1,10354612),Yn.group.visible=!1,ye.add(Yn.group),Zn=new qs(Qo,!0),Zn.group.visible=!1,ye.add(Zn.group),Bc(0),Ei("menu"),Ot("loading").classList.add("hidden"),window.__game={get lander(){return Z},get mode(){return Kt},get scene(){return ye},get camera(){return Ie},startPlay:ms,keys:Ti},requestAnimationFrame(ad)})})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
