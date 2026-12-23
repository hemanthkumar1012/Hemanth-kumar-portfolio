var vh=0,Vl=1,xh=2;var es=1,_h=2,Os=3,ki=0,An=1,vn=2,ts=0,Bs=1,Gn=2,Wl=3,Xl=4,yh=5;var ns=100,Mh=101,Sh=102,bh=103,wh=104,Th=200,Eh=201,Ah=202,Ch=203,ql=204,Yl=205,Rh=206,Ih=207,Ph=208,Lh=209,Dh=210,Nh=211,Uh=212,Fh=213,Oh=214,Ta=0,Ea=1,Aa=2,Es=3,Ca=4,Ra=5,Ia=6,Pa=7,Zl=0,Bh=1,zh=2,oi=0,Jl=1,$l=2,Kl=3,Cr=4,Ql=5,jl=6,ec=7;var tc=300,Ti=301,Hi=302,is=303,Rr=304,$i=1e3,Fn=1001,La=1002,Kt=1003,ho=1004;var nc=1005;var en=1006,kh=1007;var Gi=1008;var Cn=1009,ic=1010,sc=1011,zs=1012,uo=1013,$n=1014,xn=1015,Zt=1016,fo=1017,po=1018,ss=1020,rc=35902,ac=35899,oc=1021,lc=1022,fn=1023,si=1026,li=1027,Ei=1028,mo=1029,Rn=1030,go=1031;var vo=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,xo=35840,_o=35841,yo=35842,Mo=35843,So=36196,bo=37492,wo=37496,To=37488,Eo=37489,Nr=37490,Ao=37491,Co=37808,Ro=37809,Io=37810,Po=37811,Lo=37812,Do=37813,No=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Ho=37821,Go=36492,Vo=36494,Wo=36495,Xo=36283,qo=36284,Ur=36285,Yo=36286;var rr=2300,Da=2301,ba=2302,Nl=2303,Ul=2400,Fl=2401,Ol=2402;var Hh=3200;var Zo=0,Gh=1,Kn="",hn="srgb",Dn="srgb-linear",ar="linear",zt="srgb";var wa=7680;var Vh=519,Wh=512,Xh=513,qh=514,cc=515,Yh=516,Zh=517,hc=518,uc=519,Jh=35044;var fc="300 es",On=2e3,As=2001;function Ku(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qu.Float16Array=Float16Array);function ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=Cs("canvas");return i.style.display="block",i}var Oc={},Rs=null;function dc(...i){let e="THREE."+i.shift();Rs?Rs("log",e,...i):console.log(e,...i)}function Kh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=Kh(i);let e="THREE."+i.shift();if(Rs)Rs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=Kh(i);let e="THREE."+i.shift();if(Rs)Rs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in Oc||(Oc[e]=!0,ct(...i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh={[Ta]:Ta,[Aa]:Ia,[Ca]:Ca,[Es]:Ra,[Ea]:Ea,[Ia]:Aa,[Pa]:Pa,[Ra]:Es},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,Na=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function ll(i,e,t){return(1-t)*i+t*e}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],d=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],y=r[a+2],b=r[a+3];if(p!==b||l!==f||h!==m||d!==y){let x=l*f+h*m+d*y+p*b;x<0&&(f=-f,m=-m,y=-y,b=-b,x=-x);let _=1-o;if(x<.9995){let A=Math.acos(x),L=Math.sin(A);_=Math.sin(_*A)/L,o=Math.sin(o*A)/L,l=l*_+f*o,h=h*_+m*o,d=d*_+y*o,p=p*_+b*o}else{l=l*_+f*o,h=h*_+m*o,d=d*_+y*o,p=p*_+b*o;let A=1/Math.sqrt(l*l+h*h+d*d+p*p);l*=A,h*=A,d*=A,p*=A}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],d=n[s+3],p=r[a],f=r[a+1],m=r[a+2],y=r[a+3];return e[t]=o*y+d*p+l*m-h*f,e[t+1]=l*y+d*f+h*p-o*m,e[t+2]=h*y+d*m+o*f-l*p,e[t+3]=d*y-o*p-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),d=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=f*d*p+h*m*y,this._y=h*m*p-f*d*y,this._z=h*d*y+f*m*p,this._w=h*d*p-f*m*y;break;case"YXZ":this._x=f*d*p+h*m*y,this._y=h*m*p-f*d*y,this._z=h*d*y-f*m*p,this._w=h*d*p+f*m*y;break;case"ZXY":this._x=f*d*p-h*m*y,this._y=h*m*p+f*d*y,this._z=h*d*y+f*m*p,this._w=h*d*p-f*m*y;break;case"ZYX":this._x=f*d*p-h*m*y,this._y=h*m*p+f*d*y,this._z=h*d*y-f*m*p,this._w=h*d*p+f*m*y;break;case"YZX":this._x=f*d*p+h*m*y,this._y=h*m*p+f*d*y,this._z=h*d*y-f*m*p,this._w=h*d*p-f*m*y;break;case"XZY":this._x=f*d*p-h*m*y,this._y=h*m*p-f*d*y,this._z=h*d*y+f*m*p,this._w=h*d*p+f*m*y;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],d=t[6],p=t[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,d=t._w;return this._x=n*d+a*o+s*h-r*l,this._y=s*d+a*l+r*o-n*h,this._z=r*d+a*h+n*l-s*o,this._w=a*d-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);l=Math.sin(l*h)/d,t=Math.sin(t*h)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),d=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*h+a*p-o*d,this.y=n+l*d+o*h-r*p,this.z=s+l*p+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new F,Bc=new zn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],d=n[4],p=n[7],f=n[2],m=n[5],y=n[8],b=s[0],x=s[3],_=s[6],A=s[1],L=s[4],I=s[7],D=s[2],R=s[5],v=s[8];return r[0]=a*b+o*A+l*D,r[3]=a*x+o*L+l*R,r[6]=a*_+o*I+l*v,r[1]=h*b+d*A+p*D,r[4]=h*x+d*L+p*R,r[7]=h*_+d*I+p*v,r[2]=f*b+m*A+y*D,r[5]=f*x+m*L+y*R,r[8]=f*_+m*I+y*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8];return t*a*d-t*o*h-n*r*d+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],p=d*a-o*h,f=o*l-d*r,m=h*r-a*l,y=t*p+n*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return e[0]=p*b,e[1]=(s*h-d*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(n*l-h*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new vt,zc=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var At=sf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=Cs("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rf=0,Is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var af=0,fl=new F,Mn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=en,a=Gi,o=fn,l=Cn,h=i.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Fr(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=tc;Mn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],d=l[4],p=l[8],f=l[1],m=l[5],y=l[9],b=l[2],x=l[6],_=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-b)<.01&&Math.abs(y-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+b)<.1&&Math.abs(y+x)<.1&&Math.abs(h+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(h+1)/2,I=(m+1)/2,D=(_+1)/2,R=(d+f)/4,v=(p+b)/4,w=(y+x)/4;return L>I&&L>D?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=R/n,r=v/n):I>D?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=R/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=v/r,s=w/r),this.set(n,s,r,t),this}let A=Math.sqrt((x-y)*(x-y)+(p-b)*(p-b)+(f-d)*(f-d));return Math.abs(A)<.001&&(A=1),this.x=(x-y)/A,this.y=(p-b)/A,this.z=(f-d)/A,this.w=Math.acos((h+m+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,h,d,p,f,m,y,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,d,p,f,m,y,b,x)}set(e,t,n,s,r,a,o,l,h,d,p,f,m,y,b,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=h,_[6]=d,_[10]=p,_[14]=f,_[3]=m,_[7]=y,_[11]=b,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*d,m=a*p,y=o*d,b=o*p;t[0]=l*d,t[4]=-l*p,t[8]=h,t[1]=m+y*h,t[5]=f-b*h,t[9]=-o*l,t[2]=b-f*h,t[6]=y+m*h,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,m=l*p,y=h*d,b=h*p;t[0]=f+b*o,t[4]=y*o-m,t[8]=a*h,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=m*o-y,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,m=l*p,y=h*d,b=h*p;t[0]=f-b*o,t[4]=-a*p,t[8]=y+m*o,t[1]=m+y*o,t[5]=a*d,t[9]=b-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,m=a*p,y=o*d,b=o*p;t[0]=l*d,t[4]=y*h-m,t[8]=f*h+b,t[1]=l*p,t[5]=b*h+f,t[9]=m*h-y,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*h,y=o*l,b=o*h;t[0]=l*d,t[4]=b-f*p,t[8]=y*p+m,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-h*d,t[6]=m*p+y,t[10]=f-b*p}else if(e.order==="XZY"){let f=a*l,m=a*h,y=o*l,b=o*h;t[0]=l*d,t[4]=-p,t[8]=h*d,t[1]=f*p+b,t[5]=a*d,t[9]=m*p-y,t[2]=y*p-m,t[6]=o*d,t[10]=b*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(of,e,lf)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ri.crossVectors(n,In),Ri.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ri.crossVectors(n,In)),Ri.normalize(),Jr.crossVectors(In,Ri),s[0]=Ri.x,s[4]=Jr.x,s[8]=In.x,s[1]=Ri.y,s[5]=Jr.y,s[9]=In.y,s[2]=Ri.z,s[6]=Jr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],d=n[1],p=n[5],f=n[9],m=n[13],y=n[2],b=n[6],x=n[10],_=n[14],A=n[3],L=n[7],I=n[11],D=n[15],R=s[0],v=s[4],w=s[8],B=s[12],U=s[1],G=s[5],V=s[9],z=s[13],q=s[2],j=s[6],oe=s[10],J=s[14],ae=s[3],Y=s[7],he=s[11],Ue=s[15];return r[0]=a*R+o*U+l*q+h*ae,r[4]=a*v+o*G+l*j+h*Y,r[8]=a*w+o*V+l*oe+h*he,r[12]=a*B+o*z+l*J+h*Ue,r[1]=d*R+p*U+f*q+m*ae,r[5]=d*v+p*G+f*j+m*Y,r[9]=d*w+p*V+f*oe+m*he,r[13]=d*B+p*z+f*J+m*Ue,r[2]=y*R+b*U+x*q+_*ae,r[6]=y*v+b*G+x*j+_*Y,r[10]=y*w+b*V+x*oe+_*he,r[14]=y*B+b*z+x*J+_*Ue,r[3]=A*R+L*U+I*q+D*ae,r[7]=A*v+L*G+I*j+D*Y,r[11]=A*w+L*V+I*oe+D*he,r[15]=A*B+L*z+I*J+D*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],d=e[2],p=e[6],f=e[10],m=e[14],y=e[3],b=e[7],x=e[11],_=e[15],A=l*m-h*f,L=o*m-h*p,I=o*f-l*p,D=a*m-h*d,R=a*f-l*d,v=a*p-o*d;return t*(b*A-x*L+_*I)-n*(y*A-x*D+_*R)+s*(y*L-b*D+_*v)-r*(y*I-b*R+x*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],d=e[10];return t*(a*d-o*h)-n*(r*d-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],p=e[9],f=e[10],m=e[11],y=e[12],b=e[13],x=e[14],_=e[15],A=t*o-n*a,L=t*l-s*a,I=t*h-r*a,D=n*l-s*o,R=n*h-r*o,v=s*h-r*l,w=d*b-p*y,B=d*x-f*y,U=d*_-m*y,G=p*x-f*b,V=p*_-m*b,z=f*_-m*x,q=A*z-L*V+I*G+D*U-R*B+v*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/q;return e[0]=(o*z-l*V+h*G)*j,e[1]=(s*V-n*z-r*G)*j,e[2]=(b*v-x*R+_*D)*j,e[3]=(f*R-p*v-m*D)*j,e[4]=(l*U-a*z-h*B)*j,e[5]=(t*z-s*U+r*B)*j,e[6]=(x*I-y*v-_*L)*j,e[7]=(d*v-f*I+m*L)*j,e[8]=(a*V-o*U+h*w)*j,e[9]=(n*U-t*V-r*w)*j,e[10]=(y*R-b*I+_*A)*j,e[11]=(p*I-d*R-m*A)*j,e[12]=(o*B-a*G-l*w)*j,e[13]=(t*G-n*B+s*w)*j,e[14]=(b*L-y*D-x*A)*j,e[15]=(d*D-p*L+f*A)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,d*o+n,d*l-s*a,0,h*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,d=a+a,p=o+o,f=r*h,m=r*d,y=r*p,b=a*d,x=a*p,_=o*p,A=l*h,L=l*d,I=l*p,D=n.x,R=n.y,v=n.z;return s[0]=(1-(b+_))*D,s[1]=(m+I)*D,s[2]=(y-L)*D,s[3]=0,s[4]=(m-I)*R,s[5]=(1-(f+_))*R,s[6]=(x+A)*R,s[7]=0,s[8]=(y+L)*v,s[9]=(x-A)*v,s[10]=(1-(f+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let h=1/a,d=1/o,p=1/l;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=p,Xn.elements[9]*=p,Xn.elements[10]*=p,t.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){let h=this.elements,d=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),y,b;if(l)y=r/(a-r),b=a*r/(a-r);else if(o===On)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===As)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){let h=this.elements,d=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),y,b;if(l)y=1/(a-r),b=a/(a-r);else if(o===On)y=-2/(a-r),b=-(a+r)/(a-r);else if(o===As)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=y,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new F,Xn=new It,of=new F(0,0,0),lf=new F(1,1,1),Ri=new F,Jr=new F,In=new F,Hc=new It,Gc=new zn,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cf=0,Vc=new F,us=new zn,fi=new It,$r=new F,Ks=new F,hf=new F,uf=new zn,Wc=new F(1,0,0),Xc=new F(0,1,0),qc=new F(0,0,1),Yc={type:"added"},ff={type:"removed"},fs={type:"childadded",child:null},dl={type:"childremoved",child:null},pl=!0,ml=!0,Sn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new yi,n=new zn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new vt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ks,$r,this.up):fi.lookAt($r,Ks,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),us.setFromRotationMatrix(fi),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),fs.child=e,this.dispatchEvent(fs),fs.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let p=l[h];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=e}};Sn.DEFAULT_UP=new F(0,1,0);var Wt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,n),_=this._getHandJoint(h,b);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,y=.005;h.inputState.pinching&&f>m+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=ef(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return At.workingToColorSpace(yn.copy(this),e),Math.round(St(yn.r*255,0,255))*65536+Math.round(St(yn.g*255,0,255))*256+Math.round(St(yn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,d=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=hn){At.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Xi),qn.s===0&&(qn.h=Xi.h),Xi.s===0&&(Xi.h=qn.h);let n=ll(qn.h,Xi.h,t),s=ll(qn.s,Xi.s,t),r=ll(qn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ze;Ze.NAMES=eu;var cr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new F,di=new F,vl=new F,pi=new F,ds=new F,ps=new F,Zc=new F,xl=new F,_l=new F,yl=new F,Ml=new Ht,Sl=new Ht,bl=new Ht,ur=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),di.subVectors(n,t),vl.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(di),l=Yn.dot(vl),h=di.dot(di),d=di.dot(vl),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(h*l-o*d)*f,y=(a*d-o*l)*f;return r.set(1-m-y,y,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),di.subVectors(e,t),Yn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Yn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),ps.subVectors(r,n),xl.subVectors(e,n);let l=ds.dot(xl),h=ps.dot(xl);if(l<=0&&h<=0)return t.copy(n);_l.subVectors(e,s);let d=ds.dot(_l),p=ps.dot(_l);if(d>=0&&p<=d)return t.copy(s);let f=l*p-d*h;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(ds,a);yl.subVectors(e,r);let m=ds.dot(yl),y=ps.dot(yl);if(y>=0&&m<=y)return t.copy(r);let b=m*h-l*y;if(b<=0&&h>=0&&y<=0)return o=h/(h-y),t.copy(n).addScaledVector(ps,o);let x=d*y-m*p;if(x<=0&&p-d>=0&&m-y>=0)return Zc.subVectors(r,s),o=(p-d)/(p-d+(m-y)),t.copy(s).addScaledVector(Zc,o);let _=1/(x+b+f);return a=b*_,o=f*_,t.copy(n).addScaledVector(ds,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),Qr.subVectors(this.max,Qs),ms.subVectors(e.a,Qs),gs.subVectors(e.b,Qs),vs.subVectors(e.c,Qs),!wl(pf,ms,gs,vs,Qr)))return!1;Ii.subVectors(gs,ms),Pi.subVectors(vs,gs),qi.subVectors(ms,vs);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return wl(t,ms,gs,vs,Qr)?(jr.crossVectors(Ii,Pi),t=[jr.x,jr.y,jr.z],wl(t,ms,gs,vs,Qr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Kr=new ai,ms=new F,gs=new F,vs=new F,Ii=new F,Pi=new F,qi=new F,Qs=new F,Qr=new F,jr=new F,Yi=new F,pf=[1,0,0,0,1,0,0,0,1];function wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),h=t.dot(Yi),d=n.dot(Yi);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var on=new F,ea=new Ge,mf=0,un=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var fr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=new ai,js=new F,Tl=new F,Mi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Tl)),this.expandByPoint(js.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vf=0,Un=new It,El=new Sn,xs=new F,Pn=new ai,er=new ai,ni=new F,ta=new F,na=new F,nn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?dr:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,Pn.min),na.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(ta.addVectors(Pn.min,er.min),na.addVectors(Pn.max,er.max),Pn.expandByPoint(ta),Pn.expandByPoint(na)):(Pn.expandByPoint(er.min),Pn.expandByPoint(er.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)ni.fromBufferAttribute(o,h),l&&(xs.fromBufferAttribute(e,h),ni.add(xs)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new F,l[B]=new F;let d=new F,p=new F,f=new F,m=new Ge,y=new Ge,b=new Ge,x=new F,_=new F;function A(B,U,G){h[B]=h[U]=h[G]=1,d.fromBufferAttribute(n,B),p.fromBufferAttribute(n,U),f.fromBufferAttribute(n,G),m.fromBufferAttribute(r,B),y.fromBufferAttribute(r,U),b.fromBufferAttribute(r,G),p.sub(d),f.sub(d),y.sub(m),b.sub(m);let V=1/(y.x*b.y-b.x*y.y);isFinite(V)&&(x.copy(p).multiplyScalar(b.y).addScaledVector(f,-y.y).multiplyScalar(V),_.copy(f).multiplyScalar(y.x).addScaledVector(p,-b.x).multiplyScalar(V),o[B].add(x),o[U].add(x),o[G].add(x),l[B].add(_),l[U].add(_),l[G].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,U=L.length;B<U;++B){let G=L[B],V=G.start,z=G.count;for(let q=V,j=Math.min(e.count,V+z);q<j;q+=3)A(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let I=new F,D=new F,R=new F,v=new F;function w(B){R.fromBufferAttribute(s,B),v.copy(R);let U=o[B];I.copy(U),I.sub(R.multiplyScalar(R.dot(U))).normalize(),I.lengthSq()===0&&(Math.abs(v.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(v,I).normalize()),D.crossVectors(v,U);let V=D.dot(l[B])<0?-1:1;a.setXYZW(B,I.x,I.y,I.z,V)}for(let B=0,U=n.count;B<U;++B)h[B]&&w(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,h=new F,d=new F,p=new F;if(e)for(let f=0,m=e.count;f<m;f+=3){let y=e.getX(f+0),b=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,x),o.add(d),l.add(d),h.add(d),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let h=o.array,d=o.itemSize,p=o.normalized,f=new h.constructor(l.length*d),m=0,y=0;for(let b=0,x=l.length;b<x;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*d;for(let _=0;_<d;_++)f[y++]=h[m++]}return new un(f,d,p)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let d=0,p=h.length;d<p;d++){let f=h[d],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let p=0,f=h.length;p<f;p++){let m=h[p];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],p=r[h];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new F,xf=new F,_f=new vt,Ln=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Al.subVectors(n,t).cross(xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_f.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yf=0,Si=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Bs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Yl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gi=new F,Cl=new F,ia=new F,sa=new F,pr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),l=-sa.dot(ia),h=sa.lengthSq(),d=Math.abs(1-a*a),p,f,m,y;if(d>0)if(p=a*l-o,f=a*o-l,y=r*d,p>=0)if(f>=-y)if(f<=y){let b=1/d;p*=b,f*=b,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+h}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;else f<=-y?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+h):f<=y?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+h):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+h);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Cl).addScaledVector(ia,f),m}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,m=e.z-a.z,y=t.x-a.x,b=t.y-a.y,x=t.z-a.z,_=n.x-a.x,A=n.y-a.y,L=n.z-a.z,I=Math.abs(l),D=Math.abs(h),R=Math.abs(d),v,w,B,U,G,V,z,q,j,oe,J,ae;if(I>=D&&I>=R?(B=l,V=p,j=y,ae=_,l>=0?(v=h,w=d,U=f,G=m,z=b,q=x,oe=A,J=L):(v=d,w=h,U=m,G=f,z=x,q=b,oe=L,J=A)):D>=R?(B=h,V=f,j=b,ae=A,h>=0?(v=d,w=l,U=m,G=p,z=x,q=y,oe=L,J=_):(v=l,w=d,U=p,G=m,z=y,q=x,oe=_,J=L)):(B=d,V=m,j=x,ae=L,d>=0?(v=l,w=h,U=p,G=f,z=y,q=b,oe=_,J=A):(v=h,w=l,U=f,G=p,z=b,q=y,oe=A,J=_)),B===0)return null;let Y=v/B,he=w/B,Ue=1/B,Pe=U-Y*V,rt=G-he*V,le=z-Y*j,Ee=q-he*j,ke=oe-Y*ae,Ve=J-he*ae,ve=ke*Ee-Ve*le,je=Pe*Ve-rt*ke,Dt=le*rt-Ee*Pe;if(s){if(ve<0||je<0||Dt<0)return null}else if((ve<0||je<0||Dt<0)&&(ve>0||je>0||Dt>0))return null;let Ke=ve+je+Dt;if(Ke===0)return null;let Et=Ue*(ve*V+je*j+Dt*ae);return(Ke>0?Et<0:Et>0)?null:this.at(Et/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jc=new It,Zi=new pr,ra=new Mi,$c=new F,aa=new F,oa=new F,la=new F,Kc=new F,Qc=new F,jc=new F,ca=new Ge,ha=new Ge,ua=new Ge,Rl=new Ht,fa=new Ht,eh=new F,da=new F,_t=class extends Sn{constructor(e=new nn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){fa.setScalar(0);for(let h=0,d=a.length;h<d;h++){let p=l[h];p!==0&&(Rl.fromBufferAttribute(a[h],t),o?fa.addScaledVector(Rl,p):fa.addScaledVector(Rl.sub(n),p))}n.add(fa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(ra.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ra,$c)===null||Zi.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=f.length;y<b;y++){let x=f[y],_=a[x.materialIndex],A=Math.max(x.start,m.start),L=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let I=A,D=L;I<D;I+=3){let R=o.getX(I),v=o.getX(I+1),w=o.getX(I+2);s=pa(this,_,e,n,h,d,p,R,v,w),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let x=y,_=b;x<_;x+=3){let A=o.getX(x),L=o.getX(x+1),I=o.getX(x+2);s=pa(this,a,e,n,h,d,p,A,L,I),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,b=f.length;y<b;y++){let x=f[y],_=a[x.materialIndex],A=Math.max(x.start,m.start),L=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let I=A,D=L;I<D;I+=3){let R=I,v=I+1,w=I+2;s=pa(this,_,e,n,h,d,p,R,v,w),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=y,_=b;x<_;x+=3){let A=x,L=x+1,I=x+2;s=pa(this,a,e,n,h,d,p,A,L,I),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Mf(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(da);return h<t.near||h>t.far?null:{distance:h,point:da.clone(),object:i}}function pa(i,e,t,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,aa),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",h,la);let d=Mf(i,e,t,n,aa,oa,la,eh);if(d){let p=new F;ur.getBarycoord(eh,aa,oa,la,p),s&&(i.getVertexAttribute("uv",o,ca),i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",h,ua),d.uv=new Ge().addScaledVector(ca,p.x).addScaledVector(ha,p.y).addScaledVector(ua,p.z)),r&&(i.getVertexAttribute("uv1",o,ca),i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",h,ua),d.uv1=new Ge().addScaledVector(ca,p.x).addScaledVector(ha,p.y).addScaledVector(ua,p.z)),a&&(i.getVertexAttribute("normal",o,Kc),i.getVertexAttribute("normal",l,Qc),i.getVertexAttribute("normal",h,jc),d.normal=new F().addScaledVector(Kc,p.x).addScaledVector(Qc,p.y).addScaledVector(jc,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new F,materialIndex:0};ur.getNormal(aa,oa,la,f.normal),d.face=f,d.barycoord=p}return d}var bi=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,l,h=Kt,d=Kt,p,f){super(null,a,o,l,h,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new It,th=new It,ma=[],nh=new ai,Sf=new It,tr=new _t,nr=new Mi,Ls=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),nh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),nr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),th.multiplyMatrices(n,_s),tr.matrixWorld=th,tr.raycast(e,ma);for(let a=0,o=ma.length;a<o;a++){let l=ma[a];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,Ei,xn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new Mi,bf=new Ge(.5,.5),ga=new F,Ni=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],d=r[4],p=r[5],f=r[6],m=r[7],y=r[8],b=r[9],x=r[10],_=r[11],A=r[12],L=r[13],I=r[14],D=r[15];if(s[0].setComponents(h-a,m-d,_-y,D-A).normalize(),s[1].setComponents(h+a,m+d,_+y,D+A).normalize(),s[2].setComponents(h+o,m+p,_+b,D+L).normalize(),s[3].setComponents(h-o,m-p,_-b,D-L).normalize(),n)s[4].setComponents(l,f,x,I).normalize(),s[5].setComponents(h-l,m-f,_-x,D-I).normalize();else if(s[4].setComponents(h-l,m-f,_-x,D-I).normalize(),t===On)s[5].setComponents(h+l,m+f,_+x,D+I).normalize();else if(t===As)s[5].setComponents(l,f,x,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=bf.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=new It,Ba=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var za=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sh=new It,Bl=new pr,va=new Mi,xa=new F,mr=class extends Sn{constructor(e=new nn,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;sh.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(sh);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=f,b=m;y<b;y++){let x=h.getX(y);xa.fromBufferAttribute(p,x),rh(xa,x,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let y=f,b=m;y<b;y++)xa.fromBufferAttribute(p,y),rh(xa,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rh(i,e,t,n,s,r,a){let o=Bl.distanceSqToPoint(i);if(o<t){let l=new F;Bl.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var gr=class extends Mn{constructor(e=[],t=Ti,n,s,r,a,o,l,h,d){super(e,t,n,s,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vr=class extends Mn{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Mn{constructor(e,t,n=$n,s,r,a,o=Kt,l=Kt,h,d=si,p=1){if(d!==si&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xr=class extends wi{constructor(e,t=$n,n=Ti,s,r,a=Kt,o=Kt,l,h=si){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],d=[],p=[],f=0,m=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2));function y(b,x,_,A,L,I,D,R,v,w,B){let U=I/v,G=D/w,V=I/2,z=D/2,q=R/2,j=v+1,oe=w+1,J=0,ae=0,Y=new F;for(let he=0;he<oe;he++){let Ue=he*G-z;for(let Pe=0;Pe<j;Pe++){let rt=Pe*U-V;Y[b]=rt*A,Y[x]=Ue*L,Y[_]=q,h.push(Y.x,Y.y,Y.z),Y[b]=0,Y[x]=0,Y[_]=R>0?1:-1,d.push(Y.x,Y.y,Y.z),p.push(Pe/v),p.push(1-he/w),J+=1}}for(let he=0;he<w;he++)for(let Ue=0;Ue<v;Ue++){let Pe=f+Ue+j*he,rt=f+Ue+j*(he+1),le=f+(Ue+1)+j*(he+1),Ee=f+(Ue+1)+j*he;l.push(Pe,rt,Ee),l.push(rt,le,Ee),ae+=6}o.addGroup(m,ae,B),m+=ae,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ds=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new F,d=new Ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let m=n+p/t*s;h.x=e*Math.cos(m),h.y=e*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],m=[],y=0,b=[],x=n/2,_=0;A(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(m,2));function A(){let I=new F,D=new F,R=0,v=(t-e)/n;for(let w=0;w<=r;w++){let B=[],U=w/r,G=U*(t-e)+e;for(let V=0;V<=s;V++){let z=V/s,q=z*l+o,j=Math.sin(q),oe=Math.cos(q);D.x=G*j,D.y=-U*n+x,D.z=G*oe,p.push(D.x,D.y,D.z),I.set(j,v,oe).normalize(),f.push(I.x,I.y,I.z),m.push(z,1-U),B.push(y++)}b.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let U=b[B][w],G=b[B+1][w],V=b[B+1][w+1],z=b[B][w+1];(e>0||B!==0)&&(d.push(U,G,z),R+=3),(t>0||B!==r-1)&&(d.push(G,V,z),R+=3)}h.addGroup(_,R,0),_+=R}function L(I){let D=y,R=new Ge,v=new F,w=0,B=I===!0?e:t,U=I===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,x*U,0),f.push(0,U,0),m.push(.5,.5),y++;let G=y;for(let V=0;V<=s;V++){let q=V/s*l+o,j=Math.cos(q),oe=Math.sin(q);v.x=B*oe,v.y=x*U,v.z=B*j,p.push(v.x,v.y,v.z),f.push(0,U,0),R.x=j*.5+.5,R.y=oe*.5*U+.5,m.push(R.x,R.y),y++}for(let V=0;V<s;V++){let z=D+V,q=G+V;I===!0?d.push(q,q+1,z):d.push(q+1,q,z),w+=3}h.addGroup(_,w,I===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],f=n[s+1]-d,m=(a-d)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ge:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new It;for(let m=0;m<=e;m++){let y=m/e;s[m]=this.getTangentAt(y,new F)}r[0]=new F,a[0]=new F;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(St(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(St(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=h-this.aY;l=f*d-m*p+this.aX,h=f*p+m*d+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ka=class extends yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,d,p){let f=(a-r)/h-(o-r)/(h+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,m*=d,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ah=new F,oh=new F,Il=new mc,Pl=new mc,Ll=new mc,Ki=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,d;this.closed||o>0?h=s[(o-1)%r]:(oh.subVectors(s[0],s[1]).add(s[0]),h=oh);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m);b<1e-4&&(b=1),y<1e-4&&(y=b),x<1e-4&&(x=b),Il.initNonuniformCatmullRom(h.x,p.x,f.x,d.x,y,b,x),Pl.initNonuniformCatmullRom(h.y,p.y,f.y,d.y,y,b,x),Ll.initNonuniformCatmullRom(h.z,p.z,f.z,d.z,y,b,x)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(h.x,p.x,f.x,d.x,this.tension),Pl.initCatmullRom(h.y,p.y,f.y,d.y,this.tension),Ll.initCatmullRom(h.z,p.z,f.z,d.z,this.tension));return n.set(Il.calc(l),Pl.calc(l),Ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wf(i,e){let t=1-i;return t*t*e}function Tf(i,e){return 2*(1-i)*i*e}function Ef(i,e){return i*i*e}function ir(i,e,t,n){return wf(i,e)+Tf(i,t)+Ef(i,n)}function Af(i,e){let t=1-i;return t*t*t*e}function Cf(i,e){let t=1-i;return 3*t*t*i*e}function Rf(i,e){return 3*(1-i)*i*i*e}function If(i,e){return i*i*i*e}function sr(i,e,t,n,s){return Af(i,e)+Cf(i,t)+Rf(i,n)+If(i,s)}var Ha=class extends kn{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends kn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y),sr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends kn{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends kn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends kn{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends kn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y),ir(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(lh(o,l.x,h.x,d.x,p.x),lh(o,l.y,h.y,d.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Ki,CubicBezierCurve:Ha,CubicBezierCurve3:Ga,EllipseCurve:yr,LineCurve:Va,LineCurve3:Wa,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Mr,SplineCurve:qa});var En=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,d=l+1,p=e/o,f=t/l,m=[],y=[],b=[],x=[];for(let _=0;_<d;_++){let A=_*f-a;for(let L=0;L<h;L++){let I=L*p-r;y.push(I,-A,0),b.push(0,0,1),x.push(L/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let A=0;A<o;A++){let L=A+h*_,I=A+h*(_+1),D=A+1+h*(_+1),R=A+1+h*_;m.push(L,I,R),m.push(I,D,R)}this.setIndex(m),this.setAttribute("position",new Lt(y,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sr=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],d=[],p=e,f=(t-e)/s,m=new F,y=new Ge;for(let b=0;b<=s;b++){for(let x=0;x<=n;x++){let _=r+x/n*a;m.x=p*Math.cos(_),m.y=p*Math.sin(_),l.push(m.x,m.y,m.z),h.push(0,0,1),y.x=(m.x/t+1)/2,y.y=(m.y/t+1)/2,d.push(y.x,y.y)}p+=f}for(let b=0;b<s;b++){let x=b*(n+1);for(let _=0;_<n;_++){let A=_+x,L=A,I=A+n+1,D=A+n+2,R=A+1;o.push(L,I,R),o.push(I,D,R)}}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hn=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,d=[],p=new F,f=new F,m=[],y=[],b=[],x=[];for(let _=0;_<=n;_++){let A=[],L=_/n,I=a+L*o,D=e*Math.cos(I),R=Math.sqrt(e*e-D*D),v=0;_===0&&a===0?v=.5/t:_===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let B=w/t,U=s+B*r;p.x=-R*Math.cos(U),p.y=D,p.z=R*Math.sin(U),y.push(p.x,p.y,p.z),f.copy(p).normalize(),b.push(f.x,f.y,f.z),x.push(B+v,1-L),A.push(h++)}d.push(A)}for(let _=0;_<n;_++)for(let A=0;A<t;A++){let L=d[_][A+1],I=d[_][A],D=d[_+1][A],R=d[_+1][A+1];(_!==0||a>0)&&m.push(L,I,R),(_!==n-1||l<Math.PI)&&m.push(I,D,R)}this.setIndex(m),this.setAttribute("position",new Lt(y,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var br=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],d=[],p=[],f=new F,m=new F,y=new F;for(let b=0;b<=n;b++){let x=a+b/n*o;for(let _=0;_<=s;_++){let A=_/s*r;m.x=(e+t*Math.cos(x))*Math.cos(A),m.y=(e+t*Math.cos(x))*Math.sin(A),m.z=t*Math.sin(x),h.push(m.x,m.y,m.z),f.x=e*Math.cos(A),f.y=e*Math.sin(A),y.subVectors(m,f).normalize(),d.push(y.x,y.y,y.z),p.push(_/s),p.push(b/n)}}for(let b=1;b<=n;b++)for(let x=1;x<=s;x++){let _=(s+1)*b+x-1,A=(s+1)*(b-1)+x-1,L=(s+1)*(b-1)+x,I=(s+1)*b+x;l.push(_,A,I),l.push(A,L,I)}this.setIndex(l),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ns=class i extends nn{constructor(e=new Mr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,h=new Ge,d=new F,p=[],f=[],m=[],y=[];b(),this.setIndex(y),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(m,2));function b(){for(let L=0;L<t;L++)x(L);x(r===!1?t:0),A(),_()}function x(L){d=e.getPointAt(L/t,d);let I=a.normals[L],D=a.binormals[L];for(let R=0;R<=s;R++){let v=R/s*Math.PI*2,w=Math.sin(v),B=-Math.cos(v);l.x=B*I.x+w*D.x,l.y=B*I.y+w*D.y,l.z=B*I.z+w*D.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,p.push(o.x,o.y,o.z)}}function _(){for(let L=1;L<=t;L++)for(let I=1;I<=s;I++){let D=(s+1)*(L-1)+(I-1),R=(s+1)*L+(I-1),v=(s+1)*L+I,w=(s+1)*(L-1)+I;y.push(D,R,w),y.push(R,v,w)}}function A(){for(let L=0;L<=t;L++)for(let I=0;I<=s;I++)h.x=L/t,h.y=I/s,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ch(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ch(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function ch(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var as={clone:rs,merge:wn},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ui=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qi=class extends Ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Za=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,o=2*t-n;break;case Ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,l=2*n-t;break;case Ol:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(n-t)/(s-t),b=y*y,x=b*y,_=-f*x+2*f*b-f*y,A=(1+f)*x+(-1.5-2*f)*b+(-.5+f)*y+1,L=(-1-m)*x+(1.5+m)*b+.5*y,I=m*x-m*b;for(let D=0;D!==o;++D)r[D]=_*a[d+D]+A*a[h+D]+L*a[l+D]+I*a[p+D];return r}},Ka=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=(n-t)/(s-t),p=1-d;for(let f=0;f!==o;++f)r[f]=a[h+f]*p+a[l+f]*d;return r}},Qa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let y=(n-t)/(s-t),b=1-y;for(let x=0;x!==o;++x)r[x]=a[h+x]*b+a[l+x]*y;return r}let f=o*2,m=e-1;for(let y=0;y!==o;++y){let b=a[h+y],x=a[l+y],_=m*f+y*2,A=p[_],L=p[_+1],I=e*f+y*2,D=d[I],R=d[I+1],v=Ff(n,t,A,D,s);r[y]=tu(v,b,L,R,x)}return r}};function tu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Uf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ff(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=tu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Uf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ju(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ft("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],d=e[o+1];if(h!==d&&(o!==1||h!==e[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let y=0;y!==n;++y){let b=t[p+y];if(b!==t[f+y]||b!==t[m+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Da;var Oi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="color";var to=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="number";var no=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let d=h+o;h!==d;h+=4)zn.slerpFlat(r,0,a,h-o,a,h,l);return r}},wr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=rr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var Ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=h.length;p<f;p+=2){let m=h[p],y=h[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nu=new so,zi=class{constructor(e){this.manager=e!==void 0?e:nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},ro=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ts.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let d=vi[e],p=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),m=f?parseInt(f):0,y=m!==0,b=0,x=new ReadableStream({start(_){A();function A(){p.read().then(({done:L,value:I})=>{if(L)_.close();else{b+=I.byteLength;let D=new ProgressEvent("progress",{lengthComputable:y,loaded:b,total:m});for(let R=0,v=d.length;R<v;R++){let w=d[R];w.onProgress&&w.onProgress(D)}_.enqueue(I),A()}},L=>{_.error(L)})}}});return new Response(x)}else throw new zl(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return h.json();default:if(o==="")return h.text();{let p=/charset="?([^;"\s]*)"?/i.exec(o),f=p&&p[1]?p[1].toLowerCase():void 0,m=new TextDecoder(f);return h.arrayBuffer().then(y=>m.decode(y))}}}).then(h=>{Ts.add(`file:${e}`,h);let d=vi[e];delete vi[e];for(let p=0,f=d.length;p<f;p++){let m=d[p];m.onLoad&&m.onLoad(h)}}).catch(h=>{let d=vi[e];if(d===void 0)throw this.manager.itemError(e),h;delete vi[e];for(let p=0,f=d.length;p<f;p++){let m=d[p];m.onError&&m.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ms=new WeakMap,ao=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ts.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Ms.get(a);p===void 0&&(p=[],Ms.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=Cs("img");function l(){d(),t&&t(this);let p=Ms.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onLoad&&m.onLoad(this)}Ms.delete(this),r.manager.itemEnd(e)}function h(p){d(),s&&s(p),Ts.remove(`image:${e}`);let f=Ms.get(this)||[];for(let m=0;m<f.length;m++){let y=f[m];y.onError&&y.onError(p)}Ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ts.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Tr=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new bi,o=new ro(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let h;try{h=r.parse(l)}catch(d){s!==void 0?s(d):ft(d);return}r._applyTexData(a,h),t&&t(a,h)},n,s),a}createDataTexture(e){let t=new bi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Fn,e.wrapT=t.wrapT!==void 0?t.wrapT:Fn,e.magFilter=t.magFilter!==void 0?t.magFilter:en,e.minFilter=t.minFilter!==void 0?t.minFilter:en,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Gi),t.mipmapCount===1&&(e.minFilter=en),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Er=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,a=new ao(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},oo=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Dl=new It,dh=new F,ph=new F,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===As||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=new F,Ma=new zn,ii=new F,Ar=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,Ma,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ya,Ma,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new F,mh=new Ge,gh=new Ge,Tn=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=class extends lo{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,bs=1,Fs=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Ss,bs,e,t);l.layers=this.layers,this.add(l);let h=new Tn(Ss,bs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,m),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},co=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",Of=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",Bf="[^"+vc.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",xc),kf=/(WCOD+)?/.source.replace("WCOD",Bf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Vf=new RegExp("^"+zf+kf+Hf+Gf+"$"),Wf=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],Hl=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(e){let t=Vf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Hl;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ev=new Float32Array(1);var Gl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var xi=Xf();function Xf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,d=0;for(;(h&8388608)===0;)h<<=1,d-=8388608;h&=-8388609,d+=947912704,r[l]=h|d}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function qf(i){Math.abs(i)>65504&&ct("DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),xi.floatView[0]=i;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function Yf(i){let e=i>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(i&1023)]+xi.exponentTable[e],xi.floatView[0]}var Le=class{static toHalfFloat(e){return qf(e)}static fromHalfFloat(e){return Yf(e)}};function _c(i,e,t,n){let s=Zf(n);switch(t){case oc:return i*e;case Ei:return i*e/s.components*s.byteLength;case mo:return i*e/s.components*s.byteLength;case Rn:return i*e*2/s.components*s.byteLength;case go:return i*e*2/s.components*s.byteLength;case lc:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case So:case bo:case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case Nr:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ur:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(i){switch(i){case Cn:case ic:return{byteLength:1,components:1};case zs:case sc:case Zt:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case $n:case uo:case xn:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $f(i){let e=new WeakMap;function t(l,h){let d=l.array,p=l.usage,f=d.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,d,p),l.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=i.HALF_FLOAT;else if(d instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,d){let p=h.array,f=h.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,p);else{f.sort(s);let m=0;for(let y=1;y<f.length;y++){let b=f[m],x=f[y];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++m,f[m]=x)}f.length=m+1;for(let y=0,b=f.length;y<b;y++){let x=f[y];i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rd=`#ifdef USE_BATCHING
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
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gd=`#ifdef USE_ANISOTROPY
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Zd=`uniform sampler2D dfgLUT;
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
}`,Jd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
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
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,bm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Kf,alphahash_pars_fragment:Qf,alphamap_fragment:jf,alphamap_pars_fragment:ed,alphatest_fragment:td,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:rd,batching_vertex:ad,begin_vertex:od,beginnormal_vertex:ld,bsdfs:cd,iridescence_fragment:hd,bumpmap_pars_fragment:ud,clipping_planes_fragment:fd,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:vd,color_pars_vertex:xd,color_vertex:_d,common:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:wd,emissivemap_pars_fragment:Td,colorspace_fragment:Ed,colorspace_pars_fragment:Ad,envmap_fragment:Cd,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Id,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Gd,envmap_vertex:Ld,fog_vertex:Dd,fog_pars_vertex:Nd,fog_fragment:Ud,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:Bd,lights_lambert_fragment:zd,lights_lambert_pars_fragment:kd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Jd,lights_fragment_maps:$d,lights_fragment_end:Kd,lightprobes_pars_fragment:Qd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:np,map_fragment:ip,map_pars_fragment:sp,map_particle_fragment:rp,map_particle_pars_fragment:ap,metalnessmap_fragment:op,metalnessmap_pars_fragment:lp,morphinstance_vertex:cp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:dp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:vp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:Sp,iridescence_pars_fragment:bp,opaque_fragment:wp,packing:Tp,premultiplied_alpha_fragment:Ep,project_vertex:Ap,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Dp,shadowmap_vertex:Np,shadowmask_pars_fragment:Up,skinbase_vertex:Fp,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:kp,specularmap_pars_fragment:Hp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Vp,transmission_fragment:Wp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:Yp,uv_vertex:Zp,worldpos_vertex:Jp,background_vert:$p,background_frag:Kp,backgroundCube_vert:Qp,backgroundCube_frag:jp,cube_vert:em,cube_frag:tm,depth_vert:nm,depth_frag:im,distance_vert:sm,distance_frag:rm,equirect_vert:am,equirect_frag:om,linedashed_vert:lm,linedashed_frag:cm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:dm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:vm,meshphong_vert:xm,meshphong_frag:_m,meshphysical_vert:ym,meshphysical_frag:Mm,meshtoon_vert:Sm,meshtoon_frag:bm,points_vert:wm,points_frag:Tm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Cm,sprite_frag:Rm},zr=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ts});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=en),new Fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new _t(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ti||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=su(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=iu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(i,e,t){return new zr(i,{minFilter:Gi,generateMipmaps:e,type:Zt,colorSpace:Dn,depthBuffer:t})}function Gs(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:An,blending:ts,depthTest:!1,depthWrite:!1})}function iu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function su(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Im=256,ru=256,Pm=512,Sc=class{constructor(e){this._cubeMapGenerator=new Qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),Im),o=Math.min(2*a,ru),l=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jo(a,!1,!1),n.texture.minFilter=en);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Lm());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ti||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jo(s),ru),Pm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Lm(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},hi={basic:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:wn([ze.points,ze.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:wn([ze.common,ze.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:wn([ze.sprite,ze.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:wn([ze.common,ze.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:wn([ze.lights,ze.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};hi.physical={uniforms:wn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var $o={r:0,b:0,g:0},Dm=new It,Tu=new vt;Tu.set(-1,0,0,0,1,0,0,0,1);function Nm(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,h,d=null,p=0,f=null,m=new WeakMap,y=null;function b(D){let R=D.isScene===!0?D.background:null;if(R&&R.isTexture){let v=R.mapping;(v===Ti||v===Hi||v===is||v===Rr)&&D.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=x(D):R=e.get(R)}return R}function x(D){let R=D.background,v=m.get(D);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(D,v));let w=D.backgroundBlurriness;if(v.texture!==R||v.version!==R.pmremVersion||v.blurriness!==w){let B=R.image;if(!(B&&(R.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;y===null&&(y=new Sc(i)),v.renderTarget=y.fromTexture(R,w,v.renderTarget),v.texture!==R&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),R.addEventListener("dispose",v.onTextureDispose),v.texture=R),v.version=R.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function _(D){let R=!1,v=b(D);v===null?L(a,o):v&&v.isColor&&(L(v,1),R=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(D,R){let v=b(R);v&&v.isCubeTexture?(h===void 0&&(h=new _t(new Yt(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:rs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Tu),h.material.toneMapped=At.getTransfer(v.colorSpace)!==zt,(d!==v||p!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,p=v.version,f=i.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _t(new En(2,2),new Gt({name:"BackgroundMaterial",uniforms:rs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=At.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,f=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function L(D,R){D.getRGB($o,gc(i)),t.buffers.color.setClear($o.r,$o.g,$o.b,R,r)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(D,R=1){a.set(D),o=R,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,L(a,o)},render:_,addToRenderList:A,dispose:I}}function Um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(G,V,z,q,j){let oe=!1,J=p(G,q,z,V);r!==J&&(r=J,h(r.object)),oe=m(G,q,z,j),oe&&y(G,q,z,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,I(G,V,z,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function d(G){return i.deleteVertexArray(G)}function p(G,V,z,q){let j=q.wireframe===!0,oe=n[V.id];oe===void 0&&(oe={},n[V.id]=oe);let J=G.isInstancedMesh===!0?G.id:0,ae=oe[J];ae===void 0&&(ae={},oe[J]=ae);let Y=ae[z.id];Y===void 0&&(Y={},ae[z.id]=Y);let he=Y[j];return he===void 0&&(he=f(l()),Y[j]=he),he}function f(G){let V=[],z=[],q=[];for(let j=0;j<t;j++)V[j]=0,z[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:q,object:G,attributes:{},index:null}}function m(G,V,z,q){let j=r.attributes,oe=V.attributes,J=0,ae=z.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Ue=j[Y],Pe=oe[Y];if(Pe===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(Pe=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(Pe=G.instanceColor)),Ue===void 0||Ue.attribute!==Pe||Pe&&Ue.data!==Pe.data)return!0;J++}return r.attributesNum!==J||r.index!==q}function y(G,V,z,q){let j={},oe=V.attributes,J=0,ae=z.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Ue=oe[Y];Ue===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(Ue=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(Ue=G.instanceColor));let Pe={};Pe.attribute=Ue,Ue&&Ue.data&&(Pe.data=Ue.data),j[Y]=Pe,J++}r.attributes=j,r.attributesNum=J,r.index=q}function b(){let G=r.newAttributes;for(let V=0,z=G.length;V<z;V++)G[V]=0}function x(G){_(G,0)}function _(G,V){let z=r.newAttributes,q=r.enabledAttributes,j=r.attributeDivisors;z[G]=1,q[G]===0&&(i.enableVertexAttribArray(G),q[G]=1),j[G]!==V&&(i.vertexAttribDivisor(G,V),j[G]=V)}function A(){let G=r.newAttributes,V=r.enabledAttributes;for(let z=0,q=V.length;z<q;z++)V[z]!==G[z]&&(i.disableVertexAttribArray(z),V[z]=0)}function L(G,V,z,q,j,oe,J){J===!0?i.vertexAttribIPointer(G,V,z,j,oe):i.vertexAttribPointer(G,V,z,q,j,oe)}function I(G,V,z,q){b();let j=q.attributes,oe=z.getAttributes(),J=V.defaultAttributeValues;for(let ae in oe){let Y=oe[ae];if(Y.location>=0){let he=j[ae];if(he===void 0&&(ae==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),ae==="instanceColor"&&G.instanceColor&&(he=G.instanceColor)),he!==void 0){let Ue=he.normalized,Pe=he.itemSize,rt=e.get(he);if(rt===void 0)continue;let le=rt.buffer,Ee=rt.type,ke=rt.bytesPerElement,Ve=Ee===i.INT||Ee===i.UNSIGNED_INT||he.gpuType===uo;if(he.isInterleavedBufferAttribute){let ve=he.data,je=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Dt=he.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ke=0;Ke<Y.locationSize;Ke++)_(Y.location+Ke,ve.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ke=0;Ke<Y.locationSize;Ke++)x(Y.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ke=0;Ke<Y.locationSize;Ke++)L(Y.location+Ke,Pe/Y.locationSize,Ee,Ue,je*ke,(Dt+Pe/Y.locationSize*Ke)*ke,Ve)}else{if(he.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)_(Y.location+ve,he.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ve=0;ve<Y.locationSize;ve++)x(Y.location+ve);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ve=0;ve<Y.locationSize;ve++)L(Y.location+ve,Pe/Y.locationSize,Ee,Ue,Pe*ke,Pe/Y.locationSize*ve*ke,Ve)}}else if(J!==void 0){let Ue=J[ae];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(Y.location,Ue);break;case 3:i.vertexAttrib3fv(Y.location,Ue);break;case 4:i.vertexAttrib4fv(Y.location,Ue);break;default:i.vertexAttrib1fv(Y.location,Ue)}}}}A()}function D(){B();for(let G in n){let V=n[G];for(let z in V){let q=V[z];for(let j in q){let oe=q[j];for(let J in oe)d(oe[J].object),delete oe[J];delete q[j]}}delete n[G]}}function R(G){if(n[G.id]===void 0)return;let V=n[G.id];for(let z in V){let q=V[z];for(let j in q){let oe=q[j];for(let J in oe)d(oe[J].object),delete oe[J];delete q[j]}}delete n[G.id]}function v(G){for(let V in n){let z=n[V];for(let q in z){let j=z[q];if(j[G.id]===void 0)continue;let oe=j[G.id];for(let J in oe)d(oe[J].object),delete oe[J];delete j[G.id]}}}function w(G){for(let V in n){let z=n[V],q=G.isInstancedMesh===!0?G.id:0,j=z[q];if(j!==void 0){for(let oe in j){let J=j[oe];for(let ae in J)d(J[ae].object),delete J[ae];delete j[oe]}delete z[q],Object.keys(z).length===0&&delete n[V]}}}function B(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:x,disableUnusedAttributes:A}}function Fm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==fn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==xn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=l(h);d!==h&&(ct("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:I,maxSamples:D,samples:R}}function Bm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,m){let y=p.clippingPlanes,b=p.clipIntersection,x=p.clipShadows,_=i.get(p);if(!s||y===null||y.length===0||r&&!x)r?d(null):h();else{let A=r?0:n,L=A*4,I=_.clippingState||null;l.value=I,I=d(y,f,L,m);for(let D=0;D!==L;++D)I[D]=t[D];_.clippingState=I,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,f,m,y){let b=p!==null?p.length:0,x=null;if(b!==0){if(x=l.value,y!==!0||x===null){let _=m+b*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(x===null||x.length<_)&&(x=new Float32Array(_));for(let L=0,I=m;L!==b;++L,I+=4)a.copy(p[L]).applyMatrix4(A,o),a.normal.toArray(x,I),x[I+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var au=256,zm=3,km=20,Eu=256,Au=16,Hm=3,Gm=new F,Vm=new Ze,Hs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gm}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Vm));let x=new Fs(n,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=y,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(au,Jo(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===Hi?this._setSize(e.image.length===0?au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jo(e,!1,!1),n=Math.log2(e)-zm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wm(),this._integrationMaterial=Xm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Au);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Eu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wm(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eu}u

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
	`)}function Xm(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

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
	`)}function qm(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${km}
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
	`)}function Ym(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===is||m===Rr)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let b=new zr(y.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",h),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,y=m===is||m===Rr,b=m===Ti||m===Hi;if(y||b){let x=t.get(f),_=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Hs(i)),x=y?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let A=f.image;return y&&A&&A.height>0||b&&A&&l(A)?(n===null&&(n=new Hs(i)),x=y?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,m){return m===is?f.mapping=Ti:m===Rr&&(f.mapping=Hi),f}function l(f){let m=0,y=6;for(let b=0;b<y;b++)f[b]!==void 0&&m++;return m===y}function h(f){let m=f.target;m.removeEventListener("dispose",h);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function d(f){let m=f.target;m.removeEventListener("dispose",d);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(e.remove(b),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function h(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function d(y){let b=y.attributes;for(let x in b)e.update(b[x],i.ARRAY_BUFFER)}function p(y){let b=y.index,x=y.attributes.position,_=0;if(x===void 0)return;let A=b!==null?b.count:x.count-1,L=x.count>=65535?dr:fr,I=new L(Math.ceil(A/3)*6,1),D=I.array;if(b!==null){let v=b.array;_=b.version;for(let w=0,B=0;w<A;w+=3){let U=v[w+0],G=v[w+1],V=v[w+2];D[B++]=U,D[B++]=G,D[B++]=G,D[B++]=V,D[B++]=V,D[B++]=U}}else{_=x.version;for(let v=0,w=0;v<A;v+=3){let B=v+0,U=v+1,G=v+2;D[w++]=B,D[w++]=U,D[w++]=U,D[w++]=G,D[w++]=G,D[w++]=B}}I.version=_;let R=r.get(y);R&&e.remove(R),r.set(y,I)}function f(y){let b=r.get(y);if(b){let x=y.index;x!==null&&b.version<x.version&&p(y)}else p(y);return r.get(y)}function m(){for(let y in s){let b=s[y].deref();b!==void 0&&l(b)}}return{get:h,update:d,getWireframeAttribute:f,dispose:m}}function $m(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function h(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),t.update(f,n,m))}function d(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let b=0;for(let x=0;x<m;x++)b+=f[x];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function Km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new Ht;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==p){let B=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],L=0;m===!0&&(L=1),y===!0&&(L=2),b===!0&&(L=3);let I=o.attributes.position.count*L,D=1;I>e.maxTextureSize&&(D=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let R=new Float32Array(I*D*4*p),v=new or(R,I,D,p);v.type=xn,v.needsUpdate=!0;let w=L*4;for(let U=0;U<p;U++){let G=x[U],V=_[U],z=A[U],q=I*D*4*U;for(let j=0;j<G.count;j++){let oe=j*w;m===!0&&(s.fromBufferAttribute(G,j),R[q+oe+0]=s.x,R[q+oe+1]=s.y,R[q+oe+2]=s.z,R[q+oe+3]=0),y===!0&&(s.fromBufferAttribute(V,j),R[q+oe+4]=s.x,R[q+oe+5]=s.y,R[q+oe+6]=s.z,R[q+oe+7]=0),b===!0&&(s.fromBufferAttribute(z,j),R[q+oe+8]=s.x,R[q+oe+9]=s.y,R[q+oe+10]=s.z,R[q+oe+11]=z.itemSize===4?s.w:1)}}f={count:p,texture:v,size:new Ge(I,D)},n.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jm(i,e,t,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,p=h.geometry,f=e.get(h,p);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return f}function o(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var eg={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Cr]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function tg(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,d=new nn;d.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let p=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(d,p),m=new ji(-1,1,1,-1,0,1),y=null,b=null,x=!1,_,A=null,L=[],I=!1,D=performance.now();this.setSize=function(R,v){a.setSize(R,v),o!==null&&o.setSize(R,v),l!==null&&l.setSize(R,v);for(let w=0;w<L.length;w++){let B=L[w];B.setSize&&B.setSize(R,v)}},this.setEffects=function(R){L=R,I=L.length>0&&L[0].isRenderPass===!0;let v=a.width,w=a.height;L.length>0&&o===null&&(o=new tn(v,w,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),l=new tn(v,w,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&L.some(U=>U.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&h===null&&(h=new wi(v,w),r===!0&&(h.format=li,h.type=ss)),a.dispose(),a.depthTexture=B?h:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let U=0;U<L.length;U++){let G=L[U];G.setSize&&G.setSize(v,w),B&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(R,v){if(x||R.toneMapping===oi&&L.length===0)return!1;if(A=v,v!==null){let w=v.width,B=v.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return I===!1&&R.setRenderTarget(a),_=R.toneMapping,R.toneMapping=oi,!0},this.hasRenderPass=function(){return I},this.end=function(R){R.toneMapping=_,x=!0;let v=performance.now(),w=(v-D)/1e3;D=v;let B=a,U=o;for(let G=0;G<L.length;G++){let V=L[G];V.enabled!==!1&&(V.render(R,U,B,w),V.needsSwap!==!1&&(B=U,U=U===o?l:o))}if(y!==R.outputColorSpace||b!==R.toneMapping){y=R.outputColorSpace,b=R.toneMapping,p.defines={},At.getTransfer(y)===zt&&(p.defines.SRGB_TRANSFER="");let G=eg[b];G&&(p.defines[G]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=B.texture,R.setRenderTarget(A),R.render(f,m),A=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),p.dispose()}}var Cu=new Mn,Ru=new wi(1,1),Iu=new xr(1),Pu=new or,Lu=new Oa,Du=new gr,ou=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),pn(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),pn(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),pn(t,n)}}function cg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function nl(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nl(Ru):r=Cu,t.setTexture2D(e||r,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nl(Iu):r=Du,t.setTextureCube(e||r,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pu,s)}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Sg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function wg(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Tg(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ag(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cg(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Pg(i,e){i.uniform3iv(this.addr,e)}function Lg(i,e){i.uniform4iv(this.addr,e)}function Dg(i,e){i.uniform1uiv(this.addr,e)}function Ng(i,e){i.uniform2uiv(this.addr,e)}function Ug(i,e){i.uniform3uiv(this.addr,e)}function Fg(i,e){i.uniform4uiv(this.addr,e)}function Og(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nl(Ru):a=Cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Bg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function zg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nl(Iu):a=Du;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function Hg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}var bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yc=/(\w+)(\])?(\[|\.)?/g;function fu(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,s=n.length;for(yc.lastIndex=0;;){let r=yc.exec(n),a=yc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){fu(t,h===void 0?new bc(o,i,e):new wc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Tc(o),fu(t,p)),t=p}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vg=37297,Wg=0;function Xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pu=new vt;function qg(i){At._getMatrix(pu,At.workingColorSpace,i);let e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(e),o)}else return r}function Yg(i,e){let t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zg={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[Cr]:"ACESFilmic",[jl]:"AgX",[ec]:"Neutral",[Ql]:"Custom"};function Jg(i,e){let t=Zg[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new F;function $g(){At.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Br(i){return i!==""}function gu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(e0,t0)}function t0(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ec(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(n0,i0)}function i0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var s0={[es]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function r0(i){return s0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a0={[Hi]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l0={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function c0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l0[i.combine]||"ENVMAP_BLENDING_NONE"}function h0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=o0(t),p=c0(t),f=Kg(t),m=Qg(r),y=s.createProgram(),b,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Br).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Br).join(`
`),x.length>0&&(x+=`
`)):(b=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),x=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?bt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Ec(a),a=gu(a,t),a=vu(a,t),o=Ec(o),o=gu(o,t),o=vu(o,t),a=xu(a),o=xu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=_+b+a,L=_+x+o,I=du(s,s.VERTEX_SHADER,A),D=du(s,s.FRAGMENT_SHADER,L);s.attachShader(y,I),s.attachShader(y,D),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(U){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(D)||"",q=G.trim(),j=V.trim(),oe=z.trim(),J=!0,ae=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,D);else{let Y=mu(s,I,"vertex"),he=mu(s,D,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+q+`
`+Y+`
`+he)}else q!==""?ct("WebGLProgram: Program Info Log:",q):(j===""||oe==="")&&(ae=!1);ae&&(U.diagnostics={runnable:J,programLog:q,vertexShader:{log:j,prefix:b},fragmentShader:{log:oe,prefix:x}})}s.deleteShader(I),s.deleteShader(D),v=new ks(s,y),w=jg(s,y)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(y,Vg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=D,this}var u0=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function f0(i){return i===Rn||i===Nr||i===Ur}function d0(i,e,t,n,s,r){let a=new lr,o=new Ac,l=new Set,h=[],d=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function y(v,w,B,U,G,V){let z=U.fog,q=G.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,oe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||j,oe),ae=f[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&ct("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ue=he!==void 0?he.length:0,Pe=0;q.morphAttributes.position!==void 0&&(Pe=1),q.morphAttributes.normal!==void 0&&(Pe=2),q.morphAttributes.color!==void 0&&(Pe=3);let rt,le,Ee,ke;if(ae){let De=hi[ae];rt=De.vertexShader,le=De.fragmentShader}else{rt=v.vertexShader,le=v.fragmentShader;let De=o.getVertexShaderStage(v),$=o.getFragmentShaderStage(v);o.update(v,De,$),Ee=De.id,ke=$.id}let Ve=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),je=G.isInstancedMesh===!0,Dt=G.isBatchedMesh===!0,Ke=!!v.map,Et=!!v.matcap,Ct=!!J,mt=Ct&&J.isPMREMTexture===!0,Rt=!!v.aoMap,kt=!!v.lightMap,ln=!!v.bumpMap&&v.wireframe===!1,Ot=!!v.normalMap,sn=!!v.displacementMap,Jt=!!v.emissiveMap,cn=!!v.metalnessMap,Qt=!!v.roughnessMap,jt=v.anisotropy>0,k=v.clearcoat>0,rn=v.diffuseRoughness>0,Nt=v.dispersion>0,Ut=v.retroreflectivity>0,Te=v.iridescence>0,$t=v.sheen>0,$e=v.transmission>0,ht=jt&&!!v.anisotropyMap,P=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,X=k&&!!v.clearcoatRoughnessMap,ue=rn&&!!v.diffuseRoughnessMap,ce=Te&&!!v.iridescenceMap,be=Te&&!!v.iridescenceThicknessMap,Ae=$t&&!!v.sheenColorMap,ie=$t&&!!v.sheenRoughnessMap,se=!!v.specularMap,we=!!v.specularColorMap,Fe=!!v.specularIntensityMap,N=$e&&!!v.transmissionMap,K=$e&&!!v.thicknessMap,me=!!v.gradientMap,ye=!!v.alphaMap,Ie=v.alphaTest>0,Ne=!!v.alphaHash,et=!!v.extensions,de=oi;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(de=i.toneMapping);let gt=mt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Xe={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:rt,fragmentShader:le,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:ke,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Dt,batchingColor:Dt&&G._colorsTexture!==null,instancing:je,instancingColor:je&&G.instanceColor!==null,instancingMorph:je&&G.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:Et,envMap:Ct,envMapMode:Ct&&J.mapping,envMapPMREM:mt,envMapMaxLod:mt?gt.length-1:null,envMapSize:mt?gt[0].width:null,aoMap:Rt,lightMap:kt,bumpMap:ln,normalMap:Ot,displacementMap:sn,emissiveMap:Jt,normalMapObjectSpace:Ot&&v.normalMapType===Gh,normalMapTangentSpace:Ot&&v.normalMapType===Zo,packedNormalMap:Ot&&v.normalMapType===Zo&&f0(v.normalMap.format),metalnessMap:cn,roughnessMap:Qt,anisotropy:jt,anisotropyMap:ht,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:rn,diffuseRoughnessMap:ue,dispersion:Nt,retroreflection:Ut,iridescence:Te,iridescenceMap:ce,iridescenceThicknessMap:be,sheen:$t,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:se,specularColorMap:we,specularIntensityMap:Fe,transmission:$e,transmissionMap:N,thicknessMap:K,gradientMap:me,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ie,alphaHash:Ne,combine:v.combine,mapUv:Ke&&m(v.map.channel),aoMapUv:Rt&&m(v.aoMap.channel),lightMapUv:kt&&m(v.lightMap.channel),bumpMapUv:ln&&m(v.bumpMap.channel),normalMapUv:Ot&&m(v.normalMap.channel),displacementMapUv:sn&&m(v.displacementMap.channel),emissiveMapUv:Jt&&m(v.emissiveMap.channel),metalnessMapUv:cn&&m(v.metalnessMap.channel),roughnessMapUv:Qt&&m(v.roughnessMap.channel),anisotropyMapUv:ht&&m(v.anisotropyMap.channel),clearcoatMapUv:P&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&m(v.sheenRoughnessMap.channel),specularMapUv:se&&m(v.specularMap.channel),specularColorMapUv:we&&m(v.specularColorMap.channel),specularIntensityMapUv:Fe&&m(v.specularIntensityMap.channel),transmissionMapUv:N&&m(v.transmissionMap.channel),thicknessMapUv:K&&m(v.thicknessMap.channel),alphaMapUv:ye&&m(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ot||jt),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(Ke||ye),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Jt&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)w.push(B),w.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(w,v),_(w,v)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function A(v){let w=f[v.type],B;if(w){let U=hi[w];B=as.clone(U.uniforms)}else B=v.uniforms;return B}function L(v,w){let B=d.get(w);return B!==void 0?++B.usedTimes:(B=new h0(i,w,v,s),h.push(B),d.set(w,B)),B}function I(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),d.delete(v.cacheKey),v.destroy()}}function D(v){o.remove(v)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:A,acquireProgram:L,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:R}}function p0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,y,b,x,_){let A=i[e];return A===void 0?(A={id:f.id,object:f,geometry:m,material:y,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:x,group:_},i[e]=A):(A.id=f.id,A.object=f,A.geometry=m,A.material=y,A.materialVariant=a(f),A.groupOrder=b,A.renderOrder=f.renderOrder,A.z=x,A.group=_),e++,A}function l(f,m,y,b,x,_,A){A.reversedDepth===!0&&(x=-x);let L=o(f,m,y,b,x,_);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):t.push(L)}function h(f,m,y,b,x,_){let A=o(f,m,y,b,x,_);y.transmission>0?n.unshift(A):y.transparent===!0?s.unshift(A):t.unshift(A)}function d(f,m){t.length>1&&t.sort(f||m0),n.length>1&&n.sort(m||yu),s.length>1&&s.sort(m||yu)}function p(){for(let f=e,m=i.length;f<m;f++){let y=i[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:d}}function g0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mu,i.set(n,[a])):s>=r.length?(a=new Mu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _0=0;function y0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M0(i){let e=new v0,t=x0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new It,a=new It;function o(h){let d=0,p=0,f=0,m=0,y=0,b=0,x=0,_=0,A=0,L=0,I=0,D=0,R=0,v=0,w=0,B=0;h.sort(y0);for(let G=0,V=h.length;G<V;G++){let z=h[G],q=z.color,j=z.intensity,oe=z.distance,J=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Rn?J=z.shadow.map.texture:J=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=q.r*j,p+=q.g*j,f+=q.b*j;else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Y=z.shadow,he=t.get(z);he.shadowIntensity=Y.intensity,he.shadowBias=Y.bias,he.shadowNormalBias=Y.normalBias,he.shadowRadius=Y.radius,he.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[y]=he,n.sunShadowMap[y]=J;let Ue=Y.getViewportCount();for(let Pe=0;Pe<Ue;Pe++)n.sunShadowMatrix[b+Pe]=Y.getMatrix(Pe),n.sunShadowCascade[b+Pe]=Y._cascadeData[Pe];b+=Ue,y++}n.sun[m]=ae,m++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Y=z.shadow,he=t.get(z);he.shadowIntensity=Y.intensity,he.shadowBias=Y.bias,he.shadowNormalBias=Y.normalBias,he.shadowRadius=Y.radius,he.shadowMapSize=Y.mapSize,n.directionalShadow[x]=he,n.directionalShadowMap[x]=J,n.directionalShadowMatrix[x]=z.shadow.matrix,D++}n.directional[x]=ae,x++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(q).multiplyScalar(j),ae.distance=oe,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,n.spot[A]=ae;let Y=z.shadow;if(z.map&&(n.spotLightMap[w]=z.map,w++,Y.updateMatrices(z),z.castShadow&&B++),n.spotLightMatrix[A]=Y.matrix,z.castShadow){let he=t.get(z);he.shadowIntensity=Y.intensity,he.shadowBias=Y.bias,he.shadowNormalBias=Y.normalBias,he.shadowRadius=Y.radius,he.shadowMapSize=Y.mapSize,n.spotShadow[A]=he,n.spotShadowMap[A]=J,v++}A++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(q).multiplyScalar(j),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),n.rectArea[L]=ae,L++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let Y=z.shadow,he=t.get(z);he.shadowIntensity=Y.intensity,he.shadowBias=Y.bias,he.shadowNormalBias=Y.normalBias,he.shadowRadius=Y.radius,he.shadowMapSize=Y.mapSize,he.shadowCameraNear=Y.camera.near,he.shadowCameraFar=Y.camera.far,n.pointShadow[_]=he,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=z.shadow.matrix,R++}n.point[_]=ae,_++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(j),ae.groundColor.copy(z.groundColor).multiplyScalar(j),n.hemi[I]=ae,I++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=f;let U=n.hash;(U.sunLength!==m||U.directionalLength!==x||U.pointLength!==_||U.spotLength!==A||U.rectAreaLength!==L||U.hemiLength!==I||U.numSunShadows!==y||U.numDirectionalShadows!==D||U.numPointShadows!==R||U.numSpotShadows!==v||U.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=x,n.spot.length=A,n.rectArea.length=L,n.point.length=_,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,U.sunLength=m,U.directionalLength=x,U.pointLength=_,U.spotLength=A,U.rectAreaLength=L,U.hemiLength=I,U.numSunShadows=y,U.numDirectionalShadows=D,U.numPointShadows=R,U.numSpotShadows=v,U.numSpotMaps=w,n.version=_0++)}function l(h,d){let p=0,f=0,m=0,y=0,b=0,x=0,_=d.matrixWorldInverse;for(let A=0,L=h.length;A<L;A++){let I=h[A];if(I.isSunLight){let D=n.sun[p];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(_),p++}else if(I.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),f++}else if(I.isSpotLight){let D=n.spot[y];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),y++}else if(I.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),a.identity(),r.copy(I.matrixWorld),r.premultiply(_),a.extractRotation(r),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),b++}else if(I.isPointLight){let D=n.point[m];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),m++}else if(I.isHemisphereLight){let D=n.hemi[x];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function Su(i){let e=new M0(i),t=[],n=[],s=[];function r(p){d.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function h(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function S0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Su(i),e.set(s,[o])):r>=a.length?(o=new Su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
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
}`,T0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],E0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],bu=new It,Or=new F,Mc=new F;function A0(i,e,t){let n=new Ni,s=new Ge,r=new Ge,a=new Ht,o=new Za,l=new Ja,h={},d=t.maxTextureSize,p={[ki]:An,[An]:ki,[vn]:vn},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:b0,fragmentShader:w0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new nn;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _t(y,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let _=this.type;this.render=function(R,v,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===_h&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let B=i.getRenderTarget(),U=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ts),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=_!==this.type;z&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(j=>j.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,j=R.length;q<j;q++){let oe=R[q],J=oe.shadow;if(J===void 0){ct("WebGLShadowMap:",oe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ae=J.getFrameExtents();s.multiply(ae),r.copy(J.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ae.x),s.x=r.x*ae.x,J.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ae.y),s.y=r.y*ae.y,J.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Y,J.map===null||z===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Os){if(oe.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new tn(s.x,s.y,{format:Rn,type:Zt,minFilter:en,magFilter:en,generateMipmaps:!1}),J.map.texture.name=oe.name+".shadowMap",J.map.depthTexture=new wi(s.x,s.y,xn),J.map.depthTexture.name=oe.name+".shadowMapDepth",J.map.depthTexture.format=si,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Kt,J.map.depthTexture.magFilter=Kt}else oe.isPointLight?(J.map=new zr(s.x),J.map.depthTexture=new xr(s.x,$n)):(J.map=new tn(s.x,s.y),J.map.depthTexture=new wi(s.x,s.y,$n)),J.map.depthTexture.name=oe.name+".shadowMap",J.map.depthTexture.format=si,this.type===es?(J.map.depthTexture.compareFunction=Y?hc:cc,J.map.depthTexture.minFilter=en,J.map.depthTexture.magFilter=en):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Kt,J.map.depthTexture.magFilter=Kt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let he=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();oe.isPointLight!==!0&&J.updateMatrices(oe,w);let Ue=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Pe=0;Pe<he;Pe++){let rt=J.getCamera(Pe);if(oe.isPointLight){let le=J.camera,Ee=J.matrix,ke=oe.distance||le.far;ke!==le.far&&(le.far=ke,le.updateProjectionMatrix()),Or.setFromMatrixPosition(oe.matrixWorld),le.position.copy(Or),Mc.copy(le.position),Mc.add(T0[Pe]),le.up.copy(E0[Pe]),le.lookAt(Mc),le.updateMatrixWorld(),Ee.makeTranslation(-Or.x,-Or.y,-Or.z),bu.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),J._frustum.setFromProjectionMatrix(bu,le.coordinateSystem,le.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(J.map),i.clear());let le=J.getViewport(Pe);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),V.viewport(a)}n=J.getFrustum(Pe),I(v,w,rt,oe,Ue,this.type)}J.isPointLightShadow!==!0&&this.type===Os&&A(J,w),J.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(B,U,G)};function A(R,v){let w=e.update(b);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new tn(s.x,s.y,{format:Rn,type:Zt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,w,f,b,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,w,m,b,null)}function L(R,v,w,B){let U=null,G=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)U=G;else if(U=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=U.uuid,z=v.uuid,q=h[V];q===void 0&&(q={},h[V]=q);let j=q[z];j===void 0&&(j=U.clone(),q[z]=j,v.addEventListener("dispose",D)),U=j}if(U.visible=v.visible,U.wireframe=v.wireframe,B===Os?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:p[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=i.properties.get(U);V.light=w}return U}function I(R,v,w,B,U,G){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&G===Os)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let q=e.update(R),j=R.material;if(Array.isArray(j)){let oe=q.groups;for(let J=0,ae=oe.length;J<ae;J++){let Y=oe[J],he=j[Y.materialIndex];if(he&&he.visible){let Ue=L(R,he,B,G);R.onBeforeShadow(i,R,v,w,q,Ue,Y),i.renderBufferDirect(w,null,q,Ue,R,Y),R.onAfterShadow(i,R,v,w,q,Ue,Y)}}}else if(j.visible){let oe=L(R,j,B,G);R.onBeforeShadow(i,R,v,w,q,oe,null),i.renderBufferDirect(w,null,q,oe,R,null),R.onAfterShadow(i,R,v,w,q,oe,null)}}let z=R.children;for(let q=0,j=z.length;q<j;q++)I(z[q],v,w,B,U,G)}function D(R){R.target.removeEventListener("dispose",D);for(let w in h){let B=h[w],U=R.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function C0(i,e){function t(){let N=!1,K=new Ht,me=null,ye=new Ht(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!N&&(i.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){N=Ie},setClear:function(Ie,Ne,et,de,gt){gt===!0&&(Ie*=de,Ne*=de,et*=de),K.set(Ie,Ne,et,de),ye.equals(K)===!1&&(i.clearColor(Ie,Ne,et,de),ye.copy(K))},reset:function(){N=!1,me=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,me=null,ye=null,Ie=null;return{setReversed:function(Ne){if(K!==Ne){let et=e.get("EXT_clip_control");Ne?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),K=Ne;let de=Ie;Ie=null,this.setClear(de)}},getReversed:function(){return K},setTest:function(Ne){Ne?ve(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Ne){me!==Ne&&!N&&(i.depthMask(Ne),me=Ne)},setFunc:function(Ne){if(K&&(Ne=jh[Ne]),ye!==Ne){switch(Ne){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){Ie!==Ne&&(Ie=Ne,K&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){N=!1,me=null,ye=null,Ie=null,K=!1}}}function s(){let N=!1,K=null,me=null,ye=null,Ie=null,Ne=null,et=null,de=null,gt=null;return{setTest:function(Xe){N||(Xe?ve(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(Xe){K!==Xe&&!N&&(i.stencilMask(Xe),K=Xe)},setFunc:function(Xe,De,$){(me!==Xe||ye!==De||Ie!==$)&&(i.stencilFunc(Xe,De,$),me=Xe,ye=De,Ie=$)},setOp:function(Xe,De,$){(Ne!==Xe||et!==De||de!==$)&&(i.stencilOp(Xe,De,$),Ne=Xe,et=De,de=$)},setLocked:function(Xe){N=Xe},setClear:function(Xe){gt!==Xe&&(i.clearStencil(Xe),gt=Xe)},reset:function(){N=!1,K=null,me=null,ye=null,Ie=null,Ne=null,et=null,de=null,gt=null}}}let r=new t,a=new n,o=new s,l={},h=new WeakMap,d={},p={},f={},m=new WeakMap,y=[],b=null,x=!1,_=null,A=null,L=null,I=null,D=null,R=null,v=null,w=new Ze(0,0,0),B=0,U=!1,G=null,V=null,z=null,q=null,j=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ae=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=ae>=2);let he=null,Ue={},Pe=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),le=new Ht().fromArray(Pe),Ee=new Ht().fromArray(rt);function ke(N,K,me,ye){let Ie=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(N,Ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<me;et++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(K+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Ne}let Ve={};Ve[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Es),Ot(!1),sn(Vl),ve(i.CULL_FACE),kt(ts);function ve(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function je(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Dt(N,K){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(i.bindFramebuffer(N,K),f[N]=K,!0)}function Ke(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Et(N,K){let me=y,ye=!1;if(N){me=m.get(K),me===void 0&&(me=[],m.set(K,me));let Ie=N.textures;if(me.length!==Ie.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,et=Ie.length;Ne<et;Ne++)me[Ne]=i.COLOR_ATTACHMENT0+Ne;me.length=Ie.length,ye=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,ye=!0);ye&&i.drawBuffers(me)}function Ct(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let mt={[ns]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};mt[bh]=i.MIN,mt[wh]=i.MAX;let Rt={[Th]:i.ZERO,[Eh]:i.ONE,[Ah]:i.SRC_COLOR,[ql]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(N,K,me,ye,Ie,Ne,et,de,gt,Xe){if(N===ts){x===!0&&(je(i.BLEND),x=!1);return}if(x===!1&&(ve(i.BLEND),x=!0),N!==yh){if(N!==_||Xe!==U){if((A!==ns||D!==ns)&&(i.blendEquation(i.FUNC_ADD),A=ns,D=ns),Xe)switch(N){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",N);break}L=null,I=null,R=null,v=null,w.set(0,0,0),B=0,_=N,U=Xe}return}Ie=Ie||K,Ne=Ne||me,et=et||ye,(K!==A||Ie!==D)&&(i.blendEquationSeparate(mt[K],mt[Ie]),A=K,D=Ie),(me!==L||ye!==I||Ne!==R||et!==v)&&(i.blendFuncSeparate(Rt[me],Rt[ye],Rt[Ne],Rt[et]),L=me,I=ye,R=Ne,v=et),(de.equals(w)===!1||gt!==B)&&(i.blendColor(de.r,de.g,de.b,gt),w.copy(de),B=gt),_=N,U=!1}function ln(N,K){N.side===vn?je(i.CULL_FACE):ve(i.CULL_FACE);let me=N.side===An;K&&(me=!me),Ot(me),N.blending===Bs&&N.transparent===!1?kt(ts):kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ye=N.stencilWrite;o.setTest(ye),ye&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),cn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function sn(N){N!==vh?(ve(i.CULL_FACE),N!==V&&(N===Vl?i.cullFace(i.BACK):N===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),V=N}function Jt(N){N!==z&&(J&&i.lineWidth(N),z=N)}function cn(N,K,me){N?(ve(i.POLYGON_OFFSET_FILL),(q!==K||j!==me)&&(q=K,j=me,a.getReversed()&&(K=-K,me=-me),i.polygonOffset(K,me))):je(i.POLYGON_OFFSET_FILL)}function Qt(N){N?ve(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function jt(N){N===void 0&&(N=i.TEXTURE0+oe-1),he!==N&&(i.activeTexture(N),he=N)}function k(N,K,me){me===void 0&&(he===null?me=i.TEXTURE0+oe-1:me=he);let ye=Ue[me];ye===void 0&&(ye={type:void 0,texture:void 0},Ue[me]=ye),(ye.type!==N||ye.texture!==K)&&(he!==me&&(i.activeTexture(me),he=me),i.bindTexture(N,K||Ve[N]),ye.type=N,ye.texture=K)}function rn(){let N=Ue[he];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function Te(){try{i.texSubImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function $t(){try{i.texSubImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){ft("WebGLState:",N)}}function ue(){try{i.texImage3D(...arguments)}catch(N){ft("WebGLState:",N)}}function ce(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function be(N,K){p[N]!==K&&(i.pixelStorei(N,K),p[N]=K)}function Ae(N){le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function ie(N){Ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ee.copy(N))}function se(N,K){let me=h.get(K);me===void 0&&(me=new WeakMap,h.set(K,me));let ye=me.get(N);ye===void 0&&(ye=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ye,ye),me.set(N,ye))}function we(N,K,me){let Ie=h.get(K).get(N);l[Ie]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,me),l[Ie]=me)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},he=null,Ue={},f={},l={},m=new WeakMap,y=[],b=null,x=!1,_=null,A=null,L=null,I=null,D=null,R=null,v=null,w=new Ze(0,0,0),B=0,U=!1,G=null,V=null,z=null,q=null,j=null,le.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:je,bindFramebuffer:Dt,getBoundFramebuffer:Ke,drawBuffers:Et,useProgram:Ct,setBlending:kt,setMaterial:ln,setFlipSided:Ot,setCullFace:sn,setLineWidth:Jt,setPolygonOffset:cn,setScissorTest:Qt,activeTexture:jt,bindTexture:k,unbindTexture:rn,compressedTexImage2D:Nt,compressedTexImage3D:Ut,texImage2D:X,texImage3D:ue,pixelStorei:be,getParameter:ce,updateUBOMapping:se,uniformBlockBinding:we,texStorage2D:P,texStorage3D:S,texSubImage2D:Te,texSubImage3D:$t,compressedTexSubImage2D:$e,compressedTexSubImage3D:ht,scissor:Ae,viewport:ie,reset:Fe}}function R0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,d=new WeakMap,p=new Set,f,m=new WeakMap,y=new Set,b=new FinalizationRegistry(P=>y.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,S){return x?new OffscreenCanvas(P,S):Cs("canvas")}function A(P,S,X){let ue=1,ce=ht(P);if((ce.width>X||ce.height>X)&&(ue=X/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let be=Math.floor(ue*ce.width),Ae=Math.floor(ue*ce.height);f===void 0&&(f=_(be,Ae));let ie=S?_(be,Ae):f;return ie.width=be,ie.height=Ae,ie.getContext("2d").drawImage(P,0,0,be,Ae),ct("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+be+"x"+Ae+")."),ie}else return"data"in P&&ct("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function L(P){return P.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function I(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,S,X,ue,ce,be=!1){if(P!==null){if(i[P]!==void 0)return i[P];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;ue&&(Ae=e.get("EXT_texture_norm16"),Ae||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8),X===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),X===i.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),S===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8),X===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),X===i.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),X===i.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),S===i.RGBA){let se=be?ar:At.getTransfer(ce);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=se===zt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),X===i.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(P,S){let X;return P?S===null||S===$n||S===ss?X=i.DEPTH24_STENCIL8:S===xn?X=i.DEPTH32F_STENCIL8:S===zs&&(X=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$n||S===ss?X=i.DEPTH_COMPONENT24:S===xn?X=i.DEPTH_COMPONENT32F:S===zs&&(X=i.DEPTH_COMPONENT16),X}function w(P,S){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kt&&P.minFilter!==en?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function B(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),b.register(P,S,S)}function U(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),b.unregister(S))}function G(P){z(P.target)}function V(P){q(P.target)}function z(P){P.removeEventListener("dispose",G),U(P),oe(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&p.delete(P)}function q(P){P.removeEventListener("dispose",V),U(P),ae(P)}function j(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):z(S))}y.clear(),p.clear()}function oe(P){let S=n.get(P);if(S.__webglInit===void 0)return;let X=P.source,ue=m.get(X);if(ue){let ce=ue[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&J(P),Object.keys(ue).length===0&&m.delete(X)}n.remove(P)}function J(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let X=P.source,ue=m.get(X);delete ue[S.__cacheKey],a.memory.textures--}function ae(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&z(X),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let be=0;be<S.__webglFramebuffer[ce].length;be++)i.deleteFramebuffer(S.__webglFramebuffer[ce][be]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=P.textures;for(let ce=0,be=ue.length;ce<be;ce++){let Ae=n.get(ue[ce]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(ue[ce])}n.remove(P)}let Y=0;function he(){Y=0}function Ue(){return Y}function Pe(P){Y=P}function rt(){let P=Y;return P>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function le(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ee(P,S){let X=n.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ue=P.image;if(ue===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(X,P,S);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function ke(P,S){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){kt(X,P,S);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function Ve(P,S){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){kt(X,P,S);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function ve(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){ln(X,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let je={[$i]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Dt={[Kt]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[nc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[kh]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ke={[Wh]:i.NEVER,[uc]:i.ALWAYS,[Xh]:i.LESS,[cc]:i.LEQUAL,[qh]:i.EQUAL,[hc]:i.GEQUAL,[Yh]:i.GREATER,[Zh]:i.NOTEQUAL};function Et(P,S){let X=S.magFilter,ue=S.minFilter;if(S.type===xn&&S.format!==si&&S.format!==li&&e.has("OES_texture_float_linear")===!1&&((X!==Kt||ue!==Kt&&ue!==ho)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Kt,ue=ue!==Kt&&ue!==en&&S.mipmaps.length>0?ho:Kt),i.texParameteri(P,i.TEXTURE_WRAP_S,je[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,je[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,je[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Dt[X]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Dt[ue]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Kt||S.minFilter!==nc&&S.minFilter!==Gi||S.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ct(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",G),B(S));let ue=S.source,ce=m.get(ue);ce===void 0&&(ce={},m.set(ue,ce));let be=le(S);if(be!==P.__cacheKey){ce[be]===void 0&&(ce[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ce[be].usedTimes++;let Ae=ce[P.__cacheKey];Ae!==void 0&&(ce[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&J(S)),P.__cacheKey=be,P.__webglTexture=ce[be].texture}return X}function mt(P,S,X){return Math.floor(Math.floor(P/X)/S)}function Rt(P,S,X,ue){let be=P.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,ue,S.data);else{be.sort((Fe,N)=>Fe.start-N.start);let Ae=0;for(let Fe=1;Fe<be.length;Fe++){let N=be[Ae],K=be[Fe],me=N.start+N.count,ye=mt(K.start,S.width,4),Ie=mt(N.start,S.width,4);K.start<=me+1&&ye===Ie&&mt(K.start+K.count-1,S.width,4)===ye?N.count=Math.max(N.count,K.start+K.count-N.start):(++Ae,be[Ae]=K)}be.length=Ae+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Fe=0,N=be.length;Fe<N;Fe++){let K=be[Fe],me=Math.floor(K.start/4),ye=Math.ceil(K.count/4),Ie=me%S.width,Ne=Math.floor(me/S.width),et=ye,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Ie,Ne,et,de,X,ue,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function kt(P,S,X){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let ce=Ct(P,S),be=S.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+X);let Ae=n.get(be);if(be.version!==Ae.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=At.getPrimaries(At.workingColorSpace),gt=S.colorSpace===Kn?null:At.getPrimaries(S.colorSpace),Xe=S.colorSpace===Kn||de===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=A(S.image,!1,s.maxTextureSize);se=$e(S,se);let we=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),N=R(S.internalFormat,we,Fe,S.normalized,S.colorSpace,S.isVideoTexture);Et(ue,S);let K,me=S.mipmaps,ye=S.isVideoTexture!==!0,Ie=Ae.__version===void 0||ce===!0,Ne=be.dataReady,et=w(S,se);if(S.isDepthTexture)N=v(S.format===li,S.type),Ie&&(ye?t.texStorage2D(i.TEXTURE_2D,1,N,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,we,Fe,null));else if(S.isDataTexture)if(me.length>0){ye&&Ie&&t.texStorage2D(i.TEXTURE_2D,et,N,me[0].width,me[0].height);for(let de=0,gt=me.length;de<gt;de++)K=me[de],ye?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,we,Fe,K.data):t.texImage2D(i.TEXTURE_2D,de,N,K.width,K.height,0,we,Fe,K.data);S.generateMipmaps=!1}else ye?(Ie&&t.texStorage2D(i.TEXTURE_2D,et,N,se.width,se.height),Ne&&Rt(S,se,we,Fe)):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,we,Fe,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,N,me[0].width,me[0].height,se.depth);for(let de=0,gt=me.length;de<gt;de++)if(K=me[de],S.format!==fn)if(we!==null)if(ye){if(Ne)if(S.layerUpdates.size>0){let Xe=_c(K.width,K.height,S.format,S.type);for(let De of S.layerUpdates){let $=K.data.subarray(De*Xe/K.data.BYTES_PER_ELEMENT,(De+1)*Xe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,De,K.width,K.height,1,we,$)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,se.depth,we,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,N,K.width,K.height,se.depth,0,K.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,se.depth,we,Fe,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,N,K.width,K.height,se.depth,0,we,Fe,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&Ie&&t.texStorage2D(i.TEXTURE_2D,et,N,me[0].width,me[0].height);for(let de=0,gt=me.length;de<gt;de++)K=me[de],S.format!==fn?we!==null?ye?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,we,K.data):t.compressedTexImage2D(i.TEXTURE_2D,de,N,K.width,K.height,0,K.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,we,Fe,K.data):t.texImage2D(i.TEXTURE_2D,de,N,K.width,K.height,0,we,Fe,K.data)}else if(S.isDataArrayTexture)if(ye){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,N,se.width,se.height,se.depth),Ne)if(S.layerUpdates.size>0){let de=_c(se.width,se.height,S.format,S.type);for(let gt of S.layerUpdates){let Xe=se.data.subarray(gt*de/se.data.BYTES_PER_ELEMENT,(gt+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,se.width,se.height,1,we,Fe,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,we,Fe,se.data);else if(S.isData3DTexture)ye?(Ie&&t.texStorage3D(i.TEXTURE_3D,et,N,se.width,se.height,se.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,we,Fe,se.data);else if(S.isFramebufferTexture){if(Ie)if(ye)t.texStorage2D(i.TEXTURE_2D,et,N,se.width,se.height);else{let de=se.width,gt=se.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,N,de,gt,0,we,Fe,null),de>>=1,gt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),p.add(S),de.onpaint=$=>{let te=$.changedElements;for(let re of p)te.includes(re.image)&&(re.needsUpdate=!0)},de.requestPaint();return}let gt;try{gt=de.getElementImageDefaultSize(se)}catch($){if($.name!=="InvalidStateError")throw $;de.requestPaint();return}let Xe=Math.ceil(gt.width),De=Math.ceil(gt.height);if(Xe===0||De===0)return;(Ie||P.__width!==Xe||P.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,De,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Xe,P.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Xe,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ye&&Ie){let de=ht(me[0]);t.texStorage2D(i.TEXTURE_2D,et,N,de.width,de.height)}for(let de=0,gt=me.length;de<gt;de++)K=me[de],ye?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we,Fe,K):t.texImage2D(i.TEXTURE_2D,de,N,we,Fe,K);S.generateMipmaps=!1}else if(ye){if(Ie){let de=ht(se);t.texStorage2D(i.TEXTURE_2D,et,N,de.width,de.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,N,we,Fe,se);L(S)&&S.mipmapsAutoUpdate===!0&&I(ue),Ae.__version=be.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ln(P,S,X){if(S.image.length!==6)return;let ue=Ct(P,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let be=n.get(ce);if(ce.version!==be.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);let Ae=At.getPrimaries(At.workingColorSpace),ie=S.colorSpace===Kn?null:At.getPrimaries(S.colorSpace),se=S.colorSpace===Kn||Ae===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,N=[];for(let De=0;De<6;De++)!we&&!Fe?N[De]=A(S.image[De],!0,s.maxCubemapSize):N[De]=Fe?S.image[De].image:S.image[De],N[De]=$e(S,N[De]);let K=N[0],me=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Ie=R(S.internalFormat,me,ye,S.normalized,S.colorSpace),Ne=S.isVideoTexture!==!0,et=be.__version===void 0||ue===!0,de=ce.dataReady,gt=w(S,K);Et(i.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(Ie=v(S.format===li,S.type),et)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,K.width,K.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,K.width,K.height,0,me,ye,null)}else if(we){Ne&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ie,K.width,K.height);for(let De=0;De<6;De++){Xe=N[De].mipmaps;for(let $=0;$<Xe.length;$++){let te=Xe[$];S.format!==fn?me!==null?Ne?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$,0,0,te.width,te.height,me,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$,Ie,te.width,te.height,0,te.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$,0,0,te.width,te.height,me,ye,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$,Ie,te.width,te.height,0,me,ye,te.data)}}}else{if(Xe=S.mipmaps,Ne&&et){Xe.length>0&&gt++;let De=ht(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ie,De.width,De.height)}for(let De=0;De<6;De++)if(Fe){Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,N[De].width,N[De].height,me,ye,N[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,N[De].width,N[De].height,0,me,ye,N[De].data);for(let $=0;$<Xe.length;$++){let re=Xe[$].image[De].image;Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$+1,0,0,re.width,re.height,me,ye,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$+1,Ie,re.width,re.height,0,me,ye,re.data)}}else{Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,me,ye,N[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,me,ye,N[De]);for(let $=0;$<Xe.length;$++){let te=Xe[$];Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$+1,0,0,me,ye,te.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,$+1,Ie,me,ye,te.image[De])}}}L(S)&&S.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),be.__version=ce.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ot(P,S,X,ue,ce,be){let Ae=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),se=R(X.internalFormat,Ae,ie,X.normalized,X.colorSpace),we=n.get(S),Fe=n.get(X);if(Fe.__renderTarget=S,!we.__hasExternalTextures){let N=Math.max(1,S.width>>be),K=Math.max(1,S.height>>be);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,be,se,N,K,S.depth,0,Ae,ie,null):t.texImage2D(ce,be,se,N,K,0,Ae,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ce,Fe.__webglTexture,0,Ut(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ce,Fe.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(P,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ue=S.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,be=v(S.stencilBuffer,ce),Ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(S),be,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(S),be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,be,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{let ue=S.textures;for(let ce=0;ce<ue.length;ce++){let be=ue[ce],Ae=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),se=R(be.internalFormat,Ae,ie,be.normalized,be.colorSpace);Te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(S),se,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(P,S,X){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(S.depthTexture);ce.__renderTarget=S;let be=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||be.width!==S.width||be.height!==S.height)&&(be.width=S.width,be.height=S.height,S.depthTexture.needsUpdate=!0),ue?ve(S.depthTexture,0):Ee(S.depthTexture,0);let Ae=ce.__webglTexture,ie=Ut(S),se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,we=S.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===si)Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,Ae,0);else if(S.depthTexture.format===li)Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(P){let S=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ue}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)Jt(S.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?Jt(S.__webglFramebuffer[0],P,0):Jt(S.__webglFramebuffer,P,0);else if(X){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),sn(S.__webglDepthbuffer[ue],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),sn(S.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(P,S,X){let ue=n.get(P);S!==void 0&&Ot(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&cn(P)}function jt(P){let S=P.texture,X=n.get(P),ue=n.get(S);P.addEventListener("dispose",V),B(P);let ce=P.textures,be=P.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),be){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let se=0;se<S.mipmaps.length;se++)X.__webglFramebuffer[ie][se]=i.createFramebuffer()}else X.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)X.__webglFramebuffer[ie]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ie=0,se=ce.length;ie<se;ie++){let we=n.get(ce[ie]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let se=ce[ie];X.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let we=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),N=R(se.internalFormat,we,Fe,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),K=Ut(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Et(i.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ot(X.__webglFramebuffer[ie][se],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ot(X.__webglFramebuffer[ie],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);L(S)?I(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,se=ce.length;ie<se;ie++){let we=ce[ie],Fe=n.get(we),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Fe.__webglTexture),Et(N,we),Ot(X.__webglFramebuffer,P,we,i.COLOR_ATTACHMENT0+ie,N,0),L(we)&&I(N)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Et(ie,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ot(X.__webglFramebuffer[se],P,S,i.COLOR_ATTACHMENT0,ie,se);else Ot(X.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ie,0);L(S)?I(ie):S.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&cn(P)}function k(P){let S=P.textures;for(let X=0,ue=S.length;X<ue;X++){let ce=S[X];if(L(ce)&&ce.mipmapsAutoUpdate===!0){let be=D(P),Ae=n.get(ce).__webglTexture;t.bindTexture(be,Ae),I(be),t.unbindTexture()}}}let rn=[];function Nt(P){if(P.samples>0){if(Te(P)===!1){let S=P.textures,X=P.width,ue=P.height,ce=i.COLOR_BUFFER_BIT,be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),ie=S.length>1;if(ie)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<S.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Fe=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,X,ue,0,0,X,ue,ce,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&rn.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Fe=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ut(P){return Math.min(s.maxSamples,P.samples)}function Te(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(P){let S=a.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function $e(P,S){let X=P.colorSpace,ue=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Dn&&X!==Kn&&(At.getTransfer(X)===zt?(ue!==fn||ce!==Cn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",X)),S}function ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=rt,this.resetTextureUnits=he,this.getTextureUnits=Ue,this.setTextureUnits=Pe,this.setTexture2D=Ee,this.setTexture2DArray=ke,this.setTexture3D=Ve,this.setTextureCube=ve,this.rebindTextures=Qt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Te,this.dispose=j}function I0(i,e){function t(n,s=Kn){let r,a=At.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===fn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Ei)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Rn)return i.RG;if(n===go)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===yo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===wo||n===To||n===Eo||n===Nr||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Vo||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Ur||n===Yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:P0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,p=null,f=null,m=null,y=null,b=typeof XRWebGLBinding<"u",x=new Rc,_={},A=t.getContextAttributes(),L=null,I=null,D=[],R=[],v=new Ge,w=null,B=null,U=new Tn;U.viewport=new Ht;let G=new Tn;G.viewport=new Ht;let V=[U,G],z=new co,q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Ee=D[le];return Ee===void 0&&(Ee=new Ps,D[le]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(le){let Ee=D[le];return Ee===void 0&&(Ee=new Ps,D[le]=Ee),Ee.getGripSpace()},this.getHand=function(le){let Ee=D[le];return Ee===void 0&&(Ee=new Ps,D[le]=Ee),Ee.getHandSpace()};function oe(le){let Ee=R.indexOf(le.inputSource);if(Ee===-1)return;let ke=D[Ee];ke!==void 0&&(ke.update(le.inputSource,le.frame,h||a),ke.dispatchEvent({type:le.type,data:le.inputSource}))}function J(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ae);for(let le=0;le<D.length;le++){let Ee=R[le];Ee!==null&&(R[le]=null,D[le].disconnect(Ee))}q=null,j=null,x.reset();for(let le in _)delete _[le];if(e.setRenderTarget(L),m=null,f=null,p=null,s=null,I=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),B!==null){let le=B.camera;le.fov=B.fov,le.zoom=B.zoom,le.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(le){h=le},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ae),A.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ve=null,ve=null;A.depth&&(ve=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=A.stencil?li:si,Ve=A.stencil?ss:$n);let je={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),I=new tn(f.textureWidth,f.textureHeight,{format:fn,type:Cn,depthTexture:new wi(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ke={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new tn(m.framebufferWidth,m.framebufferHeight,{format:fn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(le){for(let Ee=0;Ee<le.removed.length;Ee++){let ke=le.removed[Ee],Ve=R.indexOf(ke);Ve>=0&&(R[Ve]=null,D[Ve].disconnect(ke))}for(let Ee=0;Ee<le.added.length;Ee++){let ke=le.added[Ee],Ve=R.indexOf(ke);if(Ve===-1){for(let je=0;je<D.length;je++)if(je>=R.length){R.push(ke),Ve=je;break}else if(R[je]===null){R[je]=ke,Ve=je;break}if(Ve===-1)break}let ve=D[Ve];ve&&ve.connect(ke)}}function Y(le,Ee){Ee===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Ee.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Ee=le.near,ke=le.far;x.texture!==null&&(x.depthNear>0&&(Ee=x.depthNear),x.depthFar>0&&(ke=x.depthFar)),z.near=G.near=U.near=Ee,z.far=G.far=U.far=ke,(q!==z.near||j!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,j=z.far),z.layers.mask=le.layers.mask|6,U.layers.mask=z.layers.mask&-5,G.layers.mask=z.layers.mask&-3;let Ve=le.parent,ve=z.cameras;Y(z,Ve);for(let je=0;je<ve.length;je++)Y(ve[je],Ve);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&le.isPerspectiveCamera&&(B={camera:le,fov:le.fov,zoom:le.zoom}),he(le,z,Ve)};function he(le,Ee,ke){ke===null?le.matrix.copy(Ee.matrixWorld):(le.matrix.copy(ke.matrixWorld),le.matrix.invert(),le.matrix.multiply(Ee.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Ee.projectionMatrix),le.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Na*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(le){l=le,f!==null&&(f.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(le){return _[le]};let Ue=null;function Pe(le,Ee){if(d=Ee.getViewerPose(h||a),y=Ee,d!==null){let ke=d.views;m!==null&&(e.setRenderTargetFramebuffer(I,m.framebuffer),e.setRenderTarget(I));let Ve=!1;ke.length!==z.cameras.length&&(z.cameras.length=0,Ve=!0);for(let Ke=0;Ke<ke.length;Ke++){let Et=ke[Ke],Ct=null;if(m!==null)Ct=m.getViewport(Et);else{let Rt=p.getViewSubImage(f,Et);Ct=Rt.viewport,Ke===0&&(e.setRenderTargetTextures(I,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(I))}let mt=V[Ke];mt===void 0&&(mt=new Tn,mt.layers.enable(Ke),mt.viewport=new Ht,V[Ke]=mt),mt.matrix.fromArray(Et.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Et.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Ke===0&&(z.matrix.copy(mt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ve===!0&&z.cameras.push(mt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Ke=p.getDepthInformation(ke[0]);Ke&&Ke.isValid&&Ke.texture&&x.init(Ke,s.renderState)}if(ve&&ve.includes("camera-access")&&b){e.state.unbindTexture(),p=n.getBinding();for(let Ke=0;Ke<ke.length;Ke++){let Et=ke[Ke].camera;if(Et){let Ct=_[Et];Ct||(Ct=new _r,_[Et]=Ct);let mt=p.getCameraImage(Et);Ct.sourceTexture=mt}}}}for(let ke=0;ke<D.length;ke++){let Ve=R[ke],ve=D[ke];Ve!==null&&ve!==void 0&&ve.update(Ve,Ee,h||a)}Ue&&Ue(le,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),y=null}let rt=new wu;rt.setAnimationLoop(Pe),this.setAnimationLoop=function(le){Ue=le},this.dispose=function(){}}},D0=new It,Nu=new vt;Nu.set(-1,0,0,0,1,0,0,0,1);function N0(i,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,gc(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,A,L,I){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),p(x,_)):_.isMeshPhongMaterial?(r(x,_),d(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),f(x,_),_.isMeshPhysicalMaterial&&m(x,_,I)):_.isMeshMatcapMaterial?(r(x,_),y(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),b(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,A,L):_.isSpriteMaterial?h(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===An&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===An&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let A=e.get(_),L=A.envMap,I=A.envMapRotation;L&&(x.envMap.value=L,x.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(I)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Nu),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,A,L){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*A,x.scale.value=L*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function d(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function p(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function f(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function m(x,_,A){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===An&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,_){_.matcap&&(x.matcap.value=_.matcap)}function b(x,_){let A=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,e,t,n){let s={},r={};function a(A,L){let I=L.program;n.uniformBlockBinding(A,I,s[A.id])}function o(A,L){let I=s[A.id];I===void 0&&(y(A),I=l(A),s[A.id]=I,A.addEventListener("dispose",x));let D=L.program;n.updateUBOMapping(A,D);let R=e.render.frame;r[A.id]!==R&&(h(A),r[A.id]=R)}function l(A){let L=i.createBuffer(),I=A.__size,D=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function h(A){let L=s[A.id],I=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let R=0,v=I.length;R<v;R++){let w=I[R];if(Array.isArray(w))for(let B=0,U=w.length;B<U;B++)d(w[B],R,B,D);else d(w,R,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,L,I,D){if(f(A,L,I,D)===!0){let R=A.__offset,v=A.value;if(Array.isArray(v)){let w=0;for(let B=0;B<v.length;B++){let U=v[B],G=b(U,!0);p(U,A.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}function p(A,L,I){typeof A=="number"||typeof A=="boolean"?L[I]=A:A.isMatrix3?(L[I]=A.elements[0],L[I+1]=A.elements[1],L[I+2]=A.elements[2],L[I+3]=0,L[I+4]=A.elements[3],L[I+5]=A.elements[4],L[I+6]=A.elements[5],L[I+7]=0,L[I+8]=A.elements[6],L[I+9]=A.elements[7],L[I+10]=A.elements[8],L[I+11]=0):ArrayBuffer.isView(A)?L.set(A.subarray(0,L.length-I),I):A.toArray(L,I)}function f(A,L,I,D){let R=A.value,v=L+"_"+I;if(Array.isArray(R)){D[v]===void 0&&(D[v]=[]);let w=D[v],B=!1;for(let U=0;U<R.length;U++)m(R[U],w,U)===!0&&(B=!0);return B}return m(R,D,v)}function m(A,L,I){if(L[I]===void 0)return typeof A=="number"||typeof A=="boolean"?L[I]=A:ArrayBuffer.isView(A)?L[I]=A.slice():L[I]=A.clone(),!0;{let D=L[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[I]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function y(A){let L=A.uniforms,I=0,D=16;for(let v=0,w=L.length;v<w;v++){let B=Array.isArray(L[v])?L[v]:[L[v]];for(let U=0,G=B.length;U<G;U++){let V=B[U],z=Array.isArray(V.value)?V.value:[V.value],q=Array.isArray(L[v])||Array.isArray(V.value),j=I;for(let J=0,ae=z.length;J<ae;J++){let Y=z[J],he=b(Y,q),Ue=I%D,Pe=Ue%he.boundary,rt=Ue+Pe;I+=Pe,rt!==0&&D-rt<he.storage&&(I+=D-rt),J===0&&(j=I),I+=he.storage}let oe=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new oe((I-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let R=I%D;return R>0&&(I+=D-R),A.__size=I,A.__cache={},this}function b(A,L){let I={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(I.boundary=4,I.storage=4):A.isVector2?(I.boundary=8,I.storage=8):A.isVector3||A.isColor?(I.boundary=16,I.storage=12):A.isVector4?(I.boundary=16,I.storage=16):A.isMatrix3?(I.boundary=16,I.storage=48):A.isMatrix4?(I.boundary=16,I.storage=64):A.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(I.boundary=16,I.storage=A.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",A),L===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function x(A){let L=A.target;L.removeEventListener("dispose",x),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function _(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:_}}var F0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function O0(){return ci===null&&(ci=new bi(F0,16,16,Rn,Zt),ci.name="DFG_LUT",ci.minFilter=en,ci.magFilter=en,ci.wrapS=Fn,ci.wrapT=Fn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var el=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Cn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let b=m,x=new Set([vo,go,mo]),_=new Set([Cn,$n,zs,ss,fo,po]),A=new Uint32Array(4),L=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,R=null,v=[],w=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,V=null,z=null,q=null,j=null;this._outputColorSpace=hn;let oe=0,J=0,ae=null,Y=-1,he=null,Ue=new Ht,Pe=new Ht,rt=null,le=new Ze(0),Ee=0,ke=t.width,Ve=t.height,ve=1,je=null,Dt=null,Ke=new Ht(0,0,ke,Ve),Et=new Ht(0,0,ke,Ve),Ct=!1,mt=new Ni,Rt=new Ba,kt=!1,ln=!1,Ot=new It,sn=new F,Jt=new Ht,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function jt(){return ae===null?ve:1}let k=n;function rn(c,g){return t.getContext(c,g)}let Nt,Ut,Te,$t,$e,ht,P,S,X,ue,ce,be,Ae,ie,se,we,Fe,N,K,me,ye,Ie,Ne;try{let c={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){let g="webgl2";if(k=rn(g,c),k===null)throw rn(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(c){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ft("WebGLRenderer: "+c.message),c}function et(){Nt=new Zm(k),Nt.init(),ye=new I0(k,Nt),Ut=new Om(k,Nt,e,ye),Te=new C0(k,Nt),Ut.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),z=k.createFramebuffer(),q=k.createFramebuffer(),j=k.createFramebuffer(),$t=new Km(k),$e=new p0,ht=new R0(k,Nt,Te,$e,Ut,ye,$t),P=new Ym(U),S=new $f(k),Ie=new Um(k,S),X=new Jm(k,S,$t,Ie),ue=new jm(k,X,S,Ie,$t),N=new Qm(k,Ut,ht),se=new Bm($e),ce=new d0(U,P,Nt,Ut,Ie,se),be=new N0(U,$e),Ae=new g0,ie=new S0(Nt),Fe=new Nm(U,P,Te,ue,y,l),we=new A0(U,ue,Ut),Ne=new U0(k,$t,Ut,Te),K=new Fm(k,Nt,$t),me=new $m(k,Nt,$t),$t.programs=ce.programs,U.capabilities=Ut,U.extensions=Nt,U.properties=$e,U.renderLists=Ae,U.shadowMap=we,U.state=Te,U.info=$t}b!==Cn&&(B=new tg(b,t.width,t.height,o,s,r));let de=new Ic(U,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let c=Nt.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){let c=Nt.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(c){c===void 0||c===ve||(ve=c,this.setSize(ke,Ve,!1))},this.getSize=function(c){return c.set(ke,Ve)},this.setSize=function(c,g,M=!0){if(de.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=c,Ve=g,t.width=Math.floor(c*ve),t.height=Math.floor(g*ve),M===!0&&(t.style.width=c+"px",t.style.height=g+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,c,g)},this.getDrawingBufferSize=function(c){return c.set(ke*ve,Ve*ve).floor()},this.setDrawingBufferSize=function(c,g,M){ke=c,Ve=g,ve=M,t.width=Math.floor(c*M),t.height=Math.floor(g*M),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,c,g)},this.setEffects=function(c){if(b===Cn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let g=0;g<c.length;g++)if(c[g].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(Ue)},this.getViewport=function(c){return c.copy(Ke)},this.setViewport=function(c,g,M,T){c.isVector4?Ke.set(c.x,c.y,c.z,c.w):Ke.set(c,g,M,T),Te.viewport(Ue.copy(Ke).multiplyScalar(jt()).round())},this.getScissor=function(c){return c.copy(Et)},this.setScissor=function(c,g,M,T){c.isVector4?Et.set(c.x,c.y,c.z,c.w):Et.set(c,g,M,T),Te.scissor(Pe.copy(Et).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(c){Te.setScissorTest(Ct=c)},this.setOpaqueSort=function(c){je=c},this.setTransparentSort=function(c){Dt=c},this.getClearColor=function(c){return c.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(c=!0,g=!0,M=!0){let T=0;if(c){let C=!1;if(ae!==null){let E=ae.texture.format;C=x.has(E)}if(C){let E=ae.texture.type,W=_.has(E),O=Fe.getClearColor(),H=Fe.getClearAlpha(),Z=O.r,ne=O.g,ee=O.b;W?(A[0]=Z,A[1]=ne,A[2]=ee,A[3]=H,k.clearBufferuiv(k.COLOR,0,A)):(L[0]=Z,L[1]=ne,L[2]=ee,L[3]=H,k.clearBufferiv(k.COLOR,0,L))}else T|=k.COLOR_BUFFER_BIT}g&&(T|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),M&&(T|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T!==0&&k.clear(T)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),V=c},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),B!==null&&B.dispose(),Fe.dispose(),Ae.dispose(),ie.dispose(),ht.dispose(),$e.dispose(),P.dispose(),ue.dispose(),X.dispose(),Ie.dispose(),Ne.dispose(),ce.dispose(),de.dispose(),de.removeEventListener("sessionstart",He),de.removeEventListener("sessionend",Ye),dt.stop()};function gt(c){c.preventDefault(),dc("WebGLRenderer: Context Lost."),G=!0}function Xe(){dc("WebGLRenderer: Context Restored."),G=!1;let c=$t.autoReset,g=we.enabled,M=we.autoUpdate,T=we.needsUpdate,C=we.type;et(),$t.autoReset=c,we.enabled=g,we.autoUpdate=M,we.needsUpdate=T,we.type=C}function De(c){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function $(c){let g=c.target;g.removeEventListener("dispose",$),te(g)}function te(c){re(c),$e.remove(c)}function re(c){let g=$e.get(c).programs;g!==void 0&&(g.forEach(function(M){ce.releaseProgram(M)}),(c.isShaderMaterial||c.isNodeMaterial)&&ce.releaseShaderCache(c))}this.renderBufferDirect=function(c,g,M,T,C,E){g===null&&(g=cn);let W=C.isMesh&&C.matrixWorld.determinantAffine()<0,O=mn(c,g,M,T,C);Te.setMaterial(T,W);let H=M.index,Z=1;if(T.wireframe===!0){if(H=X.getWireframeAttribute(M),H===void 0)return;Z=2}let ne=M.drawRange,ee=M.attributes.position,Q=ne.start*Z,pe=(ne.start+ne.count)*Z;E!==null&&(Q=Math.max(Q,E.start*Z),pe=Math.min(pe,(E.start+E.count)*Z)),H!==null?(Q=Math.max(Q,0),pe=Math.min(pe,H.count)):ee!=null&&(Q=Math.max(Q,0),pe=Math.min(pe,ee.count));let ge=pe-Q;if(ge<0||ge===1/0)return;Ie.setup(C,T,O,M,H);let xe,Re=K;if(H!==null&&(xe=S.get(H),Re=me,Re.setIndex(xe)),C.isMesh)T.wireframe===!0?(Te.setLineWidth(T.wireframeLinewidth*jt()),Re.setMode(k.LINES)):Re.setMode(k.TRIANGLES);else if(C.isLine){let st=T.linewidth;st===void 0&&(st=1),Te.setLineWidth(st*jt()),C.isLineSegments?Re.setMode(k.LINES):C.isLineLoop?Re.setMode(k.LINE_LOOP):Re.setMode(k.LINE_STRIP)}else C.isPoints?Re.setMode(k.POINTS):C.isSprite&&Re.setMode(k.TRIANGLES);if(C.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Re.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let st=C._multiDrawStarts,fe=C._multiDrawCounts,lt=C._multiDrawCount,Me=H?S.get(H).bytesPerElement:1,Oe=$e.get(T).currentProgram.getUniforms();for(let Be=0;Be<lt;Be++)Oe.setValue(k,"_gl_DrawID",Be),Re.render(st[Be]/Me,fe[Be])}else if(C.isInstancedMesh)Re.renderInstances(Q,ge,C.count);else if(M.isInstancedBufferGeometry){let st=M._maxInstanceCount!==void 0?M._maxInstanceCount:1/0,fe=Math.min(M.instanceCount,st);Re.renderInstances(Q,ge,fe)}else Re.render(Q,ge)};function _e(c,g,M,T){V!==null&&c.isNodeMaterial&&V.setObject(T,c),kt===!0&&se.setState(c,M,!1),c.transparent===!0&&c.side===vn&&c.forceSinglePass===!1?(c.side=An,c.needsUpdate=!0,it(c,g,T),c.side=ki,c.needsUpdate=!0,it(c,g,T),c.side=vn):it(c,g,T)}this.compile=function(c,g,M=null){M===null&&(M=c),V!==null&&V.renderStart(c,g,M),R=ie.get(M),R.init(g),w.push(R),M.traverseVisible(function(C){C.isLight&&C.layers.test(g.layers)&&(R.pushLight(C),C.castShadow&&R.pushShadow(C))}),c!==M&&c.traverseVisible(function(C){C.isLight&&C.layers.test(g.layers)&&(R.pushLight(C),C.castShadow&&R.pushShadow(C))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),ln=this.localClippingEnabled,kt=se.init(this.clippingPlanes,ln),kt===!0&&se.setGlobalState(this.clippingPlanes,g),V!==null&&we.render(R.state.shadowsArray,M,g);let T=new Set;return c.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let E=C.material;if(E)if(Array.isArray(E))for(let W=0;W<E.length;W++){let O=E[W];_e(O,M,g,C),T.add(O)}else _e(E,M,g,C),T.add(E)}),R=w.pop(),V!==null&&V.renderEnd(),T},this.compileAsync=function(c,g,M=null){let T=this.compile(c,g,M);return new Promise(C=>{function E(){if(T.forEach(function(W){let H=$e.get(W).currentProgram;(H===void 0||H.isReady())&&T.delete(W)}),T.size===0){C(c);return}setTimeout(E,10)}Nt.get("KHR_parallel_shader_compile")!==null?E():setTimeout(E,10)})};let Se=null;function qe(c){Se&&Se(c)}function He(){dt.stop()}function Ye(){dt.start()}let dt=new wu;dt.setAnimationLoop(qe),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(c){Se=c,de.setAnimationLoop(c),c===null?dt.stop():dt.start()},de.addEventListener("sessionstart",He),de.addEventListener("sessionend",Ye),this.render=function(c,g){if(g!==void 0&&g.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(c,g);let M=de.enabled===!0&&de.isPresenting===!0,T=B!==null&&(ae===null||M)&&B.begin(U,ae);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(g),g=de.getCamera()),c.isScene===!0&&c.onBeforeRender(U,c,g,ae),R=ie.get(c,w.length),R.init(g),R.state.textureUnits=ht.getTextureUnits(),w.push(R),Ot.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?Rt.setFromArrayCamera(g):mt.setFromProjectionMatrix(Ot,On,g.reversedDepth),ln=this.localClippingEnabled,kt=se.init(this.clippingPlanes,ln),D=Ae.get(c,v.length),D.init(),v.push(D),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let W=U.xr.getDepthSensingMesh();W!==null&&xt(W,g,-1/0,U.sortObjects)}xt(c,g,0,U.sortObjects),D.finish(),V!==null&&V.updateLights(R.state.lightsArray),U.sortObjects===!0&&D.sort(je,Dt),Qt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Qt&&Fe.addToRenderList(D,c),this.info.autoReset===!0&&this.info.reset(),kt===!0&&se.beginShadows();let C=R.state.shadowsArray;if(we.render(C,c,g),kt===!0&&se.endShadows(),(T&&B.hasRenderPass())===!1){let W=D.opaque,O=D.transmissive;if(R.setupLights(),g.isArrayCamera){let H=g.cameras;if(O.length>0)for(let Z=0,ne=H.length;Z<ne;Z++){let ee=H[Z];Ce(W,O,c,ee)}Qt&&Fe.render(c);for(let Z=0,ne=H.length;Z<ne;Z++){let ee=H[Z];ut(D,c,ee,ee.viewport)}}else O.length>0&&Ce(W,O,c,g),Qt&&Fe.render(c),ut(D,c,g)}ae!==null&&J===0&&(ht.updateMultisampleRenderTarget(ae),ht.updateRenderTargetMipmap(ae)),T&&B.end(U),c.isScene===!0&&c.onAfterRender(U,c,g),Ie.resetDefaultState(),Y=-1,he=null,w.pop(),w.length>0?(R=w[w.length-1],ht.setTextureUnits(R.state.textureUnits),kt===!0&&se.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,V!==null&&V.renderEnd()};function xt(c,g,M,T){if(c.visible===!1)return;if(c.layers.test(g.layers)){if(c.isGroup)M=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(g);else if(c.isLight)R.pushLight(c),c.castShadow&&R.pushShadow(c);else if(c.isSprite){let W=g.isArrayCamera?Rt:mt;if(!c.frustumCulled||c.intersectsFrustum(W)){T&&Jt.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Ot);let O=ue.update(c),H=c.material;H.visible&&D.push(c,O,H,M,Jt.z,null,g)}}else if(c.isMesh||c.isLine||c.isPoints){let W=g.isArrayCamera?Rt:mt;if(!c.frustumCulled||c.intersectsFrustum(W)){let O=ue.update(c),H=c.material;if(T&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),Jt.copy(c.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Jt.copy(O.boundingSphere.center)),Jt.applyMatrix4(c.matrixWorld).applyMatrix4(Ot)),Array.isArray(H)){let Z=O.groups;for(let ne=0,ee=Z.length;ne<ee;ne++){let Q=Z[ne],pe=H[Q.materialIndex];pe&&pe.visible&&D.push(c,O,pe,M,Jt.z,Q,g)}}else H.visible&&D.push(c,O,H,M,Jt.z,null,g)}}}let E=c.children;for(let W=0,O=E.length;W<O;W++)xt(E[W],g,M,T)}function ut(c,g,M,T){let{opaque:C,transmissive:E,transparent:W}=c;R.setupLightsView(M),kt===!0&&se.setGlobalState(U.clippingPlanes,M),T&&Te.viewport(Ue.copy(T)),C.length>0&&nt(C,g,M),E.length>0&&nt(E,g,M),W.length>0&&nt(W,g,M),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ce(c,g,M,T){if((M.isScene===!0?M.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[T.id]===void 0){let Q=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[T.id]=new tn(1,1,{generateMipmaps:!0,type:Q?Zt:Cn,minFilter:Gi,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let E=R.state.transmissionRenderTarget[T.id],W=T.viewport||Ue;E.setSize(W.z*U.transmissionResolutionScale,W.w*U.transmissionResolutionScale);let O=U.getRenderTarget(),H=U.getActiveCubeFace(),Z=U.getActiveMipmapLevel();U.setRenderTarget(E),U.getClearColor(le),Ee=U.getClearAlpha(),Ee<1&&U.setClearColor(16777215,.5),U.clear(),Qt&&Fe.render(M);let ne=U.toneMapping;U.toneMapping=oi;let ee=T.viewport;if(T.viewport!==void 0&&(T.viewport=void 0),R.setupLightsView(T),kt===!0&&se.setGlobalState(U.clippingPlanes,T),nt(c,M,T),ht.updateMultisampleRenderTarget(E),ht.updateRenderTargetMipmap(E),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let pe=0,ge=g.length;pe<ge;pe++){let xe=g[pe],{object:Re,geometry:st,material:fe,group:lt}=xe;if(fe.side===vn&&Re.layers.test(T.layers)){let Me=fe.side;fe.side=An,fe.needsUpdate=!0,Qe(Re,M,T,st,fe,lt),fe.side=Me,fe.needsUpdate=!0,Q=!0}}Q===!0&&(ht.updateMultisampleRenderTarget(E),ht.updateRenderTargetMipmap(E))}U.setRenderTarget(O,H,Z),U.setClearColor(le,Ee),ee!==void 0&&(T.viewport=ee),U.toneMapping=ne}function nt(c,g,M){let T=g.isScene===!0?g.overrideMaterial:null;for(let C=0,E=c.length;C<E;C++){let W=c[C],{object:O,geometry:H,group:Z}=W,ne=W.material;ne.allowOverride===!0&&T!==null&&(ne=T),O.layers.test(M.layers)&&Qe(O,g,M,H,ne,Z)}}function Qe(c,g,M,T,C,E){V!==null&&C.isNodeMaterial&&V.setObject(c,C),c.onBeforeRender(U,g,M,T,C,E),c.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),C.onBeforeRender(U,g,M,T,c,E),C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,U.renderBufferDirect(M,g,T,C,c,E),C.side=ki,C.needsUpdate=!0,U.renderBufferDirect(M,g,T,C,c,E),C.side=vn):U.renderBufferDirect(M,g,T,C,c,E),c.onAfterRender(U,g,M,T,C,E)}function Je(c){let g=0;for(let M of c)M.texture!==null&&g++;return g}function it(c,g,M){g.isScene!==!0&&(g=cn);let T=$e.get(c),C=R.state.lights,E=R.state.shadowsArray,W=C.state.version,O=ce.getParameters(c,C.state,E,g,M,R.state.lightProbeGridArray),H=ce.getProgramCacheKey(O),Z=T.programs;T.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?g.environment:null,T.fog=g.fog;let ne=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;T.envMap=P.get(c.envMap||T.environment,ne),T.envMapRotation=T.environment!==null&&c.envMap===null?g.environmentRotation:c.envMapRotation,Z===void 0&&(c.addEventListener("dispose",$),Z=new Map,T.programs=Z,T.programVariants=new Map);let ee=Z.get(H);if(ee!==void 0){if(T.currentProgram===ee&&T.lightsStateVersion===W)return an(c,O),ee}else O.uniforms=ce.getUniforms(c),V!==null&&c.isNodeMaterial&&V.build(c,M,O),c.onBeforeCompile(O,U),ee=ce.acquireProgram(O,H),Z.set(H,ee),T.uniforms=O.uniforms;let Q=T.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Q.clippingPlanes=se.uniform),an(c,O),T.needsLights=Tt(c),T.lightsStateVersion=W,T.needsLights&&(Q.ambientLightColor.value=C.state.ambient,Q.sunLights.value=C.state.sun,Q.sunLightShadows.value=C.state.sunShadow,Q.directionalLights.value=C.state.directional,Q.directionalLightShadows.value=C.state.directionalShadow,Q.spotLights.value=C.state.spot,Q.spotLightShadows.value=C.state.spotShadow,Q.rectAreaLights.value=C.state.rectArea,Q.ltc_1.value=C.state.rectAreaLTC1,Q.ltc_2.value=C.state.rectAreaLTC2,Q.pointLights.value=C.state.point,Q.pointLightShadows.value=C.state.pointShadow,Q.hemisphereLights.value=C.state.hemi,Q.sunShadowMatrix.value=C.state.sunShadowMatrix,Q.sunShadowCascade.value=C.state.sunShadowCascade,Q.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Q.spotLightMatrix.value=C.state.spotLightMatrix,Q.spotLightMap.value=C.state.spotLightMap,Q.pointShadowMatrix.value=C.state.pointShadowMatrix),T.numLightProbeGrids=Je(R.state.lightProbeGridArray),T.currentProgram=ee,T.uniformsList=null,ee}function pt(c,g,M,T,C){let E=$e.get(c),W=E.currentProgram.id+","+T+","+C,O=E.programVariants.get(W);return O===void 0?(O=it(c,g,M),E.programVariants.set(W,O)):(E.currentProgram=O,E.uniformsList=null,E.outputColorSpace=T,E.toneMapping=C),O}function Vt(c){if(c.uniformsList===null){let g=c.currentProgram.getUniforms();c.uniformsList=ks.seqWithValue(g.seq,c.uniforms)}return c.uniformsList}function an(c,g){let M=$e.get(c);M.outputColorSpace=g.outputColorSpace,M.batching=g.batching,M.batchingColor=g.batchingColor,M.instancing=g.instancing,M.instancingColor=g.instancingColor,M.instancingMorph=g.instancingMorph,M.skinning=g.skinning,M.morphTargets=g.morphTargets,M.morphNormals=g.morphNormals,M.morphColors=g.morphColors,M.morphTargetsCount=g.morphTargetsCount,M.numClippingPlanes=g.numClippingPlanes,M.numIntersection=g.numClipIntersection,M.vertexAlphas=g.vertexAlphas,M.vertexTangents=g.vertexTangents,M.toneMapping=g.toneMapping}function mn(c,g,M,T,C){g.isScene!==!0&&(g=cn),ht.resetTextureUnits();let E=g.fog,W=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?g.environment:null,O=ae===null?U.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:At.workingColorSpace,H=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,Z=P.get(T.envMap||W,H),ne=T.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,ee=!!M.attributes.tangent&&(!!T.normalMap||T.anisotropy>0),Q=!!M.morphAttributes.position,pe=!!M.morphAttributes.normal,ge=!!M.morphAttributes.color,xe=oi;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xe=U.toneMapping);let Re=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,st=Re!==void 0?Re.length:0,fe=$e.get(T),lt=R.state.lights;if(kt===!0&&(ln===!0||c!==he)){let ot=c===he&&T.id===Y;se.setState(T,c,ot)}let Me=!1,Oe=!1;T.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==lt.state.version||C.isBatchedMesh&&fe.batching===!1||!C.isBatchedMesh&&fe.batching===!0||C.isBatchedMesh&&fe.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&fe.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&fe.instancing===!1||!C.isInstancedMesh&&fe.instancing===!0||C.isSkinnedMesh&&fe.skinning===!1||!C.isSkinnedMesh&&fe.skinning===!0||C.isInstancedMesh&&fe.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&fe.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&fe.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&fe.instancingMorph===!1&&C.morphTexture!==null||fe.envMap!==Z||T.fog===!0&&fe.fog!==E||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==se.numPlanes||fe.numIntersection!==se.numIntersection)||fe.vertexAlphas!==ne||fe.vertexTangents!==ee||fe.morphTargets!==Q||fe.morphNormals!==pe||fe.morphColors!==ge||fe.morphTargetsCount!==st||fe.numLightProbeGrids!==Je(R.state.lightProbeGridArray)?Me=!0:(fe.outputColorSpace!==O||fe.toneMapping!==xe)&&(Oe=!0):(Me=!0,fe.__version=T.version);let Be=fe.currentProgram;(Me===!0||Oe===!0)&&(Be=Oe===!0?pt(T,g,C,O,xe):it(T,g,C),V&&T.isNodeMaterial&&V.onUpdateProgram(T,Be,fe));let Pt=!1,Mt=!1,at=!1,We=Be.getUniforms(),wt=fe.uniforms;if(Te.useProgram(Be.program)&&(Pt=!0,Mt=!0,at=!0),T.id!==Y&&(Y=T.id,Mt=!0),Pt||he!==c){Te.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),We.setValue(k,"projectionMatrix",c.projectionMatrix),We.setValue(k,"viewMatrix",c.matrixWorldInverse);let Bt=We.map.cameraPosition;Bt!==void 0&&Bt.setValue(k,sn.setFromMatrixPosition(c.matrixWorld)),Ut.logarithmicDepthBuffer&&We.setValue(k,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(T.isMeshPhongMaterial||T.isMeshToonMaterial||T.isMeshLambertMaterial||T.isMeshBasicMaterial||T.isMeshStandardMaterial||T.isShaderMaterial)&&We.setValue(k,"isOrthographic",c.isOrthographicCamera===!0),he!==c&&(he=c,Mt=!0,at=!0)}if(fe.needsLights&&(lt.state.sunShadowMap.length>0&&We.setValue(k,"sunShadowMap",lt.state.sunShadowMap,ht),lt.state.directionalShadowMap.length>0&&We.setValue(k,"directionalShadowMap",lt.state.directionalShadowMap,ht),lt.state.spotShadowMap.length>0&&We.setValue(k,"spotShadowMap",lt.state.spotShadowMap,ht),lt.state.pointShadowMap.length>0&&We.setValue(k,"pointShadowMap",lt.state.pointShadowMap,ht)),C.isSkinnedMesh){We.setOptional(k,C,"bindMatrix"),We.setOptional(k,C,"bindMatrixInverse");let ot=C.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),We.setValue(k,"boneTexture",ot.boneTexture,ht))}C.isBatchedMesh&&(We.setOptional(k,C,"batchingTexture"),We.setValue(k,"batchingTexture",C._matricesTexture,ht),We.setOptional(k,C,"batchingIdTexture"),We.setValue(k,"batchingIdTexture",C._indirectTexture,ht),We.setOptional(k,C,"batchingColorTexture"),C._colorsTexture!==null&&We.setValue(k,"batchingColorTexture",C._colorsTexture,ht));let Xt=M.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&N.update(C,M,Be),(Mt||fe.receiveShadow!==C.receiveShadow)&&(fe.receiveShadow=C.receiveShadow,We.setValue(k,"receiveShadow",C.receiveShadow)),(T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial)&&T.envMap===null&&g.environment!==null&&(wt.envMapIntensity.value=g.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=O0()),Mt){if(We.setValue(k,"toneMappingExposure",U.toneMappingExposure),fe.needsLights&&tt(wt,at),E&&T.fog===!0&&be.refreshFogUniforms(wt,E),be.refreshMaterialUniforms(wt,T,ve,Ve,R.state.transmissionRenderTarget[c.id]),fe.needsLights&&fe.numLightProbeGrids>0){let ot=I,Bt=0;for(let gn of R.state.lightProbeGridArray)gn.texture!==null&&(ot.textures[Bt]=gn.texture,ot.min[Bt]=gn.boundingBox.min,ot.max[Bt]=gn.boundingBox.max,ot.resolution[Bt]=gn.resolution,ot.intensity[Bt]=gn.intensity,Bt++);for(let gn in ot)ot[gn].length=Bt;wt.probesSH.value=ot.textures,wt.probesMin.value=ot.min,wt.probesMax.value=ot.max,wt.probesResolution.value=ot.resolution,wt.probesIntensity.value=ot.intensity}ks.upload(k,Vt(fe),wt,ht)}if(T.isShaderMaterial&&T.uniformsNeedUpdate===!0&&(ks.upload(k,Vt(fe),wt,ht),T.uniformsNeedUpdate=!1),T.isSpriteMaterial&&We.setValue(k,"center",C.center),We.setValue(k,"modelViewMatrix",C.modelViewMatrix),We.setValue(k,"normalMatrix",C.normalMatrix),We.setValue(k,"modelMatrix",C.matrixWorld),T.uniformsGroups!==void 0){let ot=T.uniformsGroups;for(let Bt=0,gn=ot.length;Bt<gn;Bt++){let Ci=ot[Bt];Ne.update(Ci,Be),Ne.bind(Ci,Be)}}return Be}function tt(c,g){c.ambientLightColor.needsUpdate=g,c.sunLights.needsUpdate=g,c.sunLightShadows.needsUpdate=g,c.directionalLights.needsUpdate=g,c.directionalLightShadows.needsUpdate=g,c.pointLights.needsUpdate=g,c.pointLightShadows.needsUpdate=g,c.spotLights.needsUpdate=g,c.spotLightShadows.needsUpdate=g,c.rectAreaLights.needsUpdate=g,c.hemisphereLights.needsUpdate=g}function Tt(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(c,g,M){let T=$e.get(c);T.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,T.__autoAllocateDepthBuffer===!1&&(T.__useRenderToTexture=!1),$e.get(c.texture).__webglTexture=g,$e.get(c.depthTexture).__webglTexture=T.__autoAllocateDepthBuffer?void 0:M,T.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,g){let M=$e.get(c);M.__webglFramebuffer=g,M.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(c,g=0,M=0){ae=c,oe=g,J=M;let T=null,C=!1,E=!1;if(c){let O=$e.get(c);if(O.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(k.FRAMEBUFFER,O.__webglFramebuffer),Ue.copy(c.viewport),Pe.copy(c.scissor),rt=c.scissorTest,Te.viewport(Ue),Te.scissor(Pe),Te.setScissorTest(rt),Y=-1;return}else if(O.__webglFramebuffer===void 0)ht.setupRenderTarget(c);else if(O.__hasExternalTextures)ht.rebindTextures(c,$e.get(c.texture).__webglTexture,$e.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){let ne=c.depthTexture;if(O.__boundDepthTexture!==ne){if(ne!==null&&$e.has(ne)&&(c.width!==ne.image.width||c.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(c)}}let H=c.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(E=!0);let Z=$e.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Z[g])?T=Z[g][M]:T=Z[g],C=!0):c.samples>0&&ht.useMultisampledRTT(c)===!1?T=$e.get(c).__webglMultisampledFramebuffer:Array.isArray(Z)?T=Z[M]:T=Z,Ue.copy(c.viewport),Pe.copy(c.scissor),rt=c.scissorTest}else Ue.copy(Ke).multiplyScalar(ve).round(),Pe.copy(Et).multiplyScalar(ve).round(),rt=Ct;if(M!==0&&(T=z),Te.bindFramebuffer(k.FRAMEBUFFER,T)&&Te.drawBuffers(c,T),Te.viewport(Ue),Te.scissor(Pe),Te.setScissorTest(rt),C){let O=$e.get(c.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+g,O.__webglTexture,M)}else if(E){let O=g;for(let H=0;H<c.textures.length;H++){let Z=$e.get(c.textures[H]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+H,Z.__webglTexture,M,O)}}else if(c!==null&&M!==0){let O=$e.get(c.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,O.__webglTexture,M)}Y=-1};function u(c){let g=$e.get(c);return(g.__readFormat!==c.format||g.__readType!==c.type)&&(g.__readFormat=c.format,g.__readType=c.type,g.__formatReadable=Ut.textureFormatReadable(c.format),g.__typeReadable=Ut.textureTypeReadable(c.type)),g}this.readRenderTargetPixels=function(c,g,M,T,C,E,W,O=0){if(!(c&&c.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=$e.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&W!==void 0&&(H=H[W]),Array.isArray(H)&&(H=H[0]),H){let Z=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,H);try{let ne=c.textures[O],ee=ne.format,Q=ne.type;c.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+O);let pe=u(ne);if(pe.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=c.width-T&&M>=0&&M<=c.height-C&&k.readPixels(g,M,T,C,ye.convert(ee),ye.convert(Q),E)}finally{Te.bindFramebuffer(k.READ_FRAMEBUFFER,Z)}}},this.readRenderTargetPixelsAsync=async function(c,g,M,T,C,E,W,O=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=$e.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&W!==void 0&&(H=H[W]),Array.isArray(H)&&(H=H[0]),H)if(g>=0&&g<=c.width-T&&M>=0&&M<=c.height-C){let Z=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,H);let ne=c.textures[O],ee=ne.format,Q=ne.type;c.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+O);let pe=u(ne);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.bufferData(k.PIXEL_PACK_BUFFER,E.byteLength,k.STREAM_READ),k.readPixels(g,M,T,C,ye.convert(ee),ye.convert(Q),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(k.READ_FRAMEBUFFER,Z);let xe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Qh(k,xe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,E),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ge),k.deleteSync(xe),E}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,g=null,M=0){let T=Math.pow(2,-M),C=Math.floor(c.image.width*T),E=Math.floor(c.image.height*T),W=g!==null?g.x:0,O=g!==null?g.y:0;ht.setTexture2D(c,0),Te.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,M,0,0,W,O,C,E),Te.unbindTexture()},this.copyTextureToTexture=function(c,g,M=null,T=null,C=0,E=0){let W,O,H,Z,ne,ee,Q,pe,ge,xe=c.isCompressedTexture?c.mipmaps[E]:c.image;if(M!==null)W=M.max.x-M.min.x,O=M.max.y-M.min.y,H=M.isBox3?M.max.z-M.min.z:1,Z=M.min.x,ne=M.min.y,ee=M.isBox3?M.min.z:0;else{let We=Math.pow(2,-C);W=Math.floor(c.width*We),O=Math.floor(c.height*We),c.isDataArrayTexture?H=xe.depth:c.isData3DTexture?H=Math.floor(xe.depth*We):H=1,Z=0,ne=0,ee=0}T!==null?(Q=T.x,pe=T.y,ge=T.z):(Q=0,pe=0,ge=0);let Re=ye.convert(g.format),st=ye.convert(g.type),fe;g.isData3DTexture?(ht.setTexture3D(g,0),fe=k.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(ht.setTexture2DArray(g,0),fe=k.TEXTURE_2D_ARRAY):(ht.setTexture2D(g,0),fe=k.TEXTURE_2D),Te.activeTexture(k.TEXTURE0),Te.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,g.flipY),Te.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),Te.pixelStorei(k.UNPACK_ALIGNMENT,g.unpackAlignment);let lt=Te.getParameter(k.UNPACK_ROW_LENGTH),Me=Te.getParameter(k.UNPACK_IMAGE_HEIGHT),Oe=Te.getParameter(k.UNPACK_SKIP_PIXELS),Be=Te.getParameter(k.UNPACK_SKIP_ROWS),Pt=Te.getParameter(k.UNPACK_SKIP_IMAGES);Te.pixelStorei(k.UNPACK_ROW_LENGTH,xe.width),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe.height),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Z),Te.pixelStorei(k.UNPACK_SKIP_ROWS,ne),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,ee);let Mt=c.isDataArrayTexture||c.isData3DTexture,at=g.isDataArrayTexture||g.isData3DTexture;if(c.isDepthTexture){let We=$e.get(c),wt=$e.get(g),Xt=$e.get(We.__renderTarget),ot=$e.get(wt.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Bt=0;Bt<H;Bt++)Mt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(c).__webglTexture,C,ee+Bt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(g).__webglTexture,E,ge+Bt)),k.blitFramebuffer(Z,ne,Z+W,ne+O,Q,pe,Q+W,pe+O,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(C!==0||c.isRenderTargetTexture||$e.has(c)){let We=$e.get(c),wt=$e.get(g);Te.bindFramebuffer(k.READ_FRAMEBUFFER,q),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,j);for(let Xt=0;Xt<H;Xt++)Mt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,C,ee+Xt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,C),at?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.__webglTexture,E,ge+Xt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,E),C!==0?k.blitFramebuffer(Z,ne,Z+W,ne+O,Q,pe,Q+W,pe+O,k.COLOR_BUFFER_BIT,k.NEAREST):at?k.copyTexSubImage3D(fe,E,Q,pe,ge+Xt,Z,ne,W,O):k.copyTexSubImage2D(fe,E,Q,pe,Z,ne,W,O);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else at?c.isDataTexture||c.isData3DTexture?k.texSubImage3D(fe,E,Q,pe,ge,W,O,H,Re,st,xe.data):g.isCompressedArrayTexture?k.compressedTexSubImage3D(fe,E,Q,pe,ge,xe.width,xe.height,H,Re,xe.data):k.texSubImage3D(fe,E,Q,pe,ge,W,O,H,Re,st,xe):c.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,E,Q,pe,W,O,Re,st,xe.data):c.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,E,Q,pe,xe.width,xe.height,Re,xe.data):k.texSubImage2D(k.TEXTURE_2D,E,Q,pe,W,O,Re,st,xe);Te.pixelStorei(k.UNPACK_ROW_LENGTH,lt),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),Te.pixelStorei(k.UNPACK_SKIP_ROWS,Be),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Pt),E===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&k.generateMipmap(fe),Te.unbindTexture()},this.initRenderTarget=function(c){$e.get(c).__webglFramebuffer===void 0&&ht.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?ht.setTextureCube(c,0):c.isData3DTexture?ht.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?ht.setTexture2DArray(c,0):ht.setTexture2D(c,0),Te.unbindTexture()},this.resetState=function(){oe=0,J=0,ae=null,Te.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Vn=Uint8Array,Ws=Uint16Array,B0=Int32Array,Uu=new Vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fu=new Vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),z0=new Vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ou=function(i,e){for(var t=new Ws(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new B0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Bu=Ou(Uu,2),zu=Bu.b,k0=Bu.r;zu[28]=258,k0[258]=28;var ku=Ou(Fu,0),H0=ku.b,uy=ku.r,Dc=new Ws(32768);for(Ft=0;Ft<32768;++Ft)Ai=(Ft&43690)>>1|(Ft&21845)<<1,Ai=(Ai&52428)>>2|(Ai&13107)<<2,Ai=(Ai&61680)>>4|(Ai&3855)<<4,Dc[Ft]=((Ai&65280)>>8|(Ai&255)<<8)>>1;var Ai,Ft,kr=(function(i,e,t){for(var n=i.length,s=0,r=new Ws(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ws(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ws(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],d=e-i[s],p=a[i[s]-1]++<<d,f=p|(1<<d)-1;p<=f;++p)o[Dc[p]>>l]=h}else for(o=new Ws(n),s=0;s<n;++s)i[s]&&(o[s]=Dc[a[i[s]-1]++]>>15-i[s]);return o}),Hr=new Vn(288);for(Ft=0;Ft<144;++Ft)Hr[Ft]=8;var Ft;for(Ft=144;Ft<256;++Ft)Hr[Ft]=9;var Ft;for(Ft=256;Ft<280;++Ft)Hr[Ft]=7;var Ft;for(Ft=280;Ft<288;++Ft)Hr[Ft]=8;var Ft,Hu=new Vn(32);for(Ft=0;Ft<32;++Ft)Hu[Ft]=5;var Ft;var G0=kr(Hr,9,1);var V0=kr(Hu,5,1),Pc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Qn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Lc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},W0=function(i){return(i+7)/8|0},X0=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Vn(i.subarray(e,t))};var q0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(i,e,t){var n=new Error(e||q0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,jn),!t)throw n;return n},Y0=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,h=o||l!=2,d=e.f||0,p=e.p||0,f=e.b||0,m=e.l,y=e.d,b=e.m,x=e.n;if(!s||d&&!m)return o?new Vn(0):t.subarray(0,e.b||0);o&&(t=new Vn(s*3));var _=function(Ke){var Et=t.length;if(Ke>Et){var Ct=new Vn(Math.max(Et*2,Ke));Ct.set(t),t=Ct}};do{if(!m){d=Qn(i,p,1);var A=Qn(i,p+1,3);if(p+=3,A)if(A==1)m=G0,y=V0,b=9,x=5;else if(A==2){var R=Qn(i,p,31)+257,v=Qn(i,p+10,15)+4,w=R+Qn(i,p+5,31)+1;p+=14;for(var B=new Vn(w),U=new Vn(19),G=0;G<v;++G)U[z0[G]]=Qn(i,p+G*3,7);p+=v*3;for(var V=Pc(U),z=(1<<V)-1,q=kr(U,V,1),G=0;G<w;){var j=q[Qn(i,p,z)];p+=j&15;var L=j>>4;if(L<16)B[G++]=L;else{var oe=0,J=0;for(L==16?(J=3+Qn(i,p,3),p+=2,oe=B[G-1]):L==17?(J=3+Qn(i,p,7),p+=3):L==18&&(J=11+Qn(i,p,127),p+=7);J--;)B[G++]=oe}}var ae=B.subarray(0,R),Y=B.subarray(R);b=Pc(ae),x=Pc(Y),m=kr(ae,b,1),y=kr(Y,x,1)}else jn(1);else{var L=W0(p)+4,I=i[L-4]|i[L-3]<<8,D=L+I;if(D>s){l&&jn(0);break}h&&_(f+I),t.set(i.subarray(L,Math.min(D,L+t.length-f)),f),e.b=f+=I,e.p=p=D*8,e.f=d;continue}if(p>a){l&&jn(0);break}}h&&_(f+131072);for(var he=(1<<b)-1,Ue=(1<<x)-1,Pe=p;;Pe=p){var oe=m[Lc(i,p)&he],rt=oe>>4;if(p+=oe&15,p>a){l&&jn(0);break}if(oe||jn(2),rt<256)t[f++]=rt;else if(rt==256){Pe=p,m=null;break}else{var le=rt-254;if(rt>264){var G=rt-257,Ee=Uu[G];le=Qn(i,p,(1<<Ee)-1)+zu[G],p+=Ee}var ke=y[Lc(i,p)&Ue],Ve=ke>>4;ke||jn(3),p+=ke&15;var Y=H0[Ve];if(Ve>3){var Ee=Fu[Ve];Y+=Lc(i,p)&(1<<Ee)-1,p+=Ee}if(p>a){l&&jn(0);break}h&&_(f+131072);var ve=f+le;if(f<Y){var je=r-Y,Dt=Math.min(Y,ve);for(je+f<0&&jn(3);f<Dt;++f)t[f]=n[je+f]}for(;f<ve;++f)t[f]=t[f-Y]}}e.l=m,e.p=Pe,e.b=f,e.f=d,m&&(d=1,e.m=b,e.d=y,e.n=x)}while(!d&&(h||f<t.length));return f!=t.length&&o?X0(t,0,f):t.subarray(0,f)};var Z0=new Vn(0);var J0=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&jn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&jn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Xs(i,e){return Y0(i.subarray(J0(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var $0=typeof TextDecoder<"u"&&new TextDecoder,K0=0;try{$0.decode(Z0,{stream:!0}),K0=1}catch{}var il=class extends Tr{constructor(e){super(e),this.type=Zt,this.outputFormat=fn,this.part=0}parse(e){let B=Math.pow(2.7182818,2.2),U=null,G=null;function V(u,c){let g=0;for(let T=0;T<65536;++T)(T==0||u[T>>3]&1<<(T&7))&&(c[g++]=T);let M=g-1;for(;g<65536;)c[g++]=0;return M}function z(u){for(let c=0;c<16384;c++)u[c]={},u[c].len=0,u[c].lit=0,u[c].p=null}let q={l:0,c:0,lc:0};function j(u,c,g,M,T){for(;g<u;)c=c<<8|we(M,T),g+=8;g-=u,q.l=c>>g&(1<<u)-1,q.c=c,q.lc=g}let oe=new Array(59);function J(u){for(let g=0;g<=58;++g)oe[g]=0;for(let g=0;g<65537;++g)oe[u[g]]+=1;let c=0;for(let g=58;g>0;--g){let M=c+oe[g]>>1;oe[g]=c,c=M}for(let g=0;g<65537;++g){let M=u[g];M>0&&(u[g]=M|oe[M]++<<6)}}function ae(u,c,g,M,T,C){let E=c,W=0,O=0;for(;M<=T;M++){if(E.value-c.value>g)return!1;j(6,W,O,u,E);let H=q.l;if(W=q.c,O=q.lc,C[M]=H,H==63){if(E.value-c.value>g)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");j(8,W,O,u,E);let Z=q.l+6;if(W=q.c,O=q.lc,M+Z>T+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Z--;)C[M++]=0;M--}else if(H>=59){let Z=H-59+2;if(M+Z>T+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Z--;)C[M++]=0;M--}}J(C)}function Y(u){return u&63}function he(u){return u>>6}function Ue(u,c,g,M){for(;c<=g;c++){let T=he(u[c]),C=Y(u[c]);if(T>>C)throw new Error("THREE.EXRLoader: Invalid table entry");if(C>14){let E=M[T>>C-14];if(E.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(E.lit++,E.p){let W=E.p;E.p=new Array(E.lit);for(let O=0;O<E.lit-1;++O)E.p[O]=W[O]}else E.p=new Array(1);E.p[E.lit-1]=c}else if(C){let E=0;for(let W=1<<14-C;W>0;W--){let O=M[(T<<14-C)+E];if(O.len||O.p)throw new Error("THREE.EXRLoader: Invalid table entry");O.len=C,O.lit=c,E++}}}return!0}let Pe={c:0,lc:0};function rt(u,c,g,M){u=u<<8|we(g,M),c+=8,Pe.c=u,Pe.lc=c}let le={c:0,lc:0};function Ee(u,c,g,M,T,C,E,W,O){if(u==c){M<8&&(rt(g,M,T,C),g=Pe.c,M=Pe.lc),M-=8;let H=g>>M;if(H=new Uint8Array([H])[0],W.value+H>O)return!1;let Z=E[W.value-1];for(;H-- >0;)E[W.value++]=Z}else if(W.value<O)E[W.value++]=u;else return!1;le.c=g,le.lc=M}function ke(u){return u&65535}function Ve(u){let c=ke(u);return c>32767?c-65536:c}let ve={a:0,b:0};function je(u,c){let g=Ve(u),T=Ve(c),C=g+(T&1)+(T>>1),E=C,W=C-T;ve.a=E,ve.b=W}function Dt(u,c){let g=ke(u),M=ke(c),T=g-(M>>1)&65535,C=M+T-32768&65535;ve.a=C,ve.b=T}function Ke(u,c,g,M,T,C,E){let W=E<16384,O=g>T?T:g,H=1,Z,ne;for(;H<=O;)H<<=1;for(H>>=1,Z=H,H>>=1;H>=1;){ne=0;let ee=ne+C*(T-Z),Q=C*H,pe=C*Z,ge=M*H,xe=M*Z,Re,st,fe,lt;for(;ne<=ee;ne+=pe){let Me=ne,Oe=ne+M*(g-Z);for(;Me<=Oe;Me+=xe){let Be=Me+ge,Pt=Me+Q,Mt=Pt+ge;W?(je(u[Me+c],u[Pt+c]),Re=ve.a,fe=ve.b,je(u[Be+c],u[Mt+c]),st=ve.a,lt=ve.b,je(Re,st),u[Me+c]=ve.a,u[Be+c]=ve.b,je(fe,lt),u[Pt+c]=ve.a,u[Mt+c]=ve.b):(Dt(u[Me+c],u[Pt+c]),Re=ve.a,fe=ve.b,Dt(u[Be+c],u[Mt+c]),st=ve.a,lt=ve.b,Dt(Re,st),u[Me+c]=ve.a,u[Be+c]=ve.b,Dt(fe,lt),u[Pt+c]=ve.a,u[Mt+c]=ve.b)}if(g&H){let Be=Me+Q;W?je(u[Me+c],u[Be+c]):Dt(u[Me+c],u[Be+c]),Re=ve.a,u[Be+c]=ve.b,u[Me+c]=Re}}if(T&H){let Me=ne,Oe=ne+M*(g-Z);for(;Me<=Oe;Me+=xe){let Be=Me+ge;W?je(u[Me+c],u[Be+c]):Dt(u[Me+c],u[Be+c]),Re=ve.a,u[Be+c]=ve.b,u[Me+c]=Re}}Z=H,H>>=1}return ne}function Et(u,c,g,M,T,C,E,W,O){let H=0,Z=0,ne=E,ee=Math.trunc(M.value+(T+7)/8);for(;M.value<ee;)for(rt(H,Z,g,M),H=Pe.c,Z=Pe.lc;Z>=14;){let pe=H>>Z-14&16383,ge=c[pe];if(ge.len)Z-=ge.len,Ee(ge.lit,C,H,Z,g,M,W,O,ne),H=le.c,Z=le.lc;else{if(!ge.p)throw new Error("THREE.EXRLoader: hufDecode issues");let xe;for(xe=0;xe<ge.lit;xe++){let Re=Y(u[ge.p[xe]]);for(;Z<Re&&M.value<ee;)rt(H,Z,g,M),H=Pe.c,Z=Pe.lc;if(Z>=Re&&he(u[ge.p[xe]])==(H>>Z-Re&(1<<Re)-1)){Z-=Re,Ee(ge.p[xe],C,H,Z,g,M,W,O,ne),H=le.c,Z=le.lc;break}}if(xe==ge.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let Q=8-T&7;for(H>>=Q,Z-=Q;Z>0;){let pe=c[H<<14-Z&16383];if(pe.len)Z-=pe.len,Ee(pe.lit,C,H,Z,g,M,W,O,ne),H=le.c,Z=le.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function Ct(u,c,g,M,T,C){let E={value:0},W=g.value,O=se(c,g),H=se(c,g);g.value+=4;let Z=se(c,g);if(g.value+=4,O<0||O>=65537||H<0||H>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let ne=new Array(65537),ee=new Array(16384);z(ee);let Q=M-(g.value-W);if(ae(u,g,Q,O,H,ne),Z>8*(M-(g.value-W)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");Ue(ne,O,H,ee),Et(ne,ee,u,g,Z,H,C,T,E)}function mt(u,c,g){for(let M=0;M<g;++M)c[M]=u[c[M]]}function Rt(u){for(let c=1;c<u.length;c++){let g=u[c-1]+u[c]-128;u[c]=g}}function kt(u,c){let g=0,M=Math.floor((u.length+1)/2),T=0,C=u.length-1;for(;!(T>C||(c[T++]=u[g++],T>C));)c[T++]=u[M++]}function ln(u){let c=u.byteLength,g=new Array,M=0,T=new DataView(u);for(;c>0;){let C=T.getInt8(M++);if(C<0){let E=-C;c-=E+1;for(let W=0;W<E;W++)g.push(T.getUint8(M++))}else{let E=C;c-=2;let W=T.getUint8(M++);for(let O=0;O<E+1;O++)g.push(W)}}return g}function Ot(u,c,g,M,T,C){let E=new DataView(C.buffer),W=g[u.idx[0]].width,O=g[u.idx[0]].height,H=3,Z=Math.floor(W/8),ne=Math.ceil(W/8),ee=Math.ceil(O/8),Q=W-(ne-1)*8,pe=O-(ee-1)*8,ge={value:0},xe=new Array(H),Re=new Array(H),st=new Array(H),fe=new Array(H),lt=new Array(H);for(let Oe=0;Oe<H;++Oe)lt[Oe]=c[u.idx[Oe]],xe[Oe]=Oe<1?0:xe[Oe-1]+ne*ee,Re[Oe]=new Float32Array(64),st[Oe]=new Uint16Array(64),fe[Oe]=new Uint16Array(ne*64);for(let Oe=0;Oe<ee;++Oe){let Be=8;Oe==ee-1&&(Be=pe);let Pt=8;for(let at=0;at<ne;++at){at==ne-1&&(Pt=Q);for(let We=0;We<H;++We)st[We].fill(0),st[We][0]=T[xe[We]++],Jt(ge,M,st[We]),cn(st[We],Re[We]),Qt(Re[We]);H==3&&jt(Re);for(let We=0;We<H;++We)Ut(Re[We],fe[We],at*64)}let Mt=0;for(let at=0;at<H;++at){let We=g[u.idx[at]].type;for(let wt=8*Oe;wt<8*Oe+Be;++wt){Mt=lt[at][wt];for(let Xt=0;Xt<Z;++Xt){let ot=Xt*64+(wt&7)*8;E.setUint16(Mt+0*We,fe[at][ot+0],!0),E.setUint16(Mt+2*We,fe[at][ot+1],!0),E.setUint16(Mt+4*We,fe[at][ot+2],!0),E.setUint16(Mt+6*We,fe[at][ot+3],!0),E.setUint16(Mt+8*We,fe[at][ot+4],!0),E.setUint16(Mt+10*We,fe[at][ot+5],!0),E.setUint16(Mt+12*We,fe[at][ot+6],!0),E.setUint16(Mt+14*We,fe[at][ot+7],!0),Mt+=16*We}}if(Z!=ne)for(let wt=8*Oe;wt<8*Oe+Be;++wt){let Xt=lt[at][wt]+8*Z*2*We,ot=Z*64+(wt&7)*8;for(let Bt=0;Bt<Pt;++Bt)E.setUint16(Xt+Bt*2*We,fe[at][ot+Bt],!0)}}}let Me=new Uint16Array(W);E=new DataView(C.buffer);for(let Oe=0;Oe<H;++Oe){g[u.idx[Oe]].decoded=!0;let Be=g[u.idx[Oe]].type;if(g[Oe].type==2)for(let Pt=0;Pt<O;++Pt){let Mt=lt[Oe][Pt];for(let at=0;at<W;++at)Me[at]=E.getUint16(Mt+at*2*Be,!0);for(let at=0;at<W;++at)E.setFloat32(Mt+at*2*Be,Le.fromHalfFloat(Me[at]),!0)}}}function sn(u,c,g,M,T,C){let E=new DataView(C.buffer),W=g[u],O=W.width,H=W.height,Z=Math.ceil(O/8),ne=Math.ceil(H/8),ee=Math.floor(O/8),Q=O-(Z-1)*8,pe=H-(ne-1)*8,ge={value:0},xe=0,Re=new Float32Array(64),st=new Uint16Array(64),fe=new Uint16Array(Z*64);for(let lt=0;lt<ne;++lt){let Me=8;lt==ne-1&&(Me=pe);for(let Oe=0;Oe<Z;++Oe)st.fill(0),st[0]=T[xe++],Jt(ge,M,st),cn(st,Re),Qt(Re),Ut(Re,fe,Oe*64);for(let Oe=8*lt;Oe<8*lt+Me;++Oe){let Be=c[u][Oe];for(let Pt=0;Pt<ee;++Pt){let Mt=Pt*64+(Oe&7)*8;for(let at=0;at<8;++at)E.setUint16(Be+at*2*W.type,fe[Mt+at],!0);Be+=16*W.type}if(Z!=ee){let Pt=ee*64+(Oe&7)*8;for(let Mt=0;Mt<Q;++Mt)E.setUint16(Be+Mt*2*W.type,fe[Pt+Mt],!0)}}}W.decoded=!0}function Jt(u,c,g){let M,T=1;for(;T<64;)M=c[u.value],M==65280?T=64:M>>8==255?T+=M&255:(g[T]=M,T++),u.value++}function cn(u,c){c[0]=Le.fromHalfFloat(u[0]),c[1]=Le.fromHalfFloat(u[1]),c[2]=Le.fromHalfFloat(u[5]),c[3]=Le.fromHalfFloat(u[6]),c[4]=Le.fromHalfFloat(u[14]),c[5]=Le.fromHalfFloat(u[15]),c[6]=Le.fromHalfFloat(u[27]),c[7]=Le.fromHalfFloat(u[28]),c[8]=Le.fromHalfFloat(u[2]),c[9]=Le.fromHalfFloat(u[4]),c[10]=Le.fromHalfFloat(u[7]),c[11]=Le.fromHalfFloat(u[13]),c[12]=Le.fromHalfFloat(u[16]),c[13]=Le.fromHalfFloat(u[26]),c[14]=Le.fromHalfFloat(u[29]),c[15]=Le.fromHalfFloat(u[42]),c[16]=Le.fromHalfFloat(u[3]),c[17]=Le.fromHalfFloat(u[8]),c[18]=Le.fromHalfFloat(u[12]),c[19]=Le.fromHalfFloat(u[17]),c[20]=Le.fromHalfFloat(u[25]),c[21]=Le.fromHalfFloat(u[30]),c[22]=Le.fromHalfFloat(u[41]),c[23]=Le.fromHalfFloat(u[43]),c[24]=Le.fromHalfFloat(u[9]),c[25]=Le.fromHalfFloat(u[11]),c[26]=Le.fromHalfFloat(u[18]),c[27]=Le.fromHalfFloat(u[24]),c[28]=Le.fromHalfFloat(u[31]),c[29]=Le.fromHalfFloat(u[40]),c[30]=Le.fromHalfFloat(u[44]),c[31]=Le.fromHalfFloat(u[53]),c[32]=Le.fromHalfFloat(u[10]),c[33]=Le.fromHalfFloat(u[19]),c[34]=Le.fromHalfFloat(u[23]),c[35]=Le.fromHalfFloat(u[32]),c[36]=Le.fromHalfFloat(u[39]),c[37]=Le.fromHalfFloat(u[45]),c[38]=Le.fromHalfFloat(u[52]),c[39]=Le.fromHalfFloat(u[54]),c[40]=Le.fromHalfFloat(u[20]),c[41]=Le.fromHalfFloat(u[22]),c[42]=Le.fromHalfFloat(u[33]),c[43]=Le.fromHalfFloat(u[38]),c[44]=Le.fromHalfFloat(u[46]),c[45]=Le.fromHalfFloat(u[51]),c[46]=Le.fromHalfFloat(u[55]),c[47]=Le.fromHalfFloat(u[60]),c[48]=Le.fromHalfFloat(u[21]),c[49]=Le.fromHalfFloat(u[34]),c[50]=Le.fromHalfFloat(u[37]),c[51]=Le.fromHalfFloat(u[47]),c[52]=Le.fromHalfFloat(u[50]),c[53]=Le.fromHalfFloat(u[56]),c[54]=Le.fromHalfFloat(u[59]),c[55]=Le.fromHalfFloat(u[61]),c[56]=Le.fromHalfFloat(u[35]),c[57]=Le.fromHalfFloat(u[36]),c[58]=Le.fromHalfFloat(u[48]),c[59]=Le.fromHalfFloat(u[49]),c[60]=Le.fromHalfFloat(u[57]),c[61]=Le.fromHalfFloat(u[58]),c[62]=Le.fromHalfFloat(u[62]),c[63]=Le.fromHalfFloat(u[63])}function Qt(u){let c=.5*Math.cos(.7853975),g=.5*Math.cos(3.14159/16),M=.5*Math.cos(3.14159/8),T=.5*Math.cos(3*3.14159/16),C=.5*Math.cos(5*3.14159/16),E=.5*Math.cos(3*3.14159/8),W=.5*Math.cos(7*3.14159/16),O=new Array(4),H=new Array(4),Z=new Array(4),ne=new Array(4);for(let ee=0;ee<8;++ee){let Q=ee*8;O[0]=M*u[Q+2],O[1]=E*u[Q+2],O[2]=M*u[Q+6],O[3]=E*u[Q+6],H[0]=g*u[Q+1]+T*u[Q+3]+C*u[Q+5]+W*u[Q+7],H[1]=T*u[Q+1]-W*u[Q+3]-g*u[Q+5]-C*u[Q+7],H[2]=C*u[Q+1]-g*u[Q+3]+W*u[Q+5]+T*u[Q+7],H[3]=W*u[Q+1]-C*u[Q+3]+T*u[Q+5]-g*u[Q+7],Z[0]=c*(u[Q+0]+u[Q+4]),Z[3]=c*(u[Q+0]-u[Q+4]),Z[1]=O[0]+O[3],Z[2]=O[1]-O[2],ne[0]=Z[0]+Z[1],ne[1]=Z[3]+Z[2],ne[2]=Z[3]-Z[2],ne[3]=Z[0]-Z[1],u[Q+0]=ne[0]+H[0],u[Q+1]=ne[1]+H[1],u[Q+2]=ne[2]+H[2],u[Q+3]=ne[3]+H[3],u[Q+4]=ne[3]-H[3],u[Q+5]=ne[2]-H[2],u[Q+6]=ne[1]-H[1],u[Q+7]=ne[0]-H[0]}for(let ee=0;ee<8;++ee)O[0]=M*u[16+ee],O[1]=E*u[16+ee],O[2]=M*u[48+ee],O[3]=E*u[48+ee],H[0]=g*u[8+ee]+T*u[24+ee]+C*u[40+ee]+W*u[56+ee],H[1]=T*u[8+ee]-W*u[24+ee]-g*u[40+ee]-C*u[56+ee],H[2]=C*u[8+ee]-g*u[24+ee]+W*u[40+ee]+T*u[56+ee],H[3]=W*u[8+ee]-C*u[24+ee]+T*u[40+ee]-g*u[56+ee],Z[0]=c*(u[ee]+u[32+ee]),Z[3]=c*(u[ee]-u[32+ee]),Z[1]=O[0]+O[3],Z[2]=O[1]-O[2],ne[0]=Z[0]+Z[1],ne[1]=Z[3]+Z[2],ne[2]=Z[3]-Z[2],ne[3]=Z[0]-Z[1],u[0+ee]=ne[0]+H[0],u[8+ee]=ne[1]+H[1],u[16+ee]=ne[2]+H[2],u[24+ee]=ne[3]+H[3],u[32+ee]=ne[3]-H[3],u[40+ee]=ne[2]-H[2],u[48+ee]=ne[1]-H[1],u[56+ee]=ne[0]-H[0]}function jt(u){for(let c=0;c<64;++c){let g=u[0][c],M=u[1][c],T=u[2][c];u[0][c]=g+1.5747*T,u[1][c]=g-.1873*M-.4682*T,u[2][c]=g+1.8556*M}}let k=new Float32Array(1),rn=new Uint32Array(k.buffer);function Nt(u){k[0]=u;let c=rn[0],g=c>>>16&32768,M=c&2147483647;if(M>=1199570944)return g|(M>2139095040?32256:31744);if(M<947912704)return k[0]=Math.abs(u)+.5,g|rn[0]-1056964608;let T=M+4095+(M>>>13&1);return g|T-939524096>>>13}function Ut(u,c,g){if(G===null){G=new Uint16Array(65536);for(let M=1;M<65536;++M){if((M&31744)===31744)continue;let T=Le.fromHalfFloat(M),C=Math.abs(T),E=C<=1?Math.pow(C,2.2):Math.pow(B,C-1);G[M]=Nt(T<0?-E:E)}}for(let M=0;M<64;++M)c[g+M]=G[Nt(u[M])]}function Te(u){return new DataView(u.array.buffer,u.offset.value,u.size)}function $t(u){let c=u.viewer.buffer.slice(u.offset.value,u.offset.value+u.size),g=new Uint8Array(ln(c)),M=new Uint8Array(g.length);return Rt(g),kt(g,M),new DataView(M.buffer)}function $e(u){let c=u.array.slice(u.offset.value,u.offset.value+u.size),g=Xs(c),M=new Uint8Array(g.length);return Rt(g),kt(g,M),new DataView(M.buffer)}function ht(u){let c=u.viewer,g={value:u.offset.value},M=new Uint16Array(u.columns*u.lines*(u.inputChannels.length*u.type)),T=new Uint8Array(8192),C=0,E=new Array(u.inputChannels.length);for(let pe=0,ge=u.inputChannels.length;pe<ge;pe++)E[pe]={},E[pe].start=C,E[pe].end=E[pe].start,E[pe].nx=u.columns,E[pe].ny=u.lines,E[pe].size=u.type,C+=E[pe].nx*E[pe].ny*E[pe].size;let W=ye(c,g),O=ye(c,g);if(O>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(W<=O)for(let pe=0;pe<O-W+1;pe++)T[pe+W]=Fe(c,g);let H=new Uint16Array(65536),Z=V(T,H),ne=se(c,g);Ct(u.array,c,g,ne,M,C);for(let pe=0;pe<u.inputChannels.length;++pe){let ge=E[pe];for(let xe=0;xe<E[pe].size;++xe)Ke(M,ge.start+xe,ge.nx,ge.size,ge.ny,ge.nx*ge.size,Z)}mt(H,M,C);let ee=0,Q=new Uint8Array(M.buffer.byteLength);for(let pe=0;pe<u.lines;pe++)for(let ge=0;ge<u.inputChannels.length;ge++){let xe=E[ge],Re=xe.nx*xe.size,st=new Uint8Array(M.buffer,xe.end*2,Re*2);Q.set(st,ee),ee+=Re*2,xe.end+=Re}return new DataView(Q.buffer)}function P(u){let c=u.array.slice(u.offset.value,u.offset.value+u.size),g=Xs(c),M=u.inputChannels.length*u.lines*u.columns*u.totalBytes,T=new ArrayBuffer(M),C=new DataView(T),E=0,W=0,O=new Array(4);for(let H=0;H<u.lines;H++)for(let Z=0;Z<u.inputChannels.length;Z++){let ne=0;switch(u.inputChannels[Z].pixelType){case 1:O[0]=E,O[1]=O[0]+u.columns,E=O[1]+u.columns;for(let Q=0;Q<u.columns;++Q){let pe=g[O[0]++]<<8|g[O[1]++];ne+=pe,C.setUint16(W,ne,!0),W+=2}break;case 2:O[0]=E,O[1]=O[0]+u.columns,O[2]=O[1]+u.columns,E=O[2]+u.columns;for(let Q=0;Q<u.columns;++Q){let pe=g[O[0]++]<<24|g[O[1]++]<<16|g[O[2]++]<<8;ne+=pe,C.setUint32(W,ne,!0),W+=4}break}}return C}function S(u){let c=u.array,g=u.offset.value,M=u.columns,T=u.lines,C=u.inputChannels,E=u.totalBytes,W=tt.compression==="B44A_COMPRESSION",O=new Uint8Array(T*M*E),H=new Uint16Array(16),Z=0;for(let ne=0;ne<C.length;ne++){let ee=C[ne],Q=ee.pixelType*2,pe=Math.ceil(M/ee.xSampling),ge=Math.ceil(T/ee.ySampling),xe=ee.xSampling===1&&ee.ySampling===1;if(ee.pixelType!==1){for(let fe=0;fe<ge;fe++)if(xe){let lt=fe*M*E+Z*M;for(let Me=0;Me<pe*Q;Me++)O[lt+Me]=c[g++]}else g+=pe*Q;Z+=Q;continue}let Re=Math.ceil(pe/4),st=Math.ceil(ge/4);for(let fe=0;fe<st;fe++)for(let lt=0;lt<Re;lt++){if(W&&c[g+2]>=52){let Me=c[g]<<8|c[g+1],Oe=Me&32768?Me&32767:~Me&65535;H.fill(Oe),g+=3}else{let Me=c[g]<<8|c[g+1],Oe=c[g+2]>>2,Be=32<<Oe,Pt=Me+((c[g+2]<<4|c[g+3]>>4)&63)*(1<<Oe)-Be&65535,Mt=Pt+((c[g+3]<<2|c[g+4]>>6)&63)*(1<<Oe)-Be&65535,at=Mt+(c[g+4]&63)*(1<<Oe)-Be&65535,We=Me+(c[g+5]>>2&63)*(1<<Oe)-Be&65535,wt=Pt+((c[g+5]<<4|c[g+6]>>4)&63)*(1<<Oe)-Be&65535,Xt=Mt+((c[g+6]<<2|c[g+7]>>6)&63)*(1<<Oe)-Be&65535,ot=at+(c[g+7]&63)*(1<<Oe)-Be&65535,Bt=We+(c[g+8]>>2&63)*(1<<Oe)-Be&65535,gn=wt+((c[g+8]<<4|c[g+9]>>4)&63)*(1<<Oe)-Be&65535,Ci=Xt+((c[g+9]<<2|c[g+10]>>6)&63)*(1<<Oe)-Be&65535,ti=ot+(c[g+10]&63)*(1<<Oe)-Be&65535,Wi=Bt+(c[g+11]>>2&63)*(1<<Oe)-Be&65535,qr=gn+((c[g+11]<<4|c[g+12]>>4)&63)*(1<<Oe)-Be&65535,Yr=Ci+((c[g+12]<<2|c[g+13]>>6)&63)*(1<<Oe)-Be&65535,Zr=ti+(c[g+13]&63)*(1<<Oe)-Be&65535,$s=[Me,We,Bt,Wi,Pt,wt,gn,qr,Mt,Xt,Ci,Yr,at,ot,ti,Zr];for(let ls=0;ls<16;ls++)H[ls]=$s[ls]&32768?$s[ls]&32767:~$s[ls]&65535;g+=14}if(ee.pLinear){if(U===null){U=new Uint16Array(65536);for(let Me=0;Me<65536;Me++)if((Me&31744)===31744||Me>32768)U[Me]=0;else{let Oe=Le.fromHalfFloat(Me);U[Me]=Oe<=0?0:Le.toHalfFloat(8*Math.log(Oe))}}for(let Me=0;Me<16;Me++)H[Me]=U[H[Me]]}for(let Me=0;Me<4;Me++){let Oe=fe*4+Me;if(!(Oe>=ge))for(let Be=0;Be<4;Be++){let Pt=lt*4+Be;if(Pt>=pe)continue;let Mt=H[Me*4+Be];for(let at=0;at<ee.ySampling;at++){let We=Oe*ee.ySampling+at;if(!(We>=T))for(let wt=0;wt<ee.xSampling;wt++){let Xt=Pt*ee.xSampling+wt;if(Xt>=M)continue;let ot=We*M*E+Z*M+Xt*2;O[ot]=Mt&255,O[ot+1]=Mt>>8&255}}}}}Z+=2}return new DataView(O.buffer)}function X(u){let c=u.viewer,g={value:u.offset.value},M=new Uint8Array(u.columns*u.lines*(u.inputChannels.length*u.type*2)),T={version:N(c,g),unknownUncompressedSize:N(c,g),unknownCompressedSize:N(c,g),acCompressedSize:N(c,g),dcCompressedSize:N(c,g),rleCompressedSize:N(c,g),rleUncompressedSize:N(c,g),rleRawSize:N(c,g),totalAcUncompressedCount:N(c,g),totalDcUncompressedCount:N(c,g),acCompression:N(c,g)};if(T.version<2)throw new Error("THREE.EXRLoader: "+tt.compression+" version "+T.version+" is unsupported");let C=new Array,E=ye(c,g)-2;for(;E>0;){let ge=ue(c.buffer,g),xe=Fe(c,g),Re=xe>>2&3,st=(xe>>4)-1,fe=new Int8Array([st])[0],lt=Fe(c,g);C.push({name:ge,index:fe,type:lt,compression:Re}),E-=ge.length+3}let W=tt.channels,O=new Array(u.inputChannels.length);for(let ge=0;ge<u.inputChannels.length;++ge){let xe=O[ge]={},Re=W[ge];xe.name=Re.name,xe.compression=0,xe.decoded=!1,xe.type=Re.pixelType,xe.pLinear=Re.pLinear,xe.width=u.columns,xe.height=u.lines}let H={idx:new Array(3)};for(let ge=0;ge<u.inputChannels.length;++ge){let xe=O[ge],Re=xe.name.lastIndexOf("."),st=Re>=0?xe.name.substring(Re+1):xe.name;for(let fe=0;fe<C.length;++fe){let lt=C[fe];st===lt.name&&xe.type===lt.type&&(xe.compression=lt.compression,lt.index>=0&&(H.idx[lt.index]=ge),xe.offset=ge)}}let Z,ne,ee;if(T.acCompressedSize>0)switch(T.acCompression){case 0:Z=new Uint16Array(T.totalAcUncompressedCount),Ct(u.array,c,g,T.acCompressedSize,Z,T.totalAcUncompressedCount);break;case 1:let ge=u.array.slice(g.value,g.value+T.totalAcUncompressedCount),xe=Xs(ge);Z=new Uint16Array(xe.buffer),g.value+=T.totalAcUncompressedCount;break}if(T.dcCompressedSize>0){let ge={array:u.array,offset:g,size:T.dcCompressedSize};ne=new Uint16Array($e(ge).buffer),g.value+=T.dcCompressedSize}if(T.rleRawSize>0){let ge=u.array.slice(g.value,g.value+T.rleCompressedSize),xe=Xs(ge);ee=ln(xe.buffer),g.value+=T.rleCompressedSize}let Q=0,pe=new Array(O.length);for(let ge=0;ge<pe.length;++ge)pe[ge]=new Array;for(let ge=0;ge<u.lines;++ge)for(let xe=0;xe<O.length;++xe)pe[xe].push(Q),Q+=O[xe].width*u.type*2;H.idx[0]!==void 0&&O[H.idx[0]]&&Ot(H,pe,O,Z,ne,M);for(let ge=0;ge<O.length;++ge){let xe=O[ge];if(!xe.decoded)switch(xe.compression){case 2:let Re=0,st=0;for(let fe=0;fe<u.lines;++fe){let lt=pe[ge][Re];for(let Me=0;Me<xe.width;++Me){for(let Oe=0;Oe<2*xe.type;++Oe)M[lt++]=ee[st+Oe*xe.width*xe.height];st++}Re++}break;case 1:sn(ge,pe,O,Z,ne,M);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(M.buffer)}function ue(u,c){let g=new Uint8Array(u),M=0;for(;g[c.value+M]!=0;)M+=1;let T=new TextDecoder().decode(g.slice(c.value,c.value+M));return c.value=c.value+M+1,T}function ce(u,c,g){let M=new TextDecoder().decode(new Uint8Array(u).slice(c.value,c.value+g));return c.value=c.value+g,M}function be(u,c){let g=ie(u,c),M=se(u,c);return[g,M]}function Ae(u,c){let g=se(u,c),M=se(u,c);return[g,M]}function ie(u,c){let g=u.getInt32(c.value,!0);return c.value=c.value+4,g}function se(u,c){let g=u.getUint32(c.value,!0);return c.value=c.value+4,g}function we(u,c){let g=u[c.value];return c.value=c.value+1,g}function Fe(u,c){let g=u.getUint8(c.value);return c.value=c.value+1,g}let N=function(u,c){let g=Number(u.getBigInt64(c.value,!0));return c.value+=8,g};function K(u,c){let g=u.getFloat32(c.value,!0);return c.value+=4,g}function me(u,c){return Le.toHalfFloat(K(u,c))}function ye(u,c){let g=u.getUint16(c.value,!0);return c.value+=2,g}function Ie(u,c){return Le.fromHalfFloat(ye(u,c))}function Ne(u,c,g,M){let T=g.value,C=[];for(;g.value<T+M-1;){let E=ue(c,g),W=ie(u,g),O=Fe(u,g);g.value+=3;let H=ie(u,g),Z=ie(u,g);C.push({name:E,pixelType:W,pLinear:O,xSampling:H,ySampling:Z})}return g.value+=1,C}function et(u,c){let g=K(u,c),M=K(u,c),T=K(u,c),C=K(u,c),E=K(u,c),W=K(u,c),O=K(u,c),H=K(u,c);return{redX:g,redY:M,greenX:T,greenY:C,blueX:E,blueY:W,whiteX:O,whiteY:H}}function de(u,c){let g=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],M=Fe(u,c);return g[M]}function gt(u,c){let g=ie(u,c),M=ie(u,c),T=ie(u,c),C=ie(u,c);return{xMin:g,yMin:M,xMax:T,yMax:C}}function Xe(u,c){let g=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],M=Fe(u,c);return g[M]}function De(u,c){let g=["ENVMAP_LATLONG","ENVMAP_CUBE"],M=Fe(u,c);return g[M]}function $(u,c){let g=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],M=["ROUND_DOWN","ROUND_UP"],T=se(u,c),C=se(u,c),E=Fe(u,c);return{xSize:T,ySize:C,levelMode:g[E&15],roundingMode:M[E>>4]}}function te(u,c){let g=K(u,c),M=K(u,c);return[g,M]}function re(u,c){let g=K(u,c),M=K(u,c),T=K(u,c);return[g,M,T]}function _e(u,c,g,M,T){if(M==="string"||M==="stringvector"||M==="iccProfile")return ce(c,g,T);if(M==="chlist")return Ne(u,c,g,T);if(M==="chromaticities")return et(u,g);if(M==="compression")return de(u,g);if(M==="box2i")return gt(u,g);if(M==="envmap")return De(u,g);if(M==="tiledesc")return $(u,g);if(M==="lineOrder")return Xe(u,g);if(M==="float")return K(u,g);if(M==="v2f")return te(u,g);if(M==="v3f")return re(u,g);if(M==="int")return ie(u,g);if(M==="rational")return be(u,g);if(M==="timecode")return Ae(u,g);if(M==="preview"||M==="deepImageState"||M==="idmanifest")return g.value+=T,"skipped";g.value+=T}function Se(u,c){let g=Math.log2(u);return c=="ROUND_DOWN"?Math.floor(g):Math.ceil(g)}function qe(u,c,g){let M=0;switch(u.levelMode){case"ONE_LEVEL":M=1;break;case"MIPMAP_LEVELS":M=Se(Math.max(c,g),u.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return M}function He(u,c,g,M){let T=new Array(u);for(let C=0;C<u;C++){let E=1<<C,W=c/E|0;M=="ROUND_UP"&&W*E<c&&(W+=1);let O=Math.max(W,1);T[C]=(O+g-1)/g|0}return T}function Ye(){let u=this,c=u.offset,g={value:0};for(let M=0;M<u.tileCount;M++){let T=ie(u.viewer,c),C=ie(u.viewer,c);c.value+=8,u.size=se(u.viewer,c);let E=T*u.blockWidth,W=C*u.blockHeight;u.columns=E+u.blockWidth>u.width?u.width-E:u.blockWidth,u.lines=W+u.blockHeight>u.height?u.height-W:u.blockHeight;let O=u.columns*u.totalBytes,Z=u.size<u.lines*O?u.uncompress(u):Te(u);c.value+=u.size;for(let ne=0;ne<u.lines;ne++){let ee=ne*u.columns*u.totalBytes;for(let Q=0;Q<u.inputChannels.length;Q++){let pe=tt.channels[Q].name,ge=u.channelByteOffsets[pe]*u.columns,xe=u.decodeChannels[pe];if(xe===void 0)continue;g.value=ee+ge;let Re=(u.height-(1+W+ne))*u.outLineWidth;for(let st=0;st<u.columns;st++){let fe=Re+(st+E)*u.outputChannels+xe;u.byteArray[fe]=u.getter(Z,g)}}}}}function dt(){let u=this,c=u.offset,g={value:0};for(let M=0;M<u.height/u.blockHeight;M++){let T=ie(u.viewer,c)-tt.dataWindow.yMin;u.size=se(u.viewer,c),u.lines=T+u.blockHeight>u.height?u.height-T:u.blockHeight;let C=u.columns*u.totalBytes,W=u.size<u.lines*C?u.uncompress(u):Te(u);c.value+=u.size;for(let O=0;O<u.lines;O++){let H=T+O,Z=O*C,ne=(u.height-1-H)*u.outLineWidth;for(let ee=0;ee<u.inputChannels.length;ee++){let Q=tt.channels[ee].name,pe=u.channelByteOffsets[Q]*u.columns,ge=u.decodeChannels[Q];if(ge!==void 0){g.value=Z+pe;for(let xe=0;xe<u.columns;xe++){let Re=ne+xe*u.outputChannels+ge;u.byteArray[Re]=u.getter(W,g)}}}}}}function xt(){let u=this,c=u.chunkOffsets,g={value:0};for(let M=0;M<c.length;M++){let T={value:c[M]};T.value+=4;let C=ie(u.viewer,T)-tt.dataWindow.yMin;u.size=se(u.viewer,T),u.lines=C+u.blockHeight>u.height?u.height-C:u.blockHeight;let E=u.columns*u.totalBytes,W=u.size<u.lines*E,O=u.offset;u.offset=T;let H=W?u.uncompress(u):Te(u);u.offset=O;for(let Z=0;Z<u.lines;Z++){let ne=C+Z,ee=Z*E,Q=(u.height-1-ne)*u.outLineWidth;for(let pe=0;pe<u.inputChannels.length;pe++){let ge=tt.channels[pe].name,xe=u.channelByteOffsets[ge]*u.columns,Re=u.decodeChannels[ge];if(Re!==void 0){g.value=ee+xe;for(let st=0;st<u.columns;st++){let fe=Q+st*u.outputChannels+Re;u.byteArray[fe]=u.getter(H,g)}}}}}}function ut(u,c,g,M){if(g===0)return null;let T=u.slice(c,c+g);switch(M){case"NO_COMPRESSION":return new DataView(T.buffer,T.byteOffset,T.byteLength);case"RLE_COMPRESSION":{let C=new Uint8Array(ln(T.buffer.slice(T.byteOffset,T.byteOffset+T.byteLength))),E=new Uint8Array(C.length);return Rt(C),kt(C,E),new DataView(E.buffer)}case"ZIPS_COMPRESSION":{let C=Xs(T),E=new Uint8Array(C.length);return Rt(C),kt(C,E),new DataView(E.buffer)}default:throw new Error("THREE.EXRLoader: "+M+" is unsupported for deep data")}}function Ce(){let u=this,c=u.chunkOffsets,g=u.width,M=u.height,T=u.deepChannels,C=tt.compression,E=u.multiPart,W=u.decodeChannels,O=u.outputChannels,H=u.byteArray instanceof Uint16Array,Z=-1;for(let ne=0;ne<T.length;ne++)if(T[ne].name==="A"){Z=ne;break}for(let ne=0;ne<c.length;ne++){let ee={value:c[ne]};E&&(ee.value+=4);let Q=ie(u.viewer,ee)-tt.dataWindow.yMin,pe=N(u.viewer,ee),ge=N(u.viewer,ee);N(u.viewer,ee);let xe=ut(u.array,ee.value,pe,C);if(ee.value+=pe,xe===null)continue;let Re=new Uint32Array(g);for(let Be=0;Be<g;Be++)Re[Be]=xe.getUint32(Be*4,!0);let st=Re[g-1];if(st===0){ee.value+=ge;continue}let fe=ut(u.array,ee.value,ge,C),lt=[],Me=0;for(let Be=0;Be<T.length;Be++)lt.push(Me),Me+=st*T[Be].bytesPerSample;let Oe=(M-1-Q)*u.outLineWidth;for(let Be=0;Be<g;Be++){let Pt=Be===0?0:Re[Be-1],at=Re[Be]-Pt;if(at===0)continue;let We=new Float32Array(O),wt=0;for(let ot=0;ot<at;ot++){let Bt=Pt+ot,gn=1-wt;if(gn<=0)break;let Ci=1;if(Z>=0){let ti=T[Z].bytesPerSample,Wi=lt[Z]+Bt*ti;Ci=ti===2?Le.fromHalfFloat(fe.getUint16(Wi,!0)):fe.getFloat32(Wi,!0)}for(let ti=0;ti<T.length;ti++){let Wi=T[ti],qr=W[Wi.name];if(qr===void 0)continue;let Yr=Wi.bytesPerSample,Zr=lt[ti]+Bt*Yr,$s=Yr===2?Le.fromHalfFloat(fe.getUint16(Zr,!0)):fe.getFloat32(Zr,!0);We[qr]+=$s*gn}wt+=Ci*gn}W.A!==void 0&&(We[W.A]=wt);let Xt=Oe+Be*O;for(let ot=0;ot<O;ot++)u.byteArray[Xt+ot]=H?Le.toHalfFloat(We[ot]):We[ot]}}}function nt(u,c,g){let M={},T=!1;for(;;){let C=ue(c,g);if(C==="")break;T=!0;let E=ue(c,g),W=se(u,g),O=_e(u,c,g,E,W);O===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${E}'.`):M[C]=O}return T?M:null}function Qe(u,c,g){if(u.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let M=u.getUint8(4),T=u.getUint8(5),C={singleTile:!!(T&2),longName:!!(T&4),deepFormat:!!(T&8),multiPart:!!(T&16)};g.value=8;let E=[];if(C.multiPart){for(;;){let W=nt(u,c,g);if(W===null)break;W.version=M,W.spec=C,E.push(W)}if(E.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let W=nt(u,c,g);W.version=M,W.spec=C,E.push(W)}return E}function Je(u,c,g,M,T,C){let E={size:0,viewer:c,array:g,offset:M,width:u.dataWindow.xMax-u.dataWindow.xMin+1,height:u.dataWindow.yMax-u.dataWindow.yMin+1,inputChannels:u.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Dn};switch(u.compression){case"NO_COMPRESSION":E.blockHeight=1,E.uncompress=Te;break;case"RLE_COMPRESSION":E.blockHeight=1,E.uncompress=$t;break;case"ZIPS_COMPRESSION":E.blockHeight=1,E.uncompress=$e;break;case"ZIP_COMPRESSION":E.blockHeight=16,E.uncompress=$e;break;case"PIZ_COMPRESSION":E.blockHeight=32,E.uncompress=ht;break;case"PXR24_COMPRESSION":E.blockHeight=16,E.uncompress=P;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":E.blockHeight=32,E.uncompress=S;break;case"DWAA_COMPRESSION":E.blockHeight=32,E.uncompress=X;break;case"DWAB_COMPRESSION":E.blockHeight=256,E.uncompress=X;break;default:throw new Error("THREE.EXRLoader: "+u.compression+" is unsupported")}let W={};for(let ee of u.channels)switch(ee.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":W[ee.name]=!0,E.type=ee.pixelType}let O=!1,H=!1;if(W.Y&&W.RY&&W.BY)E.outputChannels=4,E.yCbCr=!0;else if(W.R&&W.G&&W.B)E.outputChannels=4;else if(W.Y)E.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(E.outputChannels){case 4:C==fn?(O=!W.A,E.format=fn,E.colorSpace=Dn,E.outputChannels=4,E.decodeChannels={R:0,G:1,B:2,A:3}):C==Rn?(E.format=Rn,E.colorSpace=Dn,E.outputChannels=2,E.decodeChannels={R:0,G:1}):C==Ei?(E.format=Ei,E.colorSpace=Dn,E.outputChannels=1,E.decodeChannels={R:0}):H=!0;break;case 1:C==fn?(O=!0,E.format=fn,E.colorSpace=Dn,E.outputChannels=4,E.shouldExpand=!0,E.decodeChannels={Y:0}):C==Rn?(E.format=Rn,E.colorSpace=Dn,E.outputChannels=2,E.shouldExpand=!0,E.decodeChannels={Y:0}):C==Ei?(E.format=Ei,E.colorSpace=Dn,E.outputChannels=1,E.decodeChannels={Y:0}):H=!0;break;default:H=!0}if(H)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(E.yCbCr&&(E.format=fn,E.outputChannels=4,E.decodeChannels={Y:0,RY:1,BY:2},O=!0),E.type==1)switch(T){case xn:E.getter=Ie;break;case Zt:E.getter=ye;break}else if(E.type==2)switch(T){case xn:E.getter=K;break;case Zt:E.getter=me}else throw new Error("THREE.EXRLoader: unsupported pixelType "+E.type+" for "+u.compression+".");E.columns=E.width;let Z=E.width*E.height*E.outputChannels;switch(T){case xn:E.byteArray=new Float32Array(Z),O&&E.byteArray.fill(1,0,Z);break;case Zt:E.byteArray=new Uint16Array(Z),O&&E.byteArray.fill(15360,0,Z);break;default:console.error("THREE.EXRLoader: unsupported type: ",T);break}let ne=0;for(let ee of u.channels)E.decodeChannels[ee.name]!==void 0&&(E.channelByteOffsets[ee.name]=ne),ne+=ee.pixelType*2;if(E.totalBytes=ne,E.outLineWidth=E.width*E.outputChannels,u.spec.deepFormat){E.deepChannels=[];let ee=0;for(let Q of u.channels){let pe=Q.pixelType===0?4:Q.pixelType*2;E.deepChannels.push({name:Q.name,pixelType:Q.pixelType,bytesPerSample:pe}),ee+=pe}E.deepBytesPerSample=ee,E.chunkOffsets=u._chunkOffsets,E.multiPart=u.spec.multiPart,E.decode=Ce.bind(E)}else if(u.spec.singleTile){E.blockHeight=u.tiles.ySize,E.blockWidth=u.tiles.xSize;let ee=qe(u.tiles,E.width,E.height),Q=He(ee,E.width,u.tiles.xSize,u.tiles.roundingMode),pe=He(ee,E.height,u.tiles.ySize,u.tiles.roundingMode);E.tileCount=Q[0]*pe[0];for(let ge=0;ge<ee;ge++)for(let xe=0;xe<pe[ge];xe++)for(let Re=0;Re<Q[ge];Re++)N(c,M);E.decode=Ye.bind(E)}else if(u.spec.multiPart)E.blockWidth=E.width,E.chunkOffsets=u._chunkOffsets,E.decode=xt.bind(E);else{E.blockWidth=E.width;let ee=Math.ceil(E.height/E.blockHeight);for(let Q=0;Q<ee;Q++)N(c,M);E.decode=dt.bind(E)}return E}let it={value:0},pt=new DataView(e),Vt=new Uint8Array(e),an=Qe(pt,e,it),mn=Math.max(0,Math.min(this.part,an.length-1)),tt=an[mn];if(tt.spec.multiPart||tt.spec.deepFormat)for(let u=0;u<an.length;u++){let c=an[u].chunkCount;if(u===mn){tt._chunkOffsets=[];for(let g=0;g<c;g++)tt._chunkOffsets.push(N(pt,it))}else for(let g=0;g<c;g++)N(pt,it)}let Tt=Je(tt,pt,Vt,it,this.type,this.outputFormat);if(Tt.decode(),Tt.shouldExpand){let u=Tt.byteArray;if(this.outputFormat==fn)for(let c=0;c<u.length;c+=4)u[c+2]=u[c+1]=u[c];else if(this.outputFormat==Rn)for(let c=0;c<u.length;c+=2)u[c+1]=u[c]}if(Tt.yCbCr){let u=Tt.byteArray,c=Tt.width*Tt.height;if(this.type===Zt)for(let g=0;g<c;g++){let M=g*4,T=Le.fromHalfFloat(u[M]),C=Le.fromHalfFloat(u[M+1]),E=Le.fromHalfFloat(u[M+2]),W=(1+C)*T,O=(1+E)*T,H=(T-W*.2126-O*.0722)/.7152;u[M]=Le.toHalfFloat(Math.max(0,W)),u[M+1]=Le.toHalfFloat(Math.max(0,H)),u[M+2]=Le.toHalfFloat(Math.max(0,O))}else for(let g=0;g<c;g++){let M=g*4,T=u[M],C=u[M+1],E=u[M+2],W=(1+C)*T,O=(1+E)*T;u[M]=Math.max(0,W),u[M+1]=Math.max(0,(T-W*.2126-O*.0722)/.7152),u[M+2]=Math.max(0,O)}}return{header:tt,width:Tt.width,height:Tt.height,data:Tt.byteArray,format:Tt.format,colorSpace:Tt.colorSpace,type:this.type,minFilter:en,magFilter:en,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var Gr=new F;function Wn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Gr.copy(e),Gr[n]=0,Gr.normalize();let h=.5*a/(a+o),d=1-Gr.angleTo(i)/l;return Math.sign(Gr[t])===1?d*h:o/(a+o)+h+h*(1-d)}var os=class i extends Yt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,h=new F,d=new F(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,y=p.length/6,b=new F,x=.5/a;for(let _=0,A=0;_<p.length;_+=3,A+=2)switch(l.fromArray(p,_),h.copy(l),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),p[_+0]=d.x*Math.sign(l.x)+h.x*r,p[_+1]=d.y*Math.sign(l.y)+h.y*r,p[_+2]=d.z*Math.sign(l.z)+h.z*r,f[_+0]=h.x,f[_+1]=h.y,f[_+2]=h.z,Math.floor(_/y)){case 0:b.set(1,0,0),m[A+0]=Wn(b,h,"z","y",r,n),m[A+1]=1-Wn(b,h,"y","z",r,t);break;case 1:b.set(-1,0,0),m[A+0]=1-Wn(b,h,"z","y",r,n),m[A+1]=1-Wn(b,h,"y","z",r,t);break;case 2:b.set(0,1,0),m[A+0]=1-Wn(b,h,"x","z",r,e),m[A+1]=Wn(b,h,"z","x",r,n);break;case 3:b.set(0,-1,0),m[A+0]=1-Wn(b,h,"x","z",r,e),m[A+1]=1-Wn(b,h,"z","x",r,n);break;case 4:b.set(0,0,1),m[A+0]=1-Wn(b,h,"x","y",r,e),m[A+1]=1-Wn(b,h,"y","x",r,t);break;case 5:b.set(0,0,-1),m[A+0]=Wn(b,h,"x","y",r,e),m[A+1]=1-Wn(b,h,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Vr=class i extends _t{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,d=new Ln,p=new F,f=new F,m=new F,y=new It,b=new F(0,0,-1),x=new Ht,_=new F,A=new F,L=new Ht,I=new It,D=new tn(r,a,{samples:h,type:Zt}),R=new Gt({name:l.name!==void 0?l.name:"unspecified",uniforms:as.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=D.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=I,this.material=R,this.onBeforeRender=function(v,w,B){let U=this.getReflectionCamera(B);if(f.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(B.matrixWorld),y.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(y),_.subVectors(f,m),_.dot(p)>0===!0&&this.forceUpdate===!1)return;_.reflect(p).negate(),_.add(f),y.extractRotation(B.matrixWorld),b.set(0,0,-1),b.applyMatrix4(y),b.add(m),A.subVectors(f,b),A.reflect(p).negate(),A.add(f),U.position.copy(_),U.up.set(0,1,0),U.up.applyMatrix4(y),U.up.reflect(p),U.lookAt(A),U.far=B.far,U.updateMatrixWorld(),U.projectionMatrix.copy(B.projectionMatrix),U.projectionMatrix.elements[8]*=-1,U.projectionMatrix.elements[12]*=-1,I.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.multiply(U.projectionMatrix),I.multiply(U.matrixWorldInverse),I.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(p,f),d.applyMatrix4(U.matrixWorldInverse),x.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let V=U.projectionMatrix;U.isOrthographicCamera?(L.x=(Math.sign(x.x)+V.elements[8])/V.elements[0],L.y=(Math.sign(x.y)+V.elements[9])/V.elements[5],L.z=-B.far,L.w=1):(L.x=(Math.sign(x.x)+V.elements[8])/V.elements[0],L.y=(Math.sign(x.y)+V.elements[9])/V.elements[5],L.z=-1,L.w=(1+V.elements[10])/V.elements[14]),x.multiplyScalar(2/x.dot(L)),V.elements[2]=x.x,V.elements[6]=x.y,U.isOrthographicCamera?(V.elements[10]=x.z-o,V.elements[14]=x.w-1):(V.elements[10]=x.z+1-o,V.elements[14]=x.w),n.visible=!1;let z=v.getRenderTarget(),q=v.xr.enabled,j=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(D),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(w,U),v.xr.enabled=q,v.shadowMap.autoUpdate=j,v.setRenderTarget(z);let oe=B.viewport;oe!==void 0&&v.state.viewport(oe),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=()=>{super.dispose(),D.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let w=this._reflectionCameras.get(v);return w===void 0&&(w=v.clone(),this._reflectionCameras.set(v,w)),w}}};Vr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var sl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Q0=new ji(-1,1,1,-1,0,1),Nc=class extends nn{constructor(){super(),this.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Lt([0,2,0,0,2,0],2))}},j0=new Nc,qs=class{constructor(e){this._mesh=new _t(j0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var rl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Gu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ys=class i extends sl{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let p=new tn(r,a,{type:Zt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+d,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new tn(r,a,{type:Zt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Gu;this.highPassUniforms=as.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ge(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=as.clone(rl.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,h=o+l;s.push((a*o+(a+1)*l)/h),r.push(h)}return new Gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ys.BlurDirectionX=new Ge(1,0);Ys.BlurDirectionY=new Ge(0,1);var Vu=11,yt=()=>(Vu=Vu*16807%2147483647)/2147483647,ei=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});return t&&(s.fillStyle=t,s.fillRect(0,0,i,e)),[n,s]},ui=(i,e,t=8)=>{let n=new vr(i);return n.colorSpace=e?hn:Kn,n.anisotropy=t,n};function Wu(i,e,t,n){let s=i.getImageData(0,0,e,t).data,[r,a]=ei(e,t),o=a.createImageData(e,t),l=o.data;for(let h=0;h<t;h++)for(let d=0;d<e;d++){let p=(h*e+d)*4,f=s[(h*e+Math.max(0,d-1))*4],m=s[(h*e+Math.min(e-1,d+1))*4],y=s[(Math.max(0,h-1)*e+d)*4],b=s[(Math.min(t-1,h+1)*e+d)*4],x=(f-m)/255*n,_=(b-y)/255*n,A=1/Math.hypot(x,_,1);l[p]=(x*A*.5+.5)*255,l[p+1]=(_*A*.5+.5)*255,l[p+2]=(A*.5+.5)*255,l[p+3]=255}return a.putImageData(o,0,0),ui(r,!1)}function Uc(i,e,t=1024){let[n,s]=ei(t,t,i),[r,a]=ei(t,t,"#606060"),[o,l]=ei(t,t,"rgb(0,92,20)"),h=(f,m)=>{for(let[y,b]of[[s,e],[a,"#909090"]])y.strokeStyle=b,y.lineWidth=m,y.lineJoin="round",y.beginPath(),f.forEach((x,_)=>_?y.lineTo(...x):y.moveTo(...x)),y.stroke()};for(let f=0;f<46;f++){let m=yt()*t,y=yt()*t,b=3+Math.floor(yt()*9),x=7,_=2.6,A=yt()<.5,L=60+yt()*300,I=(yt()<.5?-1:1)*(30+yt()*90),D=60+yt()*260;for(let R=0;R<b;R++){let v=R*x;h(A?[[m,y+v],[m+L-v*Math.sign(I)*.41,y+v],[m+L+Math.abs(I)-v*Math.sign(I)*.41,y+v+I],[m+L+Math.abs(I)+D,y+v+I]]:[[m+v,y],[m+v,y+L-v*Math.sign(I)*.41],[m+v+I,y+L+Math.abs(I)-v*Math.sign(I)*.41],[m+v+I,y+L+Math.abs(I)+D]],_)}}let d="#d8a94e",p=f=>{for(let[m,y]of[[s,d],[a,"#b8b8b8"],[l,"rgb(0,60,255)"]])m.fillStyle=y,f(m)};for(let f=0;f<420;f++){let m=yt()*t,y=yt()*t;p(b=>{b.beginPath(),b.arc(m,y,3.6,0,7),b.fill()}),s.fillStyle="#08080a",s.beginPath(),s.arc(m,y,1.6,0,7),s.fill(),a.fillStyle="#000",a.beginPath(),a.arc(m,y,1.6,0,7),a.fill()}for(let f=0;f<26;f++){let m=yt()*t,y=yt()*t,b=4+Math.floor(yt()*10);for(let x=0;x<b;x++)p(_=>_.fillRect(m+x*11,y,7,16));s.strokeStyle="rgba(240,240,235,.75)",s.lineWidth=1.6,s.strokeRect(m-7,y-7,b*11+10,30),s.fillStyle="rgba(240,240,235,.8)",s.font="600 13px monospace",s.fillText("UCRLQ"[f%5]+(100+Math.floor(yt()*800)),m-6,y-12)}return{map:ui(n,!0),normalMap:Wu(a,t,t,1.6),roughnessMap:ui(o),metalnessMap:ui(o)}}function Xu(i=512){let[e,t]=ei(i,i,"#6d7488"),n=(s,r,a,o,l,h,d)=>{for(let p=0;p<l;p++)for(let f=0;f<h;f++){let m=d+(yt()-.5)*26;t.fillStyle=`rgb(${m},${m+6},${m+22})`,t.fillRect(s+p*a/l+1,r+f*o/h+1,a/l-2,o/h-2)}};n(14,14,i-28,i-28,4,6,118);for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=14+s*(i-28)/4,o=14+r*(i-28)/6,l=(i-28)/4,h=(i-28)/6;n(a+4,o+4,l*.62,h-8,6,5,140),n(a+l*.66,o+4,l*.3,h*.5,9,7,96),n(a+l*.66,o+h*.55,l*.3,h*.4,3,2,164)}return t.fillStyle="#454b5e",t.fillRect(i/2-7,8,14,i-16),t.fillRect(8,i/2-7,i-16,14),ui(e,!0)}function qu(i,{ink:e="rgba(28,30,36,.86)",W:t=512,H:n=512,mark:s=!0}={}){let[r,a]=ei(t,n);a.clearRect(0,0,t,n),a.fillStyle=e,a.textAlign="left",a.textBaseline="alphabetic";let[o,l,h]=i,d=o.split("|"),p=n*.36,f=Math.min(92,...d.map(m=>(a.font="800 92px Archivo, Arial",92*(t-72)/a.measureText(m).width)));if(d.forEach(m=>{a.font=`800 ${f}px Archivo, Arial`,a.fillText(m,36,p),p+=f*.96}),a.font="500 27px 'JetBrains Mono', monospace",a.fillText(l,38,p+10),a.fillText(h,38,p+46),s){a.beginPath(),a.arc(54,n-48,13,0,7),a.fill();for(let m=0;m<12;m++)for(let y=0;y<12;y++)(yt()>.48||!m||y===11)&&a.fillRect(t-108+m*6,n-108+y*6,6,6)}return ui(r,!0)}function Yu(i=512,e=1536){let[t,n]=ei(i,e,"#0c0d11"),[s,r]=ei(i,e,"#303030"),[a,o]=ei(i,e,"#000"),l=26,h=(p,f,m,y,b,x)=>{n.fillStyle=b,n.fillRect(p,f,m,y),r.fillStyle=x,r.fillRect(p,f,m,y)},d=(p,f,m,y=3)=>{o.fillStyle=m,o.fillRect(p-y,f-y/1.6,y*2,y*1.3)};h(0,0,20,e,"#17181d","#8a8a8a"),h(i-20,0,20,e,"#17181d","#8a8a8a");for(let p=0;p<60;p++)h(6,12+p*25.4,7,9,"#050507","#101010"),h(i-13,12+p*25.4,7,9,"#050507","#101010");for(;l<e-60;){let p=yt(),f=p<.2?34:p<.62?72:146,m=24,y=i-48;if(l+f>e-20)break;if(h(m,l,y,f-5,"#1c1e25","#9a9a9a"),h(m+4,l+4,y-8,f-13,"#13151a","#7c7c7c"),f===34)for(let b=0;b<24;b++)h(m+40+b*16,l+9,12,11,"#030304","#202020"),yt()<.75&&d(m+46+b*16,l+24,yt()<.85?"#3dffa0":"#ffb347",2.4);else if(f===72)for(let b=0;b<12;b++){let x=m+12+b*35.6;h(x,l+9,32,50,"#23262e","#b8b8b8");for(let _=0;_<5;_++)for(let A=0;A<6;A++)h(x+4+_*5,l+14+A*6,3.4,3.8,"#040405","#303030");d(x+7,l+54,"#49b8ff",2.6),yt()<.5&&d(x+16,l+54,"#3dffa0",2.6)}else{for(let b=0;b<48;b++)for(let x=0;x<13;x++){let _=m+34+b*8.3+x%2*4,A=l+14+x*9;if(_<i-62){n.fillStyle="#030304",r.fillStyle="#181818";for(let L of[n,r])L.beginPath(),L.arc(_,A,3,0,7),L.fill()}}h(m+10,l+26,12,90,"#3a3e49","#e0e0e0"),h(i-46,l+26,12,90,"#3a3e49","#e0e0e0"),d(m+16,l+132,"#3dffa0"),d(m+28,l+132,"#49b8ff"),o.fillStyle="rgba(255,255,255,.95)",o.fillRect(m+90,l+131,y-200,2.5)}l+=f}return{map:ui(t,!0,16),normalMap:Wu(r,i,e,2.4),emissiveMap:ui(a,!0,16)}}function Zu(i=256){let[e,t]=ei(i,i,"#fff");t.fillStyle="#000";let n=11,s=32,r=28;for(let o=-1;o<11;o++)for(let l=-1;l<10;l++){t.beginPath();for(let h=0;h<6;h++){let d=h/6*Math.PI*2+Math.PI/6;t.lineTo(l*s+(o&1?16:0)+Math.cos(d)*n*1.2,o*i/9+Math.sin(d)*n*1.2)}t.fill()}let a=ui(e);return a.wrapS=a.wrapT=$i,a}function Ju(i=512){let[e,t]=ei(i,i,"rgb(150,150,150)");for(let s=0;s<2600;s++){let r=95+yt()*120;t.strokeStyle=`rgba(${r},${r},${r},.35)`,t.lineWidth=.6+yt();let a=yt()*i,o=yt()*i;t.beginPath(),t.moveTo(o,a),t.lineTo(o+80+yt()*340,a+(yt()-.5)*2),t.stroke()}let n=ui(e);return n.wrapS=n.wrapT=$i,n}var Fc=46,al=-4.6,$u=["top","work","experience","stack","journey","contact"],Vi=-Fc*4.45,Zs=[["#1a1238","#a98bff"],["#06232b","#4fe0d8"],["#2a0f26","#ff7fb0"],["#08261c","#7df0a8"],["#160d06","#ffb866"],["#02030a","#7fb4ff"]].map(i=>i.map(e=>new Ze(e))),Js=(i,e,t)=>Math.min(t,Math.max(e,i)),Wr=i=>i*i*(3-2*i),Xr=(i,e,t)=>i+(e-i)*t;async function zy({canvas:i,scrim:e,animate:t,base:n="./"}){let s=innerWidth<760||Math.min(innerWidth,innerHeight)<560,r=new el({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});r.toneMapping=Cr,r.toneMappingExposure=1.05,r.shadowMap.type=es;let a=$=>new URL($,n).href,o=r.capabilities.maxTextureSize>=4096&&!s,l=$=>new Er().loadAsync(a($)).then(te=>(te.colorSpace=hn,te.anisotropy=8,te)),[h]=await Promise.all([new il().loadAsync(a("studio.exr")),document.fonts?.load("800 40px Archivo").catch(()=>0),document.fonts?.load("500 20px 'JetBrains Mono'").catch(()=>0)]);h.mapping=is;let d=new Hs(r),p=new hr;p.environment=d.fromEquirectangular(h).texture,p.environmentIntensity=.42,h.dispose(),d.dispose();let f={bloom:!s,reflect:!s,shadow:!s,ratio:Math.min(devicePixelRatio||1,s?1.75:1.5)},m=new Tn(50,1,.1,260),y=Zs[0][0].clone(),b=Zs[0][1].clone();p.fog=new cr(0,16,98),p.fog.color=y;let x={time:{value:0},accent:{value:b},haze:{value:y},near:{value:16},far:{value:98},space:{value:0},aspect:{value:1}},_=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,A=new _t(new En(2,2),new Gt({uniforms:{...x,inv:{value:new It}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 dir;varying vec2 p;uniform mat4 inv;void main(){p=position.xy;vec4 a=inv*vec4(position.xy,1.,1.);dir=a.xyz/a.w-cameraPosition;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec3 dir;varying vec2 p;uniform vec3 haze,accent;uniform float space,time;
      float h(vec3 v){return fract(sin(dot(v,vec3(12.98,78.23,37.72)))*43758.54);}
      float n(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){vec3 d=normalize(dir);vec3 c=haze;
        if(space>0.){vec3 s=vec3(.0015,.002,.006);float band=exp(-pow(dot(d,normalize(vec3(.35,.9,.25)))*3.2,2.));float neb=n(d*5.)*.6+n(d*13.)*.4;s+=band*neb*neb*vec3(.05,.055,.1);
          for(int k=0;k<2;k++){float sc=k==0?150.:320.;vec3 g=d*sc,i=floor(g);float r=h(i);if(r>(k==0?.9965:.994)-band*.004){vec3 q=fract(g)-.5;float tw=.75+.25*sin(time*2.+r*900.);s+=smoothstep(.45,.0,length(q))*(k==0?1.7:.6)*tw*mix(vec3(1.,.82,.66),vec3(.7,.84,1.),h(i+3.));}}
          c=mix(c,s,space);}
        gl_FragColor=vec4(c,1.);${_}
        gl_FragColor.rgb+=(h(vec3(gl_FragCoord.xy,1.))-.5)/220.;}`}));A.frustumCulled=!1,A.renderOrder=-10,p.add(A);let L=new Us("#fff4e6",1.5);L.shadow.mapSize.set(1024,1024),L.shadow.bias=-6e-4,L.shadow.normalBias=.03,Object.assign(L.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:44}),p.add(L,L.target);let I=new Us(b,2);p.add(I,I.target);let D=Ju(),R=Zu(),v=($,te,re,_e)=>new Ui({color:$,metalness:te,roughness:re,..._e}),w={nickel:v("#b9bdc6",1,.55,{roughnessMap:D}),steel:v("#868b96",1,.62,{roughnessMap:D}),alu:v("#c3c8d0",1,.58,{roughnessMap:D}),copper:v("#e08a57",1,.42,{roughnessMap:D}),gold:v("#eab54e",1,.27),black:v("#0b0c10",.15,.46),powder:v("#16181e",.5,.55),epoxy:v("#101116",0,.38),cap:v("#a07a54",.1,.5),tin:v("#dfe2e6",1,.32),rubber:v("#0a0a0c",0,.8),blade:v("#1b1d23",.1,.42)},B=v("#c4c8d0",.72,.78,{roughnessMap:D}),U=Uc("#0b2a22","#15463a"),G=Uc("#0c1020","#1b2742"),V=($,te=1)=>{let re={};for(let _e in $)re[_e]=$[_e];return new Ui({...re,metalness:1,roughness:1,normalScale:new Ge(.7,.7)})},z=V(U),q=V(G),j=Xu(),oe=new Qi({map:j,metalness:.92,roughness:.16,iridescence:1,iridescenceIOR:1.9,iridescenceThicknessMinimum:260,iridescenceThicknessMaximum:420,clearcoat:1,clearcoatRoughness:.04}),J=new Sn,ae=($,te,re)=>{let _e=new Ls($,te,re.length);return re.forEach((Se,qe)=>{J.position.set(Se[0],Se[1],Se[2]),J.rotation.set(Se[3]||0,Se[4]||0,Se[5]||0),J.scale.set(Se[6]||1,Se[7]||1,Se[8]||1),J.updateMatrix(),_e.setMatrixAt(qe,J.matrix)}),J.rotation.set(0,0,0),J.scale.set(1,1,1),_e},Y=($,te,re,_e,Se=0,qe=0,He=0,Ye=.04)=>{let dt=new _t(new os($,te,re,2,Math.min(Ye,$/2.1,te/2.1,re/2.1)),_e);return dt.position.set(Se,qe,He),dt},he=($,te,re,_e,Se,qe)=>{let He=new _t(new En($,te),re);return He.rotation.x=-Math.PI/2,He.position.set(_e,Se,qe),He},Ue=($,te,re,_e,Se,qe=0,He=0)=>{let Ye=he(te,re,new Ui({map:qu($,Se),transparent:!0,roughness:.75,metalness:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),qe,_e,He);return Ye.userData.noShadow=!0,Ye},Pe=($,te,re,_e,Se)=>{let qe=[],He=[];for(let dt=0;dt<Se;dt++){let xt,ut,Ce=0;do xt=(yt()-.5)*($-.16),ut=(yt()-.5)*(te-.16);while(Math.abs(xt)<_e[0]/2+.07&&Math.abs(ut)<_e[1]/2+.07&&++Ce<40);let nt=yt()<.5?0:Math.PI/2,Qe=nt?0:.042,Je=nt?.042:0;qe.push([xt,re,ut,0,nt]),He.push([xt-Qe,re,ut-Je,0,nt],[xt+Qe,re,ut+Je,0,nt])}let Ye=new Wt;return Ye.add(ae(new Yt(.07,.05,.055),w.cap,qe),ae(new Yt(.026,.054,.06),w.tin,He)),Ye},rt=($,te,re,_e)=>{let Se=new Wt;Se.add(Y($,te,re,w.epoxy,0,0,0,.03),he($-.02,re-.02,_e,0,te/2+.002,0));let qe=he($-.02,re-.02,_e,0,-te/2-.002,0);return qe.rotation.x=Math.PI/2,Se.add(qe),Se},le=(()=>{let $=[],te=[];for(let Se=0;Se<=7;Se++){let qe=Se/7,He=Xr(.24,.93,qe),Ye=qe*.62,dt=Xr(.5,.72,qe),xt=Xr(.17,.1,qe);for(let ut of[-1,1]){let Ce=Ye+ut*dt/2;$.push(Math.cos(Ce)*He,Math.sin(Ce)*He,ut*xt)}}for(let Se=0;Se<7;Se++){let qe=Se*2;te.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}let _e=new nn;return _e.setAttribute("position",new un(new Float32Array($),3)),_e.setIndex(te),_e.computeVertexNormals(),_e})(),Ee=w.blade.clone();Ee.side=vn;let ke=($,te=!0)=>{let re=new Wt,_e=new Wt;_e.add(ae(le,Ee,Array.from({length:9},(He,Ye)=>[0,0,0,0,0,Ye/9*Math.PI*2])));let Se=new _t(new Jn(.27,.3,.3,32),w.black);Se.rotation.x=Math.PI/2;let qe=new _t(new Ds(.2,32),w.nickel);if(qe.position.z=.152,_e.add(Se,qe),re.add(_e),te){let He=new _t(new br(1,.06,12,48),w.steel),Ye=new _t(new Ds(1,40),w.rubber);Ye.position.z=-.25,re.add(He,Ye)}return re.scale.setScalar($),re.userData.rot=_e,re},Ve=new Wt;p.add(Ve);{let $=Yu(),te=4.3,re=12.9,_e=s?11:16,Se=[],qe=Math.floor((26-Vi)/te);for(let C=0;C<qe;C++){let E=24-C*te;Se.push([-_e,al+re/2,E,0,Math.PI/2],[_e,al+re/2,E,0,-Math.PI/2])}let He=new Gt({uniforms:{...x,map:{value:$.map},nm:{value:$.normalMap},em:{value:$.emissiveMap}},vertexShader:"varying vec2 vR;varying float vI,z,sd;varying vec3 w;void main(){vI=float(gl_InstanceID);vR=uv;vec4 q=instanceMatrix*vec4(position,1.);w=q.xyz;sd=q.x<0.?1.:-1.;vec4 m=viewMatrix*q;z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vR;varying float vI,z,sd;varying vec3 w;uniform sampler2D map,nm,em;uniform float time,near,far;uniform vec3 accent,haze;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        void main(){vec3 c=texture2D(map,vR).rgb,t=texture2D(nm,vR).rgb*2.-1.,e=texture2D(em,vR).rgb;
          vec3 N=normalize(vec3(sd*t.z,t.y,-sd*t.x)),V=normalize(cameraPosition-w);
          /* ceiling light row and the glow of the aisle */
          vec3 L=normalize(vec3(sd*9.4,10.9-w.y,(floor(w.z/9.)*9.+4.5-w.z)*.35)),Hh=normalize(L+V);float fall=26./(26.+dot(vec2(9.4,10.9-w.y),vec2(9.4,10.9-w.y))*.5);
          float d=max(dot(N,L),0.),sp=pow(max(dot(N,Hh),0.),26.);vec3 lamp=mix(vec3(1.),accent,.45);
          vec3 o=c*lamp*(d*9.*fall+2.4)+lamp*sp*1.1*fall*(.1+c*5.)+mix(accent,vec3(1.),.35)*(.012+.06*pow(1.-max(dot(N,V),0.),2.))*(.4+fall)*(.35+c*22.);
          float r=hh(floor(vR*vec2(64.,190.))+vI*7.3),bl=step(.32,fract(r*7.+floor(time*(1.5+r*7.))*.37)),bar=step(.8,min(e.r,min(e.g,e.b)));
          o+=2.2*mix(e*mix(.12,1.,bl),e*accent*(.55+.45*sin(time*1.4-vI*.6)),bar);
          gl_FragColor=vec4(mix(o,haze,smoothstep(near,far,z)),1.);${_}}`}),Ye=ae(new En(te-.16,re),He,Se.map(C=>[C[0]+(C[0]<0?.02:-.02),C[1],C[2],0,C[4]])),dt=ae(new Yt(te-.05,re+.12,.5),new bn({color:"#0b0c11"}),Se.map(C=>[C[0]+(C[0]<0?-.27:.27),C[1],C[2],0,C[4]]));Ye.frustumCulled=dt.frustumCulled=!1,Ve.add(Ye,dt);let xt=[],ut=[];for(let C=18;C>Vi+4;C-=9)for(let E of s?[-4.5,4.5]:[-6.6,6.6])xt.push([E,10.9,C]),ut.push([E,11.05,C]);let Ce=new Gt({uniforms:x,vertexShader:"varying float z;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying float z;uniform vec3 accent,haze;uniform float near,far;void main(){vec3 c=mix(vec3(1.),accent,.45)*3.2;gl_FragColor=vec4(mix(c,haze,smoothstep(near,far*1.15,z)*.92),1.);${_}}`}),nt=ae(new Yt(.5,.06,6.4),Ce,xt),Qe=ae(new Yt(.9,.22,6.8),w.powder,ut);nt.frustumCulled=Qe.frustumCulled=!1,Ve.add(nt,Qe);let Je=26-Vi,it=(26+Vi)/2,pt=new _t(new En(_e*2+2,Je),new bn({color:"#07080c"}));pt.rotation.x=Math.PI/2,pt.position.set(0,12.4,it),Ve.add(pt);let Vt=[];for(let C=22;C>Vi;C-=1.3)for(let E of[-_e+3.4,_e-3.4])Vt.push([E,8.9,C]);let an=ae(new Yt(2,.07,.1),w.steel,Vt);an.frustumCulled=!1,Ve.add(an);let mn=[],tt=[];for(let C of[-_e+3.4,_e-3.4]){mn.push([C-1,8.98,it],[C+1,8.98,it]);for(let E=0;E<7;E++)tt.push([C-.75+E*.25,9.05+E%2*.05,it,Math.PI/2])}let Tt=ae(new Yt(.07,.26,Je),w.steel,mn),u=ae(new Jn(.1,.1,Je,8),v("#20242e",.1,.5),tt);Tt.frustumCulled=u.frustumCulled=!1,Ve.add(Tt,u);let c={name:"Floor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},accent:{value:null},haze:{value:null},near:{value:0},far:{value:0},amount:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;varying float z;void main(){vUv=textureMatrix*vec4(position,1.);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 accent,haze;uniform float near,far,amount;varying vec4 vUv;varying vec3 w;varying float z;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
        void main(){vec2 uv=vUv.xy/vUv.w;vec2 t=w.xz/3.2,g=abs(fract(t)-.5),fw=fwidth(t);float seam=max(smoothstep(.5-.008-fw.x,.5,g.x),smoothstep(.5-.008-fw.y,.5,g.y))*exp(-z*.022);
          float wear=n(w.xz*2.1);vec3 v=normalize(cameraPosition-w);float fr=.1+.9*pow(1.-max(v.y,0.),4.);
          vec3 r=vec3(0.);if(amount>0.){float b=.0026;for(int i=0;i<5;i++){float a=(float(i)-2.)*1.9;r+=min(texture2D(tDiffuse,uv+vec2(b*.45*sin(a*2.4),b*a)).rgb,vec3(3.))/5.;}}
          else r=mix(haze,accent,.25)*(.25+1.6*exp(-pow(abs(abs(w.x)-6.6)*.55,2.)));
          vec3 c=mix(vec3(.013,.014,.019),haze,.22)*(.75+.4*wear)*(1.+.35*(h(floor(t))-.5));c+=r*fr*(.95-.35*wear)*.8;c*=1.-seam*.75;
          gl_FragColor=vec4(mix(c,haze,smoothstep(near,far,z)),1.);${_}}`},g=new En(_e*2,Je),M=new Vr(g,{textureWidth:768,textureHeight:400,clipBias:.003,shader:c,multisample:0});M.rotation.x=-Math.PI/2,M.position.set(0,al,it),Object.assign(M.material.uniforms,{time:x.time,accent:x.accent,haze:x.haze,near:x.near,far:x.far}),Ve.add(M);let T=M.onBeforeRender;M.onBeforeRender=(...C)=>{if(f.reflect&&!Ut){let E=A.material.uniforms.inv.value.clone();T.apply(M,C),A.material.uniforms.inv.value.copy(E)}},Ve.userData.floor=M}let ve=($,te,re,_e=.1)=>new Gt({uniforms:{...x,len:{value:$},speed:{value:te},power:{value:re},base:{value:_e}},transparent:!0,depthWrite:!1,blending:Gn,side:vn,vertexShader:"attribute float d;attribute float o;varying float v,s,z;void main(){v=d;s=o;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying float v,s,z;uniform float time,len,speed,power,base,near,far;uniform vec3 accent;void main(){float f=fract(v/len+s-time*speed*(.6+s*.8));float p=pow(1.-f,26.)+.35*pow(1.-f,7.);
      float a=(1.-smoothstep(near,far,z))*smoothstep(.5,4.,z);gl_FragColor=vec4((accent*(base+power*p)+vec3(power*.6*pow(1.-f,50.)))*a,1.);${_}}`}),je=($,te,re,_e)=>{let Se=new nn;return Se.setAttribute("position",new un(new Float32Array($),3)),Se.setAttribute("d",new un(new Float32Array(te),1)),Se.setAttribute("o",new un(new Float32Array(re),1)),Se.setIndex(_e),Se},Dt=($,te,re,_e,Se,qe=yt())=>{let He=new Ki($),Ye=new Ns(He,re,te,6),dt=Ye.attributes.uv.count,xt=He.getLength(),ut=new Float32Array(dt);for(let Ce=0;Ce<dt;Ce++)ut[Ce]=Ye.attributes.uv.getX(Ce)*xt;return Ye.setAttribute("d",new un(ut,1)),Ye.setAttribute("o",new un(new Float32Array(dt).fill(qe),1)),new _t(Ye,Se)};{let $=[],te=[],re=[],_e=[],Se=(dt,xt,ut,Ce,nt,Qe,Je,it)=>{let pt=Math.hypot(ut-dt,Ce-xt),Vt=-(Ce-xt)/pt*nt,an=(ut-dt)/pt*nt,mn=$.length/3;$.push(dt+Vt,0,xt+an,dt-Vt,0,xt-an,ut+Vt,0,Ce+an,ut-Vt,0,Ce-an),te.push(Qe,Qe,Je,Je),re.push(it,it,it,it),_e.push(mn,mn+1,mn+2,mn+1,mn+3,mn+2)},qe=s?14:26,He=s?8:12;for(let dt=0;dt<qe;dt++){let xt=(dt/(qe-1)-.5)*2*He,ut=24,Ce=0,nt=yt(),Qe=yt()<.25?.055:.026;for(;ut>Vi+8;){let Je=7+yt()*20;Se(xt,ut,xt,ut-Je,Qe,Ce,Ce+Je,nt),ut-=Je,Ce+=Je;let it=(yt()<.5?-1:1)*(1+Math.floor(yt()*2))*.92;Math.abs(xt+it)>He&&(it=-it);let pt=Math.abs(it);Se(xt,ut,xt+it,ut-pt,Qe,Ce,Ce+pt*1.41,nt),xt+=it,ut-=pt,Ce+=pt*1.41}}let Ye=new _t(je($,te,re,_e),ve(30,.2,2.6,.07));Ye.position.y=al+.015,Ye.frustumCulled=!1,Ve.add(Ye)}let Ke=s?140:340;{let $=new Float32Array(Ke*3);for(let _e=0;_e<Ke;_e++)$.set([(yt()-.5)*24,yt()*14-4,20+yt()*(Vi-20)],_e*3);let te=new nn;te.setAttribute("position",new un($,3));let re=new mr(te,new Gt({uniforms:x,transparent:!0,depthWrite:!1,blending:Gn,vertexShader:"uniform float time;varying float a;void main(){vec3 p=position;p.y+=sin(time*.25+p.x*3.)*.6;p.x+=cos(time*.2+p.z)*.5;vec4 m=modelViewMatrix*vec4(p,1.);float z=-m.z;a=smoothstep(1.,5.,z)*(1.-smoothstep(16.,42.,z));gl_PointSize=clamp(34./z,1.,4.);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 accent;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(accent,vec3(1.),.6)*a*.35*smoothstep(.5,.0,r),1.);${_}}`}));re.frustumCulled=!1,Ve.add(re)}let Et=s?.3:6.2,Ct=$=>new F($===0?s?0:-1.9:Et,0,-Fc*$),mt=[],Rt=$u.map(($,te)=>{let re=new Wt,_e=new Wt;return re.position.copy(Ct(te)),s&&te&&re.scale.setScalar(te===5?.72:.6),!s&&te===5&&re.scale.setScalar(.9),re.add(_e),p.add(re),_e}),kt=$=>s?$===0?-1:$===5?-2.6:-2.1:$===5?1.3:0,ln=($,te,re,_e)=>{let Se=[];for(let qe=0;qe<$;qe++)for(let He=0;He<$;He++)Se.push([(qe-($-1)/2)*te,re,(He-($-1)/2)*te]);return ae(new Hn(_e,8,6),w.tin,Se)},Ot=($,te)=>{let re=rt(2.6,.13,2.6,te?z:q);if(re.add(ln(s?9:13,s?.26:.19,-.1,.062)),te){re.add(Y(1.16,.1,1.3,w.epoxy,0,.11,0,.02),he(1.12,1.26,oe,0,.162,0));for(let _e of[-.93,.93])for(let Se of[-.48,0,.48])re.add(Y(.42,.13,.42,w.black,_e,.13,Se,.02));re.add(Y(2.6,.1,.13,w.nickel,0,.11,1.235),Y(2.6,.1,.13,w.nickel,0,.11,-1.235),Y(.13,.1,2.6,w.nickel,1.235,.11,0),Y(.13,.1,2.6,w.nickel,-1.235,.11,0),Pe(2.3,2.3,.09,[1.3,1.9],34))}else re.add(Y(2.06,.1,2.06,B,0,.11,0,.04),Y(1.76,.2,1.76,B,0,.17,0,.07),Ue($,1.62,1.62,.272),Pe(2.5,2.5,.09,[2.08,2.08],54));return re};{let $=Rt[0],te=rt(8.4,.22,5.6,q),re=Ot(["","",""],!0);re.scale.setScalar(1.45),re.position.y=.3,te.add(re);let _e=[],Se=[];for(let He of[-1,1])for(let Ye=0;Ye<8;Ye++)_e.push([He*2.85,.29,-2.2+Ye*.62]),Se.push([He*3.4,.2,-2.2+Ye*.62],[He*3.72,.2,-2.2+Ye*.62]);te.add(ae(new os(.5,.36,.5,2,.05),v("#3b3e46",.55,.5),_e),ae(new Yt(.24,.1,.3),w.black,Se),Pe(8.2,5.4,.14,[6.6,4.4],90));for(let He of[-3.9,3.9])for(let Ye of[-2.5,2.5]){let dt=new _t(new Jn(.17,.17,.14,24),w.nickel);dt.position.set(He,.18,Ye),te.add(dt)}let qe=new Wt;qe.add(te),$.add(qe),mt.push([0,He=>{qe.rotation.set(1.02+Math.sin(He*.35)*.05,0,-.18+Math.sin(He*.28)*.06),qe.position.set(0,.2+Math.sin(He*.5)*.12,s?-12:-25)}])}{let $=Rt[1],re=[["LLM|GATEWAY","routing \xB7 failover","HK-01 2026"],["RETRIEVAL|LAB","hybrid search","HK-02 2026"],["LEDGER|CREW","multi-agent","HK-03 2026"],["AGENT|GUARD","runtime security","HK-04 2026"],["NYNA|AI","cited research","HK-05 2026"],["CONCALL|PULSE","earnings calls","HK-06 2026"]].map(Se=>{let qe=Ot(Se);return $.add(qe),qe}),_e=Ot(["","",""],!0);_e.scale.setScalar(1.12),$.add(_e),mt.push([1,Se=>{re.forEach((qe,He)=>{let Ye=He/6*Math.PI*2+Se*.11;qe.position.set(Math.cos(Ye)*4,Math.sin(Ye)*3.05+.4,Math.sin(Ye*2+1)*.9),qe.rotation.set(1.12+Math.sin(Se*.5+He*1.7)*.16,Math.sin(Se*.37+He)*.1,Math.sin(Se*.43+He*2.1)*.13)}),_e.position.set(0,.4,0),_e.rotation.set(1+Math.sin(Se*.4)*.12,0,Se*.12),_e.rotation.order="XZY"}])}{let tt=function(u){let c=document.createElement("canvas");c.width=512,c.height=68;let g=c.getContext("2d");g.fillStyle="#f2efe6",g.font="700 44px 'JetBrains Mono', monospace",g.textBaseline="middle",g.fillText(u,8,36);let M=new j.constructor(c);return M.colorSpace=hn,M.anisotropy=8,M},$=Rt[2],te=new Wt,re=4.6,_e=8.6,Se=3.2,qe=[],He=[];$.add(te);for(let u of[-1,1])for(let c of[0,-Se])te.add(Y(.2,_e,.2,w.powder,u*(re/2+.12),0,c,.03));te.add(Y(re+.44,.18,Se+.24,w.powder,0,_e/2,-Se/2),Y(re+.44,.18,Se+.24,w.powder,0,-_e/2,-Se/2),Y(.05,_e,Se,w.powder,re/2+.2,0,-Se/2),Y(.05,_e,Se,w.powder,-re/2-.2,0,-Se/2),Y(re,_e,.05,w.rubber,0,0,-Se));let Ye=[];for(let u=0;u<40;u++)for(let c of[-1,1])Ye.push([c*(re/2+.12),-_e/2+.3+u*.205,.101]);te.add(ae(new En(.07,.09),w.rubber,Ye));let dt=v("#5d626d",1,.5,{alphaMap:R.clone(),alphaTest:.5,roughnessMap:D});dt.alphaMap.repeat.set(9,3.4);let xt=(u,c,g)=>{te.add(Y(.09,g,.09,w.nickel,u,c,.28,.04),Y(.09,.09,.26,w.nickel,u,c+g/2,.17,.03),Y(.09,.09,.26,w.nickel,u,c-g/2,.17,.03))},ut=_e/2-.22,Ce=u=>(ut-=u,te.add(Y(re,u-.05,2.6,w.steel,0,ut+u/2,-1.26,.03)),ut+u/2),nt=[];for(let u=0;u<2;u++){let c=Ce(.46);for(let g=0;g<24;g++){let M=-1.95+g*.155;nt.push([M,c,.045]),He.push([M,c+.13,.062,g%5?0:2])}}te.add(ae(new Yt(.115,.13,.03),w.rubber,nt));let Qe=["#ff9a3c","#35d6c8","#ff9a3c","#5aa2ff"].map(u=>v(u,0,.42));for(let u=0;u<14;u++){let c=-1.95+u*1.7%24*.155,g=_e/2-.45-u%2*.46,M=u%2?1:-1,T=new Ns(new Ki([new F(c,g,.05),new F(c,g-.02,.38),new F(Xr(c,M*2.2,.6),g-.28-yt()*.2,.5),new F(M*2.38,g-.9,.34),new F(M*(2.42+u%3*.04),-3.7,.2+u%4*.035)]),44,.026,7);te.add(new _t(T,Qe[u%4]))}for(let u=0;u<2;u++){let g=Ce(2.02);te.add(Y(re-.7,2.02-.3,.1,w.black,0,g,.02));for(let C=0;C<3;C++){let E=ke(.62);E.position.set((C-1)*1.28,g+.08,.06),te.add(E),qe.push(E.userData.rot)}let M=new _t(new En(re-.74,2.02-.36),dt);M.position.set(0,g,.22),te.add(M),te.add(Y(re-.6,.06,.24,w.nickel,0,g+2.02/2-.15,.14,.02),Y(re-.6,.06,.24,w.nickel,0,g-2.02/2+.13,.14,.02)),xt(-2.12,g,1.1),xt(2.12,g,1.1);let T=new _t(new En(1.5,.2),new bn({map:tt("GPU NODE 0"+(u+1)),transparent:!0,toneMapped:!1}));T.position.set(-1.1,g+2.02/2-.29,.268),te.add(T);for(let C=0;C<6;C++)He.push([1.1+C*.13,g+2.02/2-.15,.275,C<4?0:1])}let Je=[],it=[];for(let u=0;u<3;u++){let c=Ce(.92);for(let g=0;g<8;g++){let M=-1.93+g*.552;Je.push([M,c,.06]);for(let T=0;T<5;T++)it.push([M+.02,c-.2+T*.1,.151]);He.push([M-.19,c+.3,.156,1],[M-.1,c+.3,.156,g%3?0:2])}}te.add(ae(new os(.5,.78,.18,2,.03),w.alu,Je),ae(new En(.34,.05),w.rubber,it));let pt=ae(new Yt(.055,.03,.02),new bn({toneMapped:!0}),He),Vt=["#36ff9a","#4db4ff","#ffb02e"].map(u=>new Ze(u)),an=new Ze("#0a1410"),mn=new Ze;pt.instanceMatrix.needsUpdate=!0,He.forEach((u,c)=>pt.setColorAt(c,an)),pt.userData.noShadow=!0,te.add(pt);let Tt=-1;mt.push([2,u=>{qe.forEach((g,M)=>{g.rotation.z=-u*(9+M*.35)});let c=Math.floor(u*9);if(c!==Tt){Tt=c;for(let g=0;g<He.length;g++){let M=Math.sin(g*91.7+c*(1+g%5)*1.3)>-.35;pt.setColorAt(g,M?mn.copy(Vt[He[g][3]]).multiplyScalar(3.4):an)}pt.instanceColor.needsUpdate=!0}te.rotation.y=-.52+Math.sin(u*.22)*.13,te.position.set(0,.1,0)}])}{let $=Rt[3],te=[],re=Qe=>($.add(Qe),te.push(Qe),Qe),_e=re(rt(5.2,.16,4.2,z));{let Qe=[],Je=[],it=[];for(let pt=0;pt<34;pt++)pt!==11&&Qe.push([-2.1+pt*.1,.085,2.2]);_e.add(Y(3.6,.12,.32,w.epoxy,-.4,0,2.2,.02),ae(new Yt(.065,.012,.28),w.gold,Qe));for(let pt=0;pt<7;pt++)for(let Vt of[-1,1])Je.push([Vt*2.05,.25,-1.7+pt*.54]),it.push([Vt*2.42,.13,-1.7+pt*.54]);_e.add(ae(new os(.42,.32,.42,2,.05),v("#4b4f58",.5,.5),Je),ae(new Yt(.24,.08,.3),w.black,it),Pe(5,4,.11,[4.9,3.2],60))}re(rt(3.1,.12,3.1,q)).add(ln(s?11:17,s?.26:.17,-.1,.055),Pe(3,3,.085,[2.5,2.5],60)),re(new Wt).add(Y(2.6,.06,2.6,v("#5a6074",.9,.22),0,0,0,.015));let He=re(new Wt);He.add(Y(1.26,.12,1.86,w.epoxy,0,0,0,.02));for(let Qe of[-.47,.47])He.add(he(1.22,.9,oe,0,.063,Qe));{let Qe=[];for(let Je of[-.96,.96])for(let it of[-.66,0,.66])for(let pt=0;pt<6;pt++)Qe.push([Je,-.03+pt*.046,it]);He.add(ae(new Yt(.52,.036,.56),v("#23252d",.75,.28),Qe))}let Ye=re(new Wt);Ye.add(Y(3.3,.16,3.3,w.copper,0,0,0,.06),Y(2.5,.1,2.5,w.copper,0,-.1,0,.04));for(let Qe of[-1.1,-.55,0,.55,1.1]){let Je=new _t(new Jn(.11,.11,4.2,18),w.copper);Je.rotation.x=Math.PI/2,Je.position.set(Qe,.16,0),Ye.add(Je)}let dt=re(new Wt);{let Qe=[];for(let Je=0;Je<46;Je++)Qe.push([-2.4+Je*4.8/45,.42,0]);dt.add(Y(5,.12,4,w.alu,0,0,0,.03),ae(new Yt(.032,.74,3.9),w.alu,Qe))}let xt=re(new Wt),ut=[];{for(let[Je,it,pt,Vt]of[[5.3,.24,0,2.05],[5.3,.24,0,-2.05],[.24,4.1,2.55,0],[.24,4.1,-2.55,0],[.3,4.1,0,0]])xt.add(Y(Je,.5,it,w.powder,pt,0,Vt,.05));for(let Je of[-1.28,1.28]){let it=ke(1.12);it.rotation.x=-Math.PI/2,it.position.set(Je,.06,0),xt.add(it),ut.push(it.userData.rot)}let Qe=new _t(new Yt(3.2,.05,.02),new bn({color:new Ze("#9dffc4").multiplyScalar(2.6)}));Qe.position.set(0,.08,2.18),xt.add(Qe)}let Ce=[-1.75,-1.45,-1.28,-1.17,-.93,-.75,.25],nt=[-3.35,-2.35,-1.62,-1,.02,.95,2.75];mt.push([3,(Qe,Je)=>{let it=Wr(Js(Je*1.5-.12,0,1));te.forEach((pt,Vt)=>{pt.position.y=Xr(Ce[Vt],nt[Vt],it)*.92+.55+Math.sin(Qe*.8+Vt*.7)*.035*it}),$.rotation.set(.34,.55+Math.sin(Qe*.2)*.42,0),ut.forEach((pt,Vt)=>{pt.rotation.z=Qe*(Vt?7:-7)})}])}{let $=Rt[4],te=[3,4,4,3,1],re=[],_e=[],Se=[-3.6,-1.8,0,1.8,3.5],qe=te.map((Ce,nt)=>{let Qe=[];for(let Je=0;Je<Ce;Je++)for(let it=0;it<Ce;it++)Qe.push(new F(Se[nt],(Je-(Ce-1)/2)*1.32,(it-(Ce-1)/2)*1.32));return Qe});qe.forEach((Ce,nt)=>Ce.forEach(Qe=>re.push([Qe,nt])));for(let Ce=0;Ce<4;Ce++)qe[Ce].forEach(nt=>qe[Ce+1].forEach(Qe=>{(Ce>2||nt.distanceTo(Qe)<2.75)&&_e.push([nt,Qe,Ce])}));let He=new Qi({color:"#8f939e",metalness:1,roughness:.13,envMapIntensity:.85}),Ye=ae(new Hn(.25,s?20:32,s?14:22),He,re.map(([Ce])=>[Ce.x,Ce.y,Ce.z,0,0,0,1,1,1]));He.onBeforeCompile=Ce=>{Ce.uniforms.time=x.time,Ce.uniforms.accent=x.accent,Ce.vertexShader=Ce.vertexShader.replace("#include <common>",`#include <common>
attribute float lay;varying float vL;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=lay;vO=position;`),Ce.fragmentShader=Ce.fragmentShader.replace("#include <common>",`#include <common>
varying float vL;varying vec3 vO;uniform float time;uniform vec3 accent;`).replace("#include <emissivemap_fragment>","float fire=exp(-pow(fract(time*.32-floor(vL)*.13-fract(vL)*.05)*6.-1.,2.)*3.);float eq=smoothstep(.034,.02,abs(vO.x));totalEmissiveRadiance+=accent*(eq*(.35+3.2*fire)+fire*.05);")},Ye.geometry.setAttribute("lay",new Di(new Float32Array(re.map(([,Ce])=>Ce+yt()*.9)),1)),s&&re.length,$.add(Ye);let dt=new F(0,1,0),xt=new zn,ut=new Ls(new Jn(.012,.012,1,5,1,!0),new Gt({uniforms:x,transparent:!0,depthWrite:!1,blending:Gn,vertexShader:"attribute float lay;varying float y,l;void main(){y=position.y+.5;l=lay;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying float y,l;uniform float time;uniform vec3 accent;void main(){float f=fract(time*.32-floor(l)*.13-fract(l)*.05)*6.-1.3-y*.8;float p=exp(-f*f*22.);gl_FragColor=vec4(accent*(.16+3.4*p)+vec3(p*.9),1.);${_}}`}),_e.length);_e.forEach(([Ce,nt],Qe)=>{let Je=nt.clone().sub(Ce),it=Je.length();xt.setFromUnitVectors(dt,Je.normalize()),J.position.copy(Ce).add(nt).multiplyScalar(.5),J.quaternion.copy(xt),J.scale.set(1,it,1),J.updateMatrix(),ut.setMatrixAt(Qe,J.matrix)}),J.quaternion.identity(),J.scale.set(1,1,1),ut.geometry.setAttribute("lay",new Di(new Float32Array(_e.map(Ce=>Ce[2]+yt()*.9)),1)),ut.userData.noShadow=!0,$.add(ut),mt.push([4,Ce=>{$.rotation.set(.16+Math.sin(Ce*.25)*.05,-.62+Math.sin(Ce*.17)*.4,0),$.position.y=.7+Math.sin(Ce*.4)*.1}])}{let $=Rt[5],te=new Wt,re=3.5,_e=new Wt;_e.add(te),$.add(_e),_e.rotation.z=.2;let Se=new bi(new Uint8Array([6,14,34,255]),1,1);Se.needsUpdate=!0;let qe=new F(-.72,.42,.55).normalize(),He={day:{value:Se},dark:{value:Se},sun:{value:qe},time:x.time},Ye=new _t(new Hn(re,96,64),new Gt({uniforms:He,vertexShader:"varying vec2 vUv;varying vec3 n,w,o;void main(){vUv=uv;o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 vUv;varying vec3 n,w,o;uniform sampler2D day,dark;uniform vec3 sun;uniform float time;
        float h(vec3 v){return fract(sin(dot(v,vec3(12.98,78.23,37.72)))*43758.54);}float ns(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float cl(vec3 p){vec3 q=p*1.5+vec3(time*.012,0.,time*.006);q+=.55*vec3(ns(q*1.6),ns(q*1.6+7.),ns(q*1.6+13.));float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(q);q=q*2.17+3.1;a*=.5;}return smoothstep(.5,.78,s);}
        void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=dot(N,sun);vec3 c=texture2D(day,vUv).rgb;vec3 lin=pow(c,vec3(1.12));float sea=smoothstep(.02,.1,c.b-max(c.r,c.g)*1.02);
          float lit=smoothstep(-.06,.32,d);float clouds=cl(o*.72),shade=cl((o+vec3(.05,-.04,-.04))*.72);
          vec3 col=lin*(1.-.45*shade)*1.75*max(d,0.);vec3 H=normalize(sun+V);col+=sea*pow(max(dot(N,H),0.),70.)*vec3(1.,.86,.66)*1.5*(1.-clouds);
          col=mix(col,vec3(1.)*max(d+.04,0.)*.92,clouds*.86);col+=vec3(1.,.36,.12)*.22*smoothstep(.2,0.,abs(d-.03))*(.4+clouds);
          float nt=texture2D(dark,vUv).r;col+=pow(nt,1.7)*vec3(1.,.66,.3)*2.6*(1.-lit)*(1.-clouds*.7);col+=lin*.012;
          float f=pow(1.-max(dot(N,V),0.),3.2);col+=vec3(.2,.48,1.)*f*1.15*smoothstep(-.25,.5,d);gl_FragColor=vec4(col,1.);${_}}`}));Ye.userData.noShadow=!0,te.add(Ye);let dt=new _t(new Hn(re*1.12,64,48),new Gt({uniforms:He,transparent:!0,depthWrite:!1,blending:Gn,side:1,vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 n,w;uniform vec3 sun;void main(){vec3 V=normalize(cameraPosition-w);float k=max(-dot(normalize(n),V),0.);float a=pow(smoothstep(0.,.46,k),3.4);float d=smoothstep(-.35,.6,dot(normalize(n),sun));gl_FragColor=vec4(mix(vec3(1.,.42,.16),vec3(.22,.5,1.),smoothstep(.0,.45,d))*a*d*1.25,1.);${_}}`}));$.add(dt);let xt=!1;$.userData.load=()=>{xt||(xt=!0,l(o?"earth-day.webp":"earth-day-s.webp").then(tt=>{He.day.value=tt,De.wake()}),l("earth-night.webp").then(tt=>{He.dark.value=tt,De.wake()}))};let ut=(tt,Tt,u=re)=>{let c=(90-tt)*Math.PI/180,g=(Tt+180)*Math.PI/180;return new F(-u*Math.sin(c)*Math.cos(g),u*Math.cos(c),u*Math.sin(c)*Math.sin(g))},Ce=ut(13.63,79.42,re*1.004),nt=ve(5.2,.3,3.2,.22);nt.uniforms.accent={value:new Ze("#ffb45e")},nt.uniforms.near={value:60},nt.uniforms.far={value:120},[[37.77,-122.4],[51.5,-.1],[1.35,103.8],[35.7,139.7],[-33.9,151.2],[25.2,55.3],[52.5,13.4]].forEach(([tt,Tt])=>{let u=ut(tt,Tt,re*1.004),c=[],g=Ce.angleTo(u),M=Ce.clone().cross(u).normalize();for(let C=0;C<=24;C++){let E=C/24;c.push(Ce.clone().applyAxisAngle(M,g*E).multiplyScalar(1+Math.sin(E*Math.PI)*g*.13))}te.add(Dt(c,.013,60,5,nt));let T=new _t(new Hn(.035,10,8),new bn({color:new Ze("#ffd29a").multiplyScalar(2)}));T.position.copy(u),te.add(T)});let Qe=new _t(new Hn(.055,16,12),new bn({color:new Ze("#ffcf8a").multiplyScalar(4)}));Qe.position.copy(Ce);let Je=new _t(new Sr(.9,1,48),new bn({color:new Ze("#ffb45e").multiplyScalar(2),transparent:!0,side:vn,depthWrite:!1}));Je.position.copy(Ce).multiplyScalar(1.004),Je.quaternion.setFromUnitVectors(new F(0,0,1),Ce.clone().normalize()),te.add(Qe,Je);let it=(()=>{let tt=document.createElement("canvas");tt.width=256,tt.height=128;let Tt=tt.getContext("2d");Tt.fillStyle="#c9ccd6",Tt.fillRect(0,0,256,128);for(let c=0;c<12;c++)for(let g=0;g<6;g++){let M=yt()*16;Tt.fillStyle=`rgb(${14+M},${24+M},${74+M*2})`,Tt.fillRect(c*21.3+1.5,g*21.3+1.5,18.6,18.6)}let u=new j.constructor(tt);return u.colorSpace=hn,u.anisotropy=8,u})(),pt=new Qi({map:it,metalness:.6,roughness:.24,clearcoat:1,clearcoatRoughness:.06,side:vn}),Vt=v("#e8a63c",1,.34,{normalMap:U.normalMap,normalScale:new Ge(1.6,1.6)}),an=()=>{let tt=new Wt;tt.add(Y(.3,.34,.42,Vt,0,0,0,.02),Y(.31,.1,.43,w.nickel,0,.05,0,.01));for(let g of[-1,1]){let M=new _t(new Jn(.014,.014,.3,8),w.nickel);M.rotation.z=Math.PI/2,M.position.x=g*.28,tt.add(M);for(let T=0;T<3;T++){let C=new _t(new Yt(.4,.012,.38),pt);C.position.x=g*(.6+T*.42),tt.add(C)}}let Tt=new _t(new Hn(.2,28,12,0,7,0,.95),v("#eceef2",.2,.4,{side:vn}));Tt.rotation.x=-Math.PI/2,Tt.position.set(0,.02,.42-.2+.28),tt.add(Tt);let u=new _t(new Jn(.008,.008,.3,6),w.nickel);u.rotation.x=Math.PI/2,u.position.z=.42,tt.add(u);let c=new _t(new Hn(.02,8,6),new bn({color:new Ze("#ff5a4a").multiplyScalar(4)}));return c.position.y=.19,tt.add(c),tt.userData.light=c,tt},mn=(s?[[4.9,.35,.22,.16,0]]:[[4.75,.42,.3,.15,.4],[5.9,-.28,-.5,-.11,2.4],[7.1,.22,.16,.085,4.4],[5.9,-.28,-.5,-.11,5.5]]).map(([tt,Tt,u,c,g],M)=>{let T=new Wt;if(T.rotation.set(Tt,0,u),$.add(T),M!==3){let E=[],W=[],O=[],H=[];for(let ne=0;ne<=200;ne++){let ee=ne/200*Math.PI*2;for(let Q of[-.009,.009])E.push(Math.cos(ee)*(tt+Q),0,Math.sin(ee)*(tt+Q)),W.push(ne/200),O.push(0);if(ne<200){let Q=ne*2;H.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}let Z=new Gt({uniforms:{head:{value:0}},transparent:!0,depthWrite:!1,side:vn,blending:Gn,vertexShader:"attribute float d;varying float v;void main(){v=d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float v;uniform float head;void main(){float f=fract((v-head)*${c>0?"-1.":"1."});gl_FragColor=vec4(vec3(.55,.75,1.)*(.06+.9*pow(1.-f,7.)),1.);${_}}`});T.add(new _t(je(E,W,O,H),Z)),T.userData.m=Z}let C=an();return C.scale.setScalar(s?1.1:M===2?1.25:1),T.add(C),{r:tt,sp:c,ph:g,s:C,m:T.userData.m}});mt.push([5,tt=>{te.rotation.y=-2.9+Math.sin(tt*.07)*.5;let Tt=tt*.55%1;Je.scale.setScalar(.06+Tt*.42),Je.material.opacity=1-Tt,mn.forEach(u=>{let c=u.ph+tt*u.sp;u.s.position.set(Math.cos(c)*u.r,0,Math.sin(c)*u.r),u.s.rotation.set(.5,-c,.2+Math.sin(tt*.3+u.ph)*.15),u.s.userData.light.visible=(tt+u.ph)%1.6<.16,u.m&&(u.m.uniforms.head.value=(c/Math.PI/2%1+1)%1)})}])}Rt.forEach(($,te)=>$.traverse(re=>{re.isMesh&&te<5&&!re.userData.noShadow&&!re.material.isShaderMaterial&&!re.material.isMeshBasicMaterial&&(re.castShadow=re.receiveShadow=!0)}));let sn=[],Jt=()=>{let $=Math.max(1,document.documentElement.scrollHeight-innerHeight);sn=$u.map((te,re)=>re?Math.min($-(5-re)*2,document.getElementById(te).getBoundingClientRect().top+scrollY-innerHeight*.08):0)},cn=()=>{let $=scrollY,te=0;for(;te<4&&$>=sn[te+1];)te++;return te+Js(($-sn[te])/Math.max(1,sn[te+1]-sn[te]),0,1)},Qt=0,jt=0,k=null,rn=null,Nt=null,Ut=!1,Te=()=>{k=new tn(4,4,{type:Zt,samples:4}),rn=new Ys(new Ge(4,4),.3,.55,1.05),Nt=new qs(new Gt({uniforms:{t:{value:null}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Gn,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);${_}}`}))},$t=()=>{Ut=!0;let $=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,r.setRenderTarget(k),r.clear(),r.render(p,m),rn.render(r,null,k,0,!1),r.setRenderTarget(null),Ut=!1,r.shadowMap.autoUpdate=$,Nt.material.uniforms.t.value=rn.renderTargetsHorizontal[0].texture;let te=r.autoClear;r.autoClear=!1,Nt.render(r),r.autoClear=te},$e=()=>{let $=s?jt+90:jt;if(r.shadowMap.enabled=L.castShadow=f.shadow,Ve.userData.floor.material.uniforms.amount.value=f.reflect?1:0,r.setPixelRatio(f.ratio),r.setSize(Qt,$,!1),f.bloom){k||Te();let te=Math.round(Qt*f.ratio/3),re=Math.round($*f.ratio/3);k.setSize(te,re),rn.setSize(te,re)}},ht=()=>{if(innerWidth===Qt&&s&&Math.abs(innerHeight-jt)<140){Jt();return}Qt=innerWidth,jt=innerHeight;let $=s?jt+90:jt;m.aspect=Qt/$,m.fov=m.aspect<1?66:50,m.updateProjectionMatrix(),x.aspect.value=m.aspect,$e(),Jt()},P=new F,S=new F,X=0,ue=4,ce=0,be=0,Ae=0,ie=0;addEventListener("pointermove",$=>{$.pointerType==="mouse"&&(Ae=$.clientX/innerWidth-.5,ie=$.clientY/innerHeight-.5)},{passive:!0});function se($){let te=cn();X=t.on?X+(te-X)*(1-Math.exp(-$*5)):Math.round(te),Math.abs(te-X)<1e-4&&(X=te),x.time.value=ue,ce+=(Ae-ce)*Math.min(1,$*3),be+=(ie-be)*Math.min(1,$*3);let re=Math.min(4,Math.floor(X)),_e=X-re,Se=Wr(_e);y.lerpColors(Zs[re][0],Zs[re+1][0],Se),b.lerpColors(Zs[re][1],Zs[re+1][1],Se),I.color.copy(b),x.space.value=Wr(Js((X-3.7)/.8,0,1));let qe=_e*.35+Se*.65,He=-(re+qe)*Fc,Ye=Math.sin(_e*Math.PI);m.position.set((re%2?1:-1)*Ye*2.2+ce*1.9,1.3+Ye*1.1-be*1.2,He+15),P.set((re%2?-1:1)*Ye*1.5-ce,.5-Ye*.6,He-6),m.lookAt(P),m.rotation.z+=Ye*(re%2?.035:-.035),m.updateMatrixWorld(),A.material.uniforms.inv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse);let dt=Math.round(X);S.copy(Ct(dt)),L.target.position.copy(S),L.position.set(S.x-9,S.y+13,S.z+14),I.target.position.copy(S),I.position.set(S.x+9,S.y+3,S.z-9),L.target.updateMatrixWorld(),I.target.updateMatrixWorld(),Ve.visible=He+15>Vi-2,X>2.4&&Rt[5].userData.load(),Rt.forEach((Ce,nt)=>{let Qe=nt===5?1:1.35;Ce.parent.visible=X>nt-Qe&&X<nt+.6;let Je=nt===5||nt===0?0:Wr(Js((scrollY-sn[nt])/innerHeight*2-.5,0,1));Ce.parent.position.y=kt(nt)+Je*17,Ce.parent.position.x=Ct(nt).x+Je*5+(nt===5&&!s?1.9:0),Ce.parent.rotation.z=Je*-.4}),mt.forEach(([Ce,nt])=>{Rt[Ce].parent.visible&&nt(ue,1-Js(Math.abs(X-Ce)*1.6,0,1))});let xt=te-Math.min(4,Math.floor(te)),ut=1-Math.abs(xt-.5)*2;e.style.opacity=((s?.14:.04)+(s?.5:.54)*Wr(Js(ut*3.4,0,1))).toFixed(3),r.render(p,m),f.bloom&&$t()}let we=[()=>{f.ratio=Math.min(f.ratio,1.15)},()=>{f.bloom=!1},()=>{f.reflect=!1},()=>{f.shadow=!1},()=>{f.ratio=Math.min(f.ratio,1)}],Fe=[],N=0,K=0,me=null,ye=0,Ie=!1,Ne=$=>{if(Ie||$>400||(Fe.push($),Fe.length<24))return;let te=Fe.slice(6).sort((re,_e)=>re-_e)[9];if(Fe=[],K)if(te>K*.9){if(++ye>2){Object.assign(f,me),$e(),Ie=!0;return}}else ye=0,me=null;te>24&&N<we.length?(me||={...f},K=te,we[N++](),$e()):te<=24&&(K=0)},et=0,de=0,gt=$=>{de=0;let te=$-et,re=Math.min(.05,te/1e3);et=$,t.on&&(ue+=re),se(re),Ne(te),t.on&&!document.hidden&&(de=requestAnimationFrame(gt))},Xe=()=>{!de&&!document.hidden&&(et=performance.now(),de=requestAnimationFrame(gt))},De={wake:Xe,Q:f,renderer:r,step:($,te)=>{ue=$,X=te??cn(),se(0)},set:$=>{Object.assign(f,$),$e()}};return ht(),r.compileAsync&&(Rt.forEach($=>{$.parent.visible=!0}),await r.compileAsync(p,m)),addEventListener("resize",()=>{ht(),Xe()}),addEventListener("scroll",Xe,{passive:!0}),document.addEventListener("visibilitychange",Xe),new ResizeObserver(()=>{Jt(),Xe()}).observe(document.body),Xe(),De}export{zy as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
