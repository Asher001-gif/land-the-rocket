(()=>{var sd=Object.defineProperty,rd=Object.defineProperties;var ad=Object.getOwnPropertyDescriptors;var Oc=Object.getOwnPropertySymbols;var od=Object.prototype.hasOwnProperty,ld=Object.prototype.propertyIsEnumerable;var Bc=(i,t,e)=>t in i?sd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,rn=(i,t)=>{for(var e in t||(t={}))od.call(t,e)&&Bc(i,e,t[e]);if(Oc)for(var e of Oc(t))ld.call(t,e)&&Bc(i,e,t[e]);return i},bn=(i,t)=>rd(i,ad(t));var Ii=(i,t,e)=>new Promise((n,s)=>{var r=c=>{try{o(e.next(c))}catch(l){s(l)}},a=c=>{try{o(e.throw(c))}catch(l){s(l)}},o=c=>c.done?n(c.value):Promise.resolve(c.value).then(r,a);o((e=e.apply(i,t)).next())});var Xa="187";var hh=0,Il=1,uh=2;var ns=1,dh=2,zs=3,Xi=0,cn=1,kn=2,is=0,Hs=1,Ll=2,Dl=3,Nl=4,fh=5;var ss=100,ph=101,mh=102,gh=103,xh=104,_h=200,yh=201,vh=202,Mh=203,Ul=204,Fl=205,Sh=206,bh=207,Th=208,wh=209,Eh=210,Ah=211,Rh=212,Ch=213,Ph=214,ma=0,ga=1,xa=2,Ls=3,_a=4,ya=5,va=6,Ma=7,qa=0,Ih=1,Lh=2,ai=0,Ol=1,Bl=2,kl=3,zl=4,Hl=5,Gl=6,Vl=7;var Wl=300,rs=301,Gs=302,Ya=303,Za=304,Ds=1e3,ni=1001,Sa=1002,on=1003,Dh=1004;var Rr=1005;var Tn=1006,Ja=1007;var yi=1008;var An=1009,Xl=1010,ql=1011,Vs=1012,$a=1013,Zn=1014,zn=1015,Jn=1016,Ka=1017,Qa=1018,as=1020,Yl=35902,Zl=35899,Jl=1021,$l=1022,$n=1023,gi=1026,vi=1027,ja=1028,to=1029,qi=1030,eo=1031;var no=1033,Cr=33776,Pr=33777,Ir=33778,Lr=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Dr=37490,fo=37491,po=37808,mo=37809,go=37810,xo=37811,_o=37812,yo=37813,vo=37814,Mo=37815,So=37816,bo=37817,To=37818,wo=37819,Eo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Io=36283,Lo=36284,Nr=36285,Do=36286;var rr=2300,ba=2301,fa=2302,bl=2303,Tl=2400,wl=2401,El=2402;var Nh=3200;var No=0,Uh=1,Mi="",Je="srgb",ar="srgb-linear",or="linear",be="srgb";var pa=7680;var Fh=519,Oh=512,Bh=513,kh=514,Kl=515,zh=516,Hh=517,Ql=518,jl=519,Gh=35044;var tc="300 es",Un=2e3,Ns=2001;function cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=lr("canvas");return i.style.display="block",i}var kc={},Us=null;function ec(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function Wh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Wh(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Wh(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function sr(...i){let t=i.join(" ");t in kc||(kc[t]=!0,Yt(...i))}function Xh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qh={[ma]:ma,[xa]:va,[_a]:_a,[Ls]:ya,[ga]:ga,[va]:xa,[Ma]:Ma,[ya]:Ls},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,Ta=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function nl(i,t,e){return(1-e)*i+e*t}function Yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oc=class oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oc.prototype.isVector2=!0;var ue=oc,Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||c!==u||l!==m||h!==x){let p=c*u+l*m+h*x+d*M;p<0&&(u=-u,m=-m,x=-x,M=-M,p=-p);let f=1-o;if(p<.9995){let S=Math.acos(p),R=Math.sin(S);f=Math.sin(f*S)/R,o=Math.sin(o*S)/R,c=c*f+u*o,l=l*f+m*o,h=h*f+x*o,d=d*f+M*o}else{c=c*f+u*o,l=l*f+m*o,h=h*f+x*o,d=d*f+M*o;let S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*d+c*m-l*u,t[e+1]=c*x+h*u+l*d-o*m,t[e+2]=l*x+h*m+o*u-c*d,t[e+3]=h*x-o*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*m*x,this._y=l*m*d-u*h*x,this._z=l*h*x+u*m*d,this._w=l*h*d-u*m*x;break;case"YXZ":this._x=u*h*d+l*m*x,this._y=l*m*d-u*h*x,this._z=l*h*x-u*m*d,this._w=l*h*d+u*m*x;break;case"ZXY":this._x=u*h*d-l*m*x,this._y=l*m*d+u*h*x,this._z=l*h*x+u*m*d,this._w=l*h*d-u*m*x;break;case"ZYX":this._x=u*h*d-l*m*x,this._y=l*m*d+u*h*x,this._z=l*h*x-u*m*d,this._w=l*h*d+u*m*x;break;case"YZX":this._x=u*h*d+l*m*x,this._y=l*m*d+u*h*x,this._z=l*h*x-u*m*d,this._w=l*h*d-u*m*x;break;case"XZY":this._x=u*h*d-l*m*x,this._y=l*m*d-u*h*x,this._z=l*h*x+u*m*d,this._w=l*h*d+u*m*x;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lc=class lc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lc.prototype.isVector3=!0;var k=lc,il=new k,zc=new Fn,cc=class cc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],m=n[5],x=n[8],M=s[0],p=s[3],f=s[6],S=s[1],R=s[4],T=s[7],A=s[2],E=s[5],g=s[8];return r[0]=a*M+o*S+c*A,r[3]=a*p+o*R+c*E,r[6]=a*f+o*T+c*g,r[1]=l*M+h*S+d*A,r[4]=l*p+h*R+d*E,r[7]=l*f+h*T+d*g,r[2]=u*M+m*S+x*A,r[5]=u*p+m*R+x*E,r[8]=u*f+m*T+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,m=l*r-a*c,x=e*d+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(t,e)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cc.prototype.isMatrix3=!0;var jt=cc,sl=new jt,Hc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:or,toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Hc,fromXYZ:Gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var he=pd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=lr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var gd=0,al=new k,wn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=Tn,a=yi,o=$n,c=An,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ur(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Wl;wn.DEFAULT_ANISOTROPY=1;var hc=class hc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],x=c[9],M=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,T=(m+1)/2,A=(f+1)/2,E=(h+u)/4,g=(d+M)/4,b=(x+p)/4;return R>T&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=g/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=b/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-x)*(p-x)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;var Oe=hc,Ea=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wa=class Wa{constructor(t,e,n,s,r,a,o,c,l,h,d,u,m,x,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,m,x,M,p)}set(t,e,n,s,r,a,o,c,l,h,d,u,m,x,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=x,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,x=o*h,M=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=u-M*l,e[9]=-o*c,e[2]=M-u*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*d,x=l*h,M=l*d;e[0]=u+M*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=M+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*d,x=l*h,M=l*d;e[0]=u-M*o,e[4]=-a*d,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*d,x=o*h,M=o*d;e[0]=c*h,e[4]=x*l-m,e[8]=u*l+M,e[1]=c*d,e[5]=M*l+u,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*h,e[4]=M-u*d,e[8]=x*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+x,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*c,m=a*l,x=o*c,M=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+M,e[5]=a*h,e[9]=m*d-x,e[2]=x*d-m,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Li.crossVectors(n,Cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Li.crossVectors(n,Cn)),Li.normalize(),qr.crossVectors(Cn,Li),s[0]=Li.x,s[4]=qr.x,s[8]=Cn.x,s[1]=Li.y,s[5]=qr.y,s[9]=Cn.y,s[2]=Li.z,s[6]=qr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],m=n[13],x=n[2],M=n[6],p=n[10],f=n[14],S=n[3],R=n[7],T=n[11],A=n[15],E=s[0],g=s[4],b=s[8],O=s[12],L=s[1],U=s[5],G=s[9],J=s[13],P=s[2],Y=s[6],tt=s[10],X=s[14],at=s[3],Z=s[7],it=s[11],ot=s[15];return r[0]=a*E+o*L+c*P+l*at,r[4]=a*g+o*U+c*Y+l*Z,r[8]=a*b+o*G+c*tt+l*it,r[12]=a*O+o*J+c*X+l*ot,r[1]=h*E+d*L+u*P+m*at,r[5]=h*g+d*U+u*Y+m*Z,r[9]=h*b+d*G+u*tt+m*it,r[13]=h*O+d*J+u*X+m*ot,r[2]=x*E+M*L+p*P+f*at,r[6]=x*g+M*U+p*Y+f*Z,r[10]=x*b+M*G+p*tt+f*it,r[14]=x*O+M*J+p*X+f*ot,r[3]=S*E+R*L+T*P+A*at,r[7]=S*g+R*U+T*Y+A*Z,r[11]=S*b+R*G+T*tt+A*it,r[15]=S*O+R*J+T*X+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],x=t[3],M=t[7],p=t[11],f=t[15],S=c*m-l*u,R=o*m-l*d,T=o*u-c*d,A=a*m-l*h,E=a*u-c*h,g=a*d-o*h;return e*(M*S-p*R+f*T)-n*(x*S-p*A+f*E)+s*(x*R-M*A+f*g)-r*(x*T-M*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],x=t[12],M=t[13],p=t[14],f=t[15],S=e*o-n*a,R=e*c-s*a,T=e*l-r*a,A=n*c-s*o,E=n*l-r*o,g=s*l-r*c,b=h*M-d*x,O=h*p-u*x,L=h*f-m*x,U=d*p-u*M,G=d*f-m*M,J=u*f-m*p,P=S*J-R*G+T*U+A*L-E*O+g*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/P;return t[0]=(o*J-c*G+l*U)*Y,t[1]=(s*G-n*J-r*U)*Y,t[2]=(M*g-p*E+f*A)*Y,t[3]=(u*E-d*g-m*A)*Y,t[4]=(c*L-a*J-l*O)*Y,t[5]=(e*J-s*L+r*O)*Y,t[6]=(p*T-x*g-f*R)*Y,t[7]=(h*g-u*T+m*R)*Y,t[8]=(a*G-o*L+l*b)*Y,t[9]=(n*L-e*G-r*b)*Y,t[10]=(x*E-M*T+f*S)*Y,t[11]=(d*T-h*E-m*S)*Y,t[12]=(o*O-a*U-c*b)*Y,t[13]=(e*U-n*O+s*b)*Y,t[14]=(M*R-x*A-p*S)*Y,t[15]=(h*A-d*R+u*S)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,m=r*h,x=r*d,M=a*h,p=a*d,f=o*d,S=c*l,R=c*h,T=c*d,A=n.x,E=n.y,g=n.z;return s[0]=(1-(M+f))*A,s[1]=(m+T)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(m-T)*E,s[5]=(1-(u+f))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(x+R)*g,s[9]=(p-S)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),c=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let l=1/a,h=1/o,d=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Un,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),x,M;if(c)x=r/(a-r),M=a*r/(a-r);else if(o===Un)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ns)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),x,M;if(c)x=1/(a-r),M=a/(a-r);else if(o===Un)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ns)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wa.prototype.isMatrix4=!0;var we=Wa,_s=new k,Wn=new we,xd=new k(0,0,0),_d=new k(1,1,1),Li=new k,qr=new k,Cn=new k,Vc=new we,Wc=new Fn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,Xc=new k,ys=new Fn,hi=new we,Yr=new k,Qs=new k,vd=new k,Md=new Fn,qc=new k(1,0,0),Yc=new k(0,1,0),Zc=new k(0,0,1),Jc={type:"added"},Sd={type:"removed"},vs={type:"childadded",child:null},ol={type:"childremoved",child:null},Be=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new xi,n=new Fn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Qs,Yr,this.up):hi.lookAt(Yr,Qs,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(hi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),vs.child=t,this.dispatchEvent(vs),vs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>bn(rn({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>rn({},o)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new k(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(l,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ud(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return he.workingToColorSpace(pn.copy(this),t),Math.round(de(pn.r*255,0,255))*65536+Math.round(de(pn.g*255,0,255))*256+Math.round(de(pn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Je){he.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Zr);let n=nl(Di.h,Zr.h,e),s=nl(Di.s,Zr.s,e),r=nl(Di.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ht;Ht.NAMES=Zh;var ur=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new k,ui=new k,cl=new k,di=new k,Ms=new k,Ss=new k,$c=new k,hl=new k,ul=new k,dl=new k,fl=new Oe,pl=new Oe,ml=new Oe,Oi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),ui.subVectors(n,e),cl.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(ui),c=Xn.dot(cl),l=ui.dot(ui),h=ui.dot(cl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),ui.subVectors(t,e),Xn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Xn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),Ss.subVectors(r,n),hl.subVectors(t,n);let c=Ms.dot(hl),l=Ss.dot(hl);if(c<=0&&l<=0)return e.copy(n);ul.subVectors(t,s);let h=Ms.dot(ul),d=Ss.dot(ul);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ms,a);dl.subVectors(t,r);let m=Ms.dot(dl),x=Ss.dot(dl);if(x>=0&&m<=x)return e.copy(r);let M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Ss,o);let p=h*x-m*d;if(p<=0&&d-h>=0&&m-x>=0)return $c.subVectors(r,s),o=(d-h)/(d-h+(m-x)),e.copy(s).addScaledVector($c,o);let f=1/(p+M+u);return a=M*f,o=u*f,e.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),$r.subVectors(this.max,js),bs.subVectors(t.a,js),Ts.subVectors(t.b,js),ws.subVectors(t.c,js),Ni.subVectors(Ts,bs),Ui.subVectors(ws,Ts),Ji.subVectors(bs,ws);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Ji.z,Ji.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Ji.z,0,-Ji.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Ji.y,Ji.x,0];return!gl(e,bs,Ts,ws,$r)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,bs,Ts,ws,$r))?!1:(Kr.crossVectors(Ni,Ui),e=[Kr.x,Kr.y,Kr.z],gl(e,bs,Ts,ws,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new k,new k,new k,new k,new k,new k,new k,new k],qn=new k,Jr=new si,bs=new k,Ts=new k,ws=new k,Ni=new k,Ui=new k,Ji=new k,js=new k,$r=new k,Kr=new k,$i=new k;function gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ze=new k,Qr=new ue,Td=0,Qe=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var fr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=new si,tr=new k,xl=new k,Bi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(xl)),this.expandByPoint(tr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ed=0,Nn=new we,_l=new Be,Es=new k,Pn=new si,er=new si,an=new k,gn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Pn.min,er.min),Pn.expandByPoint(an),an.addVectors(Pn.max,er.max),Pn.expandByPoint(an)):(Pn.expandByPoint(er.min),Pn.expandByPoint(er.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(t,l),an.add(Es)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new k,c[O]=new k;let h=new k,d=new k,u=new k,m=new ue,x=new ue,M=new ue,p=new k,f=new k;function S(O,L,U){l[O]=l[L]=l[U]=1,h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,U),m.fromBufferAttribute(r,O),x.fromBufferAttribute(r,L),M.fromBufferAttribute(r,U),d.sub(h),u.sub(h),x.sub(m),M.sub(m);let G=1/(x.x*M.y-M.x*x.y);isFinite(G)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(G),f.copy(u).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(G),o[O].add(p),o[L].add(p),o[U].add(p),c[O].add(f),c[L].add(f),c[U].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,L=R.length;O<L;++O){let U=R[O],G=U.start,J=U.count;for(let P=G,Y=G+J;P<Y;P+=3)S(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new k,A=new k,E=new k,g=new k;function b(O){E.fromBufferAttribute(s,O),g.copy(E);let L=o[O];T.copy(L),T.sub(E.multiplyScalar(E.dot(L))).normalize(),A.crossVectors(g,L);let G=A.dot(c[O])<0?-1:1;a.setXYZW(O,T.x,T.y,T.z,G)}for(let O=0,L=n.count;O<L;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),m=0,x=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*h;for(let f=0;f<h;f++)u[x++]=l[m++]}return new Qe(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yl=new k,Ad=new k,Rd=new jt,Yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yl.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cd=0,ki=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Hs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Fl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new k,vl=new k,jr=new k,ta=new k,Ra=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=ta.dot(this.direction),c=-ta.dot(jr),l=ta.lengthSq(),h=Math.abs(1-a*a),d,u,m,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let M=1/h;d*=M,u*=M,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(jr,u),m}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,M=e.y-a.y,p=e.z-a.z,f=n.x-a.x,S=n.y-a.y,R=n.z-a.z,T=Math.abs(c),A=Math.abs(l),E=Math.abs(h),g,b,O,L,U,G,J,P,Y,tt,X,at;if(T>=A&&T>=E?(O=c,G=d,Y=x,at=f,c>=0?(g=l,b=h,L=u,U=m,J=M,P=p,tt=S,X=R):(g=h,b=l,L=m,U=u,J=p,P=M,tt=R,X=S)):A>=E?(O=l,G=u,Y=M,at=S,l>=0?(g=h,b=c,L=m,U=d,J=p,P=x,tt=R,X=f):(g=c,b=h,L=d,U=m,J=x,P=p,tt=f,X=R)):(O=h,G=m,Y=p,at=R,h>=0?(g=c,b=l,L=d,U=u,J=x,P=M,tt=f,X=S):(g=l,b=c,L=u,U=d,J=M,P=x,tt=S,X=f)),O===0)return null;let Z=g/O,it=b/O,ot=1/O,Pt=L-Z*G,Zt=U-it*G,$=J-Z*Y,Mt=P-it*Y,At=tt-Z*at,Ot=X-it*at,bt=At*Mt-Ot*$,Jt=Pt*Ot-Zt*At,ge=$*Zt-Mt*Pt;if(s){if(bt<0||Jt<0||ge<0)return null}else if((bt<0||Jt<0||ge<0)&&(bt>0||Jt>0||ge>0))return null;let Gt=bt+Jt+ge;if(Gt===0)return null;let pe=ot*(bt*G+Jt*Y+ge*at);return(Gt>0?pe<0:pe>0)?null:this.at(pe/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kc=new we,Ki=new Ra,ea=new Bi,Qc=new k,na=new k,ia=new k,sa=new k,Ml=new k,ra=new k,jc=new k,aa=new k,qt=class extends Be{constructor(t=new gn,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ml.fromBufferAttribute(d,t),a?ra.addScaledVector(Ml,h):ra.addScaledVector(Ml.sub(e),h))}e.add(ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(ea.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ea,Qc)===null||Ki.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let p=u[x],f=a[p.materialIndex],S=Math.max(p.start,m.start),R=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let T=S,A=R;T<A;T+=3){let E=o.getX(T),g=o.getX(T+1),b=o.getX(T+2);s=oa(this,f,t,n,l,h,d,E,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=x,f=M;p<f;p+=3){let S=o.getX(p),R=o.getX(p+1),T=o.getX(p+2);s=oa(this,a,t,n,l,h,d,S,R,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let p=u[x],f=a[p.materialIndex],S=Math.max(p.start,m.start),R=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let T=S,A=R;T<A;T+=3){let E=T,g=T+1,b=T+2;s=oa(this,f,t,n,l,h,d,E,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=x,f=M;p<f;p+=3){let S=p,R=p+1,T=p+2;s=oa(this,a,t,n,l,h,d,S,R,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Pd(i,t,e,n,s,r,a,o){let c;if(t.side===cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(aa);return l<e.near||l>e.far?null:{distance:l,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,sa);let h=Pd(i,t,e,n,na,ia,sa,jc);if(h){let d=new k;Oi.getBarycoord(jc,na,ia,sa,d),s&&(h.uv=Oi.getInterpolatedAttribute(s,o,c,l,d,new ue)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,o,c,l,d,new ue)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,c,l,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};Oi.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=d}return h}var mr=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new we,th=new we,la=[],eh=new si,Id=new we,nr=new qt,ir=new Bi,On=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Id)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),eh.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),ir.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),th.multiplyMatrices(n,As),nr.matrixWorld=th,nr.raycast(t,la);for(let a=0,o=la.length;a<o;a++){let c=la[a];c.instanceId=r,c.object=this,e.push(c)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,ja,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new Bi,Ld=new ue(.5,.5),ca=new k,zi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],m=r[7],x=r[8],M=r[9],p=r[10],f=r[11],S=r[12],R=r[13],T=r[14],A=r[15];if(s[0].setComponents(l-a,m-h,f-x,A-S).normalize(),s[1].setComponents(l+a,m+h,f+x,A+S).normalize(),s[2].setComponents(l+o,m+d,f+M,A+R).normalize(),s[3].setComponents(l-o,m-d,f-M,A-R).normalize(),n)s[4].setComponents(c,u,p,T).normalize(),s[5].setComponents(l-c,m-u,f-p,A-T).normalize();else if(s[4].setComponents(l-c,m-u,f-p,A-T).normalize(),e===Un)s[5].setComponents(l+c,m+u,f+p,A+T).normalize();else if(e===Ns)s[5].setComponents(c,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Ld.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nh=new we,Ca=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xr=class extends wn{constructor(t=[],e=rs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends wn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends wn{constructor(t,e,n=Zn,s,r,a,o=on,c=on,l,h=gi,d=1){if(h!==gi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends _i{constructor(t,e=Zn,n=rs,s,r,a=on,o=on,c,l=gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function x(M,p,f,S,R,T,A,E,g,b,O){let L=T/g,U=A/b,G=T/2,J=A/2,P=E/2,Y=g+1,tt=b+1,X=0,at=0,Z=new k;for(let it=0;it<tt;it++){let ot=it*U-J;for(let Pt=0;Pt<Y;Pt++){let Zt=Pt*L-G;Z[M]=Zt*S,Z[p]=ot*R,Z[f]=P,l.push(Z.x,Z.y,Z.z),Z[M]=0,Z[p]=0,Z[f]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Pt/g),d.push(1-it/b),X+=1}}for(let it=0;it<b;it++)for(let ot=0;ot<g;ot++){let Pt=u+ot+Y*it,Zt=u+ot+Y*(it+1),$=u+(ot+1)+Y*(it+1),Mt=u+(ot+1)+Y*it;c.push(Pt,Zt,Mt),c.push(Zt,$,Mt),at+=6}o.addGroup(m,at,O),m+=at,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hi=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],x=0,M=[],p=n/2,f=0;S(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(m,2));function S(){let T=new k,A=new k,E=0,g=(e-t)/n;for(let b=0;b<=r;b++){let O=[],L=b/r,U=L*(e-t)+t;for(let G=0;G<=s;G++){let J=G/s,P=J*c+o,Y=Math.sin(P),tt=Math.cos(P);A.x=U*Y,A.y=-L*n+p,A.z=U*tt,d.push(A.x,A.y,A.z),T.set(Y,g,tt).normalize(),u.push(T.x,T.y,T.z),m.push(J,1-L),O.push(x++)}M.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let L=M[O][b],U=M[O+1][b],G=M[O+1][b+1],J=M[O][b+1];(t>0||O!==0)&&(h.push(L,U,J),E+=3),(e>0||O!==r-1)&&(h.push(U,G,J),E+=3)}l.addGroup(f,E,0),f+=E}function R(T){let A=x,E=new ue,g=new k,b=0,O=T===!0?t:e,L=T===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*L,0),u.push(0,L,0),m.push(.5,.5),x++;let U=x;for(let G=0;G<=s;G++){let P=G/s*c+o,Y=Math.cos(P),tt=Math.sin(P);g.x=O*tt,g.y=p*L,g.z=O*Y,d.push(g.x,g.y,g.z),u.push(0,L,0),E.x=Y*.5+.5,E.y=tt*.5*L+.5,m.push(E.x,E.y),x++}for(let G=0;G<s;G++){let J=A+G,P=U+G;T===!0?h.push(P,P+1,J):h.push(P+1,P,J),b+=3}l.addGroup(f,b,T===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class i extends Hi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ri=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,m=[],x=[],M=[],p=[];for(let f=0;f<h;f++){let S=f*u-a;for(let R=0;R<l;R++){let T=R*d-r;x.push(T,-S,0),M.push(0,0,1),p.push(R/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){let R=S+l*f,T=S+l*(f+1),A=S+1+l*(f+1),E=S+1+l*f;m.push(R,T,E),m.push(T,A,E)}this.setIndex(m),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(M,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new k,u=new k,m=[],x=[],M=[],p=[];for(let f=0;f<=n;f++){let S=[],R=f/n,T=a+R*o,A=t*Math.cos(T),E=Math.sqrt(t*t-A*A),g=0;f===0&&a===0?g=.5/e:f===n&&c===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let O=b/e,L=s+O*r;d.x=-E*Math.cos(L),d.y=A,d.z=E*Math.sin(L),x.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),p.push(O+g,1-R),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let R=h[f][S+1],T=h[f][S],A=h[f+1][S],E=h[f+1][S+1];(f!==0||a>0)&&m.push(R,T,E),(f!==n-1||c<Math.PI)&&m.push(T,A,E)}this.setIndex(m),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(M,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class i extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new k,m=new k,x=new k;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let f=0;f<=s;f++){let S=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(S),m.y=(t+e*Math.cos(p))*Math.sin(S),m.z=e*Math.sin(p),l.push(m.x,m.y,m.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),d.push(f/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let f=(s+1)*M+p-1,S=(s+1)*(M-1)+p-1,R=(s+1)*(M-1)+p,T=(s+1)*M+p;c.push(f,S,T),c.push(S,R,T)}this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ih(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ih(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Jh={clone:os,merge:xn},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Me=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=t,o=2*e-n;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:a=t,c=2*n-e;break;case El:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),M=x*x,p=M*x,f=-u*p+2*u*M-u*x,S=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*x+1,R=(-1-m)*p+(1.5+m)*M+.5*x,T=m*p-m*M;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+S*a[l+A]+R*a[c+A]+T*a[d+A];return r}},Na=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ua=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),M=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*M+a[c+p]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let M=a[l+x],p=a[c+x],f=m*u+x*2,S=d[f],R=d[f+1],T=t*u+x*2,A=h[T],E=h[T+1],g=Od(n,e,S,A,s);r[x]=$h(g,M,R,E,p)}return r}};function $h(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Od(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$h(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Fd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(sh(this.settings.inTangents,t),sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(rh(this.settings.inTangents,t),rh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&hd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,m=d+n;for(let x=0;x!==n;++x){let M=e[d+x];if(M!==e[u+x]||M!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ba;var Vi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=rr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="color";var Ba=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var ka=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mr=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=rr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kh=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:Kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sr=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sl=new we,ah=new k,oh=new k,br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(ah),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ua=new k,da=new Fn,ei=new k,Tr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ua,da,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new k,lh=new ue,ch=new ue,mn=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Al=class extends br{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},wr=class extends Bs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Er=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rl=class extends br{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Ps=1,ks=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new mn(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new mn(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new mn(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let c=new mn(Cs,Ps,t,e);c.layers=this.layers,this.add(c);let l=new mn(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Va=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sc="\\[\\]\\.:\\/",Bd=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",kd="[^"+sc.replace("\\.","")+"]",zd=/((?:WC+[\/:])*)/.source.replace("WC",rc),Hd=/(WCOD+)?/.source.replace("WCOD",kd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Wd=new RegExp("^"+zd+Hd+Gd+Vd+"$"),Xd=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(t){let e=Wd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Cl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=new Float32Array(1);var uc=class uc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uc.prototype.isMatrix2=!0;var Pl=uc;function ac(i,t,e,n){let s=qd(n);switch(e){case Jl:return i*t;case ja:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case $l:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case Dr:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(i){switch(i){case An:case Xl:return{byteLength:1,components:1};case Vs:case ql:case Jn:return{byteLength:2,components:1};case Ka:case Qa:return{byteLength:2,components:4};case Zn:case $a:case zn:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);function yu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<d.length;m++){let x=d[u],M=d[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++u,d[u]=M)}d.length=u+1;for(let m=0,x=d.length;m<x;m++){let M=d[m];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform float backgroundBlurriness;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,v0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:$d,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:xf,common:_f,defaultnormal_vertex:yf,displacementmap_pars_vertex:vf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:bf,colorspace_fragment:Tf,colorspace_pars_fragment:wf,envmap_fragment:Ef,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:zf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:kf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:Tp,project_vertex:wp,dithering_fragment:Ep,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:kp,tonemapping_fragment:zp,tonemapping_pars_fragment:Hp,transmission_fragment:Gp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:$p,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:jp,depth_vert:t0,depth_frag:e0,distance_vert:n0,distance_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:x0,meshphysical_vert:_0,meshphysical_frag:y0,meshtoon_vert:v0,meshtoon_frag:M0,points_vert:S0,points_frag:b0,shadow_vert:T0,shadow_frag:w0,sprite_vert:E0,sprite_frag:A0},Tt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},li={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};li.physical={uniforms:xn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Uo={r:0,b:0,g:0},R0=new we,vu=new jt;vu.set(-1,0,0,0,1,0,0,0,1);function C0(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function m(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){let T=S.backgroundBlurriness>0;R=t.get(R,T)}return R}function x(S){let R=!1,T=m(S);T===null?p(a,o):T&&T.isColor&&(p(T,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,R){let T=m(R);T&&T.isCubeTexture?(l===void 0&&(l=new qt(new oe(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:os(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(R.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vu),l.material.toneMapped=he.getTransfer(T.colorSpace)!==be,(h!==T||d!==T.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new qt(new ri(2,2),new Bn({name:"BackgroundMaterial",uniforms:os(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=he.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,R){S.getRGB(Uo,ic(i)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,R,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,R=1){a.set(S),o=R,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:x,addToRenderList:M,dispose:f}}function P0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,G,J,P,Y){let tt=!1,X=d(U,P,J,G);r!==X&&(r=X,l(r.object)),tt=m(U,P,J,Y),tt&&x(U,P,J,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,T(U,G,J,P),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,G,J,P){let Y=P.wireframe===!0,tt=n[G.id];tt===void 0&&(tt={},n[G.id]=tt);let X=U.isInstancedMesh===!0?U.id:0,at=tt[X];at===void 0&&(at={},tt[X]=at);let Z=at[J.id];Z===void 0&&(Z={},at[J.id]=Z);let it=Z[Y];return it===void 0&&(it=u(c()),Z[Y]=it),it}function u(U){let G=[],J=[],P=[];for(let Y=0;Y<e;Y++)G[Y]=0,J[Y]=0,P[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:P,object:U,attributes:{},index:null}}function m(U,G,J,P){let Y=r.attributes,tt=G.attributes,X=0,at=J.getAttributes();for(let Z in at)if(at[Z].location>=0){let ot=Y[Z],Pt=tt[Z];if(Pt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Pt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Pt=U.instanceColor)),ot===void 0||ot.attribute!==Pt||Pt&&ot.data!==Pt.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function x(U,G,J,P){let Y={},tt=G.attributes,X=0,at=J.getAttributes();for(let Z in at)if(at[Z].location>=0){let ot=tt[Z];ot===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let Pt={};Pt.attribute=ot,ot&&ot.data&&(Pt.data=ot.data),Y[Z]=Pt,X++}r.attributes=Y,r.attributesNum=X,r.index=P}function M(){let U=r.newAttributes;for(let G=0,J=U.length;G<J;G++)U[G]=0}function p(U){f(U,0)}function f(U,G){let J=r.newAttributes,P=r.enabledAttributes,Y=r.attributeDivisors;J[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),Y[U]!==G&&(i.vertexAttribDivisor(U,G),Y[U]=G)}function S(){let U=r.newAttributes,G=r.enabledAttributes;for(let J=0,P=G.length;J<P;J++)G[J]!==U[J]&&(i.disableVertexAttribArray(J),G[J]=0)}function R(U,G,J,P,Y,tt,X){X===!0?i.vertexAttribIPointer(U,G,J,Y,tt):i.vertexAttribPointer(U,G,J,P,Y,tt)}function T(U,G,J,P){M();let Y=P.attributes,tt=J.getAttributes(),X=G.defaultAttributeValues;for(let at in tt){let Z=tt[at];if(Z.location>=0){let it=Y[at];if(it===void 0&&(at==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),at==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),it!==void 0){let ot=it.normalized,Pt=it.itemSize,Zt=t.get(it);if(Zt===void 0)continue;let $=Zt.buffer,Mt=Zt.type,At=Zt.bytesPerElement,Ot=Mt===i.INT||Mt===i.UNSIGNED_INT||it.gpuType===$a;if(it.isInterleavedBufferAttribute){let bt=it.data,Jt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ge=it.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Gt=0;Gt<Z.locationSize;Gt++)f(Z.location+Gt,bt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Gt=0;Gt<Z.locationSize;Gt++)p(Z.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Gt=0;Gt<Z.locationSize;Gt++)R(Z.location+Gt,Pt/Z.locationSize,Mt,ot,Jt*At,(ge+Pt/Z.locationSize*Gt)*At,Ot)}else{if(it.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)f(Z.location+bt,it.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let bt=0;bt<Z.locationSize;bt++)p(Z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<Z.locationSize;bt++)R(Z.location+bt,Pt/Z.locationSize,Mt,ot,Pt*At,Pt/Z.locationSize*bt*At,Ot)}}else if(X!==void 0){let ot=X[at];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Z.location,ot);break;case 3:i.vertexAttrib3fv(Z.location,ot);break;case 4:i.vertexAttrib4fv(Z.location,ot);break;default:i.vertexAttrib1fv(Z.location,ot)}}}}S()}function A(){O();for(let U in n){let G=n[U];for(let J in G){let P=G[J];for(let Y in P){let tt=P[Y];for(let X in tt)h(tt[X].object),delete tt[X];delete P[Y]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let J in G){let P=G[J];for(let Y in P){let tt=P[Y];for(let X in tt)h(tt[X].object),delete tt[X];delete P[Y]}}delete n[U.id]}function g(U){for(let G in n){let J=n[G];for(let P in J){let Y=J[P];if(Y[U.id]===void 0)continue;let tt=Y[U.id];for(let X in tt)h(tt[X].object),delete tt[X];delete Y[U.id]}}}function b(U){for(let G in n){let J=n[G],P=U.isInstancedMesh===!0?U.id:0,Y=J[P];if(Y!==void 0){for(let tt in Y){let X=Y[tt];for(let at in X)h(X[at].object),delete X[at];delete Y[tt]}delete J[P],Object.keys(J).length===0&&delete n[G]}}}function O(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function I0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==$n&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==An&&g!==zn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:T,maxSamples:A,samples:E}}function D0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let x=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,R=S*4,T=f.clippingState||null;c.value=T,T=h(x,u,R,m);for(let A=0;A!==R;++A)T[A]=e[A];f.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,x){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=c.value,x!==!0||p===null){let f=m+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let R=0,T=m;R!==M;++R,T+=4)a.copy(d[R]).applyMatrix4(S,o),a.normal.toArray(p,T),p[T+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Br=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:is});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Tn),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qh=256,N0=3,U0=20,Mu=256,Su=16,F0=3,O0=new k,B0=new Ht,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new qt(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=O0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(B0));let p=new ks(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qh,Yh(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Gs?this._setSize(t.image.length===0?Qh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jh(t,!1,!1),n=Math.log2(t)-N0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k0(),this._integrationMaterial=z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Su);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-F0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Mu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function jh(i,t,e){return new Br(i,{minFilter:yi,generateMipmaps:t,type:Jn,colorSpace:ar,depthBuffer:e})}function kr(i,t,e){return new Bn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:cn,blending:is,depthTest:!1,depthWrite:!1})}function k0(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mu}u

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
	`)}function z0(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Su}},`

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
	`)}function H0(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function tu(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ya||m===Za)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Br(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Ya||m===Za,M=m===rs||m===Gs;if(x||M){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Oo(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return x&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new Oo(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Ya?u.mapping=rs:m===Za&&(u.mapping=Gs),u}function c(u){let m=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&m++;return m===x}function l(u){let m=u.target;m.removeEventListener("dispose",l);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function d(x){let M=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let S=M!==null?M.array.length:p.array.length/3-1,R=p.count>=65535?pr:fr,T=new R(Math.ceil(S/3)*6,1),A=T.array;if(M!==null){let g=M.array;f=M.version;for(let b=0,O=0;b<S;b+=3){let L=g[b+0],U=g[b+1],G=g[b+2];A[O++]=L,A[O++]=U,A[O++]=U,A[O++]=G,A[O++]=G,A[O++]=L}}else{f=p.version;for(let g=0,b=0;g<S;g+=3){let O=g+0,L=g+1,U=g+2;A[b++]=O,A[b++]=L,A[b++]=L,A[b++]=U,A[b++]=U,A[b++]=O}}T.version=f;let E=r.get(x);E&&t.remove(E),r.set(x,T)}function u(x){let M=r.get(x);if(M){let p=x.index;p!==null&&M.version<p.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let M=s[x].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function X0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let M=0;for(let p=0;p<m;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let O=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;m===!0&&(R=1),x===!0&&(R=2),M===!0&&(R=3);let T=o.attributes.position.count*R,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let E=new Float32Array(T*A*4*d),g=new cr(E,T,A,d);g.type=zn,g.needsUpdate=!0;let b=R*4;for(let L=0;L<d;L++){let U=p[L],G=f[L],J=S[L],P=T*A*4*L;for(let Y=0;Y<U.count;Y++){let tt=Y*b;m===!0&&(s.fromBufferAttribute(U,Y),E[P+tt+0]=s.x,E[P+tt+1]=s.y,E[P+tt+2]=s.z,E[P+tt+3]=0),x===!0&&(s.fromBufferAttribute(G,Y),E[P+tt+4]=s.x,E[P+tt+5]=s.y,E[P+tt+6]=s.z,E[P+tt+7]=0),M===!0&&(s.fromBufferAttribute(J,Y),E[P+tt+8]=s.x,E[P+tt+9]=s.y,E[P+tt+10]=s.z,E[P+tt+11]=J.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new ue(T,A)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z0(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var J0={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function $0(i,t,e,n,s,r){let a=new In(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new gn;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new qt(h,d),m=new Er(-1,1,1,-1,0,1),x=null,M=null,p=!1,f,S=null,R=[],T=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let g=0;g<R.length;g++){let b=R[g];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){R=A,T=R.length>0&&R[0].isRenderPass===!0;let E=a.width,g=a.height;R.length>0&&o===null&&(o=new In(E,g,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),c=new In(E,g,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new _i(E,g),r===!0&&(l.format=vi,l.type=as)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<R.length;O++){let L=R[O];L.setSize&&L.setSize(E,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,E){if(p||A.toneMapping===ai&&R.length===0)return!1;if(S=E,E!==null){let g=E.width,b=E.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return T===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return T},this.end=function(A,E){A.toneMapping=f,p=!0;let g=a,b=o;for(let O=0;O<R.length;O++){let L=R[O];L.enabled!==!1&&(L.render(A,b,g,E),L.needsSwap!==!1&&(g=b,b=b===o?c:o))}if(x!==A.outputColorSpace||M!==A.toneMapping){x=A.outputColorSpace,M=A.toneMapping,d.defines={},he.getTransfer(x)===be&&(d.defines.SRGB_TRANSFER="");let O=J0[M];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(S),A.render(u,m),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var bu=new wn,Tu=new _i(1,1),wu=new _r(1),Eu=new cr,Au=new Aa,Ru=new xr,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),au=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),tn(e,n)}}function nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),tn(e,n)}}function im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),tn(e,n)}}function sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function zo(i){return i.version===0&&(i.compareFunction=jl,i.needsUpdate=!0),i}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(Tu):r=bu,e.setTexture2D(t||r,s)}function fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(wu):r=Ru,e.setTextureCube(t||r,s)}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function gm(i){switch(i){case 5126:return K0;case 35664:return Q0;case 35665:return j0;case 35666:return tm;case 35674:return em;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}function xm(i,t){i.uniform1fv(this.addr,t)}function _m(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function ym(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function vm(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Mm(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sm(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bm(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tm(i,t){i.uniform1iv(this.addr,t)}function wm(i,t){i.uniform2iv(this.addr,t)}function Em(i,t){i.uniform3iv(this.addr,t)}function Am(i,t){i.uniform4iv(this.addr,t)}function Rm(i,t){i.uniform1uiv(this.addr,t)}function Cm(i,t){i.uniform2uiv(this.addr,t)}function Pm(i,t){i.uniform3uiv(this.addr,t)}function Im(i,t){i.uniform4uiv(this.addr,t)}function Lm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Tu):a=bu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function Nm(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(wu):a=Ru;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Um(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Eu,r[a])}function Fm(i){switch(i){case 5126:return xm;case 35664:return _m;case 35665:return ym;case 35666:return vm;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return Tm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Am;case 5125:return Rm;case 36294:return Cm;case 36295:return Pm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Um}}var pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gm(e.type)}},mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fm(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function ou(i,t){i.seq.push(t),i.map[t.id]=t}function Om(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ou(e,l===void 0?new pc(o,i,t):new mc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new gc(o),ou(e,d)),e=d}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Om(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bm=37297,km=0;function zm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cu=new jt;function Hm(i){he._getMatrix(cu,he.workingColorSpace,i);let t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zm(i.getShaderSource(t),o)}else return r}function Gm(i,t){let e=Hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vm={[Ol]:"Linear",[Bl]:"Reinhard",[kl]:"Cineon",[zl]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[Hl]:"Custom"};function Wm(i,t){let e=Vm[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new k;function Xm(){he.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Ym(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(Jm,$m)}function $m(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xc(e)}var Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(i){return i.replace(Km,Qm)}function Qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jm={[ns]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function tg(i){return jm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eg={[Gs]:"ENVMAP_MODE_REFRACTION"};function ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ig={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Ih]:"ENVMAP_BLENDING_MIX",[Lh]:"ENVMAP_BLENDING_ADD"};function sg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ig[i.combine]||"ENVMAP_BLENDING_NONE"}function rg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=tg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ng(e),d=sg(e),u=qm(e),m=Ym(r),x=s.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(M=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?re.tonemapping_pars_fragment:"",e.toneMapping!==ai?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=xc(a),a=uu(a,e),a=du(a,e),o=xc(o),o=uu(o,e),o=du(o,e),a=fu(a),o=fu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=f+M+a,R=f+p+o,T=lu(s,s.VERTEX_SHADER,S),A=lu(s,s.FRAGMENT_SHADER,R);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",J=s.getShaderInfoLog(A)||"",P=U.trim(),Y=G.trim(),tt=J.trim(),X=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{let Z=hu(s,T,"vertex"),it=hu(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+Z+`
`+it)}else P!==""?Yt("WebGLProgram: Program Info Log:",P):(Y===""||tt==="")&&(at=!1);at&&(L.diagnostics={runnable:X,programLog:P,vertexShader:{log:Y,prefix:M},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(T),s.deleteShader(A),g=new Ws(s,x),b=Zm(s,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Bm)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var ag=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}};function og(i){return i===qi||i===Dr||i===Nr}function lg(i,t,e,n,s,r){let a=new hr,o=new _c,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,b,O,L,U,G){let J=L.fog,P=U.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=t.get(g.envMap||Y,tt),at=u[g.type],Z=n.precision;g.precision!==null&&(Z=n.getMaxPrecision(g.precision),Z!==g.precision&&Yt("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ot=it!==void 0?it.length:0,Pt=0;P.morphAttributes.position!==void 0&&(Pt=1),P.morphAttributes.normal!==void 0&&(Pt=2),P.morphAttributes.color!==void 0&&(Pt=3);let Zt,$,Mt,At;if(at){let St=li[at];Zt=St.vertexShader,$=St.fragmentShader}else{Zt=g.vertexShader,$=g.fragmentShader;let St=o.getVertexShaderStage(g),xe=o.getFragmentShaderStage(g);o.update(g,St,xe),Mt=St.id,At=xe.id}let Ot=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Gt=!!g.map,pe=!!g.matcap,_e=!!X,se=_e&&X.isPMREMTexture===!0,De=!!g.aoMap,He=!!g.lightMap,en=!!g.bumpMap&&g.wireframe===!1,Re=!!g.normalMap,Ee=!!g.displacementMap,fe=!!g.emissiveMap,_n=!!g.metalnessMap,yn=!!g.roughnessMap,vn=g.anisotropy>0,N=g.clearcoat>0,nn=g.diffuseRoughness>0,ye=g.dispersion>0,Te=g.retroreflectivity>0,vt=g.iridescence>0,Ge=g.sheen>0,Vt=g.transmission>0,Xt=vn&&!!g.anisotropyMap,w=N&&!!g.clearcoatMap,_=N&&!!g.clearcoatNormalMap,z=N&&!!g.clearcoatRoughnessMap,ct=nn&&!!g.diffuseRoughnessMap,nt=vt&&!!g.iridescenceMap,ft=vt&&!!g.iridescenceThicknessMap,mt=Ge&&!!g.sheenColorMap,j=Ge&&!!g.sheenRoughnessMap,Q=!!g.specularMap,pt=!!g.specularColorMap,C=!!g.specularIntensityMap,et=Vt&&!!g.transmissionMap,K=Vt&&!!g.thicknessMap,xt=!!g.gradientMap,ht=!!g.alphaMap,dt=g.alphaTest>0,Ut=!!g.alphaHash,Qt=!!g.extensions,lt=ai;g.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Lt=se?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,$t={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:Zt,fragmentShader:$,defines:g.defines,customVertexShaderID:Mt,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Gt,matcap:pe,envMap:_e,envMapMode:_e&&X.mapping,envMapPMREM:se,envMapMaxLod:se?Lt.length-1:null,envMapSize:se?Lt[0].width:null,aoMap:De,lightMap:He,bumpMap:en,normalMap:Re,displacementMap:Ee,emissiveMap:fe,normalMapObjectSpace:Re&&g.normalMapType===Uh,normalMapTangentSpace:Re&&g.normalMapType===No,packedNormalMap:Re&&g.normalMapType===No&&og(g.normalMap.format),metalnessMap:_n,roughnessMap:yn,anisotropy:vn,anisotropyMap:Xt,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:nn,diffuseRoughnessMap:ct,dispersion:ye,retroreflection:Te,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Ge,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:C,transmission:Vt,transmissionMap:et,thicknessMap:K,gradientMap:xt,opaque:g.transparent===!1&&g.blending===Hs&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Ut,combine:g.combine,mapUv:Gt&&m(g.map.channel),aoMapUv:De&&m(g.aoMap.channel),lightMapUv:He&&m(g.lightMap.channel),bumpMapUv:en&&m(g.bumpMap.channel),normalMapUv:Re&&m(g.normalMap.channel),displacementMapUv:Ee&&m(g.displacementMap.channel),emissiveMapUv:fe&&m(g.emissiveMap.channel),metalnessMapUv:_n&&m(g.metalnessMap.channel),roughnessMapUv:yn&&m(g.roughnessMap.channel),anisotropyMapUv:Xt&&m(g.anisotropyMap.channel),clearcoatMapUv:w&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(g.sheenRoughnessMap.channel),specularMapUv:Q&&m(g.specularMap.channel),specularColorMapUv:pt&&m(g.specularColorMap.channel),specularIntensityMapUv:C&&m(g.specularIntensityMap.channel),transmissionMapUv:et&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Re||vn),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Gt||ht),fog:!!J,useFog:g.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Gt&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===be,decodeVideoTextureEmissive:fe&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===be,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kn,flipSided:g.side===cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function M(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)b.push(O),b.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(p(b,g),f(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let b=u[g.type],O;if(b){let L=li[b];O=Jh.clone(L.uniforms)}else O=g.uniforms;return O}function R(g,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new rg(i,b,g,s),l.push(O),h.set(b,O)),O}function T(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:E}}function cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,M,p,f){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},i[t]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=x,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=p,S.group=f),t++,S}function c(u,m,x,M,p,f,S){S.reversedDepth===!0&&(p=-p);let R=o(u,m,x,M,p,f);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function l(u,m,x,M,p,f){let S=o(u,m,x,M,p,f);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,m){e.length>1&&e.sort(u||hg),n.length>1&&n.sort(m||mu),s.length>1&&s.sort(m||mu)}function d(){for(let u=t,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function ug(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gu,i.set(n,[a])):s>=r.length?(a=new gu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ht};break;case"SpotLight":e={position:new k,direction:new k,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pg=0;function mg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gg(i){let t=new dg,e=fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new we,a=new we;function o(l){let h=0,d=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let m=0,x=0,M=0,p=0,f=0,S=0,R=0,T=0,A=0,E=0,g=0,b=0,O=0,L=0;l.sort(mg);for(let G=0,J=l.length;G<J;G++){let P=l[G],Y=P.color,tt=P.intensity,X=P.distance,at=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qi?at=P.shadow.map.texture:at=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=Y.r*tt,d+=Y.g*tt,u+=Y.b*tt;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],tt);L++}else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,ot=e.get(P);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[x]=ot,n.sunShadowMap[x]=at;let Pt=it.getViewportCount();for(let Zt=0;Zt<Pt;Zt++)n.sunShadowMatrix[M+Zt]=it.getMatrix(Zt),n.sunShadowCascade[M+Zt]=it._cascadeData[Zt];M+=Pt,x++}n.sun[m]=Z,m++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,ot=e.get(P);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=Z,p++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(Y).multiplyScalar(tt),Z.distance=X,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[S]=Z;let it=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,it.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[S]=it.matrix,P.castShadow){let ot=e.get(P);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.spotShadow[S]=ot,n.spotShadowMap[S]=at,g++}S++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(Y).multiplyScalar(tt),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=Z,R++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let it=P.shadow,ot=e.get(P);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,n.pointShadow[f]=ot,n.pointShadowMap[f]=at,n.pointShadowMatrix[f]=P.shadow.matrix,E++}n.point[f]=Z,f++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(tt),Z.groundColor.copy(P.groundColor).multiplyScalar(tt),n.hemi[T]=Z,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==m||U.directionalLength!==p||U.pointLength!==f||U.spotLength!==S||U.rectAreaLength!==R||U.hemiLength!==T||U.numSunShadows!==x||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==g||U.numSpotMaps!==b||U.numLightProbes!==L)&&(n.sun.length=m,n.directional.length=p,n.spot.length=S,n.rectArea.length=R,n.point.length=f,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,U.sunLength=m,U.directionalLength=p,U.pointLength=f,U.spotLength=S,U.rectAreaLength=R,U.hemiLength=T,U.numSunShadows=x,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=g,U.numSpotMaps=b,U.numLightProbes=L,n.version=pg++)}function c(l,h){let d=0,u=0,m=0,x=0,M=0,p=0,f=h.matrixWorldInverse;for(let S=0,R=l.length;S<R;S++){let T=l[S];if(T.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),d++}else if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(T.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),x++}else if(T.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),m++}else if(T.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),p++}}}return{setup:o,setupView:c,state:n}}function xu(i){let t=new gg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function xg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xu(i),t.set(s,[o])):r>=a.length?(o=new xu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`,vg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Mg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],_u=new we,Fr=new k,fc=new k;function Sg(i,t,e){let n=new zi,s=new ue,r=new ue,a=new Oe,o=new Ia,c=new La,l={},h=e.maxTextureSize,d={[Xi]:cn,[cn]:Xi,[kn]:kn},u=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:_g,fragmentShader:yg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new gn;x.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new qt(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let f=this.type;this.render=function(E,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===dh&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(is),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let J=f!==this.type;J&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(Y=>Y.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,Y=E.length;P<Y;P++){let tt=E[P],X=tt.shadow;if(X===void 0){Yt("WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||J===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===zs){if(tt.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new In(s.x,s.y,{format:qi,type:Jn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),X.map.texture.name=tt.name+".shadowMap",X.map.depthTexture=new _i(s.x,s.y,zn),X.map.depthTexture.name=tt.name+".shadowMapDepth",X.map.depthTexture.format=gi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on}else tt.isPointLight?(X.map=new Br(s.x),X.map.depthTexture=new _r(s.x,Zn)):(X.map=new In(s.x,s.y),X.map.depthTexture=new _i(s.x,s.y,Zn)),X.map.depthTexture.name=tt.name+".shadowMap",X.map.depthTexture.format=gi,this.type===ns?(X.map.depthTexture.compareFunction=Z?Ql:Kl,X.map.depthTexture.minFilter=Tn,X.map.depthTexture.magFilter=Tn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let it=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();tt.isPointLight!==!0&&X.updateMatrices(tt,b);let ot=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Pt=0;Pt<it;Pt++){let Zt=X.getCamera(Pt);if(tt.isPointLight){let $=X.camera,Mt=X.matrix,At=tt.distance||$.far;At!==$.far&&($.far=At,$.updateProjectionMatrix()),Fr.setFromMatrixPosition(tt.matrixWorld),$.position.copy(Fr),fc.copy($.position),fc.add(vg[Pt]),$.up.copy(Mg[Pt]),$.lookAt(fc),$.updateMatrixWorld(),Mt.makeTranslation(-Fr.x,-Fr.y,-Fr.z),_u.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(_u,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(Pt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),G.viewport(a)}n=X.getFrustum(Pt),T(g,b,Zt,tt,ot,this.type)}X.isPointLightShadow!==!0&&this.type===zs&&S(X,b),X.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(O,L,U)};function S(E,g){let b=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new In(s.x,s.y,{format:qi,type:Jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,b,m,M,null)}function R(E,g,b,O){let L=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)L=U;else if(L=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=L.uuid,J=g.uuid,P=l[G];P===void 0&&(P={},l[G]=P);let Y=P[J];Y===void 0&&(Y=L.clone(),P[J]=Y,g.addEventListener("dispose",A)),L=Y}if(L.visible=g.visible,L.wireframe=g.wireframe,O===zs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:d[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let G=i.properties.get(L);G.light=b}return L}function T(E,g,b,O,L,U){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let P=t.update(E),Y=E.material;if(Array.isArray(Y)){let tt=P.groups;for(let X=0,at=tt.length;X<at;X++){let Z=tt[X],it=Y[Z.materialIndex];if(it&&it.visible){let ot=R(E,it,O,U);E.onBeforeShadow(i,E,g,b,P,ot,Z),i.renderBufferDirect(b,null,P,ot,E,Z),E.onAfterShadow(i,E,g,b,P,ot,Z)}}}else if(Y.visible){let tt=R(E,Y,O,U);E.onBeforeShadow(i,E,g,b,P,tt,null),i.renderBufferDirect(b,null,P,tt,E,null),E.onAfterShadow(i,E,g,b,P,tt,null)}}let J=E.children;for(let P=0,Y=J.length;P<Y;P++)T(J[P],g,b,O,L,U)}function A(E){E.target.removeEventListener("dispose",A);for(let b in l){let O=l[b],L=E.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function bg(i,t){function e(){let C=!1,et=new Oe,K=null,xt=new Oe(0,0,0,0);return{setMask:function(ht){K!==ht&&!C&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){C=ht},setClear:function(ht,dt,Ut,Qt,lt){lt===!0&&(ht*=Qt,dt*=Qt,Ut*=Qt),et.set(ht,dt,Ut,Qt),xt.equals(et)===!1&&(i.clearColor(ht,dt,Ut,Qt),xt.copy(et))},reset:function(){C=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let C=!1,et=!1,K=null,xt=null,ht=null;return{setReversed:function(dt){if(et!==dt){let Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),et=dt;let Qt=ht;ht=null,this.setClear(Qt)}},getReversed:function(){return et},setTest:function(dt){dt?bt(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(dt){K!==dt&&!C&&(i.depthMask(dt),K=dt)},setFunc:function(dt){if(et&&(dt=qh[dt]),xt!==dt){switch(dt){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=dt}},setLocked:function(dt){C=dt},setClear:function(dt){ht!==dt&&(ht=dt,et&&(dt=1-dt),i.clearDepth(dt))},reset:function(){C=!1,K=null,xt=null,ht=null,et=!1}}}function s(){let C=!1,et=null,K=null,xt=null,ht=null,dt=null,Ut=null,Qt=null,lt=null;return{setTest:function(Lt){C||(Lt?bt(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Lt){et!==Lt&&!C&&(i.stencilMask(Lt),et=Lt)},setFunc:function(Lt,$t,St){(K!==Lt||xt!==$t||ht!==St)&&(i.stencilFunc(Lt,$t,St),K=Lt,xt=$t,ht=St)},setOp:function(Lt,$t,St){(dt!==Lt||Ut!==$t||Qt!==St)&&(i.stencilOp(Lt,$t,St),dt=Lt,Ut=$t,Qt=St)},setLocked:function(Lt){C=Lt},setClear:function(Lt){lt!==Lt&&(i.clearStencil(Lt),lt=Lt)},reset:function(){C=!1,et=null,K=null,xt=null,ht=null,dt=null,Ut=null,Qt=null,lt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},m=new WeakMap,x=[],M=null,p=!1,f=null,S=null,R=null,T=null,A=null,E=null,g=null,b=new Ht(0,0,0),O=0,L=!1,U=null,G=null,J=null,P=null,Y=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=at>=2);let it=null,ot={},Pt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),$=new Oe().fromArray(Pt),Mt=new Oe().fromArray(Zt);function At(C,et,K,xt){let ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(C,dt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<K;Ut++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(et+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}let Ot={};Ot[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Ls),en(!1),Re(Il),bt(i.CULL_FACE),De(is);function bt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Jt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ge(C,et){return u[C]!==et?(i.bindFramebuffer(C,et),u[C]=et,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Gt(C,et){let K=x,xt=!1;if(C){K=m.get(et),K===void 0&&(K=[],m.set(et,K));let ht=C.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ut=ht.length;dt<Ut;dt++)K[dt]=i.COLOR_ATTACHMENT0+dt;K.length=ht.length,xt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,xt=!0);xt&&i.drawBuffers(K)}function pe(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let _e={[ss]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};_e[gh]=i.MIN,_e[xh]=i.MAX;let se={[_h]:i.ZERO,[yh]:i.ONE,[vh]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Th]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[Mh]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Ah]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function De(C,et,K,xt,ht,dt,Ut,Qt,lt,Lt){if(C===is){p===!0&&(Jt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),C!==fh){if(C!==f||Lt!==L){if((S!==ss||A!==ss)&&(i.blendEquation(i.FUNC_ADD),S=ss,A=ss),Lt)switch(C){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",C);break}else switch(C){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",C);break}R=null,T=null,E=null,g=null,b.set(0,0,0),O=0,f=C,L=Lt}return}ht=ht||et,dt=dt||K,Ut=Ut||xt,(et!==S||ht!==A)&&(i.blendEquationSeparate(_e[et],_e[ht]),S=et,A=ht),(K!==R||xt!==T||dt!==E||Ut!==g)&&(i.blendFuncSeparate(se[K],se[xt],se[dt],se[Ut]),R=K,T=xt,E=dt,g=Ut),(Qt.equals(b)===!1||lt!==O)&&(i.blendColor(Qt.r,Qt.g,Qt.b,lt),b.copy(Qt),O=lt),f=C,L=!1}function He(C,et){C.side===kn?Jt(i.CULL_FACE):bt(i.CULL_FACE);let K=C.side===cn;et&&(K=!K),en(K),C.blending===Hs&&C.transparent===!1?De(is):De(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let xt=C.stencilWrite;o.setTest(xt),xt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function en(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Re(C){C!==hh?(bt(i.CULL_FACE),C!==G&&(C===Il?i.cullFace(i.BACK):C===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),G=C}function Ee(C){C!==J&&(X&&i.lineWidth(C),J=C)}function fe(C,et,K){C?(bt(i.POLYGON_OFFSET_FILL),(P!==et||Y!==K)&&(P=et,Y=K,a.getReversed()&&(et=-et,K=-K),i.polygonOffset(et,K))):Jt(i.POLYGON_OFFSET_FILL)}function _n(C){C?bt(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function yn(C){C===void 0&&(C=i.TEXTURE0+tt-1),it!==C&&(i.activeTexture(C),it=C)}function vn(C,et,K){K===void 0&&(it===null?K=i.TEXTURE0+tt-1:K=it);let xt=ot[K];xt===void 0&&(xt={type:void 0,texture:void 0},ot[K]=xt),(xt.type!==C||xt.texture!==et)&&(it!==K&&(i.activeTexture(K),it=K),i.bindTexture(C,et||Ot[C]),xt.type=C,xt.texture=et)}function N(){let C=ot[it];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Te(){try{i.texSubImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function vt(){try{i.texSubImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Xt(){try{i.texStorage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function _(){try{i.texImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function z(){try{i.texImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function ct(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function nt(C,et){d[C]!==et&&(i.pixelStorei(C,et),d[C]=et)}function ft(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function mt(C){Mt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Mt.copy(C))}function j(C,et){let K=l.get(et);K===void 0&&(K=new WeakMap,l.set(et,K));let xt=K.get(C);xt===void 0&&(xt=i.getUniformBlockIndex(et,C.name),i.uniformBlockBinding(et,xt,xt),K.set(C,xt))}function Q(C,et,K){let ht=l.get(et).get(C);c[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),c[ht]=K)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},it=null,ot={},u={},c={},m=new WeakMap,x=[],M=null,p=!1,f=null,S=null,R=null,T=null,A=null,E=null,g=null,b=new Ht(0,0,0),O=0,L=!1,U=null,G=null,J=null,P=null,Y=null,$.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Jt,bindFramebuffer:ge,drawBuffers:Gt,useProgram:pe,setBlending:De,setMaterial:He,setFlipSided:en,setCullFace:Re,setLineWidth:Ee,setPolygonOffset:fe,setScissorTest:_n,activeTexture:yn,bindTexture:vn,unbindTexture:N,compressedTexImage2D:nn,compressedTexImage3D:ye,texImage2D:_,texImage3D:z,pixelStorei:nt,getParameter:ct,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:w,texSubImage2D:Te,texSubImage3D:vt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Vt,scissor:ft,viewport:mt,reset:pt}}function Tg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,d=new Set,u,m=new WeakMap,x=new Set,M=new FinalizationRegistry(w=>x.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function f(w,_){return p?new OffscreenCanvas(w,_):lr("canvas")}function S(w,_,z){let ct=1,nt=Xt(w);if((nt.width>z||nt.height>z)&&(ct=z/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ft=Math.floor(ct*nt.width),mt=Math.floor(ct*nt.height);u===void 0&&(u=f(ft,mt));let j=_?f(ft,mt):u;return j.width=ft,j.height=mt,j.getContext("2d").drawImage(w,0,0,ft,mt),Yt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+mt+")."),j}else return"data"in w&&Yt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function R(w){return w.generateMipmaps}function T(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,_,z,ct,nt,ft=!1){if(w!==null){if(i[w]!==void 0)return i[w];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let mt;ct&&(mt=t.get("EXT_texture_norm16"),mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8),z===i.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),z===i.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),_===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8),z===i.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),z===i.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),z===i.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let Q=ft?or:he.getTransfer(nt);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Q===be?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),z===i.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(w,_){let z;return w?_===null||_===Zn||_===as?z=i.DEPTH24_STENCIL8:_===zn?z=i.DEPTH32F_STENCIL8:_===Vs&&(z=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zn||_===as?z=i.DEPTH_COMPONENT24:_===zn?z=i.DEPTH_COMPONENT32F:_===Vs&&(z=i.DEPTH_COMPONENT16),z}function b(w,_){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==Tn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function O(w){let _=new WeakRef(w);n.get(w).__ref=_,x.add(_),M.register(w,_,_)}function L(w){let _=n.get(w).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function U(w){J(w.target)}function G(w){P(w.target)}function J(w){w.removeEventListener("dispose",U),L(w),tt(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",G),L(w),at(w)}function Y(){for(let w of x){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):J(_))}x.clear(),d.clear()}function tt(w){let _=n.get(w);if(_.__webglInit===void 0)return;let z=w.source,ct=m.get(z);if(ct){let nt=ct[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&X(w),Object.keys(ct).length===0&&m.delete(z)}n.remove(w)}function X(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let z=w.source,ct=m.get(z);delete ct[_.__cacheKey],a.memory.textures--}function at(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&J(z),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(_.__webglFramebuffer[nt]))for(let ft=0;ft<_.__webglFramebuffer[nt].length;ft++)i.deleteFramebuffer(_.__webglFramebuffer[nt][ft]);else i.deleteFramebuffer(_.__webglFramebuffer[nt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[nt])}else{if(Array.isArray(_.__webglFramebuffer))for(let nt=0;nt<_.__webglFramebuffer.length;nt++)i.deleteFramebuffer(_.__webglFramebuffer[nt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let nt=0;nt<_.__webglColorRenderbuffer.length;nt++)_.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[nt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ct=w.textures;for(let nt=0,ft=ct.length;nt<ft;nt++){let mt=n.get(ct[nt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(ct[nt])}n.remove(w)}let Z=0;function it(){Z=0}function ot(){return Z}function Pt(w){Z=w}function Zt(){let w=Z;return w>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,w}function $(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function Mt(w,_){let z=n.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let ct=w.image;if(ct===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(z,w,_);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function At(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){He(z,w,_);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function Ot(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){He(z,w,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function bt(w,_){let z=n.get(w);if(w.version>0&&z.__version!==w.version){en(z,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Jt={[Ds]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},ge={[on]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Gt={[Oh]:i.NEVER,[jl]:i.ALWAYS,[Bh]:i.LESS,[Kl]:i.LEQUAL,[kh]:i.EQUAL,[Ql]:i.GEQUAL,[zh]:i.GREATER,[Hh]:i.NOTEQUAL};function pe(w,_){if(_.type===zn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Tn||_.magFilter===Ja||_.magFilter===Rr||_.magFilter===yi||_.minFilter===Tn||_.minFilter===Ja||_.minFilter===Rr||_.minFilter===yi)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Jt[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Jt[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Jt[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ge[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ge[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Gt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Rr&&_.minFilter!==yi||_.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function _e(w,_){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",U),O(_));let ct=_.source,nt=m.get(ct);nt===void 0&&(nt={},m.set(ct,nt));let ft=$(_);if(ft!==w.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),nt[ft].usedTimes++;let mt=nt[w.__cacheKey];mt!==void 0&&(nt[w.__cacheKey].usedTimes--,mt.usedTimes===0&&X(_)),w.__cacheKey=ft,w.__webglTexture=nt[ft].texture}return z}function se(w,_,z){return Math.floor(Math.floor(w/z)/_)}function De(w,_,z,ct){let ft=w.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,ct,_.data);else{ft.sort((C,et)=>C.start-et.start);let mt=0;for(let C=1;C<ft.length;C++){let et=ft[mt],K=ft[C],xt=et.start+et.count,ht=se(K.start,_.width,4),dt=se(et.start,_.width,4);K.start<=xt+1&&ht===dt&&se(K.start+K.count-1,_.width,4)===ht?et.count=Math.max(et.count,K.start+K.count-et.start):(++mt,ft[mt]=K)}ft.length=mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let C=0,et=ft.length;C<et;C++){let K=ft[C],xt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),dt=xt%_.width,Ut=Math.floor(xt/_.width),Qt=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ut,Qt,lt,z,ct,_.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function He(w,_,z){let ct=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ct=i.TEXTURE_3D);let nt=_e(w,_),ft=_.source;e.bindTexture(ct,w.__webglTexture,i.TEXTURE0+z);let mt=n.get(ft);if(ft.version!==mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let lt=he.getPrimaries(he.workingColorSpace),Lt=_.colorSpace===Mi?null:he.getPrimaries(_.colorSpace),$t=_.colorSpace===Mi||lt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=S(_.image,!1,s.maxTextureSize);Q=Vt(_,Q);let pt=r.convert(_.format,_.colorSpace),C=r.convert(_.type),et=E(_.internalFormat,pt,C,_.normalized,_.colorSpace,_.isVideoTexture);pe(ct,_);let K,xt=_.mipmaps,ht=_.isVideoTexture!==!0,dt=mt.__version===void 0||nt===!0,Ut=ft.dataReady,Qt=b(_,Q);if(_.isDepthTexture)et=g(_.format===vi,_.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,C,null));else if(_.isDataTexture)if(xt.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,xt[0].width,xt[0].height);for(let lt=0,Lt=xt.length;lt<Lt;lt++)K=xt[lt],ht?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,pt,C,K.data):e.texImage2D(i.TEXTURE_2D,lt,et,K.width,K.height,0,pt,C,K.data);_.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,Q.width,Q.height),Ut&&De(_,Q,pt,C)):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,C,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,et,xt[0].width,xt[0].height,Q.depth);for(let lt=0,Lt=xt.length;lt<Lt;lt++)if(K=xt[lt],_.format!==$n)if(pt!==null)if(ht){if(Ut)if(_.layerUpdates.size>0){let $t=ac(K.width,K.height,_.format,_.type);for(let St of _.layerUpdates){let xe=K.data.subarray(St*$t/K.data.BYTES_PER_ELEMENT,(St+1)*$t/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,K.width,K.height,1,pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,Q.depth,pt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,et,K.width,K.height,Q.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,Q.depth,pt,C,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,et,K.width,K.height,Q.depth,0,pt,C,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,xt[0].width,xt[0].height);for(let lt=0,Lt=xt.length;lt<Lt;lt++)K=xt[lt],_.format!==$n?pt!==null?ht?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,et,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,pt,C,K.data):e.texImage2D(i.TEXTURE_2D,lt,et,K.width,K.height,0,pt,C,K.data)}else if(_.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,et,Q.width,Q.height,Q.depth),Ut)if(_.layerUpdates.size>0){let lt=ac(Q.width,Q.height,_.format,_.type);for(let Lt of _.layerUpdates){let $t=Q.data.subarray(Lt*lt/Q.data.BYTES_PER_ELEMENT,(Lt+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,Q.width,Q.height,1,pt,C,$t)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,C,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,pt,C,Q.data);else if(_.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,Qt,et,Q.width,Q.height,Q.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,C,Q.data)):e.texImage3D(i.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,pt,C,Q.data);else if(_.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,Qt,et,Q.width,Q.height);else{let lt=Q.width,Lt=Q.height;for(let $t=0;$t<Qt;$t++)e.texImage2D(i.TEXTURE_2D,$t,et,lt,Lt,0,pt,C,null),lt>>=1,Lt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),d.add(_),lt.onpaint=Lt=>{let $t=Lt.changedElements;for(let St of d)$t.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let $t=i.RGBA,St=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$t,St,xe,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ht&&dt){let lt=Xt(xt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,et,lt.width,lt.height)}for(let lt=0,Lt=xt.length;lt<Lt;lt++)K=xt[lt],ht?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt,C,K):e.texImage2D(i.TEXTURE_2D,lt,et,pt,C,K);_.generateMipmaps=!1}else if(ht){if(dt){let lt=Xt(Q);e.texStorage2D(i.TEXTURE_2D,Qt,et,lt.width,lt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,C,Q)}else e.texImage2D(i.TEXTURE_2D,0,et,pt,C,Q);R(_)&&_.mipmapsAutoUpdate===!0&&T(ct),mt.__version=ft.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function en(w,_,z){if(_.image.length!==6)return;let ct=_e(w,_),nt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let ft=n.get(nt);if(nt.version!==ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+z);let mt=he.getPrimaries(he.workingColorSpace),j=_.colorSpace===Mi?null:he.getPrimaries(_.colorSpace),Q=_.colorSpace===Mi||mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,C=_.image[0]&&_.image[0].isDataTexture,et=[];for(let St=0;St<6;St++)!pt&&!C?et[St]=S(_.image[St],!0,s.maxCubemapSize):et[St]=C?_.image[St].image:_.image[St],et[St]=Vt(_,et[St]);let K=et[0],xt=r.convert(_.format,_.colorSpace),ht=r.convert(_.type),dt=E(_.internalFormat,xt,ht,_.normalized,_.colorSpace),Ut=_.isVideoTexture!==!0,Qt=ft.__version===void 0||ct===!0,lt=nt.dataReady,Lt=b(_,K);pe(i.TEXTURE_CUBE_MAP,_);let $t;if(_.isDepthTexture){if(dt=g(_.format===vi,_.type),Qt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,K.width,K.height,0,xt,ht,null)}else if(pt){Ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,dt,K.width,K.height);for(let St=0;St<6;St++){$t=et[St].mipmaps;for(let xe=0;xe<$t.length;xe++){let We=$t[xe];_.format!==$n?xt!==null?Ut?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,We.width,We.height,xt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,dt,We.width,We.height,0,We.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,We.width,We.height,xt,ht,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,dt,We.width,We.height,0,xt,ht,We.data)}}}else{if($t=_.mipmaps,Ut&&Qt){$t.length>0&&Lt++;let St=Xt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,dt,St.width,St.height)}for(let St=0;St<6;St++)if(C){Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,et[St].width,et[St].height,xt,ht,et[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,et[St].width,et[St].height,0,xt,ht,et[St].data);for(let xe=0;xe<$t.length;xe++){let v=$t[xe].image[St].image;Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,v.width,v.height,xt,ht,v.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,dt,v.width,v.height,0,xt,ht,v.data)}}else{Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,xt,ht,et[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,xt,ht,et[St]);for(let xe=0;xe<$t.length;xe++){let We=$t[xe];Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,xt,ht,We.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,dt,xt,ht,We.image[St])}}}R(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ft.__version=nt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Re(w,_,z,ct,nt,ft){let mt=r.convert(z.format,z.colorSpace),j=r.convert(z.type),Q=E(z.internalFormat,mt,j,z.normalized,z.colorSpace),pt=n.get(_),C=n.get(z);if(C.__renderTarget=_,!pt.__hasExternalTextures){let et=Math.max(1,_.width>>ft),K=Math.max(1,_.height>>ft);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,Q,et,K,_.depth,0,mt,j,null):e.texImage2D(nt,ft,Q,et,K,0,mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,nt,C.__webglTexture,0,Te(_)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,nt,C.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(w,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let ct=_.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,ft=g(_.stencilBuffer,nt),mt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(_),ft,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(_),ft,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ft,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,w)}else{let ct=_.textures;for(let nt=0;nt<ct.length;nt++){let ft=ct[nt],mt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),Q=E(ft.internalFormat,mt,j,ft.normalized,ft.colorSpace);vt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(_),Q,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(_),Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(w,_,z){let ct=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(_.depthTexture);nt.__renderTarget=_;let ft=ct?_.depthTexture.image[0]:_.depthTexture.image;(!nt.__webglTexture||ft.width!==_.width||ft.height!==_.height)&&(ft.width=_.width,ft.height=_.height,_.depthTexture.needsUpdate=!0),ct?bt(_.depthTexture,0):Mt(_.depthTexture,0);let mt=nt.__webglTexture,j=Te(_),Q=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pt=_.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gi)vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,mt,0);else if(_.depthTexture.format===vi)vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(w){let _=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ct=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ct){let nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=ct}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let ct=0;ct<6;ct++)fe(_.__webglFramebuffer[ct],w,ct);else w.texture.mipmaps.length>0?fe(_.__webglFramebuffer[0],w,0):fe(_.__webglFramebuffer,w,0);else if(z){_.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ct]),_.__webglDepthbuffer[ct]===void 0)_.__webglDepthbuffer[ct]=i.createRenderbuffer(),Ee(_.__webglDepthbuffer[ct],w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=_.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ft)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ee(_.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(w,_,z){let ct=n.get(w);_!==void 0&&Re(ct.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&_n(w)}function vn(w){let _=w.texture,z=n.get(w),ct=n.get(_);w.addEventListener("dispose",G),O(w);let nt=w.textures,ft=w.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=_.version,a.memory.textures++),ft){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let Q=0;Q<_.mipmaps.length;Q++)z.__webglFramebuffer[j][Q]=i.createFramebuffer()}else z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)z.__webglFramebuffer[j]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(mt)for(let j=0,Q=nt.length;j<Q;j++){let pt=n.get(nt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&vt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),C=r.convert(Q.type),et=E(Q.internalFormat,pt,C,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),K=Te(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),pe(i.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Re(z.__webglFramebuffer[j][Q],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Re(z.__webglFramebuffer[j],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,Q=nt.length;j<Q;j++){let pt=nt[j],C=n.get(pt),et=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,C.__webglTexture),pe(et,pt),Re(z.__webglFramebuffer,w,pt,i.COLOR_ATTACHMENT0+j,et,0),R(pt)&&T(et)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),pe(j,_),_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Re(z.__webglFramebuffer[Q],w,_,i.COLOR_ATTACHMENT0,j,Q);else Re(z.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,j,0);R(_)?T(j):_.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&_n(w)}function N(w){let _=w.textures;for(let z=0,ct=_.length;z<ct;z++){let nt=_[z];if(R(nt)&&nt.mipmapsAutoUpdate===!0){let ft=A(w),mt=n.get(nt).__webglTexture;e.bindTexture(ft,mt),T(ft),e.unbindTexture()}}}let nn=[];function ye(w){if(w.samples>0){if(vt(w)===!1){let _=w.textures,z=w.width,ct=w.height,nt=i.COLOR_BUFFER_BIT,ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(w),j=_.length>1;if(j)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let C=n.get(_[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,z,ct,0,0,z,ct,nt,i.NEAREST),c===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&nn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let C=n.get(_[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Te(w){return Math.min(s.maxSamples,w.samples)}function vt(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ge(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Vt(w,_){let z=w.colorSpace,ct=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ar&&z!==Mi&&(he.getTransfer(z)===be?(ct!==$n||nt!==An)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",z)),_}function Xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Zt,this.resetTextureUnits=it,this.getTextureUnits=ot,this.setTextureUnits=Pt,this.setTexture2D=Mt,this.setTexture2DArray=At,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=yn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=vt,this.dispose=Y}function wg(i,t){function e(n,s=Mi){let r,a=he.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===$l)return i.RGB;if(n===$n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===to)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===Ir||n===Lr)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Dr||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Lo||n===Nr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:Eg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,x=null,M=typeof XRWebGLBinding<"u",p=new vc,f={},S=e.getContextAttributes(),R=null,T=null,A=[],E=[],g=new ue,b=null,O=null,L=new mn;L.viewport=new Oe;let U=new mn;U.viewport=new Oe;let G=[L,U],J=new Va,P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Mt=A[$];return Mt===void 0&&(Mt=new Os,A[$]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function($){let Mt=A[$];return Mt===void 0&&(Mt=new Os,A[$]=Mt),Mt.getGripSpace()},this.getHand=function($){let Mt=A[$];return Mt===void 0&&(Mt=new Os,A[$]=Mt),Mt.getHandSpace()};function tt($){let Mt=E.indexOf($.inputSource);if(Mt===-1)return;let At=A[Mt];At!==void 0&&(At.update($.inputSource,$.frame,l||a),At.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let $=0;$<A.length;$++){let Mt=E[$];Mt!==null&&(E[$]=null,A[$].disconnect(Mt))}P=null,Y=null,p.reset();for(let $ in f)delete f[$];if(t.setRenderTarget(R),m=null,u=null,d=null,s=null,T=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=function($){return Ii(this,null,function*(){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),S.xrCompatible!==!0&&(yield e.makeXRCompatible()),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ot=null,bt=null;S.depth&&(bt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?vi:gi,Ot=S.stencil?as:Zn);let Jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new In(u.textureWidth,u.textureHeight,{format:$n,type:An,depthTexture:new _i(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new In(m.framebufferWidth,m.framebufferHeight,{format:$n,type:An,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=yield s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}})},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at($){for(let Mt=0;Mt<$.removed.length;Mt++){let At=$.removed[Mt],Ot=E.indexOf(At);Ot>=0&&(E[Ot]=null,A[Ot].disconnect(At))}for(let Mt=0;Mt<$.added.length;Mt++){let At=$.added[Mt],Ot=E.indexOf(At);if(Ot===-1){for(let Jt=0;Jt<A.length;Jt++)if(Jt>=E.length){E.push(At),Ot=Jt;break}else if(E[Jt]===null){E[Jt]=At,Ot=Jt;break}if(Ot===-1)break}let bt=A[Ot];bt&&bt.connect(At)}}function Z($,Mt){Mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Mt=$.near,At=$.far;p.texture!==null&&(p.depthNear>0&&(Mt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),J.near=U.near=L.near=Mt,J.far=U.far=L.far=At,(P!==J.near||Y!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),P=J.near,Y=J.far),J.layers.mask=$.layers.mask|6,L.layers.mask=J.layers.mask&-5,U.layers.mask=J.layers.mask&-3;let Ot=$.parent,bt=J.cameras;Z(J,Ot);for(let Jt=0;Jt<bt.length;Jt++)Z(bt[Jt],Ot);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),it($,J,Ot)};function it($,Mt,At){At===null?$.matrix.copy(Mt.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(Mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Mt.projectionMatrix),$.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ta*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function($){return f[$]};let ot=null;function Pt($,Mt){if(h=Mt.getViewerPose(l||a),x=Mt,h!==null){let At=h.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Ot=!1;At.length!==J.cameras.length&&(J.cameras.length=0,Ot=!0);for(let Gt=0;Gt<At.length;Gt++){let pe=At[Gt],_e=null;if(m!==null)_e=m.getViewport(pe);else{let De=d.getViewSubImage(u,pe);_e=De.viewport,Gt===0&&(t.setRenderTargetTextures(T,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(T))}let se=G[Gt];se===void 0&&(se=new mn,se.layers.enable(Gt),se.viewport=new Oe,G[Gt]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(_e.x,_e.y,_e.width,_e.height),Gt===0&&(J.matrix.copy(se.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ot===!0&&J.cameras.push(se)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Gt=d.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let pe=At[Gt].camera;if(pe){let _e=f[pe];_e||(_e=new yr,f[pe]=_e);let se=d.getCameraImage(pe);_e.sourceTexture=se}}}}for(let At=0;At<A.length;At++){let Ot=E[At],bt=A[At];Ot!==null&&bt!==void 0&&bt.update(Ot,Mt,l||a)}ot&&ot($,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let Zt=new yu;Zt.setAnimationLoop(Pt),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},Rg=new we,Cu=new jt;Cu.set(-1,0,0,0,1,0,0,0,1);function Cg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ic(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,R,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,S,R):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===cn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===cn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),R=S.envMap,T=S.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cu),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,S,R){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=R*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,t,e,n){let s={},r={};function a(S,R){let T=R.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,R){let T=s[S.id];T===void 0&&(x(S),T=c(S),s[S.id]=T,S.addEventListener("dispose",p));let A=R.program;n.updateUBOMapping(S,A);let E=t.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){let R=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(S){let R=s[S.id],T=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,g=T.length;E<g;E++){let b=T[E];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)h(b[O],E,O,A);else h(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,T,A){if(u(S,R,T,A)===!0){let E=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let O=0;O<g.length;O++){let L=g[O],U=M(L,!0);d(L,S.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function d(S,R,T){typeof S=="number"||typeof S=="boolean"?R[T]=S:S.isMatrix3?(R[T]=S.elements[0],R[T+1]=S.elements[1],R[T+2]=S.elements[2],R[T+3]=0,R[T+4]=S.elements[3],R[T+5]=S.elements[4],R[T+6]=S.elements[5],R[T+7]=0,R[T+8]=S.elements[6],R[T+9]=S.elements[7],R[T+10]=S.elements[8],R[T+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-T),T):S.toArray(R,T)}function u(S,R,T,A){let E=S.value,g=R+"_"+T;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);let b=A[g],O=!1;for(let L=0;L<E.length;L++)m(E[L],b,L)===!0&&(O=!0);return O}return m(E,A,g)}function m(S,R,T){if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:ArrayBuffer.isView(S)?R[T]=S.slice():R[T]=S.clone(),!0;{let A=R[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function x(S){let R=S.uniforms,T=0,A=16;for(let g=0,b=R.length;g<b;g++){let O=Array.isArray(R[g])?R[g]:[R[g]];for(let L=0,U=O.length;L<U;L++){let G=O[L],J=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(R[g])||Array.isArray(G.value),Y=T;for(let X=0,at=J.length;X<at;X++){let Z=J[X],it=M(Z,P),ot=T%A,Pt=ot%it.boundary,Zt=ot+Pt;T+=Pt,Zt!==0&&A-Zt<it.storage&&(T+=A-Zt),X===0&&(Y=T),T+=it.storage}let tt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new tt((T-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let E=T%A;return E>0&&(T+=A-E),S.__size=T,S.__cache={},this}function M(S,R){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(S){let R=S.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var Ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function Lg(){return oi===null&&(oi=new mr(Ig,16,16,qi,Jn),oi.name="DFG_LUT",oi.minFilter=Tn,oi.magFilter=Tn,oi.wrapS=ni,oi.wrapT=ni,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Bo=class{constructor(t={}){let{canvas:e=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=An}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=m,p=new Set([no,eo,to]),f=new Set([An,Zn,Vs,as,Ka,Qa]),S=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},A=null,E=null,g=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,G=null,J=null,P=null,Y=null;this._outputColorSpace=Je;let tt=0,X=0,at=null,Z=-1,it=null,ot=new Oe,Pt=new Oe,Zt=null,$=new Ht(0),Mt=0,At=e.width,Ot=e.height,bt=1,Jt=null,ge=null,Gt=new Oe(0,0,At,Ot),pe=new Oe(0,0,At,Ot),_e=!1,se=new zi,De=new Ca,He=!1,en=!1,Re=new we,Ee=new k,fe=new Oe,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function vn(){return at===null?bt:1}let N=n;function nn(y,I){return e.getContext(y,I)}let ye,Te,vt,Ge,Vt,Xt,w,_,z,ct,nt,ft,mt,j,Q,pt,C,et,K,xt,ht,dt,Ut;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xa}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let I="webgl2";if(N=nn(I,y),N===null)throw nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(y){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Kt("WebGLRenderer: "+y.message),y}function Qt(){ye=new V0(N),ye.init(),ht=new wg(N,ye),Te=new L0(N,ye,t,ht),vt=new bg(N,ye),Te.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),J=N.createFramebuffer(),P=N.createFramebuffer(),Y=N.createFramebuffer(),Ge=new q0(N),Vt=new cg,Xt=new Tg(N,ye,vt,Vt,Te,ht,Ge),w=new G0(L),_=new Yd(N),dt=new P0(N,_),z=new W0(N,_,Ge,dt),ct=new Z0(N,z,_,dt,Ge),et=new Y0(N,Te,Xt),Q=new D0(Vt),nt=new lg(L,w,ye,Te,dt,Q),ft=new Cg(L,Vt),mt=new ug,j=new xg(ye),C=new C0(L,w,vt,ct,x,c),pt=new Sg(L,ct,Te),Ut=new Pg(N,Ge,Te,vt),K=new I0(N,ye,Ge),xt=new X0(N,ye,Ge),Ge.programs=nt.programs,L.capabilities=Te,L.extensions=ye,L.properties=Vt,L.renderLists=mt,L.shadowMap=pt,L.state=vt,L.info=Ge}M!==An&&(O=new $0(M,e.width,e.height,o,s,r));let lt=new Mc(L,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(y){y!==void 0&&(bt=y,this.setSize(At,Ot,!1))},this.getSize=function(y){return y.set(At,Ot)},this.setSize=function(y,I,q=!0){if(lt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=y,Ot=I,e.width=Math.floor(y*bt),e.height=Math.floor(I*bt),q===!0&&(e.style.width=y+"px",e.style.height=I+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(At*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(y,I,q){At=y,Ot=I,bt=q,e.width=Math.floor(y*q),e.height=Math.floor(I*q),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(M===An){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ot)},this.getViewport=function(y){return y.copy(Gt)},this.setViewport=function(y,I,q,H){y.isVector4?Gt.set(y.x,y.y,y.z,y.w):Gt.set(y,I,q,H),vt.viewport(ot.copy(Gt).multiplyScalar(vn()).round())},this.getScissor=function(y){return y.copy(pe)},this.setScissor=function(y,I,q,H){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,I,q,H),vt.scissor(Pt.copy(pe).multiplyScalar(vn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(y){vt.setScissorTest(_e=y)},this.setOpaqueSort=function(y){Jt=y},this.setTransparentSort=function(y){ge=y},this.getClearColor=function(y){return y.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,q=!0){let H=0;if(y){let V=!1;if(at!==null){let _t=at.texture.format;V=p.has(_t)}if(V){let _t=at.texture.type,It=f.has(_t),yt=C.getClearColor(),Et=C.getClearAlpha(),Ft=yt.r,ee=yt.g,le=yt.b;It?(S[0]=Ft,S[1]=ee,S[2]=le,S[3]=Et,N.clearBufferuiv(N.COLOR,0,S)):(R[0]=Ft,R[1]=ee,R[2]=le,R[3]=Et,N.clearBufferiv(N.COLOR,0,R))}else H|=N.COLOR_BUFFER_BIT}I&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C.dispose(),mt.dispose(),j.dispose(),Xt.dispose(),Vt.dispose(),w.dispose(),ct.dispose(),z.dispose(),dt.dispose(),Ut.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",W),lt.removeEventListener("sessionend",rt),ut.stop()};function Lt(y){y.preventDefault(),ec("WebGLRenderer: Context Lost."),U=!0}function $t(){ec("WebGLRenderer: Context Restored."),U=!1;let y=Ge.autoReset,I=pt.enabled,q=pt.autoUpdate,H=pt.needsUpdate,V=pt.type;Qt(),Ge.autoReset=y,pt.enabled=I,pt.autoUpdate=q,pt.needsUpdate=H,pt.type=V}function St(y){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function xe(y){let I=y.target;I.removeEventListener("dispose",xe),We(I)}function We(y){v(y),Vt.remove(y)}function v(y){let I=Vt.get(y).programs;I!==void 0&&(I.forEach(function(q){nt.releaseProgram(q)}),y.isShaderMaterial&&nt.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,q,H,V,_t){I===null&&(I=_n);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,yt=Gn(y,I,q,H,V);vt.setMaterial(H,It);let Et=q.index,Ft=1;if(H.wireframe===!0){if(Et=z.getWireframeAttribute(q),Et===void 0)return;Ft=2}let ee=q.drawRange,le=q.attributes.position,Dt=ee.start*Ft,ce=(ee.start+ee.count)*Ft;_t!==null&&(Dt=Math.max(Dt,_t.start*Ft),ce=Math.min(ce,(_t.start+_t.count)*Ft)),Et!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Et.count)):le!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,le.count));let Ye=ce-Dt;if(Ye<0||Ye===1/0)return;dt.setup(V,H,yt,q,Et);let Pe,Ce=K;if(Et!==null&&(Pe=_.get(Et),Ce=xt,Ce.setIndex(Pe)),V.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*vn()),Ce.setMode(N.LINES)):Ce.setMode(N.TRIANGLES);else if(V.isLine){let un=H.linewidth;un===void 0&&(un=1),vt.setLineWidth(un*vn()),V.isLineSegments?Ce.setMode(N.LINES):V.isLineLoop?Ce.setMode(N.LINE_LOOP):Ce.setMode(N.LINE_STRIP)}else V.isPoints?Ce.setMode(N.POINTS):V.isSprite&&Ce.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let un=V._multiDrawStarts,Nt=V._multiDrawCounts,Sn=V._multiDrawCount,ve=Et?_.get(Et).bytesPerElement:1,Yi=Vt.get(H).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)Yi.setValue(N,"_gl_DrawID",dn),Ce.render(un[dn]/ve,Nt[dn])}else if(V.isInstancedMesh)Ce.renderInstances(Dt,Ye,V.count);else if(q.isInstancedBufferGeometry){let un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,un);Ce.renderInstances(Dt,Ye,Nt)}else Ce.render(Dt,Ye)};function D(y,I,q,H){G!==null&&y.isNodeMaterial&&G.setObject(H,y),He===!0&&Q.setState(y,q,!1),y.transparent===!0&&y.side===kn&&y.forceSinglePass===!1?(y.side=cn,y.needsUpdate=!0,Ne(y,I,H),y.side=Xi,y.needsUpdate=!0,Ne(y,I,H),y.side=kn):Ne(y,I,H)}this.compile=function(y,I,q=null){q===null&&(q=y),G!==null&&G.renderStart(y,I,q),E=j.get(q),E.init(I),b.push(E),q.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),y!==q&&y.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),en=this.localClippingEnabled,He=Q.init(this.clippingPlanes,en),He===!0&&Q.setGlobalState(this.clippingPlanes,I),G!==null&&pt.render(E.state.shadowsArray,q,I);let H=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let yt=_t[It];D(yt,q,I,V),H.add(yt)}else D(_t,q,I,V),H.add(_t)}),E=b.pop(),G!==null&&G.renderEnd(),H},this.compileAsync=function(y,I,q=null){let H=this.compile(y,I,q);return new Promise(V=>{function _t(){if(H.forEach(function(It){let Et=Vt.get(It).currentProgram;(Et===void 0||Et.isReady())&&H.delete(It)}),H.size===0){V(y);return}setTimeout(_t,10)}ye.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let B=null;function F(y){B&&B(y)}function W(){ut.stop()}function rt(){ut.start()}let ut=new yu;ut.setAnimationLoop(F),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(y){B=y,lt.setAnimationLoop(y),y===null?ut.stop():ut.start()},lt.addEventListener("sessionstart",W),lt.addEventListener("sessionend",rt),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(y,I);let q=lt.enabled===!0&&lt.isPresenting===!0,H=O!==null&&(at===null||q)&&O.begin(L,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(I),I=lt.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,I,at),E=j.get(y,b.length),E.init(I),E.state.textureUnits=Xt.getTextureUnits(),b.push(E),Re.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?De.setFromArrayCamera(I):se.setFromProjectionMatrix(Re,Un,I.reversedDepth),en=this.localClippingEnabled,He=Q.init(this.clippingPlanes,en),A=mt.get(y,g.length),A.init(),g.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let It=L.xr.getDepthSensingMesh();It!==null&&gt(It,I,-1/0,L.sortObjects)}gt(y,I,0,L.sortObjects),A.finish(),G!==null&&G.updateLights(E.state.lightsArray),L.sortObjects===!0&&A.sort(Jt,ge),yn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,yn&&C.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),He===!0&&Q.beginShadows();let V=E.state.shadowsArray;if(pt.render(V,y,I),He===!0&&Q.endShadows(),(H&&O.hasRenderPass())===!1){let It=A.opaque,yt=A.transmissive;if(E.setupLights(),I.isArrayCamera){let Et=I.cameras;if(yt.length>0)for(let Ft=0,ee=Et.length;Ft<ee;Ft++){let le=Et[Ft];zt(It,yt,y,le)}yn&&C.render(y);for(let Ft=0,ee=Et.length;Ft<ee;Ft++){let le=Et[Ft];Ct(A,y,le,le.viewport)}}else yt.length>0&&zt(It,yt,y,I),yn&&C.render(y),Ct(A,y,I)}at!==null&&X===0&&(Xt.updateMultisampleRenderTarget(at),Xt.updateRenderTargetMipmap(at)),H&&O.end(L),y.isScene===!0&&y.onAfterRender(L,y,I),dt.resetDefaultState(),Z=-1,it=null,b.pop(),b.length>0?(E=b[b.length-1],Xt.setTextureUnits(E.state.textureUnits),He===!0&&Q.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,G!==null&&G.renderEnd()};function gt(y,I,q,H){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let It=I.isArrayCamera?De:se;if(!y.frustumCulled||y.intersectsFrustum(It)){H&&fe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Re);let yt=ct.update(y),Et=y.material;Et.visible&&A.push(y,yt,Et,q,fe.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let It=I.isArrayCamera?De:se;if(!y.frustumCulled||y.intersectsFrustum(It)){let yt=ct.update(y),Et=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),fe.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),fe.copy(yt.boundingSphere.center)),fe.applyMatrix4(y.matrixWorld).applyMatrix4(Re)),Array.isArray(Et)){let Ft=yt.groups;for(let ee=0,le=Ft.length;ee<le;ee++){let Dt=Ft[ee],ce=Et[Dt.materialIndex];ce&&ce.visible&&A.push(y,yt,ce,q,fe.z,Dt,I)}}else Et.visible&&A.push(y,yt,Et,q,fe.z,null,I)}}}let _t=y.children;for(let It=0,yt=_t.length;It<yt;It++)gt(_t[It],I,q,H)}function Ct(y,I,q,H){let{opaque:V,transmissive:_t,transparent:It}=y;E.setupLightsView(q),He===!0&&Q.setGlobalState(L.clippingPlanes,q),H&&vt.viewport(ot.copy(H)),V.length>0&&ne(V,I,q),_t.length>0&&ne(_t,I,q),It.length>0&&ne(It,I,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function zt(y,I,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Dt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new In(1,1,{generateMipmaps:!0,type:Dt?Jn:An,minFilter:yi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let _t=E.state.transmissionRenderTarget[H.id],It=H.viewport||ot;_t.setSize(It.z*L.transmissionResolutionScale,It.w*L.transmissionResolutionScale);let yt=L.getRenderTarget(),Et=L.getActiveCubeFace(),Ft=L.getActiveMipmapLevel();L.setRenderTarget(_t),L.getClearColor($),Mt=L.getClearAlpha(),Mt<1&&L.setClearColor(16777215,.5),L.clear(),yn&&C.render(q);let ee=L.toneMapping;L.toneMapping=ai;let le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),He===!0&&Q.setGlobalState(L.clippingPlanes,H),ne(y,q,H),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,Ye=I.length;ce<Ye;ce++){let Pe=I[ce],{object:Ce,geometry:un,material:Nt,group:Sn}=Pe;if(Nt.side===kn&&Ce.layers.test(H.layers)){let ve=Nt.side;Nt.side=cn,Nt.needsUpdate=!0,kt(Ce,q,H,un,Nt,Sn),Nt.side=ve,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}L.setRenderTarget(yt,Et,Ft),L.setClearColor($,Mt),le!==void 0&&(H.viewport=le),L.toneMapping=ee}function ne(y,I,q){let H=I.isScene===!0?I.overrideMaterial:null;for(let V=0,_t=y.length;V<_t;V++){let It=y[V],{object:yt,geometry:Et,group:Ft}=It,ee=It.material;ee.allowOverride===!0&&H!==null&&(ee=H),yt.layers.test(q.layers)&&kt(yt,I,q,Et,ee,Ft)}}function kt(y,I,q,H,V,_t){G!==null&&V.isNodeMaterial&&G.setObject(y,V),y.onBeforeRender(L,I,q,H,V,_t),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(L,I,q,H,y,_t),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,L.renderBufferDirect(q,I,H,V,y,_t),V.side=Xi,V.needsUpdate=!0,L.renderBufferDirect(q,I,H,V,y,_t),V.side=kn):L.renderBufferDirect(q,I,H,V,y,_t),y.onAfterRender(L,I,q,H,V,_t)}function Wt(y){let I=0;for(let q of y)q.texture!==null&&I++;return I}function Ne(y,I,q){I.isScene!==!0&&(I=_n);let H=Vt.get(y),V=E.state.lights,_t=E.state.shadowsArray,It=V.state.version,yt=nt.getParameters(y,V.state,_t,I,q,E.state.lightProbeGridArray),Et=nt.getProgramCacheKey(yt),Ft=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;let ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=w.get(y.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",xe),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let le=Ft.get(Et);if(le!==void 0){if(H.currentProgram===le&&H.lightsStateVersion===It)return Rn(y,yt),le}else yt.uniforms=nt.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,q,yt),y.onBeforeCompile(yt,L),le=nt.acquireProgram(yt,Et),Ft.set(Et,le),H.uniforms=yt.uniforms;let Dt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),Rn(y,yt),H.needsLights=Fe(y),H.lightsStateVersion=It,H.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.lightProbe.value=V.state.probe,Dt.sunLights.value=V.state.sun,Dt.sunLightShadows.value=V.state.sunShadow,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.sunShadowMatrix.value=V.state.sunShadowMatrix,Dt.sunShadowCascade.value=V.state.sunShadowCascade,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Wt(E.state.lightProbeGridArray),H.currentProgram=le,H.uniformsList=null,le}function Mn(y,I,q,H,V){let _t=Vt.get(y),It=_t.currentProgram.id+","+H+","+V,yt=_t.programVariants.get(It);return yt===void 0?(yt=Ne(y,I,q),_t.programVariants.set(It,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=V),yt}function En(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Ws.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Rn(y,I){let q=Vt.get(y);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Gn(y,I,q,H,V){I.isScene!==!0&&(I=_n),Xt.resetTextureUnits();let _t=I.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,yt=at===null?L.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:he.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=w.get(H.envMap||It,Et),ee=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,Ye=!!q.morphAttributes.color,Pe=ai;H.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Pe=L.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,un=Ce!==void 0?Ce.length:0,Nt=Vt.get(H),Sn=E.state.lights;if(He===!0&&(en===!0||y!==it)){let ze=y===it&&H.id===Z;Q.setState(H,y,ze)}let ve=!1,Yi=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Sn.state.version||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==Ft||H.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==ee||Nt.vertexTangents!==le||Nt.morphTargets!==Dt||Nt.morphNormals!==ce||Nt.morphColors!==Ye||Nt.morphTargetsCount!==un||Nt.numLightProbeGrids!==Wt(E.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==Pe)&&(Yi=!0):(ve=!0,Nt.__version=H.version);let dn=Nt.currentProgram;(ve===!0||Yi===!0)&&(dn=Yi===!0?Mn(H,I,V,yt,Pe):Ne(H,I,V),G&&H.isNodeMaterial&&G.onUpdateProgram(H,dn,Nt));let Xr=!1,Pi=!1,Zi=!1,me=dn.getUniforms(),ln=Nt.uniforms;if(vt.useProgram(dn.program)&&(Xr=!0,Pi=!0,Zi=!0),H.id!==Z&&(Z=H.id,Pi=!0),Xr||it!==y){vt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),me.setValue(N,"projectionMatrix",y.projectionMatrix),me.setValue(N,"viewMatrix",y.matrixWorldInverse);let sn=me.map.cameraPosition;sn!==void 0&&sn.setValue(N,Ee.setFromMatrixPosition(y.matrixWorld)),Te.logarithmicDepthBuffer&&me.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&me.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),it!==y&&(it=y,Pi=!0,Zi=!0)}if(Nt.needsLights&&(Sn.state.sunShadowMap.length>0&&me.setValue(N,"sunShadowMap",Sn.state.sunShadowMap,Xt),Sn.state.directionalShadowMap.length>0&&me.setValue(N,"directionalShadowMap",Sn.state.directionalShadowMap,Xt),Sn.state.spotShadowMap.length>0&&me.setValue(N,"spotShadowMap",Sn.state.spotShadowMap,Xt),Sn.state.pointShadowMap.length>0&&me.setValue(N,"pointShadowMap",Sn.state.pointShadowMap,Xt)),V.isSkinnedMesh){me.setOptional(N,V,"bindMatrix"),me.setOptional(N,V,"bindMatrixInverse");let ze=V.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),me.setValue(N,"boneTexture",ze.boneTexture,Xt))}V.isBatchedMesh&&(me.setOptional(N,V,"batchingTexture"),me.setValue(N,"batchingTexture",V._matricesTexture,Xt),me.setOptional(N,V,"batchingIdTexture"),me.setValue(N,"batchingIdTexture",V._indirectTexture,Xt),me.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(N,"batchingColorTexture",V._colorsTexture,Xt));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&et.update(V,q,dn),(Pi||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,me.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(ln.envMapIntensity.value=I.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Lg()),Pi){if(me.setValue(N,"toneMappingExposure",L.toneMappingExposure),Nt.needsLights&&ke(ln,Zi),_t&&H.fog===!0&&ft.refreshFogUniforms(ln,_t),ft.refreshMaterialUniforms(ln,H,bt,Ot,E.state.transmissionRenderTarget[y.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ze=T,sn=0;for(let ci of E.state.lightProbeGridArray)ci.texture!==null&&(ze.textures[sn]=ci.texture,ze.min[sn]=ci.boundingBox.min,ze.max[sn]=ci.boundingBox.max,ze.resolution[sn]=ci.resolution,sn++);for(let ci in ze)ze[ci].length=sn;ln.probesSH.value=ze.textures,ln.probesMin.value=ze.min,ln.probesMax.value=ze.max,ln.probesResolution.value=ze.resolution}Ws.upload(N,En(Nt),ln,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ws.upload(N,En(Nt),ln,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&me.setValue(N,"center",V.center),me.setValue(N,"modelViewMatrix",V.modelViewMatrix),me.setValue(N,"normalMatrix",V.normalMatrix),me.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let ze=H.uniformsGroups;for(let sn=0,ci=ze.length;sn<ci;sn++){let Fc=ze[sn];Ut.update(Fc,dn),Ut.bind(Fc,dn)}}return dn}function ke(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Fe(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,I,q){let H=Vt.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(y.texture).__webglTexture=I,Vt.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let q=Vt.get(y);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,q=0){at=y,tt=I,X=q;let H=null,V=!1,_t=!1;if(y){let yt=Vt.get(y);if(yt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),ot.copy(y.viewport),Pt.copy(y.scissor),Zt=y.scissorTest,vt.viewport(ot),vt.scissor(Pt),vt.setScissorTest(Zt),Z=-1;return}else if(yt.__webglFramebuffer===void 0)Xt.setupRenderTarget(y);else if(yt.__hasExternalTextures)Xt.rebindTextures(y,Vt.get(y.texture).__webglTexture,Vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ee=y.depthTexture;if(yt.__boundDepthTexture!==ee){if(ee!==null&&Vt.has(ee)&&(y.width!==ee.image.width||y.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(y)}}let Et=y.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);let Ft=Vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[I])?H=Ft[I][q]:H=Ft[I],V=!0):y.samples>0&&Xt.useMultisampledRTT(y)===!1?H=Vt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[q]:H=Ft,ot.copy(y.viewport),Pt.copy(y.scissor),Zt=y.scissorTest}else ot.copy(Gt).multiplyScalar(bt).floor(),Pt.copy(pe).multiplyScalar(bt).floor(),Zt=_e;if(q!==0&&(H=J),vt.bindFramebuffer(N.FRAMEBUFFER,H)&&vt.drawBuffers(y,H),vt.viewport(ot),vt.scissor(Pt),vt.setScissorTest(Zt),V){let yt=Vt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,q)}else if(_t){let yt=I;for(let Et=0;Et<y.textures.length;Et++){let Ft=Vt.get(y.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Ft.__webglTexture,q,yt)}}else if(y!==null&&q!==0){let yt=Vt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,q)}Z=-1};function hn(y){let I=Vt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=Te.textureFormatReadable(y.format),I.__typeReadable=Te.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,q,H,V,_t,It,yt=0){if(!(y&&y.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(N.FRAMEBUFFER,Et);try{let Ft=y.textures[yt],ee=Ft.format,le=Ft.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Dt=hn(Ft);if(Dt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-H&&q>=0&&q<=y.height-V&&N.readPixels(I,q,H,V,ht.convert(ee),ht.convert(le),_t)}finally{let Ft=at!==null?Vt.get(at).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=function(y,I,q,H,V,_t,It,yt=0){return Ii(this,null,function*(){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et)if(I>=0&&I<=y.width-H&&q>=0&&q<=y.height-V){vt.bindFramebuffer(N.FRAMEBUFFER,Et);let Ft=y.textures[yt],ee=Ft.format,le=Ft.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Dt=hn(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ce),N.bufferData(N.PIXEL_PACK_BUFFER,_t.byteLength,N.STREAM_READ),N.readPixels(I,q,H,V,ht.convert(ee),ht.convert(le),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ye=at!==null?Vt.get(at).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Ye);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),yield Xh(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_t),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ce),N.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")})},this.copyFramebufferToTexture=function(y,I=null,q=0){let H=Math.pow(2,-q),V=Math.floor(y.image.width*H),_t=Math.floor(y.image.height*H),It=I!==null?I.x:0,yt=I!==null?I.y:0;Xt.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,It,yt,V,_t),vt.unbindTexture()},this.copyTextureToTexture=function(y,I,q=null,H=null,V=0,_t=0){let It,yt,Et,Ft,ee,le,Dt,ce,Ye,Pe=y.isCompressedTexture?y.mipmaps[_t]:y.image;if(q!==null)It=q.max.x-q.min.x,yt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,ee=q.min.y,le=q.isBox3?q.min.z:0;else{let me=Math.pow(2,-V);It=Math.floor(Pe.width*me),yt=Math.floor(Pe.height*me),y.isDataArrayTexture?Et=Pe.depth:y.isData3DTexture?Et=Math.floor(Pe.depth*me):Et=1,Ft=0,ee=0,le=0}H!==null?(Dt=H.x,ce=H.y,Ye=H.z):(Dt=0,ce=0,Ye=0);let Ce=ht.convert(I.format),un=ht.convert(I.type),Nt;I.isData3DTexture?(Xt.setTexture3D(I,0),Nt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Xt.setTexture2DArray(I,0),Nt=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(I,0),Nt=N.TEXTURE_2D),vt.activeTexture(N.TEXTURE0),vt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),vt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),vt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let Sn=vt.getParameter(N.UNPACK_ROW_LENGTH),ve=vt.getParameter(N.UNPACK_IMAGE_HEIGHT),Yi=vt.getParameter(N.UNPACK_SKIP_PIXELS),dn=vt.getParameter(N.UNPACK_SKIP_ROWS),Xr=vt.getParameter(N.UNPACK_SKIP_IMAGES);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Pe.width),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pe.height),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),vt.pixelStorei(N.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let Pi=y.isDataArrayTexture||y.isData3DTexture,Zi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let me=Vt.get(y),ln=Vt.get(I),Vn=Vt.get(me.__renderTarget),ze=Vt.get(ln.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Vn.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let sn=0;sn<Et;sn++)Pi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.get(y).__webglTexture,V,le+sn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.get(I).__webglTexture,_t,Ye+sn)),N.blitFramebuffer(Ft,ee,Ft+It,ee+yt,Dt,ce,Dt+It,ce+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Vt.has(y)){let me=Vt.get(y),ln=Vt.get(I);vt.bindFramebuffer(N.READ_FRAMEBUFFER,P),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Y);for(let Vn=0;Vn<Et;Vn++)Pi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,V,le+Vn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,V),Zi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,_t,Ye+Vn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,_t),V!==0?N.blitFramebuffer(Ft,ee,Ft+It,ee+yt,Dt,ce,Dt+It,ce+yt,N.COLOR_BUFFER_BIT,N.NEAREST):Zi?N.copyTexSubImage3D(Nt,_t,Dt,ce,Ye+Vn,Ft,ee,It,yt):N.copyTexSubImage2D(Nt,_t,Dt,ce,Ft,ee,It,yt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Nt,_t,Dt,ce,Ye,It,yt,Et,Ce,un,Pe.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,_t,Dt,ce,Ye,It,yt,Et,Ce,Pe.data):N.texSubImage3D(Nt,_t,Dt,ce,Ye,It,yt,Et,Ce,un,Pe):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_t,Dt,ce,It,yt,Ce,un,Pe.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_t,Dt,ce,Pe.width,Pe.height,Ce,Pe.data):N.texSubImage2D(N.TEXTURE_2D,_t,Dt,ce,It,yt,Ce,un,Pe);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Sn),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Yi),vt.pixelStorei(N.UNPACK_SKIP_ROWS,dn),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,Xr),_t===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(y){Vt.get(y).__webglFramebuffer===void 0&&Xt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xt.setTextureCube(y,0):y.isData3DTexture?Xt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xt.setTexture2DArray(y,0):Xt.setTexture2D(y,0),vt.unbindTexture()},this.resetState=function(){tt=0,X=0,at=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function ae(i,t){let e=new Array(i).fill(0);for(let[n,s,r]of t)for(let a=n;a<s&&a<i;a++)e[a]=r;return e}var Sc={width:76,halfDepth:4,theme:"kitchen",heights:ae(76,[[0,1,1],[1,17,2],[17,18,1],[28,29,1],[29,43,2],[43,44,1],[54,55,1],[55,73,2],[73,74,1],[62,66,4]]),cake:{x0:62,x1:66,h:2},start:{x0:5,x1:8},goal:{x0:62,x1:66},steam:[{cx:23,w:3.2,base:0,top:30,lift:15,phase:0},{cx:49,w:3.2,base:0,top:30,lift:15,phase:2.1},{cx:70,w:3,base:2,top:30,lift:15,phase:4}],trees:[],bounds:{minX:-40,maxX:110,maxY:26},camera:{offset:[7,5.5,15],roll:0,fov:45}},Dg=bn(rn({},Sc),{cake:null,steam:void 0,heights:ae(76,[[0,1,1],[1,17,2],[17,18,1],[28,29,1],[29,43,2],[43,44,1],[54,55,1],[55,73,2],[73,74,1],[8,16,4]]),start:{x0:3,x1:6},goal:{x0:-50,x1:-46},noGoal:!0}),Ys=[{id:1,name:"First Flight",tagline:"Try to land!",width:30,halfDepth:4,heights:ae(30,[[0,2,1],[2,24,3],[24,26,2],[26,28,1]]),start:{x0:5,x1:8},goal:{x0:16,x1:20},trees:[[3,-3],[9,-4],[12,-3],[22,-4],[23,-3],[10,-2],[21,-2]],bounds:{minX:-40,maxX:70,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:2,name:"Island Hop",tagline:"Warm up!",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},arrow:{x:10.5,z:.4},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:3,name:"The Gate",tagline:"Adjusting Piece",width:62,halfDepth:4,heights:ae(62,[[0,2,1],[2,18,3],[18,20,2],[26,30,3],[38,40,2],[40,58,3],[58,60,1]]),ceil:ae(62,[[26,30,10]]),wallTop:36,start:{x0:5,x1:8},goal:{x0:46,x1:50},trees:[[3,-3],[12,-4],[16,-3],[41,-4],[43,-3],[54,-4],[56,-3]],bounds:{minX:-40,maxX:100,maxY:33},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:4,name:"Tight Squeeze",tagline:"Ring of Rocket",width:66,halfDepth:4,heights:ae(66,[[0,2,1],[2,18,3],[18,20,2],[26,27,2],[27,29,3],[29,31,9],[31,33,3],[33,34,2],[40,42,2],[42,62,3],[62,64,1]]),wall:{x0:29,x1:31,ground:3,lo:9,hi:12},ceil:ae(66,[[29,31,12]]),wallTop:34,start:{x0:5,x1:8},goal:{x0:50,x1:54},trees:[[3,-3],[12,-4],[16,-3],[44,-4],[47,-3],[58,-4],[60,-3]],bounds:{minX:-40,maxX:110,maxY:31},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:5,name:"Trust Issues",tagline:"Don't trust everything!",width:30,halfDepth:4,heights:ae(30,[[0,2,1],[2,24,3],[24,26,2],[26,28,1]]),start:{x0:5,x1:8},goal:{x0:16,x1:20},goalMoves:[{x0:10,x1:14}],trees:[[3,-3],[9,-4],[12,-3],[22,-4],[23,-3],[10,-2],[21,-2]],bounds:{minX:-40,maxX:70,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:6,name:"Hungry Rocket",tagline:"Run-Eat-Run",width:106,halfDepth:4,heights:ae(106,[[0,2,1],[2,16,3],[16,18,2],[28,30,2],[30,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,2],[84,86,2],[86,104,3],[104,106,1]]),start:{x0:5,x1:8},goal:{x0:94,x1:98},fuel:{max:100,burn:19,refill:22},fuelPads:[{x0:34,x1:38},{x0:62,x1:66}],trees:[[3,-3],[12,-4],[31,-4],[42,-3],[59,-4],[70,-3],[87,-4],[100,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:7,name:"Pressure Plate",tagline:"Think outside the box!",width:42,halfDepth:4,heights:ae(42,[[0,2,1],[2,38,3],[38,40,2],[40,42,1]]),start:{x0:4,x1:7},goal:{x0:25,x1:29},gate:{x0:16,x1:18,top:50,openH:7,openSpeed:1.5,closeSpeed:2.5,pad:{x0:9,x1:12}},trees:[[3,-3],[14,-4],[21,-3],[23,-4],[33,-4],[35,-3]],bounds:{minX:-40,maxX:100,maxY:90},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:8,name:"Night Flight",tagline:"Grandpa session!",width:100,halfDepth:4,night:!0,heights:ae(100,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,70,3],[70,72,2],[82,84,2],[84,96,3],[96,98,2]]),start:{x0:5,x1:8},goal:{x0:62,x1:66},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[40,-3],[60,-4],[68,-3],[86,-4],[92,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:9,name:"Windy Day",tagline:"It's cold today.",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wind:{dir:-1,a0:1,a1:7.5,y0:3,y1:26,thrustMin:.58},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:10,name:"Gale Force",tagline:"I SAID IT'S VERY COLD!!!",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wind:{dir:1,a0:1,a1:7.5,y0:3,y1:26,thrustMin:.58},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:11,name:"Slingshot effect",tagline:"This is why you shouldn't skip physics class.",width:56,halfDepth:4,heights:ae(56,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,52,3],[52,54,1]]),start:{x0:5,x1:8},goal:{x0:40,x1:44},landing:{vy:22,vx:13},sling:{h:4.2,spin:6.3,chargeTime:1.8,vMin:4,vMax:22},howto:{desktop:"Hold \u2191 to stop the spin &amp; charge power, release to launch &nbsp;\xB7&nbsp; \u2190 \u2192 rotate in flight &nbsp;\xB7&nbsp; One shot, no fuel!",touch:"Hold anywhere to charge power, release to launch &nbsp;\xB7&nbsp; \u25C0 \u25B6 rotate in flight"},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[47,-3],[49,-4]],bounds:{minX:-40,maxX:100,maxY:70},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:12,name:"Upside Down",tagline:"There's a glitch in the software.",width:76,halfDepth:4,heights:ae(76,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,1]]),start:{x0:5,x1:8},goal:{x0:63,x1:67},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[41,-3],[60,-4],[70,-3]],bounds:{minX:-40,maxX:120,maxY:60},camera:{offset:[7,5.5,15],roll:Math.PI,fov:45}},{id:13,name:"Moving Island",tagline:"Why won't it stay still?",width:76,halfDepth:4,heights:ae(76,[[0,2,1],[2,18,3],[18,20,2]]),mover:{bx:38,heights:ae(18,[[0,2,2],[2,16,3],[16,18,1]]),amp:7,period:6},start:{x0:5,x1:8},goal:{x0:44,x1:48},trees:[[3,-3],[12,-4],[16,-3]],bounds:{minX:-40,maxX:110,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:14,name:"Low Ceiling",tagline:"Duck!",width:78,halfDepth:4,heights:ae(78,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,74,3],[74,76,1]]),ceil:ae(78,[[0,78,8.5]]),wallTop:11.5,ceilK:[-4,-1],roof:!0,start:{x0:5,x1:8},goal:{x0:64,x1:68},trees:[],bounds:{minX:-1,maxX:79,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:15,name:"Lost Rocket",tagline:"The Lost rocket",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},blind:{camX:44,revealX:32},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:16,name:"Mirror Mirror",tagline:"Copycat!",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[27,30,7],[32,34,2],[34,54,3],[54,56,1]]),tall:ae(58,[[27,30,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},mirror:{axis:25.25},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The pale rocket copies you in reverse: don't touch it!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The pale rocket copies you in reverse: don't touch it!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:40},camera:{offset:[9,7,28],roll:0,fov:45}},{id:17,name:"Tower Landing",tagline:"Don't look down!",width:40,halfDepth:4,heights:ae(40,[[0,16,1],[24,28,1],[30,34,1],[28,30,32]]),tall:ae(40,[[28,30,1]]),tallK:[-1,1],start:{x0:5,x1:8},goal:{x0:28,x1:30},wind:{dir:-1,a0:.8,a1:5,y0:3,y1:80,thrustMin:.6},beamH:30,trees:[[3,-3],[12,-4],[25,-3],[32,-4]],bounds:{minX:-40,maxX:80,maxY:70},camera:{offset:[8,7,22],roll:0,fov:45}},{id:18,name:"Storm Cloud",tagline:"It's a bit cloudy",width:50,halfDepth:4,heights:ae(50,[[0,2,1],[2,16,3],[16,18,2],[26,28,2],[28,40,3],[40,42,2]]),mover:{bx:54,heights:ae(18,[[0,2,2],[2,16,3],[16,18,1]]),amp:6,period:7},storm:{period:6,warn:.8},start:{x0:5,x1:8},goal:{x0:60,x1:64},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Lightning: be on the ground when the clouds flash!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Lightning every 6 seconds: be on the ground when the clouds flash!"},trees:[[3,-3],[10,-4],[14,-3],[30,-4],[36,-3]],bounds:{minX:-40,maxX:140,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:19,name:"Wobbly Rocket",tagline:"Who left the fins loose?",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},wobble:{k:.55,bias:.5,freq:.9},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The rocket wobbles: keep correcting it!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The rocket wobbles: keep correcting it!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:20,name:"Two Rockets",tagline:"Double trouble.",width:98,halfDepth:4,heights:ae(98,[[0,2,1],[2,16,3],[16,18,2],[24,26,2],[26,40,3],[40,42,2],[48,50,2],[50,64,3],[64,66,2],[72,74,3],[74,94,4],[94,96,3]]),start:{x0:5,x1:8},goal:{x0:56,x1:60},twin:{start:{x0:30,x1:33},goal:{x0:86,x1:90}},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Both rockets obey: land each on its own black &amp; white block!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Both rockets obey: land each on its own block!"},trees:[[3,-3],[12,-4],[28,-4],[37,-3],[52,-4],[60,-3],[78,-4],[91,-3]],bounds:{minX:-40,maxX:140,maxY:60},camera:{offset:[8,6.5,20],roll:0,fov:45}},{id:21,name:"Rocking Boat",tagline:"Land on the boat, they said.",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2]]),ship:{bx:34,cols:[0,0,0,0,0,0,0,0,0,1.2,1.2,1.2,1.2,1.2,0],base:2.4,waves:[[1.3,3.4,0],[.6,2.1,1.3],[.3,1.3,.7]]},landing:{vy:5,vx:4},start:{x0:5,x1:8},goal:{x0:38,x1:41},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The boat rocks on the waves: time your landing!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The boat rocks on the waves: time your landing!"},trees:[[3,-3],[12,-4],[16,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:22,name:"Gamble",tagline:"This is why you should never ignore advice from adults.",width:106,halfDepth:4,heights:ae(106,[[0,2,1],[2,16,3],[16,18,2],[28,30,2],[30,44,3],[44,46,2],[56,58,2],[58,72,3],[72,74,2],[84,86,2],[86,104,3],[104,106,1]]),start:{x0:5,x1:8},goal:{x0:94,x1:98},fuel:{max:100,burn:19,refill:22,drain:26},fuelPads:[{x0:30,x1:34},{x0:35,x1:39},{x0:40,x1:44},{x0:58,x1:62},{x0:63,x1:67},{x0:68,x1:72}],gamble:{groups:[[0,1,2],[3,4,5]]},trees:[[3,-3],[12,-4],[37,-4],[70,-3],[87,-4],[100,-3]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:23,name:"Slam Dunk",tagline:"Basket-rocket!",width:78,halfDepth:4,heights:ae(78,[[0,2,1],[2,18,3],[18,20,2],[30,32,2],[32,44,3],[44,46,2],[56,58,2],[58,74,3],[74,76,1]]),start:{x0:5,x1:8},goal:{x0:64,x1:68},hoop:{cx:66,rimY:8.6,r0:1.9,r1:1.45,depth:3.6,thick:.4},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Drop through the hoop from above and land on the pad!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Drop through the hoop from above and land on the pad!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[40,-3],[60,-4],[72,-3]],bounds:{minX:-40,maxX:110,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},bn(rn({id:24,name:"Kitchen Chaos",tagline:"Don't burn dinner."},Sc),{howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Steam blows you up: steer through it, mind the ceiling, land on the cake!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Steam blows you up: steer through it, land on the cake!"}}),bn(rn({id:25,name:"Cheap Material",tagline:"Cheap material effect:"},Sc),{heat:{up:.25,down:.1},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Thrusting heats the rocket: let it cool or it burns!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Thrusting heats the rocket: let it cool or it burns!"}}),{id:26,name:"Pirate Ship",tagline:"Arr, ye be warned.",width:110,halfDepth:4,heights:ae(110,[[0,2,1],[2,20,3],[20,22,2],[32,34,2],[34,48,3],[48,50,2],[58,60,2],[60,78,3],[78,80,2]]),start:{x0:5,x1:8},goal:{x0:66,x1:70},pirate:{bx:92,y:1.5,gravity:7,cannons:[{x:.9},{x:2.6},{x:4.3},{x:6}]},volleys:{first:3.5,gap:[2.2,3.4],aim:.8,safeX:27},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Dodge the cannonballs and land between volleys!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Dodge the cannonballs and land between volleys!"},trees:[[3,-3],[12,-4],[17,-3],[37,-4],[44,-3],[63,-4],[74,-3]],bounds:{minX:-40,maxX:120,maxY:60},camera:{offset:[9,7,21],roll:0,fov:45}},{id:27,name:"Save the Base",tagline:"Save the base!",width:110,halfDepth:4,heights:ae(110,[[0,2,1],[2,22,3],[22,24,2],[5,11,6],[34,36,2],[36,54,3],[54,56,2],[78,80,2],[80,98,3],[98,100,2]]),bunker:{x0:5,x1:11,base:3,door:7},start:{x0:6,x1:9},goal:{x0:-50,x1:-46},noGoal:!0,pirate:{bx:62,y:1.5,gravity:7,cannons:[{x:.9},{x:2.6},{x:4.3},{x:6}]},raid:{triggerX:34,slide:46,arrive:2.6,fuse:9,flight:2.6,target:{x:8,y:4.6},base:{x0:4.6,x1:11.4,top:6.3},shots:[0,1,2],gapT:.3},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Crash into the pirate ship before it fires at the base!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Crash into the pirate ship before it fires!"},trees:[[3,-3],[15,-4],[19,-3],[40,-4],[50,-3],[84,-4],[93,-3]],bounds:{minX:-40,maxX:135,maxY:60},camera:{offset:[9,7,21],roll:0,fov:45}},{id:28,name:"Simon Says",tagline:"Simon says",width:100,halfDepth:4,heights:ae(100,[[0,2,1],[2,18,3],[18,20,2],[28,30,2],[30,94,3],[94,96,2]]),start:{x0:5,x1:8},goal:{x0:-50,x1:-46},noGoal:!0,simon:{platforms:[{id:"green",x0:41,x1:45},{id:"yellow",x0:63,x1:67}],screen:{cx:54,w:18,h:9,y:4.2,z:-4},near:26,rounds:3},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Watch the screen, then land on the colours in the same order!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Watch the screen, then land on the colours in the same order!"},trees:[[3,-3],[12,-4],[16,-3],[34,-4],[78,-4],[86,-3],[91,-4]],bounds:{minX:-40,maxX:130,maxY:60},camera:{offset:[9,7,23],roll:0,fov:45}},{id:29,name:"Insert a Coin",tagline:"Insert a coin!",width:56,halfDepth:4,heights:ae(56,[[0,2,1],[2,13,3],[13,15,2],[20,22,2],[22,33,3],[33,35,1],[40,42,2],[42,53,3],[53,55,1]]),start:{x0:5,x1:8},goal:{x0:46,x1:50},fuel:{max:100,burn:19,refill:22},fuelPads:[{x0:9,x1:13},{x0:26,x1:30}],coins:[{x:9,y:7.5},{x:11.5,y:9.5},{x:14,y:9.5},{x:16.5,y:10.5},{x:18.5,y:9.5},{x:21.5,y:8},{x:24,y:6.5},{x:27,y:9.5},{x:30,y:8},{x:33,y:9.5},{x:36,y:10.5},{x:38.5,y:9.5},{x:41.5,y:8},{x:44,y:6.5},{x:47,y:9}],retro:!0,howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block"},trees:[],bounds:{minX:-1,maxX:57,maxY:25},camera:{offset:[0,0,40],roll:0,fov:45,fixed:{cx:28,cy:9,halfW:32,halfH:14}}},bn(rn({id:30,name:"Toasting",tagline:"Fast! I'm already late."},Dg),{toast:{x0:8,x1:16,top:4,thick:2,reach:5.5,rate:.9,sigma:1.3,end:3,win:.6},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Toast both ends of the bread with your flame: brown is good, black is burnt!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Toast both ends of the bread: brown is good, black is burnt!"}}),{id:31,name:"Ligma Gate",tagline:"Nice try",width:104,halfDepth:4,heights:ae(104,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,98,3],[98,100,1]]),start:{x0:5,x1:8},goal:{x0:62,x1:66},runner:{min:35,max:97,flee:12,speed:6.5},howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The landing pad runs away from you: trap it against the edge of the island!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The landing pad runs away: trap it against the edge of the island!"},trees:[[3,-3],[12,-4],[16,-3],[40,-4],[52,-3],[72,-4],[84,-3],[94,-4]],bounds:{minX:-40,maxX:150,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}},{id:32,name:"Aurora Night",tagline:"Look up",width:72,halfDepth:4,heights:ae(72,[[0,2,1],[2,18,3],[18,20,2],[28,30,2],[30,40,3],[40,42,2],[50,52,2],[52,68,3],[68,70,1]]),start:{x0:5,x1:8},goal:{x0:58,x1:62},aurora:!0,howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Take your time and enjoy the lights",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Take your time and enjoy the lights"},trees:[[3,-3],[12,-4],[16,-3],[32,-4],[37,-3],[54,-4],[64,-3]],bounds:{minX:-40,maxX:110,maxY:60},camera:{offset:[8,2.5,18],roll:0,fov:50}},{id:33,name:"Rainy Window",tagline:"Rain, it's done bro! \u{1F44D}",width:58,halfDepth:4,heights:ae(58,[[0,2,1],[2,18,3],[18,20,2],[32,34,2],[34,54,3],[54,56,1]]),start:{x0:5,x1:8},goal:{x0:42,x1:46},rain:!0,howto:{desktop:"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; The window is rainy: land by feel!",touch:"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; The window is rainy: land by feel!"},trees:[[3,-3],[12,-4],[16,-3],[35,-4],[38,-3],[50,-4],[52,-3]],bounds:{minX:-40,maxX:100,maxY:60},camera:{offset:[7,5.5,15],roll:0,fov:45}}];var bc={v:[7.161,-.244,1.5,6.321,-.244,-1.5,7.161,-.244,-1.5,6.321,-.244,1.5,7.161,-.179,1.5,6.321,-.078,1.5,6.321,-.179,1.5,7.161,-.078,1.5,6.321,-.179,-1.5,7.161,-.179,-1.5,6.321,0,1.5,6.321,0,-1.5,6.321,-.078,-1.5,7.161,-.078,-1.5,7.161,0,1.5,6.321,.001,1.5,7.161,.001,1.5,7.161,0,-1.5,7.161,.001,-2.143,7.161,.001,-1.759,6.321,.001,-1.759,6.321,0,-1.759,6.321,.001,-1.5,7.161,.001,-1.5,7.161,0,-1.759,7.161,0,-2.143,6.321,.001,-2.143,6.321,0,-2.143,12.041,-.126,.598,9.677,-.157,1.512,12.041,-.151,.598,9.677,-.11,1.512,9.677,-.063,1.512,10.859,-.057,1.055,12.041,-.076,.598,12.041,-.052,.598,12.041,-.101,.598,9.61,-.47,1.512,6.984,-.321,1.542,7.7,-.47,1.512,7.227,-.321,1.542,2.125,-.052,-2.145,2.125,-.151,-2.145,1.489,-.151,-1.231,1.489,-.144,-1.231,1.489,-.138,-1.231,1.489,-.132,-1.231,1.489,-.126,-1.231,1.489,-.12,-1.231,1.489,-.114,-1.231,1.489,-.107,-1.231,1.489,-.101,-1.231,1.489,-.095,-1.231,1.489,-.089,-1.231,1.489,-.083,-1.231,1.489,-.076,-1.231,1.489,-.07,-1.231,1.489,-.064,-1.231,1.489,-.058,-1.231,1.489,-.052,-1.231,1.807,-.052,-1.688,9.063,-.161,-2.171,9.063,-.146,-2.171,10.135,-.101,-2.145,10.135,-.126,-2.145,3.64,-.642,-2.145,3.64,-.642,-1.231,3.64,-.448,-1.231,3.64,-.448,-2.145,1.174,-.005,-.674,1.221,-.005,-.688,1.221,-.052,-.688,1.127,-.052,-.659,1.127,-.005,-.659,1.726,-.371,-1.231,3.64,-.349,-2.145,3.64,-.47,-1.231,2.125,-.25,-2.145,1.561,-.47,.598,.237,-.371,-.317,1.561,-.47,-.317,.408,-.371,.141,.408,-.052,.141,0,-.101,-.317,.408,-.101,.141,0,-.098,-.317,0,-.095,-.317,0,-.092,-.317,0,-.089,-.317,0,-.086,-.317,0,-.083,-.317,0,-.079,-.317,0,-.076,-.317,0,-.073,-.317,0,-.07,-.317,0,-.067,-.317,0,-.064,-.317,0,-.061,-.317,0,-.058,-.317,0,-.055,-.317,.204,-.052,-.088,0,-.052,-.317,0,-.151,-.317,.237,-.163,-.317,.408,-.151,.141,3.804,-.204,1.512,2.487,-.371,.598,3.804,-.251,1.512,2.487,-.2,.598,2.487,-.151,.598,3.804,-.157,1.512,3.804,-.11,1.512,2.487,-.101,.598,2.487,-.052,.598,3.145,-.057,1.055,3.804,-.063,1.512,1.561,-.448,-.317,1.561,-.448,.598,4.313,-.408,1.512,3.804,-.345,1.512,4.821,-.47,1.512,2.49,-.371,-1.002,1.739,-.371,-.774,.988,-.371,-.545,1.726,-.225,-1.231,1.726,-.2,-1.231,1.726,-.175,-1.231,.237,-.237,-.317,.237,-.225,-.317,.237,-.213,-.317,.237,-.2,-.317,.237,-.188,-.317,.237,-.175,-.317,.188,-.151,-.374,.376,-.151,-.431,.563,-.151,-.488,.751,-.151,-.545,.939,-.151,-.602,1.127,-.151,-.659,1.314,-.151,-.717,0,-.148,-.317,0,-.144,-.317,0,-.141,-.317,0,-.138,-.317,0,-.135,-.317,0,-.132,-.317,0,-.129,-.317,0,-.126,-.317,0,-.123,-.317,0,-.12,-.317,0,-.117,-.317,0,-.114,-.317,0,-.11,-.317,0,-.107,-.317,0,-.104,-.317,.094,-.052,-.345,.188,-.052,-.374,.282,-.052,-.402,.376,-.052,-.431,.469,-.052,-.459,.563,-.052,-.488,.657,-.052,-.517,.751,-.052,-.545,.845,-.052,-.574,.939,-.052,-.602,1.033,-.052,-.631,1.314,-.052,-.717,1.408,-.052,-.745,3.803,-.71,-1.147,3.803,-.71,-1.977,3.64,-.642,.598,3.64,-.642,-.317,10.791,-.794,-2.145,10.791,-.448,-2.145,4.714,-.545,1.512,6.741,-.608,1.512,6.741,-.545,1.512,4.714,-.608,1.512,10.791,-.448,-.317,10.791,-.448,.598,10.791,-.448,-1.231,3.803,-.71,-.317,3.954,-.78,.436,3.803,-.71,.513,3.954,-.78,-.317,3.803,-.71,1.344,9.718,-.76,1.512,9.433,-.863,-1.977,9.433,-.863,1.344,4.53,-1.388,.594,3.954,-.78,1.188,4.53,-1.388,.138,3.954,-.78,-1.821,9.056,-.78,-1.821,9.056,-.78,1.188,3.954,-.78,-1.069,8.137,-.677,1.266,8.325,-.718,1.344,7.948,-.636,1.188,4.53,-1.388,-1.227,4.791,-1.404,-.637,4.53,-1.388,-.772,4.791,-1.404,-.957,7.616,-1.388,-1.227,7.616,-1.388,.594,4.53,-1.388,-.317,4.791,-1.404,.324,6.963,-1.404,-.957,6.963,-1.404,.324,4.791,-1.404,-.317,4.791,-1.404,.004,9.677,-.218,1.512,9.841,-.474,.598,12.041,-.375,.598,10.135,-.25,-1.231,9.841,-.509,-.317,9.841,-.349,-1.231,13.099,-.41,-.317,11.47,-.151,-.774,10.135,-.151,-1.231,10.135,-.138,-1.231,10.135,-.126,-1.231,10.135,-.114,-1.231,10.135,-.101,-1.231,10.135,-.089,-1.231,10.135,-.076,-1.231,10.135,-.064,-1.231,10.135,-.052,-1.231,10.803,-.052,-1.002,11.47,-.052,-.774,12.285,-.052,-.545,13.099,-.052,-.317,13.099,-.076,-.317,13.099,-.101,-.317,13.099,-.126,-.317,13.099,-.151,-.317,13.099,-.2,-.317,10.135,-.225,-1.231,10.135,-.2,-1.231,10.135,-.175,-1.231,10.135,-.151,-1.46,10.135,-.175,-1.46,10.135,-.151,-1.917,10.135,-.151,-2.145,10.135,-.151,-1.688,10.135,-.052,-1.345,10.135,-.052,-1.46,10.135,-.052,-1.574,10.135,-.052,-1.688,10.135,-.052,-1.802,10.135,-.052,-1.917,10.135,-.052,-2.031,10.135,-.076,-2.145,10.135,-.052,-2.145,9.841,-.349,-2.145,10.135,-.25,-2.145,10.135,-.25,-1.46,10.135,-.25,-1.688,9.169,-.391,1.512,13.769,-.41,.369,14.219,-.41,.141,12.041,-.225,.598,9.677,-.188,1.512,12.041,-.175,.598,12.041,-.2,.598,13.769,-.151,.369,13.769,-.175,.369,13.769,-.052,.369,13.769,-.076,.369,12.905,-.052,.483,13.769,-.101,.369,13.769,-.126,.369,14.219,-.126,.141,14.219,-.151,.141,14.219,-.101,.141,14.219,-.076,.141,13.659,-.052,-.088,14.219,-.052,.141,13.769,-.2,.369,13.769,-.225,.369,14.219,-.225,.141,14.219,-.2,.141,14.219,-.175,.141,.408,-.2,.141,1.447,-.052,.369,10.135,-.2,-1.46,10.135,-.225,-1.46,10.135,-.2,-2.145,10.135,-.225,-1.688,10.135,-.2,-1.688,10.135,-.175,-1.688,13.994,-.052,.255,9.718,-.545,1.512,6.741,-.47,1.512,5.781,-.47,1.512,7.356,-.301,1.542,6.741,-.321,1.542,6.498,-.321,1.542,6.255,-.321,1.542,6.126,-.305,1.542,5.997,-.289,1.542,5.997,-.278,1.542,5.997,-.266,1.542,5.997,-.254,1.542,5.997,-.242,1.542,5.997,-.23,1.542,5.997,-.218,1.542,6.741,-.218,1.542,7.484,-.218,1.542,7.484,-.23,1.542,7.484,-.242,1.542,7.484,-.25,1.542,7.484,-.257,1.542,7.484,-.269,1.542,7.484,-.281,1.542,3.804,-.298,1.512,5.272,-.063,1.512,6.741,-.063,1.512,9.677,-.312,1.512,9.677,-.265,1.512,8.209,-.063,1.512,8.887,-.295,-2.171,8.887,-.355,-2.171,5.16,-.355,-2.171,5.16,-.295,-2.171,4.25,-.236,-2.171,4.25,-.176,-2.171,4.25,-.117,-2.171,9.063,-.117,-2.171,9.063,-.131,-2.171,9.063,-.176,-2.171,9.063,-.206,-2.171,9.063,-.236,-2.171,6.13,-.052,-2.145,8.325,-.797,-1.977,8.325,-.552,-.317,7.983,-.442,-.317,7.983,-.442,1.187,9.09,-.586,1.187,9.09,-.586,-1.822,7.983,-.687,-1.822,8.171,-.728,-1.9,9.467,-.669,-1.977,8.359,-.77,-1.977,11.45,-.008,.826,10.859,-.005,1.055,10.859,-.011,1.055,11.45,-.002,.826,12.041,-.005,.598,1.925,-.005,-.902,1.972,-.005,-.917,1.972,-.052,-.917,1.878,-.052,-.888,1.878,-.005,-.888,5.272,-.017,1.512,6.007,-.017,1.512,6.741,-.017,1.512,.516,-.005,-.474,.563,-.005,-.488,.469,-.005,-.459,.423,-.005,-.445,.376,-.005,-.431,1.648,-.005,-1.46,1.807,-.005,-1.688,1.489,-.005,-1.231,2.206,-.005,-.988,2.253,-.005,-1.002,2.253,-.052,-1.002,2.159,-.052,-.974,2.159,-.005,-.974,8.133,-.005,-2.145,10.135,-.005,-2.145,6.13,-.005,-2.145,13.769,-.005,.369,13.882,-.005,.312,13.994,-.005,.255,2.3,-.005,-1.017,2.347,-.005,-1.031,2.347,-.052,-1.031,1.831,-.005,-.874,1.784,-.052,-.859,1.784,-.005,-.859,4.128,-.005,-2.145,2.125,-.005,-2.145,.408,-.005,.141,.927,-.005,.255,1.447,-.005,.369,.798,-.005,-.559,.845,-.005,-.574,.751,-.005,-.545,.204,-.005,-.088,.306,-.005,.026,10.135,-.005,-1.46,10.135,-.005,-1.517,10.135,-.005,-1.574,1.549,-.005,-.788,1.596,-.005,-.802,1.596,-.052,-.802,1.502,-.052,-.774,1.502,-.005,-.774,2.059,-.052,-1.174,1.774,-.005,-1.202,1.774,-.052,-1.202,1.917,-.005,-1.188,2.059,-.005,-1.174,0,-.005,-.317,.102,-.005,-.202,.047,-.005,-.331,.094,-.005,-.345,3.145,-.011,1.055,3.475,-.014,1.284,3.804,-.017,1.512,2.394,-.005,-1.045,2.441,-.005,-1.059,2.441,-.052,-1.059,12.692,-.005,-.431,13.099,-.005,-.317,12.285,-.005,-.545,11.877,-.005,-.659,11.47,-.005,-.774,.329,-.005,-.417,.282,-.005,-.402,12.905,-.005,.484,13.337,-.005,.426,10.135,-.005,-1.345,10.135,-.005,-1.402,13.379,-.005,-.202,13.659,-.005,-.088,.704,-.005,-.531,.657,-.005,-.517,1.967,-.005,.484,2.487,-.005,.598,.892,-.005,-.588,.939,-.005,-.602,10.135,-.005,-1.917,10.135,-.005,-1.974,10.135,-.005,-2.031,1.361,-.005,-.731,1.408,-.005,-.745,1.314,-.005,-.717,2.344,-.052,-1.145,2.202,-.005,-1.159,2.344,-.005,-1.145,11.136,-.005,-.888,10.803,-.005,-1.002,2.113,-.005,-.959,2.066,-.052,-.945,2.066,-.005,-.945,1.632,-.005,-1.217,.61,-.005,-.502,12.473,-.005,.541,2.488,-.005,-1.074,2.535,-.005,-1.088,2.535,-.052,-1.088,7.475,-.017,1.512,8.209,-.017,1.512,13.939,-.005,.026,14.219,-.005,.141,.986,-.005,-.617,1.033,-.005,-.631,1.643,-.005,-.817,1.69,-.005,-.831,1.69,-.052,-.831,1.737,-.005,-.845,1.268,-.005,-.702,2.816,-.008,.826,.235,-.005,-.388,.188,-.005,-.374,10.135,-.005,-1.231,10.135,-.005,-1.288,10.469,-.005,-1.117,2.582,-.005,-1.102,2.629,-.005,-1.117,2.629,-.052,-1.117,1.455,-.005,-.759,9.677,-.017,1.512,10.268,-.014,1.284,10.135,-.005,-1.688,10.135,-.005,-1.745,10.135,-.005,-1.802,10.135,-.005,-1.86,10.135,-.005,-1.631,.141,-.005,-.359,10.135,-.005,-2.088,2.019,-.005,-.931,4.538,-.017,1.512,14.107,-.005,.198,8.943,-.017,1.512,1.08,-.005,-.645,2.487,-.005,-1.131,1.966,-.005,-1.917,3.475,-.008,1.284,3.804,-.011,1.512,4.538,-.011,1.512,5.272,-.011,1.512,6.007,-.011,1.512,6.741,-.011,1.512,7.475,-.011,1.512,8.209,-.011,1.512,8.943,-.011,1.512,9.677,-.011,1.512,10.268,-.008,1.284,12.041,.001,.598,12.473,.001,.541,12.905,.001,.484,13.337,.001,.426,13.769,.001,.369,13.882,.001,.312,13.994,.001,.255,14.107,.001,.198,14.219,.001,.141,13.939,.001,.026,13.659,.001,-.088,13.379,.001,-.202,13.099,.001,-.317,12.692,.001,-.431,12.285,.001,-.545,11.877,.001,-.659,11.47,.001,-.774,11.136,.001,-.888,10.803,.001,-1.002,10.469,.001,-1.117,10.135,.001,-1.231,10.135,.001,-1.288,10.135,.001,-1.345,10.135,.001,-1.402,10.135,.001,-1.46,10.135,.001,-1.517,10.135,.001,-1.574,10.135,.001,-1.631,10.135,.001,-1.688,10.135,.001,-1.745,10.135,.001,-1.802,10.135,.001,-1.86,10.135,.001,-1.917,10.135,.001,-1.974,10.135,.001,-2.031,10.135,.001,-2.088,10.135,.001,-2.145,8.133,.001,-2.145,6.13,.001,-2.145,4.128,.001,-2.145,2.125,.001,-2.145,1.966,.001,-1.917,1.807,.001,-1.688,1.648,.001,-1.46,1.489,.001,-1.231,1.632,.001,-1.217,1.774,.001,-1.202,1.917,.001,-1.188,2.059,.001,-1.174,2.202,.001,-1.159,2.344,.001,-1.145,2.487,.001,-1.131,2.629,.001,-1.117,2.582,.001,-1.102,2.535,.001,-1.088,2.488,.001,-1.074,2.441,.001,-1.059,2.394,.001,-1.045,2.347,.001,-1.031,2.3,.001,-1.017,2.253,.001,-1.002,2.206,.001,-.988,2.159,.001,-.974,2.113,.001,-.959,2.066,.001,-.945,2.019,.001,-.931,1.972,.001,-.917,1.925,.001,-.902,1.878,.001,-.888,1.831,.001,-.874,1.784,.001,-.859,1.737,.001,-.845,1.69,.001,-.831,1.643,.001,-.817,1.596,.001,-.802,1.549,.001,-.788,1.502,.001,-.774,1.455,.001,-.759,1.408,.001,-.745,1.361,.001,-.731,1.314,.001,-.717,1.268,.001,-.702,1.221,.001,-.688,1.174,.001,-.674,1.127,.001,-.659,1.08,.001,-.645,1.033,.001,-.631,.986,.001,-.617,.939,.001,-.602,.892,.001,-.588,.845,.001,-.574,.798,.001,-.559,.751,.001,-.545,.704,.001,-.531,.657,.001,-.517,.61,.001,-.502,.563,.001,-.488,.516,.001,-.474,.469,.001,-.459,.423,.001,-.445,.376,.001,-.431,.329,.001,-.417,.282,.001,-.402,.235,.001,-.388,.188,.001,-.374,.141,.001,-.359,.094,.001,-.345,.047,.001,-.331,0,.001,-.317,.102,.001,-.202,.204,.001,-.088,.306,.001,.026,.408,.001,.141,.927,.001,.255,1.447,.001,.369,1.967,.001,.484,2.487,.001,.598,2.816,-.002,.826,3.145,-.005,1.055,13.584,-.25,.208,9.56,-.25,.065,13.584,-.25,.065,9.56,-.25,.351,13.584,-.25,.351,13.584,.832,.065,13.584,.964,.137,13.584,.832,.137,13.584,.964,.065,13.584,.092,.351,13.584,.434,.351,13.584,.434,.315,13.584,.434,.28,13.584,.434,.244,13.584,.434,.208,13.584,.434,.172,13.584,.434,.137,13.584,.434,.101,13.584,.434,.065,13.584,.092,.065,12.594,.3,.342,12.594,.122,.342,12.594,.122,.351,12.594,.3,.351,10.043,.434,-.099,10.043,-.25,-.099,9.56,.434,.065,9.56,.434,.351,12.601,-.25,-.245,12.601,.434,-.245,13.1,.434,-.099,13.1,-.25,-.099,9.56,.844,.106,9.751,.844,.31,9.56,.844,.31,9.751,.844,.106,10.542,.434,-.245,10.542,-.25,-.245,10.808,.434,-.099,11.572,.434,-.099,12.336,.434,-.099,10.195,.991,-.078,12.949,.991,-.078,13.1,.964,-.099,12.336,.964,-.099,11.572,.964,-.099,10.808,.964,-.099,10.043,.964,-.099,13.385,.991,.069,10.808,.832,-.099,10.043,.832,-.099,13.584,.567,.065,13.1,.567,-.099,13.1,.699,-.099,13.1,.832,-.099,13.584,.699,.065,9.56,.964,.351,13.584,.832,.351,13.584,.964,.351,13.584,.699,.351,13.584,.567,.351,10.043,.567,-.099,9.56,.964,.065,10.043,.699,-.099,13.385,.991,.327,9.759,1.048,.327,9.759,.991,.327,13.385,1.048,.327,9.759,1.048,.069,10.195,1.048,-.078,9.759,.991,.069,13.584,.964,.28,13.584,.964,.208,9.759,1.179,.327,9.759,1.179,.069,12.949,1.048,-.078,13.385,1.048,.069,13.584,.832,.208,13.584,.832,.28,13.584,.816,.274,13.325,.816,.208,13.584,.816,.208,13.325,.816,.274,13.584,.699,.137,13.584,.567,.137,13.325,.816,.142,13.584,.816,.142,13.584,.567,.208,13.584,.567,.28,13.584,.699,.28,13.584,.699,.142,13.325,.582,.142,13.584,.582,.142,13.325,.699,.142,13.325,.582,.274,13.325,.699,.274,13.584,.699,.274,13.584,.582,.274,13.584,.582,.208,13.325,.582,.208,13.325,.699,.208,12.336,.832,-.099,11.572,.832,-.099,11.572,.591,-.086,12.336,.591,-.086,12.336,.591,-.099,11.572,.591,-.099,10.158,.699,-.099,10.158,.591,-.086,10.158,.591,-.099,10.158,.699,-.086,11.572,.808,-.099,10.808,.808,-.086,10.808,.808,-.099,11.572,.808,-.086,10.808,.567,-.099,11.572,.567,-.099,12.985,.591,-.086,12.985,.699,-.086,12.985,.699,-.099,12.985,.591,-.099,12.336,.567,-.099,12.336,.808,-.099,12.336,.808,-.086,10.158,.808,-.099,10.158,.808,-.086,10.808,.591,-.086,10.808,.591,-.099,12.985,.808,-.099,11.572,.699,-.086,12.336,.699,-.086,10.808,.699,-.086,12.985,.808,-.086,10.078,1.234,.304,10.078,1.234,.092,13.385,1.179,.327,13.385,1.179,.069,13.066,1.234,.304,10.283,1.267,.289,12.861,1.267,.289,13.066,1.234,.092,10.426,1.285,.279,10.426,1.285,.117,10.283,1.267,.107,12.861,1.267,.107,12.381,1.304,.141,12.381,1.304,.255,12.718,1.285,.279,12.718,1.285,.117,10.871,1.321,.248,10.763,1.304,.255,12.273,1.321,.248,10.763,1.304,.141,11.1,1.383,.232,11.1,1.383,.165,10.871,1.321,.148,12.273,1.321,.148,12.044,1.383,.232,12.044,1.383,.165,9.56,.554,.31,9.56,.554,.106,9.751,.554,.106,9.751,.554,.31,10.65,-.056,.351,12.594,-.056,.351,10.65,.3,.351,12.594,-.056,.342,10.65,.3,.342,10.65,-.056,.342],t:[0,1,2,0,3,1,4,5,6,4,7,5,0,6,3,0,4,6,8,9,2,8,2,1,6,8,1,6,1,3,2,4,0,2,9,4,10,11,12,10,12,5,12,13,9,12,9,8,5,12,8,5,8,6,9,7,4,9,13,7,14,15,10,14,16,15,13,14,7,13,17,14,7,10,5,7,14,10,11,17,13,11,13,12,20,21,11,20,11,22,15,22,11,15,11,10,17,16,14,17,23,16,24,18,19,24,25,18,11,24,17,11,21,24,17,19,23,17,24,19,26,18,25,26,25,27,26,27,21,26,21,20,21,25,24,21,27,25,15,16,23,15,23,22,19,20,22,19,22,23,18,26,20,18,20,19,28,29,30,28,31,29,28,32,31,28,33,32,33,34,35,33,36,34,33,28,36,37,38,39,37,40,38,41,42,43,41,43,44,41,44,45,41,45,46,41,46,47,41,47,48,41,48,49,41,49,50,41,50,51,41,51,52,41,52,53,41,53,54,41,54,55,41,55,56,41,56,57,41,57,58,58,59,60,58,60,41,61,62,63,61,63,64,65,66,67,65,67,68,69,70,71,69,71,72,69,72,73,74,75,76,74,77,75,78,79,80,78,81,79,82,83,84,82,85,83,82,86,85,82,87,86,82,88,87,82,89,88,82,90,89,82,91,90,82,92,91,82,93,92,82,94,93,82,95,94,82,96,95,82,97,96,82,98,97,82,99,98,99,100,101,99,82,100,102,103,104,105,106,107,105,108,106,105,109,108,105,110,109,111,109,110,111,112,109,111,113,112,111,114,113,111,115,114,78,116,117,78,80,116,78,118,119,78,120,118,107,106,78,75,68,67,80,67,116,80,76,67,79,76,80,76,121,74,76,122,121,76,123,122,76,79,123,42,77,74,42,74,124,42,124,125,42,125,126,42,126,43,123,79,127,123,127,128,123,128,129,123,129,130,123,130,131,123,131,132,123,132,103,103,102,133,103,133,134,103,134,135,103,135,136,103,136,137,103,137,138,103,138,139,43,126,125,43,125,124,43,124,74,123,103,139,43,74,123,43,123,139,133,102,140,133,140,141,133,141,142,133,142,143,133,143,144,133,144,145,133,145,146,133,146,147,133,147,148,133,148,149,133,149,150,133,150,151,133,151,152,133,152,153,133,153,154,133,154,83,133,83,85,133,85,86,133,86,87,133,87,88,133,88,89,133,89,90,133,90,91,133,91,92,133,92,93,133,93,94,133,94,95,133,95,96,133,96,97,133,97,98,133,98,99,133,99,101,133,101,155,133,155,156,133,156,157,133,157,158,133,158,159,133,159,160,133,160,161,133,161,162,133,162,163,133,163,164,133,164,165,133,165,72,133,72,71,133,71,166,133,166,167,134,133,167,135,134,167,136,135,167,137,136,167,138,137,167,139,138,167,59,43,139,59,139,167,65,168,66,65,169,168,116,170,117,116,171,170,172,65,68,172,68,173,174,175,176,174,177,175,67,171,116,37,178,179,37,180,178,37,172,180,177,117,170,181,182,183,181,184,182,66,181,171,66,168,181,183,185,177,186,187,172,186,188,187,171,183,170,171,181,183,187,169,65,187,65,172,175,188,186,175,185,188,175,177,185,182,189,190,182,191,189,187,192,169,187,193,192,185,194,188,185,190,194,169,195,168,169,192,195,168,184,181,168,195,184,183,190,185,183,182,190,196,197,188,196,188,194,196,194,198,199,200,201,199,202,200,194,203,193,194,204,203,184,191,182,184,205,191,203,199,192,203,192,193,190,204,194,190,189,204,192,201,195,192,199,201,195,205,184,195,201,205,206,207,208,207,200,202,207,209,200,207,210,209,207,206,210,201,209,205,201,200,209,191,206,189,191,210,206,204,207,203,204,208,207,205,210,191,205,209,210,203,202,199,203,207,202,189,208,204,189,206,208,211,212,213,214,215,216,214,217,215,218,219,220,218,220,221,218,221,222,218,222,223,218,223,224,218,224,225,218,225,226,218,226,227,218,227,228,218,228,229,218,229,230,218,230,231,218,231,232,218,232,233,218,233,234,218,234,235,236,217,214,236,214,237,236,237,238,236,238,239,236,239,219,236,219,218,236,218,235,240,239,241,240,219,239,64,242,243,64,244,242,64,240,244,64,219,240,64,220,219,64,221,220,64,222,221,64,223,222,64,224,223,64,225,224,64,226,225,64,227,226,64,245,227,64,246,245,64,247,246,64,248,247,64,249,248,64,250,249,64,251,250,251,252,253,251,63,252,251,64,63,215,178,180,215,180,216,216,180,173,216,173,254,255,216,254,216,256,214,216,257,256,216,255,257,258,37,179,258,179,212,212,179,178,212,178,215,217,212,215,217,213,212,217,259,213,217,260,259,261,211,213,261,262,211,261,29,262,29,263,30,29,264,263,29,261,264,265,263,266,265,30,263,267,34,268,34,269,35,34,267,269,270,28,271,270,36,28,272,273,235,272,235,234,272,234,233,272,233,274,275,274,233,275,233,232,275,232,231,275,231,276,275,276,277,278,261,279,278,264,261,280,260,217,280,217,236,280,236,281,282,281,236,282,236,235,282,235,273,283,79,81,283,127,79,283,128,127,283,129,128,283,130,129,108,81,106,108,283,81,109,283,108,109,104,283,84,102,104,84,140,102,84,141,140,84,142,141,84,143,142,84,144,143,84,145,144,84,146,145,84,147,146,84,148,147,84,149,148,84,150,149,84,151,150,84,152,151,84,153,152,84,154,153,84,83,154,112,104,109,112,84,104,113,84,112,84,284,82,84,113,284,285,237,286,285,238,237,287,257,255,287,288,257,287,289,288,290,242,244,243,289,287,243,290,289,243,242,290,286,214,256,286,237,214,288,256,257,288,286,256,289,286,288,289,285,286,241,238,285,241,239,238,290,285,289,290,241,285,244,241,290,244,240,241,279,213,259,279,261,213,280,259,260,280,279,259,281,279,280,281,278,279,271,30,265,271,28,30,272,265,273,272,271,265,274,271,272,274,270,271,268,36,270,268,34,36,275,270,274,275,268,270,277,268,275,268,291,267,268,277,291,266,264,278,266,263,264,282,278,281,282,266,278,273,266,282,273,265,266,176,186,292,176,175,186,39,292,37,39,176,292,39,293,176,294,176,293,294,174,176,294,120,174,295,38,40,295,296,38,295,297,296,295,298,297,295,299,298,295,300,299,295,301,300,295,302,301,295,303,302,295,304,303,295,305,304,295,306,305,295,307,306,295,308,307,295,309,308,295,310,309,295,311,310,295,312,311,295,313,312,295,314,313,315,302,107,315,301,302,107,303,105,107,302,303,316,307,317,316,306,307,316,115,306,111,306,115,111,305,306,119,301,315,119,300,301,293,297,294,293,296,297,120,299,118,120,298,299,29,311,262,29,310,311,318,295,258,318,314,295,211,313,319,211,312,313,31,310,29,31,309,310,39,296,293,39,38,296,32,309,31,32,308,309,320,308,32,320,307,308,320,317,307,294,298,120,294,297,298,110,305,111,110,304,305,118,300,119,118,299,300,262,312,211,262,311,312,258,40,37,258,295,40,105,304,110,105,303,304,319,314,318,319,313,314,321,322,323,321,323,324,321,324,325,321,325,326,321,326,327,321,327,328,321,328,329,321,329,62,321,62,61,321,61,330,321,330,331,321,331,332,332,331,287,332,287,255,326,325,77,326,77,42,321,332,255,321,255,254,325,324,75,325,75,77,329,328,253,329,253,252,331,330,243,331,243,287,324,323,68,324,68,75,323,322,173,323,173,68,330,61,64,330,64,243,328,327,41,328,41,333,328,333,253,62,329,252,62,252,63,327,326,42,327,42,41,322,321,254,322,254,173,188,334,187,188,335,334,188,197,335,336,337,338,336,338,339,336,339,340,341,340,339,341,339,342,341,342,343,343,342,187,343,187,334,194,337,198,194,338,337,193,338,194,193,339,338,187,339,193,187,342,339,344,345,346,344,347,345,35,346,33,35,344,346,35,348,344,349,350,351,349,351,352,349,352,353,317,354,316,317,355,354,317,356,355,357,358,160,357,160,159,357,159,359,360,359,159,360,159,158,360,158,361,362,363,60,362,60,59,362,59,364,365,366,367,365,367,368,365,368,369,370,371,253,370,253,333,370,333,372,291,373,267,291,374,373,291,375,374,376,377,378,376,378,367,376,367,366,379,353,352,379,352,380,379,380,381,382,372,333,382,333,41,382,41,383,284,384,82,284,385,384,284,386,385,387,388,163,387,163,162,387,162,389,82,390,100,82,391,390,82,384,391,247,392,246,247,393,392,247,394,393,395,396,397,395,397,398,395,398,399,400,401,402,400,403,401,400,404,403,100,405,101,100,406,405,100,390,406,407,408,155,407,155,101,407,101,405,115,409,114,115,410,409,115,411,410,412,413,414,412,414,378,412,378,377,415,416,231,415,231,230,415,230,417,418,417,230,418,230,229,418,229,419,420,361,158,420,158,157,420,157,421,267,422,269,267,423,422,267,373,423,246,424,245,246,425,424,246,392,425,426,427,276,426,276,231,426,231,416,428,389,162,428,162,161,428,161,429,113,386,284,113,430,386,113,431,430,432,433,164,432,164,163,432,163,388,251,434,250,251,435,434,251,436,435,437,438,167,437,167,166,437,166,439,440,404,400,440,441,404,440,442,441,443,419,229,443,229,228,443,228,444,445,369,368,445,368,446,445,446,447,402,364,59,402,448,364,402,401,448,449,429,161,449,161,160,449,160,358,269,348,35,269,450,348,269,422,450,451,452,453,451,453,414,451,414,413,320,356,317,320,454,356,320,455,454,456,457,277,456,277,276,456,276,427,458,459,165,458,165,164,458,164,433,460,461,462,460,462,397,460,397,396,463,381,380,463,380,462,463,462,461,464,439,166,464,166,71,464,71,70,114,431,113,114,465,431,114,409,465,466,421,157,466,157,156,466,156,467,245,468,227,245,469,468,245,424,469,470,444,228,470,228,227,470,227,468,471,472,473,471,473,453,471,453,452,474,399,398,474,398,167,474,167,438,33,475,32,33,476,475,33,346,476,249,477,248,249,478,477,249,479,478,250,479,249,250,480,479,250,434,480,248,394,247,248,481,394,248,477,481,482,467,156,482,156,155,482,155,408,253,436,251,253,483,436,253,371,483,484,447,446,484,446,351,484,351,350,316,411,115,316,485,411,316,354,485,277,375,291,277,486,375,277,457,486,32,455,320,32,487,455,32,475,487,488,73,72,488,72,165,488,165,459,473,442,440,473,489,442,473,472,489,490,383,41,490,41,60,490,60,363,491,492,493,491,493,494,491,494,495,491,495,496,491,496,497,491,497,498,491,498,499,491,499,500,491,500,501,491,501,345,491,345,347,491,347,502,491,502,503,491,503,504,491,504,505,491,505,506,491,506,507,491,507,508,491,508,509,491,509,510,491,510,511,491,511,512,491,512,513,491,513,514,491,514,515,491,515,516,491,516,517,491,517,518,491,518,519,491,519,520,491,520,521,491,521,522,491,522,523,491,523,524,491,524,525,491,525,526,491,526,527,491,527,528,491,528,529,491,529,530,491,530,531,491,531,532,491,532,533,491,533,534,491,534,535,491,535,536,491,536,537,491,537,538,491,538,539,491,539,540,491,540,541,541,542,543,541,543,544,541,544,545,541,545,546,541,546,547,541,547,548,541,548,549,541,549,550,541,550,551,541,551,552,541,552,553,541,553,554,554,555,556,557,558,559,560,561,562,560,562,563,563,564,565,563,565,566,566,567,568,566,568,569,569,570,571,569,571,572,572,573,574,572,574,575,575,576,577,578,579,580,580,581,582,580,582,583,583,584,585,583,585,586,583,586,587,588,589,590,591,592,593,591,593,594,591,594,595,595,596,597,598,599,600,598,600,601,602,603,604,605,606,607,608,609,610,608,610,611,608,611,612,608,612,613,608,613,614,608,614,615,608,615,616,608,616,617,608,617,618,618,619,620,620,491,541,620,541,554,620,554,556,620,556,557,620,557,559,620,559,560,620,560,563,620,563,566,620,566,569,620,569,572,620,572,575,620,575,577,620,577,578,620,578,580,620,580,583,620,583,587,620,587,588,620,588,590,620,590,591,597,598,601,601,602,604,604,605,607,607,608,618,618,620,591,618,591,595,618,595,597,618,597,601,618,601,604,618,604,607,390,611,406,390,612,611,457,509,486,457,510,509,355,494,354,355,495,494,401,547,448,401,548,547,475,499,487,475,500,499,545,544,363,545,363,362,409,619,465,409,620,619,472,553,489,472,554,553,541,540,372,541,372,382,516,515,415,516,415,417,586,585,69,586,69,73,391,612,390,391,613,612,422,503,450,422,504,503,570,569,349,570,349,353,403,548,401,403,549,548,424,523,469,424,524,523,602,601,360,602,360,361,410,620,409,410,491,620,512,511,456,512,456,427,562,561,376,562,376,366,517,516,417,517,417,418,386,615,385,386,616,615,594,593,387,594,387,389,423,504,422,423,505,504,580,579,474,580,474,438,578,577,395,578,395,399,425,524,424,425,525,524,564,563,365,564,365,369,610,609,407,610,407,405,513,512,427,513,427,426,596,595,428,596,428,429,430,616,386,430,617,616,556,555,471,556,471,452,581,580,438,581,438,437,588,587,488,588,488,459,565,564,369,565,369,445,572,571,379,572,379,381,597,596,429,597,429,449,604,603,420,604,420,421,557,556,452,557,452,451,520,519,443,520,443,444,589,588,459,589,459,458,479,531,478,479,532,531,573,572,381,573,381,463,394,527,393,394,528,527,605,604,421,605,421,466,436,535,435,436,536,535,476,500,475,476,501,500,521,520,444,521,444,470,375,507,374,375,508,507,485,492,411,485,493,492,480,532,479,480,533,532,455,497,454,455,498,497,543,542,383,543,383,490,481,528,394,481,529,528,442,551,441,442,552,551,539,538,371,539,371,370,483,536,436,483,537,536,584,583,464,584,464,70,406,610,405,406,611,610,486,508,375,486,509,508,568,567,484,568,484,350,448,546,364,448,547,546,487,498,455,487,499,498,600,599,357,600,357,359,465,618,431,465,619,618,489,552,442,489,553,552,560,559,412,560,412,377,515,514,416,515,416,415,585,584,70,585,70,69,592,591,432,592,432,388,450,502,348,450,503,502,569,568,350,569,350,349,576,575,460,576,460,396,469,522,468,469,523,522,601,600,359,601,359,360,608,607,482,608,482,408,511,510,457,511,457,456,561,560,377,561,377,376,348,347,344,348,502,347,385,614,384,385,615,614,593,592,388,593,388,387,356,495,355,356,496,495,579,578,399,579,399,474,577,576,396,577,396,395,546,545,362,546,362,364,563,562,366,563,366,365,609,608,408,609,408,407,542,541,382,542,382,383,595,594,389,595,389,428,384,613,391,384,614,613,555,554,472,555,472,471,404,549,403,404,550,549,587,586,73,587,73,488,411,491,410,411,492,491,571,570,353,571,353,379,518,517,418,518,418,419,603,602,361,603,361,420,373,505,423,373,506,505,519,518,419,519,419,443,392,525,425,392,526,525,478,530,477,478,531,530,514,513,426,514,426,416,393,526,392,393,527,526,431,617,430,431,618,617,435,534,434,435,535,534,582,581,437,582,437,439,374,506,373,374,507,506,566,565,445,566,445,447,454,496,356,454,497,496,598,597,449,598,449,358,441,550,404,441,551,550,558,557,451,558,451,413,583,582,439,583,439,464,590,589,458,590,458,433,567,566,447,567,447,484,574,573,463,574,463,461,599,598,358,599,358,357,606,605,466,606,466,467,559,558,413,559,413,412,346,501,476,346,345,501,522,521,470,522,470,468,591,590,433,591,433,432,354,493,485,354,494,493,434,533,480,434,534,533,575,574,461,575,461,460,544,543,490,544,490,363,477,529,481,477,530,529,607,606,467,607,467,482,540,539,370,540,370,372,371,537,483,371,538,537,621,622,623,621,624,622,621,625,624,626,627,628,626,629,627,621,630,625,621,631,630,621,632,631,621,633,632,621,634,633,621,635,634,621,636,635,621,637,636,621,638,637,621,639,638,621,640,639,621,623,640,641,642,643,641,643,644,645,646,622,645,622,647,648,647,622,648,622,624,649,650,651,649,651,652,653,654,655,653,656,654,622,652,623,622,646,652,652,651,639,652,639,640,652,640,623,657,650,649,657,649,658,646,649,652,646,658,649,657,658,646,657,646,645,650,657,645,650,645,659,650,659,660,650,660,661,650,661,651,662,663,664,662,664,665,662,665,666,662,666,667,662,667,668,663,669,629,663,629,664,668,667,670,668,670,671,672,639,651,672,651,673,672,673,674,672,674,675,672,675,664,664,629,626,664,626,676,664,676,672,631,677,648,677,678,679,677,680,678,677,681,680,677,631,681,682,645,647,682,647,683,683,668,671,683,671,684,683,684,682,685,686,687,685,688,686,689,690,662,689,662,691,687,691,683,687,683,677,669,685,679,669,679,692,669,692,693,669,693,627,669,627,629,691,662,668,691,668,683,679,687,677,679,685,687,694,695,689,694,689,686,696,690,689,696,689,697,696,697,669,696,669,663,690,696,663,690,663,662,686,689,691,686,691,687,669,688,685,669,697,688,698,692,699,698,693,692,700,701,702,700,703,701,672,704,705,672,676,704,702,706,707,702,701,706,636,708,635,636,705,708,636,637,705,638,705,637,638,672,705,638,639,672,709,680,681,709,710,680,632,681,631,632,709,681,632,633,709,634,709,633,634,708,709,634,635,708,699,679,678,699,692,679,710,678,680,710,699,678,711,712,713,711,714,712,628,693,698,628,627,693,715,716,717,715,717,718,676,628,704,676,626,628,713,704,711,713,705,704,719,705,713,719,708,705,717,709,718,717,710,709,718,708,719,718,709,708,700,710,717,700,699,710,702,699,700,702,698,699,711,628,707,711,704,628,707,698,702,707,628,698,720,716,715,720,721,716,712,721,720,712,714,721,721,703,716,721,701,703,714,701,721,714,706,701,720,715,718,720,718,719,712,720,719,712,719,713,707,714,711,707,706,714,716,703,700,716,700,717,666,665,722,666,722,723,724,725,726,724,726,727,728,729,730,728,731,729,732,733,734,732,735,733,736,737,660,736,660,659,682,736,659,682,659,645,738,739,740,738,740,741,742,673,651,742,651,661,737,742,661,737,661,660,665,664,675,665,675,722,725,738,741,725,741,726,743,735,732,743,744,735,667,666,723,667,723,670,745,731,728,745,746,731,729,747,748,729,748,730,682,684,728,682,728,730,675,674,740,675,740,749,684,671,745,684,745,728,674,673,741,674,741,740,737,736,748,737,748,727,736,682,730,736,730,748,673,742,726,673,726,741,742,737,727,742,727,726,722,675,749,722,749,743,723,722,743,723,743,732,670,723,732,670,732,734,671,670,734,671,734,745,750,751,725,750,725,724,731,752,747,731,747,729,752,750,724,752,724,747,751,739,738,751,738,725,744,753,739,744,739,751,735,744,751,735,751,750,733,735,750,733,750,752,746,733,752,746,752,731,747,724,727,747,727,748,734,746,745,734,733,746,739,753,749,739,749,740,749,744,743,749,753,744,754,755,695,754,695,694,697,756,688,697,757,756,688,694,686,688,756,694,695,757,697,695,697,689,758,759,754,758,760,759,761,758,756,761,756,757,756,754,694,756,758,754,755,761,757,755,757,695,762,763,764,762,764,759,764,765,761,764,761,755,759,764,755,759,755,754,765,760,758,765,758,761,766,767,768,766,768,769,769,768,760,769,760,765,760,762,759,760,768,762,763,769,765,763,765,764,767,770,771,767,772,770,768,771,762,768,767,771,773,766,769,773,769,763,771,773,763,771,763,762,774,775,776,774,776,770,776,777,766,776,766,773,770,776,773,770,773,771,777,772,767,777,767,766,774,778,779,774,779,775,779,778,772,779,772,777,772,774,770,772,778,774,775,779,777,775,777,776,648,677,655,648,655,780,647,648,780,647,780,781,677,683,653,677,653,655,683,647,781,683,781,653,654,656,782,654,782,783,654,783,780,654,780,655,781,656,653,781,782,656,783,782,781,783,781,780,784,625,785,784,624,625,644,648,786,644,631,648,785,630,643,785,625,630,786,624,784,786,648,624,643,631,644,643,630,631,787,788,789,788,642,641,788,787,642,642,787,785,642,785,643,787,789,784,787,784,785,784,788,786,784,789,788,786,641,644,786,788,641],c:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]};var Rt={grass:[7127114,6469187,7653459],dirt:[9067061,8344111],sand:[15259802,14864524],stone:[9345711],pad:[16752412,16761178],white:[16119285],black:[1776415],plate:[16184300,15394524],plateRim:[5211895,6987007],cakeTop:[16748472,16777215],cream:[16770992,16241802],choc:[7027236],pot:[3883085,4541273],potDark:[2764086],soup:[14243115],conc:[7043674,6254160,7635811],roof:[5200452,5661258],parapet:[4015668],trunk:[8015403],blue:[3042303,5939967],leaf:[3120708,3650125],shallow:[15259802]};function Pu(i){let t=new Ae,e=i.width,n=i.halfDepth,s=[],r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=v=>v[Math.floor(a()*v.length)],c=(v,D,B,F)=>s.push([v,D,B,F]),{start:l,goal:h}=i,d=!!i.goalMoves||!!i.runner,u=i.twin,m=i.theme==="kitchen",x=!!i.aurora,M=!!i.night,p={green:[3066944,3921488],yellow:[16765503,16769126]},f=(v,D)=>{if(!i.simon||Math.abs(D)>2)return null;let B=i.simon.platforms.find(F=>v>=F.x0&&v<F.x1);return B?p[B.id][(v+D)%2===0?0:1]:null};for(let v=0;v<e;v++){let D=i.heights[v];if(D){if(i.tall&&i.tall[v]){let B=i.tallK||[-3,-1],F=v>=h.x0&&v<h.x1;for(let W=B[0];W<=B[1];W++)for(let rt=-2;rt<D;rt++)c(v+.5,rt+.5,W,rt===D-1?F?(v+W)%2===0?Rt.white[0]:Rt.black[0]:Rt.pad[0]:o(Rt.stone));continue}if(m){let B=i.cake&&v>=i.cake.x0&&v<i.cake.x1,F=i.toast&&v>=i.toast.x0&&v<i.toast.x1,W=B?D-i.cake.h:F?D-i.toast.thick:D;for(let rt=-n;rt<=n;rt++){let ut=B&&Math.abs(rt)<=2,gt=ut?D:W,Ct=Math.abs(rt)===n||i.heights[v-1]===0||i.heights[v+1]===0||i.heights[v-1]===void 0;for(let zt=0;zt<gt;zt++){let ne=zt===gt-1,kt;ut&&zt>=W?kt=ne?Rt.cakeTop[(v+rt)%2===0?0:1]:zt===W?Rt.cream[(v+rt)%2===0?0:1]:Rt.choc[0]:ne&&!ut&&v>=l.x0&&v<l.x1&&Math.abs(rt)<=1?kt=(v+rt)%2===0?Rt.pad[0]:Rt.pad[1]:ne&&Ct?kt=o(Rt.plateRim):kt=o(Rt.plate),c(v+.5,zt+.5,rt,kt)}}B&&v===Math.floor((i.cake.x0+i.cake.x1)/2)&&c(v+.5,D+.4,-2,14691130);continue}if(i.bunker&&v>=i.bunker.x0&&v<i.bunker.x1){let B=i.bunker;for(let F=-n;F<=n;F++)for(let W=-2;W<=D-1;W++){let rt=W===D-1,ut;W<B.base?ut=W<0?o(Rt.sand):o(Rt.dirt):rt?ut=v>=l.x0&&v<l.x1&&Math.abs(F)<=1?(v+F)%2===0?Rt.pad[0]:Rt.pad[1]:Math.abs(F)===n||v===B.x0||v===B.x1-1?o(Rt.parapet):o(Rt.roof):F===n&&v>=B.door&&v<B.door+2&&W<B.base+2?ut=Rt.black[0]:F===n&&W===B.base+1&&(v===B.x0+1||v===B.x1-2)?ut=2764602:ut=o(Rt.conc),c(v+.5,W+.5,F,ut)}continue}for(let B=-n;B<=n;B++){let F=i.wall,W=F&&v>=F.x0&&v<F.x1;if(W&&Math.abs(B)>1){for(let rt=Math.max(-2,F.ground-4);rt<F.ground;rt++)c(v+.5,rt+.5,B,rt===F.ground-1?o(Rt.grass):o(Rt.dirt));continue}for(let rt=W?-2:Math.max(-2,D-4);rt<=D-1;rt++){let ut=rt===D-1,gt;W?gt=ut?Rt.pad[0]:o(Rt.stone):ut?!M&&(v>=l.x0&&v<l.x1||u&&v>=u.start.x0&&v<u.start.x1)&&Math.abs(B)<=1?gt=(v+B)%2===0?Rt.pad[0]:Rt.pad[1]:f(v,B)!==null?gt=f(v,B):i.fuelPads&&i.fuelPads.some(Ct=>v>=Ct.x0&&v<Ct.x1)&&Math.abs(B)<=1?gt=(v+B)%2===0?Rt.blue[0]:Rt.blue[1]:!d&&(v>=h.x0&&v<h.x1||u&&v>=u.goal.x0&&v<u.goal.x1)&&Math.abs(B)<=2?gt=(v+B)%2===0?Rt.white[0]:Rt.black[0]:gt=D<=1?o(Rt.sand):o(Rt.grass):gt=D<=1||rt<0?o(Rt.sand):rt===D-2?o(Rt.dirt):o(Rt.stone.concat(Rt.dirt)),!ut&&rt>=0&&D>1&&!W&&(gt=o(Rt.dirt)),c(v+.5,rt+.5,B,gt)}}}}if(i.grid){let v=i.grid,D=[9345711,8621990,10003640],B=[7305872,6713734];for(let F=0;F<v.h;F++)for(let W=0;W<v.w;W++){if(c(W+.5,F+.5,-2,o(B)),!v.solid(W,F))continue;let rt=!v.solid(W,F+1)&&F+1<v.h;for(let ut=-1;ut<=1;ut++){let gt;rt&&F+1===l.y&&W>=l.x0&&W<l.x1?gt=(W+ut)%2===0?Rt.pad[0]:Rt.pad[1]:rt&&F+1===h.y&&W>=h.x0&&W<h.x1?gt=(W+ut)%2===0?Rt.white[0]:Rt.black[0]:gt=o(rt?D:D.concat(B)),c(W+.5,F+.5,ut,gt)}}}if(i.ceil)for(let v=0;v<e;v++){let D=i.ceil[v];if(D)for(let B=(i.ceilK||[-1,1])[0];B<=(i.ceilK||[-1,1])[1];B++)for(let F=D;F<(i.wallTop||36);F++)c(v+.5,F+.5,B,F===D?Rt.pad[0]:o(Rt.stone))}if(i.sling){let v=(l.x0+l.x1)/2,D=i.heights[Math.floor(v)],B=D+i.sling.h,F=2.1,W=new Me({color:10135485}),rt=new Me({color:16752412}),ut=new qt(new es(F,.16,8,40),W);ut.position.set(v,B,0),ut.castShadow=!0;let gt=new qt(new es(F,.1,8,40),W);gt.position.set(v,B,-.55);let Ct=new qt(new oe(.8,B-F-D,.8),W);Ct.position.set(v,D+(B-F-D)/2,-.3),Ct.castShadow=!0;let zt=new qt(new oe(2.4,.35,1.6),rt);zt.position.set(v,D+.17,-.3),t.add(ut,gt,Ct,zt);for(let ne=0;ne<12;ne++){let kt=ne/12*Math.PI*2,Wt=new qt(new oe(.22,ne%3===0?.6:.35,.3),rt);Wt.position.set(v+Math.sin(kt)*(F+.35),B+Math.cos(kt)*(F+.35),0),Wt.rotation.z=-kt,t.add(Wt)}}let S=(v,D)=>v>=0&&v<e&&Math.abs(D)<=n&&i.heights[v]>0;for(let v=-2;v<e+2;v++)for(let D=-n-2;D<=n+2;D++){if(S(v,D))continue;let B=!1;for(let F=-1;F<=1;F++)for(let W=-1;W<=1;W++)S(v+F,D+W)&&(B=!0);B&&c(v+.5,-1.1,D,Rt.shallow[0])}let R=i.camera.offset[2]>=0?-1:1;for(let[v,D]of i.trees||[]){let B=R*Math.max(2,Math.abs(D)),F=i.heights[v];if(F){for(let W=0;W<3;W++)c(v+.5,F+W+.5,B,Rt.trunk[0]);for(let W=-1;W<=1;W++)for(let rt=-1;rt<=1;rt++)c(v+.5+W,F+3.5,B+rt,o(Rt.leaf)),(!W||!rt)&&c(v+.5+W,F+4.5,B+rt,o(Rt.leaf));c(v+.5,F+5.5,B,o(Rt.leaf))}}if(i.bunker){let v=i.bunker,D=i.heights[v.x0],B=v.x1-.5;for(let F=0;F<4;F++)c(B,D+F+.5,-3,10134445);c(B,D+4.5,-3,16726830);for(let F=1;F<=2;F++)for(let W=0;W<2;W++)c(B-F,D+2.5+W,-3,W?16119285:7043674)}for(let v of i.steam||[]){for(let D=-1;D<=1;D++)for(let B=-3;B<=-1;B++)for(let F=0;F<3;F++){let W=D===0&&B===-2;if(F===2&&W){c(v.cx+D,v.base+F+.2,B,Rt.soup[0]);continue}c(v.cx+D,v.base+F+.5,B,W?Rt.potDark[0]:o(Rt.pot))}c(v.cx-2,v.base+1.5,-2,Rt.potDark[0]),c(v.cx+2,v.base+1.5,-2,Rt.potDark[0])}let T=new Me({color:16777215}),A=new On(new oe(1,1,1),T,s.length),E=new Be,g=new Ht;s.forEach(([v,D,B,F],W)=>{E.position.set(v,D,B),E.updateMatrix(),A.setMatrixAt(W,E.matrix),g.set(F);let rt=.94+a()*.1;g.multiplyScalar(rt),A.setColorAt(W,g)}),A.castShadow=A.receiveShadow=!0,t.add(A);let b=null,O=null,L=[],U=null,G=null,J=null,P="",Y=[[0,16243082,11035690],[.3,15119694,9392415],[.6,12548652,7356442],[.85,7225368,4400656],[1,1445898,1445898]],tt=(v,D,B)=>{let F=D?2:1;v=Math.max(0,Math.min(1,v));let W=Y[0],rt=Y[1];for(let ut=1;ut<Y.length;ut++)if(v<=Y[ut][0]){W=Y[ut-1],rt=Y[ut];break}return B.setHex(W[F]).lerp(new Ht(rt[F]),(v-W[0])/(rt[0]-W[0]||1))};if(i.toast){let v=i.toast,D=v.x1-v.x0;for(let W=0;W<v.thick;W++)for(let rt=0;rt<D;rt++)for(let ut=-2;ut<=2;ut++)(rt===0||rt===D-1)&&Math.abs(ut)===2||L.push({i:rt,k:ut,j:W,crust:rt===0||rt===D-1||Math.abs(ut)===2});U=new oe(1,1,1),G=new Me({color:16777215}),O=new On(U,G,L.length),O.castShadow=O.receiveShadow=!0;let B=new Be,F=new Ht;L.forEach((W,rt)=>{B.position.set(v.x0+W.i+.5,v.top-v.thick+W.j+.5,W.k),B.updateMatrix(),O.setMatrixAt(rt,B.matrix),O.setColorAt(rt,tt(0,W.crust,F))}),b=new Ae,b.add(O),b.position.y=30,t.add(b)}let X=null,at=null;if(i.mover){let v=i.mover,D=[],B=h.x0-v.bx,F=h.x1-v.bx,W=v.heights.length;for(let Ct=0;Ct<W;Ct++){let zt=v.heights[Ct];for(let ne=-n;ne<=n;ne++)for(let kt=Math.max(-2,zt-4);kt<=zt-1;kt++){let Wt=kt===zt-1,Ne;Wt?Ne=Ct>=B&&Ct<F&&Math.abs(ne)<=2?(Ct+ne)%2===0?Rt.white[0]:Rt.black[0]:zt<=1?o(Rt.sand):o(Rt.grass):Ne=zt<=1||kt<0?o(Rt.sand):kt===zt-2?o(Rt.dirt):o(Rt.stone.concat(Rt.dirt)),!Wt&&kt>=0&&zt>1&&(Ne=o(Rt.dirt)),D.push([Ct+.5,kt+.5,ne,Ne])}}let rt=(Ct,zt)=>Ct>=0&&Ct<W&&Math.abs(zt)<=n&&v.heights[Ct]>0;for(let Ct=-2;Ct<W+2;Ct++)for(let zt=-n-2;zt<=n+2;zt++){if(rt(Ct,zt))continue;let ne=!1;for(let kt=-1;kt<=1;kt++)for(let Wt=-1;Wt<=1;Wt++)rt(Ct+kt,zt+Wt)&&(ne=!0);ne&&D.push([Ct+.5,-1.1,zt,Rt.shallow[0]])}at=new On(new oe(1,1,1),new Me({color:16777215}),D.length);let ut=new Be,gt=new Ht;D.forEach(([Ct,zt,ne,kt],Wt)=>{ut.position.set(Ct,zt,ne),ut.updateMatrix(),at.setMatrixAt(Wt,ut.matrix),gt.set(kt),gt.multiplyScalar(.94+a()*.1),at.setColorAt(Wt,gt)}),at.castShadow=at.receiveShadow=!0,X=new Ae,X.add(at),X.position.x=v.bx,t.add(X)}let Z=null,it=null,ot=null,Pt=null,Zt=null;if(i.ship){let v=i.ship,D=[8161176,4541269,9386548,15263980],B=bc,F=new Ht,W=new Float32Array(B.t.length*3),rt=new Float32Array(B.t.length*3);B.t.forEach((Ne,Mn)=>{W.set([B.v[Ne*3],B.v[Ne*3+1],B.v[Ne*3+2]],Mn*3),F.set(D[B.c[Math.floor(Mn/3)]]),rt.set([F.r,F.g,F.b],Mn*3)}),it=new gn,it.setAttribute("position",new Qe(W,3)),it.setAttribute("color",new Qe(rt,3)),it.computeVertexNormals(),ot=new Me({vertexColors:!0,flatShading:!0});let ut=new qt(it,ot);ut.castShadow=ut.receiveShadow=!0,Z=new Ae,Z.add(ut);let gt=h.x1-h.x0;Pt=new oe(1,.12,1),Zt=new Me({color:16777215});let Ct=new On(Pt,Zt,gt*3),zt=new Be,ne=new Ht,kt=0;for(let Ne=0;Ne<gt;Ne++)for(let Mn=-1;Mn<=1;Mn++)zt.position.set(h.x0-v.bx+Ne+.5,.06,Mn),zt.updateMatrix(),Ct.setMatrixAt(kt,zt.matrix),ne.set((Ne+Mn)%2===0?Rt.white[0]:Rt.black[0]),Ct.setColorAt(kt++,ne);Ct.receiveShadow=!0,Z.add(Ct);let Wt=new qt(new oe(gt-.4,i.beamH||16,3.6),new Ve({color:16777215,transparent:!0,opacity:.14,depthWrite:!1}));Wt.position.set((h.x0+h.x1)/2-v.bx,(i.beamH||16)/2,0),Z.add(Wt),Z.position.set(v.bx,v.base,0),t.add(Z)}let $=null,Mt=[],At=null,Ot=null,bt=[],Jt=[],ge=null,Gt=0,pe=!1;if(i.pirate){let v=i.pirate,D=[7029795,10121280,4139028,8016944],B=bc,F=new Ht,W=new Float32Array(B.t.length*3),rt=new Float32Array(B.t.length*3);B.t.forEach((En,Rn)=>{W.set([B.v[En*3],B.v[En*3+1],B.v[En*3+2]],Rn*3),F.set(D[B.c[Math.floor(Rn/3)]]),rt.set([F.r,F.g,F.b],Rn*3)});let ut=new gn;ut.setAttribute("position",new Qe(W,3)),ut.setAttribute("color",new Qe(rt,3)),ut.computeVertexNormals();let gt=new Me({vertexColors:!0,flatShading:!0});bt.push(ut),Jt.push(gt);let Ct=new qt(ut,gt);Ct.castShadow=Ct.receiveShadow=!0,$=new Ae,$.add(Ct);let zt=(En,Rn,Gn,ke)=>{let Fe=new oe(En,Rn,Gn),hn=new Me({color:ke});bt.push(Fe),Jt.push(hn);let y=new qt(Fe,hn);return y.castShadow=!0,y};for(let En of v.cannons){let Rn=zt(1,.5,1,4861722);Rn.position.set(En.x+.1,.25,0),$.add(Rn);let Gn=new Ae;Gn.position.set(En.x,.5,0);let ke=zt(1.5,.46,.46,2829878);ke.position.set(-.75,0,0);let Fe=zt(.28,.64,.64,1711138);Fe.position.set(-1.4,0,0),Gn.add(ke,Fe),$.add(Gn),Mt.push(Gn)}let ne=zt(.28,5.2,.28,3877402);ne.position.set(11.4,4,0),$.add(ne);let kt=document.createElement("canvas");kt.width=96,kt.height=60;let Wt=kt.getContext("2d");Wt.fillStyle="#111",Wt.fillRect(0,0,96,60),Wt.strokeStyle="#f2f2f2",Wt.lineWidth=6,Wt.lineCap="round",Wt.beginPath(),Wt.moveTo(18,10),Wt.lineTo(78,52),Wt.moveTo(78,10),Wt.lineTo(18,52),Wt.stroke(),Wt.fillStyle="#f2f2f2",Wt.beginPath(),Wt.arc(48,25,15,0,Math.PI*2),Wt.fill(),Wt.fillRect(39,34,18,11),Wt.fillStyle="#111",Wt.beginPath(),Wt.arc(42,25,4.5,0,Math.PI*2),Wt.arc(54,25,4.5,0,Math.PI*2),Wt.fill(),Wt.fillRect(47,31,2,5),Ot=new ji(kt),Je&&(Ot.colorSpace=Je),At=new qt(new ri(3,1.9),new Ve({map:Ot,side:kn})),At.position.set(13.05,5.6,0),$.add(At),$.position.set(v.bx,v.y,0),$.visible=!i.raid,t.add($);let Ne=new ts(.42,10,8),Mn=new Me({color:2303534});bt.push(Ne),Jt.push(Mn),ge=new On(Ne,Mn,40),ge.count=0,ge.frustumCulled=!1,ge.castShadow=!0,t.add(ge)}let _e=new Be,se=null,De=null,He=-1,en=[],Re=[],Ee=512,fe=256,_n=(v,D,B,F,W,rt)=>{v.save(),v.translate(D,B),rt&&v.rotate(Math.PI),v.scale(F/100,F/100),v.translate(-50,-50),v.fillStyle=W,v.strokeStyle="rgba(0,0,0,0.4)",v.lineWidth=3,v.lineJoin="round";let ut=(gt,Ct,zt,ne,kt)=>{v.beginPath(),v.moveTo(gt+kt,Ct),v.lineTo(gt+zt-kt,Ct),v.quadraticCurveTo(gt+zt,Ct,gt+zt,Ct+kt),v.lineTo(gt+zt,Ct+ne-kt),v.quadraticCurveTo(gt+zt,Ct+ne,gt+zt-kt,Ct+ne),v.lineTo(gt+kt,Ct+ne),v.quadraticCurveTo(gt,Ct+ne,gt,Ct+ne-kt),v.lineTo(gt,Ct+kt),v.quadraticCurveTo(gt,Ct,gt+kt,Ct),v.closePath(),v.fill(),v.stroke()};ut(2,46,20,50,4),ut(28,42,66,54,12),ut(30,6,22,46,10),v.beginPath();for(let gt=1;gt<4;gt++)v.moveTo(70,42+gt*13.5),v.lineTo(94,42+gt*13.5);v.stroke(),v.restore()},yn=v=>{let D=se,B="#2ecc40",F="#ffd23f",W=gt=>{D.font=gt+'px "Lilita One", system-ui, sans-serif',D.textAlign="center",D.textBaseline="middle"};if(D.fillStyle="#000",D.fillRect(0,0,Ee,fe),!v||v.phase==="idle"||v.phase==="pause")return;let rt=i.simon,ut=gt=>gt==="green"?B:F;if(v.phase==="intro"){W(70),D.fillStyle="#fff",D.fillText("SIMON SAYS",Ee/2,fe*.42),W(30),D.fillStyle="#9aa3b2",D.fillText("watch carefully...",Ee/2,fe*.72);return}if(v.phase==="show"){v.lit&&(D.fillStyle=ut(v.lit),D.fillRect(0,0,Ee,fe),W(92),D.fillStyle="rgba(0,0,0,0.75)",D.fillText(v.lit.toUpperCase(),Ee/2,fe/2)),W(26),D.fillStyle=v.lit?"rgba(0,0,0,0.6)":"#556",D.fillText("ROUND "+v.round+" / "+rt.rounds,Ee/2,26);return}if(v.phase==="input"){D.fillStyle="#0d1630",D.fillRect(0,0,Ee,fe),W(66),D.fillStyle="#fff",D.fillText("YOUR TURN",Ee/2,fe*.38);for(let gt=0;gt<v.round;gt++)D.beginPath(),D.arc(Ee/2+(gt-(v.round-1)/2)*56,fe*.72,17,0,Math.PI*2),D.fillStyle=gt<v.inIdx?"#fff":"#33405f",D.fill();W(24),D.fillStyle="#9aa3b2",D.fillText("ROUND "+v.round+" / "+rt.rounds,Ee/2,26);return}if(v.phase==="ok"||v.phase==="done"){D.fillStyle="#0b2a14",D.fillRect(0,0,Ee,fe),_n(D,Ee*.3,fe/2,190,B,!1),W(v.phase==="done"?56:64),D.fillStyle="#fff",D.fillText(v.phase==="done"?"SIMON IS PROUD!":"CORRECT!",Ee*.64,fe/2);return}v.phase==="fail"&&(D.fillStyle="#2a0b0b",D.fillRect(0,0,Ee,fe),_n(D,Ee*.3,fe/2,190,"#ff4b3e",!0),W(64),D.fillStyle="#fff",D.fillText("WRONG!",Ee*.64,fe/2))};if(i.simon){let v=i.simon,D=v.screen,B=i.heights[Math.floor(D.cx)],F=document.createElement("canvas");F.width=Ee,F.height=fe,se=F.getContext("2d"),De=new ji(F),Je&&(De.colorSpace=Je),yn(null),De.needsUpdate=!0;let W=new oe(D.w+.9,D.h+.9,.5),rt=new Me({color:2303534}),ut=new qt(W,rt);ut.position.set(D.cx,D.y+D.h/2,D.z-.3),ut.castShadow=!0,t.add(ut);let gt=new Ve({map:De}),Ct=new ri(D.w,D.h),zt=new qt(Ct,gt);zt.position.set(D.cx,D.y+D.h/2,D.z-.02),t.add(zt);let ne=new oe(.8,D.y-B+.3,.8);for(let kt of[-D.w/2+2,D.w/2-2]){let Wt=new qt(ne,rt);Wt.position.set(D.cx+kt,B+(D.y-B+.3)/2-.15,D.z-.3),Wt.castShadow=!0,t.add(Wt)}en.push(W,Ct,ne),Re.push(rt,gt);for(let kt of v.platforms){let Wt=new qt(new oe(kt.x1-kt.x0-.4,6,4.4),new Ve({color:kt.id==="green"?3066944:16765503,transparent:!0,opacity:.16,depthWrite:!1}));Wt.position.set((kt.x0+kt.x1)/2,i.heights[kt.x0]+3,0),t.add(Wt),en.push(Wt.geometry),Re.push(Wt.material)}}let vn=h.x1-h.x0,N=h.y!==void 0?h.y:i.heights[h.x0],nn=i.beamH||16,ye=new Ae;t.add(ye);let Te=new qt(new oe(vn-.4,nn,3.6),new Ve({color:16777215,transparent:!0,opacity:.14,depthWrite:!1}));if(Te.position.set((h.x0+h.x1)/2,N+nn/2,0),X){let v=i.mover;Te.position.set((h.x0+h.x1)/2-v.bx,v.heights[Math.floor(h.x0-v.bx)]+nn/2,0),X.add(Te)}else!M&&!i.ship&&!i.noGoal&&ye.add(Te);if(d){let v=new oe(1,.12,1),D=new Me({color:16777215}),B=new On(v,D,vn*5),F=0,W=new Be,rt=new Ht;for(let ut=h.x0;ut<h.x1;ut++)for(let gt=-2;gt<=2;gt++)W.position.set(ut+.5,N+.06,gt),W.updateMatrix(),B.setMatrixAt(F,W.matrix),rt.set((ut+gt)%2===0?Rt.white[0]:Rt.black[0]),B.setColorAt(F++,rt);B.receiveShadow=!0,ye.add(B)}if(u){let v=i.heights[u.goal.x0],D=new qt(new oe(u.goal.x1-u.goal.x0-.4,nn,3.6),new Ve({color:10354612,transparent:!0,opacity:.16,depthWrite:!1}));D.position.set((u.goal.x0+u.goal.x1)/2,v+nn/2,0),t.add(D)}for(let v of i.fuelPads||[]){let D=i.heights[v.x0],B=new qt(new oe(v.x1-v.x0-.4,6,2.6),new Ve({color:4033535,transparent:!0,opacity:.16,depthWrite:!1}));B.position.set((v.x0+v.x1)/2,D+3,0),t.add(B)}let vt=[],Ge=[],Vt=[];if(i.coins){let v=new Hi(.62,.62,.16,20).rotateX(Math.PI/2),D=new Hi(.4,.4,.2,20).rotateX(Math.PI/2),B=new Me({color:16765503,emissive:7031296}),F=new Me({color:14721280,emissive:4862464});Ge.push(v,D),Vt.push(B,F),i.coins.forEach((W,rt)=>{let ut=new Ae;ut.add(new qt(v,B),new qt(D,F)),ut.position.set(W.x,W.y,0),ut.userData={i:rt,t0:-1},t.add(ut),vt.push(ut)})}let Xt=0,w=0,_=null,z=null,ct=null;if(i.gate){let v=i.gate,D=i.heights[v.x0],B=v.top-D;z=new Ae;let F=new qt(new oe(v.x1-v.x0,B,3),new Me({color:9345711}));F.position.set((v.x0+v.x1)/2,D+B/2,0),F.castShadow=F.receiveShadow=!0;let W=new qt(new oe(v.x1-v.x0+.2,.6,3.2),new Me({color:16752412}));W.position.set((v.x0+v.x1)/2,D+.3,0),z.add(F,W),t.add(z),ct=new Me({color:14694970});let rt=new qt(new oe(v.pad.x1-v.pad.x0,.12,3),ct);rt.position.set((v.pad.x0+v.pad.x1)/2,D+.06,0),rt.receiveShadow=!0,t.add(rt)}let nt=null;if(i.arrow){nt=new Ve({color:16765503});let v=i.heights[Math.floor(i.arrow.x)]+.07,D=[];for(let F=0;F<5;F++)D.push([F,0]);for(let F=-2;F<=2;F++)D.push([5,F]);for(let F=-1;F<=1;F++)D.push([6,F]);D.push([7,0]);let B=new oe(1,.14,1);for(let[F,W]of D){let rt=new qt(B,nt);rt.position.set(i.arrow.x+F,v,i.arrow.z+W),t.add(rt)}}let ft=null,mt=null,j=null,Q=null,pt=null,C=0,et=0,K=[],xt=e+140;if(i.storm){ft=new Ae,t.add(ft),mt=new Me({color:2830138,emissive:0}),j=new oe(1,1,1);for(let v=0;v<20;v++){let D=new Ae,B=5+Math.floor(a()*4);for(let F=0;F<B;F++){let W=new qt(j,mt);W.scale.set(4+a()*6,2+a()*2.2,3+a()*4),W.position.set((F-B/2)*3.6+a()*2,a()*1.6,a()*3),D.add(W)}D.position.set(-70+a()*xt,12+a()*9,-(7+a()*14)),K.push({cloud:D,by:D.position.y,sp:(.5+a()*1.3)*(a()<.35?-1:1),ph:a()*6.28}),ft.add(D)}pt=new Ve({color:15922943,transparent:!0,opacity:1,depthWrite:!1,fog:!1}),Q=new Ae,Q.visible=!1,t.add(Q)}let ht=[];if(i.hoop){let v=i.hoop,D=i.heights[Math.floor(v.cx)],B=ke=>{let Fe=new Me({color:ke});return ht.push(Fe),Fe},F=(ke,Fe,hn,y,I,q,H)=>{let V=new oe(ke,Fe,hn),_t=new qt(V,B(H));return _t.position.set(y,I,q),_t.castShadow=!0,ht.push(V),t.add(_t),_t},W=-(v.r0+.14)-.2;F(5.4,3.3,.2,v.cx,v.rimY+1.15,W,16777215);let rt=v.rimY+.75;F(2.4,.12,.08,v.cx,rt+.75,W+.12,16726830),F(2.4,.12,.08,v.cx,rt-.45,W+.12,16726830),F(.12,1.32,.08,v.cx-1.2,rt+.15,W+.12,16726830),F(.12,1.32,.08,v.cx+1.2,rt+.15,W+.12,16726830),F(.5,.14,.5,v.cx,v.rimY,W+.3,13620186),F(.5,v.rimY+.4-D,.5,v.cx,D+(v.rimY+.4-D)/2,W-.5,7041664),F(1.6,.25,1.6,v.cx,D+.12,W-.5,4936032);let ut=new qt(new es(v.r0+.14,.14,8,40),B(16734751));ut.rotation.x=Math.PI/2,ut.position.set(v.cx,v.rimY,0),ut.castShadow=!0,ht.push(ut.geometry),t.add(ut);let gt=12,Ct=4,zt=(ke,Fe)=>{let hn=(Fe+ke%2*.5)*(Math.PI*2/gt),y=ke/Ct,I=v.r0+.02+(v.r1-v.r0-.02)*y;return new k(v.cx+Math.cos(hn)*I,v.rimY-.05-(v.depth-.05)*y,Math.sin(hn)*I)},ne=new Hi(.035,.035,1,4),kt=new Ve({color:16777215}),Wt=new On(ne,kt,gt*Ct*2);ht.push(ne,kt);let Ne=new we,Mn=new k(0,1,0),En=new Fn,Rn=0,Gn=(ke,Fe)=>{let hn=Fe.clone().sub(ke),y=hn.length();En.setFromUnitVectors(Mn,hn.normalize()),Ne.compose(ke.clone().add(Fe).multiplyScalar(.5),En,new k(1,y,1)),Wt.setMatrixAt(Rn++,Ne)};for(let ke=0;ke<Ct;ke++)for(let Fe=0;Fe<gt;Fe++){let hn=zt(ke,Fe);Gn(hn,zt(ke+1,Fe)),Gn(hn,zt(ke+1,ke%2===0?(Fe+gt-1)%gt:(Fe+1)%gt))}t.add(Wt)}let dt=null,Ut=[];i.steam&&(dt=new On(new oe(1,1,1),new Ve({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),i.steam.length*18),i.steam.forEach((D,B)=>{for(let F=0;F<18;F++)Ut.push({S:D,ci:B,off:F/18,rx:a()*2-1,rz:a()*2-1,sp:.8+a()*.4,spin:a()*3})}),t.add(dt));let Qt=new Be,lt=new Me({color:3114716,flatShading:!0,transparent:!0,opacity:.86}),Lt=null;if(m){let v=document.createElement("canvas");v.width=v.height=64;let D=v.getContext("2d");D.fillStyle="#ffffff",D.fillRect(0,0,64,64),D.fillStyle="rgba(214,56,64,0.55)",D.fillRect(0,0,64,32),D.fillRect(0,0,32,64),Lt=new ji(v),Lt.wrapS=Lt.wrapT=Ds,Lt.repeat.set(40,40),Je&&(Lt.colorSpace=Je),lt=new Me({map:Lt})}i.rain&&lt.color.setHex(5208732),x&&(lt.color.setHex(1196138),lt.emissive=new Ht(401962));let $t=new ri(240,240,80,80);$t.rotateX(-Math.PI/2);let St=new qt($t,lt);St.position.set(e/2,0,0),St.receiveShadow=!0;let xe=$t.attributes.position.array.slice(),We=new qt(new ri(4e3,4e3).rotateX(-Math.PI/2),new Me({color:m?15313315:x?862789:i.rain?5208732:3114716}));return We.position.set(e/2,-.15,0),t.add(St,We),{group:t,setGate(v,D){z&&(z.position.y=v,ct.color.set(D?3854426:14694970))},setShip(v){Z&&(Z.position.y=v)},setSteam(v,D){dt&&(Ut.forEach((B,F)=>{let W=B.S,rt=(v*.3*B.sp+B.off)%1,ut=W.base+3,gt=Math.min(W.top,24),Ct=.55+.45*(.78+.22*Math.sin(D*1.7+W.phase)-.56)/.44,zt=(.5+1.7*Math.sin(Math.PI*Math.min(1,rt*1.04)))*(.65+.35*Ct);Qt.position.set(W.cx+B.rx*W.w*.28*(.3+rt)+Math.sin(rt*7+B.spin)*.25,ut+rt*(gt-ut),Math.min(.3,-1.9+rt*2.2+B.rz*.3)),Qt.rotation.set(rt*2+B.spin,rt*3,0),Qt.scale.setScalar(Math.max(.01,zt)),Qt.updateMatrix(),dt.setMatrixAt(F,Qt.matrix)}),dt.instanceMatrix.needsUpdate=!0)},setCoins(v,D){for(let B of vt){let F=B.userData.i;if(v[F]){B.userData.t0<0&&(B.userData.t0=D);let W=(D-B.userData.t0)/.3;B.visible=W<1,B.scale.setScalar(1+Math.sin(Math.min(1,W)*Math.PI)*.6)}else B.userData.t0=-1,B.visible=!0,B.scale.setScalar(1);B.rotation.y=D*3.2+F*.7,B.position.y=i.coins[F].y+Math.sin(D*2.2+F)*.18}},setMover(v){X&&(X.position.x=i.mover.bx+v)},setPirate(v,D,B,F){if($){$.visible=D,$.position.x=v,!B&&pe&&(Gt=0),pe=!!B;for(let W=0;W<Mt.length;W++)Mt[W].rotation.z+=(-F[W]-Mt[W].rotation.z)*.3}},setBalls(v){if(!ge)return;let D=Math.min(v.length,40);for(let B=0;B<D;B++)_e.position.set(v[B].x,v[B].y,0),_e.updateMatrix(),ge.setMatrixAt(B,_e.matrix);ge.count=D,ge.instanceMatrix.needsUpdate=!0},setScreen(v){!se||!v||v.v===He||(He=v.v,yn(v),De.needsUpdate=!0)},setFlash(v){et=v,mt&&mt.emissive.setRGB(v*.75,v*.8,v*.95)},strike(v){if(!Q)return;for(;Q.children.length;)Q.children.pop().geometry.dispose();let D=v+(Math.random()*2-1)*7,B=26;for(;B>0;){let F=2+Math.random()*2.5,W=D+(Math.random()*2-1)*2.2,rt=Math.hypot(W-D,F),ut=new qt(new oe(.34,rt,.34),pt);ut.position.set((D+W)/2,B-F/2,-2),ut.rotation.z=Math.atan2(W-D,F),Q.add(ut),D=W,B-=F}C=.55,Q.visible=!0,pt.opacity=1},moveGoal(v){w=v.x0-h.x0},setGoalX(v){ye.position.x=v-h.x0},resetGoal(){Xt=w=0,ye.position.x=0,J=null},setToast(v,D){if(!O)return;J===null&&(J=D);let B=D-J,F=Math.sqrt(2*24/45),W=0;if(B<F)W=24-.5*45*B*B;else if(B<F+.8){let gt=B-F;W=.9*Math.abs(Math.sin(Math.PI*gt/.4))*Math.exp(-gt*4.5)}b.position.y=W,b.rotation.z=B<F?.35*(1-B/F):0;let rt=v.map(gt=>gt.toFixed(2)).join();if(rt===P)return;P=rt;let ut=new Ht;L.forEach((gt,Ct)=>O.setColorAt(Ct,tt(v[gt.i],gt.crust,ut))),O.instanceColor.needsUpdate=!0},update(v){let D=_===null?0:Math.min(.05,v-_);if(_=v,Xt!==w&&(Xt+=(w-Xt)*Math.min(1,D*3.5),Math.abs(w-Xt)<.01&&(Xt=w),ye.position.x=Xt),ft){for(let F of K)F.cloud.position.x+=F.sp*D,F.cloud.position.x>xt-70?F.cloud.position.x=-70:F.cloud.position.x<-70&&(F.cloud.position.x=xt-70),F.cloud.position.y=F.by+Math.sin(v*.35+F.ph)*.9;C>0&&(C-=D,pt.opacity=Math.max(0,Math.min(1,C/.3)),C<=0&&(Q.visible=!1))}if(nt&&nt.color.setHSL(.13,1,.5+.12*Math.sin(v*5)),x){let F=.5+.5*Math.sin(v*.35),W=.85+.15*Math.sin(v*.9);T.emissive.setHSL(.42+.26*F,.75,.16*W),lt.emissive.setHSL(.45+.2*F,.7,.09*W)}$&&(At.rotation.y=Math.sin(v*3.2)*.3,At.position.z=Math.sin(v*2.1)*.15,pe?(Gt+=D,$.position.y=i.pirate.y-Math.min(Gt*.9,3.4),$.rotation.z=-Math.min(Gt*.22,.5)):($.position.y=i.pirate.y+Math.sin(v*1.3)*.06,$.rotation.z=0));let B=$t.attributes.position.array;for(let F=0;F<B.length;F+=3)B[F+1]=m?0:Math.sin(xe[F]*.45+v*1.4)*.07+Math.cos(xe[F+2]*.5+v*1.1)*.07;$t.attributes.position.needsUpdate=!0},dispose(){U&&(U.dispose(),G.dispose()),Ge.forEach(v=>v.dispose()),Vt.forEach(v=>v.dispose()),bt.forEach(v=>v.dispose()),Jt.forEach(v=>v.dispose()),Ot&&Ot.dispose(),ge&&ge.dispose(),en.forEach(v=>v.dispose()),Re.forEach(v=>v.dispose()),De&&De.dispose(),ht.forEach(v=>v.dispose()),dt&&(dt.geometry.dispose(),dt.material.dispose()),Lt&&Lt.dispose(),it&&(it.dispose(),ot.dispose(),Pt.dispose(),Zt.dispose()),mt&&(mt.dispose(),j.dispose(),pt.dispose()),at&&(at.geometry.dispose(),at.material.dispose()),A.geometry.dispose(),A.material.dispose(),$t.dispose(),lt.dispose()}}}var Ho=13626111;function Iu(i){let t=new qt(new ts(900,24,16),new Bn({side:cn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ht(4034534)},bottom:{value:new Ht(Ho)},time:{value:0},aurora:{value:0}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:["uniform vec3 top; uniform vec3 bottom; uniform float time; uniform float aurora; varying vec3 p;","float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }","float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }","vec3 curtain(float az, float e, float seed, float speed, float lift){","  float wave = noise(vec2(az * 2.2 + time * 0.05 * speed, seed)) * 0.32 + noise(vec2(az * 5.5 - time * 0.07 * speed, seed + 7.0)) * 0.12;","  float rel = e - (0.10 + lift + wave * 0.55);","  float body = smoothstep(0.0, 0.035, rel) * exp(-rel * 3.0);","  float rays = 0.5 + 0.5 * noise(vec2(az * 38.0 + time * 0.25 * speed, e * 2.5 - time * 0.08));","  float flow = noise(vec2(az * 7.0 + time * 0.1 * speed, e * 2.0 + seed));","  vec3 g = vec3(0.12, 1.0, 0.5), v = vec3(0.64, 0.26, 0.96);","  return mix(g, v, smoothstep(0.02, 0.28, rel + flow * 0.22)) * body * rays * (0.45 + flow);","}","void main(){","  vec3 n = normalize(p); float h = clamp(n.y, 0.0, 1.0);","  vec3 col = mix(bottom, top, pow(h, 0.55));","  if (aurora > 0.5) {","    float az = atan(n.x, -n.z), e = n.y;","    col += (curtain(az, e, 3.0, 1.0, 0.0) * 1.2 + curtain(az * 1.3 + 1.7, e, 11.0, 0.7, 0.07) * 0.8) * smoothstep(0.0, 0.05, e);","    vec2 g = vec2(az * 120.0, e * 120.0), id = floor(g), f = fract(g) - 0.5; float r = hash(id);","    float star = step(0.965, r) * smoothstep(0.2, 0.0, length(f)) * (0.55 + 0.45 * sin(time * (1.5 + r * 3.0) + r * 60.0)) * smoothstep(0.01, 0.08, e);","    col += vec3(0.85, 0.92, 1.0) * star * 1.2;","  }","  gl_FragColor = vec4(col, 1.0);","}"].join(`
`)}));t.renderOrder=-10,i.add(t);let e=new Ae,n=new Me({color:16777215}),s=new oe(1,1,1),r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let p=0;p<22;p++){let f=new Ae,S=4+Math.floor(a()*4);for(let R=0;R<S;R++){let T=new qt(s,n);T.scale.set(3+a()*5,1.5+a()*1.5,3+a()*3),T.position.set((R-S/2)*3.2+a()*2,a()*1.2,a()*3),f.add(T)}f.position.set(-60+a()*220,24+a()*18,-(25+a()*70)),f.userData.speed=.3+a()*.5,e.add(f)}i.add(e);let o=t.material.uniforms.top.value,c=t.material.uniforms.bottom.value,l=[o.getHex(),c.getHex()],h=[1843501,5857390],d=new Ht(14411519),u=[4015443,8687003],m=[198170,928831],x=0,M=!1;return{horizon:c,setStorm(p){M=p,p&&(o.setHex(h[0]),c.setHex(h[1]),e.visible=!1)},setFlash(p){M&&(o.setHex(h[0]).lerp(d,p*.7),c.setHex(h[1]).lerp(d,p*.9))},setRain(p){p&&(o.setHex(u[0]),c.setHex(u[1]),e.visible=!1)},setAurora(p){t.material.uniforms.aurora.value=p?1:0,p&&(o.setHex(m[0]),c.setHex(m[1]),e.visible=!1)},setNight(p){o.setHex(p?66056:l[0]),c.setHex(p?263692:l[1]),e.visible=!p},update(p,f){x+=p,t.material.uniforms.time.value=x,t.position.copy(f);for(let S of e.children)S.position.x+=S.userData.speed*p,S.position.x>170&&(S.position.x=-70)}}}var Ng=[15987699,14696506,5593958,3898336],Ug=.2;function Lu(i){return Ii(this,null,function*(){let t=yield(yield fetch(i)).json(),e=new Float32Array(t.t.length*3),n=new Float32Array(t.t.length*3),s=new Ht;t.t.forEach((a,o)=>{e.set([t.v[a*3],t.v[a*3+1],t.v[a*3+2]],o*3),s.set(Ng[t.c[Math.floor(o/3)]]),n.set([s.r,s.g,s.b],o*3)});let r=new gn;return r.setAttribute("position",new Qe(e,3)),r.setAttribute("color",new Qe(n,3)),r.computeVertexNormals(),r})}var Zs=class{constructor(t,e=!1,n=null){this.group=new Ae;let s=e?new Me({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.55,emissive:10470655,emissiveIntensity:.55}):new Me({vertexColors:!0,flatShading:!0});n!==null&&s.color.setHex(n),this.model=new qt(t,s),this.model.scale.setScalar(Ug),this.model.castShadow=!e,this.group.add(this.model),this.flame=new Ae;let r=(a,o,c)=>{let l=new vr(a,o,5);return l.rotateX(Math.PI),l.translate(0,-o/2,0),new qt(l,new Ve(e?{color:c,transparent:!0,opacity:.45}:{color:c}))};this.outer=r(.3,1.5,16742936),this.inner=r(.17,.95,16769354),this.flame.add(this.outer,this.inner),this.flame.position.y=-1.3,this.group.add(this.flame)}sync(t,e){let n=t.charging?t.charge*.1:0;this.group.position.set(t.x+(Math.random()-.5)*n,t.y+(Math.random()-.5)*n,0),this.group.rotation.z=-t.a;let s=t.thrusting&&t.state==="flying";if(this.flame.visible=s,s){let r=.85+Math.random()*.4;this.outer.scale.set(1+Math.random()*.2,r,1+Math.random()*.2),this.inner.scale.set(1,.9+Math.random()*.45,1),this.flame.rotation.y=e*9}}};var Si=[[-.66,-1.26],[.66,-1.26]],Hr=[[0,1.36],[-.3,.8],[.3,.8],[-.3,-.4],[.3,-.4]],zr=1.26,Du=9,Fg=17,Og=2.3,Tc=15,wc=6,Ec=.35,Nu=(i,t)=>Math.max(0,Math.min(1,(t-i.y0)/(i.y1-i.y0)));function Rc(i,t){let e=i.wind;return e?e.a0+(e.a1-e.a0)*Nu(e,t):0}function Bg(i,t){let e=i.wind;return e?e.dir*Rc(i,t):0}function kg(i,t){let e=i.wind;return e?1-(1-e.thrustMin)*Nu(e,t):1}var zg=(i,t)=>.78+.22*Math.sin(t*1.7+i.phase),Hg=[...Si,...Hr,[0,.3],[-.3,.2],[.3,.2],[0,-1.2]],Go=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI),Js=class{constructor(t){this.level=t,this.reset()}H(t){let e=this.level.ship;if(e){let r=Math.floor(t-e.bx);if(r>=0&&r<e.cols.length)return this.sy+e.cols[r]}let n=this.level.mover;if(n){let r=Math.floor(t-n.bx-this.off);if(r>=0&&r<n.heights.length)return n.heights[r]}let s=Math.floor(t);return s<0||s>=this.level.width?0:this.level.heights[s]}V(t){let e=this.level.mover;if(!e)return 0;let n=Math.floor(t-e.bx-this.off);return n>=0&&n<e.heights.length?this.moverV:0}shipLevel(t){let e=this.level.ship;if(!e)return 0;let n=e.base;for(let[s,r,a]of e.waves)n+=s*Math.sin(Math.PI*2*t/r+a);return n}onShip(t){let e=this.level.ship;if(!e)return!1;let n=Math.floor(t-e.bx);return n>=0&&n<e.cols.length}VY(t){return this.onShip(t)?this.sv:0}R(t){return this.onShip(t)?this.sRise:0}ceilReason(){let t=this.level;return t.wall?"Crashed into the wall! Turn the rocket sideways to fit through the hole.":t.roof?"Hit the stone ceiling! Stay low and skim along it.":"Crashed into the stone gate! Use the low door."}C(t){let e=Math.floor(t),n=this.level.ceil;return!n||e<0||e>=this.level.width?0:n[e]}S(t,e){return this.level.grid.solid(Math.floor(t),Math.floor(e))===1}reset(){let t=this.level;this.goal=rn({},t.goal),this.goalMoves=(t.goalMoves||[]).map(e=>rn({},e)),this.shiftTimer=0,this.shiftTo=null,this.shifted=null,this.heat=0,this.kt=0,this.fuel=t.fuel?t.fuel.max:0,this.refueling=!1,this.got=(t.coins||[]).map(()=>!1),this.coinCount=0,this.padDrain=this.rollPads(),this.st=0,this.sy=this.shipLevel(0),this.sv=0,this.sRise=0,this.mt=0,this.off=0,this.moverV=0,this.stormT=0,this.strikes=0,this.lift=0,this.padOn=!1,this.balls=[],this.ev=[],this.shots=[],this.cT=0,this.aim=t.pirate?t.pirate.cannons.map(()=>.3):[],this.nextAt=t.volleys?t.volleys.first:0,this.lastPat=-1,this.lastSig=-99,this.sx=t.pirate?t.pirate.bx+(t.raid?t.raid.slide:0):0,this.raidOn=!1,this.raidT=0,this.fired=!1,this.rammed=!1,this.toast=t.toast?{heat:new Array(t.toast.x1-t.toast.x0).fill(0),hit:null}:null,this.runV=0,this.runDir=1,this.simon=t.simon?this.simonInit():null,this.x=(t.start.x0+t.start.x1)/2,this.y=t.sling?this.H(this.x)+t.sling.h:(t.grid?t.start.y:this.H(this.x))+zr,this.charge=0,this.charging=!1,this.armed=!1,this.vx=0,this.vy=0,this.a=t.sling?Math.random()*Math.PI*2:0,this.w=0,this.state="ready",this.thrusting=!1,this.time=0,this.crash=null}angle(){return Go(this.a)}safe(){return this.vy>-Tc&&Math.abs(this.vx)<wc&&Math.abs(this.angle())<Ec}grounded(){return this.state==="ready"||this.state==="landed"||this.state==="won"}pts(t,e,n,s){let r=Math.sin(s),a=Math.cos(s);return t.map(([o,c])=>[e+o*a+c*r,n-o*r+c*a])}update(t,e){if(this.level.coins&&this.state!=="crashed"&&this.collect(),this.shiftTimer>0&&this.state!=="crashed"&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.shifted={from:this.goal,to:this.shiftTo},this.goal=this.shiftTo,this.shiftTo=null,this.shiftTimer=0)),this.level.gate&&this.state!=="crashed"&&this.updateGate(t),this.level.fuel&&this.state!=="crashed"){let r=this.level.fuel;this.refueling=!1,this.state==="landed"&&!e.up&&this.onFuelPad()&&(this.refueling=!0,this.padDrain&&this.padDrain[this.fuelPadIndex()]?this.fuel=Math.max(0,this.fuel-r.drain*t):this.fuel=Math.min(r.max,this.fuel+r.refill*t)),this.fuel<=0?(this.fuel=0,e=bn(rn({},e),{up:!1})):e.up&&!this.grounded0()&&(this.fuel=Math.max(0,this.fuel-r.burn*t))}if(this.level.steam&&this.state!=="crashed"&&(this.kt+=t),this.level.heat&&this.state!=="crashed"&&this.state!=="won"&&this.updateHeat(t,e),this.level.storm&&this.state!=="crashed"&&this.state!=="won"&&this.updateStorm(t),this.level.pirate&&this.updatePirate(t),this.level.simon&&this.state!=="crashed"&&this.state!=="won"&&this.updateSimon(t),this.level.runner&&this.state!=="crashed"&&this.state!=="won"&&this.updateRunner(t),this.state==="crashed")return;if(this.level.mover&&this.updateMover(t),this.level.ship&&this.updateShip(t),this.state==="toppling")return this.topple(t);if(this.state==="won"){this.a+=(0-Go(this.a))*Math.min(1,t*10),this.thrusting=!1;return}if(this.level.sling){if(this.state==="ready")return this.updateSling(t,e);e=bn(rn({},e),{up:!1})}if(this.thrusting=!!e.up,this.grounded())if(e.up||this.steamAccel(this.x,this.y)>Du)this.state="flying",this.vy=.5+this.VY(this.x),this.vx=this.V(this.x);else{this.a+=(0-Go(this.a))*Math.min(1,t*10),this.w=0;return}this.time+=t;let n=Math.max(1,Math.ceil(t/(1/120))),s=t/n;for(let r=0;r<n&&this.state==="flying";r++)this.sub(s,e);this.toast&&this.state==="flying"&&this.updateToast(t),this.checkBounds(),this.checkNearGoal(),this.checkShip()}updateRunner(t){let e=this.level.runner,n=this.goal,s=n.x1-n.x0,r=(n.x0+n.x1)/2,a=r-this.x,o=Math.abs(a),c=0;o<e.flee&&(o>.4&&(this.runDir=Math.sign(a)),c=this.runDir*e.speed*(.55+.9*(1-o/e.flee))),this.runV+=(c-this.runV)*Math.min(1,t*8);let l=n.x0+this.runV*t;l<e.min?(l=e.min,this.runV=0):l>e.max-s&&(l=e.max-s,this.runV=0),n.x0=l,n.x1=l+s}updateToast(t){let e=this.level.toast,n=this.toast;if(n.hit=null,!this.thrusting)return;let s=Math.sin(this.a),r=Math.cos(this.a);if(r<.25)return;let a=this.x-1.26*s,o=this.y-1.26*r,c=(o-e.top)/r;if(c<0||c>e.reach)return;let l=a-s*c,h=Math.pow(1-c/e.reach,1.5)*Math.min(1,(r-.25)/.4);if(l<e.x0-2||l>e.x1+2)return;n.hit={x:l,y:e.top};for(let x=0;x<n.heat.length;x++){let M=e.x0+x+.5-l;n.heat[x]=Math.min(1.2,n.heat[x]+e.rate*h*Math.exp(-(M*M)/(2*e.sigma*e.sigma))*t)}if(n.heat.some(x=>x>=1)){this.doCrash("You burnt the toast! Use short, gentle bursts."),this.crash=bn(rn({},this.crash),{x:l,y:e.top+.5,water:!1});return}let d=n.heat.length,u=e.end,m=(x,M)=>n.heat.slice(x,M).reduce((p,f)=>p+f,0)/(M-x);m(0,u)>=e.win&&m(d-u,d)>=e.win&&(this.state="won",this.vx=this.vy=0,this.thrusting=!1)}updateHeat(t,e){let n=this.level.heat,s=!!e.up&&(this.state==="ready"||this.state==="landed"||this.state==="flying");this.heat=Math.max(0,Math.min(1,this.heat+(s?n.up:-n.down)*t)),this.heat>=1&&this.doCrash("The cheap rocket overheated and burned up! Let the engine cool down.")}steamAccel(t,e){let n=this.level.steam;if(!n)return 0;let s=0;for(let r of n){let a=Math.max(0,Math.min(1,(r.w/2-Math.abs(t-r.cx))/.7));!a||e<r.base||(s+=r.lift*a*Math.max(0,Math.min(1,(r.top-e)/6))*zg(r,this.kt))}return s}hoopHit(t,e){let n=this.level.hoop;if(!n)return!1;let s=n.rimY-n.depth;if(e<s||e>n.rimY+.25)return!1;let r=n.r1+(n.r0-n.r1)*(Math.min(e,n.rimY)-s)/n.depth,a=Math.abs(t-n.cx);return a>=r&&a<r+n.thick}updateStorm(t){this.stormT+=t,!(this.stormT<this.level.storm.period)&&(this.stormT-=this.level.storm.period,this.strikes++,this.state==="flying"&&this.doCrash("Struck by lightning! Be on the ground when the clouds flash."))}updateMover(t){let e=this.level.mover,n=this.onMover(this.x);this.mt+=t;let s=Math.PI*2/e.period,r=e.amp*Math.sin(s*this.mt),a=r-this.off;this.off=r,this.moverV=e.amp*s*Math.cos(s*this.mt),n&&(this.grounded()||this.state==="toppling")&&(this.x+=a,this.pivot&&this.state==="toppling"&&(this.pivot.wx+=a))}updateShip(t){if(t<=0)return;this.st+=t;let e=this.shipLevel(this.st),n=e-this.sy;this.sy=e,this.sv=n/t,this.sRise=Math.max(0,n),this.onShip(this.x)&&(this.grounded()||this.state==="toppling")&&(this.y+=n,this.pivot&&this.state==="toppling"&&(this.pivot.wy+=n))}onMover(t){let e=this.level.mover;if(!e)return!1;let n=Math.floor(t-e.bx-this.off);return n>=0&&n<e.heights.length}updateSling(t,e){let n=this.level.sling;if(this.thrusting=!1,this.w=0,e.up||(this.armed=!0),e.up&&this.armed){this.charging=!0,this.charge=Math.min(1,this.charge+t/n.chargeTime);return}if(this.charging){let s=n.vMin+this.charge*(n.vMax-n.vMin);this.vx=Math.sin(this.a)*s,this.vy=Math.cos(this.a)*s,this.charging=!1,this.state="flying";return}this.a+=n.spin*t}muzzleAt(t,e){let n=this.level.pirate;return[this.sx+n.cannons[t].x-Math.cos(e)*1.5,n.y+.5+Math.sin(e)*1.5]}updatePirate(t){let e=this.level,n=e.pirate,s=this.state!=="crashed"&&this.state!=="won";this.cT+=t,e.volleys&&s&&this.runVolleys(),e.raid&&s&&this.runRaid(t);for(let r of this.balls){if(r.vy-=n.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.age+=t,s&&e.raid&&!r.dead&&r.x>e.raid.base.x0&&r.x<e.raid.base.x1&&r.y<e.raid.base.top){this.baseHit(r);continue}if(s&&!r.dead){let[o,c]=Ac(this);if(Gg(r.x,r.y,o,c)<1){r.dead=!0,this.ev.push({t:"impact",x:r.x,y:r.y,water:!1}),this.doCrash("Hit by a cannonball! Dodge the volleys.");continue}}if(r.dead)continue;let a=this.H(r.x);r.y<a?(r.dead=!0,this.ev.push({t:"impact",x:r.x,y:a,water:!1})):r.y<-.2?(r.dead=!0,this.ev.push({t:"impact",x:r.x,y:0,water:!0})):(e.volleys&&r.x<e.volleys.safeX||r.age>14)&&(r.dead=!0)}this.balls.some(r=>r.dead)&&(this.balls=this.balls.filter(r=>!r.dead))}runVolleys(){let t=this.level.volleys,e=this.level.pirate;if(!this.shots.length){if(this.cT<this.nextAt)return;let n=Vg(this.lastPat,this.lastSig,e.cannons.length,e.gravity);this.lastPat=n.pat,this.lastSig=n.sig,this.shots=n.shots;let s={};for(let r of this.shots)if(r.at=this.cT+t.aim+r.d,!s[r.c]){s[r.c]=1,this.aim[r.c]=r.e;let[a,o]=this.muzzleAt(r.c,r.e);this.ev.push({t:"aim",x:a,y:o})}return}for(let n=this.shots.length-1;n>=0;n--){let s=this.shots[n];if(this.cT<s.at)continue;this.shots.splice(n,1),this.aim[s.c]=s.e;let[r,a]=this.muzzleAt(s.c,s.e);this.balls.push({x:r,y:a,vx:-Math.cos(s.e)*s.v,vy:Math.sin(s.e)*s.v,age:0,dead:!1}),this.ev.push({t:"fire",x:r,y:a,e:s.e})}this.shots.length||(this.nextAt=this.cT+t.gap[0]+Math.random()*(t.gap[1]-t.gap[0]))}raidSolve(t,e,n){let s=this.level.raid,r=this.level.pirate,a=s.flight,o=.6,c=0,l=0,h=0,d=0;for(let u=0;u<4;u++)[c,l]=this.muzzleAt(t,o),h=(e-c)/a,d=(n-l+.5*r.gravity*a*a)/a,o=Math.atan2(d,-h);return{e:o,mx:c,my:l,vx:h,vy:d}}runRaid(t){let e=this.level.raid,n=this.level.pirate;if(!this.raidOn){if(this.x<e.triggerX)return;this.raidOn=!0,this.raidT=0,this.ev.push({t:"alarm"})}this.raidT+=t;let s=Math.min(1,this.raidT/e.arrive);if(this.sx=n.bx+e.slide*(1-s)*(1-s),!this.fired){for(let r=0;r<n.cannons.length;r++)this.aim[r]=this.raidSolve(r,e.target.x,e.target.y).e;this.raidT>=e.fuse&&s>=1&&(this.fired=!0,this.shots=e.shots.map((r,a)=>({c:r,at:this.raidT+a*e.gapT,k:a})))}for(let r=this.shots.length-1;r>=0;r--){let a=this.shots[r];if(this.raidT<a.at)continue;this.shots.splice(r,1);let o=this.raidSolve(a.c,e.target.x+(a.k-1)*1.3,e.target.y);this.aim[a.c]=o.e,this.balls.push({x:o.mx,y:o.my,vx:o.vx,vy:o.vy,age:0,dead:!1}),this.ev.push({t:"fire",x:o.mx,y:o.my,e:o.e})}}baseHit(t){let e=this.level.raid.base;t.dead=!0,this.ev.push({t:"impact",x:t.x,y:t.y,water:!1}),this.doCrash("The pirates blew up the base! Sink their ship before it fires."),this.crash=bn(rn({},this.crash),{x:(e.x0+e.x1)/2,y:e.top,water:!1,base:!0})}checkShip(){let t=this.level,e=t.pirate;if(!(!e||this.state!=="flying"||t.raid&&!this.raidOn))for(let[n,s]of[...this.pts(Si,this.x,this.y,this.a),...this.pts(Hr,this.x,this.y,this.a)]){let r=Math.floor(n-this.sx);if(!(r<0||r>=15)&&s<e.y+(r>=9&&r<14?1.4:.05)&&s>-2)return this.hitShip()}}hitShip(){this.level.raid&&!this.fired?(this.rammed=!0,this.state="crashed",this.crash={reason:"You sank the pirate ship!",water:!1,x:this.x,y:this.y,vx:this.vx,vy:this.vy}):this.doCrash(this.level.raid?"Too late! The cannons had already fired.":"Rammed the pirate ship! Fly over it... or rather, stay away from it.")}simonInit(){let t=this.level.simon,e;do{e=[];for(let n=0;n<t.rounds;n++)e.push(t.platforms[Math.floor(Math.random()*t.platforms.length)].id)}while(new Set(e).size<2);return{seq:e,phase:"idle",round:1,t:0,inIdx:0,lit:null,v:0,key:""}}updateSimon(t){let e=this.level.simon,n=this.simon,s=1.45,r=1;if(n.phase==="idle")this.x>=e.screen.cx-e.near&&(n.phase="intro",n.t=0);else if(n.phase==="intro")n.t+=t,n.t>=1.6&&(n.phase="show",n.t=0);else if(n.phase==="show"){n.t+=t;let o=Math.floor(n.t/s);o>=n.round?(n.phase="input",n.inIdx=0,n.lit=null):n.lit=n.t-o*s<r?n.seq[o]:null}else n.phase==="ok"?(n.t+=t,n.t>=1.7&&(n.round++,n.phase="pause",n.t=0)):n.phase==="pause"&&(n.t+=t,n.t>=.7&&(n.phase="show",n.t=0));let a=n.phase+"|"+n.lit+"|"+n.round+"|"+n.inIdx;a!==n.key&&(n.key=a,n.v++)}checkSimon(){let t=this.level.simon,e=this.simon;if(!e||e.phase!=="input")return;let n=t.platforms.find(s=>this.x-.66>=s.x0-.05&&this.x+.66<=s.x1+.05);if(n){if(n.id!==e.seq[e.inIdx]){e.phase="fail",e.v++,this.doCrash("Simon didn't say that! Wrong platform.");return}e.inIdx++,e.v++,e.inIdx>=e.round&&(e.t=0,e.round>=t.rounds?(e.phase="done",this.state="won"):e.phase="ok")}}checkBounds(){if(this.state!=="flying")return;let t=this.level.bounds||{minX:-40,maxX:this.level.width+40,maxY:60};this.y>t.maxY?this.doCrash("Flew too high! The rocket left the safe airspace."):(this.x<t.minX||this.x>t.maxX)&&this.doCrash("Flew out of the map!")}sub(t,e){let n=this.x,s=this.y,r=this.a,a=((e.right?1:0)-(e.left?1:0))*Og,o=this.level.wobble;o&&(a+=o.k*Go(this.a)+o.bias*Math.sin(this.time*o.freq)),this.w+=(a-this.w)*Math.min(1,t*10),this.a+=this.w*t;let c=e.up?Fg*kg(this.level,this.y):0;this.vx+=Math.sin(this.a)*c*t+Bg(this.level,this.y)*t,this.vy+=(Math.cos(this.a)*c-Du+this.steamAccel(this.x,this.y))*t;let l=1-.08*t;this.vx*=l,this.vy*=l;let h=Math.hypot(this.vx,this.vy);h>22&&(this.vx*=22/h,this.vy*=22/h),this.x+=this.vx*t,this.y+=this.vy*t,this.level.grid?this.collideGrid(n,s,r):this.collide(n,s,r)}collide(t,e,n){let s=this.pts(Si,this.x,this.y,this.a),r=this.pts(Si,t,e,n),a=!1;for(let o=0;o<2;o++){let[c,l]=s[o],h=this.H(c);if(this.gateHit(c,l))return this.doCrash("Crashed into the gate!");{let d=this.C(c);if(d&&l>d)return this.doCrash(this.ceilReason())}if(h===0){if(l<0)return this.doCrash("Splashdown! The rocket fell into the water.",!0);continue}if(l<h)if(r[o][1]>=h-.001-this.R(c))a=!0;else{if(Math.abs(this.vx-this.V(c))>2.5)return this.doCrash("Crashed into the side of a block.");this.x=t,this.vx=this.V(c)}}for(let[o,c]of this.pts(Hr,this.x,this.y,this.a)){let l=this.H(o);if(this.gateHit(o,c))return this.doCrash("Crashed into the gate!");{let h=this.C(o);if(h&&c>h)return this.doCrash(this.ceilReason())}if(l===0){if(c<0)return this.doCrash("Splashdown! The rocket fell into the water.",!0);continue}if(c<l)return this.doCrash("The rocket body hit the ground. Land on the engine fins!")}if(this.level.hoop){for(let[o,c]of this.pts(Hg,this.x,this.y,this.a))if(this.hoopHit(o,c))return this.doCrash(c>this.level.hoop.rimY-.5?"Clank! The rocket hit the rim of the hoop.":"Tangled in the net! Come in from above and drop straight through the hoop.")}a&&this.touchdown()}collect(){let t=this.level.coins;for(let e=0;e<t.length;e++)!this.got[e]&&Math.hypot(t[e].x-this.x,t[e].y-this.y)<1.35&&(this.got[e]=!0,this.coinCount++,this.ev.push({t:"coin"}))}rollPads(){let t=this.level.gamble;if(!t)return null;let e=(this.level.fuelPads||[]).length;for(let n=0;n<200;n++){let s=Array.from({length:e},()=>Math.random()<.5);if(t.groups.every(r=>r.some(a=>s[a])&&r.some(a=>!s[a])))return s}return Array.from({length:e},(n,s)=>s%2===0)}fuelPadIndex(){return(this.level.fuelPads||[]).findIndex(t=>this.x-.66>=t.x0-.05&&this.x+.66<=t.x1+.05)}onFuelPad(){return(this.level.fuelPads||[]).some(t=>this.x-.66>=t.x0-.05&&this.x+.66<=t.x1+.05)}grounded0(){return this.state==="toppling"||this.state==="won"}updateGate(t){let e=this.level.gate;this.padOn=this.state==="landed"&&this.x>=e.pad.x0-.05&&this.x<=e.pad.x1+.05,this.lift=Math.max(0,Math.min(e.openH,this.lift+(this.padOn?e.openSpeed:-e.closeSpeed)*t))}gateHit(t,e){let n=this.level.gate;return!n||t<n.x0||t>=n.x1?!1:e>this.H(n.x0)+this.lift&&e<n.top+this.lift}collideGrid(t,e,n){let s=this.pts(Si,this.x,this.y,this.a),r=this.pts(Si,t,e,n),a=!1;for(let o=0;o<2;o++){let[c,l]=s[o];if(!this.S(c,l))continue;let h=Math.floor(l)+1;if(r[o][1]>=h-.001&&!this.S(c,h+.01))a=!0;else{if(Math.abs(this.vx)>2.5||this.vy>2.5)return this.doCrash("Crashed into the tunnel wall.");this.x=t,this.vx=0}}for(let[o,c]of this.pts(Hr,this.x,this.y,this.a))if(this.S(o,c))return this.doCrash("The rocket hit the tunnel wall. Stay in the middle!");a&&this.touchdownGrid()}touchdownGrid(){let t=this.angle();if(this.vy<=-Tc||Math.abs(this.vx)>=wc)return this.doCrash("Too fast! Slow down before touchdown.");if(Math.abs(t)>=Ec)return this.doCrash("Lost balance! Land flat on both fins.");let e=r=>{let a=Math.floor(this.y-zr+.3);for(;!this.S(r,a)&&a>0;)a--;for(;this.S(r,a+1);)a++;return a+1},n=e(this.x-.66),s=e(this.x+.66);if(n!==s)return this.doCrash("Lost balance! Land flat on both fins.");this.y=n+zr,this.vx=0,this.vy=0,this.w=0,this.state="landed",this.checkGoal(n)}checkNearGoal(){if(this.state!=="flying"||!this.goalMoves.length||this.shiftTimer)return;let t=this.goal,e=t.y!==void 0?t.y:this.H(t.x0),n=this.y-zr-e;this.vy<0&&n<2.5&&n>-.5&&this.x>t.x0-.5&&this.x<t.x1+.5&&(this.shiftTo=this.goalMoves.shift(),this.shiftTimer=.12)}checkGoal(t){let e=this.level.mover,n=e?{x0:this.goal.x0+this.off,x1:this.goal.x1+this.off}:this.goal;this.x-.66>=n.x0-.05&&this.x+.66<=n.x1+.05&&t===(n.y!==void 0?n.y:this.H(n.x0))&&(this.goalMoves.length&&!this.shiftTimer?(this.shiftTo=this.goalMoves.shift(),this.shiftTimer=.55):this.shiftTimer||(this.state="won"))}touchdown(){let t=this.angle(),e=this.level.landing||{};if(this.vy-this.VY(this.x)<=-(e.vy||Tc)||Math.abs(this.vx-(this.V(this.x-.66)||this.V(this.x+.66)))>=(e.vx||wc))return this.doCrash("Too fast! Slow down before touchdown.");if(Math.abs(t)>=Ec)return this.startTopple(t>0?1:-1);let n=this.H(this.x-.66),s=this.H(this.x+.66);if(n!==s||n===0)return this.startTopple(n>s?-1:1,n>s?0:1);this.y=n+zr,this.vx=0,this.vy=0,this.w=0,this.state="landed",this.checkGoal(n),this.checkSimon()}startTopple(t,e){let n=this.pts(Si,this.x,this.y,this.a);e===void 0&&(e=n[0][1]<n[1][1]?0:1);let[s]=n[e];this.pivot={wx:s,wy:Math.max(this.H(s),0),lx:Si[e][0],ly:Si[e][1]},this.state="toppling",this.vx=this.vy=0,this.w=t*.5,this.thrusting=!1}topple(t){this.thrusting=!1;let e=Math.sign(this.w)||1;this.w+=e*7*t,this.a+=this.w*t;let n=Math.sin(this.a),s=Math.cos(this.a),r=this.pivot;this.x=r.wx-(r.lx*s+r.ly*n),this.y=r.wy-(-r.lx*n+r.ly*s);for(let[a,o]of this.pts(Hr,this.x,this.y,this.a)){let c=this.H(a);if(o<c||c===0&&o<0)return this.doCrash("Tipped over! The top of the rocket hit the ground.",c===0)}Math.abs(this.a)>1.6&&this.doCrash("Tipped over! The top of the rocket hit the ground.")}doCrash(t,e=!1){this.level.fuel&&this.fuel<=0&&e&&(t="Out of fuel! The rocket dropped into the water. Refill on a blue pad."),this.level.theme==="kitchen"&&(e?t="Splat! The rocket fell off the plate.":/Flew too high/.test(t)&&(t="Bonk! The steam pushed the rocket into the kitchen ceiling."));let n=this.level.wall;n&&!e&&/side of a block|body hit the ground/.test(t)&&this.x>n.x0-2&&this.x<n.x1+2&&(t="Crashed into the wall! Turn the rocket sideways to fit through the hole."),this.state="crashed",this.crash={reason:t,water:e,x:this.x,y:Math.max(this.y,e?0:this.y),vx:this.vx,vy:this.vy}}};function Gg(i,t,e,n){let s=n[0]-e[0],r=n[1]-e[1],a=s*s+r*r,o=a?Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/a)):0;return Math.hypot(i-(e[0]+s*o),t-(e[1]+r*o))}var Ie=(i,t)=>i+Math.random()*(t-i);function Vg(i,t,e,n){let s=(l,h,d,u)=>({c:l%e,d:h,e:u,v:Math.max(12,Math.min(30,Math.sqrt(d*n/Math.sin(2*u)))),D:d}),r=[()=>{let l=Ie(26,56),h=Ie(.2,.32),d=Ie(.16,.24);return[0,1,2,3].map(u=>s(u,0,l+Ie(-2,2),h+u*d))},()=>{let l=Ie(14,24),h=Ie(8,13),d=Ie(.35,.6);return[0,1,2,3].map(u=>s(u,u*.32,l+u*h,d))},()=>{let l=Ie(46,58),h=Ie(8,13),d=Ie(.35,.6);return[0,1,2,3].map(u=>s(u,u*.32,l-u*h,d))},()=>[0,1,2].map(l=>s(l+1,l*.22,Ie(12,56),Ie(.95,1.2))),()=>[0,1,2].map(l=>s(l,l*.4,Ie(24,34),Ie(.12,.2))),()=>{let l=Ie(14,30),h=l+Ie(14,26);return[s(0,0,l,Ie(.3,.5)),s(2,0,l+Ie(3,6),Ie(.6,.8)),s(1,.9,h,Ie(.3,.5)),s(3,.9,h+Ie(3,6),Ie(.6,.8))]},()=>Array.from({length:5},(l,h)=>s(Math.floor(Ie(0,e)),Ie(0,1.4),Ie(12,58),Ie(.18,1.05)))],a,o,c;for(let l=0;l<30&&(a=Math.floor(Math.random()*r.length),!(a!==i&&(o=r[a](),c=o.reduce((h,d)=>h+d.D+20*d.e,0)/o.length,Math.abs(c-t)>=5)));l++);return o.sort((l,h)=>l.d-h.d),{pat:a,sig:c,shots:o}}var Ac=i=>{let t=Math.sin(i.a),e=Math.cos(i.a);return[[i.x-1.26*t,i.y-1.26*e],[i.x+1.36*t,i.y+1.36*e]]};function Wg(i,t,e,n){let s=[t[0]-i[0],t[1]-i[1]],r=[n[0]-e[0],n[1]-e[1]],a=[i[0]-e[0],i[1]-e[1]],o=s[0]*s[0]+s[1]*s[1],c=r[0]*r[0]+r[1]*r[1],l=r[0]*a[0]+r[1]*a[1],h=S=>Math.max(0,Math.min(1,S)),d=s[0]*a[0]+s[1]*a[1],u=s[0]*r[0]+s[1]*r[1],m=o*c-u*u,x=m>1e-9?h((u*l-d*c)/m):0,M=(u*x+l)/c;M<0?(M=0,x=h(-d/o)):M>1&&(M=1,x=h((u-d)/o));let p=i[0]+s[0]*x-(e[0]+r[0]*M),f=i[1]+s[1]*x-(e[1]+r[1]*M);return Math.hypot(p,f)}function Uu(i,t,e=.62){let[n,s]=Ac(i),[r,a]=Ac(t);return Wg(n,s,r,a)<e*2}var Vo=class{constructor(t,e=260){let n=new oe(1,1,1);this.items=[];for(let s=0;s<e;s++){let r=new qt(n,new Ve({color:16777215}));r.visible=!1,t.add(r),this.items.push({m:r,vx:0,vy:0,vz:0,life:0,max:1,size:.2,g:0,spin:0})}this.next=0,this.night=!1}emit(t,e,n,s,r,a,o,c,l,h=0){let d=this.items[this.next];this.next=(this.next+1)%this.items.length,d.m.position.set(t,e,n),d.m.material.color.set(l),d.m.visible=!0,d.m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),Object.assign(d,{vx:s,vy:r,vz:a,life:o,max:o,size:c,g:h,spin:(Math.random()-.5)*8})}exhaust(t){let e=-Math.sin(t.a),n=-Math.cos(t.a);for(let s=0;s<2;s++){let r=5+Math.random()*4,a=()=>(Math.random()-.5)*1.6;this.emit(t.x+e*1.5+a()*.15,t.y+n*1.5,a()*.15,e*r+t.vx*.4+a(),n*r+t.vy*.4+a(),a()*.6,.3+Math.random()*.25,.16+Math.random()*.14,Math.random()<.5?16747039:16767291)}!this.night&&Math.random()<.35&&this.emit(t.x+e*1.7,t.y+n*1.7,0,e*3+(Math.random()-.5),n*3,Math.random()-.5,.8,.28,10134445)}launch(t,e){let n=-Math.sin(t.a),s=-Math.cos(t.a),r=14+Math.round(e*26);for(let a=0;a<r;a++){let o=4+Math.random()*(6+e*10),c=()=>(Math.random()-.5)*3;this.emit(t.x+n*1.4,t.y+s*1.4,0,n*o+c(),s*o+c(),c()*.6,.35+Math.random()*.4,.16+Math.random()*.2,a%3===0?16777215:a%2?16747039:16767291)}}explode(t,e,n){let s=[15987699,14696506,5593958,3898336];for(let r=0;r<40;r++){let a=Math.random()*Math.PI*2,o=3+Math.random()*7;this.emit(t,e,0,Math.cos(a)*o,Math.sin(a)*o+3,(Math.random()-.5)*6,1.6+Math.random(),.2+Math.random()*.25,s[r%4],14)}for(let r=0;r<45;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*8;this.emit(t,e,0,Math.cos(a)*o,Math.sin(a)*o,(Math.random()-.5)*6,.5+Math.random()*.5,.25+Math.random()*.3,n?r%2?12576511:5220592:r%2?16742936:16767291,n?12:2)}}cannon(t,e,n){let s=-Math.cos(n),r=Math.sin(n);for(let a=0;a<12;a++){let o=3+Math.random()*6,c=()=>(Math.random()-.5)*2.5;this.emit(t,e,0,s*o+c(),r*o+c(),c()*.5,.25+Math.random()*.2,.16+Math.random()*.14,a%2?16767291:16747039)}for(let a=0;a<6;a++)this.emit(t+s*.3,e+r*.3,(Math.random()-.5)*.8,s*(1+Math.random()*2),r*(1+Math.random()*2)+.6,Math.random()-.5,.9+Math.random()*.4,.4+Math.random()*.3,9080729)}aimPuff(t,e){for(let n=0;n<2;n++)this.emit(t,e,0,Math.random()-.5,.6+Math.random(),(Math.random()-.5)*.5,.7,.3,12172999)}impact(t,e,n){for(let s=0;s<16;s++){let r=Math.random()*Math.PI,a=2+Math.random()*5;this.emit(t,e,0,Math.cos(r)*a,Math.sin(r)*a+2,(Math.random()-.5)*3,.5+Math.random()*.4,.18+Math.random()*.2,n?s%2?12576511:5220592:s%3===0?16756782:s%2?8344111:9080729,12)}}confetti(t,e){let n=[16735581,16767291,5227519,8315009,16777215];for(let s=0;s<70;s++)this.emit(t,e+1,0,(Math.random()-.5)*9,5+Math.random()*8,(Math.random()-.5)*6,1.6+Math.random(),.18,n[s%5],9)}clear(){for(let t of this.items)t.life=0,t.m.visible=!1}update(t){for(let e of this.items)if(!(e.life<=0)){if(e.life-=t,e.life<=0){e.m.visible=!1;continue}e.vy-=e.g*t,e.m.position.x+=e.vx*t,e.m.position.y+=e.vy*t,e.m.position.z+=e.vz*t,e.m.rotation.x+=e.spin*t,e.m.rotation.y+=e.spin*t,e.m.scale.setScalar(e.size*Math.max(.05,e.life/e.max))}}};var Wo=class{constructor(t,e,n=90){this.level=e,this.dir=e.wind.dir,this.group=new Ae,t.add(this.group);let s=new oe(1,.06,.06);this.items=[];for(let r=0;r<n;r++){let a=new qt(s,new Ve({color:16777215,transparent:!0,opacity:.3,depthWrite:!1}));this.group.add(a),this.items.push({m:a,k:.8+Math.random()*.4,y:0,x:0})}this.cx=0,this.cy=6,this.items.forEach(r=>this.respawn(r,!0))}respawn(t,e){t.y=Math.max(1,this.cy+(Math.random()*2-1)*15),t.x=this.cx+(e?(Math.random()*2-1)*32:-this.dir*32),t.m.position.z=-3+Math.random()*7}update(t,e,n){this.cx=e,this.cy=n;for(let s of this.items){let r=Rc(this.level,s.y),a=Math.min(1,r/this.level.wind.a1);s.x+=this.dir*(2+r*4)*s.k*t,(Math.abs(s.x-e)>32||Math.abs(s.y-n)>16)&&this.respawn(s,!1),s.m.position.x=s.x,s.m.position.y=s.y,s.m.scale.x=.8+a*5*s.k,s.m.material.opacity=.08+a*.5}}dispose(t){t.remove(this.group);for(let e of this.items)e.m.material.dispose();this.items[0].m.geometry.dispose()}};var Xo=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.on=!1,this.t=0,this.drops=[],this.dots=[],this.streaks=[],this.w=1,this.h=1,this.S=1,this.resize()}setOn(t){t!==this.on&&(this.on=t,this.cv.classList.toggle("hidden",!t),t?this.seed():this.ctx.clearRect(0,0,this.w,this.h))}resize(){this.w=this.cv.width=Math.max(2,Math.round(innerWidth*.6)),this.h=this.cv.height=Math.max(2,Math.round(innerHeight*.6)),this.on&&this.seed()}seed(){let{w:t,h:e}=this,n=Math.min(t,e)/360;this.u=n,this.drops=[],this.dots=[],this.streaks=[];for(let s=0;s<26;s++)this.drops.push(this.newDrop(Math.random()*e));for(let s=0;s<160;s++)this.dots.push(this.newDot(!0));for(let s=0;s<70;s++)this.streaks.push({x:Math.random()*t,y:Math.random()*e,l:(14+Math.random()*26)*n,v:(500+Math.random()*400)*n,a:.05+Math.random()*.08})}newDrop(t){let e=this.u,n=(5+Math.random()*9)*e;return{x:Math.random()*this.w,y:t,r:n,vy:0,wait:Math.random()*3,run:0,trail:[],sway:Math.random()*6}}newDot(t){let e=this.u;return{x:Math.random()*this.w,y:Math.random()*this.h,r:(1.2+Math.random()*2.4)*e,life:t?Math.random()*12:0,max:8+Math.random()*10}}update(t){if(!this.on||t<=0)return;let{w:e,h:n,u:s}=this;this.t+=t;for(let r=0;r<this.drops.length;r++){let a=this.drops[r];a.run>0?(a.run-=t,a.vy=Math.min(a.vy+260*s*t,(70+a.r*7)*s),a.x+=Math.sin(this.t*2+a.sway)*6*s*t,a.y+=a.vy*t,a.trail.push([a.x,a.y]),a.trail.length>28&&a.trail.shift(),a.run<=0&&(a.vy=0)):(a.wait-=t,a.vy=0,a.trail.length&&a.trail.shift(),a.wait<=0&&(a.run=.6+Math.random()*1.6,a.wait=1+Math.random()*4)),a.y-a.r>n&&(this.drops[r]=this.newDrop(-a.r-Math.random()*40*s))}for(let r=0;r<this.dots.length;r++){let a=this.dots[r];a.life+=t,a.life>a.max&&(this.dots[r]=this.newDot(!1))}for(let r of this.streaks)r.y+=r.v*t,r.x-=r.v*.12*t,r.y>n&&(r.y=-r.l,r.x=Math.random()*e+n*.1)}draw(t){if(!this.on)return;let e=this.ctx,{w:n,h:s,u:r}=this,a=t.width/n;e.clearRect(0,0,n,s),e.lineCap="round";for(let l of this.streaks)e.strokeStyle=`rgba(220,232,255,${l.a})`,e.lineWidth=Math.max(1,r*.9),e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(l.x+l.l*.12,l.y+l.l),e.stroke();for(let l of this.dots){let h=Math.min(1,l.life/.6,(l.max-l.life)/2);e.globalAlpha=Math.max(0,h)*.9,e.fillStyle="rgba(20,30,48,0.35)",e.beginPath(),e.arc(l.x,l.y+l.r*.2,l.r,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.arc(l.x-l.r*.3,l.y-l.r*.35,l.r*.3,0,7),e.fill()}e.globalAlpha=1;for(let l of this.drops){if(l.trail.length>1){e.strokeStyle="rgba(210,225,245,0.16)",e.lineWidth=l.r*.5,e.beginPath(),e.moveTo(l.trail[0][0],l.trail[0][1]);for(let[m,x]of l.trail)e.lineTo(m,x);e.stroke()}let h=l.r,d=h*a*1.9;e.save(),e.beginPath(),e.ellipse(l.x,l.y,h*.86,h,0,0,7),e.clip(),e.translate(l.x,l.y),e.scale(-1,-1);try{e.drawImage(t,l.x*a-d,l.y*a-d,d*2,d*2,-h,-h,h*2,h*2)}catch(m){}e.restore();let u=e.createRadialGradient(l.x-h*.25,l.y-h*.3,h*.1,l.x,l.y,h);u.addColorStop(0,"rgba(255,255,255,0.18)"),u.addColorStop(.7,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(10,20,40,0.5)"),e.fillStyle=u,e.beginPath(),e.ellipse(l.x,l.y,h*.86,h,0,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.8)",e.beginPath(),e.arc(l.x-h*.3,l.y-h*.4,h*.18,0,7),e.fill()}for(let[l,h]of[[0,s],[n,s],[0,0],[n,0]]){let d=e.createRadialGradient(l,h,0,l,h,Math.min(n,s)*.55);d.addColorStop(0,"rgba(225,235,248,0.28)"),d.addColorStop(1,"rgba(225,235,248,0)"),e.fillStyle=d,e.fillRect(0,0,n,s)}let o=Math.max(6,r*14),c=o*1.8;e.fillStyle="#2b2118",e.fillRect(0,0,n,o),e.fillRect(0,0,o,s),e.fillRect(n-o,0,o,s),e.fillRect(0,s-c,n,c),e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(o,o,n-o*2,2),e.fillRect(o,o,2,s-o-c),e.fillStyle="#3d2f22",e.fillRect(0,s-c,n,o*.45)}};var Xg="assets/audio/thrust.mp3",qg="assets/audio/explosion.mp3";var qo=class{constructor(){this.ctx=null,this.buf={},this.raw={},this.want=!1,this.thrust=null,this._fetch("thrust",Xg),this._fetch("explosion",qg);let t=()=>this.unlock();for(let e of["pointerdown","keydown","touchend"])addEventListener(e,t,{passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}_fetch(t,e){this.raw[t]=fetch(e).then(n=>n.arrayBuffer()).catch(()=>null)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;for(let e of Object.keys(this.raw))this.raw[e].then(n=>n&&new Promise((s,r)=>this.ctx.decodeAudioData(n,s,r))).then(n=>{n&&(this.buf[e]=n)}).catch(()=>{})}this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume(),this.rainWant&&!this.rain&&this._startRain()}setThrust(t){this.want=t,!(!this.ctx||!this.buf.thrust)&&(t&&!this.thrust?this._startThrust():!t&&this.thrust?this._stopThrust():t&&this.thrust&&this._keepScheduled())}_segment(t,e,n){let s=this.ctx,r=this.buf.thrust,a=this.thrust,o=s.createBufferSource(),c=s.createGain();o.buffer=r,o.connect(c),c.connect(a.master);let l=r.duration-e,h={src:o,gain:c,start:t,end:t+l};if(n){let d=new Float32Array(32).map((u,m)=>Math.sin(m/31*Math.PI/2));c.gain.setValueAtTime(0,t),c.gain.setValueCurveAtTime(d,t,.45)}return o.start(t,e),a.segs.push(h),h}_fadeOutSeg(t){let e=new Float32Array(32).map((n,s)=>Math.cos(s/31*Math.PI/2));t.gain.gain.setValueCurveAtTime(e,t.end-.45,.45)}_startThrust(){let t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.6,e+.02),n.connect(t.destination),this.thrust={master:n,segs:[]};let s=this._segment(e+.005,0,!1);this._queueNext(s)}_queueNext(t){let e=t.end-.45;return this._fadeOutSeg(t),this._segment(e,1,!0)}_keepScheduled(){let t=this.thrust,e=this.ctx.currentTime;t.segs=t.segs.filter(s=>s.end>e);let n=t.segs[t.segs.length-1];n&&n.start<=e&&this._queueNext(n)}_stopThrust(){let t=this.thrust,e=this.ctx,n=e.currentTime;this.thrust=null,t.master.gain.cancelScheduledValues(n),t.master.gain.setValueAtTime(t.master.gain.value,n),t.master.gain.linearRampToValueAtTime(0,n+.12);for(let s of t.segs)try{s.src.stop(n+.15)}catch(r){}setTimeout(()=>{try{t.master.disconnect()}catch(s){}},300)}_noise(){let t=this.ctx;if(!this.noise){let e=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.noise=e}return this.noise}setRain(t){this.rainWant=t,this.ctx&&(t&&!this.rain?this._startRain():!t&&this.rain&&this._stopRain())}_startRain(){let t=this.ctx,e=t.currentTime,n=t.createGain(),s=[];n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.5,e+1.5),n.connect(t.destination);let r=(l,h,d)=>{let u=t.createBufferSource(),m=t.createBiquadFilter(),x=t.createBiquadFilter(),M=t.createGain();return u.buffer=this._noise(),u.loop=!0,m.type="highpass",m.frequency.value=l,x.type="lowpass",x.frequency.value=h,M.gain.value=d,u.connect(m),m.connect(x),x.connect(M),M.connect(n),u.start(e,Math.random()*3),s.push(u),M};r(900,6500,.16);let a=r(300,2200,.1),o=t.createOscillator(),c=t.createGain();o.frequency.value=.17,c.gain.value=.05,o.connect(c),c.connect(a.gain),o.start(e),s.push(o),this.rain={master:n,parts:s}}_stopRain(){let t=this.rain,e=this.ctx,n=e.currentTime;this.rain=null,t.master.gain.cancelScheduledValues(n),t.master.gain.setValueAtTime(t.master.gain.value,n),t.master.gain.linearRampToValueAtTime(1e-4,n+.6);for(let s of t.parts)try{s.stop(n+.7)}catch(r){}setTimeout(()=>{try{t.master.disconnect()}catch(s){}},900)}thunder(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;if(!this.noise){let s=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.noise=s}let n=(s,r,a,o,c,l,h)=>{let d=t.createBufferSource(),u=t.createBiquadFilter(),m=t.createGain(),x=e+h;d.buffer=this.noise,u.type=s,u.frequency.setValueAtTime(r,x),u.frequency.exponentialRampToValueAtTime(a,x+l),m.gain.setValueAtTime(1e-4,x),m.gain.exponentialRampToValueAtTime(o,x+c),m.gain.exponentialRampToValueAtTime(1e-4,x+l),d.connect(u),u.connect(m),m.connect(t.destination),d.start(x,Math.random()*.5),d.stop(x+l+.1)};n("highpass",3e3,500,.8,.004,.4,0),n("lowpass",1100,70,1,.04,2.8,.06),n("lowpass",420,45,.85,.45,2.6,.55)}boom(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;if(!this.noise){let c=t.createBuffer(1,Math.floor(t.sampleRate*4),t.sampleRate),l=c.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;this.noise=c}let n=t.createOscillator(),s=t.createGain();n.type="sine",n.frequency.setValueAtTime(150,e),n.frequency.exponentialRampToValueAtTime(38,e+.28),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.9,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+.34),n.connect(s),s.connect(t.destination),n.start(e),n.stop(e+.4);let r=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();r.buffer=this.noise,a.type="lowpass",a.frequency.setValueAtTime(1600,e),a.frequency.exponentialRampToValueAtTime(120,e+.4),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.7,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+.45),r.connect(a),a.connect(o),o.connect(t.destination),r.start(e,Math.random()*.5),r.stop(e+.5)}coin(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;[[988,0],[1319,.07]].forEach(([n,s])=>{let r=t.createOscillator(),a=t.createGain();r.type="square",r.frequency.setValueAtTime(n,e+s),a.gain.setValueAtTime(1e-4,e+s),a.gain.exponentialRampToValueAtTime(.16,e+s+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+s+(s?.22:.08)),r.connect(a),a.connect(t.destination),r.start(e+s),r.stop(e+s+.25)})}alarm(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;for(let n=0;n<3;n++){let s=t.createOscillator(),r=t.createGain(),a=e+n*.22;s.type="square",s.frequency.setValueAtTime(n%2?520:740,a),r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.18,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.18),s.connect(r),r.connect(t.destination),s.start(a),s.stop(a+.2)}}explode(){if(!this.ctx||!this.buf.explosion)return;let t=this.ctx.createBufferSource(),e=this.ctx.createGain();t.buffer=this.buf.explosion,e.gain.value=.9,t.connect(e),e.connect(this.ctx.destination),t.start()}};var Ou=["Mission Failed!","I wasn't expecting that. ","Is this even possible?","You can do it!","Don't worry.","You tried atleast.","Don't Try this at home!","Just don't use physics here!","No Goddd Please, Noo!","Complete it, ASAP!","chill aliens are not visiting us!","now that's the problem!","this was not physics fault!","39+71 is not equal 100","Checkmate!","You died, Respawn?","Try something Else!",";(","Aura negative.","Stop wasting the fuel!","Please say it's AI.","It's a small mistake. The mistake:","Do we need to replace this level?","Another loss \u{1F940}","When you don't buy a subscription to that app.","Gravity: +1, You: 0","The ground came out of nowhere.","Houston, we have a problem.","That wasn't a landing, that was a delivery.","Skill issue? Maybe. Physics issue? Definitely.","Rocket insurance expired yesterday.","The first rocket landing was done in 2015. People before that:","Accuracy: 0%, Confidence: 100%","Bro tried.","Hold on, let me blame the wind.","Task failed successfully.","Even the fish felt that.","Next time, try braking before the ground.","Bro, that was the expensive one.","GG (Good Glitch)","Ctrl+Z doesn't work on rockets. \u{1F62D}\u270C\uFE0F","Loading second attempt\u2026 99%","POV: you pressed the wrong button. \u{1F940}","Yooo, why did that rocket crash in particle form?","Don't worry, I'm just taking a loan for another rocket.","The pad was RIGHT THERE.","Error 404: Landing not found.","This is why AI can't surpass us!"],Bu=["Winning arc be like.","Aura: 1000+","Is this the power of the god?","Tung tung tung Sahur!","Correct.","Wait, tomorrow is my exam!","Energy drink effect:","Motivational contents:","You are incredible."," My levels are many, my equals are none!","How?","Done.","777","Great!","When you buy a subscription to that app:","Life then:","yOOO!!!","Smooth like butter.","Space agencies are calling.","Pilot license: approved.","Touchdown! Chef's kiss.","Easy. (It wasn't.)","One small step for me\u2026","That's what I call a soft landing.","Rocket scientist unlocked.","Gravity lost this round.","Main character energy.","Waiting for season 2","Is it a bird? Is it a plane? No, it's a flex. \u{1F525}","Landing so good it deserves a replay. \u{1F480}\u{1F525}","W landing.","Score 100/100 or land a rocket. Bro, next day \u{1F62D}:"],Fu=new Map;function ku(i){let t;do t=Math.floor(Math.random()*i.length);while(i.length>1&&Fu.get(i)===t);return Fu.set(i,t),i[t].trim()}var Bt=i=>document.getElementById(i),zu={menu:Bt("menu"),levels:Bt("levels"),result:Bt("result"),pause:Bt("pause")},wi={completed:[],best:{}};try{wi=Object.assign(wi,JSON.parse(localStorage.getItem("ltr_progress")||"{}"))}catch(i){}var Yg=()=>{try{localStorage.setItem("ltr_progress",JSON.stringify(wi))}catch(i){}},Ei=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover: hover)").matches;function Lc(){document.body.classList.toggle("touch",Ei);let i=innerHeight>innerWidth;typeof wt<"u"&&wt&&wt.howto?Bt("howto").innerHTML=Ei?wt.howto.touch:wt.howto.desktop:Bt("howto").innerHTML=Ei?"Hold \u25C0 \u25B6 to rotate &nbsp;\xB7&nbsp; Tap &amp; hold anywhere to thrust &nbsp;\xB7&nbsp; Land on the black &amp; white block"+(i?"<br>Turn your phone sideways (landscape) for the best view":""):"A / D or \u2190 \u2192 to rotate &nbsp;\xB7&nbsp; \u2191 to thrust &nbsp;\xB7&nbsp; Land on the black &amp; white block",Ei||Bt("touch").classList.add("hidden")}addEventListener("touchstart",()=>{Ei||(Ei=!0,Lc())},{once:!0,passive:!0});addEventListener("contextmenu",i=>i.preventDefault());var Dn=new Bo({canvas:Bt("c"),antialias:!0});Dn.setPixelRatio(Math.min(devicePixelRatio,innerWidth>1600?1:2));Dn.shadowMap.enabled=!0;Dn.shadowMap.type=ns;var Ke=new dr;Ke.fog=new ur(Ho,80,320);var Le=new mn(45,1,.1,1500),Gr=new Sr(16777215,8035520,1.5);Ke.add(Gr);var Hn=new Ar(16773334,2.4);Hn.castShadow=!0;Hn.shadow.mapSize.set(1024,1024);Object.assign(Hn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:90});Hn.shadow.bias=-5e-4;Hn.shadow.normalBias=.03;Ke.add(Hn,Hn.target);var us=Iu(Ke),fs=new Xo(Bt("rain")),Ks=new wr(16751164,0,26,2);Ks.position.set(0,0,2);Ke.add(Ks);var Wu=!1,Zo=0,Ti=0,cs=null,Pc=1.5,hs=-1,$o=0,Hu=0;function Zg(i,t,e,n){Wu=i,qe.night=i,t=!!t&&!i,e=!!e&&!i,n=!!n&&!i,Pc=i?.008:t?.8:e?.95:n?1:1.5,Gr.intensity=Pc,Gr.color.setHex(e?9429967:16777215),Gr.groundColor.setHex(e?4865434:8035520),Hn.visible=!i,Hn.intensity=t?.9:e?.55:n?1.1:2.4,Hn.color.setHex(e?11123967:n?14542320:16773334),us.setNight(i),us.setStorm(t),us.setAurora(e),us.setRain(n),Ke.fog.color.setHex(i?197898:t?5857390:e?928831:n?8687003:Ho),Ke.fog.near=i?25:t||n?55:80,Ke.fog.far=i?130:t?260:n?240:320,Zo=0,Ti=0,cs=null,Ks.intensity=0,hs=-1,$o=0,Dc(0)}function Dc(i){i===0&&Hu===0||(Hu=i,Gr.intensity=Pc+i*4,Se&&Se.setFlash(i),us.setFlash(i),i>0&&Ke.fog.color.copy(us.horizon),Bt("stormFlash").style.opacity=(i*.55).toFixed(3))}var qe=new Vo(Ke),Kn=new qo,te="menu",jo=0,wt,Se,st,ps,Yo,$s=null,ie=null,Qn=null,Jo=!1,Nc=!1,Vr=1,$e=null,jn=null,Ri={left:!1,right:!1,up:!1},ms={left:!1,right:!1,up:!1},ti=new k,ov=new k,Ko=!1,bi=0,ds=0,Ai=null,ls=-1;function Ci(i){for(let e in zu)zu[e].classList.toggle("hidden",e!==i);let t=i==="menu"||i==="game";Bt("howto").classList.toggle("hidden",!t),Bt("levelTag").classList.toggle("hidden",!t),i!=="game"&&Bt("intro").classList.add("hidden"),Bt("btnPause").classList.toggle("hidden",i!=="game"),Bt("btnResume").classList.toggle("hidden",i!=="pause")}function Uc(i){jo=i,wt=Ys[i],Se&&(Ke.remove(Se.group),Se.dispose()),Se=Pu(wt),Ke.add(Se.group),Le.fov=wt.camera.fov,Le.updateProjectionMatrix(),Zg(!!wt.night,!!wt.storm,!!wt.aurora,!!wt.rain),Lc(),$u(),document.body.classList.toggle("rainy",!!wt.rain),fs.setOn(!!wt.rain),$s&&($s.dispose(Ke),$s=null),wt.wind&&($s=new Wo(Ke,wt)),qe.clear(),tl(),Bt("levelTag").textContent="Level "+wt.id+" \xB7 "+wt.name}function tl(){if(st=new Js(wt),Ko=!!wt.blind,ps&&(ps.group.visible=!0,ps.sync(st,0)),wt.mirror){let i=wt.mirror.axis,t=wt.start;$e=new Js(bn(rn({},wt),{start:{x0:2*i-t.x1,x1:2*i-t.x0},goal:{x0:-999,x1:-998}})),jn&&(jn.group.visible=!0,jn.sync($e,0))}else $e=null,jn&&(jn.group.visible=!1);wt.twin?(ie=new Js(bn(rn({},wt),{start:wt.twin.start,goal:wt.twin.goal})),Qn&&(Qn.group.visible=!0,Qn.sync(ie,0))):(ie=null,Qn&&(Qn.group.visible=!1)),Jo=!1,Nc=!1,Vr=1,qe.clear(),ds=0,hs=-1,$o=0,Dc(0),Se&&Se.resetGoal&&Se.resetGoal(),Kg()}function Xu(){let i=wt.camera.offset,t=Math.max(1,1.5-Le.aspect*.5+(Le.aspect<1?(1-Le.aspect)*.8:0));return new k(i[0]*t,i[1]*t,i[2]*t)}function Jg(){let i=wt.camera.fixed,t=Math.tan(Le.fov*Math.PI/360);return Math.max(i.halfW/(t*Le.aspect),i.halfH/t)}var qu=()=>wt.camera.fixed?new k(0,0,Jg()):Xu().multiplyScalar(Vr);function Yu(){if(!ie)return 1;let i=Xu().length()*Math.tan(Le.fov*Math.PI/360)*Le.aspect;return Math.max(1,(Math.abs(st.x-ie.x)/2+9)/(i*.9))}var $g=()=>!!$e&&$e.state!=="crashed";function Zu(){if(wt.camera.fixed)return new k(wt.camera.fixed.cx,wt.camera.fixed.cy,0);if(ie)return new k((st.x+ie.x)/2+1.5,Math.max(st.y,ie.y,4)+1,0);if(Ko)return new k(wt.blind.camX,5,0);if($g()){let i=qu(),t=Math.hypot(i.x,i.y,i.z)*Math.tan(Le.fov*Math.PI/360)*Le.aspect*.95,e=Math.max(st.x-t,Math.min(st.x+t,wt.mirror.axis));return new k(e,Math.max(st.y,$e.y,4)+1,0)}return new k(st.x+1.5,Math.max(st.y,4)+1,0)}function Ju(i){if(te==="menu"||te==="levels"){let s=new k(wt.blind?wt.blind.camX:(wt.start.x0+wt.start.x1)/2+3,4.5,0),r=Math.sin(bi*.25)*.55;Le.position.set(s.x+Math.sin(r)*19,s.y+6,Math.cos(r)*19),Le.up.set(0,1,0),Le.lookAt(s.x-(Le.aspect>1?5:0),s.y,0);return}let t=Zu(),e=i?1-Math.exp(-4*i):1;Vr+=(Yu()-Vr)*e,ti.lerp(t,e),Le.position.copy(ti).add(qu());let n=wt.camera.roll||0;Le.up.set(Math.sin(n),Math.cos(n),0),Le.lookAt(ti)}function Kg(){Vr=Yu(),ti.copy(Zu()),Ju(0)}var Gu=Dn.getPixelRatio();function $u(){let i=!!(wt&&wt.retro);Dn.setPixelRatio(i?Math.min(Gu,288/innerHeight):Gu),Dn.domElement.style.imageRendering=i?"pixelated":"",Dn.setSize(innerWidth,innerHeight,!1)}function Ku(){let i=innerWidth,t=innerHeight;$u(),Le.aspect=i/t,Le.updateProjectionMatrix(),Lc(),fs.resize()}addEventListener("resize",Ku);function Qu(){te="menu",tl(),Ci("menu"),Bt("touch").classList.add("hidden")}function gs(){tl(),te="playing",Ci("game"),Bt("introLevel").textContent="Level "+wt.id,Bt("introTag").textContent=wt.tagline||"";let i=Bt("intro");i.classList.remove("hidden"),i.style.animation="none",i.offsetWidth,i.style.animation="",Ei&&Bt("touch").classList.remove("hidden")}function ju(){let i=Bt("grid");i.innerHTML="";let t=Math.max(6,...Ys.map(s=>s.id)),e=t>6?4:3,n=Math.ceil(t/e)*e;i.style.gridTemplateColumns=`repeat(${e}, 130px)`;for(let s=1;s<=n;s++){let r=Ys.findIndex(c=>c.id===s),a=Ys[r],o=document.createElement("button");if(o.className="card"+(a?"":" locked")+(a&&r===jo?" selected":""),a){let c=wi.completed.includes(a.id);o.innerHTML=`<b>${a.id}</b><span>${a.name}</span><i>${c?"\u2605 Cleared":"Ready"}</i>`,o.onclick=()=>{Uc(r),te="menu",Ci("menu")}}else o.innerHTML=`<b>${s}</b><span>Coming soon</span><i>\u{1F512}</i>`,o.disabled=!0;i.appendChild(o)}}function td(){te==="playing"&&(te="paused",ms.up=!1,Wr=null,Ci("pause"),Bt("touch").classList.add("hidden"))}function Ic(){te==="paused"&&(te="playing",Ci("game"),Ei&&Bt("touch").classList.remove("hidden"))}Bt("btnPause").onclick=td;Bt("btnResume").onclick=Ic;Bt("btnPauseRetry").onclick=gs;Bt("btnPauseMenu").onclick=Qu;Bt("btnPlay").onclick=gs;Bt("btnLevels").onclick=()=>{ju(),te="levels",Ci("levels")};Bt("btnBack").onclick=Qu;Bt("btnRetry").onclick=()=>{gs()};Bt("btnNext").onclick=()=>{Uc(jo+1),gs()};Bt("btnResultLevels").onclick=()=>{ju(),te="levels",tl(),Ci("levels")};function Qg(i,t){te="result",ds=0;let e=Bt("polaroidCap");if(e.textContent=i?"Perfect Victory!":wt.blind?"WHERE IS THE ROCKET!!?":"Mission failed!",e.className=i?"win":"lose",Bt("polaroid").classList.toggle("hidden",!Ai),Ai){Bt("polaroidImg").src=Ai;let a=Bt("polaroid");a.style.animation="none",a.offsetWidth,a.style.animation=""}let n=ku(i?Bu:Ou);Bt("polaroidLine").textContent=n;let s=Bt("resLine");s.textContent=n,s.classList.toggle("hidden",!!Ai),s.style.animation="none",s.offsetWidth,s.style.animation="";{let a=Bt("coinsWon"),o=i&&!!wt.coins;a.classList.toggle("hidden",!o),o&&(a.textContent="\u{1FA99} Coins collected: "+st.coinCount+" / "+wt.coins.length)}let r=i&&!!Ys[jo+1];Bt("btnNext").classList.toggle("hidden",!r),Bt("btnRetry").textContent="Retry",Bt("btnResultLevels").classList.toggle("hidden",i&&r),Ci("result"),Bt("touch").classList.add("hidden")}function jg(){let i=!!wt.blind&&st.state==="crashed";i&&(qe.clear(),Dn.render(Ke,Le));let t=Dn.domElement,e=i?{x:ti.x,y:ti.y}:st.crash||{x:st.x,y:st.y},n=new k(e.x,Math.max(e.y,.5),0).project(Le),s=Math.min(t.width,t.height)*.8,r=(n.x*.5+.5)*t.width-s/2,a=(-n.y*.5+.5)*t.height-s/2;r=Math.max(0,Math.min(t.width-s,r)),a=Math.max(0,Math.min(t.height-s,a));let o=document.createElement("canvas");o.width=o.height=480;let c=o.getContext("2d");if(c.drawImage(t,r,a,s,s,0,0,480,480),wt.rain&&fs.on){let h=fs.cv.width/t.width;c.drawImage(fs.cv,r*h,a*h,s*h,s*h,0,0,480,480)}try{Ai=o.toDataURL("image/jpeg",.9)}catch(h){Ai=null}let l=Bt("flash");l.classList.remove("hidden"),l.style.animation="none",l.offsetWidth,l.style.animation="",setTimeout(()=>l.classList.add("hidden"),400)}var Wr=null;function t1(i){let t=Dn.domElement.getBoundingClientRect();return[st,ie].some(e=>{if(!e)return!1;let n=new k(e.x,e.y,0).project(Le),s=t.left+(n.x*.5+.5)*t.width,r=t.top+(-n.y*.5+.5)*t.height;return Math.hypot(i.clientX-s,i.clientY-r)<Math.max(70,t.height*.14)})}Dn.domElement.addEventListener("pointerdown",i=>{te!=="playing"||Wr!==null||i.pointerType==="mouse"&&!Ei&&!t1(i)||(Wr=i.pointerId,ms.up=!0,i.preventDefault())});var ed=i=>{i.pointerId===Wr&&(Wr=null,ms.up=!1)};addEventListener("pointerup",ed);addEventListener("pointercancel",ed);var Qo={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up"},e1={37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",13:"Enter",27:"Escape",461:"Escape",10009:"Escape",65:"KeyA",68:"KeyD",87:"KeyW",32:"Space",82:"KeyR"},nd=i=>i.code||e1[i.keyCode]||"";addEventListener("keydown",i=>{let t=nd(i);if(Qo[t]&&(Ri[Qo[t]]=!0,te==="playing"&&i.preventDefault()),t==="KeyR"&&(te==="playing"||te==="result"||te==="paused")&&gs(),t==="Enter")if(te==="result"){let e=Bt("btnNext");(e.classList.contains("hidden")?Bt("btnRetry"):e).click()}else te==="menu"?gs():te==="paused"&&Ic();t==="Escape"&&(te==="playing"?td():te==="paused"&&Ic())});addEventListener("keyup",i=>{let t=nd(i);Qo[t]&&(Ri[Qo[t]]=!1)});addEventListener("blur",()=>{Ri.left=Ri.right=Ri.up=!1});for(let i of document.querySelectorAll("#touch button")){let t=i.dataset.k,e=n=>s=>{s.preventDefault(),ms[t]=n,i.classList.toggle("down",n)};i.addEventListener("pointerdown",e(!0)),i.addEventListener("pointerup",e(!1)),i.addEventListener("pointerleave",e(!1)),i.addEventListener("pointercancel",e(!1))}function Cc(){Nc=!0,qe.confetti(st.x,st.y),Ti=1.6,cs=[st.x,st.y+1],ds=1.1,Ai=null,ls=.45;let i=ie?Math.max(st.time,ie.time):st.time;st.pending=["win",`Landed in ${i.toFixed(1)} seconds.`],wi.completed.includes(wt.id)||wi.completed.push(wt.id),(!wi.best[wt.id]||i<wi.best[wt.id])&&(wi.best[wt.id]=i),Yg()}var Vu=performance.now();function id(i){let t=Math.min(.033,(i-Vu)/1e3);if(Vu=i,te==="paused"&&(t=0),bi+=t,te==="playing"||te==="result"){let e=st.state,n={left:Ri.left||ms.left,right:Ri.right||ms.right,up:Ri.up||ms.up};if(st.update(t,n),st.ev.length)for(let o of st.ev.splice(0))o.t==="fire"?(Kn.boom(),qe.cannon(o.x,o.y,o.e)):o.t==="aim"?qe.aimPuff(o.x,o.y):o.t==="impact"?qe.impact(o.x,o.y,o.water):o.t==="alarm"?Kn.alarm():o.t==="coin"&&Kn.coin();for(let o of st.balls)Math.random()<.5&&qe.emit(o.x,o.y,0,0,.3,0,.35,.2,9080729);if(st.toast&&st.toast.hit&&Math.random()<.55){let o=wt.toast,c=st.toast.hit.x,l=Math.max(0,Math.min(st.toast.heat.length-1,Math.floor(c-o.x0)));qe.emit(c+(Math.random()-.5)*.9,o.top+.3,(Math.random()-.5)*1.6,(Math.random()-.5)*.6,1.3+Math.random(),0,.8,.22+Math.random()*.16,st.toast.heat[l]>.75?2763306:15263976)}let s=ie?ie.state:"";ie&&ie.update(t,n),$e&&$e.state!=="crashed"&&($e.update(t,{left:n.right,right:n.left,up:n.up}),$e.thrusting&&$e.state==="flying"&&qe.exhaust($e),te==="playing"&&(st.state==="flying"||st.state==="toppling")&&Uu(st,$e)&&($e.doCrash("Hit the player."),st.doCrash("Smashed into your own reflection!")),$e.state==="crashed"&&(jn.group.visible=!1,Kn.explode(),qe.explode($e.crash.x,$e.crash.y,$e.crash.water))),wt.storm&&st.strikes!==$o&&($o=st.strikes,hs=0,Kn.thunder(),Se.strike(st.x)),st.shifted&&(Se.moveGoal(st.shifted.to),st.shifted=null);let r=st.thrusting&&st.state==="flying";e==="ready"&&st.state==="flying"&&wt.sling&&qe.launch(st,(Math.hypot(st.vx,st.vy)-wt.sling.vMin)/(wt.sling.vMax-wt.sling.vMin));let a=!!ie&&ie.thrusting&&ie.state==="flying";if(Kn.setThrust(te==="playing"&&(r||a||st.charging)),r&&qe.exhaust(st),a&&qe.exhaust(ie),te==="playing"&&e!==st.state&&(st.state==="crashed"?(ps.group.visible=!1,Kn.explode(),qe.explode(st.crash.x,st.crash.y,st.crash.water),Ti=.9,cs=[st.crash.x,Math.max(st.crash.y,1)],ds=.45,Ai=null,ls=.3,st.pending=["crash",st.crash.reason],st.rammed&&(Kn.explode(),qe.explode(st.crash.x+1.5,st.crash.y+.5,!1),Cc())):st.state==="won"&&(!ie||ie.state==="won"?Cc():qe.confetti(st.x,st.y))),ie&&te==="playing"&&(ie.state==="crashed"&&!Jo&&(Jo=!0,Qn.group.visible=!1,Kn.explode(),qe.explode(ie.crash.x,ie.crash.y,ie.crash.water),st.state!=="crashed"&&!st.pending&&(Ti=.9,cs=[ie.crash.x,Math.max(ie.crash.y,1)],ds=.45,Ai=null,ls=.3,st.crash=ie.crash,st.pending=["crash",ie.crash.reason],st.state!=="won"&&(st.state="crashed"))),st.state==="crashed"&&ie.state!=="crashed"&&ie.state!=="won"&&(Jo=!0,ie.state="crashed",ie.crash={x:ie.x,y:ie.y,water:!1,reason:"",vx:0,vy:0}),ie.state==="won"&&s!=="won"&&(st.state==="won"&&!Nc?Cc():qe.confetti(ie.x,ie.y))),st.pending&&te==="playing"&&(ds-=t,ds<=0)){let[o,c]=st.pending;st.pending=null,Qg(o==="win",c)}}te!=="playing"&&Kn.setThrust(!1);{let e=!!wt.fuel&&te!=="menu"&&te!=="levels",n=Bt("fuel");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,st.fuel/wt.fuel.max));Bt("fuelBar").style.width=(s*100).toFixed(1)+"%",n.classList.toggle("low",s<.25),n.classList.toggle("empty",s<=0),n.classList.toggle("refill",st.refueling)}}{let e=!!wt.sling&&te!=="menu"&&te!=="levels";Bt("power").classList.toggle("hidden",!e),e&&(Bt("powerBar").style.clipPath=`inset(0 ${(100-Math.max(0,Math.min(1,st.charge))*100).toFixed(1)}% 0 0)`)}{let e=!!wt.heat&&te!=="menu"&&te!=="levels",n=Bt("temp");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,st.heat));Bt("tempBar").style.clipPath=`inset(0 ${(100-s*100).toFixed(1)}% 0 0)`,n.classList.toggle("hot",s>.8)}}if(st.toast&&Se.setToast(st.toast.heat,bi),wt.runner&&Se.setGoalX(st.goal.x0),Kn.setRain(!!wt.rain&&te!=="menu"&&te!=="levels"),Se.setCoins&&Se.setCoins(st.got,bi),Se.setSteam&&Se.setSteam(bi,st.kt),Se.setGate&&Se.setGate(st.lift,st.padOn),Ko&&st.x>=wt.blind.revealX&&(Ko=!1),wt.storm&&te!=="menu"&&te!=="levels"){let e=0;if(hs>=0){hs+=t;let n=hs;e=n<.09?1:n<.16?.12:n<.3?1:Math.max(0,1-(n-.3)/.5),n>.8&&(hs=-1,e=0)}else if(st.state!=="crashed"&&st.state!=="won"){let n=wt.storm.period-st.stormT,s=wt.storm.warn||.8;n<s&&(n<s&&n>s-.08||n<s*.62&&n>s*.62-.08||n<s*.25&&n>s*.25-.08)&&(e=.3)}Dc(te==="paused"?0:e)}Se.setPirate&&Se.setPirate(st.sx,wt.raid?st.raidOn:!0,st.rammed,st.aim),Se.setBalls&&Se.setBalls(st.balls),Se.setScreen&&Se.setScreen(st.simon);{let e=!!wt.raid&&st.raidOn&&te!=="menu"&&te!=="levels",n=Bt("cannon");if(n.classList.toggle("hidden",!e),e){let s=Math.max(0,Math.min(1,st.fired?1:st.raidT/wt.raid.fuse));Bt("cannonBar").style.clipPath=`inset(0 ${(100-s*100).toFixed(1)}% 0 0)`,n.classList.toggle("hot",s>.75)}}if(Se.setShip&&Se.setShip(st.sy),Se.setMover&&Se.setMover(st.off),ps.sync(st,bi),ie&&Qn.group.visible&&Qn.sync(ie,bi),$e&&jn.group.visible&&jn.sync($e,bi),Wu){let e=st.thrusting&&st.state==="flying";Zo+=((e?1:0)-Zo)*Math.min(1,t*(e?18:9)),Ti=Math.max(0,Ti-t);let n=-Math.sin(st.a),s=-Math.cos(st.a);Ti>0&&cs?Ks.position.set(cs[0],cs[1],3):Ks.position.set(st.x+n*1.6,st.y+s*1.6,2),Ks.intensity=Zo*(24+Math.random()*5)+(Ti>0?110*Math.min(1,Ti/.5):0)}qe.update(t),Se.update(bi),$s&&$s.update(t,ti.x,ti.y),Ju(t),Hn.position.set(ti.x-14,ti.y+26,16),Hn.target.position.copy(ti),us.update(t,Le.position),Dn.render(Ke,Le),wt.rain&&(fs.update(t),fs.draw(Dn.domElement)),ls>0&&(ls-=t,ls<=0&&(ls=-1,jg())),requestAnimationFrame(id)}(function(){return Ii(this,null,function*(){Ku(),Yo=yield Lu("assets/rocket.json"),ps=new Zs(Yo),Ke.add(ps.group),Qn=new Zs(Yo,!1,10354612),Qn.group.visible=!1,Ke.add(Qn.group),jn=new Zs(Yo,!0),jn.group.visible=!1,Ke.add(jn.group),Uc(0),Ci("menu"),Bt("loading").classList.add("hidden"),window.__game={get lander(){return st},get mode(){return te},get scene(){return Ke},get camera(){return Le},startPlay:gs,keys:Ri},requestAnimationFrame(id)})})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
