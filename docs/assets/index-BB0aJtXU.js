(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const dl="180",_u=0,Wl=1,yu=2,uh=1,dh=2,jn=3,ai=0,qe=1,de=2,Je=0,qi=1,ke=2,Xl=3,Yl=4,fh=5,Qn=100,wu=101,bu=102,Su=103,Eu=104,ma=200,Tu=201,Au=202,Cu=203,ga=204,va=205,ph=206,Ru=207,mh=208,Pu=209,Du=210,Iu=211,Lu=212,Uu=213,Nu=214,Ma=0,xa=1,_a=2,Es=3,ya=4,wa=5,ba=6,Sa=7,gh=0,Fu=1,ku=2,bi=0,vh=1,Mh=2,xh=3,fl=4,_h=5,yh=6,wh=7,bh=300,Ts=301,As=302,Ea=303,Ta=304,mr=306,En=1e3,ii=1001,Aa=1002,$e=1003,Ou=1004,vo=1005,Sn=1006,yr=1007,Vi=1008,Vn=1009,Sh=1010,Eh=1011,ro=1012,pl=1013,Ki=1014,Un=1015,hn=1016,ml=1017,gl=1018,Cs=1020,Th=35902,Ah=35899,Ch=1021,Rh=1022,Nn=1023,ao=1026,Rs=1027,gr=1028,vl=1029,Ph=1030,Ml=1031,xl=1033,Qo=33776,tr=33777,er=33778,nr=33779,Ca=35840,Ra=35841,Pa=35842,Da=35843,Ia=36196,La=37492,Ua=37496,Na=37808,Fa=37809,ka=37810,Oa=37811,Ba=37812,za=37813,Ha=37814,Ga=37815,Va=37816,Wa=37817,Xa=37818,Ya=37819,qa=37820,$a=37821,Za=36492,Ka=36494,ja=36495,Ja=36283,Qa=36284,tl=36285,el=36286,Bu=3200,Dh=3201,_l=0,zu=1,ti="",Le="srgb",Ps="srgb-linear",lr="linear",xe="srgb",Qi=7680,ql=519,Hu=512,Gu=513,Vu=514,Ih=515,Wu=516,Xu=517,Yu=518,qu=519,nl=35044,$l=35048,Zl="300 es",Hn=2e3,cr=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kl=1234567;const eo=Math.PI/180,Ds=180/Math.PI;function si(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[o&255]+Ze[o>>8&255]+Ze[o>>16&255]+Ze[o>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ee(o,t,e){return Math.max(t,Math.min(e,o))}function yl(o,t){return(o%t+t)%t}function $u(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Zu(o,t,e){return o!==t?(e-o)/(t-o):0}function no(o,t,e){return(1-e)*o+e*t}function Ku(o,t,e,n){return no(o,t,1-Math.exp(-e*n))}function ju(o,t=1){return t-Math.abs(yl(o,t*2)-t)}function Ju(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Qu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function td(o,t){return o+Math.floor(Math.random()*(t-o+1))}function ed(o,t){return o+Math.random()*(t-o)}function nd(o){return o*(.5-Math.random())}function id(o){o!==void 0&&(Kl=o);let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(o){return o*eo}function od(o){return o*Ds}function rd(o){return(o&o-1)===0&&o!==0}function ad(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ld(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function cd(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),v=r((n-t)/2);switch(i){case"XYX":o.set(a*h,l*u,l*d,a*c);break;case"YZY":o.set(l*d,a*h,l*u,a*c);break;case"ZXZ":o.set(l*u,l*d,a*h,a*c);break;case"XZX":o.set(a*h,l*v,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*v,a*c);break;case"ZYZ":o.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function _e(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const io={DEG2RAD:eo,RAD2DEG:Ds,generateUUID:si,clamp:ee,euclideanModulo:yl,mapLinear:$u,inverseLerp:Zu,lerp:no,damp:Ku,pingpong:ju,smoothstep:Ju,smootherstep:Qu,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:od,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:ld,setQuaternionFromProperEuler:cd,normalize:_e,denormalize:Ln};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],v=s[r+2],g=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-a;const p=l*d+c*f+h*v+u*g,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const _=Math.sqrt(y),w=Math.atan2(_,p*x);m=Math.sin(m*w)/_,a=Math.sin(a*w)/_}const M=a*x;if(l=l*m+d*M,c=c*m+f*M,h=h*m+v*M,u=u*m+g*M,m===1-a){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],v=s[r+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),v=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new D,jl=new oi;class Jt{constructor(t,e,n,i,s,r,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],g=i[0],m=i[3],p=i[6],x=i[1],y=i[4],M=i[7],_=i[2],w=i[5],T=i[8];return s[0]=r*g+a*x+l*_,s[3]=r*m+a*y+l*w,s[6]=r*p+a*M+l*T,s[1]=c*g+h*x+u*_,s[4]=c*m+h*y+u*w,s[7]=c*p+h*M+u*T,s[2]=d*g+f*x+v*_,s[5]=d*m+f*y+v*w,s[8]=d*p+f*M+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,v=e*u+n*d+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*r)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new Jt;function Lh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function hr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function hd(){const o=hr("canvas");return o.style.display="block",o}const Jl={};function lo(o){o in Jl||(Jl[o]=!0,console.warn(o))}function ud(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Ql=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const o={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===xe&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Ps]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),o}const ae=dd();function ri(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function bs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ts;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=hr("canvas")),ts.width=t.width,ts.height=t.height;const i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class wl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Sr(i[r].image)):s.push(Sr(i[r]))}else s=Sr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Sr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?fd.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;const Er=new D;class Qe extends Us{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=ii,i=ii,s=Sn,r=Vi,a=Nn,l=Vn,c=Qe.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=si(),this.name="",this.source=new wl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Er).x}get height(){return this.source.getSize(Er).y}get depth(){return this.source.getSize(Er).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=bh;Qe.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,_=(p+1)/2,w=(h+d)/4,T=(u+g)/4,C=(v+m)/4;return y>M&&y>_?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=T/n):M>_?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=C/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=T/s,i=C/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends Us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Qe(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new wl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uh extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,An):An.fromBufferAttribute(s,r),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),xo.subVectors(this.max,Bs),es.subVectors(t.a,Bs),ns.subVectors(t.b,Bs),is.subVectors(t.c,Bs),hi.subVectors(ns,es),ui.subVectors(is,ns),Pi.subVectors(es,is);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return!Tr(e,es,ns,is,xo)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,es,ns,is,xo))?!1:(_o.crossVectors(hi,ui),e=[_o.x,_o.y,_o.z],Tr(e,es,ns,is,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new D,new D,new D,new D,new D,new D,new D,new D],An=new D,Mo=new ji,es=new D,ns=new D,is=new D,hi=new D,ui=new D,Pi=new D,Bs=new D,xo=new D,_o=new D,Di=new D;function Tr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Di.fromArray(o,s);const a=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Md=new ji,zs=new D,Ar=new D;class Ns{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ar)),this.expandByPoint(zs.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new D,Cr=new D,yo=new D,di=new D,Rr=new D,wo=new D,Pr=new D;class Nh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cr.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Cr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(yo),a=di.dot(this.direction),l=-di.dot(yo),c=di.lengthSq(),h=Math.abs(1-r*r);let u,d,f,v;if(h>0)if(u=r*l-a,d=r*a-l,v=s*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cr).addScaledVector(yo,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,s){Rr.subVectors(e,t),wo.subVectors(n,t),Pr.crossVectors(Rr,wo);let r=this.direction.dot(Pr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;di.subVectors(this.origin,t);const l=a*this.direction.dot(wo.crossVectors(di,wo));if(l<0)return null;const c=a*this.direction.dot(Rr.cross(di));if(c<0||l+c>r)return null;const h=-a*di.dot(Pr);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,s,r,a,l,c,h,u,d,f,v,g,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,u,d,f,v,g,m)}set(t,e,n,i,s,r,a,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),r=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*a,e[4]=v*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*a,e[4]=-r*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=r*h,e[9]=g-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=r*l,f=r*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=r*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){const i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),fi.crossVectors(n,pn),fi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),fi.crossVectors(n,pn)),fi.normalize(),bo.crossVectors(pn,fi),i[0]=fi.x,i[4]=bo.x,i[8]=pn.x,i[1]=fi.y,i[5]=bo.y,i[9]=pn.y,i[2]=fi.z,i[6]=bo.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],g=n[6],m=n[10],p=n[14],x=n[3],y=n[7],M=n[11],_=n[15],w=i[0],T=i[4],C=i[8],b=i[12],S=i[1],A=i[5],P=i[9],L=i[13],U=i[2],F=i[6],z=i[10],B=i[14],N=i[3],Y=i[7],J=i[11],ut=i[15];return s[0]=r*w+a*S+l*U+c*N,s[4]=r*T+a*A+l*F+c*Y,s[8]=r*C+a*P+l*z+c*J,s[12]=r*b+a*L+l*B+c*ut,s[1]=h*w+u*S+d*U+f*N,s[5]=h*T+u*A+d*F+f*Y,s[9]=h*C+u*P+d*z+f*J,s[13]=h*b+u*L+d*B+f*ut,s[2]=v*w+g*S+m*U+p*N,s[6]=v*T+g*A+m*F+p*Y,s[10]=v*C+g*P+m*z+p*J,s[14]=v*b+g*L+m*B+p*ut,s[3]=x*w+y*S+M*U+_*N,s[7]=x*T+y*A+M*F+_*Y,s[11]=x*C+y*P+M*z+_*J,s[15]=x*b+y*L+M*B+_*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,y=v*d*c-h*m*c-v*l*f+r*m*f+h*l*p-r*d*p,M=h*g*c-v*u*c+v*a*f-r*g*f-h*a*p+r*u*p,_=v*u*l-h*g*l-v*a*d+r*g*d+h*a*m-r*u*m,w=e*x+n*y+i*M+s*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=x*T,t[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=y*T,t[5]=(h*m*s-v*d*s+v*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(v*l*s-r*m*s-v*i*c+e*m*c+r*i*p-e*l*p)*T,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*T,t[8]=M*T,t[9]=(v*u*s-h*g*s-v*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(r*g*s-v*a*s+v*n*c-e*g*c-r*n*p+e*a*p)*T,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*f-e*a*f)*T,t[12]=_*T,t[13]=(h*g*i-v*u*i+v*n*d-e*g*d-h*n*m+e*u*m)*T,t[14]=(v*a*i-r*g*i-v*n*l+e*g*l+r*n*m-e*a*m)*T,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,v=s*u,g=r*h,m=r*u,p=a*u,x=l*c,y=l*h,M=l*u,_=n.x,w=n.y,T=n.z;return i[0]=(1-(g+p))*_,i[1]=(f+M)*_,i[2]=(v-y)*_,i[3]=0,i[4]=(f-M)*w,i[5]=(1-(d+p))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(v+y)*T,i[9]=(m-x)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ss.set(i[0],i[1],i[2]).length();const r=ss.set(i[4],i[5],i[6]).length(),a=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);const c=1/s,h=1/r,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Hn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let v,g;if(l)v=s/(r-s),g=r*s/(r-s);else if(a===Hn)v=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===cr)v=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Hn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let v,g;if(l)v=1/(r-s),g=r/(r-s);else if(a===Hn)v=-2/(r-s),g=-(r+s)/(r-s);else if(a===cr)v=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new D,Cn=new he,xd=new D(0,0,0),_d=new D(1,1,1),fi=new D,bo=new D,pn=new D,ec=new he,nc=new oi;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const ic=new D,os=new oi,$n=new he,So=new D,Hs=new D,wd=new D,bd=new oi,sc=new D(1,0,0),oc=new D(0,1,0),rc=new D(0,0,1),ac={type:"added"},Sd={type:"removed"},rs={type:"childadded",child:null},Dr={type:"childremoved",child:null};class Pe extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new D,e=new Fn,n=new oi,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return ic.copy(t).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Hs,So,this.up):$n.lookAt(So,Hs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),os.setFromRotationMatrix($n),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),v=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new D(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new D,Zn=new D,Ir=new D,Kn=new D,as=new D,ls=new D,lc=new D,Lr=new D,Ur=new D,Nr=new D,Fr=new we,kr=new we,Or=new we;class bn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Rn.subVectors(i,e),Zn.subVectors(n,e),Ir.subVectors(t,e);const r=Rn.dot(Rn),a=Rn.dot(Zn),l=Rn.dot(Ir),c=Zn.dot(Zn),h=Zn.dot(Ir),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,v=(r*h-a*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Fr.setScalar(0),kr.setScalar(0),Or.setScalar(0),Fr.fromBufferAttribute(t,e),kr.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fr,s.x),r.addScaledVector(kr,s.y),r.addScaledVector(Or,s.z),r}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;as.subVectors(i,n),ls.subVectors(s,n),Lr.subVectors(t,n);const l=as.dot(Lr),c=ls.dot(Lr);if(l<=0&&c<=0)return e.copy(n);Ur.subVectors(t,i);const h=as.dot(Ur),u=ls.dot(Ur);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(as,r);Nr.subVectors(t,s);const f=as.dot(Nr),v=ls.dot(Nr);if(v>=0&&f<=v)return e.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(ls,a);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return lc.subVectors(s,i),a=(u-h)/(u-h+(f-v)),e.copy(i).addScaledVector(lc,a);const p=1/(m+g+d);return r=g*p,a=d*p,e.copy(n).addScaledVector(as,r).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Br(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=yl(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Br(r,s,t+1/3),this.g=Br(r,s,t),this.b=Br(r,s,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ae.workingToColorSpace(Ke.copy(this),t),Math.round(ee(Ke.r*255,0,255))*65536+Math.round(ee(Ke.g*255,0,255))*256+Math.round(ee(Ke.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ke.copy(this),e);const n=Ke.r,i=Ke.g,s=Ke.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Le){ae.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,i=Ke.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Eo);const n=no(pi.h,Eo.h,e),i=no(pi.s,Eo.s,e),s=no(pi.l,Eo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new bt;bt.NAMES=kh;let Ed=0;class Ei extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=si(),this.name="",this.type="Material",this.blending=qi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=va,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ye extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new D,To=new ht;let Td=0;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nl&&(t.usage=this.usage),t}}class Oh extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bh extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ad=0;const _n=new he,zr=new Pe,cs=new D,mn=new ji,Gs=new ji,We=new D;class fe extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Bh:Oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(mn.min,Gs.min),mn.expandByPoint(We),We.addVectors(mn.max,Gs.max),mn.expandByPoint(We)):(mn.expandByPoint(Gs.min),mn.expandByPoint(Gs.max))}mn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)We.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(We));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(t,c),We.add(cs)),i=Math.max(i,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new D,l[C]=new D;const c=new D,h=new D,u=new D,d=new ht,f=new ht,v=new ht,g=new D,m=new D;function p(C,b,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),v.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const A=1/(f.x*v.y-v.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(A),a[C].add(g),a[b].add(g),a[S].add(g),l[C].add(m),l[b].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,b=x.length;C<b;++C){const S=x[C],A=S.start,P=S.count;for(let L=A,U=A+P;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new D,M=new D,_=new D,w=new D;function T(C){_.fromBufferAttribute(i,C),w.copy(_);const b=a[C];y.copy(b),y.sub(_.multiplyScalar(_.dot(b))).normalize(),M.crossVectors(w,b);const A=M.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,A)}for(let C=0,b=x.length;C<b;++C){const S=x[C],A=S.start,P=S.count;for(let L=A,U=A+P;L<U;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,s=new D,r=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new he,Ii=new Nh,Ao=new Ns,hc=new D,Co=new D,Ro=new D,Po=new D,Hr=new D,Do=new D,uc=new D,Io=new D;class tt extends Pe{constructor(t=new fe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Do.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Hr.fromBufferAttribute(u,t),r?Do.addScaledVector(Hr,h):Do.addScaledVector(Hr.sub(e),h))}e.add(Do)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!(Ao.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Ao,hc)===null||Ii.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,_=y;M<_;M+=3){const w=a.getX(M),T=a.getX(M+1),C=a.getX(M+2);i=Lo(this,p,t,n,c,h,u,w,T,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);i=Lo(this,r,t,n,c,h,u,x,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,_=y;M<_;M+=3){const w=M,T=M+1,C=M+2;i=Lo(this,p,t,n,c,h,u,w,T,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,y=m+1,M=m+2;i=Lo(this,r,t,n,c,h,u,x,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Cd(o,t,e,n,i,s,r,a){let l;if(t.side===qe?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===ai,a),l===null)return null;Io.copy(a),Io.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:o}}function Lo(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,Co),o.getVertexPosition(l,Ro),o.getVertexPosition(c,Po);const h=Cd(o,t,e,n,Co,Ro,Po,uc);if(h){const u=new D;bn.getBarycoord(uc,Co,Ro,Po,u),i&&(h.uv=bn.getInterpolatedAttribute(i,a,l,c,u,new ht)),s&&(h.uv1=bn.getInterpolatedAttribute(s,a,l,c,u,new ht)),r&&(h.normal=bn.getInterpolatedAttribute(r,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};bn.getNormal(Co,Ro,Po,d.normal),h.face=d,h.barycoord=u}return h}class re extends fe{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,r,s,0),v("z","y","x",1,-1,n,e,-t,r,s,1),v("x","z","y",1,1,t,n,e,i,r,2),v("x","z","y",1,-1,t,n,-e,i,r,3),v("x","y","z",1,-1,t,e,n,i,s,4),v("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function v(g,m,p,x,y,M,_,w,T,C,b){const S=M/T,A=_/C,P=M/2,L=_/2,U=w/2,F=T+1,z=C+1;let B=0,N=0;const Y=new D;for(let J=0;J<z;J++){const ut=J*A-L;for(let Tt=0;Tt<F;Tt++){const _t=Tt*S-P;Y[g]=_t*x,Y[m]=ut*y,Y[p]=U,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[p]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Tt/T),u.push(1-J/C),B+=1}}for(let J=0;J<C;J++)for(let ut=0;ut<T;ut++){const Tt=d+ut+F*J,_t=d+ut+F*(J+1),Rt=d+(ut+1)+F*(J+1),St=d+(ut+1)+F*J;l.push(Tt,_t,St),l.push(_t,Rt,St),N+=6}a.addGroup(f,N,b),f+=N,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(o){const t={};for(let e=0;e<o.length;e++){const n=Is(o[e]);for(const i in n)t[i]=n[i]}return t}function Rd(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function zh(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Gn={clone:Is,merge:on};var Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Se extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hh extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new D,dc=new ht,fc=new ht;class cn extends Hh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(eo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class Id extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(hs,us,t,e);i.layers=this.layers,this.add(i);const s=new cn(hs,us,t,e);s.layers=this.layers,this.add(s);const r=new cn(hs,us,t,e);r.layers=this.layers,this.add(r);const a=new cn(hs,us,t,e);a.layers=this.layers,this.add(a);const l=new cn(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new cn(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Gh extends Qe{constructor(t=[],e=Ts,n,i,s,r,a,l,c,h){super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ld extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new re(5,5,5),s=new Se({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Je});s.uniforms.tEquirect.value=e;const r=new tt(i,s),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Sn),new Id(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class ne extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vh extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new D;class ur{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xi extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const Vs=new D,fs=new D,ps=new D,ms=new ht,Ws=new ht,Wh=new he,Uo=new D,Xs=new D,No=new D,pc=new ht,Vr=new ht,mc=new ht;class Wi extends Pe{constructor(t=new xi){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nd(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new ur(n,3,0,!1)),ds.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),Wh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Fo(Uo.set(-.5,-.5,0),ps,r,fs,i,s),Fo(Xs.set(.5,-.5,0),ps,r,fs,i,s),Fo(No.set(.5,.5,0),ps,r,fs,i,s),pc.set(0,0),Vr.set(1,0),mc.set(1,1);let a=t.ray.intersectTriangle(Uo,Xs,No,!1,Vs);if(a===null&&(Fo(Xs.set(-.5,.5,0),ps,r,fs,i,s),Vr.set(0,1),a=t.ray.intersectTriangle(Uo,No,Xs,!1,Vs),a===null))return;const l=t.ray.origin.distanceTo(Vs);l<t.near||l>t.far||e.push({distance:l,point:Vs.clone(),uv:bn.getInterpolation(Vs,Uo,Xs,No,pc,Vr,mc,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fo(o,t,e,n,i,s){ms.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Ws.x=s*ms.x-i*ms.y,Ws.y=i*ms.x+s*ms.y):Ws.copy(ms),o.copy(t),o.x+=Ws.x,o.y+=Ws.y,o.applyMatrix4(Wh)}class Xh extends Qe{constructor(t=null,e=1,n=1,i,s,r,a,l,c=$e,h=$e,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new he,vc=new he,ko=[],Mc=new ji,Fd=new he,Ys=new tt,qs=new Ns;class Xe extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Mc.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,gs),vc.multiplyMatrices(n,gs),Ys.matrixWorld=vc,Ys.raycast(t,ko);for(let r=0,a=ko.length;r<a;r++){const l=ko[r];l.instanceId=s,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xh(new Float32Array(i*this.count),i,this.count,gr,Un));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wr=new D,kd=new D,Od=new Jt;class Bi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Wr.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),i=this.coplanarPoint(Wr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Ns,Bd=new ht(.5,.5),Oo=new D;class Sl{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,s=new Bi,r=new Bi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],v=s[8],g=s[9],m=s[10],p=s[11],x=s[12],y=s[13],M=s[14],_=s[15];if(i[0].setComponents(c-r,f-h,p-v,_-x).normalize(),i[1].setComponents(c+r,f+h,p+v,_+x).normalize(),i[2].setComponents(c+a,f+u,p+g,_+y).normalize(),i[3].setComponents(c-a,f-u,p-g,_-y).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,p-m,_-M).normalize();else if(i[4].setComponents(c-l,f-d,p-m,_-M).normalize(),e===Hn)i[5].setComponents(c+l,f+d,p+m,_+M).normalize();else if(e===cr)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=Bd.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Oo.x=i.normal.x>0?t.max.x:t.min.x,Oo.y=i.normal.y>0?t.max.y:t.min.y,Oo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xi extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xc=new he,il=new Nh,Bo=new Ns,zo=new D;class Hi extends Pe{constructor(t=new fe,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=s,t.ray.intersectsSphere(Bo)===!1)return;xc.copy(i).invert(),il.copy(t.ray).applyMatrix4(xc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);zo.fromBufferAttribute(u,m),_c(zo,m,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let v=d,g=f;v<g;v++)zo.fromBufferAttribute(u,v),_c(zo,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _c(o,t,e,n,i,s,r){const a=il.distanceSqToPoint(o);if(a<e){const l=new D;il.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Tn extends Qe{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class El extends Qe{constructor(t,e,n=Ki,i,s,r,a=$e,l=$e,c,h=ao,u=1){if(h!==ao&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Yh extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tl extends fe{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,v=n*2+s,g=i+1,m=new D,p=new D;for(let x=0;x<=v;x++){let y=0,M=0,_=0,w=0;if(x<=n){const b=x/n,S=b*Math.PI/2;M=-h-t*Math.cos(S),_=t*Math.sin(S),w=-t*Math.cos(S),y=b*u}else if(x<=n+s){const b=(x-n)/s;M=-h+b*e,_=t,w=0,y=u+b*d}else{const b=(x-n-s)/n,S=b*Math.PI/2;M=h+t*Math.sin(S),_=t*Math.cos(S),w=t*Math.sin(S),y=u+d+b*u}const T=Math.max(0,Math.min(1,y/f));let C=0;x===0?C=.5/i:x===v&&(C=-.5/i);for(let b=0;b<=i;b++){const S=b/i,A=S*Math.PI*2,P=Math.sin(A),L=Math.cos(A);p.x=-_*L,p.y=M,p.z=_*P,a.push(p.x,p.y,p.z),m.set(-_*L,w,_*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+C,T)}if(x>0){const b=(x-1)*g;for(let S=0;S<i;S++){const A=b+S,P=b+S+1,L=x*g+S,U=x*g+S+1;r.push(A,P,L),r.push(P,U,L)}}}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Fs extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new D,h=new ht;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class se extends fe{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=n/2;let p=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function x(){const M=new D,_=new D;let w=0;const T=(e-t)/n;for(let C=0;C<=s;C++){const b=[],S=C/s,A=S*(e-t)+t;for(let P=0;P<=i;P++){const L=P/i,U=L*l+a,F=Math.sin(U),z=Math.cos(U);_.x=A*F,_.y=-S*n+m,_.z=A*z,u.push(_.x,_.y,_.z),M.set(F,T,z).normalize(),d.push(M.x,M.y,M.z),f.push(L,1-S),b.push(v++)}g.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){const S=g[b][C],A=g[b+1][C],P=g[b+1][C+1],L=g[b][C+1];(t>0||b!==0)&&(h.push(S,A,L),w+=3),(e>0||b!==s-1)&&(h.push(A,P,L),w+=3)}c.addGroup(p,w,0),p+=w}function y(M){const _=v,w=new ht,T=new D;let C=0;const b=M===!0?t:e,S=M===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),v++;const A=v;for(let P=0;P<=i;P++){const U=P/i*l+a,F=Math.cos(U),z=Math.sin(U);T.x=b*z,T.y=m*S,T.z=b*F,u.push(T.x,T.y,T.z),d.push(0,S,0),w.x=F*.5+.5,w.y=z*.5*S+.5,f.push(w.x,w.y),v++}for(let P=0;P<i;P++){const L=_+P,U=A+P;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),C+=3}c.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rn extends se{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ho extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new D,M=new D,_=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],M),f(e[w+2],_),l(y,M,_,x)}function l(x,y,M,_){const w=_+1,T=[];for(let C=0;C<=w;C++){T[C]=[];const b=x.clone().lerp(M,C/w),S=y.clone().lerp(M,C/w),A=w-C;for(let P=0;P<=A;P++)P===0&&C===w?T[C][P]=b:T[C][P]=b.clone().lerp(S,P/A)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const S=Math.floor(b/2);b%2===0?(d(T[C][S+1]),d(T[C+1][S]),d(T[C][S])):(d(T[C][S+1]),d(T[C+1][S+1]),d(T[C+1][S]))}}function c(x){const y=new D;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(x),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){const x=new D;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const M=m(x)/2/Math.PI+.5,_=p(x)/Math.PI+.5;r.push(M,1-_)}v(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],M=r[x+2],_=r[x+4],w=Math.max(y,M,_),T=Math.min(y,M,_);w>.9&&T<.1&&(y<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),_<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function v(){const x=new D,y=new D,M=new D,_=new D,w=new ht,T=new ht,C=new ht;for(let b=0,S=0;b<s.length;b+=9,S+=6){x.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),M.set(s[b+6],s[b+7],s[b+8]),w.set(r[S+0],r[S+1]),T.set(r[S+2],r[S+3]),C.set(r[S+4],r[S+5]),_.copy(x).add(y).add(M).divideScalar(3);const A=m(_);g(w,S+0,x,A),g(T,S+2,y,A),g(C,S+4,M,A)}}function g(x,y,M,_){_<0&&x.x===1&&(r[y]=x.x-1),M.x===0&&M.z===0&&(r[y]=_/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.vertices,t.indices,t.radius,t.details)}}class _i extends ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new ht:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],s=[],r=[],a=new D,l=new he;for(let f=0;f<=t;f++){const v=f/t;i[f]=this.getTangentAt(v,new D)}s[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ee(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,v))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ee(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(i[v],f*v)),r[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qh extends ci{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zd extends qh{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Ho=new D,Xr=new Al,Yr=new Al,qr=new Al;class Js extends ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ho.subVectors(i[0],i[1]).add(i[0]),c=Ho);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ho.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Xr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Yr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),qr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Xr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xr.calc(l),Yr.calc(l),qr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yc(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Hd(o,t){const e=1-o;return e*e*t}function Gd(o,t){return 2*(1-o)*o*t}function Vd(o,t){return o*o*t}function so(o,t,e,n){return Hd(o,t)+Gd(o,e)+Vd(o,n)}function Wd(o,t){const e=1-o;return e*e*e*t}function Xd(o,t){const e=1-o;return 3*e*e*o*t}function Yd(o,t){return 3*(1-o)*o*o*t}function qd(o,t){return o*o*o*t}function oo(o,t,e,n,i){return Wd(o,t)+Xd(o,e)+Yd(o,n)+qd(o,i)}class $d extends ci{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(oo(t,i.x,s.x,r.x,a.x),oo(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zd extends ci{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(oo(t,i.x,s.x,r.x,a.x),oo(t,i.y,s.y,r.y,a.y),oo(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kd extends ci{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jd extends ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends ci{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(so(t,i.x,s.x,r.x),so(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends ci{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(so(t,i.x,s.x,r.x),so(t,i.y,s.y,r.y),so(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qd extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(yc(a,l.x,c.x,h.x,u.x),yc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var tf=Object.freeze({__proto__:null,ArcCurve:zd,CatmullRomCurve3:Js,CubicBezierCurve:$d,CubicBezierCurve3:Zd,EllipseCurve:qh,LineCurve:Kd,LineCurve3:jd,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:$h,SplineCurve:Qd});class kn extends ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kn(t.radius,t.detail)}}class Cl extends fe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ee(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new D,d=new ht,f=new D,v=new D,g=new D;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let x=0;x<=e;x++){const y=n+x*h*i,M=Math.sin(y),_=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*_,r.push(u.x,u.y,u.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);const T=l[3*w+0]*M,C=l[3*w+1],b=l[3*w+0]*_;c.push(T,C,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,_=M,w=M+t.length,T=M+t.length+1,C=M+1;s.push(_,w,C),s.push(T,C,w)}this.setIndex(s),this.setAttribute("position",new $t(r,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.points,t.segments,t.phiStart,t.phiLength)}}class Si extends ho{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Si(t.radius,t.detail)}}class Be extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const x=p*d-r;for(let y=0;y<c;y++){const M=y*u-s;v.push(M,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,M=x+c*(p+1),_=x+1+c*(p+1),w=x+1+c*p;f.push(y,M,w),f.push(M,_,w)}this.setIndex(f),this.setAttribute("position",new $t(v,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}class Rl extends fe{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new D,v=new ht;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const x=p+m,y=x,M=x+n+1,_=x+n+2,w=x+1;a.push(y,M,w),a.push(M,_,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends fe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let M=0;p===0&&r===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let _=0;_<=e;_++){const w=_/e;u.x=-t*Math.cos(i+w*s)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(i+w*s)*Math.sin(r+y*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+M,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],M=h[p][x],_=h[p+1][x],w=h[p+1][x+1];(p!==0||r>0)&&f.push(y,M,w),(p!==n-1||l<Math.PI)&&f.push(M,_,w)}this.setIndex(f),this.setAttribute("position",new $t(v,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class je extends fe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){const g=v/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){const g=(i+1)*f+v-1,m=(i+1)*(f-1)+v-1,p=(i+1)*(f-1)+v,x=(i+1)*f+v;r.push(g,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pl extends fe{constructor(t=new $h(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new D,l=new D,c=new ht;let h=new D;const u=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function g(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),x(),p()}function m(y){h=t.getPointAt(y/e,h);const M=r.normals[y],_=r.binormals[y];for(let w=0;w<=i;w++){const T=w/i*Math.PI*2,C=Math.sin(T),b=-Math.cos(T);l.x=b*M.x+C*_.x,l.y=b*M.y+C*_.y,l.z=b*M.z+C*_.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){const _=(i+1)*(y-1)+(M-1),w=(i+1)*y+(M-1),T=(i+1)*y+M,C=(i+1)*(y-1)+M;v.push(_,w,C),v.push(w,T,C)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Pl(new tf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ef extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _s extends st{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class nf extends Ei{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Zh extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sf extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class uo extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class of extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $r=new he,wc=new D,bc=new D;class Dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),$r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($r,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($r)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rf extends Dl{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ds*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class af extends uo{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new rf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new he,$s=new D,Zr=new D;class lf extends Dl{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),Sc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc,n.coordinateSystem,n.reversedDepth)}}class Ue extends uo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Il extends Hh{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cf extends Dl{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hf extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new cf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uf extends uo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class df extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ff{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ec(o,t,e,n){const i=pf(n);switch(e){case Ch:return o*t;case gr:return o*t/i.components*i.byteLength;case vl:return o*t/i.components*i.byteLength;case Ph:return o*t*2/i.components*i.byteLength;case Ml:return o*t*2/i.components*i.byteLength;case Rh:return o*t*3/i.components*i.byteLength;case Nn:return o*t*4/i.components*i.byteLength;case xl:return o*t*4/i.components*i.byteLength;case Qo:case tr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case er:case nr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Da:return Math.max(o,16)*Math.max(t,8)/4;case Ca:case Pa:return Math.max(o,8)*Math.max(t,8)/2;case Ia:case La:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ua:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Za:case Ka:case ja:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Ja:case Qa:return Math.ceil(o/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pf(o){switch(o){case Vn:case Sh:return{byteLength:1,components:1};case ro:case Eh:case hn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Ki:case pl:case Un:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function Kh(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function mf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];o.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:gf,alphahash_pars_fragment:vf,alphamap_fragment:Mf,alphamap_pars_fragment:xf,alphatest_fragment:_f,alphatest_pars_fragment:yf,aomap_fragment:wf,aomap_pars_fragment:bf,batching_pars_vertex:Sf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:Ff,color_pars_vertex:kf,color_vertex:Of,common:Bf,cube_uv_reflection_fragment:zf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:Yf,colorspace_pars_fragment:qf,envmap_fragment:$f,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Kf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:l0,envmap_vertex:Jf,fog_vertex:Qf,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:v0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:w0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:E0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:k0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:Y0,dithering_fragment:q0,dithering_pars_fragment:$0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:vp,backgroundCube_frag:Mp,cube_vert:xp,cube_frag:_p,depth_vert:yp,depth_frag:wp,distanceRGBA_vert:bp,distanceRGBA_frag:Sp,equirect_vert:Ep,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Dp,meshlambert_frag:Ip,meshmatcap_vert:Lp,meshmatcap_frag:Up,meshnormal_vert:Np,meshnormal_frag:Fp,meshphong_vert:kp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:zp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:qp,sprite_frag:$p},vt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},zn={basic:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:on([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:on([vt.lights,vt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};zn.physical={uniforms:on([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Go={r:0,b:0,g:0},Ui=new Fn,Zp=new he;function Kp(o,t,e,n,i,s,r){const a=new bt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function v(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1;const _=v(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(y,M){const _=v(M);_&&(_.isCubeTexture||_.mapping===mr)?(h===void 0&&(h=new tt(new re(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:Is(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ui.copy(M.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Ui)),h.material.toneMapped=ae.getTransfer(_.colorSpace)!==xe,(u!==_||d!==_.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tt(new Be(2,2),new Se({name:"BackgroundMaterial",uniforms:Is(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(Go,zh(o)),n.buffers.color.setClear(Go.r,Go.g,Go.b,M,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m,dispose:x}}function jp(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(S,A,P,L,U){let F=!1;const z=u(L,P,A);s!==z&&(s=z,c(s.object)),F=f(S,L,P,U),F&&v(S,L,P,U),U!==null&&t.update(U,o.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,M(S,A,P,L),U!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return o.createVertexArray()}function c(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function u(S,A,P){const L=P.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let F=U[A.id];F===void 0&&(F={},U[A.id]=F);let z=F[L];return z===void 0&&(z=d(l()),F[L]=z),z}function d(S){const A=[],P=[],L=[];for(let U=0;U<e;U++)A[U]=0,P[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,A,P,L){const U=s.attributes,F=A.attributes;let z=0;const B=P.getAttributes();for(const N in B)if(B[N].location>=0){const J=U[N];let ut=F[N];if(ut===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),J===void 0||J.attribute!==ut||ut&&J.data!==ut.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function v(S,A,P,L){const U={},F=A.attributes;let z=0;const B=P.getAttributes();for(const N in B)if(B[N].location>=0){let J=F[N];J===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const ut={};ut.attribute=J,J&&J.data&&(ut.data=J.data),U[N]=ut,z++}s.attributes=U,s.attributesNum=z,s.index=L}function g(){const S=s.newAttributes;for(let A=0,P=S.length;A<P;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const P=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;P[S]=1,L[S]===0&&(o.enableVertexAttribArray(S),L[S]=1),U[S]!==A&&(o.vertexAttribDivisor(S,A),U[S]=A)}function x(){const S=s.newAttributes,A=s.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==S[P]&&(o.disableVertexAttribArray(P),A[P]=0)}function y(S,A,P,L,U,F,z){z===!0?o.vertexAttribIPointer(S,A,P,U,F):o.vertexAttribPointer(S,A,P,L,U,F)}function M(S,A,P,L){g();const U=L.attributes,F=P.getAttributes(),z=A.defaultAttributeValues;for(const B in F){const N=F[B];if(N.location>=0){let Y=U[B];if(Y===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const J=Y.normalized,ut=Y.itemSize,Tt=t.get(Y);if(Tt===void 0)continue;const _t=Tt.buffer,Rt=Tt.type,St=Tt.bytesPerElement,$=Rt===o.INT||Rt===o.UNSIGNED_INT||Y.gpuType===pl;if(Y.isInterleavedBufferAttribute){const Q=Y.data,at=Q.stride,yt=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let gt=0;gt<N.locationSize;gt++)p(N.location+gt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let gt=0;gt<N.locationSize;gt++)y(N.location+gt,ut/N.locationSize,Rt,J,at*St,(yt+ut/N.locationSize*gt)*St,$)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)p(N.location+Q,Y.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let Q=0;Q<N.locationSize;Q++)y(N.location+Q,ut/N.locationSize,Rt,J,ut*St,ut/N.locationSize*Q*St,$)}}else if(z!==void 0){const J=z[B];if(J!==void 0)switch(J.length){case 2:o.vertexAttrib2fv(N.location,J);break;case 3:o.vertexAttrib3fv(N.location,J);break;case 4:o.vertexAttrib4fv(N.location,J);break;default:o.vertexAttrib1fv(N.location,J)}}}}x()}function _(){C();for(const S in n){const A=n[S];for(const P in A){const L=A[P];for(const U in L)h(L[U].object),delete L[U];delete A[P]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const P in A){const L=A[P];for(const U in L)h(L[U].object),delete L[U];delete A[P]}delete n[S.id]}function T(S){for(const A in n){const P=n[A];if(P[S.id]===void 0)continue;const L=P[S.id];for(const U in L)h(L[U].object),delete L[U];delete P[S.id]}}function C(){b(),r=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Jp(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qp(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Nn&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vn&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!C)}function l(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),M=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),_=v>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:_,maxSamples:w}}function tm(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Bi,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=o.get(u);if(!i||v===null||v.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,y=x*4;let M=p.clippingState||null;l.value=M,M=h(v,d,y,f);for(let _=0;_!==y;++_)M[_]=e[_];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==g;++y,M+=4)r.copy(u[y]).applyMatrix4(x,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function em(o){let t=new WeakMap;function e(r,a){return a===Ea?r.mapping=Ts:a===Ta&&(r.mapping=As),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ea||a===Ta)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Ld(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ys=4,Tc=[.125,.215,.35,.446,.526,.582],Gi=20,Kr=new Il,Ac=new bt;let jr=null,Jr=0,Qr=0,ta=!1;const zi=(1+Math.sqrt(5))/2,vs=1/zi,Cc=[new D(-zi,vs,0),new D(zi,vs,0),new D(-vs,0,zi),new D(vs,0,zi),new D(0,zi,-vs),new D(0,zi,vs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],nm=new D;class sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=nm}=s;jr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,Jr,Qr),this._renderer.xr.enabled=ta,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:hn,format:Nn,colorSpace:Ps,depthBuffer:!1},i=Rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(s)),this._blurMaterial=sm(s,t,e)}return i}_compileMaterial(t){const e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,n,i,s){const l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ac),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const g=new Ye({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new tt(new re,g);let p=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(Ac),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;Vo(i,M*_,y>2?_:0,_,_),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ts||t.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cc[(i-s-1)%Cc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),g=s/v,m=isFinite(s)?1+Math.floor(h*g):Gi;m>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const p=[];let x=0;for(let T=0;T<Gi;++T){const C=T/g,b=Math.exp(-C*C/2);p.push(b),T===0?x+=b:T<m&&(x+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-n;const M=this._sizeLods[i],_=3*M*(i>y-ys?i-y+ys:0),w=4*(this._cubeSize-M);Vo(e,_,w,3*M,2*M),l.setRenderTarget(e),l.render(u,Kr)}}function im(o){const t=[],e=[],n=[];let i=o;const s=o-ys+1+Tc.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-ys?l=Tc[r-o+ys-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),y=new Float32Array(m*v*f),M=new Float32Array(p*v*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,C=w>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(b,g*v*w),y.set(d,m*v*w);const S=[w,w,w,w,w,w];M.set(S,p*v*w)}const _=new fe;_.setAttribute("position",new ve(x,g)),_.setAttribute("uv",new ve(y,m)),_.setAttribute("faceIndex",new ve(M,p)),t.push(_),i>ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rc(o,t,e){const n=new tn(o,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vo(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function sm(o,t,e){const n=new Float32Array(Gi),i=new D(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:Je,depthTest:!1,depthWrite:!1})}function Pc(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:Je,depthTest:!1,depthWrite:!1})}function Dc(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Je,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function om(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ea||l===Ta,h=l===Ts||l===As;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new sl(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new sl(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function rm(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function am(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let y=0,M=x.length;y<M;y+=3){const _=x[y+0],w=x[y+1],T=x[y+2];d.push(_,w,w,T,T,_)}}else if(v!==void 0){const x=v.array;g=v.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const _=y+0,w=y+1,T=y+2;d.push(_,w,w,T,T,_)}}else return;const m=new(Lh(d)?Bh:Oh)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lm(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,v){v!==0&&(o.drawElementsInstanced(n,f,s,d*r,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cm(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hm(o,t,e){const n=new WeakMap,i=new we;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*w*4*u),C=new Uh(T,_,w,u);C.type=Un,C.needsUpdate=!0;const b=M*4;for(let A=0;A<u;A++){const P=p[A],L=x[A],U=y[A],F=_*w*4*A;for(let z=0;z<P.count;z++){const B=z*b;v===!0&&(i.fromBufferAttribute(P,z),T[F+B+0]=i.x,T[F+B+1]=i.y,T[F+B+2]=i.z,T[F+B+3]=0),g===!0&&(i.fromBufferAttribute(L,z),T[F+B+4]=i.x,T[F+B+5]=i.y,T[F+B+6]=i.z,T[F+B+7]=0),m===!0&&(i.fromBufferAttribute(U,z),T[F+B+8]=i.x,T[F+B+9]=i.y,T[F+B+10]=i.z,T[F+B+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new ht(_,w)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(o,"morphTargetBaseInfluence",g),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function um(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const jh=new Qe,Ic=new El(1,1),Jh=new Uh,Qh=new vd,tu=new Gh,Lc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),kc=new Float32Array(4);function ks(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Lc[i];if(s===void 0&&(s=new Float32Array(i),Lc[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Ge(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function Ve(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function vr(o,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function dm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function fm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;o.uniform2fv(this.addr,t),Ve(e,t)}}function pm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;o.uniform3fv(this.addr,t),Ve(e,t)}}function mm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;o.uniform4fv(this.addr,t),Ve(e,t)}}function gm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;kc.set(n),o.uniformMatrix2fv(this.addr,!1,kc),Ve(e,n)}}function vm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Fc.set(n),o.uniformMatrix3fv(this.addr,!1,Fc),Ve(e,n)}}function Mm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Nc.set(n),o.uniformMatrix4fv(this.addr,!1,Nc),Ve(e,n)}}function xm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function _m(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;o.uniform2iv(this.addr,t),Ve(e,t)}}function ym(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;o.uniform3iv(this.addr,t),Ve(e,t)}}function wm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;o.uniform4iv(this.addr,t),Ve(e,t)}}function bm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Sm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;o.uniform2uiv(this.addr,t),Ve(e,t)}}function Em(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;o.uniform3uiv(this.addr,t),Ve(e,t)}}function Tm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;o.uniform4uiv(this.addr,t),Ve(e,t)}}function Am(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Ic.compareFunction=Ih,s=Ic):s=jh,e.setTexture2D(t||s,i)}function Cm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qh,i)}function Rm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||tu,i)}function Pm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jh,i)}function Dm(o){switch(o){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return xm;case 35667:case 35671:return _m;case 35668:case 35672:return ym;case 35669:case 35673:return wm;case 5125:return bm;case 36294:return Sm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Im(o,t){o.uniform1fv(this.addr,t)}function Lm(o,t){const e=ks(t,this.size,2);o.uniform2fv(this.addr,e)}function Um(o,t){const e=ks(t,this.size,3);o.uniform3fv(this.addr,e)}function Nm(o,t){const e=ks(t,this.size,4);o.uniform4fv(this.addr,e)}function Fm(o,t){const e=ks(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function km(o,t){const e=ks(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Om(o,t){const e=ks(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Bm(o,t){o.uniform1iv(this.addr,t)}function zm(o,t){o.uniform2iv(this.addr,t)}function Hm(o,t){o.uniform3iv(this.addr,t)}function Gm(o,t){o.uniform4iv(this.addr,t)}function Vm(o,t){o.uniform1uiv(this.addr,t)}function Wm(o,t){o.uniform2uiv(this.addr,t)}function Xm(o,t){o.uniform3uiv(this.addr,t)}function Ym(o,t){o.uniform4uiv(this.addr,t)}function qm(o,t,e){const n=this.cache,i=t.length,s=vr(e,i);Ge(n,s)||(o.uniform1iv(this.addr,s),Ve(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||jh,s[r])}function $m(o,t,e){const n=this.cache,i=t.length,s=vr(e,i);Ge(n,s)||(o.uniform1iv(this.addr,s),Ve(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Qh,s[r])}function Zm(o,t,e){const n=this.cache,i=t.length,s=vr(e,i);Ge(n,s)||(o.uniform1iv(this.addr,s),Ve(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||tu,s[r])}function Km(o,t,e){const n=this.cache,i=t.length,s=vr(e,i);Ge(n,s)||(o.uniform1iv(this.addr,s),Ve(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Jh,s[r])}function jm(o){switch(o){case 5126:return Im;case 35664:return Lm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return km;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Km}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}}class Qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}}class tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function Oc(o,t){o.seq.push(t),o.map[t.id]=t}function eg(o,t,e){const n=o.name,i=n.length;for(ea.lastIndex=0;;){const s=ea.exec(n),r=ea.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Oc(e,c===void 0?new Jm(a,o,t):new Qm(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new tg(a),Oc(e,u)),e=u}}}class ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);eg(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Bc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const ng=37297;let ig=0;function sg(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const zc=new Jt;function og(o){ae._getMatrix(zc,ae.workingColorSpace,o);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(o)){case lr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Hc(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sg(o.getShaderSource(t),a)}else return s}function rg(o,t){const e=og(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ag(o,t){let e;switch(t){case vh:e="Linear";break;case Mh:e="Reinhard";break;case xh:e="Cineon";break;case fl:e="ACESFilmic";break;case yh:e="AgX";break;case wh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wo=new D;function lg(){ae.getLuminanceCoefficients(Wo);const o=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function hg(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Qs(o){return o!==""}function Gc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(o){return o.replace(dg,pg)}const fg=new Map;function pg(o,t){let e=te[t];if(e===void 0){const n=fg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}const mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(o){return o.replace(mg,gg)}function gg(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xc(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xg(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function _g(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function yg(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wg(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=vg(e),c=Mg(e),h=xg(e),u=_g(e),d=yg(e),f=cg(e),v=hg(s),g=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?te.tonemapping_pars_fragment:"",e.toneMapping!==bi?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),r=ol(r),r=Gc(r,e),r=Vc(r,e),a=ol(a),a=Gc(a,e),a=Vc(a,e),r=Wc(r),a=Wc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+r,M=x+p+a,_=Bc(i,i.VERTEX_SHADER,y),w=Bc(i,i.FRAGMENT_SHADER,M);i.attachShader(g,_),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(A){if(o.debug.checkShaderErrors){const P=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(_)||"",U=i.getShaderInfoLog(w)||"",F=P.trim(),z=L.trim(),B=U.trim();let N=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(N=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,g,_,w);else{const J=Hc(i,_,"vertex"),ut=Hc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+J+`
`+ut)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||B==="")&&(Y=!1);Y&&(A.diagnostics={runnable:N,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(_),i.deleteShader(w),C=new ir(i,g),b=ug(i,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,ng)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}let bg=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Eg(t),e.set(t,n)),n}}class Eg{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}}function Tg(o,t,e,n,i,s,r){const a=new Fh,l=new Sg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,P,L){const U=P.fog,F=L.geometry,z=b.isMeshStandardMaterial?P.environment:null,B=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),N=B&&B.mapping===mr?B.image.height:null,Y=v[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=J!==void 0?J.length:0;let Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let _t,Rt,St,$;if(Y){const me=zn[Y];_t=me.vertexShader,Rt=me.fragmentShader}else _t=b.vertexShader,Rt=b.fragmentShader,l.update(b),St=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);const Q=o.getRenderTarget(),at=o.state.buffers.depth.getReversed(),yt=L.isInstancedMesh===!0,gt=L.isBatchedMesh===!0,Yt=!!b.map,Ne=!!b.matcap,k=!!B,ue=!!b.aoMap,Bt=!!b.lightMap,Ft=!!b.bumpMap,dt=!!b.normalMap,pe=!!b.displacementMap,wt=!!b.emissiveMap,Vt=!!b.metalnessMap,Ee=!!b.roughnessMap,le=b.anisotropy>0,I=b.clearcoat>0,E=b.dispersion>0,O=b.iridescence>0,V=b.sheen>0,Z=b.transmission>0,G=le&&!!b.anisotropyMap,et=I&&!!b.clearcoatMap,nt=I&&!!b.clearcoatNormalMap,At=I&&!!b.clearcoatRoughnessMap,Lt=O&&!!b.iridescenceMap,lt=O&&!!b.iridescenceThicknessMap,Mt=V&&!!b.sheenColorMap,zt=V&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,mt=!!b.specularColorMap,Wt=!!b.specularIntensityMap,H=Z&&!!b.transmissionMap,ot=Z&&!!b.thicknessMap,ft=!!b.gradientMap,Ct=!!b.alphaMap,rt=b.alphaTest>0,it=!!b.alphaHash,Dt=!!b.extensions;let Zt=bi;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Zt=o.toneMapping);const Te={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:Rt,defines:b.defines,customVertexShaderID:St,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:gt,batchingColor:gt&&L._colorsTexture!==null,instancing:yt,instancingColor:yt&&L.instanceColor!==null,instancingMorph:yt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?o.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Ne,envMap:k,envMapMode:k&&B.mapping,envMapCubeUVHeight:N,aoMap:ue,lightMap:Bt,bumpMap:Ft,normalMap:dt,displacementMap:d&&pe,emissiveMap:wt,normalMapObjectSpace:dt&&b.normalMapType===zu,normalMapTangentSpace:dt&&b.normalMapType===_l,metalnessMap:Vt,roughnessMap:Ee,anisotropy:le,anisotropyMap:G,clearcoat:I,clearcoatMap:et,clearcoatNormalMap:nt,clearcoatRoughnessMap:At,dispersion:E,iridescence:O,iridescenceMap:Lt,iridescenceThicknessMap:lt,sheen:V,sheenColorMap:Mt,sheenRoughnessMap:zt,specularMap:Ut,specularColorMap:mt,specularIntensityMap:Wt,transmission:Z,transmissionMap:H,thicknessMap:ot,gradientMap:ft,opaque:b.transparent===!1&&b.blending===qi&&b.alphaToCoverage===!1,alphaMap:Ct,alphaTest:rt,alphaHash:it,combine:b.combine,mapUv:Yt&&g(b.map.channel),aoMapUv:ue&&g(b.aoMap.channel),lightMapUv:Bt&&g(b.lightMap.channel),bumpMapUv:Ft&&g(b.bumpMap.channel),normalMapUv:dt&&g(b.normalMap.channel),displacementMapUv:pe&&g(b.displacementMap.channel),emissiveMapUv:wt&&g(b.emissiveMap.channel),metalnessMapUv:Vt&&g(b.metalnessMap.channel),roughnessMapUv:Ee&&g(b.roughnessMap.channel),anisotropyMapUv:G&&g(b.anisotropyMap.channel),clearcoatMapUv:et&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(b.sheenRoughnessMap.channel),specularMapUv:Ut&&g(b.specularMap.channel),specularColorMapUv:mt&&g(b.specularColorMap.channel),specularIntensityMapUv:Wt&&g(b.specularIntensityMap.channel),transmissionMapUv:H&&g(b.transmissionMap.channel),thicknessMapUv:ot&&g(b.thicknessMap.channel),alphaMapUv:Ct&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(dt||le),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Yt||Ct),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Tt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&A.length>0,shadowMapType:o.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===de,flipSided:b.side===qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(o.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const S=v[b.type];let A;if(S){const P=zn[S];A=Gn.clone(P.uniforms)}else A=b.uniforms;return A}function _(b,S){let A;for(let P=0,L=h.length;P<L;P++){const U=h[P];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new wg(o,S,b,s),h.push(A)),A}function w(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:_,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function Ag(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Cg(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Yc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function qc(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,v,g,m){let p=o[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},o[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,v,g,m){const p=r(u,d,f,v,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=r(u,d,f,v,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Cg),n.length>1&&n.sort(d||Yc),i.length>1&&i.sort(d||Yc)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Rg(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new qc,o.set(n,[r])):i>=s.length?(r=new qc,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function Pg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return o[t.id]=e,e}}}function Dg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Ig=0;function Lg(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Ug(o){const t=new Pg,e=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new he,r=new he;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,y=0,M=0,_=0,w=0,T=0;c.sort(Lg);for(let b=0,S=c.length;b<S;b++){const A=c[b],P=A.color,L=A.intensity,U=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*L,u+=P.g*L,d+=P.b*L;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],L);T++}else if(A.isDirectionalLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const B=A.shadow,N=e.get(A);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=A.shadow.matrix,x++}n.directional[f]=z,f++}else if(A.isSpotLight){const z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(P).multiplyScalar(L),z.distance=U,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[g]=z;const B=A.shadow;if(A.map&&(n.spotLightMap[_]=A.map,_++,B.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[g]=B.matrix,A.castShadow){const N=e.get(A);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=F,M++}g++}else if(A.isRectAreaLight){const z=t.get(A);z.color.copy(P).multiplyScalar(L),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=z,m++}else if(A.isPointLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const B=A.shadow,N=e.get(A);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=A.shadow.matrix,y++}n.point[v]=z,v++}else if(A.isHemisphereLight){const z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(L),z.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=z,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==M||C.numSpotMaps!==_||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=f,C.pointLength=v,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=M,C.numSpotMaps=_,C.numLightProbes=T,n.version=Ig++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),r.identity(),s.copy(y.matrixWorld),s.premultiply(m),r.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function $c(o){const t=new Ug(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Ng(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new $c(o),t.set(i,[a])):s>=r.length?(a=new $c(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Og(o,t,e){let n=new Sl;const i=new ht,s=new ht,r=new we,a=new Zh({depthPacking:Dh}),l=new sf,c={},h=e.maxTextureSize,u={[ai]:qe,[qe]:ai,[de]:de},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Fg,fragmentShader:kg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new fe;v.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new tt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=o.getRenderTarget(),S=o.getActiveCubeFace(),A=o.getActiveMipmapLevel(),P=o.state;P.setBlending(Je),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==jn&&this.type===jn,U=p===jn&&this.type!==jn;for(let F=0,z=w.length;F<z;F++){const B=w[F],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const Y=N.getFrameExtents();if(i.multiply(Y),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,N.mapSize.y=s.y)),N.map===null||L===!0||U===!0){const ut=this.type!==jn?{minFilter:$e,magFilter:$e}:{};N.map!==null&&N.map.dispose(),N.map=new tn(i.x,i.y,ut),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}o.setRenderTarget(N.map),o.clear();const J=N.getViewportCount();for(let ut=0;ut<J;ut++){const Tt=N.getViewport(ut);r.set(s.x*Tt.x,s.y*Tt.y,s.x*Tt.z,s.y*Tt.w),P.viewport(r),N.updateMatrices(B,ut),n=N.getFrustum(),M(T,C,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===jn&&x(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(b,S,A)};function x(w,T){const C=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new tn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(T,null,C,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(T,null,C,f,g,null)}function y(w,T,C,b){let S=null;const A=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=C.isPointLight===!0?l:a,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=S.uuid,L=T.uuid;let U=c[P];U===void 0&&(U={},c[P]=U);let F=U[L];F===void 0&&(F=S.clone(),U[L]=F,T.addEventListener("dispose",_)),S=F}if(S.visible=T.visible,S.wireframe=T.wireframe,b===jn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=o.properties.get(S);P.light=C}return S}function M(w,T,C,b,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const L=t.update(w),U=w.material;if(Array.isArray(U)){const F=L.groups;for(let z=0,B=F.length;z<B;z++){const N=F[z],Y=U[N.materialIndex];if(Y&&Y.visible){const J=y(w,Y,b,S);w.onBeforeShadow(o,w,T,C,L,J,N),o.renderBufferDirect(C,null,L,J,w,N),w.onAfterShadow(o,w,T,C,L,J,N)}}}else if(U.visible){const F=y(w,U,b,S);w.onBeforeShadow(o,w,T,C,L,F,null),o.renderBufferDirect(C,null,L,F,w,null),w.onAfterShadow(o,w,T,C,L,F,null)}}const P=w.children;for(let L=0,U=P.length;L<U;L++)M(P[L],T,C,b,S)}function _(w){w.target.removeEventListener("dispose",_);for(const C in c){const b=c[C],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Bg={[Ma]:xa,[_a]:ba,[ya]:Sa,[Es]:wa,[xa]:Ma,[ba]:_a,[Sa]:ya,[wa]:Es};function zg(o,t){function e(){let H=!1;const ot=new we;let ft=null;const Ct=new we(0,0,0,0);return{setMask:function(rt){ft!==rt&&!H&&(o.colorMask(rt,rt,rt,rt),ft=rt)},setLocked:function(rt){H=rt},setClear:function(rt,it,Dt,Zt,Te){Te===!0&&(rt*=Zt,it*=Zt,Dt*=Zt),ot.set(rt,it,Dt,Zt),Ct.equals(ot)===!1&&(o.clearColor(rt,it,Dt,Zt),Ct.copy(ot))},reset:function(){H=!1,ft=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,ot=!1,ft=null,Ct=null,rt=null;return{setReversed:function(it){if(ot!==it){const Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ot=it;const Zt=rt;rt=null,this.setClear(Zt)}},getReversed:function(){return ot},setTest:function(it){it?Q(o.DEPTH_TEST):at(o.DEPTH_TEST)},setMask:function(it){ft!==it&&!H&&(o.depthMask(it),ft=it)},setFunc:function(it){if(ot&&(it=Bg[it]),Ct!==it){switch(it){case Ma:o.depthFunc(o.NEVER);break;case xa:o.depthFunc(o.ALWAYS);break;case _a:o.depthFunc(o.LESS);break;case Es:o.depthFunc(o.LEQUAL);break;case ya:o.depthFunc(o.EQUAL);break;case wa:o.depthFunc(o.GEQUAL);break;case ba:o.depthFunc(o.GREATER);break;case Sa:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ct=it}},setLocked:function(it){H=it},setClear:function(it){rt!==it&&(ot&&(it=1-it),o.clearDepth(it),rt=it)},reset:function(){H=!1,ft=null,Ct=null,rt=null,ot=!1}}}function i(){let H=!1,ot=null,ft=null,Ct=null,rt=null,it=null,Dt=null,Zt=null,Te=null;return{setTest:function(me){H||(me?Q(o.STENCIL_TEST):at(o.STENCIL_TEST))},setMask:function(me){ot!==me&&!H&&(o.stencilMask(me),ot=me)},setFunc:function(me,Xn,On){(ft!==me||Ct!==Xn||rt!==On)&&(o.stencilFunc(me,Xn,On),ft=me,Ct=Xn,rt=On)},setOp:function(me,Xn,On){(it!==me||Dt!==Xn||Zt!==On)&&(o.stencilOp(me,Xn,On),it=me,Dt=Xn,Zt=On)},setLocked:function(me){H=me},setClear:function(me){Te!==me&&(o.clearStencil(me),Te=me)},reset:function(){H=!1,ot=null,ft=null,Ct=null,rt=null,it=null,Dt=null,Zt=null,Te=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,M=null,_=null,w=null,T=new bt(0,0,0),C=0,b=!1,S=null,A=null,P=null,L=null,U=null;const F=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const N=o.getParameter(o.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=B>=2);let Y=null,J={};const ut=o.getParameter(o.SCISSOR_BOX),Tt=o.getParameter(o.VIEWPORT),_t=new we().fromArray(ut),Rt=new we().fromArray(Tt);function St(H,ot,ft,Ct){const rt=new Uint8Array(4),it=o.createTexture();o.bindTexture(H,it),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Dt=0;Dt<ft;Dt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(ot,0,o.RGBA,1,1,Ct,0,o.RGBA,o.UNSIGNED_BYTE,rt):o.texImage2D(ot+Dt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,rt);return it}const $={};$[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(o.DEPTH_TEST),r.setFunc(Es),Ft(!1),dt(Wl),Q(o.CULL_FACE),ue(Je);function Q(H){h[H]!==!0&&(o.enable(H),h[H]=!0)}function at(H){h[H]!==!1&&(o.disable(H),h[H]=!1)}function yt(H,ot){return u[H]!==ot?(o.bindFramebuffer(H,ot),u[H]=ot,H===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=ot),H===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=ot),!0):!1}function gt(H,ot){let ft=f,Ct=!1;if(H){ft=d.get(ot),ft===void 0&&(ft=[],d.set(ot,ft));const rt=H.textures;if(ft.length!==rt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let it=0,Dt=rt.length;it<Dt;it++)ft[it]=o.COLOR_ATTACHMENT0+it;ft.length=rt.length,Ct=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,Ct=!0);Ct&&o.drawBuffers(ft)}function Yt(H){return v!==H?(o.useProgram(H),v=H,!0):!1}const Ne={[Qn]:o.FUNC_ADD,[wu]:o.FUNC_SUBTRACT,[bu]:o.FUNC_REVERSE_SUBTRACT};Ne[Su]=o.MIN,Ne[Eu]=o.MAX;const k={[ma]:o.ZERO,[Tu]:o.ONE,[Au]:o.SRC_COLOR,[ga]:o.SRC_ALPHA,[Du]:o.SRC_ALPHA_SATURATE,[mh]:o.DST_COLOR,[ph]:o.DST_ALPHA,[Cu]:o.ONE_MINUS_SRC_COLOR,[va]:o.ONE_MINUS_SRC_ALPHA,[Pu]:o.ONE_MINUS_DST_COLOR,[Ru]:o.ONE_MINUS_DST_ALPHA,[Iu]:o.CONSTANT_COLOR,[Lu]:o.ONE_MINUS_CONSTANT_COLOR,[Uu]:o.CONSTANT_ALPHA,[Nu]:o.ONE_MINUS_CONSTANT_ALPHA};function ue(H,ot,ft,Ct,rt,it,Dt,Zt,Te,me){if(H===Je){g===!0&&(at(o.BLEND),g=!1);return}if(g===!1&&(Q(o.BLEND),g=!0),H!==fh){if(H!==m||me!==b){if((p!==Qn||M!==Qn)&&(o.blendEquation(o.FUNC_ADD),p=Qn,M=Qn),me)switch(H){case qi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ke:o.blendFunc(o.ONE,o.ONE);break;case Xl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yl:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case qi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ke:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,y=null,_=null,w=null,T.set(0,0,0),C=0,m=H,b=me}return}rt=rt||ot,it=it||ft,Dt=Dt||Ct,(ot!==p||rt!==M)&&(o.blendEquationSeparate(Ne[ot],Ne[rt]),p=ot,M=rt),(ft!==x||Ct!==y||it!==_||Dt!==w)&&(o.blendFuncSeparate(k[ft],k[Ct],k[it],k[Dt]),x=ft,y=Ct,_=it,w=Dt),(Zt.equals(T)===!1||Te!==C)&&(o.blendColor(Zt.r,Zt.g,Zt.b,Te),T.copy(Zt),C=Te),m=H,b=!1}function Bt(H,ot){H.side===de?at(o.CULL_FACE):Q(o.CULL_FACE);let ft=H.side===qe;ot&&(ft=!ft),Ft(ft),H.blending===qi&&H.transparent===!1?ue(Je):ue(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);const Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),wt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(o.SAMPLE_ALPHA_TO_COVERAGE):at(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(H){S!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),S=H)}function dt(H){H!==_u?(Q(o.CULL_FACE),H!==A&&(H===Wl?o.cullFace(o.BACK):H===yu?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):at(o.CULL_FACE),A=H}function pe(H){H!==P&&(z&&o.lineWidth(H),P=H)}function wt(H,ot,ft){H?(Q(o.POLYGON_OFFSET_FILL),(L!==ot||U!==ft)&&(o.polygonOffset(ot,ft),L=ot,U=ft)):at(o.POLYGON_OFFSET_FILL)}function Vt(H){H?Q(o.SCISSOR_TEST):at(o.SCISSOR_TEST)}function Ee(H){H===void 0&&(H=o.TEXTURE0+F-1),Y!==H&&(o.activeTexture(H),Y=H)}function le(H,ot,ft){ft===void 0&&(Y===null?ft=o.TEXTURE0+F-1:ft=Y);let Ct=J[ft];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[ft]=Ct),(Ct.type!==H||Ct.texture!==ot)&&(Y!==ft&&(o.activeTexture(ft),Y=ft),o.bindTexture(H,ot||$[H]),Ct.type=H,Ct.texture=ot)}function I(){const H=J[Y];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function O(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(H){_t.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),_t.copy(H))}function zt(H){Rt.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),Rt.copy(H))}function Ut(H,ot){let ft=c.get(ot);ft===void 0&&(ft=new WeakMap,c.set(ot,ft));let Ct=ft.get(H);Ct===void 0&&(Ct=o.getUniformBlockIndex(ot,H.name),ft.set(H,Ct))}function mt(H,ot){const Ct=c.get(ot).get(H);l.get(ot)!==Ct&&(o.uniformBlockBinding(ot,Ct,H.__bindingPointIndex),l.set(ot,Ct))}function Wt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},Y=null,J={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,M=null,_=null,w=null,T=new bt(0,0,0),C=0,b=!1,S=null,A=null,P=null,L=null,U=null,_t.set(0,0,o.canvas.width,o.canvas.height),Rt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Q,disable:at,bindFramebuffer:yt,drawBuffers:gt,useProgram:Yt,setBlending:ue,setMaterial:Bt,setFlipSided:Ft,setCullFace:dt,setLineWidth:pe,setPolygonOffset:wt,setScissorTest:Vt,activeTexture:Ee,bindTexture:le,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:O,texImage2D:Lt,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:mt,texStorage2D:nt,texStorage3D:At,texSubImage2D:V,texSubImage3D:Z,compressedTexSubImage2D:G,compressedTexSubImage3D:et,scissor:Mt,viewport:zt,reset:Wt}}function Hg(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,E){return f?new OffscreenCanvas(I,E):hr("canvas")}function g(I,E,O){let V=1;const Z=le(I);if((Z.width>O||Z.height>O)&&(V=O/Math.max(Z.width,Z.height)),V<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const G=Math.floor(V*Z.width),et=Math.floor(V*Z.height);u===void 0&&(u=v(G,et));const nt=E?v(G,et):u;return nt.width=G,nt.height=et,nt.getContext("2d").drawImage(I,0,0,G,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+G+"x"+et+")."),nt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){o.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(I,E,O,V,Z=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let G=E;if(E===o.RED&&(O===o.FLOAT&&(G=o.R32F),O===o.HALF_FLOAT&&(G=o.R16F),O===o.UNSIGNED_BYTE&&(G=o.R8)),E===o.RED_INTEGER&&(O===o.UNSIGNED_BYTE&&(G=o.R8UI),O===o.UNSIGNED_SHORT&&(G=o.R16UI),O===o.UNSIGNED_INT&&(G=o.R32UI),O===o.BYTE&&(G=o.R8I),O===o.SHORT&&(G=o.R16I),O===o.INT&&(G=o.R32I)),E===o.RG&&(O===o.FLOAT&&(G=o.RG32F),O===o.HALF_FLOAT&&(G=o.RG16F),O===o.UNSIGNED_BYTE&&(G=o.RG8)),E===o.RG_INTEGER&&(O===o.UNSIGNED_BYTE&&(G=o.RG8UI),O===o.UNSIGNED_SHORT&&(G=o.RG16UI),O===o.UNSIGNED_INT&&(G=o.RG32UI),O===o.BYTE&&(G=o.RG8I),O===o.SHORT&&(G=o.RG16I),O===o.INT&&(G=o.RG32I)),E===o.RGB_INTEGER&&(O===o.UNSIGNED_BYTE&&(G=o.RGB8UI),O===o.UNSIGNED_SHORT&&(G=o.RGB16UI),O===o.UNSIGNED_INT&&(G=o.RGB32UI),O===o.BYTE&&(G=o.RGB8I),O===o.SHORT&&(G=o.RGB16I),O===o.INT&&(G=o.RGB32I)),E===o.RGBA_INTEGER&&(O===o.UNSIGNED_BYTE&&(G=o.RGBA8UI),O===o.UNSIGNED_SHORT&&(G=o.RGBA16UI),O===o.UNSIGNED_INT&&(G=o.RGBA32UI),O===o.BYTE&&(G=o.RGBA8I),O===o.SHORT&&(G=o.RGBA16I),O===o.INT&&(G=o.RGBA32I)),E===o.RGB&&(O===o.UNSIGNED_INT_5_9_9_9_REV&&(G=o.RGB9_E5),O===o.UNSIGNED_INT_10F_11F_11F_REV&&(G=o.R11F_G11F_B10F)),E===o.RGBA){const et=Z?lr:ae.getTransfer(V);O===o.FLOAT&&(G=o.RGBA32F),O===o.HALF_FLOAT&&(G=o.RGBA16F),O===o.UNSIGNED_BYTE&&(G=et===xe?o.SRGB8_ALPHA8:o.RGBA8),O===o.UNSIGNED_SHORT_4_4_4_4&&(G=o.RGBA4),O===o.UNSIGNED_SHORT_5_5_5_1&&(G=o.RGB5_A1)}return(G===o.R16F||G===o.R32F||G===o.RG16F||G===o.RG32F||G===o.RGBA16F||G===o.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function M(I,E){let O;return I?E===null||E===Ki||E===Cs?O=o.DEPTH24_STENCIL8:E===Un?O=o.DEPTH32F_STENCIL8:E===ro&&(O=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===Cs?O=o.DEPTH_COMPONENT24:E===Un?O=o.DEPTH_COMPONENT32F:E===ro&&(O=o.DEPTH_COMPONENT16),O}function _(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){const E=I.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&h.delete(E)}function T(I){const E=I.target;E.removeEventListener("dispose",T),S(E)}function C(I){const E=n.get(I);if(E.__webglInit===void 0)return;const O=I.source,V=d.get(O);if(V){const Z=V[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(I),Object.keys(V).length===0&&d.delete(O)}n.remove(I)}function b(I){const E=n.get(I);o.deleteTexture(E.__webglTexture);const O=I.source,V=d.get(O);delete V[E.__cacheKey],r.memory.textures--}function S(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(E.__webglFramebuffer[V]))for(let Z=0;Z<E.__webglFramebuffer[V].length;Z++)o.deleteFramebuffer(E.__webglFramebuffer[V][Z]);else o.deleteFramebuffer(E.__webglFramebuffer[V]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[V])}else{if(Array.isArray(E.__webglFramebuffer))for(let V=0;V<E.__webglFramebuffer.length;V++)o.deleteFramebuffer(E.__webglFramebuffer[V]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let V=0;V<E.__webglColorRenderbuffer.length;V++)E.__webglColorRenderbuffer[V]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[V]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=I.textures;for(let V=0,Z=O.length;V<Z;V++){const G=n.get(O[V]);G.__webglTexture&&(o.deleteTexture(G.__webglTexture),r.memory.textures--),n.remove(O[V])}n.remove(I)}let A=0;function P(){A=0}function L(){const I=A;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),A+=1,I}function U(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function F(I,E){const O=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){const V=I.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,I,E);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,O.__webglTexture,o.TEXTURE0+E)}function z(I,E){const O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){$(O,I,E);return}e.bindTexture(o.TEXTURE_2D_ARRAY,O.__webglTexture,o.TEXTURE0+E)}function B(I,E){const O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){$(O,I,E);return}e.bindTexture(o.TEXTURE_3D,O.__webglTexture,o.TEXTURE0+E)}function N(I,E){const O=n.get(I);if(I.version>0&&O.__version!==I.version){Q(O,I,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+E)}const Y={[En]:o.REPEAT,[ii]:o.CLAMP_TO_EDGE,[Aa]:o.MIRRORED_REPEAT},J={[$e]:o.NEAREST,[Ou]:o.NEAREST_MIPMAP_NEAREST,[vo]:o.NEAREST_MIPMAP_LINEAR,[Sn]:o.LINEAR,[yr]:o.LINEAR_MIPMAP_NEAREST,[Vi]:o.LINEAR_MIPMAP_LINEAR},ut={[Hu]:o.NEVER,[qu]:o.ALWAYS,[Gu]:o.LESS,[Ih]:o.LEQUAL,[Vu]:o.EQUAL,[Yu]:o.GEQUAL,[Wu]:o.GREATER,[Xu]:o.NOTEQUAL};function Tt(I,E){if(E.type===Un&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Sn||E.magFilter===yr||E.magFilter===vo||E.magFilter===Vi||E.minFilter===Sn||E.minFilter===yr||E.minFilter===vo||E.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,Y[E.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,Y[E.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,Y[E.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,J[E.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==vo&&E.minFilter!==Vi||E.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _t(I,E){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));const V=E.source;let Z=d.get(V);Z===void 0&&(Z={},d.set(V,Z));const G=U(E);if(G!==I.__cacheKey){Z[G]===void 0&&(Z[G]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[G].usedTimes++;const et=Z[I.__cacheKey];et!==void 0&&(Z[I.__cacheKey].usedTimes--,et.usedTimes===0&&b(E)),I.__cacheKey=G,I.__webglTexture=Z[G].texture}return O}function Rt(I,E,O){return Math.floor(Math.floor(I/O)/E)}function St(I,E,O,V){const G=I.updateRanges;if(G.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,O,V,E.data);else{G.sort((lt,Mt)=>lt.start-Mt.start);let et=0;for(let lt=1;lt<G.length;lt++){const Mt=G[et],zt=G[lt],Ut=Mt.start+Mt.count,mt=Rt(zt.start,E.width,4),Wt=Rt(Mt.start,E.width,4);zt.start<=Ut+1&&mt===Wt&&Rt(zt.start+zt.count-1,E.width,4)===mt?Mt.count=Math.max(Mt.count,zt.start+zt.count-Mt.start):(++et,G[et]=zt)}G.length=et+1;const nt=o.getParameter(o.UNPACK_ROW_LENGTH),At=o.getParameter(o.UNPACK_SKIP_PIXELS),Lt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let lt=0,Mt=G.length;lt<Mt;lt++){const zt=G[lt],Ut=Math.floor(zt.start/4),mt=Math.ceil(zt.count/4),Wt=Ut%E.width,H=Math.floor(Ut/E.width),ot=mt,ft=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),e.texSubImage2D(o.TEXTURE_2D,0,Wt,H,ot,ft,O,V,E.data)}I.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,At),o.pixelStorei(o.UNPACK_SKIP_ROWS,Lt)}}function $(I,E,O){let V=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(V=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(V=o.TEXTURE_3D);const Z=_t(I,E),G=E.source;e.bindTexture(V,I.__webglTexture,o.TEXTURE0+O);const et=n.get(G);if(G.version!==et.__version||Z===!0){e.activeTexture(o.TEXTURE0+O);const nt=ae.getPrimaries(ae.workingColorSpace),At=E.colorSpace===ti?null:ae.getPrimaries(E.colorSpace),Lt=E.colorSpace===ti||nt===At?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let lt=g(E.image,!1,i.maxTextureSize);lt=Ee(E,lt);const Mt=s.convert(E.format,E.colorSpace),zt=s.convert(E.type);let Ut=y(E.internalFormat,Mt,zt,E.colorSpace,E.isVideoTexture);Tt(V,E);let mt;const Wt=E.mipmaps,H=E.isVideoTexture!==!0,ot=et.__version===void 0||Z===!0,ft=G.dataReady,Ct=_(E,lt);if(E.isDepthTexture)Ut=M(E.format===Rs,E.type),ot&&(H?e.texStorage2D(o.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(o.TEXTURE_2D,0,Ut,lt.width,lt.height,0,Mt,zt,null));else if(E.isDataTexture)if(Wt.length>0){H&&ot&&e.texStorage2D(o.TEXTURE_2D,Ct,Ut,Wt[0].width,Wt[0].height);for(let rt=0,it=Wt.length;rt<it;rt++)mt=Wt[rt],H?ft&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,mt.width,mt.height,Mt,zt,mt.data):e.texImage2D(o.TEXTURE_2D,rt,Ut,mt.width,mt.height,0,Mt,zt,mt.data);E.generateMipmaps=!1}else H?(ot&&e.texStorage2D(o.TEXTURE_2D,Ct,Ut,lt.width,lt.height),ft&&St(E,lt,Mt,zt)):e.texImage2D(o.TEXTURE_2D,0,Ut,lt.width,lt.height,0,Mt,zt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&ot&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ct,Ut,Wt[0].width,Wt[0].height,lt.depth);for(let rt=0,it=Wt.length;rt<it;rt++)if(mt=Wt[rt],E.format!==Nn)if(Mt!==null)if(H){if(ft)if(E.layerUpdates.size>0){const Dt=Ec(mt.width,mt.height,E.format,E.type);for(const Zt of E.layerUpdates){const Te=mt.data.subarray(Zt*Dt/mt.data.BYTES_PER_ELEMENT,(Zt+1)*Dt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,Zt,mt.width,mt.height,1,Mt,Te)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,lt.depth,Mt,mt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,rt,Ut,mt.width,mt.height,lt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ft&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,lt.depth,Mt,zt,mt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,rt,Ut,mt.width,mt.height,lt.depth,0,Mt,zt,mt.data)}else{H&&ot&&e.texStorage2D(o.TEXTURE_2D,Ct,Ut,Wt[0].width,Wt[0].height);for(let rt=0,it=Wt.length;rt<it;rt++)mt=Wt[rt],E.format!==Nn?Mt!==null?H?ft&&e.compressedTexSubImage2D(o.TEXTURE_2D,rt,0,0,mt.width,mt.height,Mt,mt.data):e.compressedTexImage2D(o.TEXTURE_2D,rt,Ut,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ft&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,mt.width,mt.height,Mt,zt,mt.data):e.texImage2D(o.TEXTURE_2D,rt,Ut,mt.width,mt.height,0,Mt,zt,mt.data)}else if(E.isDataArrayTexture)if(H){if(ot&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ct,Ut,lt.width,lt.height,lt.depth),ft)if(E.layerUpdates.size>0){const rt=Ec(lt.width,lt.height,E.format,E.type);for(const it of E.layerUpdates){const Dt=lt.data.subarray(it*rt/lt.data.BYTES_PER_ELEMENT,(it+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,Mt,zt,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,zt,lt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,Mt,zt,lt.data);else if(E.isData3DTexture)H?(ot&&e.texStorage3D(o.TEXTURE_3D,Ct,Ut,lt.width,lt.height,lt.depth),ft&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,zt,lt.data)):e.texImage3D(o.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,Mt,zt,lt.data);else if(E.isFramebufferTexture){if(ot)if(H)e.texStorage2D(o.TEXTURE_2D,Ct,Ut,lt.width,lt.height);else{let rt=lt.width,it=lt.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(o.TEXTURE_2D,Dt,Ut,rt,it,0,Mt,zt,null),rt>>=1,it>>=1}}else if(Wt.length>0){if(H&&ot){const rt=le(Wt[0]);e.texStorage2D(o.TEXTURE_2D,Ct,Ut,rt.width,rt.height)}for(let rt=0,it=Wt.length;rt<it;rt++)mt=Wt[rt],H?ft&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,Mt,zt,mt):e.texImage2D(o.TEXTURE_2D,rt,Ut,Mt,zt,mt);E.generateMipmaps=!1}else if(H){if(ot){const rt=le(lt);e.texStorage2D(o.TEXTURE_2D,Ct,Ut,rt.width,rt.height)}ft&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt,zt,lt)}else e.texImage2D(o.TEXTURE_2D,0,Ut,Mt,zt,lt);m(E)&&p(V),et.__version=G.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,O){if(E.image.length!==6)return;const V=_t(I,E),Z=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+O);const G=n.get(Z);if(Z.version!==G.__version||V===!0){e.activeTexture(o.TEXTURE0+O);const et=ae.getPrimaries(ae.workingColorSpace),nt=E.colorSpace===ti?null:ae.getPrimaries(E.colorSpace),At=E.colorSpace===ti||et===nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let it=0;it<6;it++)!Lt&&!lt?Mt[it]=g(E.image[it],!0,i.maxCubemapSize):Mt[it]=lt?E.image[it].image:E.image[it],Mt[it]=Ee(E,Mt[it]);const zt=Mt[0],Ut=s.convert(E.format,E.colorSpace),mt=s.convert(E.type),Wt=y(E.internalFormat,Ut,mt,E.colorSpace),H=E.isVideoTexture!==!0,ot=G.__version===void 0||V===!0,ft=Z.dataReady;let Ct=_(E,zt);Tt(o.TEXTURE_CUBE_MAP,E);let rt;if(Lt){H&&ot&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Ct,Wt,zt.width,zt.height);for(let it=0;it<6;it++){rt=Mt[it].mipmaps;for(let Dt=0;Dt<rt.length;Dt++){const Zt=rt[Dt];E.format!==Nn?Ut!==null?H?ft&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Ut,Zt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,Wt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ft&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Ut,mt,Zt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,Wt,Zt.width,Zt.height,0,Ut,mt,Zt.data)}}}else{if(rt=E.mipmaps,H&&ot){rt.length>0&&Ct++;const it=le(Mt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Ct,Wt,it.width,it.height)}for(let it=0;it<6;it++)if(lt){H?ft&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Mt[it].width,Mt[it].height,Ut,mt,Mt[it].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Wt,Mt[it].width,Mt[it].height,0,Ut,mt,Mt[it].data);for(let Dt=0;Dt<rt.length;Dt++){const Te=rt[Dt].image[it].image;H?ft&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Te.width,Te.height,Ut,mt,Te.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,Wt,Te.width,Te.height,0,Ut,mt,Te.data)}}else{H?ft&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,mt,Mt[it]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Wt,Ut,mt,Mt[it]);for(let Dt=0;Dt<rt.length;Dt++){const Zt=rt[Dt];H?ft&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Ut,mt,Zt.image[it]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,Wt,Ut,mt,Zt.image[it])}}}m(E)&&p(o.TEXTURE_CUBE_MAP),G.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function at(I,E,O,V,Z,G){const et=s.convert(O.format,O.colorSpace),nt=s.convert(O.type),At=y(O.internalFormat,et,nt,O.colorSpace),Lt=n.get(E),lt=n.get(O);if(lt.__renderTarget=E,!Lt.__hasExternalTextures){const Mt=Math.max(1,E.width>>G),zt=Math.max(1,E.height>>G);Z===o.TEXTURE_3D||Z===o.TEXTURE_2D_ARRAY?e.texImage3D(Z,G,At,Mt,zt,E.depth,0,et,nt,null):e.texImage2D(Z,G,At,Mt,zt,0,et,nt,null)}e.bindFramebuffer(o.FRAMEBUFFER,I),wt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,V,Z,lt.__webglTexture,0,pe(E)):(Z===o.TEXTURE_2D||Z>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,V,Z,lt.__webglTexture,G),e.bindFramebuffer(o.FRAMEBUFFER,null)}function yt(I,E,O){if(o.bindRenderbuffer(o.RENDERBUFFER,I),E.depthBuffer){const V=E.depthTexture,Z=V&&V.isDepthTexture?V.type:null,G=M(E.stencilBuffer,Z),et=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=pe(E);wt(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nt,G,E.width,E.height):O?o.renderbufferStorageMultisample(o.RENDERBUFFER,nt,G,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,G,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,et,o.RENDERBUFFER,I)}else{const V=E.textures;for(let Z=0;Z<V.length;Z++){const G=V[Z],et=s.convert(G.format,G.colorSpace),nt=s.convert(G.type),At=y(G.internalFormat,et,nt,G.colorSpace),Lt=pe(E);O&&wt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,At,E.width,E.height):wt(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,At,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,At,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function gt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(E.depthTexture);V.__renderTarget=E,(!V.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const Z=V.__webglTexture,G=pe(E);if(E.depthTexture.format===ao)wt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Z,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Z,0);else if(E.depthTexture.format===Rs)wt(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Z,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Yt(I){const E=n.get(I),O=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const V=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),V){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,V.removeEventListener("dispose",Z)};V.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=V}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const V=I.texture.mipmaps;V&&V.length>0?gt(E.__webglFramebuffer[0],I):gt(E.__webglFramebuffer,I)}else if(O){E.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[V]),E.__webglDepthbuffer[V]===void 0)E.__webglDepthbuffer[V]=o.createRenderbuffer(),yt(E.__webglDepthbuffer[V],I,!1);else{const Z=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer[V];o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,Z,o.RENDERBUFFER,G)}}else{const V=I.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),yt(E.__webglDepthbuffer,I,!1);else{const Z=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,Z,o.RENDERBUFFER,G)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Ne(I,E,O){const V=n.get(I);E!==void 0&&at(V.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),O!==void 0&&Yt(I)}function k(I){const E=I.texture,O=n.get(I),V=n.get(E);I.addEventListener("dispose",T);const Z=I.textures,G=I.isWebGLCubeRenderTarget===!0,et=Z.length>1;if(et||(V.__webglTexture===void 0&&(V.__webglTexture=o.createTexture()),V.__version=E.version,r.memory.textures++),G){O.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[nt]=[];for(let At=0;At<E.mipmaps.length;At++)O.__webglFramebuffer[nt][At]=o.createFramebuffer()}else O.__webglFramebuffer[nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)O.__webglFramebuffer[nt]=o.createFramebuffer()}else O.__webglFramebuffer=o.createFramebuffer();if(et)for(let nt=0,At=Z.length;nt<At;nt++){const Lt=n.get(Z[nt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&wt(I)===!1){O.__webglMultisampledFramebuffer=o.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let nt=0;nt<Z.length;nt++){const At=Z[nt];O.__webglColorRenderbuffer[nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,O.__webglColorRenderbuffer[nt]);const Lt=s.convert(At.format,At.colorSpace),lt=s.convert(At.type),Mt=y(At.internalFormat,Lt,lt,At.colorSpace,I.isXRRenderTarget===!0),zt=pe(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,zt,Mt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+nt,o.RENDERBUFFER,O.__webglColorRenderbuffer[nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=o.createRenderbuffer(),yt(O.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(G){e.bindTexture(o.TEXTURE_CUBE_MAP,V.__webglTexture),Tt(o.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)at(O.__webglFramebuffer[nt][At],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At);else at(O.__webglFramebuffer[nt],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(E)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let nt=0,At=Z.length;nt<At;nt++){const Lt=Z[nt],lt=n.get(Lt);let Mt=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),Tt(Mt,Lt),at(O.__webglFramebuffer,I,Lt,o.COLOR_ATTACHMENT0+nt,Mt,0),m(Lt)&&p(Mt)}e.unbindTexture()}else{let nt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(nt,V.__webglTexture),Tt(nt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)at(O.__webglFramebuffer[At],I,E,o.COLOR_ATTACHMENT0,nt,At);else at(O.__webglFramebuffer,I,E,o.COLOR_ATTACHMENT0,nt,0);m(E)&&p(nt),e.unbindTexture()}I.depthBuffer&&Yt(I)}function ue(I){const E=I.textures;for(let O=0,V=E.length;O<V;O++){const Z=E[O];if(m(Z)){const G=x(I),et=n.get(Z).__webglTexture;e.bindTexture(G,et),p(G),e.unbindTexture()}}}const Bt=[],Ft=[];function dt(I){if(I.samples>0){if(wt(I)===!1){const E=I.textures,O=I.width,V=I.height;let Z=o.COLOR_BUFFER_BIT;const G=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,et=n.get(I),nt=E.length>1;if(nt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,et.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);const At=I.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=o.STENCIL_BUFFER_BIT)),nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt]);const lt=n.get(E[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,lt,0)}o.blitFramebuffer(0,0,O,V,0,0,O,V,Z,o.NEAREST),l===!0&&(Bt.length=0,Ft.length=0,Bt.push(o.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(G),Ft.push(G),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ft)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),nt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt]);const lt=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,et.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,lt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function pe(I){return Math.min(i.maxSamples,I.samples)}function wt(I){const E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(I){const E=r.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ee(I,E){const O=I.colorSpace,V=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==Ps&&O!==ti&&(ae.getTransfer(O)===xe?(V!==Nn||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=Ne,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=wt}function Gg(o,t){function e(n,i=ti){let s;const r=ae.getTransfer(i);if(n===Vn)return o.UNSIGNED_BYTE;if(n===ml)return o.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return o.BYTE;if(n===Eh)return o.SHORT;if(n===ro)return o.UNSIGNED_SHORT;if(n===pl)return o.INT;if(n===Ki)return o.UNSIGNED_INT;if(n===Un)return o.FLOAT;if(n===hn)return o.HALF_FLOAT;if(n===Ch)return o.ALPHA;if(n===Rh)return o.RGB;if(n===Nn)return o.RGBA;if(n===ao)return o.DEPTH_COMPONENT;if(n===Rs)return o.DEPTH_STENCIL;if(n===gr)return o.RED;if(n===vl)return o.RED_INTEGER;if(n===Ph)return o.RG;if(n===Ml)return o.RG_INTEGER;if(n===xl)return o.RGBA_INTEGER;if(n===Qo||n===tr||n===er||n===nr)if(r===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Ra||n===Pa||n===Da)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Ua)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ia||n===La)return r===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ua)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Fa||n===ka||n===Oa||n===Ba||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===$a)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Na)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return r===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ka||n===ja)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Za)return r===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Qa||n===tl||n===el)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`;class Xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Se({vertexShader:Vg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yg extends Us{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=typeof XRWebGLBinding<"u",m=new Xg,p={},x=e.getContextAttributes();let y=null,M=null;const _=[],w=[],T=new ht;let C=null;const b=new cn;b.viewport=new we;const S=new cn;S.viewport=new we;const A=[b,S],P=new df;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=_[$];return Q===void 0&&(Q=new Gr,_[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=_[$];return Q===void 0&&(Q=new Gr,_[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=_[$];return Q===void 0&&(Q=new Gr,_[$]=Q),Q.getHandSpace()};function F($){const Q=w.indexOf($.inputSource);if(Q===-1)return;const at=_[Q];at!==void 0&&(at.update($.inputSource,$.frame,c||r),at.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",B);for(let $=0;$<_.length;$++){const Q=w[$];Q!==null&&(w[$]=null,_[$].disconnect(Q))}L=null,U=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(y),f=null,d=null,u=null,i=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,yt=null,gt=null;x.depth&&(gt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?Rs:ao,yt=x.stencil?Cs:Ki);const Yt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new tn(d.textureWidth,d.textureHeight,{format:Nn,type:Vn,depthTexture:new El(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B($){for(let Q=0;Q<$.removed.length;Q++){const at=$.removed[Q],yt=w.indexOf(at);yt>=0&&(w[yt]=null,_[yt].disconnect(at))}for(let Q=0;Q<$.added.length;Q++){const at=$.added[Q];let yt=w.indexOf(at);if(yt===-1){for(let Yt=0;Yt<_.length;Yt++)if(Yt>=w.length){w.push(at),yt=Yt;break}else if(w[Yt]===null){w[Yt]=at,yt=Yt;break}if(yt===-1)break}const gt=_[yt];gt&&gt.connect(at)}}const N=new D,Y=new D;function J($,Q,at){N.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(at.matrixWorld);const yt=N.distanceTo(Y),gt=Q.projectionMatrix.elements,Yt=at.projectionMatrix.elements,Ne=gt[14]/(gt[10]-1),k=gt[14]/(gt[10]+1),ue=(gt[9]+1)/gt[5],Bt=(gt[9]-1)/gt[5],Ft=(gt[8]-1)/gt[0],dt=(Yt[8]+1)/Yt[0],pe=Ne*Ft,wt=Ne*dt,Vt=yt/(-Ft+dt),Ee=Vt*-Ft;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ee),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),gt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const le=Ne+Vt,I=k+Vt,E=pe-Ee,O=wt+(yt-Ee),V=ue*k/I*le,Z=Bt*k/I*le;$.projectionMatrix.makePerspective(E,O,V,Z,le,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Q=$.near,at=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(at=m.depthFar)),P.near=S.near=b.near=Q,P.far=S.far=b.far=at,(L!==P.near||U!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,U=P.far),P.layers.mask=$.layers.mask|6,b.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;const yt=$.parent,gt=P.cameras;ut(P,yt);for(let Yt=0;Yt<gt.length;Yt++)ut(gt[Yt],yt);gt.length===2?J(P,b,S):P.projectionMatrix.copy(b.projectionMatrix),Tt($,P,yt)};function Tt($,Q,at){at===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(at.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ds*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return p[$]};let _t=null;function Rt($,Q){if(h=Q.getViewerPose(c||r),v=Q,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let yt=!1;at.length!==P.cameras.length&&(P.cameras.length=0,yt=!0);for(let k=0;k<at.length;k++){const ue=at[k];let Bt=null;if(f!==null)Bt=f.getViewport(ue);else{const dt=u.getViewSubImage(d,ue);Bt=dt.viewport,k===0&&(t.setRenderTargetTextures(M,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(M))}let Ft=A[k];Ft===void 0&&(Ft=new cn,Ft.layers.enable(k),Ft.viewport=new we,A[k]=Ft),Ft.matrix.fromArray(ue.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ue.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),k===0&&(P.matrix.copy(Ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),yt===!0&&P.cameras.push(Ft)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const k=u.getDepthInformation(at[0]);k&&k.isValid&&k.texture&&m.init(k,i.renderState)}if(gt&&gt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let k=0;k<at.length;k++){const ue=at[k].camera;if(ue){let Bt=p[ue];Bt||(Bt=new Yh,p[ue]=Bt);const Ft=u.getCameraImage(ue);Bt.sourceTexture=Ft}}}}for(let at=0;at<_.length;at++){const yt=w[at],gt=_[at];yt!==null&&gt!==void 0&&gt.update(yt,Q,c||r)}_t&&_t($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),v=null}const St=new Kh;St.setAnimationLoop(Rt),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}}const Ni=new Fn,qg=new he;function $g(o,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zh(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Ni)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zg(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=i[x.id];M===void 0&&(v(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",m));const _=y.program;n.updateUBOMapping(x,_);const w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function h(x){const y=u();x.__bindingPointIndex=y;const M=o.createBuffer(),_=x.__size,w=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,M),o.bufferData(o.UNIFORM_BUFFER,_,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,M),M}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],M=x.uniforms,_=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let w=0,T=M.length;w<T;w++){const C=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,S=C.length;b<S;b++){const A=C[b];if(f(A,w,b,_)===!0){const P=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let F=0;F<L.length;F++){const z=L[F],B=g(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,o.bufferSubData(o.UNIFORM_BUFFER,P+U,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,P,A.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,y,M,_){const w=x.value,T=y+"_"+M;if(_[T]===void 0)return typeof w=="number"||typeof w=="boolean"?_[T]=w:_[T]=w.clone(),!0;{const C=_[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return _[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function v(x){const y=x.uniforms;let M=0;const _=16;for(let T=0,C=y.length;T<C;T++){const b=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,A=b.length;S<A;S++){const P=b[S],L=Array.isArray(P.value)?P.value:[P.value];for(let U=0,F=L.length;U<F;U++){const z=L[U],B=g(z),N=M%_,Y=N%B.boundary,J=N+Y;M+=Y,J!==0&&_-J<B.storage&&(M+=_-J),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=B.storage}}}const w=M%_;return w>0&&(M+=_-w),x.__size=M,x.__cache={},this}function g(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const M=r.indexOf(y.__bindingPointIndex);r.splice(M,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Kg{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let _=!1;this._outputColorSpace=Le;let w=0,T=0,C=null,b=-1,S=null;const A=new we,P=new we;let L=null;const U=new bt(0);let F=0,z=e.width,B=e.height,N=1,Y=null,J=null;const ut=new we(0,0,z,B),Tt=new we(0,0,z,B);let _t=!1;const Rt=new Sl;let St=!1,$=!1;const Q=new he,at=new D,yt=new we,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ne(){return C===null?N:1}let k=n;function ue(R,W){return e.getContext(R,W)}try{const R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",rt,!1),k===null){const W="webgl2";if(k=ue(W,R),k===null)throw ue(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Bt,Ft,dt,pe,wt,Vt,Ee,le,I,E,O,V,Z,G,et,nt,At,Lt,lt,Mt,zt,Ut,mt,Wt;function H(){Bt=new rm(k),Bt.init(),Ut=new Gg(k,Bt),Ft=new Qp(k,Bt,t,Ut),dt=new zg(k,Bt),Ft.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),pe=new cm(k),wt=new Ag,Vt=new Hg(k,Bt,dt,wt,Ft,Ut,pe),Ee=new em(M),le=new om(M),I=new mf(k),mt=new jp(k,I),E=new am(k,I,pe,mt),O=new um(k,E,I,pe),lt=new hm(k,Ft,Vt),nt=new tm(wt),V=new Tg(M,Ee,le,Bt,Ft,mt,nt),Z=new $g(M,wt),G=new Rg,et=new Ng(Bt),Lt=new Kp(M,Ee,le,dt,O,f,l),At=new Og(M,O,Ft),Wt=new Zg(k,pe,Ft,dt),Mt=new Jp(k,Bt,pe),zt=new lm(k,Bt,pe),pe.programs=V.programs,M.capabilities=Ft,M.extensions=Bt,M.properties=wt,M.renderLists=G,M.shadowMap=At,M.state=dt,M.info=pe}H();const ot=new Yg(M,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(z,B,!1))},this.getSize=function(R){return R.set(z,B)},this.setSize=function(R,W,K=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,B=W,e.width=Math.floor(R*N),e.height=Math.floor(W*N),K===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(z*N,B*N).floor()},this.setDrawingBufferSize=function(R,W,K){z=R,B=W,N=K,e.width=Math.floor(R*K),e.height=Math.floor(W*K),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,W,K,j){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,W,K,j),dt.viewport(A.copy(ut).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(Tt)},this.setScissor=function(R,W,K,j){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,W,K,j),dt.scissor(P.copy(Tt).multiplyScalar(N).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(R){dt.setScissorTest(_t=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,K=!0){let j=0;if(R){let X=!1;if(C!==null){const ct=C.texture.format;X=ct===xl||ct===Ml||ct===vl}if(X){const ct=C.texture.type,xt=ct===Vn||ct===Ki||ct===ro||ct===Cs||ct===ml||ct===gl,Pt=Lt.getClearColor(),Et=Lt.getClearAlpha(),Gt=Pt.r,Xt=Pt.g,kt=Pt.b;xt?(v[0]=Gt,v[1]=Xt,v[2]=kt,v[3]=Et,k.clearBufferuiv(k.COLOR,0,v)):(g[0]=Gt,g[1]=Xt,g[2]=kt,g[3]=Et,k.clearBufferiv(k.COLOR,0,g))}else j|=k.COLOR_BUFFER_BIT}W&&(j|=k.DEPTH_BUFFER_BIT),K&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Lt.dispose(),G.dispose(),et.dispose(),wt.dispose(),Ee.dispose(),le.dispose(),O.dispose(),mt.dispose(),Wt.dispose(),V.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",On),ot.removeEventListener("sessionend",Ol),Ci.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const R=pe.autoReset,W=At.enabled,K=At.autoUpdate,j=At.needsUpdate,X=At.type;H(),pe.autoReset=R,At.enabled=W,At.autoUpdate=K,At.needsUpdate=j,At.type=X}function rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){const W=R.target;W.removeEventListener("dispose",it),Dt(W)}function Dt(R){Zt(R),wt.remove(R)}function Zt(R){const W=wt.get(R).programs;W!==void 0&&(W.forEach(function(K){V.releaseProgram(K)}),R.isShaderMaterial&&V.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,K,j,X,ct){W===null&&(W=gt);const xt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=pu(R,W,K,j,X);dt.setMaterial(j,xt);let Et=K.index,Gt=1;if(j.wireframe===!0){if(Et=E.getWireframeAttribute(K),Et===void 0)return;Gt=2}const Xt=K.drawRange,kt=K.attributes.position;let ie=Xt.start*Gt,ye=(Xt.start+Xt.count)*Gt;ct!==null&&(ie=Math.max(ie,ct.start*Gt),ye=Math.min(ye,(ct.start+ct.count)*Gt)),Et!==null?(ie=Math.max(ie,0),ye=Math.min(ye,Et.count)):kt!=null&&(ie=Math.max(ie,0),ye=Math.min(ye,kt.count));const Fe=ye-ie;if(Fe<0||Fe===1/0)return;mt.setup(X,j,Pt,K,Et);let Ce,be=Mt;if(Et!==null&&(Ce=I.get(Et),be=zt,be.setIndex(Ce)),X.isMesh)j.wireframe===!0?(dt.setLineWidth(j.wireframeLinewidth*Ne()),be.setMode(k.LINES)):be.setMode(k.TRIANGLES);else if(X.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),dt.setLineWidth(Ot*Ne()),X.isLineSegments?be.setMode(k.LINES):X.isLineLoop?be.setMode(k.LINE_LOOP):be.setMode(k.LINE_STRIP)}else X.isPoints?be.setMode(k.POINTS):X.isSprite&&be.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ot=X._multiDrawStarts,De=X._multiDrawCounts,ce=X._multiDrawCount,dn=Et?I.get(Et).bytesPerElement:1,Ji=wt.get(j).currentProgram.getUniforms();for(let fn=0;fn<ce;fn++)Ji.setValue(k,"_gl_DrawID",fn),be.render(Ot[fn]/dn,De[fn])}else if(X.isInstancedMesh)be.renderInstances(ie,Fe,X.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,De=Math.min(K.instanceCount,Ot);be.renderInstances(ie,Fe,De)}else be.render(ie,Fe)};function Te(R,W,K){R.transparent===!0&&R.side===de&&R.forceSinglePass===!1?(R.side=qe,R.needsUpdate=!0,go(R,W,K),R.side=ai,R.needsUpdate=!0,go(R,W,K),R.side=de):go(R,W,K)}this.compile=function(R,W,K=null){K===null&&(K=R),p=et.get(K),p.init(W),y.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==K&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ct=X.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Pt=ct[xt];Te(Pt,K,X),j.add(Pt)}else Te(ct,K,X),j.add(ct)}),p=y.pop(),j},this.compileAsync=function(R,W,K=null){const j=this.compile(R,W,K);return new Promise(X=>{function ct(){if(j.forEach(function(xt){wt.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){X(R);return}setTimeout(ct,10)}Bt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let me=null;function Xn(R){me&&me(R)}function On(){Ci.stop()}function Ol(){Ci.start()}const Ci=new Kh;Ci.setAnimationLoop(Xn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){me=R,ot.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},ot.addEventListener("sessionstart",On),ot.addEventListener("sessionend",Ol),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(W),W=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,W,C),p=et.get(R,y.length),p.init(W),y.push(p),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Rt.setFromProjectionMatrix(Q,Hn,W.reversedDepth),$=this.localClippingEnabled,St=nt.init(this.clippingPlanes,$),m=G.get(R,x.length),m.init(),x.push(m),ot.enabled===!0&&ot.isPresenting===!0){const ct=M.xr.getDepthSensingMesh();ct!==null&&xr(ct,W,-1/0,M.sortObjects)}xr(R,W,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Y,J),Yt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Yt&&Lt.addToRenderList(m,R),this.info.render.frame++,St===!0&&nt.beginShadows();const K=p.state.shadowsArray;At.render(K,R,W),St===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const ct=W.cameras;if(X.length>0)for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Et=ct[xt];zl(j,X,R,Et)}Yt&&Lt.render(R);for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Et=ct[xt];Bl(m,R,Et,Et.viewport)}}else X.length>0&&zl(j,X,R,W),Yt&&Lt.render(R),Bl(m,R,W);C!==null&&T===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(M,R,W),mt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],St===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function xr(R,W,K,j){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Rt.intersectsSprite(R)){j&&yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const xt=O.update(R),Pt=R.material;Pt.visible&&m.push(R,xt,Pt,K,yt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Rt.intersectsObject(R))){const xt=O.update(R),Pt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),yt.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),yt.copy(xt.boundingSphere.center)),yt.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Pt)){const Et=xt.groups;for(let Gt=0,Xt=Et.length;Gt<Xt;Gt++){const kt=Et[Gt],ie=Pt[kt.materialIndex];ie&&ie.visible&&m.push(R,xt,ie,K,yt.z,kt)}}else Pt.visible&&m.push(R,xt,Pt,K,yt.z,null)}}const ct=R.children;for(let xt=0,Pt=ct.length;xt<Pt;xt++)xr(ct[xt],W,K,j)}function Bl(R,W,K,j){const X=R.opaque,ct=R.transmissive,xt=R.transparent;p.setupLightsView(K),St===!0&&nt.setGlobalState(M.clippingPlanes,K),j&&dt.viewport(A.copy(j)),X.length>0&&mo(X,W,K),ct.length>0&&mo(ct,W,K),xt.length>0&&mo(xt,W,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function zl(R,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new tn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?hn:Vn,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ct=p.state.transmissionRenderTarget[j.id],xt=j.viewport||A;ct.setSize(xt.z*M.transmissionResolutionScale,xt.w*M.transmissionResolutionScale);const Pt=M.getRenderTarget(),Et=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(ct),M.getClearColor(U),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&Lt.render(K);const Xt=M.toneMapping;M.toneMapping=bi;const kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),St===!0&&nt.setGlobalState(M.clippingPlanes,j),mo(R,K,j),Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ye=0,Fe=W.length;ye<Fe;ye++){const Ce=W[ye],be=Ce.object,Ot=Ce.geometry,De=Ce.material,ce=Ce.group;if(De.side===de&&be.layers.test(j.layers)){const dn=De.side;De.side=qe,De.needsUpdate=!0,Hl(be,K,j,Ot,De,ce),De.side=dn,De.needsUpdate=!0,ie=!0}}ie===!0&&(Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct))}M.setRenderTarget(Pt,Et,Gt),M.setClearColor(U,F),kt!==void 0&&(j.viewport=kt),M.toneMapping=Xt}function mo(R,W,K){const j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ct=R.length;X<ct;X++){const xt=R[X],Pt=xt.object,Et=xt.geometry,Gt=xt.group;let Xt=xt.material;Xt.allowOverride===!0&&j!==null&&(Xt=j),Pt.layers.test(K.layers)&&Hl(Pt,W,K,Et,Xt,Gt)}}function Hl(R,W,K,j,X,ct){R.onBeforeRender(M,W,K,j,X,ct),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(M,W,K,j,R,ct),X.transparent===!0&&X.side===de&&X.forceSinglePass===!1?(X.side=qe,X.needsUpdate=!0,M.renderBufferDirect(K,W,j,X,R,ct),X.side=ai,X.needsUpdate=!0,M.renderBufferDirect(K,W,j,X,R,ct),X.side=de):M.renderBufferDirect(K,W,j,X,R,ct),R.onAfterRender(M,W,K,j,X,ct)}function go(R,W,K){W.isScene!==!0&&(W=gt);const j=wt.get(R),X=p.state.lights,ct=p.state.shadowsArray,xt=X.state.version,Pt=V.getParameters(R,X.state,ct,W,K),Et=V.getProgramCacheKey(Pt);let Gt=j.programs;j.environment=R.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(R.isMeshStandardMaterial?le:Ee).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",it),Gt=new Map,j.programs=Gt);let Xt=Gt.get(Et);if(Xt!==void 0){if(j.currentProgram===Xt&&j.lightsStateVersion===xt)return Vl(R,Pt),Xt}else Pt.uniforms=V.getUniforms(R),R.onBeforeCompile(Pt,M),Xt=V.acquireProgram(Pt,Et),Gt.set(Et,Xt),j.uniforms=Pt.uniforms;const kt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Vl(R,Pt),j.needsLights=gu(R),j.lightsStateVersion=xt,j.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Xt,j.uniformsList=null,Xt}function Gl(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=ir.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Vl(R,W){const K=wt.get(R);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function pu(R,W,K,j,X){W.isScene!==!0&&(W=gt),Vt.resetTextureUnits();const ct=W.fog,xt=j.isMeshStandardMaterial?W.environment:null,Pt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ps,Et=(j.isMeshStandardMaterial?le:Ee).get(j.envMap||xt),Gt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,ye=!!K.morphAttributes.color;let Fe=bi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=M.toneMapping);const Ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=Ce!==void 0?Ce.length:0,Ot=wt.get(j),De=p.state.lights;if(St===!0&&($===!0||R!==S)){const en=R===S&&j.id===b;nt.setState(j,R,en)}let ce=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==De.state.version||Ot.outputColorSpace!==Pt||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==Et||j.fog===!0&&Ot.fog!==ct||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==Gt||Ot.vertexTangents!==Xt||Ot.morphTargets!==kt||Ot.morphNormals!==ie||Ot.morphColors!==ye||Ot.toneMapping!==Fe||Ot.morphTargetsCount!==be)&&(ce=!0):(ce=!0,Ot.__version=j.version);let dn=Ot.currentProgram;ce===!0&&(dn=go(j,W,X));let Ji=!1,fn=!1,Os=!1;const Ie=dn.getUniforms(),Mn=Ot.uniforms;if(dt.useProgram(dn.program)&&(Ji=!0,fn=!0,Os=!0),j.id!==b&&(b=j.id,fn=!0),Ji||S!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ie.setValue(k,"projectionMatrix",R.projectionMatrix),Ie.setValue(k,"viewMatrix",R.matrixWorldInverse);const an=Ie.map.cameraPosition;an!==void 0&&an.setValue(k,at.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Ie.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,fn=!0,Os=!0)}if(X.isSkinnedMesh){Ie.setOptional(k,X,"bindMatrix"),Ie.setOptional(k,X,"bindMatrixInverse");const en=X.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ie.setValue(k,"boneTexture",en.boneTexture,Vt))}X.isBatchedMesh&&(Ie.setOptional(k,X,"batchingTexture"),Ie.setValue(k,"batchingTexture",X._matricesTexture,Vt),Ie.setOptional(k,X,"batchingIdTexture"),Ie.setValue(k,"batchingIdTexture",X._indirectTexture,Vt),Ie.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Ie.setValue(k,"batchingColorTexture",X._colorsTexture,Vt));const xn=K.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&lt.update(X,K,dn),(fn||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,Ie.setValue(k,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Mn.envMap.value=Et,Mn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Mn.envMapIntensity.value=W.environmentIntensity),fn&&(Ie.setValue(k,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&mu(Mn,Os),ct&&j.fog===!0&&Z.refreshFogUniforms(Mn,ct),Z.refreshMaterialUniforms(Mn,j,N,B,p.state.transmissionRenderTarget[R.id]),ir.upload(k,Gl(Ot),Mn,Vt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ir.upload(k,Gl(Ot),Mn,Vt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(k,"center",X.center),Ie.setValue(k,"modelViewMatrix",X.modelViewMatrix),Ie.setValue(k,"normalMatrix",X.normalMatrix),Ie.setValue(k,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const en=j.uniformsGroups;for(let an=0,_r=en.length;an<_r;an++){const Ri=en[an];Wt.update(Ri,dn),Wt.bind(Ri,dn)}}return dn}function mu(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function gu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,K){const j=wt.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),wt.get(R.texture).__webglTexture=W,wt.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const K=wt.get(R);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};const vu=k.createFramebuffer();this.setRenderTarget=function(R,W=0,K=0){C=R,w=W,T=K;let j=!0,X=null,ct=!1,xt=!1;if(R){const Et=wt.get(R);if(Et.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Et.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(Et.__hasExternalTextures)Vt.rebindTextures(R,wt.get(R.texture).__webglTexture,wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Et.__boundDepthTexture!==kt){if(kt!==null&&wt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);const Xt=wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?X=Xt[W][K]:X=Xt[W],ct=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?X=wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[K]:X=Xt,A.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else A.copy(ut).multiplyScalar(N).floor(),P.copy(Tt).multiplyScalar(N).floor(),L=_t;if(K!==0&&(X=vu),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&j&&dt.drawBuffers(R,X),dt.viewport(A),dt.scissor(P),dt.setScissorTest(L),ct){const Et=wt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Et.__webglTexture,K)}else if(xt){const Et=W;for(let Gt=0;Gt<R.textures.length;Gt++){const Xt=wt.get(R.textures[Gt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,K,Et)}}else if(R!==null&&K!==0){const Et=wt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(R,W,K,j,X,ct,xt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){dt.bindFramebuffer(k.FRAMEBUFFER,Et);try{const Gt=R.textures[Pt],Xt=Gt.format,kt=Gt.type;if(!Ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-j&&K>=0&&K<=R.height-X&&(R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt),k.readPixels(W,K,j,X,Ut.convert(Xt),Ut.convert(kt),ct))}finally{const Gt=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,W,K,j,X,ct,xt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et)if(W>=0&&W<=R.width-j&&K>=0&&K<=R.height-X){dt.bindFramebuffer(k.FRAMEBUFFER,Et);const Gt=R.textures[Pt],Xt=Gt.format,kt=Gt.type;if(!Ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.bufferData(k.PIXEL_PACK_BUFFER,ct.byteLength,k.STREAM_READ),R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt),k.readPixels(W,K,j,X,Ut.convert(Xt),Ut.convert(kt),0);const ye=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,ye);const Fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ud(k,Fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ct),k.deleteBuffer(ie),k.deleteSync(Fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,K=0){const j=Math.pow(2,-K),X=Math.floor(R.image.width*j),ct=Math.floor(R.image.height*j),xt=W!==null?W.x:0,Pt=W!==null?W.y:0;Vt.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,xt,Pt,X,ct),dt.unbindTexture()};const Mu=k.createFramebuffer(),xu=k.createFramebuffer();this.copyTextureToTexture=function(R,W,K=null,j=null,X=0,ct=null){ct===null&&(X!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=X,X=0):ct=0);let xt,Pt,Et,Gt,Xt,kt,ie,ye,Fe;const Ce=R.isCompressedTexture?R.mipmaps[ct]:R.image;if(K!==null)xt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,Gt=K.min.x,Xt=K.min.y,kt=K.isBox3?K.min.z:0;else{const xn=Math.pow(2,-X);xt=Math.floor(Ce.width*xn),Pt=Math.floor(Ce.height*xn),R.isDataArrayTexture?Et=Ce.depth:R.isData3DTexture?Et=Math.floor(Ce.depth*xn):Et=1,Gt=0,Xt=0,kt=0}j!==null?(ie=j.x,ye=j.y,Fe=j.z):(ie=0,ye=0,Fe=0);const be=Ut.convert(W.format),Ot=Ut.convert(W.type);let De;W.isData3DTexture?(Vt.setTexture3D(W,0),De=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Vt.setTexture2DArray(W,0),De=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(W,0),De=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=k.getParameter(k.UNPACK_ROW_LENGTH),dn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ji=k.getParameter(k.UNPACK_SKIP_PIXELS),fn=k.getParameter(k.UNPACK_SKIP_ROWS),Os=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Gt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const Ie=R.isDataArrayTexture||R.isData3DTexture,Mn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const xn=wt.get(R),en=wt.get(W),an=wt.get(xn.__renderTarget),_r=wt.get(en.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,an.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,_r.__webglFramebuffer);for(let Ri=0;Ri<Et;Ri++)Ie&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.get(R).__webglTexture,X,kt+Ri),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,ct,Fe+Ri)),k.blitFramebuffer(Gt,Xt,xt,Pt,ie,ye,xt,Pt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||wt.has(R)){const xn=wt.get(R),en=wt.get(W);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Mu),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,xu);for(let an=0;an<Et;an++)Ie?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xn.__webglTexture,X,kt+an):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xn.__webglTexture,X),Mn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,ct,Fe+an):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,ct),X!==0?k.blitFramebuffer(Gt,Xt,xt,Pt,ie,ye,xt,Pt,k.COLOR_BUFFER_BIT,k.NEAREST):Mn?k.copyTexSubImage3D(De,ct,ie,ye,Fe+an,Gt,Xt,xt,Pt):k.copyTexSubImage2D(De,ct,ie,ye,Gt,Xt,xt,Pt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Mn?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(De,ct,ie,ye,Fe,xt,Pt,Et,be,Ot,Ce.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(De,ct,ie,ye,Fe,xt,Pt,Et,be,Ce.data):k.texSubImage3D(De,ct,ie,ye,Fe,xt,Pt,Et,be,Ot,Ce):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ct,ie,ye,xt,Pt,be,Ot,Ce.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ct,ie,ye,Ce.width,Ce.height,be,Ce.data):k.texSubImage2D(k.TEXTURE_2D,ct,ie,ye,xt,Pt,be,Ot,Ce);k.pixelStorei(k.UNPACK_ROW_LENGTH,ce),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ji),k.pixelStorei(k.UNPACK_SKIP_ROWS,fn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Os),ct===0&&W.generateMipmaps&&k.generateMipmap(De),dt.unbindTexture()},this.initRenderTarget=function(R){wt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,dt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const $i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ti{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jg=new Il(-1,1,1,-1,0,1);class Jg extends fe{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const Qg=new Jg;class fo{constructor(t){this._mesh=new tt(Qg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class eu extends Ti{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zc extends Ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class t1 extends Ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class e1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eu($i),this.copyPass.material.blending=Je,this.clock=new ff}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zc!==void 0&&(r instanceof Zc?n=!0:r instanceof t1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class n1 extends Ti{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const i1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ls extends Ti{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(s,r,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new tn(s,r,{type:hn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new tn(s,r,{type:hn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}const a=i1;this.highPassUniforms=Gn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gn.clone($i.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,blending:ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Ye,this._fsQuad=new fo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ht(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ls.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ls.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Se({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ls.BlurDirectionX=new ht(1,0);Ls.BlurDirectionY=new ht(0,1);const Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class s1 extends Ti{constructor(){super(),this.uniforms=Gn.clone(Xo.uniforms),this.material=new ef({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_h&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class o1{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s;const r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,v=t-d,g=e-f;let m,p;v>g?(m=1,p=0):(m=0,p=1);const x=v-m+h,y=g-p+h,M=v-1+2*h,_=g-1+2*h,w=l&255,T=c&255,C=this.perm[w+this.perm[T]]%12,b=this.perm[w+m+this.perm[T+p]]%12,S=this.perm[w+1+this.perm[T+1]]%12;let A=.5-v*v-g*g;A<0?n=0:(A*=A,n=A*A*this._dot(this.grad3[C],v,g));let P=.5-x*x-y*y;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[b],x,y));let L=.5-M*M-_*_;return L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[S],M,_)),70*(n+i+s)}noise3d(t,e,n){let i,s,r,a;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,v=(h+u+d)*f,g=h-v,m=u-v,p=d-v,x=t-g,y=e-m,M=n-p;let _,w,T,C,b,S;x>=y?y>=M?(_=1,w=0,T=0,C=1,b=1,S=0):x>=M?(_=1,w=0,T=0,C=1,b=0,S=1):(_=0,w=0,T=1,C=1,b=0,S=1):y<M?(_=0,w=0,T=1,C=0,b=1,S=1):x<M?(_=0,w=1,T=0,C=0,b=1,S=1):(_=0,w=1,T=0,C=1,b=1,S=0);const A=x-_+f,P=y-w+f,L=M-T+f,U=x-C+2*f,F=y-b+2*f,z=M-S+2*f,B=x-1+3*f,N=y-1+3*f,Y=M-1+3*f,J=h&255,ut=u&255,Tt=d&255,_t=this.perm[J+this.perm[ut+this.perm[Tt]]]%12,Rt=this.perm[J+_+this.perm[ut+w+this.perm[Tt+T]]]%12,St=this.perm[J+C+this.perm[ut+b+this.perm[Tt+S]]]%12,$=this.perm[J+1+this.perm[ut+1+this.perm[Tt+1]]]%12;let Q=.6-x*x-y*y-M*M;Q<0?i=0:(Q*=Q,i=Q*Q*this._dot3(this.grad3[_t],x,y,M));let at=.6-A*A-P*P-L*L;at<0?s=0:(at*=at,s=at*at*this._dot3(this.grad3[Rt],A,P,L));let yt=.6-U*U-F*F-z*z;yt<0?r=0:(yt*=yt,r=yt*yt*this._dot3(this.grad3[St],U,F,z));let gt=.6-B*B-N*N-Y*Y;return gt<0?a=0:(gt*=gt,a=gt*gt*this._dot3(this.grad3[$],B,N,Y)),32*(i+s+r+a)}noise4d(t,e,n,i){const s=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,v;const g=(t+e+n+i)*l,m=Math.floor(t+g),p=Math.floor(e+g),x=Math.floor(n+g),y=Math.floor(i+g),M=(m+p+x+y)*c,_=m-M,w=p-M,T=x-M,C=y-M,b=t-_,S=e-w,A=n-T,P=i-C,L=b>S?32:0,U=b>A?16:0,F=S>A?8:0,z=b>P?4:0,B=S>P?2:0,N=A>P?1:0,Y=L+U+F+z+B+N,J=r[Y][0]>=3?1:0,ut=r[Y][1]>=3?1:0,Tt=r[Y][2]>=3?1:0,_t=r[Y][3]>=3?1:0,Rt=r[Y][0]>=2?1:0,St=r[Y][1]>=2?1:0,$=r[Y][2]>=2?1:0,Q=r[Y][3]>=2?1:0,at=r[Y][0]>=1?1:0,yt=r[Y][1]>=1?1:0,gt=r[Y][2]>=1?1:0,Yt=r[Y][3]>=1?1:0,Ne=b-J+c,k=S-ut+c,ue=A-Tt+c,Bt=P-_t+c,Ft=b-Rt+2*c,dt=S-St+2*c,pe=A-$+2*c,wt=P-Q+2*c,Vt=b-at+3*c,Ee=S-yt+3*c,le=A-gt+3*c,I=P-Yt+3*c,E=b-1+4*c,O=S-1+4*c,V=A-1+4*c,Z=P-1+4*c,G=m&255,et=p&255,nt=x&255,At=y&255,Lt=a[G+a[et+a[nt+a[At]]]]%32,lt=a[G+J+a[et+ut+a[nt+Tt+a[At+_t]]]]%32,Mt=a[G+Rt+a[et+St+a[nt+$+a[At+Q]]]]%32,zt=a[G+at+a[et+yt+a[nt+gt+a[At+Yt]]]]%32,Ut=a[G+1+a[et+1+a[nt+1+a[At+1]]]]%32;let mt=.6-b*b-S*S-A*A-P*P;mt<0?h=0:(mt*=mt,h=mt*mt*this._dot4(s[Lt],b,S,A,P));let Wt=.6-Ne*Ne-k*k-ue*ue-Bt*Bt;Wt<0?u=0:(Wt*=Wt,u=Wt*Wt*this._dot4(s[lt],Ne,k,ue,Bt));let H=.6-Ft*Ft-dt*dt-pe*pe-wt*wt;H<0?d=0:(H*=H,d=H*H*this._dot4(s[Mt],Ft,dt,pe,wt));let ot=.6-Vt*Vt-Ee*Ee-le*le-I*I;ot<0?f=0:(ot*=ot,f=ot*ot*this._dot4(s[zt],Vt,Ee,le,I));let ft=.6-E*E-O*O-V*V-Z*Z;return ft<0?v=0:(ft*=ft,v=ft*ft*this._dot4(s[Ut],E,O,V,Z)),27*(h+u+d+f+v)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}}const Yo={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new ht},cameraProjectionMatrix:{value:new he},cameraInverseProjectionMatrix:{value:new he},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == 1.0 ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background

			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},qo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},$o={uniforms:{tDiffuse:{value:null},resolution:{value:new ht}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class ei extends Ti{constructor(t,e,n=512,i=512,s=32){super(),this.width=n,this.height=i,this.clear=!0,this.needsSwap=!1,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(s),this._generateRandomKernelRotations();const r=new El;r.format=Rs,r.type=Cs,this.normalRenderTarget=new tn(this.width,this.height,{minFilter:$e,magFilter:$e,type:hn,depthTexture:r}),this.ssaoRenderTarget=new tn(this.width,this.height,{type:hn}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Se({defines:Object.assign({},Yo.defines),uniforms:Gn.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,blending:Je}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new nf,this.normalMaterial.blending=Je,this.blurMaterial=new Se({defines:Object.assign({},$o.defines),uniforms:Gn.clone($o.uniforms),vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Se({defines:Object.assign({},qo.defines),uniforms:Gn.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:Je}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Se({uniforms:Gn.clone($i.uniforms),vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:mh,blendDst:ma,blendEquation:Qn,blendSrcAlpha:ph,blendDstAlpha:ma,blendEquationAlpha:Qn}),this._fsQuad=new fo(null),this._originalClearColor=new bt}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(t,e,n){switch(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case ei.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case ei.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case ei.OUTPUT.Depth:this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case ei.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case ei.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=fh,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(t,e){this.width=t,this.height=e,this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_generateSampleKernel(t){const e=this.kernel;for(let n=0;n<t;n++){const i=new D;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let s=n/t;s=io.lerp(.1,1,s*s),i.multiplyScalar(s),e.push(i)}}_generateRandomKernelRotations(){const n=new o1,i=16,s=new Float32Array(i);for(let r=0;r<i;r++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;s[r]=n.noise3d(a,l,c)}this.noiseTexture=new Xh(s,4,4,gr,Un),this.noiseTexture.wrapS=En,this.noiseTexture.wrapT=En,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}}ei.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const Zo={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class r1 extends Ti{constructor(t,e,n){super(),this.scene=t,this.camera=e;const i=n.focus!==void 0?n.focus:1,s=n.aperture!==void 0?n.aperture:.025,r=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new tn(1,1,{minFilter:$e,magFilter:$e,type:hn}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Zh,this._materialDepth.depthPacking=Dh,this._materialDepth.blending=Je;const a=Gn.clone(Zo.uniforms);a.tDepth.value=this._renderTargetDepth.texture,a.focus.value=i,a.aspect.value=e.aspect,a.aperture.value=s,a.maxblur.value=r,a.nearClip.value=e.near,a.farClip.value=e.far,this.materialBokeh=new Se({defines:Object.assign({},Zo.defines),uniforms:a,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this.uniforms=a,this._fsQuad=new fo(this.materialBokeh),this._oldClearColor=new bt}render(t,e,n){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);const i=t.getClearAlpha(),s=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(i),t.autoClear=s}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}function li(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new fe;let c=0;for(let h=0;h<o.length;++h){const u=o[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=o[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Kc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<r[h].length;++g)f.push(r[h][g][d]);const v=Kc(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Kc(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){const h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new ve(r,e,n);let l=0;for(let c=0;c<o.length;++c){const h=o[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const g=h.getComponent(d,v);a.setComponent(d+u,v,g)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Ss=360,Ko=96,jc=1.72,Fi={camp:{x:0,z:0,name:"Your Camp"},ranger:{x:8,z:-46,name:"Ranger Station 07"},tower:{x:58,z:-10,name:"Relay Tower 07"},echo:{x:-56,z:-18,name:"The Echo Cabin"},bunker:{x:36,z:-42,name:"The Relay"}},pt={x:-24,z:13,floorR:5.6,blend:5.5,clearR:11.2,depth:1.55,waterRadius:9.4,waterDepth:.95},nu={wood:5,stone:3,fiber:2,ember:0,ration:1},sr={wood:{name:"Wood",short:"WD",color:"#c99762"},stone:{name:"Stone",short:"ST",color:"#b7c0c2"},fiber:{name:"Fiber",short:"FB",color:"#9ec88a"},ember:{name:"Ember",short:"EM",color:"#ffb056"},ration:{name:"Ration",short:"RT",color:"#e5d6ae"}},Ul=[{id:"campfire",name:"Campfire",tag:"WARMTH · LIGHT · REST",cost:{wood:5,stone:3,fiber:1},desc:"A warm heart for the camp. Stand near it to recover, or rest here to let the night turn.",hotkey:"1"},{id:"floor",name:"Timber Floor",tag:"FOUNDATION · 4 × 4 M",cost:{wood:3},desc:"Four metres of timber decking. The first mark of a home.",hotkey:"2"},{id:"wall",name:"Cabin Wall",tag:"SHELTER · BLOCKS THE DARK",cost:{wood:4},desc:"A solid four-metre wall. The forest is watching how you build it.",hotkey:"3"},{id:"door",name:"Door Frame",tag:"SHELTER · OPEN PASSAGE",cost:{wood:3,fiber:1},desc:"A timber frame with an open door. Walk through, and let the light in.",hotkey:"4"},{id:"roof",name:"Hipped Roof",tag:"SHELTER · CROWN",cost:{wood:5,fiber:2},desc:"A dark roof to finish the cabin. Large camps leave a deeper impression.",hotkey:"5"},{id:"bed",name:"Camp Bed",tag:"REST · RECOVERY",cost:{wood:3,fiber:4},desc:"A rough cot. Sleep here to advance the night and wake with your strength back.",hotkey:"6"},{id:"lantern",name:"Hanging Lantern",tag:"LIGHT · WARMTH",cost:{wood:1,ember:1},desc:"A small amber light. Keeps a little warmth in the surrounding dark.",hotkey:"7"},{id:"ward",name:"Hush Ward",tag:"PROTECTION · SAFE RADIUS",cost:{stone:4,fiber:2,ember:2},desc:"A humming stone that pushes the Hollow back. The dark will not cross its ring.",hotkey:"8"},{id:"beacon",name:"Echo Beacon",tag:"SIGNAL · RADIO BOOST",cost:{wood:2,stone:2,ember:1},desc:"A copper relay that answers your radio pulse with a wider call.",hotkey:"9"}],to=Ul.reduce((o,t)=>(o[t.id]=t,o),{}),a1={wood:3,stone:2,fiber:2,ember:1},l1={wood:"Gather fallen branches",stone:"Collect loose stones",fiber:"Harvest pale reeds",ember:"Pick embercap mushrooms",ration:"Search the supply crate"},or={arrival:{id:"arrival",title:"Patient 09 — Intake",source:"A card pinned inside your jacket",kind:"note",meta:"CAMP CLEARING · BEFORE NIGHT 01",body:`SUBJECT: 09. VOLUNTEER ANCHOR.

You asked us to take the memory of the fire out of your head. To let you sleep without seeing it. Project AFTERLIGHT can hold what you cannot.

One rule. The archive learns by imitation. Do not give it a clear pattern. Do not walk the same way twice. Do not build anything you would miss.

If you wake in the forest, you have already been here longer than you think.`},ranger_note:{id:"ranger_note",title:"The Ranger's Last Entry",source:"Ranger Station 07 · desk log",kind:"note",meta:"RANGER STATION · NIGHT 01",body:`Third night on watch. The ridge trail is wrong. It ends at a tree I have never seen, and the tree has my initials cut into it.

It does not invent. That is what I keep telling myself. It copies. It takes a shape we made and puts it back in the wrong place.

Yesterday I stacked firewood beside the door. Tonight there were eleven stacks in the clearing. I only made one.

If the radio speaks, answer it. Wren says the Echo Cores are pieces of the relay. Three of them will open the old shelter in the north-east.`},alpha:{id:"alpha",title:"Echo Core Alpha",source:"Recovered from Ranger Station 07 · memory fragment 01 of 03",kind:"recording",meta:"ARCHIVE TRACE · 00:41:07",body:`[A woman's voice, calm and tired. Wind moves across the microphone.]

"Anchor trial nine. Subject is asleep. The clearing has stabilised around him. No... around the memory of him. The forest keeps offering small things back. His campfire. The sound of a kettle. A name he keeps forgetting.

The board wants a clean extraction. I told them there is no 'out' once the forest has learned your shape.

If you are hearing this inside the loop, you are not the first copy of yourself to wake up here. Find the other cores. I am sorry for what they will ask you to choose."`},tower_tape:{id:"tower_tape",title:"Field Tape 14-B",source:"Relay Tower 07 · console tape",kind:"recording",meta:"RELAY TOWER · NIGHT 02",body:`[Static. A tower beacon sweeps in the background.]

"The tower was not on the survey map. I know because I helped draw the map. It rose tonight, east of the clearing, with a beacon already warm.

AFTERLIGHT is not a place. It is a way of keeping things. Every structure inside the boundary is a memory the forest is holding with its hands. The more we build, the more certain it becomes that someone lives here.

That should frighten you. It frightens me. But it also means it can be spoken to. The old shelter listens on three frequencies. Alpha, Beta, Gamma."`},beta:{id:"beta",title:"Echo Core Beta",source:"Recovered from Relay Tower 07 · memory fragment 02 of 03",kind:"recording",meta:"ARCHIVE TRACE · 01:18:52",body:`[The same voice. Closer now, as if speaking beside the microphone.]

"The tower copied my voice before I finished recording the first tape. It learns faster than we do.

I built a ward around the station. It worked for two nights. On the third, the forest made a second ward facing mine. It looked like a home from the outside.

That is when I understood what it wants. It is not hunting us. It is grieving. Every night it sets the table again and hopes someone comes back."`},echo_note:{id:"echo_note",title:"What the Walls Remember",source:"Echo Cabin · note on the table",kind:"note",meta:"THE ECHO CABIN · NIGHT 03",body:`This house is not mine. I think it is yours.

The door is on the wrong side. The roof leans toward the clearing like a listener. Inside there is a bed I never slept in and a fire that gives no heat.

It took the shape of your camp and built a home around it. Every wall you place out there, it places one in here. It is practising being you.

I left the third core on the table. I could not carry it any further. If you are reading this, you still have hands. Use them. Go to the Relay.`},gamma:{id:"gamma",title:"Echo Core Gamma",source:"Recovered from the Echo Cabin · memory fragment 03 of 03",kind:"recording",meta:"ARCHIVE TRACE · 02:56:10",body:`[The voice is breaking up. Behind it, an engine hums like a held note.]

"Final entry. The board is gone. The roads are gone. The forest has copied the relay beneath itself, and the relay has been copying the forest.

I am going to stay at the engine. I can keep the loop gentle. I can keep the nights from tearing.

If you have all three cores, the shelter will open. The engine will offer you two doors. One ends the remembering. One becomes it.

I cannot tell you which is mercy. I only know you should choose with your eyes open."`},relay_note:{id:"relay_note",title:"The AFTERLIGHT Protocol",source:"Relay 09 · terminal screen",kind:"note",meta:"THE RELAY · BELOW THE FOREST",body:`AFTERLIGHT is a memory anchor. It does not create the forest. It remembers it.

With three Echo Cores the engine can run one final process.

SEVER: break the anchor and let the archive collapse. The forest becomes only a forest. Dawn arrives without being asked. What was kept here is lost.

BECOME: take Wren's place at the engine. The loop stabilises. Every lost thing the forest holds stays alive, and you remain its signal — awake, remembered, alone.

There is no third option. We checked.`}},na=["arrival","ranger_note","alpha","tower_tape","beta","echo_note","gamma","relay_note"],ia=[{title:"THE SIGNAL",line:"The first night is always a question.",tint:"#79d5d2"},{title:"THE REFLECTION",line:"It has started to copy what you build.",tint:"#ffb056"},{title:"THE ECHO",line:"It no longer knows which home is yours.",tint:"#ff7b93"},{title:"THE LISTENING",line:"Every step is becoming a path it can follow.",tint:"#a58cff"},{title:"THE RETURN",line:"The forest has learned the shape of your name.",tint:"#ffcf7c"}];function dr(o){return ia[Math.min(o-1,ia.length-1)]??ia[0]}const gn={intro:[{speaker:"WREN",text:"You are awake. Good. Do not trust the path behind you. It is already learning it."},{speaker:"WREN",text:"This is Wren. Follow the trail north to Ranger Station 07. Find Echo Core Alpha. Then build a fire and rest."},{speaker:"WREN",text:"One more thing. The forest copies what you do. If you make a home, it will want one too."}],campfire:{speaker:"WREN",text:"A fire. Smart. Stand close to stay warm. Rest at it when you are ready to let the night turn."},shelter:{speaker:"WREN",text:"It is watching you build. Every wall is a sentence in a language it understands."},alpha:{speaker:"WREN",text:"That hum in your hand is a piece of the machine. One core found. Now build a fire and rest. Let the night show you what it learned."},night2:{speaker:"WREN",text:"Look east. The tower was not there a moment ago. It copied the idea of a radio tower from somewhere in your head. Climb it. Find Core Beta."},beta:{speaker:"WREN",text:"Two cores. The forest is building something west of your camp now. A house. It is copying your idea of home. Do not take it as a compliment."},night3:{speaker:"WREN",text:"The Echo Cabin is west of your camp. The third core is inside. After that, the Relay opens to the north-east. Finish this."},gamma:{speaker:"WREN",text:"All three cores. The hatch in the north-east will open now. Whatever it offers you down there, choose with your eyes open."},lowWarmth:{speaker:"WREN",text:"You are going cold. Find heat, or build a fire. The forest takes the cold ones first."},lowHunger:{speaker:"WREN",text:"Eat something. Press G. A starving anchor makes a poor witness."},lowResolve:{speaker:"WREN",text:"Breathe. Do not let it into your head. Stand in the light."},repelled:{speaker:"RADIO",text:"Hollow repelled. Keep moving. It will remember your face."},rescue:{speaker:"WREN",text:"You slipped under. The fire pulled you back. You lost time — and some of what you carried."}},c1={sever:{kicker:"ENDING I — SEVER THE LOOP",title:"THE LONG DAWN",paragraphs:["You drive the three cores into the engine and turn them against each other. For one breath the whole forest holds its shape — every copied wall, every borrowed fire, every table set for someone who never came home.","Then it lets go. The Echo Cabin folds into pine needles. The tower becomes a single, ordinary tree. Far above you, for the first time in years, the sky begins to pale.","Wren is not on the radio anymore. You climb out of the Relay into a grey, wet morning. You do not remember the way back to the clearing. You do not need to. The forest is only a forest now.","Somewhere behind you, a kettle sings. You do not turn around."],lastLine:"You chose to lose the archive, and keep the morning."},become:{kicker:"ENDING II — BECOME THE SIGNAL",title:"THE SIGNAL KEEPS",paragraphs:["You lay your hands on the engine. The cores turn warm, then weightless, then part of you. Wren’s voice fades from the radio like someone setting down a heavy bag.","You feel every path at once. The clearing. The tower. A house with a door on the wrong side. The campfire you built on the first night, burning in a dozen copied rooms, in a dozen copied lives.","The forest settles. The Hollow stop at the edge of the light and wait, patient as furniture. Outside the Relay, a new cabin stands beside your old one. Its windows are lit.","Someone will wake there tomorrow with a flashlight, a radio, and no memory. You will be the voice that guides them. You will be very kind. You will not tell them everything."],lastLine:"You chose to remember everything, and never leave."}},rl={alpha:"Echo Core Alpha",beta:"Echo Core Beta",gamma:"Echo Core Gamma"},h1=["The forest cannot invent. It can only copy what you show it.","Paths you walk often return as standing stones. Builds you make return as glass echoes.","Each night, trees move and new structures appear where your habits were strongest."];function Nt(o,t,e){return Math.max(t,Math.min(e,o))}function It(o,t,e){return o+(t-o)*e}function Qt(o,t,e){const n=Nt((e-o)/(t-o),0,1);return n*n*(3-2*n)}function Kt(o){let t=o>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jo(o,t,e){let n=Math.imul(o,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function sa(o,t,e=1337){const n=Math.floor(o),i=Math.floor(t),s=o-n,r=t-i,a=s*s*(3-2*s),l=r*r*(3-2*r),c=jo(n,i,e),h=jo(n+1,i,e),u=jo(n,i+1,e),d=jo(n+1,i+1,e);return It(It(c,h,a),It(u,d,a),l)}function oa(o,t){const e=sa(o*.032+11.3,t*.032+4.7,91)*2.5,n=sa(o*.085-2.1,t*.085+8.4,47)*.55,i=sa(o*.016+1.5,t*.016-7.2,13)*1.1;return e+n+i-2.1}function al(o){let t=o%360;return t>180&&(t-=360),t<-180&&(t+=360),t}function Me(o,t,e,n){const i=o-e,s=t-n;return Math.hypot(i,s)}function u1(o,t,e,n,i,s){const r=i-e,a=s-n,l=r*r+a*a;if(l===0)return Me(o,t,e,n);let c=((o-e)*r+(t-n)*a)/l;return c=Nt(c,0,1),Me(o,t,e+r*c,n+a*c)}const d1=["wood","woodDark","stone","rock","metal","roof","fabric","bark","leaf","moss","concrete","ground"],f1={wood:512,woodDark:512,stone:512,rock:512,metal:512,roof:512,bark:512,leaf:512,concrete:512,ground:512,fabric:256,moss:256},p1={wood:3.8,woodDark:3.8,stone:4,rock:4.2,metal:3,roof:4.4,bark:4.6,leaf:2.1,concrete:2.8,ground:3.9,fabric:3.2,moss:2.6},m1={wood:.85,woodDark:.85,stone:1,rock:1.05,metal:.7,roof:1.05,bark:1.2,leaf:.62,concrete:.85,ground:1,fabric:.75,moss:.72},vn={uWindTime:{value:0},uWindDir:{value:new ht(.82,.57)},uWindStrength:{value:.65}},iu={uSssLight:{value:.6}};function su(o,t,e){const n=o,i=n.onBeforeCompile.bind(n),s=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(r,a)=>{i(r,a),e(r)},n.customProgramCacheKey=()=>`${s()}|${t}`}function In(o,t){const e=t.amount.toFixed(4),n=t.heightMin.toFixed(4),i=t.heightMax.toFixed(4),s=(t.frequency??1.7).toFixed(4),r=`wind:${e}:${n}:${i}:${s}`;su(o,r,a=>{a.uniforms.uWindTime=vn.uWindTime,a.uniforms.uWindDir=vn.uWindDir,a.uniforms.uWindStrength=vn.uWindStrength,a.vertexShader=`uniform float uWindTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 windOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          windOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        float windPhase = windOrigin.x * 0.37 + windOrigin.z * 0.29;
        float windH = smoothstep(${n}, ${i}, position.y);
        float windGust = 0.72 + 0.28 * sin(uWindTime * 0.43 + windPhase * 0.25);
        float windWave =
          sin(uWindTime * ${s} + windPhase) * 0.62 +
          sin(uWindTime * ${(Number(s)*2.27).toFixed(4)} + windPhase * 1.73) * 0.26 +
          sin(uWindTime * ${(Number(s)*4.1).toFixed(4)} + windPhase * 2.9 + position.y * 0.8) * 0.12;
        float windK = windH * windH * ${e} * uWindStrength * windGust;
        transformed.x += uWindDir.x * windWave * windK;
        transformed.z += uWindDir.y * windWave * windK;
        transformed.y += sin(uWindTime * ${(Number(s)*1.9).toFixed(4)} + windPhase * 0.6) * windK * 0.22;
      }`)})}function ln(o,t){const e=new bt(t.color),n=(t.strength??.5).toFixed(3),i=(t.power??2.4).toFixed(3),s=`sss:${e.getHexString()}:${n}:${i}`;su(o,s,r=>{r.uniforms.uSssColor={value:e},r.uniforms.uSssStrength={value:Number(n)},r.uniforms.uSssPower={value:Number(i)},r.uniforms.uSssLight=iu.uSssLight,r.fragmentShader=`uniform vec3 uSssColor;
uniform float uSssStrength;
uniform float uSssPower;
uniform float uSssLight;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 sssView = normalize(vViewPosition);
        vec3 sssN = normalize(normal);
        float sssRim = pow(clamp(1.0 - abs(dot(sssN, sssView)), 0.0, 1.0), uSssPower);
        float sssBack = pow(clamp(dot(-sssView, sssN), 0.0, 1.0), 1.2);
        totalEmissiveRadiance += uSssColor * (0.18 + 0.58 * sssRim + 0.55 * sssBack) * uSssStrength * uSssLight;
      }`)})}function ws(o,t,e){let n=Math.imul(o,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function g1(o,t,e,n){const i=Math.floor(o),s=Math.floor(t),r=o-i,a=t-s,l=r*r*(3-2*r),c=a*a*(3-2*a),h=g=>(g%e+e)%e,u=ws(h(i),h(s),n),d=ws(h(i+1),h(s),n),f=ws(h(i),h(s+1),n),v=ws(h(i+1),h(s+1),n);return It(It(u,d,l),It(f,v,l),c)}function ge(o,t,e,n,i){let s=0,r=.5,a=0,l=e;for(let c=0;c<n;c++)s+=g1(o*l,t*l,l,i+c*37)*r,a+=r,r*=.5,l*=2;return s/a}const Jc=new Map,ou={};function v1(o,t,e){const n=ge(t,e,14,3,911),i=ge(t,e,4,2,131);let s=.9,r=.9,a=.9,l=.86,c=.5+(n-.5)*.34+(i-.5)*.4;switch(o){case"wood":case"woodDark":{const h=ge(t*6.4,e*.4,8,3,51),u=ge(t*14,e*.8,12,2,57),d=ge(t*3.1,e*1.3,5,2,87),f=Qt(.66,.82,d)*Qt(.45,.75,i),v=Qt(.54,.66,h)*(1-Qt(.7,.82,h)),g=Qt(.04,0,Math.abs(ge(t*5.2,e*.45,7,2,301)-.5)),m=i*.05;s=It(.8,.97,i)+(u-.5)*.2-v*.24-g*.32-f*.24+m,r=It(.76,.92,i)+(u-.5)*.18-v*.26-g*.34-f*.26+m*.5,a=It(.69,.85,i)+(u-.5)*.16-v*.27-g*.34-f*.24,l=It(.7,.95,u)+v*.06+g*.07,c=.48+(h-.5)*.72+(u-.5)*.28-v*.2-g*.5-f*.12,o==="woodDark"&&(s*=.8,r*=.82,a*=.85);break}case"stone":case"rock":case"concrete":{const h=Math.abs(ge(t,e,6,3,419)*2-1),u=Math.abs(ge(t,e,13,2,371)*2-1),d=Qt(.075,.005,h),f=Qt(.035,0,u)*.7,v=Qt(.68,.86,ge(t,e,24,2,303)),g=ge(t*1.1+e*.4,e*5.2,7,2,55),m=Qt(.68,.84,ge(t*2.2,e*2.2,9,2,717)),p=Qt(.56,.82,i*.55+ge(t,e,5,2,277)*.52+(1-h)*.08);let x;o==="rock"?x=It(.62,.86,i)+(g-.5)*.22+(n-.5)*.16:o==="concrete"?x=It(.72,.92,i)+(n-.5)*.12:x=It(.68,.9,i)+(g-.5)*.1+(n-.5)*.14;const y=d*.3+f*.2+v*.16;if(s=x-y,r=x+.025-y*1.02,a=x+.035-y*1.05,o==="rock"&&(s+=.02,r+=.005,a-=.01),o==="concrete"){const w=Qt(.045,0,Math.abs(e*4%1-.5)),T=Qt(.055,.02,Math.hypot(t*3%1-.5,e*4%1-.25));s-=w*.09+T*.1,r-=w*.09+T*.1,a-=w*.08+T*.1}const M=m*(o==="rock"?.34:.24);s=It(s,.74,M),r=It(r,.8,M),a=It(a,.68,M);const _=p*(o==="concrete"?.42:.62);s=It(s,.34,_),r=It(r,.56,_),a=It(a,.28,_),l=Nt(It(.7,.95,n)+_*.08+d*.04-M*.05,0,1),c=.46+(i-.5)*.46+(n-.5)*.24+(g-.5)*(o==="rock"?.3:.1)-d*.3-f*.16-v*.16-M*.05+_*.05;break}case"roof":{const d=e*7,f=Math.floor(d),v=d-f,g=f%2===0?0:.5,m=t*6+g,p=Math.floor(m),x=m-p,y=ws(p,f,44)-.5,M=ws(p,f,97)>.74,w=1-Qt(0,.07,x)*(1-Qt(.93,1,x)),T=Qt(.86,1,v)*.55+(1-Qt(0,.1,v))*.3,C=.76+y*.2+(n-.5)*.22+(i-.5)*.1;s=C*(M?.96:.78),r=C*(M?.88:.86),a=C*(M?.78:.9),s-=w*.3+T*.34,r-=w*.3+T*.34,a-=w*.28+T*.34;const b=Qt(.62,.82,ge(t,e,5,2,277)*.5+i*.4+v*.2);s=It(s,.33,b*.55),r=It(r,.52,b*.6),a=It(a,.28,b*.5),l=Nt(It(.58,.86,n)+b*.1+T*.06,0,1),c=.5+v*.26+y*.14+(n-.5)*.16-w*.34-(1-Qt(0,.12,v))*.25+b*.04;break}case"metal":{const h=ge(t*12,e*.22,16,2,611),u=Qt(.76,.9,ge(t*16,e*.3,22,2,655)),d=ge(t,e,6,3,149)*.62+n*.28+i*.1,f=Qt(.52,.7,d),v=Qt(.72,.88,ge(t,e,20,2,183)),g=It(.68,.94,i)+(h-.5)*.26+u*.12;s=g+.02,r=g+.03,a=g+.05;const m=.82+(n-.5)*.2;s=It(s,m,f*.86),r=It(r,m*.56,f*.84),a=It(a,m*.3,f*.86),l=Nt(It(.24,.52,n)+f*.42+v*.1+u*.06,0,1),c=.54+(h-.5)*.26+(n-.5)*.1-f*.12*(.5+v)+v*.1-u*.2;break}case"fabric":{const h=Math.sin((t+e)*160*Math.PI)*.5+.5,u=Math.sin(t*220*Math.PI)*.5+.5,d=Math.sin(e*220*Math.PI)*.5+.5,f=u*d,v=h*.55+f*.45,g=ge(t*2.2,e*2.2,5,2,811),m=Qt(.56,.8,i);s=It(.84,1,g)-m*.16-(1-v)*.08,r=It(.82,.97,g)-m*.18-(1-v)*.08,a=It(.78,.94,g)-m*.2-(1-v)*.08,l=.88+(1-v)*.08,c=.5+(v-.5)*.2+(g-.5)*.3+(n-.5)*.16-m*.12;break}case"bark":{const h=ge(t*5.4,e*.36,8,3,211),u=ge(t*12,e*.5,10,2,293),d=1-Math.abs(h*2-1),f=Qt(.4,.08,d),v=Qt(.055,0,Math.abs(ge(t*3.4,e*2.4,8,2,617)-.5)),g=Qt(.7,.86,ge(t*3.5,e*3.5,8,2,401)),m=Qt(.56,.8,i*.52+ge(t,e,5,2,631)*.5),p=.68+d*.28+(u-.5)*.22+(n-.5)*.14;s=p,r=p*.9,a=p*.8,s-=f*.24+v*.24,r-=f*.24+v*.24,a-=f*.22+v*.22,s=It(s,.72,g*.34),r=It(r,.78,g*.34),a=It(a,.64,g*.3),s=It(s,.38,m*.5),r=It(r,.58,m*.55),a=It(a,.3,m*.48),l=It(.8,.98,n)+m*.03,c=.26+d*.58+(u-.5)*.2-v*.32+(n-.5)*.1;break}case"moss":case"leaf":{const h=ge(t,e,16,3,97),u=ge(t,e,34,2,171),d=Qt(.66,.84,u),f=Qt(.055,0,Math.abs(ge(t*5.5,e*2.8,8,2,53)-.5)),v=Qt(.45,.8,i);s=It(.82,1,h)+(v-.5)*.12-d*.12-f*.08,r=It(.87,1,h)+(v-.5)*.12-d*.07-f*.05,a=It(.8,.98,h)+(v-.5)*.1-d*.12-f*.08,l=.82+n*.14-f*.1,c=.44+(h-.5)*.4+(u-.5)*.24+f*.16+v*.08;break}case"ground":{const h=ge(t,e,6,3,331),u=Qt(.46,.72,h*.68+n*.32),d=Qt(.72,.86,ge(t,e,16,2,477)),f=Qt(.76,.88,ge(t*2.2,e*2.2,10,2,591)),v=Math.abs(ge(t*2.4,e*1,6,2,661)-.5),g=Qt(.032,0,v)*Qt(.45,.72,i),m=Qt(.56,.4,h),p=.64+(i-.5)*.24+(n-.5)*.2;s=p,r=p*.96,a=p*.86,s=It(s,.46,u*.5),r=It(r,.64,u*.55),a=It(a,.4,u*.46),s=It(s,.72,d*.5),r=It(r,.76,d*.5),a=It(a,.72,d*.48),s=It(s,.7,f*.45),r=It(r,.55,f*.42),a=It(a,.34,f*.4),s-=g*.28,r-=g*.28,a-=g*.24,l=Nt(It(.8,.97,n)-m*.34+d*.05,0,1),c=.46+(h-.5)*.46+(n-.5)*.24+u*.1+d*.24+f*.1-g*.38;break}}return{r:Nt(s,0,1),g:Nt(r,0,1),b:Nt(a,0,1),rough:Nt(l,0,1),height:Nt(c,0,1)}}function ru(o){const t=Jc.get(o);if(t)return t;const e=performance.now(),n=f1[o],i=n*n*4,s=new Uint8ClampedArray(new ArrayBuffer(i)),r=new Uint8ClampedArray(new ArrayBuffer(i)),a=new Uint8ClampedArray(new ArrayBuffer(i)),l=new Uint8ClampedArray(new ArrayBuffer(i)),c=new Float32Array(n*n);for(let f=0;f<n;f++)for(let v=0;v<n;v++){const g=v1(o,v/n,f/n),m=f*n+v;c[m]=g.height;const p=m*4;s[p]=Math.round(g.r*255),s[p+1]=Math.round(g.g*255),s[p+2]=Math.round(g.b*255),s[p+3]=255;const x=Math.round(g.rough*255);a[p]=x,a[p+1]=x,a[p+2]=x,a[p+3]=255}const h=p1[o];for(let f=0;f<n;f++)for(let v=0;v<n;v++){const g=f*n+v,m=(v-1+n)%n,p=(v+1)%n,x=(f-1+n)%n,y=(f+1)%n,M=(c[f*n+p]-c[f*n+m])*h,_=(c[y*n+v]-c[x*n+v])*h;let w=-M,T=_,C=1;const b=1/Math.hypot(w,T,C);w*=b,T*=b,C*=b;const S=g*4;r[S]=Math.round((w*.5+.5)*255),r[S+1]=Math.round((T*.5+.5)*255),r[S+2]=Math.round((C*.5+.5)*255),r[S+3]=255;const A=.46+.54*Qt(.16,.84,c[g]),P=Math.round(A*255);l[S]=P,l[S+1]=P,l[S+2]=P,l[S+3]=255}const u=(f,v)=>{const g=document.createElement("canvas");g.width=n,g.height=n,g.getContext("2d").putImageData(new ImageData(f,n,n),0,0);const p=new Tn(g);return p.wrapS=En,p.wrapT=En,p.anisotropy=8,p.colorSpace=v?Le:ti,p.needsUpdate=!0,p},d={map:u(s,!0),normalMap:u(r,!1),roughnessMap:u(a,!1),aoMap:u(l,!1)};return Jc.set(o,d),ou[o]=Math.round(performance.now()-e),d}function Yi(o,t){const e=o.clone();return e.wrapS=En,e.wrapT=En,e.repeat.set(t,t),e.anisotropy=8,e.needsUpdate=!0,e}function jt(o,t,e=1){if(o.userData.weatherKind||!(o instanceof st))return!1;const n=ru(t),i=t==="leaf"||t==="moss",s=e!==1;o.map=s?Yi(n.map,e):n.map,o.roughnessMap=s?Yi(n.roughnessMap,e):n.roughnessMap,o.normalMap=s?Yi(n.normalMap,e):n.normalMap,o.aoMap=s?Yi(n.aoMap,e):n.aoMap;const r=m1[t];return o.normalScale.set(r,r),o.aoMapIntensity=i?.38:.88,o.envMapIntensity=.9,o.userData.weatherKind=t,o.userData.weatherRepeat=e,o.needsUpdate=!0,!0}function M1(o,t=46){const e=ru("ground");o.normalMap=Yi(e.normalMap,t),o.normalScale.set(1.05,1.05),o.roughnessMap=Yi(e.roughnessMap,t),o.aoMap=Yi(e.aoMap,t),o.aoMapIntensity=.55,o.userData.weatherKind="ground",o.needsUpdate=!0}function x1(o){let t=0;const e=new Set,n={h:0,s:0,l:0};return o.traverse(i=>{const s=i;if(!s.isMesh)return;const r=Array.isArray(s.material)?s.material:[s.material];for(const a of r){if(!(a instanceof st)||e.has(a)||(e.add(a),a.userData.weatherKind||a.map||a.transparent||a.userData.noWeather)||a.emissive.r+a.emissive.g+a.emissive.b>.6&&a.emissiveIntensity>.45||a.opacity<.95)continue;let c;const h=a.color;h.getHSL(n),a.metalness>.35?c="metal":h.g>h.r*1.12&&h.g>h.b*1.03&&a.flatShading?c="leaf":h.r>h.b*1.2?c="wood":a.flatShading&&n.l<.22?c="roof":n.l>.36&&n.s<.16?c="concrete":c="stone",jt(a,c)&&t++}}),t}function gi(o,t,e,n){let i=Math.imul(o,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)+Math.imul(n,1274126177);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,i=(i^i>>>16)>>>0,i/4294967295}function _1(o,t,e,n=1){const i=Math.floor(o),s=Math.floor(t),r=Math.floor(e),a=o-i,l=t-s,c=e-r,h=a*a*(3-2*a),u=l*l*(3-2*l),d=c*c*(3-2*c),f=gi(i,s,r,n),v=gi(i+1,s,r,n),g=gi(i,s+1,r,n),m=gi(i+1,s+1,r,n),p=gi(i,s,r+1,n),x=gi(i+1,s,r+1,n),y=gi(i,s+1,r+1,n),M=gi(i+1,s+1,r+1,n);return It(It(It(f,v,h),It(g,m,h),u),It(It(p,x,h),It(y,M,h),u),d)}function au(o,t,e,n=1,i=3){let s=0,r=.5,a=0,l=1;for(let c=0;c<i;c++)s+=_1(o*l,t*l,e*l,n+c*53)*r,a+=r,r*=.5,l*=2.03;return s/a}function Ai(o,t,e,n=1,i=!0){o.computeBoundingBox();const s=new D;o.boundingBox.getCenter(s),o.computeVertexNormals();const r=o.attributes.position,a=o.attributes.normal,l=new D,c=new D;for(let h=0;h<r.count;h++){l.fromBufferAttribute(r,h),i?(c.copy(l).sub(s),c.lengthSq()<1e-6&&c.set(0,1,0),c.normalize()):c.fromBufferAttribute(a,h);const u=(au(l.x*e+3.1,l.y*e+7.7,l.z*e-1.9,n,3)-.5)*2*t;l.addScaledVector(c,u),r.setXYZ(h,l.x,l.y,l.z)}return r.needsUpdate=!0,o.computeVertexNormals(),o.computeBoundingSphere(),o}function co(o,t,e,n){const i=o.length/3,s=Math.max(1,n.length-1);for(let r=0;r<n.length;r++){const{c:a,s:l}=n[r];o.push(a.x-l.x,a.y-l.y,a.z-l.z,a.x+l.x,a.y+l.y,a.z+l.z);const c=r/s;t.push(0,c,1,c)}for(let r=0;r<n.length-1;r++){const a=i+r*2;e.push(a,a+2,a+1,a+1,a+2,a+3)}}function Mr(o,t,e){const n=new fe;return n.setAttribute("position",new $t(o,3)),n.setAttribute("uv",new $t(t,2)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}function Qc(o,t,e,n){const i=o.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t,s[r*3+1]=e,s[r*3+2]=n;o.setAttribute("color",new ve(s,3))}function lu(o=1,t=10,e=.58){const n=Kt(o),i=[],s=[],r=[];for(let a=0;a<t;a++){const l=n()*Math.PI*2,c=Math.cos(l),h=Math.sin(l),u=-h,d=c,f=e*(.62+n()*.58),v=.14+n()*.44,g=n()*.08,m=c*g,p=h*g,x=.013+n()*.012,y=3,M=[];for(let _=0;_<=y;_++){const w=_/y,T=g+v*w*w*f,C=f*(w-.17*w*w*w),b=x*(1-w*.86)*(.62+.38*Math.sin(Math.min(1,w*1.3)*Math.PI*.5));M.push({c:new D(m+c*T,C,p+h*T),s:new D(u*b,0,d*b)})}co(i,s,r,M)}return Mr(i,s,r)}function y1(o=7,t=8){const e=Kt(o),n=[],i=[],s=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2+(e()-.5)*.52,l=Math.cos(a),c=Math.sin(a),h=-c,u=l,d=.72+e()*.5,f=.46+e()*.34,v=9,g=[];for(let m=0;m<=v;m++){const p=m/v,x=.05+d*(1-Math.pow(1-p,1.75)),y=.035+f*(1.28*p-.82*p*p),M=Math.pow(Math.sin(Math.PI*Math.min(1,p*1.02)),.62),_=.68+.32*Math.abs(Math.sin(p*Math.PI*6.5)),w=.125*M*_*(.75+.25*(1-p));g.push({c:new D(l*x,y,c*x),s:new D(h*w,.012+w*.12,u*w)})}co(n,i,s,g)}return Mr(n,i,s)}function w1(o=17){const t=Kt(o),e=new D(0,1,0),n=[],i=(l,c,h,u)=>{const d=c.clone().sub(l),f=d.length(),v=new se(u,h,f,5,1,!0).toNonIndexed();v.translate(0,f/2,0),v.applyQuaternion(new oi().setFromUnitVectors(e,d.normalize())),v.translate(l.x,l.y,l.z);const g=v.attributes.position.count,m=new Float32Array(g*3),p=v.attributes.position;for(let x=0;x<g;x++){const y=io.clamp(p.getY(x)-l.y+.5,0,1);m[x*3]=.38+y*.1,m[x*3+1]=.42+y*.12,m[x*3+2]=.34+y*.08}v.setAttribute("color",new ve(m,3)),n.push(v)},s=(l,c,h,u=1)=>{const d=h*(.32+t()*.08),f=.16+t()*.12,v=[[0,0,0],[-d,-.03*h,.36*h],[d,-.03*h,.36*h],[0,.05*h,.4*h],[0,-f*h,h]],g=[[0,1,3],[0,3,2],[1,4,3],[3,4,2]],m=[[.5,.02],[.04,.38],[.96,.38],[.5,.46],[.5,.98]],p=[[.5,.56,.44],[.72,.8,.6],[.72,.8,.6],[.9,.96,.76],[1.18,1.22,.96]],x=[],y=[],M=[];for(const[S,A,P]of g)for(const L of[S,A,P])x.push(v[L][0],v[L][1],v[L][2]),y.push(m[L][0],m[L][1]),M.push(p[L][0]*u,p[L][1]*u,p[L][2]*u);const _=new fe;_.setAttribute("position",new $t(x,3)),_.setAttribute("uv",new $t(y,2)),_.setAttribute("color",new $t(M,3)),_.computeVertexNormals();const w=c.clone().normalize(),T=new D().crossVectors(e,w);T.lengthSq()<1e-5&&T.set(1,0,0),T.normalize();const C=new D().crossVectors(w,T).normalize(),b=new he().makeBasis(T,C,w);b.setPosition(l),_.applyMatrix4(b),n.push(_)},r=7;for(let l=0;l<r;l++){const c=l/r*Math.PI*2+.24+(t()-.5)*.18,h=Math.cos(c),u=Math.sin(c),d=.93+t()*.09,f=[new D(h*.05,.3+(t()-.5)*.05,u*.05),new D(h*.36,.25-t()*.07,u*.36),new D(h*.68,.05-t()*.1,u*.68),new D(h*d,-.3-t()*.13,u*d)],v=[.082,.062,.042,.016];for(let p=0;p<3;p++)i(f[p],f[p+1],v[p],v[p+1]);const g=[.2,.4,.6,.79];for(let p=0;p<g.length;p++){const x=g[p],y=x<.375?0:x<.675?1:2,M=y===0?x/.375:y===1?(x-.375)/.3:(x-.675)/.325,_=f[y].clone().lerp(f[y+1],M),w=f[y+1].clone().sub(f[y]).normalize();for(const T of[-1,1]){const C=T*(.68+t()*.34),b=w.clone().applyAxisAngle(e,C);b.y-=.28+t()*.26,b.normalize();const S=(.3+t()*.14)*(p===3?.82:1);s(_,b,S,.92+t()*.16)}}const m=f[3].clone().sub(f[2]).normalize();m.y-=.14,s(f[3],m.normalize(),.3+t()*.08,1.06)}for(let l=0;l<5;l++){const c=l/5*Math.PI*2+.5,h=new D(Math.cos(c)*.58,.86+t()*.16,Math.sin(c)*.58).normalize();s(new D(Math.cos(c)*.03,.35,Math.sin(c)*.03),h,.3+t()*.1,1.04)}const a=li(n,!1);for(const l of n)l.dispose();if(!a)throw new Error("Pine whorl merge failed");return a.computeBoundingSphere(),a}function b1(){const o=[[0,.03,0],[-.27,.06,.36],[.27,.06,.36],[0,.1,.42],[0,.015,1]],t=[[0,1,3],[0,3,2],[1,4,3],[3,4,2]],e=[[.5,.02],[.04,.38],[.96,.38],[.5,.46],[.5,.9]],n=[[.85,.82,.7],[.72,.7,.62],[.72,.7,.62],[1,.98,.86],[.92,.88,.76]],i=[],s=[],r=[];for(const[l,c,h]of t)for(const u of[l,c,h])i.push(o[u][0],o[u][1],o[u][2]),s.push(e[u][0],e[u][1]),r.push(n[u][0],n[u][1],n[u][2]);const a=new fe;return a.setAttribute("position",new $t(i,3)),a.setAttribute("uv",new $t(s,2)),a.setAttribute("color",new $t(r,3)),a.computeVertexNormals(),a.computeBoundingSphere(),a}function S1(o=303){const t=Kt(o),e=[],n=5;for(let s=0;s<n;s++){const r=new kn(1,s<2?1:0);Ai(r,.17,1.8,o+s*13,!0);const a=s===0?.72+t()*.18:.4+t()*.36;r.scale(a*(.95+t()*.35),a*(.6+t()*.22),a*(.95+t()*.35)),r.rotateY(t()*Math.PI*2),r.rotateZ((t()-.5)*.5);const l=s/(n-1)*Math.PI*2+t()*.5,c=s===0?0:.42+t()*.2;r.translate(Math.cos(l)*c,.34+(s===0?.1:t()*.3),Math.sin(l)*c),e.push(r)}const i=li(e,!1);for(const s of e)s.dispose();if(!i)throw new Error("Bush geometry merge failed");return i.computeVertexNormals(),i.computeBoundingSphere(),i}function E1(o=77,t=6){const e=Kt(o),n=[],i=[],s=[],r=[];for(let d=0;d<t;d++){const f=e()*Math.PI*2,v=Math.cos(f),g=Math.sin(f),m=-g,p=v,x=.86+e()*.46,y=.07+e()*.22,M=.04+e()*.12,_=v*M,w=g*M,T=.011+e()*.007,C=4,b=[];for(let S=0;S<=C;S++){const A=S/C,P=M+y*A*A*x,L=T*(1-A*.72);b.push({c:new D(_+v*P,x*(A-.09*A*A*A),w+g*P),s:new D(m*L,0,p*L)})}if(co(n,i,s,b),d%3===0){const S=new se(.028,.028,.16,6,1,!1),A=M+y*.84*x;S.translate(_+v*A,x*.84,w+g*A),S.rotateZ((e()-.5)*.16),r.push(S)}}const l=[Mr(n,i,s)];for(const d of r){const f=d.attributes.position.count;if(!d.attributes.color){const v=new Float32Array(f*3).fill(1);d.setAttribute("color",new ve(v,3))}l.push(d)}const c=l[0],h=c.attributes.position.count;c.setAttribute("color",new ve(new Float32Array(h*3).fill(1),3));const u=li(l,!1);for(const d of l)d.dispose();if(!u)throw new Error("Reed geometry merge failed");return u.computeVertexNormals(),u.computeBoundingSphere(),u}function T1(o=21){const t=Kt(o),e=[],n=[],i=[],s=5,r=[];for(let a=0;a<=s;a++){const l=a/s,c=.013*(1-l*.55);r.push({c:new D(Math.sin(l*Math.PI)*.035,l*.44,Math.sin(l*Math.PI*2)*.018),s:new D(c,0,c*.4)})}co(e,n,i,r);for(let a=0;a<2;a++){const l=t()*Math.PI*2,c=Math.cos(l),h=Math.sin(l),u=[];for(let d=0;d<=3;d++){const f=d/3,v=.02+.16*f,g=.036*Math.sin(Math.PI*Math.min(1,f*.92+.08));u.push({c:new D(c*v,.04+.07*f+a*.05,h*v),s:new D(-h*g,0,c*g)})}co(e,n,i,u)}return Mr(e,n,i)}function A1(o=22){const t=Kt(o),e=[],n=6;for(let r=0;r<2;r++){const a=r===0?n:n-2,l=r===0?.075:.05,c=r===0?.32:.72;for(let h=0;h<a;h++){const u=h/a*Math.PI*2+r*.5+t()*.08,d=new Be(l,l*.72,1,1),f=d.attributes.position;for(let g=0;g<f.count;g++){const m=f.getX(g),p=f.getY(g),x=1-Math.pow(Math.abs(p)/(l*.36),1.2)*.55;f.setXYZ(g,m,p*.8,m*(x-1)*.35)}d.rotateX(-c),d.translate(l*.48,.02+r*.015,0),d.rotateY(u),d.translate(0,.42,0),d.computeVertexNormals();const v=d.toNonIndexed();d.dispose(),e.push(v)}}const i=new kn(.032,0);i.scale(1,.6,1),i.translate(0,.45,0),e.push(i.index?i.toNonIndexed():i),e[e.length-1]!==i&&i.dispose();const s=li(e,!1);for(const r of e)r.dispose();if(!s)throw new Error("Flower bloom merge failed");return s.computeBoundingSphere(),s}function C1(o=61,t=4){const e=Kt(o),n=[];for(let s=0;s<t;s++){const r=.085+e()*.075,a=.12+e()*.16,l=e()*Math.PI*2,c=s===0?0:.1+e()*.16,h=Math.cos(l)*c,u=Math.sin(l)*c,d=new se(r*.28,r*.42,a,7,2);d.translate(h,a/2,u),Qc(d,.5,.6,.56),n.push(d);const f=new Re(r,10,6,0,Math.PI*2,0,Math.PI*.54);f.scale(1,.62,1),f.translate(h,a+r*.08,u),Qc(f,.52+e()*.14,.82,.78),n.push(f)}const i=li(n,!1);for(const s of n)s.dispose();if(!i)throw new Error("Mushroom merge failed");return i.computeBoundingSphere(),i}function R1(o=91){const t=new se(.3,.38,3.2,12,6,!1);t.rotateZ(Math.PI/2),Ai(t,.075,2.2,o,!1);const e=new se(.07,.13,.85,7,2);e.rotateZ(-.75),e.translate(-.55,.42,.14);const n=new se(.06,.11,.7,7,2);n.rotateX(.7),n.rotateZ(.45),n.translate(.72,.36,-.22);const i=li([t,e,n],!1);if(t.dispose(),e.dispose(),n.dispose(),!i)throw new Error("Log geometry merge failed");return i.computeVertexNormals(),i.computeBoundingSphere(),i}function th(o=71){const t=new kn(1,2);return Ai(t,.26,1.55,o,!0),t.scale(1.08,.56,.92),t.computeVertexNormals(),t.computeBoundingSphere(),t}function P1(o=881){const t=new re(.72,.36,.5,3,2,2);return Ai(t,.07,2.6,o,!0),t.computeVertexNormals(),t.computeBoundingSphere(),t}function D1(){const o=new Fs(.085,6);return o.scale(.68,1.65,1),o.computeVertexNormals(),o}const I1=`
  uniform float uTime;
  uniform float uWindStrength;
  varying vec3 vWorld;
  varying vec2 vLocalXZ;

  void main() {
    vec3 p = position;
    float wave =
      sin(p.x * 1.55 + uTime * 1.25) * 0.034 +
      sin(p.x * 0.62 - p.z * 0.74 + uTime * 0.8) * 0.026 +
      sin(p.z * 2.15 - uTime * 1.05) * 0.025 +
      sin((p.x + p.z) * 3.1 + uTime * 1.85) * 0.011;
    p.y += wave * (0.55 + 0.45 * uWindStrength);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vLocalXZ = position.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,L1=`
  precision highp float;
  uniform sampler2D tRefraction;
  uniform vec2 uResolution;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uTime;
  uniform float uWindStrength;
  uniform float uRefract;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  varying vec3 vWorld;
  varying vec2 vLocalXZ;

  vec3 waveNormal(vec2 p, float t, float wind) {
    // Analytic derivatives of the vertex waves plus finer wind ripples.
    float nx =
      cos(p.x * 1.55 + t * 1.25) * 1.55 * 0.034 +
      cos(p.x * 0.62 - p.y * 0.74 + t * 0.8) * 0.62 * 0.026 +
      cos((p.x + p.y) * 3.1 + t * 1.85) * 3.1 * 0.011;
    float nz =
      sin(p.x * 0.62 - p.y * 0.74 + t * 0.8) * 0.74 * 0.026 +
      cos(p.y * 2.15 - t * 1.05) * 2.15 * 0.025 +
      cos((p.x + p.y) * 3.1 + t * 1.85) * 3.1 * 0.011;
    float fineX =
      (sin(p.x * 5.6 + p.y * 1.8 + t * 2.6) + sin(p.x * 3.3 - p.y * 4.1 - t * 1.9) * 0.7) *
      0.012 * (0.6 + 0.4 * wind);
    float fineZ =
      (cos(p.y * 6.2 - p.x * 2.2 + t * 2.3) + sin(p.x * 4.4 + p.y * 2.7 + t * 1.6) * 0.6) *
      0.012 * (0.6 + 0.4 * wind);
    return normalize(vec3(-(nx + fineX) * 2.4, 1.0, -(nz + fineZ) * 2.4));
  }

  void main() {
    float r = length(vWorld.xz - uCenter);
    if (r > uRadius) discard;

    float t = uTime;
    vec3 N = waveNormal(vWorld.xz, t, uWindStrength);
    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.035 + 0.965 * pow(1.0 - ndv, 5.0);

    // Screen-space refraction: sample the scene rendered without the water plane.
    vec2 screenUv = gl_FragCoord.xy / uResolution;
    float dist = length(cameraPosition - vWorld);
    float refractK = uRefract * 0.052 / (1.0 + dist * 0.035);
    vec2 offset = N.xz * refractK;
    vec2 rUv = clamp(screenUv + offset * 1.06, 0.002, 0.998);
    vec2 gUv = clamp(screenUv + offset, 0.002, 0.998);
    vec2 bUv = clamp(screenUv + offset * 0.94, 0.002, 0.998);
    vec3 refracted = vec3(
      texture2D(tRefraction, rUv).r,
      texture2D(tRefraction, gUv).g,
      texture2D(tRefraction, bUv).b
    );

    // Blue-green absorption scaled by water depth (deeper centre reads richer).
    float depthK = smoothstep(uRadius * 0.15, uRadius * 0.95, r);
    // Clear moonwell water: colour absorption acts as a tint on the refracted
    // bed so caustics, pebbles and submerged stones stay readable.
    vec3 absorption = mix(uShallowColor, uDeepColor, 0.3 + 0.7 * depthK);
    refracted *= absorption;

    // Sky reflection + sharp moon/sun glitter.
    vec3 R = reflect(-V, N);
    float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 skyReflect = mix(uSkyHorizon, uSkyTop, smoothstep(0.35, 0.95, up));
    // Specular glints: compare the reflected ray to the moon direction so the
    // highlight only appears in a narrow glade of sparkles, never as a sheet.
    vec3 moonDir = normalize(vec3(-0.32, 0.52, -0.79));
    float moonAlign = clamp(dot(R, moonDir), 0.0, 1.0);
    float spec = pow(moonAlign, 56.0) * 1.15;
    float sparkle = pow(moonAlign, 12.0) * 0.06;

    vec3 color = mix(refracted, skyReflect, clamp(fresnel * 0.58, 0.0, 0.64));
    color += uSunColor * (spec + sparkle);
    // Faint moonlit sheen reveals the ripple field even at low viewing angles.
    color += mix(uSkyHorizon, uSunColor, 0.35) * (0.08 + 0.22 * fresnel);

    // Thin moonlit foam where water laps the shore.
    float shore = smoothstep(uRadius - 0.85, uRadius - 0.08, r);
    float lap = 0.5 + 0.5 * sin(atan(vWorld.z - uCenter.y, vWorld.x - uCenter.x) * 14.0 + t * 1.7);
    float foam = shore * shore * (0.18 + 0.42 * lap);
    color += mix(uSunColor, vec3(0.6, 0.8, 0.86), 0.55) * foam * 0.28;

    gl_FragColor = vec4(color, 1.0);
  }
`,U1=`
  precision highp float;
  uniform vec2 uCenter;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec3 vWorld;

  float causticPattern(vec2 uv, float time) {
    vec2 p = mod(uv * 6.28318530718, 6.28318530718) - 250.0;
    vec2 i = p;
    float c = 1.0;
    float inten = 0.005;
    for (int n = 0; n < 5; n++) {
      float t = time * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + t) / inten), p.y / (cos(i.y + t) / inten)));
    }
    c /= 5.0;
    c = 1.17 - pow(c, 1.4);
    return clamp(pow(abs(c), 7.5) * 1.15, 0.0, 1.0);
  }

  void main() {
    vec2 rel = vWorld.xz - uCenter;
    float r = length(rel);
    if (r > 7.5) discard;
    float pattern = causticPattern(vWorld.xz * 0.13 + vec2(0.13, 0.37), uTime * 0.55);
    float ripple = 0.84 + 0.16 * sin(rel.x * 1.4 + uTime * 0.9) * cos(rel.y * 1.2 - uTime * 0.7);
    float fade = 1.0 - smoothstep(2.8, 7.2, r);
    float alpha = pattern * ripple * fade * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;class N1{group=new ne;water;waterY;floorY;scene;world;surfaceGroup=new ne;waterMat;causticMat;refractionRT;rtSize=new ht(0,0);resolution=new ht(1,1);lilyPads=null;lilyBase=[];lotusPetals=null;lotusHearts=null;lotusBase=[];fireflies=null;fireflyBase=null;fireflyPhase=null;dummy=new Pe;tmpColor=new bt;tmpSize=new ht;glowLight;constructor(t,e){this.scene=t,this.world=e,this.floorY=e.getPondFloorY(),this.waterY=this.floorY+pt.waterDepth,this.group.name="moonwell-pond",this.refractionRT=new tn(512,512,{type:hn,minFilter:Sn,magFilter:Sn,depthBuffer:!0}),this.waterMat=new Se({name:"MoonwellWater",vertexShader:I1,fragmentShader:L1,transparent:!0,depthWrite:!1,side:ai,uniforms:{tRefraction:{value:this.refractionRT.texture},uResolution:{value:this.resolution},uCenter:{value:new ht(pt.x,pt.z)},uRadius:{value:pt.waterRadius},uTime:{value:0},uWindStrength:vn.uWindStrength,uRefract:{value:1},uSkyTop:{value:new bt(133135)},uSkyHorizon:{value:new bt(663592)},uSunColor:{value:new bt(10996975)},uDeepColor:{value:new bt(6268596)},uShallowColor:{value:new bt(11855074)}}});const n=new Be(22,22,80,80);n.rotateX(-Math.PI/2),this.water=new tt(n,this.waterMat),this.water.position.set(pt.x,this.waterY,pt.z),this.water.renderOrder=6,this.water.name="pond-water",this.group.add(this.water),this.causticMat=new Se({name:"PondCaustics",transparent:!0,depthWrite:!1,blending:ke,uniforms:{uCenter:{value:new ht(pt.x,pt.z)},uTime:{value:0},uIntensity:{value:.55},uColor:{value:new bt(9694709)}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:U1});const i=new Be(16,16,1,1);i.rotateX(-Math.PI/2);const s=new tt(i,this.causticMat);s.position.set(pt.x,this.floorY+.3,pt.z),s.renderOrder=2,s.name="pond-caustics",this.group.add(s);const r=Ai(new kn(1,2),.2,1.8,37,!0),a=new _s({color:16777215,roughness:.42,metalness:.03,flatShading:!0,clearcoat:.7,clearcoatRoughness:.2});jt(a,"rock"),a.color.setHex(16777215);const l=58,c=new Xe(r,a,l);c.receiveShadow=!0,c.name="pond-pebbles";const h=Kt(6011);for(let _t=0;_t<l;_t++){const Rt=h()*Math.PI*2,St=1+Math.sqrt(h())*4.9,$=pt.x+Math.cos(Rt)*St,Q=pt.z+Math.sin(Rt)*St,at=.085+Math.pow(h(),1.4)*.3;this.dummy.position.set($,this.floorY+at*.22,Q),this.dummy.rotation.set(h()*.5,h()*6.28,h()*.5),this.dummy.scale.set(at*(.9+h()*.8),at*.46,at*(.8+h()*.6)),this.dummy.updateMatrix(),c.setMatrixAt(_t,this.dummy.matrix);const yt=.42+h()*.3;this.tmpColor.setRGB(yt*.86,yt*1,yt*.95),c.setColorAt(_t,this.tmpColor)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.group.add(c);const u=E1(77,7),d=new st({color:5271134,roughness:.97,side:de});jt(d,"leaf"),d.envMapIntensity=.45,In(d,{amount:.12,heightMin:.06,heightMax:1.25,frequency:2}),ln(d,{color:4887406,strength:.07,power:2.2});const f=380,v=new Xe(u,d,f);v.name="pond-reeds";let g=0;const m=Kt(8821);let p=0;for(;g<f&&p<9e3;){p++;const _t=m()*Math.PI*2,Rt=6.4+m()*2.9,St=pt.x+Math.cos(_t)*Rt,$=pt.z+Math.sin(_t)*Rt,Q=e.terrainHeight(St,$);if(Q<this.waterY-.36||Q>this.waterY+.38)continue;const at=.74+m()*.42;this.dummy.position.set(St,Math.min(Q,this.waterY+.02)-.04,$),this.dummy.rotation.set((m()-.5)*.18,m()*6.28,(m()-.5)*.18),this.dummy.scale.set(at,at*(.8+m()*.4),at),this.dummy.updateMatrix(),v.setMatrixAt(g,this.dummy.matrix),this.tmpColor.setHSL(.26+m()*.07,.34+m()*.15,.07+m()*.04),v.setColorAt(g,this.tmpColor),g++}v.count=g,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.group.add(v);const x=new Fs(.34,18,.32,Math.PI*2-.64);x.rotateX(-Math.PI/2);const y=new _s({color:16777215,roughness:.52,metalness:.02,side:de,clearcoat:.3,clearcoatRoughness:.3,envMapIntensity:.5});jt(y,"leaf"),y.envMapIntensity=.5,ln(y,{color:5156486,strength:.16,power:2});const M=34;this.lilyPads=new Xe(x,y,M),this.lilyPads.receiveShadow=!0;const _=Kt(3107);for(let _t=0;_t<M;_t++){const Rt=_()*Math.PI*2,St=1.8+Math.sqrt(_())*4.6,$=pt.x+Math.cos(Rt)*St,Q=pt.z+Math.sin(Rt)*St,at=.65+_()*.9,yt=_()*Math.PI*2,gt=_()*Math.PI*2;this.lilyBase.push({x:$,z:Q,s:at,rot:yt,phase:gt}),this.tmpColor.setHSL(.32+_()*.06,.38+_()*.14,.065+_()*.04),this.lilyPads.setColorAt(_t,this.tmpColor)}this.lilyPads.instanceColor&&(this.lilyPads.instanceColor.needsUpdate=!0),this.surfaceGroup.add(this.lilyPads);const w=new st({color:6066073,emissive:1725280,emissiveIntensity:.4,roughness:.42,side:de});ln(w,{color:9426144,strength:.24,power:1.8});const T=new st({color:8828605,emissive:2781050,emissiveIntensity:.5,roughness:.48}),C=[],b=(_t,Rt,St,$,Q,at)=>{for(let yt=0;yt<_t;yt++){const gt=new rn($,St,5);gt.translate(0,St/2,0),gt.rotateX(Q),gt.translate(0,at,Rt),gt.rotateY(yt/_t*Math.PI*2+Rt*9),C.push(gt)}};b(8,.06,.31,.078,.95,0),b(6,.035,.23,.06,.58,.02);const S=F1(C,"Lotus petals"),A=7,P=new Xe(S,w,A),L=new Xe(new kn(.056,1),T,A);P.name="lotus-petals",L.name="lotus-hearts";for(let _t=0;_t<A;_t++){const Rt=this.lilyBase[(4+_t*5)%this.lilyBase.length];this.lotusBase.push({x:Rt.x,z:Rt.z,s:.95+Rt.s*.4,phase:Rt.phase,rot:Rt.phase*.7})}this.surfaceGroup.add(P,L),this.lotusPetals=P,this.lotusHearts=L;const U=document.createElement("canvas");U.width=64,U.height=64;const F=U.getContext("2d"),z=F.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,"rgba(255,255,255,1)"),z.addColorStop(.28,"rgba(190,240,255,0.85)"),z.addColorStop(1,"rgba(80,180,220,0)"),F.fillStyle=z,F.fillRect(0,0,64,64);const B=new Tn(U),N=64,Y=new Float32Array(N*3);this.fireflyBase=new Float32Array(N*3),this.fireflyPhase=new Float32Array(N);const J=Kt(9301);for(let _t=0;_t<N;_t++){const Rt=J()*Math.PI*2,St=1.5+Math.sqrt(J())*7.8,$=pt.x+Math.cos(Rt)*St,Q=pt.z+Math.sin(Rt)*St,at=this.waterY+.25+J()*2.4;this.fireflyBase[_t*3]=$,this.fireflyBase[_t*3+1]=at,this.fireflyBase[_t*3+2]=Q,this.fireflyPhase[_t]=J()*Math.PI*2,Y[_t*3]=$,Y[_t*3+1]=at,Y[_t*3+2]=Q}const ut=new fe;ut.setAttribute("position",new ve(Y,3));const Tt=new Xi({map:B,color:10479860,size:.19,transparent:!0,opacity:.66,blending:ke,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.fireflies=new Hi(ut,Tt),this.fireflies.renderOrder=7,this.group.add(this.fireflies),this.glowLight=new Ue(5031124,3.4,12,2),this.glowLight.position.set(pt.x,this.waterY+1.3,pt.z),this.group.add(this.glowLight),this.group.add(this.surfaceGroup),t.add(this.group)}prepareRefraction(t,e,n){if(this.group.visible=n,!n)return;t.getDrawingBufferSize(this.tmpSize);const i=Math.max(2,Math.floor(this.tmpSize.x*.75)),s=Math.max(2,Math.floor(this.tmpSize.y*.75));(this.rtSize.x!==i||this.rtSize.y!==s)&&(this.rtSize.set(i,s),this.refractionRT.setSize(i,s)),this.resolution.set(this.tmpSize.x,this.tmpSize.y),this.water.visible=!1,this.surfaceGroup.visible=!1;const r=t.getRenderTarget();t.setRenderTarget(this.refractionRT),t.clear(),t.render(this.scene,e),t.setRenderTarget(r),this.water.visible=!0,this.surfaceGroup.visible=!0}update(t,e,n,i){this.waterMat.uniforms.uTime.value=t,this.causticMat.uniforms.uTime.value=t,this.waterMat.uniforms.uSkyTop.value.setHex(e.skyTop),this.waterMat.uniforms.uSkyHorizon.value.setHex(e.skyHorizon),this.waterMat.uniforms.uSunColor.value.setHex(e.sunColor);const s=this.tmpColor.setHex(e.skyHorizon).lerp(new bt(10482431),.62);if(this.causticMat.uniforms.uColor.value.copy(s),this.causticMat.uniforms.uIntensity.value=i?0:.72+.1*Math.sin(t*.7),this.glowLight.intensity=i?0:2+Math.sin(t*1.3)*.45,k1(this.lilyPads,this.lilyBase,this.waterY,t,i),this.lotusPetals&&this.lotusHearts){for(let r=0;r<this.lotusBase.length;r++){const a=this.lotusBase[r],l=Math.sin(t*1.1+a.phase)*.022,c=i?1e-4:1;this.dummy.position.set(a.x+Math.sin(t*.4+a.phase)*.04,this.waterY+.06+l,a.z+Math.cos(t*.36+a.phase)*.04),this.dummy.rotation.set(Math.sin(t*.9+a.phase)*.03,a.rot+Math.sin(t*.25+a.phase)*.3,Math.cos(t*.7+a.phase)*.03),this.dummy.scale.setScalar(a.s*c),this.dummy.updateMatrix(),this.lotusPetals.setMatrixAt(r,this.dummy.matrix),this.dummy.position.y+=.03*a.s,this.dummy.scale.setScalar(a.s*c*(.9+Math.sin(t*1.7+a.phase)*.08)),this.dummy.updateMatrix(),this.lotusHearts.setMatrixAt(r,this.dummy.matrix)}this.lotusPetals.instanceMatrix.needsUpdate=!0,this.lotusHearts.instanceMatrix.needsUpdate=!0}if(this.fireflies&&this.fireflyBase&&this.fireflyPhase){const r=this.fireflies.geometry.attributes.position,a=r.array,l=this.fireflyPhase.length,c=vn.uWindDir.value,h=vn.uWindStrength.value;for(let u=0;u<l;u++){const d=this.fireflyPhase[u];a[u*3]=this.fireflyBase[u*3]+Math.sin(t*.42+d)*1.1+Math.sin(t*.13+d*2)*h*2*c.x,a[u*3+1]=this.fireflyBase[u*3+1]+Math.sin(t*.9+d*1.7)*.35,a[u*3+2]=this.fireflyBase[u*3+2]+Math.cos(t*.37+d)*1.1+Math.sin(t*.11+d*1.3)*h*2*c.y}r.needsUpdate=!0,this.fireflies.material.opacity=i?0:.46+.18*Math.sin(t*2.1)+(n?.08:0)}}}function F1(o,t){const e=li(o,!1);for(const n of o)n.dispose();if(!e)throw new Error(`${t} geometry merge failed`);return e.computeBoundingSphere(),e}function k1(o,t,e,n,i){if(!o)return;const s=new Pe;for(let r=0;r<t.length;r++){const a=t[r];s.position.set(a.x+Math.sin(n*.31+a.phase)*.05,e+.03+Math.sin(n*1.15+a.phase)*.018,a.z),s.rotation.set(Math.sin(n*.8+a.phase)*.025,a.rot+Math.sin(n*.2+a.phase)*.08,Math.cos(n*.7+a.phase)*.025),s.scale.setScalar(a.s*(i?1e-4:1)),s.updateMatrix(),o.setMatrixAt(r,s.matrix)}o.instanceMatrix.needsUpdate=!0}const ra=new D(0,1,0);function Jo(o,t=4,e=!1){const n=Kt(o),i=[],s=[],r=[],a=new kn(1,1),l=(g,m,p=1)=>{const x=a.clone(),y=x.attributes.position;for(let w=0;w<y.count;w++){const T=.85+n()*.3;y.setXYZ(w,y.getX(w)*T,y.getY(w)*T,y.getZ(w)*T)}y.needsUpdate=!0,x.computeVertexNormals();const M=new Fn(n()*Math.PI,n()*Math.PI*2,n()*Math.PI),_=new D(m*(.9+n()*.45),m*(.5+n()*.28)*p,m*(.9+n()*.45));x.applyMatrix4(new he().compose(g.clone(),new oi().setFromEuler(M),_)),s.push(x)},c=(g,m,p)=>{l(g,p);const x=e?2:1;for(let y=0;y<x;y++){const M=n()*Math.PI*2,_=new D(Math.cos(M),(n()-.5)*.8,Math.sin(M)).multiplyScalar(.24+n()*.3).addScaledVector(m,.16+n()*.24);l(g.clone().add(_),p*(.56+n()*.26),.9)}},h=(g,m,p,x,y)=>{const M=g.clone().addScaledVector(m,p),_=x*.66,w=new se(_,x,p,y>2?8:y>0?6:4,2,!0);w.translate(0,p/2,0);const T=new oi().setFromUnitVectors(ra,m);if(w.applyQuaternion(T),w.translate(g.x,g.y,g.z),i.push(w),y<=0||x<.028){r.push(M.clone()),c(M,m,.48+n()*.34);return}y<=2&&n()<(e?.82:.66)&&l(g.clone().addScaledVector(m,p*(.55+n()*.3)),.34+n()*.3,.88);const C=y>=3||n()<.5?3:2,b=new D().crossVectors(m,Math.abs(m.y)>.82?new D(1,0,.2):ra);b.lengthSq()<1e-4&&b.set(1,0,0),b.normalize();const S=n()*Math.PI*2;for(let A=0;A<C;A++){const P=S+A/C*Math.PI*2+(n()-.5)*.7,L=.42+n()*.38,U=b.clone().applyAxisAngle(m,P),F=m.clone().applyAxisAngle(U,L);F.y+=.13,F.normalize();const z=y>=3?g.clone().addScaledVector(m,p*(.72+n()*.28)):M;h(z,F,p*(.64+n()*.09),_*(.72+n()*.1),y-1)}},u=new D((n()-.5)*.14,1,(n()-.5)*.14).normalize();h(new D(0,0,0),u,2.9,.44,t);const d=6;for(let g=0;g<d;g++){const m=g/d*Math.PI*2+(n()-.5)*.36,p=.78+n()*.34,x=new se(.05,.16,p,5,1,!0);x.translate(0,p/2,0);const y=new D(Math.cos(m),-.42-n()*.12,Math.sin(m)).normalize();x.applyQuaternion(new oi().setFromUnitVectors(ra,y)),x.translate(Math.cos(m)*.16,.36,Math.sin(m)*.16),i.push(x)}const f=li(i,!1),v=li(s,!1);a.dispose();for(const g of i)g.dispose();for(const g of s)g.dispose();if(!f||!v)throw new Error("Fractal tree geometry merge failed");return f.computeBoundingSphere(),v.computeBoundingSphere(),{branchGeo:f,leafGeo:v,tips:r}}function aa(o){const t=new kn(1,2);Ai(t,.32,1.3,o,!0),t.scale(1.08,.72,.95),t.computeVertexNormals();const e=t.attributes.position,n=t.attributes.normal,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),l=e.getZ(s),c=Qt(.08,.85,n.getY(s)),h=au(r*1.7+o*.31,a*1.7+3.2,l*1.7-1.4,o+17,3),u=Qt(.46,.78,c*.72+h*.5)*.58,d=Qt(-.15,-.85,a)*.24,f=.62+h*.22-d;i[s*3]=f*(1-u)+.46*u,i[s*3+1]=f*(1-u)+.62*u,i[s*3+2]=f*.97*(1-u)+.42*u}return t.setAttribute("color",new ve(i,3)),t}class O1{pond;group=new ne;scene;camera;renderer;world;envRenderTarget=null;fractalMeshes=[];shaftMat=null;shaftGroup=new ne;flashBeam=null;flashBeamMat=null;heroGroup=null;heroLight=null;heroPodsMat=null;ruinLight=null;pondsLightSeen=!1;bounceLights=[];leafMesh=null;leafState=[];heroMushrooms=[];dust=null;dustBase=null;dustPhase=null;dummy=new Pe;tmpColor=new bt;tmpColorB=new bt;stats={fractalVariants:3,instancedTrees:0,fractalSegments:0,heroTree:!1,weathered:0,sssMaterials:6,instancedMeshes:0,totalInstances:0,physicalMaterials:0,textureSets:0,boulders:0,shafts:0,leaves:0,dust:0,bounceLights:0,heroX:0,heroZ:0,saplings:0,ferns:0,flowers:0,mushrooms:0,logs:0,rubble:0,wetStones:0,pondGrass:0,pebbles:0,leafLitter:0,campFringe:0};constructor(t,e,n,i){this.scene=t,this.camera=e,this.renderer=n,this.world=i,this.group.name="graphics-fx",this.buildEnvironmentMap(),this.pond=new N1(t,i),this.stats.weathered+=x1(t),this.buildFractalTrees(),this.buildBouldersAndRuins(),this.buildUnderstory(),this.buildVolumetricShafts(),this.buildFlashlightBeam(),this.buildBounceLights(),this.buildWindParticles(),t.add(this.group);let s=0,r=0;const a=new Set;t.traverse(l=>{const c=l;c.isInstancedMesh&&(s++,r+=c.count);const h=l;if(h.isMesh){const u=Array.isArray(h.material)?h.material:[h.material];for(const d of u)d.isMeshPhysicalMaterial&&a.add(d)}}),this.stats.instancedMeshes=s,this.stats.totalInstances=r,this.stats.physicalMaterials=a.size,this.stats.textureSets=d1.length}buildEnvironmentMap(){const t=new sl(this.renderer),e=new Vh,n=[],i=new Se({side:qe,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 top = vec3(0.11, 0.23, 0.34);
          vec3 horizon = vec3(0.09, 0.2, 0.23);
          vec3 ground = vec3(0.025, 0.05, 0.04);
          vec3 col = mix(horizon, top, smoothstep(0.5, 0.95, h));
          col = mix(ground, col, smoothstep(0.38, 0.56, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),s=new tt(new Re(40,24,16),i);e.add(s),n.push(s.geometry,i);const r=(l,c,h)=>{const u=new Ye({side:de});u.color.setRGB(l[0],l[1],l[2]);const d=new Be(c,c),f=new tt(d,u);f.position.set(h[0],h[1],h[2]),f.lookAt(0,0,0),e.add(f),n.push(d,u)};r([2.8,3.6,4.8],6,[-11,15,10]),r([.7,2.4,2.7],9,[-14,3,-8]),r([3.2,1.7,.7],7,[15,2,-6]);const a=t.fromScene(e,.045,.1,100);this.envRenderTarget=a,this.scene.environment=a.texture,this.scene.environmentIntensity=.36,t.dispose();for(const l of n)l.dispose()}buildFractalTrees(){const t=[Jo(1701),Jo(2718),Jo(3141)],e=Kt(55021),n=[],i=[],s=(U,F,z,B,N=1.1,Y=.82,J=1.32)=>{if(Math.hypot(U,F)>92||Zs(U,F,pt.x,pt.z)<pt.clearR+1||!this.world.isEnvSpotFree(U,F,N))return!1;for(const Tt of i)if(Zs(U,F,Tt.x,Tt.z)<z)return!1;const ut=Y+e()*(J-Y);return n.push({x:U,z:F,rot:e()*Math.PI*2,scale:ut,variant:n.length%3}),i.push({x:U,z:F}),this.world.addEnvObstacle(U,F,.5*ut+.18),!0};for(let U=0;U<26;U++){const F=e()*Math.PI*2,z=pt.clearR+1.4+e()*11.5;s(pt.x+Math.cos(F)*z,pt.z+Math.sin(F)*z,3.4,!0,1.2)}for(let U=0;U<14;U++){const F=.15+e()*.75,z=-8+(pt.x+7- -8)*F,B=3+(pt.z+2-3)*F,N=e()<.5?-1:1,Y=4.2+e()*4.2;s(z+N*Y*.55,B+N*Y*.84,3.2,!0,1.1)}let r=0;for(;n.length<48&&r<400;){r++;const U=e()*Math.PI*2,F=20+Math.sqrt(e())*62;s(Math.cos(U)*F,Math.sin(U)*F,4.2,!0,1.4)}let a=0;for(;this.stats.saplings<18&&a<400;){a++;const U=e()*Math.PI*2,F=pt.clearR+1.4+e()*9.5;s(pt.x+Math.cos(U)*F,pt.z+Math.sin(U)*F,2.2,!0,.55,.34,.58)&&this.stats.saplings++}const l=new st({color:7759959,roughness:.95,metalness:.02});jt(l,"bark"),In(l,{amount:.018,heightMin:.8,heightMax:8.5,frequency:1.2});const c=new st({color:16777215,roughness:.9,flatShading:!0});jt(c,"leaf"),In(c,{amount:.055,heightMin:1.6,heightMax:8.8,frequency:1.42}),ln(c,{color:5222032,strength:.36,power:2.3}),this.stats.sssMaterials++;for(let U=0;U<t.length;U++){const F=t[U],z=n.filter(Y=>Y.variant===U);if(!z.length)continue;this.stats.fractalSegments+=F.branchGeo.attributes.position.count/3;const B=new Xe(F.branchGeo,l,z.length);B.castShadow=!0,B.receiveShadow=!0,B.name=`fractal-branches-${U}`;const N=new Xe(F.leafGeo,c,z.length);N.castShadow=!0,N.name=`fractal-canopy-${U}`;for(let Y=0;Y<z.length;Y++){const J=z[Y],ut=this.world.terrainHeight(J.x,J.z);this.dummy.position.set(J.x,ut-.08,J.z),this.dummy.rotation.set(0,J.rot,0),this.dummy.scale.setScalar(J.scale),this.dummy.updateMatrix(),B.setMatrixAt(Y,this.dummy.matrix),N.setMatrixAt(Y,this.dummy.matrix);const Tt=.68+e()*.25;this.tmpColor.setRGB(.56*Tt,.5*Tt,.43*Tt),B.setColorAt(Y,this.tmpColor),this.tmpColor.setHSL(.35+e()*.07,.3+e()*.16,.17+e()*.085),N.setColorAt(Y,this.tmpColor)}B.instanceMatrix.needsUpdate=!0,N.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),N.instanceColor&&(N.instanceColor.needsUpdate=!0),this.fractalMeshes.push(B,N),this.group.add(B,N)}this.stats.instancedTrees=n.length;const h=Jo(8851,5,!0),u=Kt(8802);let d=pt.x-9.4,f=pt.z+9.6;for(let U=0;U<14;U++){const F=Math.PI*.62+U*.19,z=pt.clearR+2.7+U%3*.9,B=pt.x+Math.cos(F)*z,N=pt.z+Math.sin(F)*z;if(this.world.isEnvSpotFree(B,N,1.9)){d=B,f=N;break}}const v=this.world.terrainHeight(d,f),g=new ne;g.name="elder-tree",g.position.set(d,v-.15,f),g.rotation.y=.7,g.scale.setScalar(1.62);const m=new st({color:4883572,roughness:.88,flatShading:!0});jt(m,"leaf"),In(m,{amount:.05,heightMin:1.8,heightMax:8.6,frequency:1.28}),ln(m,{color:5222032,strength:.32,power:2.3}),this.stats.sssMaterials++;const p=new tt(h.branchGeo,l);p.castShadow=!0,p.receiveShadow=!0;const x=new tt(h.leafGeo,m);x.castShadow=!0,g.add(p,x);const y=new kn(.11,1),M=new st({color:10478828,emissive:3061446,emissiveIntensity:1.15,roughness:.25,metalness:.15});ln(M,{color:10478847,strength:.55,power:1.6}),this.stats.sssMaterials++,this.heroPodsMat=M;const _=Math.min(14,h.tips.length),w=new Xe(y,M,_);w.name="elder-memory-pods";for(let U=0;U<_;U++){const F=h.tips[Math.floor((U+.5)*(h.tips.length/_))%h.tips.length];this.dummy.position.set(F.x+(u()-.5)*.45,F.y-.35-u()*.55,F.z+(u()-.5)*.45),this.dummy.rotation.set(u()*.6,u()*6.28,u()*.6),this.dummy.scale.setScalar(.7+u()*.75),this.dummy.updateMatrix(),w.setMatrixAt(U,this.dummy.matrix)}w.instanceMatrix.needsUpdate=!0,g.add(w);const T=new st({color:9163464,emissive:2260356,emissiveIntensity:.6,roughness:.55});ln(T,{color:10809058,strength:.55,power:1.7}),this.stats.sssMaterials++;const C=new st({color:9218212,roughness:.85});jt(C,"leaf");const b=new Re(.17,10,6,0,Math.PI*2,0,Math.PI/2),S=new se(.035,.055,.24,7),A=new Xe(b,T,11),P=new Xe(S,C,11);A.name="elder-mushroom-caps",P.name="elder-mushroom-stems";for(let U=0;U<11;U++){const F=u()*Math.PI*2,z=2.1+u()*2.1,B=d+Math.cos(F)*z,N=f+Math.sin(F)*z,Y=this.world.terrainHeight(B,N),J=.8+u()*.9;this.dummy.rotation.set(0,u()*6.28,0),this.dummy.position.set(B,Y+.18+J*.1,N),this.dummy.scale.setScalar(J),this.dummy.updateMatrix(),A.setMatrixAt(U,this.dummy.matrix),this.dummy.position.set(B,Y+.11*J,N),this.dummy.scale.setScalar(J),this.dummy.updateMatrix(),P.setMatrixAt(U,this.dummy.matrix)}A.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,this.scene.add(A,P),this.heroMushrooms.push(A,P);const L=new Ue(4834514,5.5,15,2);L.position.set(.2,4.6,.2),g.add(L),this.heroLight=L,this.heroGroup=g,this.scene.add(g),this.world.addEnvObstacle(d,f,1.45),this.stats.heroTree=!0,this.stats.heroX=d,this.stats.heroZ=f}buildBouldersAndRuins(){const t=Kt(40217),e=new _s({color:16777215,roughness:.72,metalness:.03,vertexColors:!0,flatShading:!0,clearcoat:.32,clearcoatRoughness:.42});jt(e,"rock"),e.color.setHex(8161411);const n=[aa(101),aa(202),aa(303)],i=[[],[],[]],s=[],r=(g,m,p,x,y)=>{if(Math.hypot(g,m)>92||!this.world.isEnvSpotFree(g,m,.35,y))return!1;for(const M of s)if(Zs(g,m,M.x,M.z)<M.r+p*.65+.4)return!1;return i[x].push({x:g,z:m,s:p,sy:.78+t()*.42,rot:t()*Math.PI*2}),s.push({x:g,z:m,r:p*.65}),this.world.addEnvObstacle(g,m,p*.58),!0};let a=0;for(;i.flat().length<28&&a<700;){a++;const g=t()*Math.PI*2,m=7+t()*3.8,p=pt.x+Math.cos(g)*m,x=pt.z+Math.sin(g)*m;this.world.terrainHeight(p,x)>this.pond.waterY+1||r(p,x,.42+t()*.85,Math.floor(t()*3),!0)}a=0;let l=i.flat().length;for(;l<58&&a<900;){a++;const g=t()*Math.PI*2,m=18+Math.sqrt(t())*66;r(Math.cos(g)*m,Math.sin(g)*m,.5+t()*1.25,Math.floor(t()*3),!1)&&l++}for(let g=0;g<3;g++){const m=i[g];if(!m.length)continue;const p=new Xe(n[g],e,m.length);p.castShadow=!0,p.receiveShadow=!0,p.name=`noise-boulders-${g}`;for(let x=0;x<m.length;x++){const y=m[x],M=this.world.terrainHeight(y.x,y.z);this.dummy.position.set(y.x,M+y.s*.2,y.z),this.dummy.rotation.set((t()-.5)*.25,y.rot,(t()-.5)*.25),this.dummy.scale.set(y.s,y.s*y.sy,y.s*(.85+t()*.35)),this.dummy.updateMatrix(),p.setMatrixAt(x,this.dummy.matrix)}p.instanceMatrix.needsUpdate=!0,this.stats.boulders+=m.length,this.stats.instancedMeshes++,this.group.add(p)}const c=new st({color:5068377,roughness:.93,flatShading:!0});jt(c,"stone");const h=new st({color:9430254,emissive:3127754,emissiveIntensity:1.45,roughness:.35}),u=[.36,.6,.84,1.08,1.32],d=pt.x+Math.cos(.84)*12.4,f=pt.z+Math.sin(.84)*12.4;for(let g=0;g<u.length;g++){const m=u[g],p=12+g%2*.45;let x=pt.x+Math.cos(m)*p,y=pt.z+Math.sin(m)*p;this.world.isEnvSpotFree(x,y,.55)||(x=pt.x+Math.cos(m)*(p-.6),y=pt.z+Math.sin(m)*(p-.6));const M=1.95+g%3*.38+(g===2?.5:0),_=new re(.82,M,.48,2,5,1);Ai(_,.09,2.3,500+g*17,!0);const w=new tt(_,c),T=this.world.terrainHeight(x,y);w.position.set(x,T+M/2-.22,y),w.rotation.y=Math.atan2(pt.x-x,pt.z-y)+(g%2?.06:-.08),w.rotation.z=(g%2?1:-1)*(.035+g*.008),w.castShadow=!0,w.receiveShadow=!0,w.name=`memory-stone-${g}`;const C=M*.1,b=[[-.16,C,.05,.44],[.16,C+.04,.05,.34],[0,C+.22,.36,.05],[0,C-.08,.24,.045]];for(const[S,A,P,L]of b){const U=new tt(new re(P,L,.035),h);U.position.set(S,A,.275),U.castShadow=!1,w.add(U)}this.scene.add(w),this.world.addEnvObstacle(x,y,.62)}const v=new Ue(4376280,3,11,2);v.position.set(d,this.world.terrainHeight(d,f)+2,f),this.scene.add(v),this.ruinLight=v}buildUnderstory(){const t=Kt(73193),e=this.dummy,n=(E,O,V,Z,G,et)=>{const nt=new Xe(O,V,Z);return nt.name=E,nt.castShadow=G,nt.receiveShadow=et,this.group.add(nt),nt},i=(E,O)=>{E.count=O,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0)};let s=0;const r=R1(91),a=new st({color:10125671,roughness:.92,metalness:.02});jt(a,"bark");const l=16,c=n("fallen-logs",r,a,l,!0,!0);let h=0;for(s=0;h<l&&s<1100;){s++;const E=t()*Math.PI*2,O=16+Math.sqrt(t())*72,V=Math.cos(E)*O,Z=Math.sin(E)*O;if(!this.world.isEnvSpotFree(V,Z,1.45))continue;const G=.72+t()*.65;e.position.set(V,this.world.terrainHeight(V,Z)+.2*G,Z),e.rotation.set((t()-.5)*.18,t()*Math.PI*2,(t()-.5)*.14),e.scale.set(G,G*(.85+t()*.3),G),e.updateMatrix(),c.setMatrixAt(h,e.matrix);const et=.72+t()*.28;this.tmpColor.setRGB(et,et*.98,et*.94),c.setColorAt(h,this.tmpColor),this.world.addEnvObstacle(V,Z,.78*G),h++}i(c,h),this.stats.logs=h;const u=th(71),d=new _s({color:16777215,roughness:.3,metalness:.02,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.35});jt(d,"rock"),d.color.setHex(16777215),d.envMapIntensity=1.35;const f=88,v=n("shore-wet-stones",u,d,f,!1,!0);let g=0;for(s=0;g<f&&s<3200;){s++;const E=t()*Math.PI*2,O=7.5+t()*3.8,V=pt.x+Math.cos(E)*O,Z=pt.z+Math.sin(E)*O,G=this.world.terrainHeight(V,Z);if(G<this.pond.waterY-.46||G>this.pond.waterY+.32||!this.world.isEnvSpotFree(V,Z,.06,!0))continue;const et=.1+Math.pow(t(),1.7)*.4;e.position.set(V,Math.min(G,this.pond.waterY-.03)+et*.12,Z),e.rotation.set((t()-.5)*.5,t()*6.28,(t()-.5)*.5),e.scale.set(et*(.9+t()*.5),et*(.6+t()*.35),et*(.85+t()*.45)),e.updateMatrix(),v.setMatrixAt(g,e.matrix);const nt=.4+t()*.32;this.tmpColor.setRGB(nt*.9,nt*.99,nt*.95),v.setColorAt(g,this.tmpColor),g++}i(v,g),this.stats.wetStones=g;const m=new _s({color:16777215,roughness:.58,metalness:.02,clearcoat:.35,clearcoatRoughness:.42});jt(m,"stone"),m.color.setHex(16777215);const p=150,x=n("floor-pebbles",u,m,p,!1,!0);let y=0;for(s=0;y<p&&s<4200;){s++;const E=t()*Math.PI*2,O=12+Math.sqrt(t())*68,V=Math.cos(E)*O,Z=Math.sin(E)*O;if(!this.world.isEnvSpotFree(V,Z,.08))continue;const G=.055+Math.pow(t(),1.6)*.24;e.position.set(V,this.world.terrainHeight(V,Z)+G*.16,Z),e.rotation.set((t()-.5)*.7,t()*6.28,(t()-.5)*.7),e.scale.set(G*(.9+t()*.6),G*(.5+t()*.4),G*(.8+t()*.5)),e.updateMatrix(),x.setMatrixAt(y,e.matrix);const et=.34+t()*.3;this.tmpColor.setRGB(et*.94,et*.98,et*1),x.setColorAt(y,this.tmpColor),y++}i(x,y),this.stats.pebbles=y;const M=P1(881),_=new st({color:9082776,roughness:.92,flatShading:!0});jt(_,"stone");const w=18,T=n("ruin-rubble",M,_,w,!0,!0);let C=0;for(s=0;C<w&&s<1400;){s++;const E=.2+t()*1.28,O=10.7+t()*2.9,V=pt.x+Math.cos(E)*O,Z=pt.z+Math.sin(E)*O;if(!this.world.isEnvSpotFree(V,Z,.12,!0))continue;const G=.42+t()*.85;e.position.set(V,this.world.terrainHeight(V,Z)+G*.13,Z),e.rotation.set((t()-.5)*.5,t()*6.28,(t()-.5)*.55),e.scale.set(G*(.8+t()*.6),G*(.65+t()*.45),G*(.8+t()*.6)),e.updateMatrix(),T.setMatrixAt(C,e.matrix);const et=.62+t()*.34;this.tmpColor.setRGB(et*.92,et*.98,et),T.setColorAt(C,this.tmpColor),C++}i(T,C),this.stats.rubble=C;const b=y1(501),S=new st({color:16777215,roughness:.84,side:de});jt(S,"leaf"),In(S,{amount:.12,heightMin:.03,heightMax:.85,frequency:1.9}),ln(S,{color:4168304,strength:.22,power:2.1}),this.stats.sssMaterials++;const A=660,P=n("ferns",b,S,A,!1,!0);let L=0;for(s=0;L<A&&s<11e3;){s++;let E=0,O=0,V=0;if(L<290){const G=t()*Math.PI*2,et=8+t()*3.2;if(E=pt.x+Math.cos(G)*et,O=pt.z+Math.sin(G)*et,V=this.world.terrainHeight(E,O),V<this.pond.waterY-.04||V>this.pond.waterY+1||!this.world.isEnvSpotFree(E,O,.14,!0))continue}else if(L<400){const G=t()*Math.PI*2,et=13.2+t()*6.6;if(E=Math.cos(G)*et,O=Math.sin(G)*et,!this.world.isEnvSpotFree(E,O,.22,!0)||this.world.distanceToPaths(E,O)<1.5)continue;V=this.world.terrainHeight(E,O)}else{const G=t()*Math.PI*2,et=13+Math.sqrt(t())*74;if(E=Math.cos(G)*et,O=Math.sin(G)*et,!this.world.isEnvSpotFree(E,O,.24))continue;V=this.world.terrainHeight(E,O)}const Z=.52+t()*.6;e.position.set(E,V-.02,O),e.rotation.set((t()-.5)*.14,t()*6.28,(t()-.5)*.14),e.scale.set(Z*(.85+t()*.35),Z*(.8+t()*.35),Z*(.85+t()*.35)),e.updateMatrix(),P.setMatrixAt(L,e.matrix),this.tmpColor.setHSL(.3+t()*.075,.32+t()*.15,.11+t()*.075),P.setColorAt(L,this.tmpColor),L++}i(P,L),this.stats.ferns=L;const U=lu(909,12,.62),F=new st({color:16777215,roughness:.94,side:de});jt(F,"leaf"),In(F,{amount:.11,heightMin:.02,heightMax:.64,frequency:2.05}),ln(F,{color:4892792,strength:.28,power:2.2}),this.stats.sssMaterials++;const z=460,B=n("moonwell-bank-grass",U,F,z,!1,!0);let N=0;for(s=0;N<z&&s<8e3;){s++;const E=t()*Math.PI*2,O=8+t()*3.15,V=pt.x+Math.cos(E)*O,Z=pt.z+Math.sin(E)*O,G=this.world.terrainHeight(V,Z);if(G<this.pond.waterY+.02||G>this.pond.waterY+1.12||!this.world.isEnvSpotFree(V,Z,.06,!0))continue;const et=.6+t()*.42;e.position.set(V,G-.01,Z),e.rotation.set(0,t()*6.28,0),e.scale.set(et,et*(.8+t()*.4),et),e.updateMatrix(),B.setMatrixAt(N,e.matrix),this.tmpColor.setHSL(.28+t()*.08,.32+t()*.15,.1+t()*.065),B.setColorAt(N,this.tmpColor),N++}i(B,N),this.stats.pondGrass=N;const Y=T1(21),J=A1(22),ut=new st({color:16777215,roughness:.85,side:de});jt(ut,"leaf"),In(ut,{amount:.1,heightMin:.02,heightMax:.46,frequency:2.2});const Tt=new st({color:16777215,roughness:.5,emissive:2845816,emissiveIntensity:.5,side:de});jt(Tt,"leaf"),ln(Tt,{color:12577279,strength:.4,power:1.8}),this.stats.sssMaterials++;const _t=190,Rt=n("flower-stems",Y,ut,_t,!1,!1),St=n("flower-blooms",J,Tt,_t,!1,!1);let $=0;for(s=0;$<_t&&s<9e3;){s++;let E=0,O=0,V=0;if($<104){const et=t()*Math.PI*2,nt=9.7+t()*1.8;if(E=pt.x+Math.cos(et)*nt,O=pt.z+Math.sin(et)*nt,V=this.world.terrainHeight(E,O),V<this.pond.waterY-.02||V>this.pond.waterY+1.15||!this.world.isEnvSpotFree(E,O,.06,!0))continue}else if($<156){const et=t()*Math.PI*2,nt=13+t()*6.2;if(E=Math.cos(et)*nt,O=Math.sin(et)*nt,!this.world.isEnvSpotFree(E,O,.14,!0))continue;V=this.world.terrainHeight(E,O)}else{const et=t()*Math.PI*2,nt=13+Math.sqrt(t())*58;if(E=Math.cos(et)*nt,O=Math.sin(et)*nt,!this.world.isEnvSpotFree(E,O,.16))continue;V=this.world.terrainHeight(E,O)}const Z=.82+t()*.58;e.position.set(E,V,O),e.rotation.set(0,t()*6.28,(t()-.5)*.16),e.scale.setScalar(Z),e.updateMatrix(),Rt.setMatrixAt($,e.matrix),St.setMatrixAt($,e.matrix),this.tmpColor.setHSL(.3+t()*.06,.3+t()*.16,.16+t()*.08),Rt.setColorAt($,this.tmpColor);const G=t();G<.62?this.tmpColor.setHSL(.52+t()*.07,.26+t()*.26,.64+t()*.16):G<.82?this.tmpColor.setHSL(.72+t()*.05,.3+t()*.2,.66+t()*.14):this.tmpColor.setHSL(.9+t()*.04,.26+t()*.18,.68+t()*.14),St.setColorAt($,this.tmpColor),$++}i(Rt,$),i(St,$),this.stats.flowers=$;const Q=C1(61,4),at=new st({color:16777215,roughness:.55,vertexColors:!0,emissive:1922400,emissiveIntensity:.72});jt(at,"leaf"),ln(at,{color:9430744,strength:.46,power:1.9}),this.stats.sssMaterials++;const yt=120,gt=n("moon-mushrooms",Q,at,yt,!1,!0);let Yt=0;for(s=0;Yt<yt&&s<8e3;){s++;let E=0,O=0,V=0;if(Yt<56){const et=t()*Math.PI*2,nt=8.2+t()*3;if(E=pt.x+Math.cos(et)*nt,O=pt.z+Math.sin(et)*nt,V=this.world.terrainHeight(E,O),V<this.pond.waterY-.02||V>this.pond.waterY+.95||!this.world.isEnvSpotFree(E,O,.08,!0))continue}else if(Yt<90){const et=t()*Math.PI*2,nt=13.2+t()*6.4;if(E=Math.cos(et)*nt,O=Math.sin(et)*nt,!this.world.isEnvSpotFree(E,O,.1,!0)||this.world.distanceToPaths(E,O)<1.2)continue;V=this.world.terrainHeight(E,O)}else{const et=t()*Math.PI*2,nt=13+Math.sqrt(t())*66;if(E=Math.cos(et)*nt,O=Math.sin(et)*nt,!this.world.isEnvSpotFree(E,O,.12))continue;V=this.world.terrainHeight(E,O)}const Z=.55+t()*.62;e.position.set(E,V,O),e.rotation.set(0,t()*6.28,0),e.scale.set(Z,Z*(.85+t()*.35),Z),e.updateMatrix(),gt.setMatrixAt(Yt,e.matrix);const G=.82+t()*.18;this.tmpColor.setRGB(G*.92,G,G*.98),gt.setColorAt(Yt,this.tmpColor),Yt++}i(gt,Yt),this.stats.mushrooms=Yt;const Ne=b1(),k=new st({color:16777215,roughness:.88,side:de,vertexColors:!0});jt(k,"leaf");const ue=950,Bt=n("leaf-litter",Ne,k,ue,!1,!0);let Ft=0;s=0;const dt=Kt(4507);for(;Ft<ue&&s<11e3;){s++;let E=0,O=0;if(dt()<.5){const et=dt()*Math.PI*2,nt=3.5+Math.sqrt(dt())*17;if(E=Math.cos(et)*nt,O=Math.sin(et)*nt,Math.hypot(E+5.6,O-3.2)<2||Math.hypot(E,O+2.4)<1.1)continue}else{const et=dt()*Math.PI*2,nt=20+Math.sqrt(dt())*48;E=Math.cos(et)*nt,O=Math.sin(et)*nt}if(Math.hypot(E-pt.x,O-pt.z)<9.2)continue;const V=this.world.terrainHeight(E,O),Z=.12+dt()*.15;e.position.set(E,V+.022+dt()*.012,O),e.rotation.set((dt()-.5)*.34,dt()*6.28,(dt()-.5)*.34),e.scale.set(Z*(.7+dt()*.4),Z,Z),e.updateMatrix(),Bt.setMatrixAt(Ft,e.matrix);const G=dt();G<.42?this.tmpColor.setHSL(.075+dt()*.05,.5+dt()*.22,.3+dt()*.14):G<.72?this.tmpColor.setHSL(.018+dt()*.035,.42+dt()*.2,.25+dt()*.1):this.tmpColor.setHSL(.17+dt()*.07,.36+dt()*.18,.22+dt()*.1),Bt.setColorAt(Ft,this.tmpColor),Ft++}i(Bt,Ft),this.stats.leafLitter=Ft;const pe=th(311),wt=new _s({color:16777215,roughness:.52,metalness:.02,clearcoat:.3,clearcoatRoughness:.45});jt(wt,"rock"),wt.color.setHex(16777215);const Vt=12,Ee=n("camp-fringe-rocks",pe,wt,Vt,!0,!0);let le=0;s=0;const I=Kt(913);for(;le<Vt&&s<800;){s++;const E=I()*Math.PI*2,O=16.5+I()*5.5,V=Math.cos(E)*O,Z=Math.sin(E)*O;if(!this.world.isEnvSpotFree(V,Z,.75,!0)||this.world.distanceToPaths(V,Z)<2.2)continue;const G=.42+I()*.66;e.position.set(V,this.world.terrainHeight(V,Z)+G*.16,Z),e.rotation.set((I()-.5)*.4,I()*6.28,(I()-.5)*.4),e.scale.set(G*(.95+I()*.4),G*(.6+I()*.3),G*(.9+I()*.4)),e.updateMatrix(),Ee.setMatrixAt(le,e.matrix);const et=.38+I()*.24;this.tmpColor.setRGB(et*.92,et,et*.94),Ee.setColorAt(le,this.tmpColor),this.world.addEnvObstacle(V,Z,G*.6),le++}i(Ee,le),this.stats.campFringe=le}buildVolumetricShafts(){const t=new Se({name:"MoonShaft",transparent:!0,depthWrite:!1,side:de,blending:ke,uniforms:{uTime:{value:0},uColor:{value:new bt(10209768)},uIntensity:{value:.12}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        precision highp float;
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          float edge = pow(sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265), 1.7);
          float fadeV = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.52, 1.0, vUv.y));
          float streaks = 0.68 + 0.32 * sin(vUv.x * 19.0 + vUv.y * 5.0 + uTime * 0.3) * cos(vUv.x * 9.0 - uTime * 0.21);
          float breathe = 0.76 + 0.24 * sin(uTime * 0.42 + vWorld.x * 0.11 + vWorld.z * 0.08);
          float alpha = edge * fadeV * streaks * breathe * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `});this.shaftMat=t;const e=[[pt.x-4.5,pt.z-3.5,4.6,16,-.2],[pt.x+4.2,pt.z+1.5,5.2,17,-.26],[pt.x-1.5,pt.z+6.8,4,15,-.17],[pt.x+7,pt.z-5,3.6,14,-.24],[pt.x-8.5,pt.z+.8,4.2,16,-.18],[-14,-3,4.3,15,-.22],[-7,-15,5,17,-.25],[3,-19,4.4,16,-.19],[13,-9,4,15,-.23],[18,4,4.5,16,-.21],[-34,-6,4.4,16,-.2],[30,-21,4.2,15,-.24]];for(let n=0;n<e.length;n++){const[i,s,r,a,l]=e[n],c=this.world.terrainHeight(i,s)-.25,h=new ne;h.position.set(i,c,s),h.rotation.z=l,h.rotation.y=n*1.07;for(const u of[0,Math.PI/2]){const d=new Be(r,a,1,1);d.translate(0,a/2,0);const f=new tt(d,t);f.rotation.y=u,f.renderOrder=3,f.frustumCulled=!0,h.add(f)}this.shaftGroup.add(h)}this.group.add(this.shaftGroup),this.stats.shafts=e.length}buildFlashlightBeam(){const n=new se(.12,2.45,12,32,1,!0);n.translate(0,-12/2-1.35,0),n.rotateX(Math.PI/2);const i=new Se({name:"FlashlightVolume",transparent:!0,depthWrite:!1,side:de,blending:ke,uniforms:{uTime:{value:0},uColor:{value:new bt(12376063)},uIntensity:{value:.022}},vertexShader:`
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vAlong = clamp((-position.z - ${1.35.toFixed(2)}) / ${12 .toFixed(1)}, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float;
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float facing = abs(dot(normalize(vNormal), normalize(vViewDir)));
          float softEdge = smoothstep(0.03, 0.64, facing);
          float along = smoothstep(0.0, 0.14, vAlong) * (1.0 - smoothstep(0.36, 1.0, vAlong));
          float grain = 0.74 + 0.26 * sin(vAlong * 23.0 - uTime * 2.1 + vViewDir.x * 17.0) * cos(vAlong * 13.0 + uTime * 1.4);
          float alpha = softEdge * along * grain * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),s=new tt(n,i);s.name="flashlight-volume",s.position.set(.12,-.1,0),s.renderOrder=5,s.visible=!1,s.frustumCulled=!1,this.camera.add(s),this.flashBeam=s,this.flashBeamMat=i}buildBounceLights(){for(let t=0;t<4;t++){const e=new Ue(16747848,0,11,2);e.name=`fire-bounce-${t}`,this.scene.add(e),this.bounceLights.push({light:e})}this.stats.bounceLights=this.bounceLights.length}buildWindParticles(){const t=D1(),e=new st({color:16777215,roughness:.85,side:de});jt(e,"leaf");const n=110,i=new Xe(t,e,n);i.name="wind-leaves",i.frustumCulled=!1;const s=Kt(18027);for(let g=0;g<n;g++)this.leafState.push({x:s()*30,z:s()*30,y:s()*4.6,phase:s()*Math.PI*2,spin:1+s()*2.6,size:.6+s()*.9}),this.tmpColor.setHSL(.18+s()*.2,.3+s()*.16,.2+s()*.12),i.setColorAt(g,this.tmpColor);i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.scene.add(i),this.leafMesh=i,this.stats.leaves=n;const r=260,a=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r*3),h=Kt(99013);for(let g=0;g<r;g++)a[g*3]=h()*26,a[g*3+1]=h()*4.4,a[g*3+2]=h()*26,l[g]=h()*Math.PI*2;const u=new fe;u.setAttribute("position",new ve(c,3));const d=B1(),f=new Xi({map:d,color:12181488,size:.065,transparent:!0,opacity:.55,blending:ke,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),v=new Hi(u,f);v.name="wind-dust",v.frustumCulled=!1,this.scene.add(v),this.dust=v,this.dustBase=a,this.dustPhase=l,this.stats.dust=r}update(t,e,n,i,s,r){const a=this.world.getNightTheme();vn.uWindTime.value=e;const l=.55+Math.sin(e*.043)*.58+Math.sin(e*.117+1.3)*.16;vn.uWindDir.value.set(Math.cos(l),Math.sin(l));const h=.42+(.55+.25*Math.sin(e*.29)+.2*Math.sin(e*.71+2.1)+.28*Math.pow(Math.max(0,Math.sin(e*.16+.8)),4))*.62;if(vn.uWindStrength.value=h,iu.uSssLight.value=i?.32:r?1:.62,this.pond.update(e,{skyTop:a.skyTop,skyHorizon:a.skyHorizon,sunColor:a.sunColor,ambient:a.ambient},r,i),this.shaftGroup.visible=!i,this.shaftMat){const g=this.shaftMat.uniforms;g.uTime.value=e,this.tmpColor.setHex(a.sunColor).lerp(this.tmpColorB.setHex(a.skyHorizon),.35),g.uColor.value.copy(this.tmpColor),g.uIntensity.value=(s?.13:.105)+Math.sin(e*.33)*.018}this.flashBeam&&this.flashBeamMat&&(this.flashBeam.visible=r&&!i,this.flashBeamMat.uniforms.uTime.value=e,this.flashBeamMat.uniforms.uIntensity.value=.017+.003*Math.sin(e*7.3));const d=(i?[]:this.world.getFires()).filter(g=>g.kind==="campfire"&&g.baseIntensity>0).sort((g,m)=>Zs(g.x,g.z,n.x,n.z)-Zs(m.x,m.z,n.x,n.z)).slice(0,this.bounceLights.length);for(let g=0;g<this.bounceLights.length;g++){const m=this.bounceLights[g],p=d[g];if(!p){m.light.intensity=0;continue}const x=g*2.4+.6,y=1.1,M=p.x+Math.cos(x)*y,_=p.z+Math.sin(x)*y;m.light.position.set(M,this.world.terrainHeight(M,_)+.32,_),m.light.intensity=(3.2+Math.sin(e*9.3+g*1.7)*.4)*(s?0:1),m.light.distance=10.5}this.heroLight&&(this.heroLight.intensity=i?0:4.6+Math.sin(e*1.25)*1,this.heroLight.visible=!i),this.heroPodsMat&&(this.heroPodsMat.emissiveIntensity=.95+.3*Math.sin(e*1.7)),this.ruinLight&&(this.ruinLight.intensity=i?0:2.5+Math.sin(e*1.05+.7)*.7,this.ruinLight.visible=!i),this.heroGroup&&(this.heroGroup.visible=!i);for(const g of this.heroMushrooms)g.visible=!i;const f=vn.uWindDir.value,v=1.6+h*3.4;if(this.leafMesh&&(this.leafMesh.visible=!i,!i)){for(let p=0;p<this.leafState.length;p++){const x=this.leafState[p],y=((x.x+e*v*f.x+Math.sin(e*.9+x.phase)*.8)%30+30)%30,M=((x.z+e*v*f.y+Math.cos(e*.7+x.phase)*.8)%30+30)%30,_=n.x+y-15,w=n.z+M-15,T=n.y+.9+x.y+Math.sin(e*1.8+x.phase)*.55;this.dummy.position.set(_,T,w),this.dummy.rotation.set(Math.sin(e*x.spin+x.phase)*1.1,e*x.spin*.6+x.phase,Math.cos(e*x.spin*.8+x.phase)*.9),this.dummy.scale.setScalar(x.size),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(p,this.dummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0}if(this.dust&&this.dustBase&&this.dustPhase&&(this.dust.visible=!i,!i)){const g=this.dust.geometry.attributes.position,m=g.array,p=26,x=p/2,y=.35+h*.65;for(let M=0;M<this.dustPhase.length;M++){const _=this.dustPhase[M],w=((this.dustBase[M*3]+e*y*f.x)%p+p)%p,T=((this.dustBase[M*3+2]+e*y*f.y)%p+p)%p;m[M*3]=n.x+w-x+Math.sin(e*.5+_)*.35,m[M*3+1]=n.y-.4+this.dustBase[M*3+1]+Math.sin(e*.62+_*2.3)*.35,m[M*3+2]=n.z+T-x+Math.cos(e*.43+_)*.35}g.needsUpdate=!0,this.dust.material.opacity=.45+.14*Math.sin(e*.8)}}prepareRefraction(t,e,n){this.pond.prepareRefraction(t,e,n)}getDebugInfo(){return{noiseDisplacement:"3D fBm vertex displacement on boulders, pebbles, ruin stones; multi-wave GPU water displacement",fractalBranching:{variants:this.stats.fractalVariants,instancedTrees:this.stats.instancedTrees,heroTree:this.stats.heroTree,segments:this.stats.fractalSegments},instancing:{instancedMeshes:this.stats.instancedMeshes,totalInstances:this.stats.totalInstances,fractalTrees:this.stats.instancedTrees,saplings:this.stats.saplings,ferns:this.stats.ferns,flowers:this.stats.flowers,mushrooms:this.stats.mushrooms,logs:this.stats.logs,rubble:this.stats.rubble,wetStones:this.stats.wetStones,pondGrass:this.stats.pondGrass,pebbles:this.stats.pebbles,leafLitter:this.stats.leafLitter,campFringe:this.stats.campFringe},pbrMaterials:{weatheredMaterials:this.stats.weathered,textureSets:this.stats.textureSets,physicalMaterials:this.stats.physicalMaterials,textureBuildMs:Object.values(ou).reduce((t,e)=>t+e,0)},weathering:"Procedural moss, rust, cracks, grain, roof seams, damp pits baked into PBR map sets",ambientOcclusion:"SSAO post-process pass + AO texture maps on weathered materials",waterRefraction:{enabled:!0,target:"half-res HDR scene capture sampled through animated ripple normals"},caustics:{enabled:!0,mode:"projected additive caustic shader on pond bed + submerged stones"},subsurfaceScattering:{enabled:!0,materials:this.stats.sssMaterials},windSimulation:{direction:[Number(vn.uWindDir.value.x.toFixed(2)),Number(vn.uWindDir.value.y.toFixed(2))],strength:Number(vn.uWindStrength.value.toFixed(2)),leaves:this.stats.leaves,dust:this.stats.dust},volumetricLight:{shafts:this.stats.shafts,flashlightBeam:!!this.flashBeam},globalIllumination:{envMap:!!this.scene.environment,environmentIntensity:Number(this.scene.environmentIntensity.toFixed(2)),bounceLights:this.stats.bounceLights},depthOfField:!0,colorGrading:!0,heroTreePos:[Number(this.stats.heroX.toFixed(1)),Number(this.stats.heroZ.toFixed(1))]}}}function Zs(o,t,e,n){return Math.hypot(o-e,t-n)}function B1(){const o=document.createElement("canvas");o.width=48,o.height=48;const t=o.getContext("2d"),e=t.createRadialGradient(24,24,0,24,24,24);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(190,230,255,0.7)"),e.addColorStop(1,"rgba(120,180,220,0)"),t.fillStyle=e,t.fillRect(0,0,48,48),new Tn(o)}const z1={name:"AfterlightColorGrade",uniforms:{tDiffuse:{value:null},uTime:{value:0},uLift:{value:[0,0,0]},uGain:{value:[1,1,1]},uShadowTint:{value:[0,0,0]},uHighlightTint:{value:[0,0,0]},uContrast:{value:1.05},uSaturation:{value:1.04},uVignette:{value:.32},uGrain:{value:.028},uAberration:{value:.0014}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uLift;
    uniform vec3 uGain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAberration;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float edge = dot(centered, centered);
      // Subtle radial chromatic aberration grows toward the corners.
      vec2 ca = centered * (uAberration + edge * uAberration * 2.2);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + ca).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - ca).b;

      // Lift / gain film response.
      c = c * uGain + uLift * (1.0 - c);

      // Split toning: cool the shadows, warm the highlights.
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += uShadowTint * (1.0 - smoothstep(0.0, 0.42, lum));
      c += uHighlightTint * smoothstep(0.52, 1.0, lum);

      // Contrast around mid grey, then saturation.
      c = (c - 0.5) * uContrast + 0.5;
      float lum2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(lum2), c, uSaturation);

      // Filmic vignette keeps the eye on the beam of light.
      float vig = smoothstep(0.78, 0.24, length(centered * vec2(1.08, 1.0)));
      c *= mix(1.0 - uVignette, 1.0, vig);

      // Fine animated film grain in display space.
      float grain = hash12(gl_FragCoord.xy + vec2(uTime * 91.7, uTime * 37.3)) - 0.5;
      c += grain * uGrain * (1.0 - 0.35 * lum2);

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `};let la=null;function Jn(){if(la)return la;const o=document.createElement("canvas");o.width=128,o.height=128;const t=o.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,0.78)"),e.addColorStop(.5,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Tn(o);return n.colorSpace=Le,la=n,n}function cu(o,t={}){const i=document.createElement("canvas");i.width=768,i.height=320;const s=i.getContext("2d"),r=t.bg??"#0d1718",a=t.fg??"#e5d9bb",l=t.accent??"#e2a45b";s.fillStyle=r,s.fillRect(0,0,768,320);for(let d=0;d<700;d++)s.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,s.fillRect(Math.random()*768,Math.random()*320,Math.random()*90+10,Math.random()*2+1);s.strokeStyle=t.border??"rgba(226,164,91,0.55)",s.lineWidth=5,s.strokeRect(16,16,736,288),s.strokeStyle="rgba(229,217,187,0.16)",s.lineWidth=2,s.strokeRect(28,28,712,264),s.textAlign="center",s.textBaseline="middle";const c=o[0]??"",h=o[1]??"";if(s.fillStyle=l,s.fillRect(768/2-44,54,88,4),s.fillStyle=a,s.font="700 86px Cinzel, Georgia, serif",s.fillText(c,768/2,142,648),h){s.fillStyle=l,s.font='600 36px "Barlow Condensed", "Arial Narrow", sans-serif';const d=h.toUpperCase().split("");s.fillText(d.join(" "),768/2,232,658)}const u=new Tn(i);return u.colorSpace=Le,u.anisotropy=4,u}function ll(o){const n=document.createElement("canvas");n.width=640,n.height=360;const i=n.getContext("2d");if(i.fillStyle=o==="wall"?"#02080b":"#041216",i.fillRect(0,0,640,360),o==="wall"){const c=i.createLinearGradient(0,0,0,360);c.addColorStop(0,"rgba(41,189,214,0.12)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,640,360),i.textAlign="center",i.fillStyle="#c9fbff",i.shadowColor="#45d9f0",i.shadowBlur=26,i.font="700 112px Cinzel, Georgia, serif",i.fillText("AFTERLIGHT",640/2,160,600),i.shadowBlur=12,i.font='600 30px "Barlow Condensed", sans-serif',i.fillStyle="#6ce2f2",i.fillText("M E M O R Y   A N C H O R   ·   0 9",640/2,238),i.fillStyle="rgba(108,226,242,0.4)",i.fillRect(120,272,400,2),i.font='500 20px "IBM Plex Mono", monospace',i.fillStyle="rgba(160,236,244,0.7)",i.fillText("BLACKPINE FOREST  //  LOOP ACTIVE  //  03 CORES",640/2,312);const h=new Tn(n);return h.colorSpace=Le,h}i.strokeStyle="rgba(89,208,226,0.11)",i.lineWidth=1;for(let c=0;c<640;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,360),i.stroke();for(let c=0;c<360;c+=32)i.beginPath(),i.moveTo(0,c),i.lineTo(640,c),i.stroke();const s={tower:["RELAY TOWER 07",["SIGNAL LOCK: 87.6 MHz","MEMORY DENSITY: 0.82","ECHO SOURCE: UNKNOWN"]],relay:["AFTERLIGHT // ENGINE",["CORES: 0 / 3","ANCHOR STABILITY: 61%","SUBJECT 09: AWAKE"]],terminal:["MEMORY ENGINE",["SELECT PROCESS","> SEVER LOOP","> BECOME SIGNAL"]]},[r,a]=s[o]??s.terminal;i.fillStyle="#8cecf5",i.shadowColor="#40d4e8",i.shadowBlur=12,i.font='700 40px "IBM Plex Mono", monospace',i.fillText(r,34,62),i.shadowBlur=0,i.fillStyle="rgba(140,236,245,0.8)",i.font='500 24px "IBM Plex Mono", monospace',a.forEach((c,h)=>{i.fillText(c,34,118+h*42)}),i.strokeStyle="#ffb056",i.lineWidth=3,i.beginPath();for(let c=30;c<610;c+=5){const h=292+Math.sin(c*.04)*18*Math.sin(c*.011)+Math.sin(c*.17)*6;c===30?i.moveTo(c,h):i.lineTo(c,h)}i.stroke(),o==="terminal"&&(i.strokeStyle="rgba(255,176,86,0.75)",i.lineWidth=2,i.strokeRect(26,78,588,174),i.fillStyle="#ffb056",i.fillRect(46,98,12,22));const l=new Tn(n);return l.colorSpace=Le,l.anisotropy=4,l}function H1(){const o=document.createElement("canvas");o.width=256,o.height=64;const t=o.getContext("2d");t.fillStyle="#0b0e0e",t.fillRect(0,0,256,64),t.fillStyle="#d49a3f";for(let n=-64;n<300;n+=56)t.beginPath(),t.moveTo(n,64),t.lineTo(n+28,64),t.lineTo(n+76,0),t.lineTo(n+48,0),t.closePath(),t.fill();for(let n=0;n<240;n++)t.fillStyle=`rgba(0,0,0,${Math.random()*.35})`,t.fillRect(Math.random()*256,Math.random()*64,Math.random()*14+2,Math.random()*3+1);const e=new Tn(o);return e.colorSpace=Le,e.wrapS=En,e.wrapT=En,e}const G1=new D(0,1,0);function V1(o){for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;return o}class W1{root=new ne;camera;rig=new ne;lensMat;glowMat;switchMat;prevYaw=null;prevPitch=0;lagYaw=0;lagPitch=0;glow=0;constructor(t){this.camera=t,this.root.name="first-person-viewmodel",this.root.position.set(.215,-.152,-.5),this.root.scale.setScalar(.92),t.add(this.root),this.root.add(this.rig),this.rig.rotation.set(.09,.3,-.32);const e=new st({color:2897212,metalness:.88,roughness:.32,emissive:1582126,emissiveIntensity:1,envMapIntensity:2.6}),n=new st({color:1185820,metalness:.74,roughness:.44,emissive:395531,emissiveIntensity:.9,envMapIntensity:1.2}),i=new st({color:7832716,metalness:.92,roughness:.24,emissive:1581610,emissiveIntensity:.95,envMapIntensity:2}),s=new st({color:1185048,roughness:.88,metalness:.05,emissive:263430,emissiveIntensity:.7}),r=new st({color:6047283,roughness:.56,metalness:.02,emissive:3351318,emissiveIntensity:1,envMapIntensity:2.1}),a=new st({color:2892056,roughness:.72,metalness:.02,emissive:1577228,emissiveIntensity:.95,envMapIntensity:1.6}),l=new st({color:2900021,roughness:.96,metalness:0,emissive:1121045,emissiveIntensity:1,envMapIntensity:.9}),c=new st({color:1708814,roughness:.82,metalness:.05,emissive:460036,emissiveIntensity:.85});this.lensMat=new st({color:1778732,roughness:.12,metalness:.1,emissive:14216447,emissiveIntensity:.02,envMapIntensity:1.5}),this.switchMat=new st({color:8006166,roughness:.5,metalness:.2,emissive:16734751,emissiveIntensity:.25});const h=new ne;this.rig.add(h);const u=(P,L,U,F,z,B,N=24,Y=!1)=>{const J=new tt(new se(L,U,F,N,1,Y),B);return J.rotation.x=Math.PI/2,J.position.z=z,P.add(J),J},d=(P,L,U,F,z,B=Math.PI*2,N=0,Y=0)=>{const J=new tt(new je(L,U,8,26,B),z);return J.position.set(Y,N,F),P.add(J),J},f=(P,L,U,F,z,B,N,Y=0,J=0,ut=0,Tt=1,_t=1,Rt=1)=>{const St=new tt(new Tl(L,U,5,14),F);return St.position.set(z,B,N),St.rotation.set(Y,J,ut),St.scale.set(Tt,_t,Rt),P.add(St),St},v=(P,L,U,F,z,B)=>{const N=U.clone().sub(L),Y=N.length(),J=new tt(new se(z,F,Y,18,1,!1),B);return J.position.copy(L).add(U).multiplyScalar(.5),J.quaternion.setFromUnitVectors(G1,N.normalize()),P.add(J),J};u(h,.0355,.0335,.185,.022,e,28),u(h,.0335,.0315,.03,.128,n,24),d(h,.0352,.0042,.111,n),d(h,.0368,.0036,-.028,n),u(h,.0362,.0362,.09,.036,s,24,!0);for(let P=0;P<7;P++)d(h,.0368,.0026,0+P*.012,n);u(h,.037,.058,.09,-.116,e,32);for(let P=0;P<3;P++)d(h,.047+P*.0036,.0034,-.098-P*.02,n);u(h,.061,.061,.024,-.169,i,32),d(h,.0615,.0042,-.158,i),d(h,.0585,.003,-.181,i);const g=new tt(new se(.054,.03,.03,28,1,!0),new st({color:10135732,metalness:1,roughness:.12,side:qe,envMapIntensity:1.6,emissive:2634298,emissiveIntensity:.5}));g.rotation.x=Math.PI/2,g.position.z=-.166,h.add(g);const m=new tt(new Fs(.047,32),this.lensMat);m.rotation.y=Math.PI,m.position.z=-.1815,h.add(m);for(let P=0;P<6;P++){const L=P/6*Math.PI*2+.26,U=new tt(new re(.017,.014,.014),i);U.position.set(Math.cos(L)*.052,Math.sin(L)*.052,-.184),U.rotation.z=L+Math.PI/2,h.add(U)}const p=new tt(new re(.02,.012,.04),this.switchMat);p.position.set(0,.0395,.07),h.add(p);const x=d(h,.018,.0042,.148,n);x.position.y=-.029,x.rotation.x=.35;const y=new tt(new re(.012,.006,.07),i);y.position.set(-.037,.004,.035),h.add(y);const M=new ne;this.rig.add(M),f(M,.044,.062,r,.01,-.058,.016,Math.PI/2,0,0,1,1,.82);const _=new tt(new Re(.052,18,14),r);_.position.set(.036,-.034,.058),_.scale.set(.95,.95,1.3),M.add(_);const w=[-.034,-.005,.025,.054],T=[.0132,.0142,.0135,.0118];for(let P=0;P<4;P++){const L=d(M,.0478+(P===1?.001:0),T[P],w[P],P%2===0?r:a,Math.PI*1.16);L.rotation.z=-.34,L.position.y=.003;const U=d(M,.0485+(P===1?.001:0),T[P]*.36,w[P]+T[P]*1.05,a,Math.PI*.5);U.rotation.z=.52,U.position.y=.003,f(M,T[P]*.94,T[P]*1.4,r,-.049,-.002-P*.002,w[P]-.002,.2,0,.3)}f(M,.0152,.05,r,.052,-.02,0,1.28,.1,.38),f(M,.0132,.024,a,.046,-.002,-.045,1.16,.1,.34);const C=new tt(new se(.06,.064,.06,22),l);C.rotation.x=Math.PI/2,C.position.set(.024,-.078,.132),M.add(C),d(M,.062,.0075,.116,c).position.set(.02,-.072,.116);const S=new tt(new re(.026,.018,.03),i);S.position.set(.022,-.014,.112),S.rotation.x=.12,M.add(S),v(M,new D(.026,-.083,.145),new D(.15,-.3,.4),.062,.086,l);for(let P=0;P<3;P++){const L=.22+P*.2,U=d(M,.066+P*.007,.006,0,l);U.position.set(.026+.124*L,-.083-.217*L,.145+.255*L),U.rotation.set(Math.PI/2+.7,0,.52)}this.glowMat=new xi({map:Jn(),color:14084607,transparent:!0,opacity:0,blending:ke,depthWrite:!1,toneMapped:!1,fog:!1});const A=new Wi(this.glowMat);A.position.set(0,0,-.205),A.scale.set(.2,.2,1),A.renderOrder=6,h.add(A),this.root.traverse(P=>{P.userData.noPostDepth=!0,P.castShadow=!1,P.receiveShadow=!1,P.frustumCulled=!1})}update(t,e,n){const i=this.prevYaw??n.yaw,s=V1(n.yaw-i),r=n.pitch-this.prevPitch;this.prevYaw=n.yaw,this.prevPitch=n.pitch;const a=Math.min(1,t*11);this.lagYaw+=(io.clamp(s,-.16,.16)-this.lagYaw)*a,this.lagPitch+=(io.clamp(r,-.12,.12)-this.lagPitch)*a,this.root.visible=n.visible;const l=n.flashOn?1:0;if(this.glow+=(l-this.glow)*Math.min(1,t*18),!n.visible)return;const c=n.sprint?-.022:0,h=Math.sin(e*1.15)*.0032,u=Math.sin(e*1.65+.6)*.0042,d=Math.sin(n.bobPhase)*.0125*n.bobAmp,f=-Math.abs(Math.sin(n.bobPhase))*.0145*n.bobAmp+Math.sin(n.bobPhase*2)*.0035*n.bobAmp,v=Math.sin(e*.9)*.008,m=.215*io.clamp(this.camera.aspect/.9,.85,1.55);this.root.position.set(m+h+d-this.lagYaw*.42,-.152+u+f+c+this.lagPitch*.26,-.5+(n.sprint?.022:0)+Math.abs(this.lagYaw)*.05),this.root.rotation.set(.09+this.lagPitch*.65-Math.abs(Math.sin(n.bobPhase))*.012*n.bobAmp,.3-this.lagYaw*1.15+Math.sin(n.bobPhase)*.018*n.bobAmp,-.32-this.lagYaw*.75+v+Math.sin(n.bobPhase)*.014*n.bobAmp);const p=1+Math.sin(e*13.1)*.025;this.lensMat.emissiveIntensity=.02+this.glow*2.65*p,this.lensMat.color.setRGB(.105+this.glow*.62,.14+this.glow*.72,.17+this.glow*.78),this.glowMat.opacity=this.glow*(.24+.03*Math.sin(e*9.7)),this.switchMat.emissiveIntensity=.25+this.glow*2.2}get isBuilt(){return this.root.children.length>0}}const un={wood:new st({color:7295033,roughness:.92}),woodLight:new st({color:9004615,roughness:.9}),woodDark:new st({color:3877409,roughness:.95}),roof:new st({color:1844523,roughness:.78,metalness:.12,flatShading:!0}),stone:new st({color:6055275,roughness:.96,flatShading:!0}),stoneDark:new st({color:3489091,roughness:.95,flatShading:!0}),metal:new st({color:4938335,roughness:.48,metalness:.7}),metalDark:new st({color:1844779,roughness:.55,metalness:.65}),fabric:new st({color:8217930,roughness:1}),fabricDark:new st({color:4930094,roughness:1}),paper:new st({color:14208950,roughness:1,emissive:3352859,emissiveIntensity:.4}),glow:new st({color:16765578,roughness:.4,emissive:16751421,emissiveIntensity:2.8}),glowSoft:new st({color:7163439,roughness:.6,emissive:16747051,emissiveIntensity:1.15}),cyan:new st({color:11072756,roughness:.25,emissive:4381160,emissiveIntensity:2.6}),flameOuter:new Ye({color:16743214,transparent:!0,opacity:.42,blending:ke,depthWrite:!1,toneMapped:!1}),flameInner:new Ye({color:16768402,transparent:!0,opacity:.56,blending:ke,depthWrite:!1,toneMapped:!1}),echoEdge:new st({color:10351871,emissive:4446190,emissiveIntensity:2.4,roughness:.25})},Ms=new st({color:532523,emissive:1534854,emissiveIntensity:.9,roughness:.18,metalness:.78,transparent:!0,opacity:.88}),Ks=new st({color:265491,emissive:934487,emissiveIntensity:.65,roughness:.24,metalness:.82,transparent:!0,opacity:.9}),Nl=new st({color:11992063,emissive:5497590,emissiveIntensity:2.9,roughness:.2,metalness:.3}),ni=new st({color:11860223,emissive:4379887,emissiveIntensity:2.7,roughness:.14,metalness:.25,transparent:!0,opacity:.92}),hu={wood:Ms,woodLight:Ms,woodDark:Ks,roof:Ks,stone:Ms,stoneDark:Ks,metal:Ms,metalDark:Ks,fabric:Ms,fabricDark:Ks,paper:ni,glow:ni,glowSoft:Ms,cyan:ni,flameOuter:ni,flameInner:ni,echoEdge:Nl},uu=new Ye({color:6540722,transparent:!0,opacity:.3,depthWrite:!1}),X1=new Ye({color:15755868,transparent:!0,opacity:.28,depthWrite:!1}),Wn=o=>o;jt(Wn(un.wood),"wood");jt(Wn(un.woodLight),"wood");jt(Wn(un.woodDark),"woodDark");jt(Wn(un.roof),"roof");jt(Wn(un.stone),"stone");jt(Wn(un.stoneDark),"stone");jt(Wn(un.metal),"metal");jt(Wn(un.metalDark),"metal");jt(Wn(un.fabric),"fabric");jt(Wn(un.fabricDark),"fabric");const qt=un,Mi=Nl,Y1=ni;function q1(o){return o==="echo"?hu:un}function $1(o,t){const e=t?uu:X1;o.traverse(n=>{const i=n;i.isMesh&&(i.material=e)})}function oe(o,t,e,n,i,s,r,a,l=0,c=0,h=0){const u=new tt(new re(t,e,n),i);return u.position.set(s,r,a),u.rotation.set(l,c,h),u.castShadow=!0,u.receiveShadow=!0,o.add(u),u}function yi(o,t,e,n,i,s,r,a,l,c=0,h=0,u=0){const d=new tt(new se(t,e,n,i),s);return d.position.set(r,a,l),d.rotation.set(c,h,u),d.castShadow=!0,d.receiveShadow=!0,o.add(d),d}function cl(o,t,e,n,i,s,r,a=0,l=0,c=0){const h=new tt(new je(t,e,6,28),n);return h.position.set(i,s,r),h.rotation.set(a,l,c),o.add(h),h}function ca(o,t,e,n,i,s,r,a=0,l=0){const c=new tt(new Si(t,0),n);return c.scale.y=e,c.position.set(i,s,r),c.rotation.set(a,0,l),o.add(c),c}function He(o,t,e,n,i,s,r,a=0){const l=oe(o,t,e,n,Nl,i,s,r,0,a,0);l.castShadow=!1,l.receiveShadow=!1}function Z1(o,t,e){for(let l=0;l<9;l++){const c=l/9*Math.PI*2,h=new tt(new _i(.21+l%3*.035,0),e.stone);h.position.set(Math.cos(c)*.66,.14+l%2*.03,Math.sin(c)*.66),h.scale.y=.75,h.rotation.set(l*.7,l*1.3,l*.4),h.castShadow=!0,h.receiveShadow=!0,o.add(h)}if(yi(o,.5,.56,.06,10,e.stoneDark,0,.06,0),yi(o,.085,.1,1.28,6,e.woodDark,0,.2,.05,0,.5,Math.PI/2),yi(o,.08,.095,1.22,6,e.woodDark,.04,.27,-.04,.2,-.7,Math.PI/2),yi(o,.07,.085,1.05,6,hu.woodDark,-.02,.33,.02,-.55,.15,Math.PI/2),t==="ghost")return;if(t==="echo"){const l=ca(o,.24,2.2,ni,0,.7,0,.08,.12),c=ca(o,.16,1.9,ni,.2,.58,.1,.2,-.3),h=ca(o,.14,1.7,ni,-.17,.55,-.08,-.24,.35);o.userData.spin=[l,c,h],o.userData.kind="echo-campfire";return}const n=un.flameOuter,i=un.flameInner,s=new tt(new rn(.37,1.05,7),n);s.position.set(0,.68,0);const r=new tt(new rn(.26,.82,6),n);r.position.set(.16,.58,.08),r.rotation.z=-.22;const a=new tt(new rn(.2,.62,6),i);a.position.set(-.03,.55,-.02),s.renderOrder=3,r.renderOrder=3,a.renderOrder=4,o.add(s,r,a),o.userData.flames=[s,r,a],o.userData.kind="campfire"}function K1(o,t,e){for(let n=0;n<4;n++){const i=-1.5+n;oe(o,3.98,.16,.94,n%2===0?e.wood:e.woodLight,0,.08,i)}oe(o,3.8,.12,.18,e.woodDark,0,-.02,-1.3),oe(o,3.8,.12,.18,e.woodDark,0,-.02,1.3),t==="echo"&&(He(o,4.02,.035,.05,0,.172,-1.98),He(o,4.02,.035,.05,0,.172,1.98),He(o,.05,.035,4.02,-1.98,.172,0),He(o,.05,.035,4.02,1.98,.172,0))}function j1(o,t,e){oe(o,4.04,.22,.28,e.woodDark,0,.2,0),oe(o,4.04,.24,.28,e.woodDark,0,2.68,0);const n=[.7,.76,.72,.8,.72,.76,.7];let i=-1.98;n.forEach((s,r)=>{const a=i+s/2,l=r===2||r===5?e.woodLight:e.wood;oe(o,s,2.36,.17,l,a,1.44,.02+r%2*.012),i+=s+.035}),oe(o,.11,2.85,.24,e.woodDark,-.28,1.48,.115,0,0,.64),t==="echo"&&(He(o,4.06,.045,.03,0,2.83,.16),He(o,.045,2.62,.03,-1.97,1.44,.16),He(o,.045,2.62,.03,1.97,1.44,.16))}function J1(o,t,e){oe(o,.28,2.86,.32,e.woodDark,-1.87,1.47,0),oe(o,.28,2.86,.32,e.woodDark,1.87,1.47,0),oe(o,4.04,.34,.34,e.woodDark,0,2.72,0),oe(o,3.44,.12,.2,e.woodLight,0,2.5,.02);const n=new ne;n.position.set(-1.68,0,.06),n.rotation.y=-1.12,oe(n,1.42,2.3,.11,e.wood,.71,1.3,0),oe(n,.1,2.25,.14,e.woodDark,1.36,1.3,.02),oe(n,1.25,.12,.14,e.woodDark,.71,2.35,.02),oe(n,1.25,.12,.14,e.woodDark,.71,.3,.02);const i=new tt(new Re(.065,8,6),e.metal);i.position.set(1.2,1.3,.1),n.add(i),o.add(n),t==="echo"&&(He(o,.05,2.55,.04,-1.7,1.5,.18),He(o,.05,2.55,.04,1.7,1.5,.18))}function Q1(o,t,e){oe(o,4.72,.16,4.72,e.woodDark,0,.08,0);const n=new tt(new rn(3.32,1.45,4),e.roof);n.rotation.y=Math.PI/4,n.position.y=.86,n.castShadow=!0,n.receiveShadow=!0,o.add(n);const i=new tt(new Re(.11,8,6),t==="echo"?e.echoEdge:e.metalDark);i.position.y=1.64,o.add(i),t==="echo"&&(He(o,4.76,.045,.05,0,.17,-2.32),He(o,4.76,.045,.05,0,.17,2.32),He(o,.05,.045,4.76,-2.32,.17,0),He(o,.05,.045,4.76,2.32,.17,0))}function tv(o,t,e){[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]].forEach(([i,s])=>oe(o,.11,.36,.11,e.woodDark,i,.18,s)),oe(o,2.06,.18,1.04,e.woodDark,0,.37,0),oe(o,1.92,.17,.9,e.fabric,0,.55,0),oe(o,1.08,.09,.94,e.fabricDark,.4,.655,0),oe(o,.46,.14,.62,e.paper,-.67,.69,0,0,.05,0),oe(o,.09,.86,1.04,e.woodDark,-1.04,.62,0),t==="echo"&&(He(o,2.08,.035,.04,0,.47,-.53),He(o,2.08,.035,.04,0,.47,.53))}function ev(o,t,e){yi(o,.06,.1,2.45,6,e.woodDark,0,1.225,0),oe(o,.82,.08,.08,e.woodDark,.34,2.42,0),oe(o,.07,.38,.07,e.metalDark,.66,2.27,0),yi(o,.04,.2,.16,6,e.metalDark,.66,2,0),oe(o,.25,.34,.25,e.glow,.66,1.77,0),oe(o,.31,.06,.31,e.metalDark,.66,1.57,0),oe(o,.045,.4,.045,e.metalDark,.52,1.77,-.12),oe(o,.045,.4,.045,e.metalDark,.8,1.77,-.12),oe(o,.045,.4,.045,e.metalDark,.52,1.77,.12),oe(o,.045,.4,.045,e.metalDark,.8,1.77,.12),oe(o,.5,.08,.5,e.stone,0,.04,0),o.userData.kind="lantern",t==="echo"&&He(o,.03,2.4,.03,.1,1.24,.08)}function nv(o,t,e){[[.58,.22,0,.24],[.42,.42,.04,.62],[.32,.35,-.03,.98]].forEach(([a,l,c,h],u)=>{const d=new tt(new _i(a,0),e.stone);d.position.set(c,h,.03*u),d.scale.y=l*2.2,d.rotation.set(.2*u,.6*u,.1),d.castShadow=!0,o.add(d)}),oe(o,.34,.8,.34,e.stoneDark,0,1.22,0,.02,.2,.02);const i=new tt(new Si(.28,0),e.cyan);i.scale.y=1.5,i.position.set(0,2,0),o.add(i);const s=cl(o,.56,.026,e.echoEdge,0,1.98,0,Math.PI/2,0,.15),r=cl(o,.72,.018,e.echoEdge,0,1.96,0,Math.PI/2+.4,.3,0);o.userData.spin=[i,s,r],o.userData.kind="ward",t==="echo"&&(He(o,.04,1.9,.04,-.52,1.1,.1,.1),He(o,.04,1.9,.04,.52,1.1,-.1,.1))}function iv(o,t,e){for(let s=0;s<3;s++){const r=s/3*Math.PI*2+.4,a=yi(o,.045,.06,1.75,5,e.metalDark,Math.cos(r)*.34,.72,Math.sin(r)*.34);a.rotation.z=Math.cos(r)*.28,a.rotation.x=-Math.sin(r)*.28}yi(o,.055,.08,2.4,6,e.metal,0,2,0),oe(o,.34,.42,.26,e.metalDark,0,.78,.2),oe(o,.22,.15,.03,e.cyan,0,.85,.34);const n=cl(o,.4,.035,e.metal,0,2.65,0,Math.PI/2,0,0);o.add(n);const i=new tt(new Re(.15,12,10),e.cyan);i.position.set(0,3.25,0),o.add(i),oe(o,.035,.72,.035,e.metalDark,.12,3.02,.04),o.userData.spin=[i],o.userData.kind="beacon",t==="echo"&&He(o,.03,2.4,.03,.12,2,.12)}function ha(o,t){const e=new ne,n=q1(t);switch(o){case"campfire":Z1(e,t,n);break;case"floor":K1(e,t,n);break;case"wall":j1(e,t,n);break;case"door":J1(e,t,n);break;case"roof":Q1(e,t,n);break;case"bed":tv(e,t,n);break;case"lantern":ev(e,t,n);break;case"ward":nv(e,t,n);break;case"beacon":iv(e,t,n);break}return t==="ghost"&&(e.traverse(i=>{const s=i;s.isMesh&&(s.material=uu,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=5)}),e.userData.isGhost=!0),e}function eh(o){switch(o){case"campfire":return{w:1.45,d:1.45,blocking:!0};case"floor":return{w:4,d:4,blocking:!1};case"wall":return{w:4,d:.4,blocking:!0};case"door":return{w:4,d:.4,blocking:!1};case"roof":return{w:4.4,d:4.4,blocking:!1};case"bed":return{w:2.05,d:1.05,blocking:!0};case"lantern":return{w:.4,d:.4,blocking:!1};case"ward":return{w:1.2,d:1.2,blocking:!0};case"beacon":return{w:1,d:1,blocking:!0}}}const fr=-42,ki=new D(0,fr,320),vi={minX:-6.35,maxX:6.35,minZ:316.25,maxZ:323.95},wn=new st({color:5265756,roughness:.93}),Zi=new st({color:2173229,roughness:.95}),wi=new st({color:6845045,roughness:.9}),du=new st({color:16742251,emissive:16724772,emissiveIntensity:2.8,roughness:.4}),nh=new st({color:16764554,emissive:16751429,emissiveIntensity:1.5,roughness:.5}),xs=new st({color:10023413,emissive:4183527,emissiveIntensity:1.8,roughness:.4}),sv=new st({color:14866621,emissive:7298364,emissiveIntensity:.5,roughness:1,side:de}),ua=new st({color:5193265,roughness:.93}),ih=new st({color:6508605,roughness:.92}),sh=new st({color:3484194,roughness:.95,side:de}),Pn=new st({color:465701,emissive:1134698,emissiveIntensity:.85,roughness:.2,metalness:.78,transparent:!0,opacity:.9}),yn=new st({color:265491,emissive:931143,emissiveIntensity:.75,roughness:.24,metalness:.8}),oh=new st({color:332829,emissive:867666,emissiveIntensity:.8,roughness:.25,metalness:.7,side:de,transparent:!0,opacity:.92}),rr=new st({map:H1(),roughness:.75,metalness:.2});function q(o,t,e,n,i,s,r,a,l=0,c=0,h=0,u=!0){const d=new tt(new re(t,e,n),i);return d.position.set(s,r,a),d.rotation.set(l,c,h),d.castShadow=u,d.receiveShadow=!0,o.add(d),d}function Ae(o,t,e,n,i,s,r,a,l=0,c=0,h=0,u=8,d=!0){const f=new tt(new se(t,e,n,u),i);return f.position.set(s,r,a),f.rotation.set(l,c,h),f.castShadow=d,f.receiveShadow=!0,o.add(f),f}function Bn(o,t,e,n,i,s=6){const r=new D(...t),a=new D(...e),l=r.distanceTo(a),c=new tt(new se(n,n,l,s),i);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new D(0,1,0),a.clone().sub(r).normalize()),c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function pr(o,t,e,n,i,s,r){const a=new fe,l=t/2;a.setAttribute("position",new $t([-l,0,0,l,0,0,0,e,0],3)),a.setIndex([0,1,2]),a.computeVertexNormals();const c=new tt(a,n);c.position.set(i,s,r),o.add(c)}function po(o,t,e,n,i,s,r,a=!0){const l=new xi({map:Jn(),color:t,transparent:!0,opacity:e,blending:ke,depthWrite:!1,depthTest:a,toneMapped:!1}),c=new Wi(l);return c.scale.set(n,n,1),c.position.set(i,s,r),o.add(c),c}function Fl(o,t,e,n,i,s,r,a={},l=0){const c=cu(t,a),h=new st({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.55,roughness:.75}),u=new tt(new Be(e,n),h);return u.position.set(i,s,r),u.rotation.y=l,o.add(u),u}function kl(o,t,e,n,i=.2){const s=new tt(new Be(.38,.5),sv);return s.rotation.x=-Math.PI/2,s.rotation.z=i,s.position.set(t,e,n),o.add(s),po(o,16761709,.26,1.25,t,e+.22,n),s}function Oe(o,t,e,n,i,s){return{minX:o+e-i/2,maxX:o+e+i/2,minZ:t+n-s/2,maxZ:t+n+s/2}}function ov(o,t,e,n){const i=new ne;i.position.set(t,e,n),o.add(i);const s=qt;q(i,8.2,.22,6.6,s.woodDark,0,.09,0);for(let u=0;u<8;u++)q(i,.94,.12,6.3,u%2?s.wood:s.woodLight,-3.5+u,.24,0);q(i,8.2,3.35,.26,ua,0,1.82,-3.13),q(i,.26,3.35,6.4,ua,-3.97,1.82,0),q(i,.26,3.35,6.4,ih,3.97,1.82,0),q(i,2.43,3.35,.26,ua,-2.66,1.82,3.13),q(i,2.43,3.35,.26,ih,2.66,1.82,3.13),q(i,2.95,.52,.28,s.woodDark,0,3.24,3.13),[.75,1.72,2.7].forEach(u=>{q(i,8.12,.07,.3,s.woodDark,0,u,3.14,0,0,0,!1),q(i,.3,.07,6.3,s.woodDark,3.98,u,0,0,0,0,!1),q(i,.3,.07,6.3,s.woodDark,-3.98,u,0,0,0,0,!1)}),pr(i,8.1,1.9,sh,0,3.48,-3.12),pr(i,8.1,1.9,sh,0,3.48,3.12),q(i,9,.2,4.25,s.roof,0,4.42,1.72,.55,0,0),q(i,9,.2,4.25,s.roof,0,4.42,-1.72,-.55,0,0),q(i,9.1,.18,.24,s.metalDark,0,5.47,0,0,0,0,!1),q(i,.72,2.2,.72,wn,2.55,5.15,-1.15),[2.66,-2.66].forEach(u=>{q(i,1.1,.9,.05,nh,u,2.12,3.28,0,0,0,!1),q(i,1.2,.09,.11,s.woodDark,u,2.62,3.3,0,0,0,!1),q(i,1.2,.09,.11,s.woodDark,u,1.62,3.3,0,0,0,!1),q(i,.08,.9,.11,s.woodDark,u,2.12,3.3,0,0,0,!1)}),q(i,.05,.95,1.55,nh,4.12,2.1,.9,0,0,0,!1),q(i,.09,.09,1.65,s.woodDark,4.14,2.6,.9,0,0,0,!1),q(i,.09,.09,1.65,s.woodDark,4.14,1.6,.9,0,0,0,!1),q(i,.09,.95,.08,s.woodDark,4.14,2.1,.9,0,0,0,!1),q(i,7.5,.16,2.15,s.wood,0,.12,4.32),q(i,2.6,.13,.62,s.woodLight,0,.08,5.68),[-3.25,3.25].forEach(u=>{q(i,.2,3,.2,s.woodDark,u,1.58,5.1),q(i,.13,.85,.13,s.wood,u,2.2,4.2,.65,0,0)}),q(i,7.9,.15,2.5,s.roof,0,3.12,4.25,.12,0,0),q(i,7.9,.13,.16,s.woodDark,0,3.02,5.48,0,0,0,!1),Fl(i,["RANGER STATION","07  ·  BLACKPINE"],2.65,1.02,0,3.33,3.3),q(i,.05,.45,.05,s.metalDark,-1.7,2.86,3.55,0,0,0,!1),q(i,.24,.3,.24,s.glow,-1.7,2.54,3.55,0,0,0,!1),q(i,.3,.06,.3,s.metalDark,-1.7,2.72,3.55,0,0,0,!1),q(i,.3,.06,.3,s.metalDark,-1.7,2.37,3.55,0,0,0,!1),q(i,2.45,.1,1,s.woodLight,1.2,1.02,-1.95),q(i,.12,.78,.9,s.woodDark,.05,.62,-1.95),q(i,.12,.78,.9,s.woodDark,2.35,.62,-1.95),q(i,.72,.74,.82,s.wood,1.92,.6,-1.95),q(i,.68,.24,.06,s.woodDark,1.92,.76,-1.52),q(i,.68,.24,.06,s.woodDark,1.92,.42,-1.52),q(i,.58,.32,.3,s.metalDark,.9,1.24,-1.98),q(i,.4,.12,.03,s.cyan,.9,1.28,-1.82,0,0,0,!1),Ae(i,.02,.02,.55,s.metal,.7,1.5,-2.05,0,0,.25,5,!1),Ae(i,.13,.16,.05,s.metalDark,2,1.1,-2.1,0,0,0,10,!1),Ae(i,.025,.025,.42,s.metal,2,1.32,-2.1,0,0,0,5,!1);const r=new tt(new rn(.22,.24,10,1,!0),s.glowSoft);r.position.set(2,1.53,-2.1),r.rotation.x=Math.PI,i.add(r),kl(i,1.28,1.1,-1.72,.22),q(i,.02,.02,.25,s.metal,1.62,1.09,-1.68,0,.5,0,!1),q(i,.55,.08,.55,s.woodDark,1.25,.62,-.7),q(i,.55,.7,.08,s.wood,1.25,1,-.44),[[1,-.45],[1.5,-.45],[1,-.95],[1.5,-.95]].forEach(([u,d])=>q(i,.07,.44,.07,s.woodDark,u,.42,d)),[1.05,1.72,2.38].forEach(u=>{q(i,.32,.07,2.3,s.woodDark,-3.72,u,-1.1)}),q(i,.26,.42,1.2,s.fabricDark,-3.68,1.32,-1.5),q(i,.28,.36,.4,s.paper,-3.66,1.96,-1.75),q(i,.3,.34,.34,s.metalDark,-3.66,1.96,-1.2),q(i,.26,.3,.5,s.fabric,-3.7,2.6,-.7),q(i,.96,.22,2.1,s.woodDark,3.12,.48,.82),q(i,.86,.16,1.95,s.fabric,3.12,.64,.82),q(i,.74,.1,.9,s.fabricDark,3.12,.76,1.25),q(i,.6,.14,.42,s.paper,3.12,.8,-.02),Ae(i,.5,.6,.76,s.woodDark,-1.35,.7,-.75,0,0,0,10),q(i,1.1,.12,1.1,s.woodLight,-1.35,1.12,-.75),Ae(i,.34,.4,.16,s.metalDark,-1.35,1.25,-.75,0,0,0,12);const a=new Ue(16754518,16,15,1.7);a.position.set(-1.7,2.6,3.7),i.add(a);const l=new Ue(16756838,13,13,1.7);l.position.set(.8,2.35,-1),i.add(l);const c=new Ue(16760698,6,6,1.8);c.position.set(2,1.45,-2.05),i.add(c);const h=[Oe(t,n,0,-3.13,8.2,.36),Oe(t,n,-3.97,0,.36,6.4),Oe(t,n,3.97,0,.36,6.4),Oe(t,n,-2.66,3.13,2.45,.36),Oe(t,n,2.66,3.13,2.45,.36),Oe(t,n,1.2,-1.95,2.5,1.05),Oe(t,n,3.12,.82,1.02,2.15),Oe(t,n,-1.35,-.75,1.15,1.15)];return{group:i,colliders:h,corePos:new D(t-1.35,e+1.82,n-.75),notePos:new D(t+1.28,e+1.2,n-1.72)}}function rv(o,t,e,n){const i=new ne;i.position.set(t,e,n),i.visible=!1,o.add(i);const s=qt;q(i,5.4,.2,5.4,Zi,0,.05,0),q(i,4.7,.12,4.7,wn,0,.16,0);const r=[.2,4.1,8,11.9,15.8,19.7],a=_=>1.58-(1.58-.34)*_,l=(_,w,T)=>{const C=a(T/5);return[_*C,r[T],w*C]};for(let _=0;_<5;_++){const w=(_+1)/5;for(const L of[-1,1])for(const U of[-1,1])Bn(i,l(L,U,_),l(L,U,_+1),.085,s.metal);const T=a(w),C=r[_+1];Bn(i,[-T,C,-T],[T,C,-T],.045,s.metal),Bn(i,[-T,C,T],[T,C,T],.045,s.metal),Bn(i,[-T,C,-T],[-T,C,T],.045,s.metal),Bn(i,[T,C,-T],[T,C,T],.045,s.metal);const b=l(-1,1,_),S=l(1,1,_+1);Bn(i,b,S,.04,s.metal);const A=l(1,-1,_),P=l(-1,-1,_+1);Bn(i,A,P,.04,s.metal)}Ae(i,.05,.09,3.1,s.metalDark,0,21.25,0,0,0,0,6),Ae(i,.025,.035,1.4,s.metal,0,23.2,0,0,0,0,5);for(const[_,w]of[[9,1],[14.2,-1]]){const T=new tt(new Re(.72,12,8,0,Math.PI*2,0,Math.PI/2),s.metal);T.position.set(w*1.15,_,.25),T.rotation.set(Math.PI/2,0,w*.9),T.castShadow=!0,i.add(T),Bn(i,[w*a(_/20),_,0],[w*1.1,_,.2],.05,s.metalDark)}Ae(i,.03,.03,2.5,s.metal,.9,18.6,0,0,0,0,5,!1),Ae(i,.03,.03,2,s.metal,-.9,18,0,0,0,0,5,!1);const c=new tt(new Re(.2,12,10),du);c.position.set(0,24,0),i.add(c);const h=new Ue(16728374,95,46,1.6);h.position.set(0,24,0),i.add(h);const u=po(i,16730684,.6,5.5,0,24,0),d=-3.85,f=1.95;[[d-1.65,f-1.45],[d+1.65,f-1.45],[d-1.65,f+1.45],[d+1.65,f+1.45]].forEach(([_,w])=>q(i,.1,2.7,.1,s.metalDark,_,1.42,w)),q(i,3.7,.13,3.25,s.roof,d,2.85,f,0,0,.035),q(i,3.7,.1,.1,s.metalDark,d,2.68,f-1.5);for(let _=-2;_<=2;_++)q(i,.05,.05,3.2,s.metalDark,d+_*.7,2.93-_*.025,f,0,0,0,!1);q(i,.5,.06,.14,s.glow,d-.4,2.62,f);const g=new Ue(7333106,52,12,1.7);g.position.set(d-.2,2.35,f+.4),i.add(g),q(i,1.75,.95,.68,s.metalDark,-4.55,.66,1.15),q(i,1.82,.1,.78,s.metal,-4.55,1.16,1.15);const m=ll("tower"),p=new Ye({map:m,toneMapped:!1}),x=new tt(new Be(1.15,.62),p);x.position.set(-4.5,1.46,1.38),x.rotation.set(-.48,-.12,0),i.add(x),q(i,1,.4,.08,s.metalDark,-4.55,.86,1.51);for(let _=0;_<5;_++)q(i,.07,.07,.04,_%2?s.cyan:s.glow,-4.92+_*.18,.9,1.56,0,0,0,!1);Bn(i,[-4.2,.19,1.5],[-1.7,.25,1.2],.035,s.metalDark,5),Bn(i,[-3.7,.2,2.2],[-1.5,.28,1.6],.03,s.metalDark,5),q(i,1.1,.92,1,s.woodDark,-3.35,.66,2.55),q(i,1.16,.1,1.06,s.wood,-3.35,1.11,2.55),q(i,.9,.08,.05,s.metal,-3.35,.7,3.07),q(i,.05,.76,.08,s.metal,-3.8,.66,2.58),q(i,.05,.76,.08,s.metal,-2.9,.66,2.58),kl(i,-4.24,1.22,1.14,-.35),Ae(i,.02,.02,.55,s.metal,-5.12,1.46,1.14,0,0,.18,5,!1);const y=new tt(new rn(.15,.2,8,1,!0),s.glowSoft);y.position.set(-5.06,1.72,1.2),y.rotation.set(.5,0,.3),i.add(y),q(i,1.05,.78,.68,s.metalDark,-5.05,.55,2.65),q(i,.8,.08,.05,s.glowSoft,-5.05,.62,3,0,0,0,!1),Ae(i,.07,.07,.45,s.metal,-4.55,.82,2.8),Fl(i,["RELAY TOWER","07  ·  KEEP CLEAR"],2.5,.98,-1.95,1.65,1.92,{bg:"#12100c",fg:"#f2dfb7",accent:"#ffb056"},-.35),q(i,.1,1.65,.1,s.metalDark,-2.8,.9,1.95),q(i,.1,1.65,.1,s.metalDark,-1.1,.9,1.95);const M=[Oe(t,n,0,0,4,4),Oe(t,n,-4.55,1.15,1.85,.8),Oe(t,n,-3.35,2.55,1.2,1.1),Oe(t,n,-5.05,2.65,1.1,.75)];return{group:i,colliders:M,corePos:new D(t-3.35,e+1.72,n+2.55),notePos:new D(t-4.24,e+1.32,n+1.14),beaconLight:h,beaconSprite:u}}function av(o,t,e,n){const i=new ne;i.position.set(t,e,n),i.visible=!1,o.add(i);for(let f=0;f<8;f++)q(i,.94,.14,6.3,f%2?Pn:yn,-3.5+f,.15,0,0,0,(f%3-1)*.012);q(i,8.25,.1,.05,Mi,0,.23,3.18,0,0,0,!1),q(i,8.2,3.35,.26,Pn,0,1.82,-3.13,0,0,.014),q(i,.26,3.35,6.4,Pn,-3.97,1.82,0,0,0,-.02),q(i,.26,3.35,6.4,yn,3.97,1.82,0,.018,0,0),q(i,2.43,3.35,.26,Pn,-2.66,1.82,3.13,0,0,.022),q(i,2.43,3.35,.26,yn,2.66,1.82,3.13,0,0,-.025),q(i,2.95,.52,.28,yn,0,3.24,3.13),[[.045,2,.05,-1.44,2.02,3.28],[.045,2,.05,1.44,2.02,3.28],[2.92,.045,.05,0,3.27,3.29],[.05,2.6,.05,-4.12,1.86,0],[.05,3.2,.05,-4.11,1.84,-2.75],[.05,3.2,.05,4.11,1.84,2.6],[2.6,.05,.05,1.9,1.45,-3.28],[2.4,.045,.05,-1.8,2.45,-3.28],[.045,3.1,.05,3.15,1.8,3.29]].forEach(([f,v,g,m,p,x])=>q(i,f,v,g,Mi,m,p,x,0,0,0,!1)),pr(i,8.1,1.9,oh,0,3.48,-3.12),pr(i,8.1,1.9,oh,0,3.48,3.12),q(i,9.15,.2,4.35,yn,-.08,4.52,1.75,.56,0,.035),q(i,9.15,.2,4.35,yn,.08,4.42,-1.72,-.52,0,-.045),q(i,9.2,.06,.1,Mi,0,5.58,.06,0,0,.035,!1),q(i,9.25,.06,.1,Mi,-.08,5.25,3.68,0,0,.035,!1),[2.66,-2.66].forEach(f=>{q(i,1.25,.11,.06,xs,f,2.12,3.3,0,0,-.05,!1),q(i,1.25,.11,.06,xs,f,1.62,3.3,0,0,-.05,!1),q(i,.11,.6,.06,xs,f,1.87,3.3,0,0,0,!1)}),q(i,.05,1.1,1.9,xs,-4.13,2.1,-1,0,0,.08,!1),q(i,.05,1.3,.12,xs,4.13,2.05,.9,0,0,0,!1),q(i,.05,.12,1.6,xs,4.13,1.9,.9,0,0,0,!1),q(i,7.5,.16,2.2,yn,0,.1,4.32,0,0,.012),[-3.25,3.25].forEach((f,v)=>{q(i,.2,3,.2,Pn,f,1.58,5.1,.05*(v?1:-1),0,.08*(v?1:-1))}),q(i,7.95,.15,2.5,yn,0,3.1,4.25,.14,0,.02),q(i,7.8,.045,.06,Mi,0,2.95,5.48,0,0,0,!1);const r=new st({map:cu(["ECHO CABIN","IT REMEMBERS YOU"],{bg:"#06141b",fg:"#c9f7fb",accent:"#65e0f0",border:"rgba(101,224,240,0.55)"}),emissive:16777215,emissiveIntensity:.6,roughness:.6});r.emissiveMap=r.map;const a=new tt(new Be(2.6,1.02),r);a.position.set(0,3.34,3.3),a.rotation.z=-.035,i.add(a),q(i,2.05,.12,1.05,Pn,-1.5,1.02,-1.8),q(i,.12,.8,.9,yn,-2.4,.6,-1.8),q(i,.12,.8,.9,yn,-.6,.6,-1.8),kl(i,-1.5,1.1,-1.72,-.18),Ae(i,.13,.16,.05,Pn,-2.15,1.11,-1.95,0,0,0,10,!1),Ae(i,.03,.03,.45,Pn,-2.05,1.36,-1.95,0,0,.35,5,!1),Ae(i,.5,.62,.78,yn,.75,.7,-.55,0,0,0,8),q(i,1.2,.12,1.2,Pn,.75,1.13,-.55,0,0,.02),Ae(i,.38,.44,.16,Mi,.75,1.28,-.55,0,0,0,14,!1),q(i,.55,.08,.55,Pn,.55,.62,.85),q(i,.55,.7,.08,Pn,.55,1,1.1),[[.3,1.08],[.8,1.08],[.3,.6],[.8,.6]].forEach(([f,v])=>q(i,.07,.44,.07,yn,f,.4,v));const l=[];[[-3.2,3.7,3,.28,1.8],[3.1,4.1,3.3,.2,1.5],[.2,5,4.1,.18,1.6],[-4.9,2.8,1.4,.16,1.3]].forEach(([f,v,g,m,p])=>{const x=new tt(new Si(m,0),Y1);x.position.set(f,v,g),x.scale.y=p,i.add(x),l.push(x)});const h=new Ue(5890034,24,19,1.7);h.position.set(0,2.5,-.4),i.add(h);const u=new Ue(4704226,16,13,1.8);u.position.set(0,2.8,4.2),i.add(u),po(i,5822702,.36,9,0,2.6,1);const d=[Oe(t,n,0,-3.13,8.2,.36),Oe(t,n,-3.97,0,.36,6.4),Oe(t,n,3.97,0,.36,6.4),Oe(t,n,-2.66,3.13,2.45,.36),Oe(t,n,2.66,3.13,2.45,.36),Oe(t,n,-1.5,-1.8,2.1,1.1),Oe(t,n,.75,-.55,1.2,1.2),Oe(t,n,.55,.85,.6,.65)];return{group:i,colliders:d,corePos:new D(t+.75,e+1.82,n-.55),notePos:new D(t-1.5,e+1.22,n-1.72),spins:l}}function lv(o,t,e,n){const i=new ne;i.position.set(t,e,n),i.visible=!1,o.add(i),q(i,6.4,3.6,5,Zi,0,1.85,-.65),q(i,2.3,2.7,1.3,wn,-3.45,1.4,.95,0,.52,0),q(i,2.3,2.7,1.3,wn,3.45,1.4,.95,0,-.52,0),q(i,6.9,.5,5.4,wn,0,3.72,-.6),q(i,4.2,.3,1,Zi,1,4.05,-1.8),Ae(i,.24,.3,.8,wn,-1.7,4.35,-1.6,0,0,0,10),q(i,1.2,.7,.7,wn,-2,4.2,-.4),q(i,5.2,.14,1.9,wn,0,.05,3.05),q(i,4.4,.12,.6,wi,0,.12,4.15),q(i,.5,3.15,.75,wi,-1.62,1.6,1.96),q(i,.5,3.15,.75,wi,1.62,1.6,1.96),q(i,3.75,.52,.8,wi,0,3.14,1.96),q(i,4.2,1.25,.45,wn,0,3.86,1.72),q(i,2.78,2.8,.2,Zi,0,1.44,1.72),q(i,2.55,2.62,.18,qt.metalDark,0,1.43,2.03),q(i,2.1,2.2,.06,qt.metal,0,1.43,2.13);for(let m=-1;m<=1;m++)q(i,.11,2.25,.08,qt.metalDark,m*.68,1.43,2.15);q(i,2.12,.11,.08,qt.metalDark,0,1.43,2.15);const s=new tt(new je(.52,.06,8,28),qt.metal);s.position.set(0,1.5,2.22),i.add(s),q(i,.94,.08,.06,qt.metal,0,1.5,2.23),q(i,.08,.94,.06,qt.metal,0,1.5,2.23),Ae(i,.13,.13,.12,qt.metalDark,0,1.5,2.26,Math.PI/2,0,0,10);const r=new st({color:2825501,emissive:3805712,emissiveIntensity:.35,roughness:.5});q(i,.055,2.52,.04,r,0,1.43,2.17,0,0,0,!1).visible=!1,q(i,.05,2.75,.06,r,-1.33,1.55,2.36,0,0,0,!1),q(i,.05,2.75,.06,r,1.33,1.55,2.36,0,0,0,!1),q(i,2.7,.05,.06,r,0,2.91,2.36,0,0,0,!1),q(i,.36,.5,.1,qt.metalDark,1.14,1.55,2.26);const a=new st({color:3808796,emissive:16729656,emissiveIntensity:1.8,roughness:.4});q(i,.22,.24,.04,a,1.14,1.6,2.33,0,0,0,!1);for(let m=0;m<3;m++)q(i,.26,.03,.03,qt.metal,1.14,1.4-m*.07,2.33,0,0,0,!1);const l=new tt(new Be(3.3,.28),rr);l.position.set(0,2.87,2.37),i.add(l);const c=new tt(new Be(.26,2.55),rr);c.position.set(-1.36,1.55,2.35),c.rotation.z=Math.PI/2,i.add(c);const h=new tt(new Be(.26,2.55),rr);h.position.set(1.75,1.55,2.95),h.rotation.y=0,h.visible=!1,i.add(h),Fl(i,["RELAY 09","AUTHORIZED MINDS ONLY"],3.3,1.03,0,3.86,1.96,{bg:"#0c1214",fg:"#dfe6df",accent:"#e3a44c"}),Ae(i,.05,.09,3,qt.metalDark,-2.2,5.4,-1.6,0,0,0,6),Ae(i,.025,.03,1.1,qt.metal,-2.2,7.3,-1.6,0,0,0,5);const u=du.clone(),d=new tt(new Re(.15,10,8),u);d.position.set(-2.2,7.95,-1.6),i.add(d);const f=new Ue(16730687,55,26,1.7);f.position.set(-2.2,7.95,-1.6),i.add(f),po(i,16731201,.5,4,-2.2,7.95,-1.6),q(i,.9,.8,.9,qt.woodDark,4.35,.45,2.85,0,.25,0),q(i,.95,.1,.95,qt.wood,4.35,.88,2.85,0,.25,0),Ae(i,.34,.34,.95,qt.metalDark,-4.4,.5,2.75,0,0,0,12),q(i,.02,.4,.05,qt.metal,4.35,.55,3.31,0,.25,0,!1).visible=!1;const v=new Ue(6611700,0,14,1.8);v.position.set(0,2.9,3.4),i.add(v);const g=[Oe(t,n,0,-.35,8.6,6.1)];return{group:i,colliders:g,doorPos:new D(t,e+1.5,n+2.8),unlockLight:v,keypadMat:a,seamMat:r,beaconMat:u}}function cv(o){const t=new ne;t.position.copy(ki),t.visible=!1,o.add(t);const e=qt;q(t,14.6,.24,9.6,Zi,0,-.12,-.05),q(t,14.6,.24,9.6,Zi,0,4.5,-.05),q(t,14.6,4.7,.3,Zi,0,2.25,-4.8),q(t,14.6,4.7,.3,wn,0,2.25,4.68),q(t,.3,4.7,9.6,wn,-7.1,2.25,-.05),q(t,.3,4.7,9.6,wn,7.1,2.25,-.05);for(let A=-4;A<=4;A++)q(t,.06,.025,9,e.metalDark,A*1.55,.015,0,0,0,0,!1);for(let A=-2;A<=2;A++)q(t,13.4,.025,.06,e.metalDark,0,.016,A*1.7,0,0,0,!1);[-6.8,-4.4,-2,.4,2.8,5.2,6.8].forEach(A=>{q(t,.22,4.4,.28,wi,A,2.22,-4.6,0,0,0,!1),q(t,.22,4.4,.28,wi,A,2.22,4.5,0,0,0,!1)}),[-4,-1.3,1.3,4].forEach(A=>{q(t,13.9,.24,.28,wi,0,4.36,A,0,0,0,!1)}),[-6.92,6.92].forEach(A=>{q(t,.06,.09,7.4,e.cyan,A,3.35,-.1,0,0,0,!1),q(t,.06,.05,7.4,e.cyan,A,.42,-.1,0,0,0,!1)});const n=ll("wall"),i=new Ye({map:n,toneMapped:!0,color:12899290}),s=new tt(new Be(6.8,3.5),i);s.position.set(0,3.05,-4.62),t.add(s),[-5.95,5.95].forEach((A,P)=>{[-2.7,-.85,1].forEach((L,U)=>{q(t,1.15,2.55,.9,e.metalDark,A,1.3,L),q(t,.96,.06,.06,wi,A,2.55,L);for(let F=0;F<5;F++){const z=(F+U+P)%3===0?e.glow:e.cyan;q(t,.04,.035,.5,z,A+(P===0?.6:-.6),.55+F*.34,L,0,0,0,!1)}})});const r=new st({color:1054748,roughness:.6,metalness:.4});[new Js([new D(-5.8,4.35,-2.6),new D(-4.6,3.3,-2.2),new D(-2.2,3.6,-2),new D(-.6,3.45,-1)]),new Js([new D(5.8,4.35,-2.6),new D(4.4,3.1,-2.35),new D(2.4,3.75,-2.2),new D(.6,3.45,-1)]),new Js([new D(-5.6,4.35,1),new D(-4.5,2.6,1.2),new D(-2.4,1.25,.3),new D(-1.8,.7,-.55)]),new Js([new D(5.6,4.35,1),new D(4.5,2.6,1.2),new D(2.4,1.25,.3),new D(1.8,.7,-.55)])].forEach(A=>{const P=new tt(new Pl(A,28,.075,6,!1),r);P.castShadow=!0,t.add(P)});const l=0,c=-1.05;Ae(t,2.05,2.25,.42,e.metalDark,l,.21,c,0,0,0,28),Ae(t,1.72,1.92,.5,e.metal,l,.67,c,0,0,0,28),Ae(t,1.2,1.45,.34,e.metalDark,l,1.08,c,0,0,0,28),Ae(t,.62,.82,1.2,e.metal,l,1.82,c,0,0,0,16),Ae(t,.34,.46,.65,e.metalDark,l,2.66,c,0,0,0,12);const h=new tt(new je(2.55,.035,6,54),e.cyan);h.rotation.x=Math.PI/2,h.position.set(l,.05,c),t.add(h);for(let A=0;A<12;A++){const P=A/12*Math.PI*2;q(t,.09,.03,.2,A%3===0?e.glow:e.cyan,l+Math.cos(P)*2.14,.44,c+Math.sin(P)*2.14,0,-P,0,!1)}const u=new st({color:4008482,emissive:16747578,emissiveIntensity:1.2,roughness:.5}),d=new st({color:11991551,emissive:4708848,emissiveIntensity:1.8,roughness:.3}),f=[];[-1.35,0,1.35].forEach(A=>{Ae(t,.22,.28,.58,e.metalDark,A,.72,c+.8,0,0,0,8);const P=new tt(new Si(.17,0),u);P.position.set(A,1.18,c+.8),P.scale.y=1.45,t.add(P),f.push(P)});const v=new tt(new Re(.42,20,16),new Ye({color:7653594,toneMapped:!0}));v.position.set(l,3.2,c),t.add(v),po(t,7333883,.22,3.2,l,3.2,c);const g=new st({color:10285048,emissive:4511981,emissiveIntensity:1.3,roughness:.25,metalness:.6}),m=new tt(new je(1.05,.045,8,48),g);m.position.set(l,3.2,c),m.rotation.x=1.1,t.add(m);const p=new tt(new je(1.45,.035,8,54),g);p.position.set(l,3.2,c),p.rotation.x=-.7,t.add(p);const x=new tt(new je(.86,.03,8,42),e.glow);x.position.set(l,3.2,c),x.rotation.y=1.2,t.add(x),q(t,2.1,.82,.62,e.metalDark,0,.55,1.38),q(t,2.2,.12,.85,e.metal,0,1,1.32,-.25,0,0);const y=ll("terminal"),M=new Ye({map:y,toneMapped:!0,color:13622754}),_=new tt(new Be(1.45,.54),M);_.position.set(0,1.16,1.54),_.rotation.x=-.62,t.add(_),q(t,1.5,.05,.3,e.metalDark,0,1.08,1.05,.15,0,0,!1);for(let A=0;A<8;A++)q(t,.1,.035,.07,A%3===0?e.glow:e.cyan,-.6+A*.17,1.13,1.04,.15,0,0,!1);q(t,2.7,3,.16,e.metalDark,0,1.5,4.52),q(t,.06,2.8,.06,e.glow,-1.38,1.5,4.42,0,0,0,!1),q(t,.06,2.8,.06,e.glow,1.38,1.5,4.42,0,0,0,!1),q(t,2.82,.06,.06,e.glow,0,2.95,4.42,0,0,0,!1);for(let A=0;A<4;A++)q(t,.12,.65,.05,rr,-.9+A*.6,3.55,4.44,0,0,0,!1);const w=new Ue(8251899,34,20,1.8);w.position.set(l,3.1,c),t.add(w);const T=new Ue(16755550,10,13,1.85);T.position.set(-4.5,3.3,2.2),t.add(T);const C=new Ue(5560302,12,13,1.85);C.position.set(4.5,3.3,2),t.add(C);const b=new Ue(5035758,10,11,1.85);b.position.set(0,3.1,-3.7),t.add(b);const S=[{minX:-2.1,maxX:2.1,minZ:ki.z-3.45,maxZ:ki.z+1.72},{minX:-6.9,maxX:-5.3,minZ:ki.z-3.3,maxZ:ki.z+1.55},{minX:5.3,maxX:6.9,minZ:ki.z-3.3,maxZ:ki.z+1.55}];return{group:t,colliders:S,terminalPos:new D(0,fr+1.3,320+1.15),orb:v,rings:[m,p,x],sockets:f,socketOnMat:d,coreLight:w,entry:new D(0,0,323.5)}}const da=[{fog:266262,fogDensity:.021,skyTop:133135,skyHorizon:663592,hemiSky:6989252,hemiGround:1384730,hemiIntensity:.45,sunColor:10996975,sunIntensity:.78,ambient:.13,moonColor:14675711,starOpacity:.72},{fog:461848,fogDensity:.0225,skyTop:197647,skyHorizon:1382965,hemiSky:8226503,hemiGround:1579816,hemiIntensity:.45,sunColor:11057391,sunIntensity:.74,ambient:.14,moonColor:14870271,starOpacity:.78},{fog:985362,fogDensity:.0235,skyTop:525068,skyHorizon:2758185,hemiSky:10779304,hemiGround:2103328,hemiIntensity:.47,sunColor:13937112,sunIntensity:.78,ambient:.14,moonColor:16770272,starOpacity:.74},{fog:395542,fogDensity:.024,skyTop:132113,skyHorizon:1448770,hemiSky:8031196,hemiGround:1119782,hemiIntensity:.45,sunColor:10467071,sunIntensity:.74,ambient:.14,moonColor:14674175,starOpacity:.8},{fog:920339,fogDensity:.025,skyTop:459786,skyHorizon:2695219,hemiSky:11900089,hemiGround:1971996,hemiIntensity:.45,sunColor:14398665,sunIntensity:.74,ambient:.14,moonColor:16771548,starOpacity:.76}],rh={camp:74,wild:74};function Dn(o,t,e){const n=new xi({map:Jn(),color:o,transparent:!0,opacity:t,blending:ke,depthWrite:!1,toneMapped:!1,fog:!1}),i=new Wi(n);return i.scale.set(e,e,1),i}function hv(){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#c9d2da",n.fillRect(0,0,512,256);const i=Kt(7741);for(let r=0;r<26;r++){const a=i()*512,l=256*(.18+i()*.64),c=22+i()*58,h=c*(.45+i()*.45),u=n.createRadialGradient(a,l,0,a,l,c),d=i()>.35;u.addColorStop(0,d?"rgba(104,120,138,0.55)":"rgba(226,234,240,0.38)"),u.addColorStop(.6,d?"rgba(116,132,148,0.3)":"rgba(218,226,234,0.16)"),u.addColorStop(1,"rgba(120,130,140,0)"),n.save(),n.translate(a,l),n.scale(1,h/c),n.translate(-a,-l),n.fillStyle=u,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill(),n.restore()}for(let r=0;r<420;r++){const a=i()*512,l=256*(.08+i()*.84),c=1+i()*4.5;n.fillStyle=i()>.5?`rgba(88,104,122,${.12+i()*.2})`:`rgba(236,242,248,${.1+i()*.22})`,n.beginPath(),n.ellipse(a,l,c,c*(.55+i()*.35),i()*3,0,Math.PI*2),n.fill()}for(let r=0;r<18;r++){const a=40+i()*432,l=256*(.22+i()*.56),c=4+i()*9;n.strokeStyle="rgba(232,240,246,0.3)",n.lineWidth=1.2,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(96,110,126,0.28)",n.beginPath(),n.arc(a,l,c*.7,0,Math.PI*2),n.fill()}const s=new Tn(e);return s.colorSpace=Le,s.wrapS=En,s}let fa=null;function ah(){if(fa)return fa;const o=256,t=document.createElement("canvas");t.width=o,t.height=o;const e=t.getContext("2d"),n=Kt(3107);for(let s=0;s<34;s++){const r=o*(.16+n()*.68),a=o*(.3+n()*.4),l=o*(.1+n()*.24),c=l*(.28+n()*.28);e.save(),e.translate(r,a),e.scale(1,c/l);const h=e.createRadialGradient(0,0,0,0,0,l);h.addColorStop(0,`rgba(255,255,255,${.11+n()*.12})`),h.addColorStop(.55,`rgba(245,250,255,${.05+n()*.06})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.fill(),e.restore()}const i=new Tn(t);return i.colorSpace=Le,i.wrapS=ii,i.wrapT=ii,fa=i,i}function uv(){const o=document.createElement("canvas");o.width=256,o.height=32;const t=o.getContext("2d"),e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(190,220,255,0.22)"),e.addColorStop(.9,"rgba(240,248,255,0.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=e,t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(4,16),t.lineTo(252,16),t.stroke();const n=t.createRadialGradient(232,16,0,232,16,16);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.35,"rgba(200,225,255,0.45)"),n.addColorStop(1,"rgba(200,225,255,0)"),t.fillStyle=n,t.fillRect(214,0,40,32);const i=new Tn(o);return i.colorSpace=Le,i}class dv{scene;skyGroup=new ne;skyMat;stars;starsMat;brightStars;moon;moonHalo;moonHaloWide;meteor;meteorMat;meteorNext=5;meteorAge=-1;meteorDur=.95;meteorFrom=new D;meteorTo=new D;meteorRng=Kt(6127);hemi;sun;ambient;theme=da[0];time=0;features=[];featureByKey=new Map;envObstacles=[];pondFloorY=0;terrain;trees=[];trunkMesh;foliageMeshes=[];dummy=new Pe;treeColor=new bt;ranger;tower;echo;bunker;relay;relayActive=!1;staticColliders=[];notePositions={};cores;echoGroup=new ne;trailGroup=new ne;nodes=[];placedBuilds=[];fires=[];ghost=null;ghostType=null;focusedNode=null;pulseWave;pulseWaveMat;pulseStarted=-10;pulseRadius=36;hollows=[];hollowMat=new st({color:132358,roughness:1,metalness:0});hollowBarkMat=new st({color:198408,roughness:.96,metalness:.02,flatShading:!0});hollowRibMat=new st({color:659988,roughness:.84,metalness:.06,flatShading:!0});hollowEyeMat=new Ye({color:16760178,toneMapped:!1});motes=[];fogWisps=[];emberPoints=null;emberPos;emberCol;emberVel;emberLife;emberMax;smokePoints=null;smokePos;smokeVel;smokeLife;smokeMax;smokeSize;smokeMat=null;fireFxRng=Kt(8842);emberCount=150;smokeCount=64;flashlightRig=null;flashlightLight=null;flashlightOn=!1;flashlightActive=!1;currentNight=1;bunkerUnlocked=!1;coreSocketsOn=0;constructor(t){this.scene=t,this.setupFeatures(),this.scene.add(this.echoGroup),this.scene.add(this.trailGroup),this.echoGroup.name="echo-camp",this.trailGroup.name="echo-trail",this.buildSky(),this.buildTerrain(),this.buildForest(),this.buildLandmarks(),this.buildCores(),this.buildResources(),this.buildMotes(),this.buildFireFx(),this.addStartDecor(),this.pulseWaveMat=new Ye({color:9169397,transparent:!0,opacity:0,blending:ke,depthWrite:!1,side:de,toneMapped:!1}),this.pulseWave=new tt(new Rl(.96,1,80),this.pulseWaveMat),this.pulseWave.rotation.x=-Math.PI/2,this.pulseWave.visible=!1,this.scene.add(this.pulseWave),this.setNightEnvironment(1)}setupFeatures(){const t=[{key:"camp",flatR:15,clearR:15.5},{key:"ranger",flatR:13,clearR:15},{key:"tower",flatR:11,clearR:12.5},{key:"echo",flatR:13,clearR:15},{key:"bunker",flatR:11.5,clearR:12.5}];for(const i of t){const s=Fi[i.key],r={key:i.key,x:s.x,z:s.z,flatR:i.flatR,blend:8,clearR:i.clearR,h:oa(s.x,s.z)};this.features.push(r),this.featureByKey.set(i.key,r)}const e=oa(pt.x,pt.z)-pt.depth,n={key:"pond",x:pt.x,z:pt.z,flatR:pt.floorR,blend:pt.blend,clearR:pt.clearR,h:e};this.features.push(n),this.featureByKey.set("pond",n),this.pondFloorY=e}terrainHeight(t,e){let n=oa(t,e);for(const i of this.features){const s=Math.hypot(t-i.x,e-i.z);if(s<i.flatR+i.blend){const r=Qt(i.flatR,i.flatR+i.blend,s);n=It(i.h,n,r)}}return n}featureHeight(t){return this.featureByKey.get(t).h}pathPolylines(){const t=Fi.camp,e=Fi.ranger,n=Fi.tower,i=Fi.echo,s=Fi.bunker;return[[[t.x,t.z],[3,-12],[0,-28],[e.x,e.z]],[[t.x,t.z],[16,2],[37,-2],[n.x,n.z]],[[t.x,t.z],[-17,-3],[-37,-10],[i.x,i.z]],[[t.x,t.z],[14,-12],[27,-28],[s.x,s.z]],[[e.x,e.z],[20,-35],[29,-38],[s.x,s.z]]]}distanceToPaths(t,e){let n=1/0;for(const i of this.pathPolylines())for(let s=0;s<i.length-1;s++){const r=i[s],a=i[s+1];n=Math.min(n,u1(t,e,r[0],r[1],a[0],a[1]))}return n}insideClearing(t,e,n=0){for(const i of this.features)if(Me(t,e,i.x,i.z)<i.clearR+n)return!0;return!1}makeGroundTexture(){const n=4.266666666666667,i=document.createElement("canvas");i.width=1024,i.height=1024;const s=i.getContext("2d"),r=_=>(_/240+.5)*1024;s.fillStyle="#1b2a20",s.fillRect(0,0,1024,1024);const a=Kt(90210),l=["#112019","#1b2e23","#1e3528","#243a2c","#19271d","#283223","#1a2a25","#332a1e","#2b261c"];for(let _=0;_<360;_++){const w=a()*1024,T=a()*1024,C=35+a()*120,b=s.createRadialGradient(w,T,0,w,T,C),S=l[Math.floor(a()*l.length)];b.addColorStop(0,S),b.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=b,s.fillRect(w-C,T-C,C*2,C*2)}s.globalAlpha=1;const c=(_,w,T)=>{s.globalAlpha=T,s.strokeStyle=w,s.lineWidth=_*n,s.lineCap="round",s.lineJoin="round";for(const C of this.pathPolylines())s.beginPath(),C.forEach(([b,S],A)=>{const P=r(b)+(A>0&&A<C.length-1?Math.sin(b*.3)*7:0),L=r(S)+(A>0&&A<C.length-1?Math.cos(S*.2)*7:0);A===0?s.moveTo(P,L):s.lineTo(P,L)}),s.stroke()};c(6.2,"#242e25",.65),c(4.5,"#3f3d31",.9),c(2.5,"#5a503f",.72);const h=[["camp",14.5,.82],["ranger",11.5,.9],["tower",10.2,.88],["echo",11.5,.88],["bunker",10.4,.92]];for(const[_,w,T]of h){const C=this.featureByKey.get(_),b=r(C.x),S=r(C.z),A=w*n,P=s.createRadialGradient(b,S,0,b,S,A);P.addColorStop(0,`rgba(86,76,59,${T})`),P.addColorStop(.62,`rgba(70,63,49,${T*.82})`),P.addColorStop(.86,`rgba(51,52,41,${T*.45})`),P.addColorStop(1,"rgba(35,44,34,0)"),s.globalAlpha=1,s.fillStyle=P,s.beginPath(),s.arc(b,S,A,0,Math.PI*2),s.fill();for(let L=0;L<90;L++){const U=a()*Math.PI*2,F=Math.pow(a(),.7)*A*.85;s.fillStyle=a()>.5?"rgba(116,103,80,0.22)":"rgba(31,37,30,0.24)",s.beginPath(),s.ellipse(b+Math.cos(U)*F,S+Math.sin(U)*F,2+a()*9,1+a()*4,a()*3,0,Math.PI*2),s.fill()}}for(let _=0;_<7e3;_++){const w=a()*1024,T=a()*1024,C=1+a()*7,b=a();s.fillStyle=b>.62?`rgba(112,128,88,${.035+a()*.05})`:`rgba(5,12,9,${.05+a()*.08})`,s.beginPath(),s.arc(w,T,C,0,Math.PI*2),s.fill()}for(let _=0;_<2400;_++){const w=a()*1024,T=a()*1024;s.strokeStyle=a()>.5?"rgba(88,112,76,0.22)":"rgba(35,58,45,0.3)",s.lineWidth=1,s.beginPath(),s.moveTo(w,T),s.lineTo(w+(a()-.5)*5,T-2-a()*5),s.stroke()}const u=document.createElement("canvas");u.width=2048,u.height=2048;const d=u.getContext("2d");d.imageSmoothingEnabled=!0,d.drawImage(i,0,0,2048,2048);const f=2048/240,v=_=>(_/240+.5)*2048,g=Kt(4411),m=v(pt.x),p=v(pt.z),x=d.createRadialGradient(m,p,Math.max(0,pt.waterRadius-1)*f,m,p,(pt.clearR+3.2)*f);x.addColorStop(0,"rgba(6,14,13,0.8)"),x.addColorStop(.45,"rgba(15,26,21,0.62)"),x.addColorStop(.78,"rgba(26,38,29,0.28)"),x.addColorStop(1,"rgba(30,42,32,0)"),d.fillStyle=x,d.beginPath(),d.arc(m,p,(pt.clearR+3.4)*f,0,Math.PI*2),d.fill();for(let _=0;_<16e3;_++){const w=g()*2048,T=g()*2048,C=.6+g()*2.6,b=g();d.fillStyle=b>.58?`rgba(126,142,96,${.035+g()*.05})`:`rgba(4,10,8,${.05+g()*.075})`,d.beginPath(),d.arc(w,T,C,0,Math.PI*2),d.fill()}const y=["#8a6636","#74502b","#9a7a45","#5d4a2d","#7d6a3a","#4f5230","#6f4226","#a38752"];for(let _=0;_<4800;_++){const w=g()*2048,T=g()*2048,C=1.4+g()*4.2,b=C*(.35+g()*.35);d.save(),d.translate(w,T),d.rotate(g()*Math.PI),d.globalAlpha=.16+g()*.34,d.fillStyle=y[Math.floor(g()*y.length)],d.beginPath(),d.ellipse(0,0,C,b,0,0,Math.PI*2),d.fill(),C>3&&(d.strokeStyle="rgba(190,168,110,0.35)",d.lineWidth=.6,d.beginPath(),d.moveTo(-C*.85,0),d.lineTo(C*.85,0),d.stroke()),d.restore()}for(let _=0;_<2e3;_++){const w=g()*2048,T=g()*2048,C=.8+Math.pow(g(),1.8)*4.5;d.globalAlpha=.35+g()*.4,d.fillStyle=g()>.45?"#7c8582":"#4c5654",d.beginPath(),d.ellipse(w,T,C,C*(.55+g()*.35),g()*Math.PI,0,Math.PI*2),d.fill(),d.globalAlpha=.3,d.fillStyle="#c4cfc8",d.beginPath(),d.ellipse(w-C*.25,T-C*.2,C*.38,C*.22,0,0,Math.PI*2),d.fill()}d.globalAlpha=1;for(let _=0;_<420;_++){const w=g()*2048,T=g()*2048,C=8+g()*34,b=g()*Math.PI*2;d.strokeStyle=g()>.3?"rgba(32,24,16,0.5)":"rgba(92,74,50,0.48)",d.lineWidth=.7+g()*1.8,d.lineCap="round",d.beginPath(),d.moveTo(w,T);const S=w+Math.cos(b)*C*.55+(g()-.5)*6,A=T+Math.sin(b)*C*.55+(g()-.5)*6;d.quadraticCurveTo(S,A,w+Math.cos(b)*C,T+Math.sin(b)*C),d.stroke()}for(let _=0;_<6e3;_++){const w=g()*2048,T=g()*2048,C=2+g()*6,b=(g()-.5)*4;d.strokeStyle=g()>.5?"rgba(104,132,82,0.32)":"rgba(38,64,44,0.42)",d.lineWidth=.7+g()*.5,d.beginPath(),d.moveTo(w,T),d.lineTo(w+b,T-C),d.stroke()}const M=new Tn(u);return M.colorSpace=Le,M.anisotropy=8,M}buildTerrain(){const n=new Be(240,240,150,150);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let r=0;r<i.count;r++){const a=i.getX(r),l=i.getZ(r);i.setY(r,this.terrainHeight(a,l))}n.computeVertexNormals();const s=new st({map:this.makeGroundTexture(),roughness:1,metalness:.02});M1(s,52),this.terrain=new tt(n,s),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildSky(){this.scene.add(this.skyGroup),this.skyMat=new Se({side:qe,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new bt(133135)},horizonColor:{value:new bt(928305)},uAccent:{value:new bt(10471167)},uMoonDir:{value:new D(40,65,-126).normalize()},uTime:{value:0}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 uAccent;
        uniform vec3 uMoonDir;
        uniform float uTime;
        varying vec3 vWorld;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float s = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            s += a * vnoise(p);
            p = p * 2.03 + vec2(17.1, 9.2);
            a *= 0.5;
          }
          return s;
        }

        void main() {
          vec3 dir = normalize(vWorld);
          float h = dir.y;
          float t = smoothstep(-0.07, 0.62, h);
          vec3 col = mix(horizonColor, topColor, t);
          // soft band near the horizon
          float glowBand = exp(-pow(max(h + 0.02, 0.0) * 7.0, 2.0));
          col += horizonColor * glowBand * 0.32;

          if (h > -0.02) {
            vec3 moonDir = normalize(uMoonDir);
            float md = max(dot(dir, moonDir), 0.0);
            vec2 pp = dir.xz / max(dir.y + 0.24, 0.09);
            // Slow drifting cloud deck lit from behind by the moon.
            float n = fbm(pp * 0.62 + vec2(uTime * 0.007, uTime * 0.0025));
            float n2 = fbm(pp * 1.75 - vec2(uTime * 0.011, 0.0) + 4.7);
            float cloud = smoothstep(0.42, 0.8, n * 0.74 + n2 * 0.36);
            cloud *= smoothstep(-0.02, 0.22, h) * (1.0 - 0.55 * smoothstep(0.62, 1.0, h));
            vec3 cloudCol = mix(horizonColor * 1.35, uAccent, 0.32) + vec3(0.04, 0.052, 0.07) * n;
            cloudCol += vec3(0.34, 0.41, 0.5) * pow(md, 7.0) * (0.3 + n * 0.95);
            col = mix(col, cloudCol, cloud * 0.5);

            // Faint tilted galactic band with dust lanes.
            vec3 bandN = normalize(vec3(0.44, 0.3, 0.85));
            float bd = abs(dot(dir, bandN));
            float milky = exp(-bd * 5.6) * smoothstep(0.0, 0.32, h);
            milky *= 0.4 + 0.6 * fbm(dir.xz * 4.2 + 3.0 + vec2(uTime * 0.002, 0.0));
            col += vec3(0.075, 0.09, 0.13) * milky * (1.0 - cloud * 0.7);

            // Atmospheric moon glow.
            col += uAccent * pow(md, 24.0) * 0.05;
            col += vec3(0.16, 0.22, 0.3) * pow(md, 180.0) * 0.22 * (1.0 - cloud * 0.5);
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `});const t=new tt(new Re(190,32,18),this.skyMat);t.renderOrder=-20,this.skyGroup.add(t);const e=560,n=Kt(5519),i=new Float32Array(e*3);for(let d=0;d<e;d++){const f=n()*Math.PI*2,v=.08+Math.pow(n(),.7)*.92,g=Math.sqrt(Math.max(0,1-v*v)),m=168+n()*12;i[d*3]=Math.cos(f)*g*m,i[d*3+1]=v*m,i[d*3+2]=Math.sin(f)*g*m}const s=new fe;s.setAttribute("position",new ve(i,3)),this.starsMat=new Xi({color:13821951,size:1.35,map:Jn(),transparent:!0,opacity:.72,depthWrite:!1,blending:ke,fog:!1,sizeAttenuation:!0,toneMapped:!1}),this.stars=new Hi(s,this.starsMat),this.skyGroup.add(this.stars);const r=76,a=new Float32Array(r*3),l=new Float32Array(r*3),c=Kt(9917),h=[[.82,.9,1],[.95,.97,1],[1,.9,.76],[.74,.84,1],[.9,.86,1]];for(let d=0;d<r;d++){const f=c()*Math.PI*2,v=.12+Math.pow(c(),.62)*.88,g=Math.sqrt(Math.max(0,1-v*v)),m=156+c()*16;a[d*3]=Math.cos(f)*g*m,a[d*3+1]=v*m,a[d*3+2]=Math.sin(f)*g*m;const p=h[Math.floor(c()*h.length)],x=.6+c()*.4;l[d*3]=p[0]*x,l[d*3+1]=p[1]*x,l[d*3+2]=p[2]*x}const u=new fe;u.setAttribute("position",new ve(a,3)),u.setAttribute("color",new ve(l,3)),this.brightStars=new Hi(u,new Xi({map:Jn(),size:2.35,transparent:!0,opacity:.9,depthWrite:!1,blending:ke,fog:!1,sizeAttenuation:!0,toneMapped:!1,vertexColors:!0})),this.skyGroup.add(this.brightStars),this.moon=new tt(new Re(5.1,40,28),new Ye({map:hv(),color:14675711,fog:!1,toneMapped:!1})),this.moon.position.set(40,65,-126),this.moon.rotation.y=1.1,this.moon.rotation.z=.22,this.skyGroup.add(this.moon),this.moonHalo=new Wi(new xi({map:Jn(),color:10471167,transparent:!0,opacity:.3,blending:ke,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.moonHalo.scale.set(26,26,1),this.moonHalo.position.copy(this.moon.position),this.skyGroup.add(this.moonHalo),this.moonHaloWide=new Wi(new xi({map:Jn(),color:8366298,transparent:!0,opacity:.1,blending:ke,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.moonHaloWide.scale.set(76,76,1),this.moonHaloWide.position.copy(this.moon.position),this.skyGroup.add(this.moonHaloWide),this.meteorMat=new xi({map:uv(),color:14478591,transparent:!0,opacity:0,blending:ke,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}),this.meteor=new Wi(this.meteorMat),this.meteor.scale.set(26,2.4,1),this.meteor.visible=!1,this.meteor.renderOrder=-6,this.skyGroup.add(this.meteor),this.hemi=new of(6989252,1384730,.4),this.scene.add(this.hemi),this.sun=new hf(10996975,.62),this.sun.position.set(-32,48,-52),this.sun.target.position.set(0,0,0),this.scene.add(this.sun),this.scene.add(this.sun.target),this.ambient=new uf(2767436,.13),this.scene.add(this.ambient),this.scene.fog=new bl(266262,.028),this.scene.background=new bt(266262)}setNightEnvironment(t){const e=da[Math.min(t-1,da.length-1)];this.theme=e,this.skyMat.uniforms.topColor.value.setHex(e.skyTop),this.skyMat.uniforms.horizonColor.value.setHex(e.skyHorizon);const n=this.scene.fog;n.color.setHex(e.fog),n.density=this.relayActive?.012:e.fogDensity,this.scene.background.setHex(e.fog),this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.ambient.intensity=e.ambient,this.ambient.color.setHex(2636364),this.moon.material.color.setHex(e.moonColor),this.starsMat.opacity=e.starOpacity,this.brightStars.material.opacity=Math.min(1,e.starOpacity+.16),this.moonHalo.material.color.setHex(e.moonColor),this.skyMat.uniforms.uAccent.value.setHex(e.moonColor).lerp(new bt(e.skyHorizon),.3);const s=new bt(e.skyHorizon).lerp(new bt(5533820),.4);for(const r of this.fogWisps)r.sprite.material.color.copy(s)}treeSpotAllowed(t,e,n=-1){const i=Math.hypot(t,e);if(i<17||i>91)return!1;for(const s of this.features)if(Me(t,e,s.x,s.z)<s.clearR+3.5)return!1;if(this.distanceToPaths(t,e)<5)return!1;for(let s=0;s<this.trees.length;s++){if(s===n)continue;const r=this.trees[s];if(Me(t,e,r.x,r.z)<2.7)return!1}for(const s of this.envObstacles)if(Me(t,e,s.x,s.z)<s.r+2.2)return!1;return!0}buildForest(){const t=Kt(7731),e=520;let n=0;for(;this.trees.length<e&&n<12e3;){n++;let L;t()<.36?L=92+t()*24:L=9+Math.sqrt(t())*102;const U=t()*Math.PI*2,F=Math.cos(U)*L,z=Math.sin(U)*L;if(Math.abs(F)>132||Math.abs(z)>132)continue;let B=!0;for(const ut of this.features)if(Me(F,z,ut.x,ut.z)<ut.clearR+(L>92?-3:1.2)){B=!1;break}if(!B||L<92&&this.distanceToPaths(F,z)<4.4||L>=92&&this.distanceToPaths(F,z)<2.2)continue;const N=t()<.06&&L<88,Y=.8+t()*.65,J=(N?4.6:5.6)+t()*(N?2.2:4.8);this.trees.push({x:F,z,ox:F,oz:z,radius:.34*Y+.12,height:J,width:Y,rot:t()*Math.PI*2,kind:N?1:0,phase:t()*Math.PI*2})}const i=this.trees.length,s=new se(.22,.46,1,10,3);Ai(s,.035,2.4,71,!0);const r=new st({color:16777215,roughness:.96});jt(r,"bark"),In(r,{amount:.022,heightMin:0,heightMax:.5,frequency:1.15}),this.trunkMesh=new Xe(s,r,i),this.trunkMesh.castShadow=!0,this.trunkMesh.receiveShadow=!1,this.trunkMesh.instanceMatrix.setUsage($l),this.scene.add(this.trunkMesh);const a=new st({color:16777215,roughness:.9,side:de,vertexColors:!0});jt(a,"leaf"),In(a,{amount:.055,heightMin:-.5,heightMax:.5,frequency:1.5}),ln(a,{color:5617810,strength:.58,power:2.2});const l=w1(17);for(let L=0;L<5;L++){const U=new Xe(l,a,i);U.castShadow=!0,U.receiveShadow=!1,U.instanceMatrix.setUsage($l),this.foliageMeshes.push(U),this.scene.add(U)}const c=Kt(991);for(let L=0;L<i;L++){this.trees[L];const U=c();this.treeColor.setHSL(.075+U*.04,.22+c()*.12,.115+c()*.055),this.trunkMesh.setColorAt(L,this.treeColor);for(let F=0;F<5;F++){const z=.335+c()*.075,B=.28+c()*.18,N=.08+F*.018+c()*.05;this.treeColor.setHSL(z,B,N),this.foliageMeshes[F].setColorAt(L,this.treeColor)}this.setTreeInstance(L)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.trunkMesh.instanceColor&&(this.trunkMesh.instanceColor.needsUpdate=!0),this.foliageMeshes.forEach(L=>{L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0)});const h=S1(303),u=new st({color:16777215,roughness:.95,flatShading:!0});jt(u,"leaf"),In(u,{amount:.05,heightMin:.05,heightMax:.95,frequency:1.7}),ln(u,{color:5816210,strength:.42,power:2.3});const d=380,f=new Xe(h,u,d);f.receiveShadow=!0;let v=0,g=0;const m=Kt(312);for(;v<d&&g<6500;){g++;const L=12+Math.sqrt(m())*88,U=m()*Math.PI*2,F=Math.cos(U)*L,z=Math.sin(U)*L;if(this.insideClearing(F,z,-.5)||this.distanceToPaths(F,z)<2.8)continue;const B=this.terrainHeight(F,z),N=.5+m()*.85;this.dummy.position.set(F,B-.05*N,z),this.dummy.rotation.set(0,m()*6.28,0),this.dummy.scale.set(N*(.95+m()*.5),N*(.8+m()*.35),N*(.95+m()*.5)),this.dummy.updateMatrix(),f.setMatrixAt(v,this.dummy.matrix),this.treeColor.setHSL(.32+m()*.08,.3+m()*.15,.09+m()*.055),f.setColorAt(v,this.treeColor),v++}f.count=v,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f);const p=lu(404,11,.58),x=new st({color:16777215,roughness:.94,side:de});jt(x,"leaf"),In(x,{amount:.12,heightMin:.02,heightMax:.6,frequency:2}),ln(x,{color:4892792,strength:.3,power:2.2});const y=4600,M=new Xe(p,x,y);M.receiveShadow=!0;let _=0;g=0;const w=Kt(818);for(;_<y&&g<24e3;){g++;const L=w()<.76?3+Math.sqrt(w())*54:54+Math.sqrt(w())*40,U=w()*Math.PI*2,F=Math.cos(U)*L,z=Math.sin(U)*L;if(this.insideClearing(F,z,-4.5)&&w()<.52||this.distanceToPaths(F,z)<1.5&&w()<.82)continue;const B=this.terrainHeight(F,z),N=.58+w()*.6;this.dummy.position.set(F,B-.01,z),this.dummy.rotation.set(0,w()*6.28,0),this.dummy.scale.set(N*(.95+w()*.3),N*(.8+w()*.5),N*(.95+w()*.3)),this.dummy.updateMatrix(),M.setMatrixAt(_,this.dummy.matrix),this.treeColor.setHSL(.285+w()*.09,.32+w()*.17,.11+w()*.075),M.setColorAt(_,this.treeColor),_++}M.count=_,M.instanceColor&&(M.instanceColor.needsUpdate=!0),this.scene.add(M);const T=new _i(.6,0),C=new st({color:16777215,roughness:.95,flatShading:!0});jt(C,"rock");const b=48,S=new Xe(T,C,b);S.castShadow=!0,S.receiveShadow=!0;let A=0;g=0;const P=Kt(2323);for(;A<b&&g<1300;){g++;const L=14+Math.sqrt(P())*74,U=P()*Math.PI*2,F=Math.cos(U)*L,z=Math.sin(U)*L;if(this.insideClearing(F,z,0)||this.distanceToPaths(F,z)<3)continue;const B=.5+P()*1.6;this.dummy.position.set(F,this.terrainHeight(F,z)+B*.18,z),this.dummy.rotation.set(P()*2,P()*6.28,P()*2),this.dummy.scale.set(B,B*(.45+P()*.4),B*(.7+P()*.5)),this.dummy.updateMatrix(),S.setMatrixAt(A,this.dummy.matrix);const N=.17+P()*.1;this.treeColor.setRGB(N*.92,N*1.02,N*1.05),S.setColorAt(A,this.treeColor),A++}S.count=A,this.scene.add(S)}setTreeInstance(t){const e=this.trees[t],n=this.terrainHeight(e.x,e.z);this.dummy.rotation.set(0,e.rot,0),this.dummy.position.set(e.x,n+e.height/2,e.z),this.dummy.scale.set(e.width,e.height,e.width),this.dummy.updateMatrix(),this.trunkMesh.setMatrixAt(t,this.dummy.matrix);const i=[{cy:.43,h:.35,r:2.38},{cy:.57,h:.33,r:2.08},{cy:.7,h:.31,r:1.7},{cy:.815,h:.28,r:1.3},{cy:.915,h:.26,r:.9}];for(let s=0;s<5;s++){const r=i[s];e.kind===1?(this.dummy.position.set(e.x,-100,e.z),this.dummy.scale.set(1e-4,1e-4,1e-4)):(this.dummy.position.set(e.x,n+e.height*r.cy,e.z),this.dummy.rotation.set(0,e.rot+s*.5,0),this.dummy.scale.set(r.r*e.width,e.height*r.h,r.r*e.width)),this.dummy.updateMatrix(),this.foliageMeshes[s].setMatrixAt(t,this.dummy.matrix)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.foliageMeshes.forEach(s=>s.instanceMatrix.needsUpdate=!0)}shiftTrees(t){if(t<2)return 0;const e=Kt(t*811+53),n=[];for(let r=0;r<this.trees.length;r++){const a=this.trees[r],l=Math.hypot(a.x,a.z);l>20&&l<88&&n.push(r)}for(let r=n.length-1;r>0;r--){const a=Math.floor(e()*(r+1));[n[r],n[a]]=[n[a],n[r]]}const i=Math.min(26,8+t*4);let s=0;for(const r of n){if(s>=i)break;const a=this.trees[r],l=e()*Math.PI*2,c=2.4+e()*4.2,h=a.x+Math.cos(l)*c,u=a.z+Math.sin(l)*c;if(!this.treeSpotAllowed(h,u,r))continue;let d=!1;for(const f of this.nodes)if(f.active&&Me(h,u,f.x,f.z)<2.4){d=!0;break}d||(a.x=h,a.z=u,this.setTreeInstance(r),s++)}return s}buildLandmarks(){const t=this.featureHeight("ranger"),e=this.featureHeight("tower"),n=this.featureHeight("echo"),i=this.featureHeight("bunker"),s=Fi;this.ranger=ov(this.scene,s.ranger.x,t,s.ranger.z),this.tower=rv(this.scene,s.tower.x,e,s.tower.z),this.echo=av(this.scene,s.echo.x,n,s.echo.z),this.bunker=lv(this.scene,s.bunker.x,i,s.bunker.z),this.relay=cv(this.scene),this.notePositions.ranger_note=this.ranger.notePos.clone(),this.notePositions.tower_tape=this.tower.notePos.clone(),this.notePositions.echo_note=this.echo.notePos.clone();for(const r of this.ranger.colliders)this.staticColliders.push({box:r,active:()=>this.ranger.group.visible});for(const r of this.tower.colliders)this.staticColliders.push({box:r,active:()=>this.tower.group.visible});for(const r of this.echo.colliders)this.staticColliders.push({box:r,active:()=>this.echo.group.visible});for(const r of this.bunker.colliders)this.staticColliders.push({box:r,active:()=>this.bunker.group.visible});for(const r of this.relay.colliders)this.staticColliders.push({box:r,active:()=>this.relayActive})}buildCores(){const t=["alpha","beta","gamma"],e={alpha:this.ranger.corePos.clone(),beta:this.tower.corePos.clone(),gamma:this.echo.corePos.clone()},n=new st({color:16766619,emissive:16747060,emissiveIntensity:2.9,roughness:.16,metalness:.22,transparent:!0,opacity:.96}),i=new Ye({color:16774102,toneMapped:!1}),s=new st({color:12572889,emissive:5425112,emissiveIntensity:1.8,roughness:.3,metalness:.6}),r={};for(const a of t){const l=e[a],c=new ne;c.position.copy(l),c.visible=!1,this.scene.add(c);const h=new tt(new Si(.29,0),n);h.scale.y=1.55,c.add(h);const u=new tt(new Si(.13,0),i);u.scale.y=1.5,c.add(u);const d=new tt(new je(.48,.026,6,30),s);d.rotation.x=1.1,c.add(d);const f=new tt(new je(.62,.018,6,32),s);f.rotation.x=-.6,f.rotation.y=.8,c.add(f);const v=Dn(16756062,.55,3.4);c.add(v);const g=new Ue(16752715,46,12,1.75);c.add(g),r[a]={id:a,group:c,base:l,crystal:h,rings:[d,f],light:g,halo:v}}this.cores=r}setCoreVisible(t,e){this.cores[t].group.visible=e}getNotePosition(t){return this.notePositions[t]}setRelayActive(t){this.relayActive=t,this.relay.group.visible=t,this.bunker.group.visible=!t&&this.currentNight>=3;const e=this.scene.fog;e.density=t?.011:this.theme.fogDensity,this.hemi.intensity=t?.06:this.theme.hemiIntensity,this.sun.intensity=t?.08:this.theme.sunIntensity,this.ambient.intensity=t?.04:this.theme.ambient,this.moon.visible=!t,this.moonHalo.visible=!t,this.moonHaloWide.visible=!t,this.stars.visible=!t,this.brightStars.visible=!t,t&&(this.meteor.visible=!1);for(const n of this.fogWisps)n.sprite.visible=!t;this.coreSocketsOn=t?3:0,this.refreshRelaySockets()}refreshRelaySockets(){this.relay.sockets.forEach((t,e)=>{const n=t;n.material=e<this.coreSocketsOn?this.relay.socketOnMat:qt.glowSoft})}addStartDecor(){const t=new ne;this.scene.add(t);const e=0,n=-2.4,i=this.terrainHeight(e,n);for(let B=0;B<8;B++){const N=B/8*Math.PI*2,Y=new tt(new _i(.2+B%2*.05,0),qt.stone);Y.position.set(e+Math.cos(N)*.64,i+.12,n+Math.sin(N)*.64),Y.rotation.set(B,B*1.7,B*.3),Y.castShadow=!0,t.add(Y)}const s=new tt(new se(.46,.52,.05,12),qt.stoneDark);s.position.set(e,i+.04,n),t.add(s);const r=new tt(new re(.9,.7,.7),qt.woodDark),a=this.terrainHeight(2.5,3.1);r.position.set(2.5,a+.35,3.1),r.rotation.y=.4,r.castShadow=!0,r.receiveShadow=!0,t.add(r);const l=new tt(new re(.98,.08,.78),qt.wood);l.position.set(2.5,a+.72,3.1),l.rotation.y=.4,t.add(l);const c=new tt(new Be(1.4,1),new st({color:4083525,roughness:1,side:de}));c.rotation.x=-Math.PI/2,c.rotation.z=.5,c.position.set(-2,this.terrainHeight(-2,3.7)+.04,3.7),t.add(c);const h=this.terrainHeight(-4,-6.2),u=new tt(new se(.06,.08,1.8,6),qt.woodDark);u.position.set(-4,h+.85,-6.2),u.rotation.z=.14,u.castShadow=!0,t.add(u);const d=new tt(new re(1.1,.34,.07),qt.wood);d.position.set(-3.65,h+1.5,-6.2),d.rotation.z=-.16,d.rotation.y=.3,t.add(d);const f=new st({color:6054733,roughness:.96,side:de});jt(f,"fabric",2);const v=new st({color:3554349,roughness:.97,side:de});jt(v,"fabric",2);const g=new st({color:4863526,roughness:.72});jt(g,"fabric",2);const m=new st({color:4017210,roughness:.95});jt(m,"fabric",2);const p=new st({color:9142376,roughness:.92}),x=(B,N,Y,J,ut,Tt=6)=>{const _t=new D(...N),Rt=new D(...Y),St=Rt.clone().sub(_t),$=St.length(),Q=new tt(new se(J,J,$,Tt),ut);return Q.position.copy(_t).add(Rt).multiplyScalar(.5),Q.quaternion.setFromUnitVectors(new D(0,1,0),St.normalize()),Q.castShadow=!0,B.add(Q),Q},y=(B,N,Y,J,ut,Tt,_t=0,Rt=0,St=0)=>{const $=new tt(N,Y);return $.position.set(J,ut,Tt),$.rotation.set(_t,Rt,St),$.castShadow=!0,$.receiveShadow=!0,B.add($),$},M=-5.6,_=3.2,w=new ne;w.position.set(M,this.terrainHeight(M,_)+.02,_),w.rotation.y=2.36,t.add(w);const T=.951;y(w,new re(1.86,.045,2.5),f,.525,.785,0,0,0,-T),y(w,new re(1.86,.045,2.5),f,-.525,.785,0,0,0,T),y(w,new re(.16,.07,2.56),v,0,1.545,0,0,0,0),y(w,new re(.09,.02,2.46),v,.99,.085,0,0,0,-T),y(w,new re(.09,.02,2.46),v,-.99,.085,0,0,0,T),y(w,new se(.038,.044,2.9,7),qt.woodDark,0,1.55,0,Math.PI/2,0,0);for(const B of[-1.18,1.18])x(w,[-.66,.02,B],[.03,1.72,B],.032,qt.woodDark,6),x(w,[.66,.02,B],[-.03,1.72,B],.032,qt.woodDark,6),x(w,[0,1.5,B*1.07],[0,1.5,B*1.62],.034,qt.woodDark,6);for(const B of[-1,1])for(const N of[-1,1])x(w,[0,1.5,N*1.3],[B*1.55,.03,N*2],.009,p,4),y(w,new rn(.035,.22,5),qt.woodDark,B*1.55,.08,N*2,B*.25,0,-.25*B);y(w,new Be(1.8,2.15),v,0,.74,-1.17,0,0,0),y(w,new se(.075,.075,1.55,8),f,0,1.34,1.3,0,0,Math.PI/2),y(w,new se(.16,.16,1.2,12),new st({color:7298371,roughness:.95}),.3,.19,-.3,0,0,Math.PI/2),y(w,new je(.166,.018,6,14),g,.02,.19,-.3,0,Math.PI/2,0),y(w,new je(.166,.018,6,14),g,.58,.19,-.3,0,Math.PI/2,0),y(w,new re(.95,.09,1.05),v,-.12,.09,-.18,0,.12,0);const C=Dn(16758890,.26,1.5);C.position.set(0,.82,-.35),w.add(C);const b=-2.95,S=4.95,A=new ne;A.position.set(b,this.terrainHeight(b,S),S),A.rotation.y=.32,t.add(A);const P=new se(.085,.092,.76,10),L=[[4,.1],[3,.255],[2,.41]];for(const[B,N]of L)for(let Y=0;Y<B;Y++){const J=(Y-(B-1)/2)*.19;y(A,P,(Y+Math.round(N*10))%2===0?qt.wood:qt.woodDark,0,N,J,0,Y%2?.06:-.05,Math.PI/2)}y(A,P,qt.woodDark,.45,.09,.38,.1,.55,Math.PI/2),y(A,P,qt.wood,-.35,.09,.42,-.05,.8,Math.PI/2),y(A,new se(.24,.27,.36,14),qt.woodDark,.72,.18,-.12),x(A,[.72,.34,-.12],[.9,.72,.06],.022,qt.wood),y(A,new re(.2,.13,.035),qt.metal??qt.woodDark,.72,.36,-.08,0,.4,.5);for(const[B,N,Y]of[[1.35,-.8,.9],[-1.4,-.72,-.7]]){const J=this.terrainHeight(B,N);y(t,new se(.27,.3,.42,14),qt.wood,B,J+.21,N,0,Y,0),y(t,new se(.255,.255,.025,14),v,B,J+.432,N,0,Y,0)}const U=-3.85,F=2.35,z=new ne;z.position.set(U,this.terrainHeight(U,F)+.28,F),z.rotation.set(-.13,.62,.05),t.add(z),y(z,new re(.44,.52,.26),m,0,0,0),y(z,new re(.46,.2,.29),m,0,.19,.005),y(z,new re(.34,.2,.1),v,0,-.1,.15);for(const B of[-1,1])y(z,new re(.055,.5,.02),g,B*.12,-.02,.145),y(z,new re(.05,.02,.26),g,B*.13,.27,0);y(z,new je(.09,.018,6,12,Math.PI),g,0,.34,0,0,0,0),y(z,new se(.055,.055,.3,10),qt.metal??qt.woodDark,.27,.05,.02,0,0,.2),this.staticColliders.push({box:{minX:M-1.55,maxX:M+1.55,minZ:_-1.6,maxZ:_+1.6},active:()=>!0}),this.staticColliders.push({box:{minX:b-.62,maxX:b+1.1,minZ:S-.58,maxZ:S+.62},active:()=>!0})}resourceColors={wood:14727040,stone:12641008,fiber:11005354,ember:16756822,ration:16769418};nodeVisual(t){const e=new ne;if(t==="wood"){const n=new se(.08,.09,.95,6),i=new st({color:6046513,roughness:.95}),s=new st({color:4600357,roughness:.95}),r=new tt(n,i);r.rotation.set(Math.PI/2,0,.5),r.position.set(0,.1,0);const a=new tt(n,s);a.rotation.set(0,.6,Math.PI/2),a.position.set(.05,.2,.05);const l=new tt(n,i);l.scale.set(.85,.85,.85),l.rotation.set(1.2,.2,Math.PI/2),l.position.set(-.03,.28,-.02),[r,a,l].forEach(h=>{h.castShadow=!0,h.receiveShadow=!0,e.add(h)});const c=new st({color:8623469,roughness:1,side:de});for(let h=0;h<2;h++){const u=new tt(new Fs(.16,5),c);u.rotation.x=-Math.PI/2+.4,u.position.set(.35-h*.5,.18,.25+h*.1),e.add(u)}}else if(t==="stone"){const n=new st({color:8029320,roughness:.95,flatShading:!0}),i=new st({color:5594723,roughness:.95,flatShading:!0});[[.28,.22,.24,.2],[-.22,.16,.2,-.03],[.02,.46,.16,.18],[.3,.1,-.25,.1]].forEach(([r,a,l,c],h)=>{const u=new tt(new _i(c+.08,0),h%2?i:n);u.position.set(r,a,l),u.rotation.set(h*.9,h*1.4,h*.6),u.castShadow=!0,e.add(u)})}else if(t==="fiber"){const n=new st({color:11128729,emissive:4022864,emissiveIntensity:.55,roughness:.85});for(let s=0;s<7;s++){const r=s/7*Math.PI*2+.3,a=.22+s%3*.12,l=new tt(new rn(.05,.62+s%2*.2,4),n);l.position.set(Math.cos(r)*.2,.28,Math.sin(r)*.2),l.rotation.set(Math.sin(r)*a,r,-Math.cos(r)*a),l.castShadow=!0,e.add(l)}const i=new tt(new Re(.09,6,5),qt.paper);i.position.set(.04,.58,.02),e.add(i)}else if(t==="ember"){const n=new st({color:14075301,emissive:7232576,emissiveIntensity:.35,roughness:.85}),i=new st({color:16761709,emissive:16747574,emissiveIntensity:2.3,roughness:.5});[[0,.3,0,.2,.5],[.24,.2,.1,.14,.34],[-.2,.2,-.1,.15,.36],[.04,.16,-.24,.11,.28]].forEach(([a,l,c,h,u],d)=>{const f=new tt(new se(.04,.055,u,6),n);f.position.set(a,l,c),f.rotation.z=(d-1.5)*.08,e.add(f);const v=new tt(new Re(h,10,6,0,Math.PI*2,0,Math.PI/2),i);v.position.set(a+(d-1.5)*.02,l+u/2-.02,c),v.scale.y=.72,e.add(v)});const r=Dn(16752456,.34,1.7);r.position.set(0,.42,0),e.add(r)}else if(t==="ration"){const n=new st({color:3819325,roughness:.8,metalness:.2}),i=new tt(new re(.78,.48,.58),n);i.position.y=.25,i.castShadow=!0,e.add(i);const s=new tt(new re(.84,.08,.64),new st({color:5991e3,roughness:.8}));s.position.y=.52,e.add(s);const r=new tt(new re(.3,.06,.04),qt.cyan);r.position.set(0,.4,.31),e.add(r);const a=new tt(new re(.3,.06,.04),qt.glow);a.position.set(0,.26,.31),e.add(a);const l=Dn(16767116,.26,1.5);l.position.y=.45,e.add(l)}return e}addNode(t,e,n,i,s,r){if(Math.hypot(e,n)>Ko-4||this.nodes.some(g=>Me(g.x,g.z,e,n)<1.75))return null;for(const g of this.trees)if(Me(g.x,g.z,e,n)<g.radius+1.25)return null;for(const g of this.features)if(g.key!=="camp"&&Me(e,n,g.x,g.z)<g.clearR-3.2)return null;const a=this.terrainHeight(e,n),l=this.nodeVisual(t);l.position.set(e,a,n);const c=this.nodes.length;l.rotation.y=c*1.37%(Math.PI*2);const h=this.resourceColors[t],u=new Ye({color:h,transparent:!0,opacity:0,blending:ke,depthWrite:!1,toneMapped:!1}),d=new tt(new se(.045,.02,5.5,6,1,!0),u);d.position.y=2.75,d.visible=!1,l.add(d);const f=Dn(13629439,0,2.3);f.material.depthTest=!1,f.position.set(0,.45,0),l.add(f),this.scene.add(l);const v={id:c,type:t,x:e,z:n,amount:i,group:l,beam:d,beamMat:u,focus:f,active:!0,pulseUntil:-1,phase:c*1.71%6.28,procedural:s,movable:r};return this.nodes.push(v),v}buildResources(){const t=[["wood",2.9,-4.4,3],["wood",-4.2,-3.6,3],["wood",3.4,1.1,3],["stone",-4.6,2.4,2],["stone",4.8,4,2],["fiber",2.3,5.1,2],["fiber",-3.3,5.4,2],["ember",-5.7,-1.4,1],["ember",5.6,-2.2,1]];for(const[s,r,a,l]of t){const c=this.addNode(s,r,a,l,!1,!1);c&&(c.movable=!1)}const e=Kt(60417),n=[{type:"wood",count:20,minR:8,maxR:58},{type:"stone",count:15,minR:9,maxR:62},{type:"fiber",count:15,minR:8,maxR:58},{type:"ember",count:17,minR:10,maxR:68}];for(const s of n){let r=0,a=0;for(;r<s.count&&a<500;){a++;const l=s.minR+Math.sqrt(e())*(s.maxR-s.minR),c=e()*Math.PI*2,h=Math.cos(c)*l,u=Math.sin(c)*l,d=this.nodes.length;this.addNode(s.type,h,u,a1[s.type],!0,!0)&&this.nodes.length>d&&r++}}const i=[["fiber",11.5,-39.5,2],["ember",4.2,-37.6,1],["wood",15.6,-38.2,3],["stone",49.5,-14,2],["fiber",50.5,-4,2],["ember",49,-5,1],["wood",-48,-12,3],["ember",-47,-22.8,1],["fiber",-49.2,-24,2],["wood",30.5,-34,3],["stone",42,-33.5,2]];for(const[s,r,a,l]of i){const c=this.addNode(s,r,a,l,!1,!1);c&&(c.movable=!1)}this.addNode("ration",11.7,-42.2,2,!1,!1),this.addNode("ration",50.2,-12,2,!1,!1),this.addNode("ration",-52.9,-14.8,2,!1,!1)}scatterNodes(t){if(t<2)return;const e=Kt(t*313+7);for(const n of this.nodes)if(!(!n.movable||n.type!=="ember"&&n.type!=="fiber"||n.id%3!==0))for(let i=0;i<8;i++){const s=9+Math.sqrt(e())*56,r=e()*Math.PI*2,a=Math.cos(r)*s,l=Math.sin(r)*s;if(!this.insideClearing(a,l,-1)&&!this.trees.some(c=>Me(c.x,c.z,a,l)<c.radius+1.8)&&!this.nodes.some(c=>c!==n&&Me(c.x,c.z,a,l)<2)){n.x=a,n.z=l,n.group.position.set(a,this.terrainHeight(a,l),l);break}}}collectNode(t){t.active=!1,t.pulseUntil=-1,t.group.visible=!1,this.focusedNode===t&&(this.focusedNode=null,t.focus.material.opacity=0)}resetResources(){this.setFocusedNode(null);for(const t of this.nodes)t.active=!0,t.group.visible=!0,t.pulseUntil=-1,t.beam.visible=!1,t.beamMat.opacity=0,t.focus.material.opacity=0}setFocusedNode(t){this.focusedNode!==t&&(this.focusedNode&&(this.focusedNode.focus.material.opacity=0),this.focusedNode=t,t&&t.active&&(t.focus.material.opacity=.55))}triggerPulse(t,e,n){const i=36+e;this.pulseStarted=n,this.pulseRadius=i,this.pulseWave.visible=!0,this.pulseWave.position.set(t.x,this.terrainHeight(t.x,t.z)+.16,t.z);let s=0;for(const a of this.nodes){if(!a.active)continue;Me(t.x,t.z,a.x,a.z)<=i&&(a.pulseUntil=n+9,a.beam.visible=!0,s++)}const r=this.repelHollows(t,Math.min(i,26),n);return{revealed:s,repelled:r,radius:i}}footprintHalf(t,e){const n=eh(t);return Math.abs(Math.sin(e))>.7?{hw:n.d/2,hd:n.w/2}:{hw:n.w/2,hd:n.d/2}}placementY(t,e,n){const i=this.terrainHeight(e,n);if(t==="wall"||t==="door"){const s=this.placedBuilds.some(r=>r.data.type==="floor"&&Math.abs(r.data.x-e)<=2.1&&Math.abs(r.data.z-n)<=2.1);return i+(s?.16:0)}if(t==="roof"){const s=this.placedBuilds.some(r=>r.data.type==="floor"&&Math.abs(r.data.x-e)<=2.1&&Math.abs(r.data.z-n)<=2.1);return i+(s?2.88:2.72)}return i}canPlaceAt(t,e,n,i,s,r){if(this.relayActive)return"Cannot build down here.";if(Math.hypot(e,n)>Ko-5)return"The forest will not hold it.";if(Me(e,n,s,r)<1.5)return"Step back to place it.";const{hw:a,hd:l}=this.footprintHalf(t,i),c=t==="roof"||t==="floor"?0:.18;for(const u of this.features){if(u.key==="camp")continue;if(Me(e,n,u.x,u.z)<9.2)return"The landmark memory is too strong here."}const h=[{x:2.5,z:3.1,r:.95},{x:0,z:-2.4,r:1.05},{x:-4,z:-6.2,r:.65}];for(const u of h)if(Me(e,n,u.x,u.z)<u.r+Math.max(a,l)*.85)return"The old campsite clutter is in the way.";for(const u of this.trees){const d=Math.abs(e-u.x),f=Math.abs(n-u.z);if(d<a+u.radius+.15&&f<l+u.radius+.15)return"A tree is in the way."}for(const u of this.envObstacles){const d=u.r+Math.max(a,l)*.85+c;if(Math.hypot(e-u.x,n-u.z)<d)return"A rock or ancient root is in the way."}for(const u of this.staticColliders){if(!u.active())continue;const d=u.box;if(e+a+c>d.minX&&e-a-c<d.maxX&&n+l+c>d.minZ&&n-l-c<d.maxZ)return"Something is already here."}for(const u of this.placedBuilds)if(Me(e,n,u.data.x,u.data.z)<(t==="wall"||t==="door"||t==="roof"?1.15:1.2))return"Too close to another structure.";return null}setGhost(t){this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.ghostType=t,t&&(this.ghost=ha(t,"ghost"),this.ghost.visible=!0,this.scene.add(this.ghost))}positionGhost(t,e,n,i){this.ghost&&(this.ghost.position.set(t,e,n),this.ghost.rotation.y=i)}setGhostValid(t){this.ghost&&$1(this.ghost,t)}clearBuilds(){for(const t of this.placedBuilds)this.scene.remove(t.group);this.placedBuilds.length=0,this.fires.length=0,this.ghost=null,this.focusedNode=null}addBuild(t){const e=ha(t.type,"real");e.position.set(t.x,t.y,t.z),e.rotation.y=t.ry,this.scene.add(e);const n={data:t,group:e};this.placedBuilds.push(n);const i=(t.x*.37+t.z*.21+this.placedBuilds.length)%6.28;if(t.type==="campfire"){const s=new Ue(16751173,22,15,1.8);s.position.set(0,.95,0),e.add(s),n.light=s,n.fire={kind:"campfire",group:e,light:s,baseIntensity:22,safeRadius:9.2,warmRadius:8.6,strength:1,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="lantern"){const s=new Ue(16754775,14,9,1.85);s.position.set(.66,1.77,0),e.add(s);const r=Dn(16755550,.38,1.6);r.position.set(.66,1.77,0),e.add(r),n.light=s,n.fire={kind:"lantern",group:e,light:s,baseIntensity:14,safeRadius:0,warmRadius:5,strength:.4,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="ward"){const s=new Ue(5692658,24,14,1.75);s.position.set(0,2,0),e.add(s);const r=Dn(6284277,.26,3.2);r.position.set(0,2,0),e.add(r),n.light=s,n.fire={kind:"ward",group:e,light:s,baseIntensity:24,safeRadius:14,warmRadius:0,strength:.55,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="beacon"){const s=new Ue(5692658,18,11,1.8);s.position.set(0,3.2,0),e.add(s);const r=Dn(6546933,.32,2);r.position.set(0,3.25,0),e.add(r),n.light=s,n.fire={kind:"beacon",group:e,light:s,baseIntensity:18,safeRadius:0,warmRadius:0,strength:.2,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}if(eh(t.type).blocking){const{hw:s,hd:r}=this.footprintHalf(t.type,t.ry);n.collider={minX:t.x-s,maxX:t.x+s,minZ:t.z-r,maxZ:t.z+r}}return n}addEnvObstacle(t,e,n){this.envObstacles.push({x:t,z:e,r:n})}isEnvSpotFree(t,e,n,i=!1){if(Math.hypot(t,e)>Ko-6||this.distanceToPaths(t,e)<n+(i?1.5:2.2))return!1;for(const s of this.features)if(!(i&&s.key==="pond")&&Me(t,e,s.x,s.z)<s.clearR+n*.6+.4)return!1;for(const s of this.trees)if(Me(t,e,s.x,s.z)<s.radius+n+1)return!1;for(const s of this.envObstacles)if(Me(t,e,s.x,s.z)<s.r+n+.55)return!1;for(const s of this.staticColliders){if(!s.active())continue;const r=s.box;if(t>r.minX-n-1&&t<r.maxX+n+1&&e>r.minZ-n-1&&e<r.maxZ+n+1)return!1}for(const s of this.placedBuilds)if(Me(t,e,s.data.x,s.data.z)<n+2)return!1;for(const s of this.nodes)if(s.active&&Me(t,e,s.x,s.z)<n+1.6)return!1;return!0}getPondFloorY(){return this.pondFloorY}getFires(){return this.fires}isFlashlightOn(){return this.flashlightOn}getSafeStatus(t,e,n){if(n)return{safe:!0,safeRadius:99,fireLevel:.5,nearFire:!0};let i=!1,s=0,r=0,a=!1;for(const l of this.fires){const c=Me(t,e,l.x,l.z);if(l.safeRadius>0&&c<=l.safeRadius&&(i=!0,s=Math.max(s,l.safeRadius)),l.warmRadius>0&&c<l.warmRadius){l.kind==="campfire"&&(a=!0);const h=Nt((1-c/l.warmRadius)*l.strength,0,1);r=Math.max(r,h)}}return{safe:i,safeRadius:s,fireLevel:r,nearFire:a}}pushOutBox(t,e,n,i){if(t>i.minX-n&&t<i.maxX+n&&e>i.minZ-n&&e<i.maxZ+n){const s=t-(i.minX-n),r=i.maxX+n-t,a=e-(i.minZ-n),l=i.maxZ+n-e,c=Math.min(s,r,a,l);return c===s?t=i.minX-n:c===r?t=i.maxX+n:c===a?e=i.minZ-n:e=i.maxZ+n,{x:t,z:e,hit:!0}}return{x:t,z:e,hit:!1}}resolveMovement(t,e,n,i,s,r){let a=n,l=i;if(r){a=Nt(a,vi.minX,vi.maxX),l=Nt(l,vi.minZ,vi.maxZ);for(let u=0;u<2;u++){for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}a=Nt(a,vi.minX,vi.maxX),l=Nt(l,vi.minZ,vi.maxZ)}return{x:a,z:l}}const c=Ko-.65;let h=Math.hypot(a,l);h>c&&(a=a/h*c,l=l/h*c);for(let u=0;u<2;u++){for(const d of this.trees){const f=a-d.x,v=l-d.z,g=d.radius+s,m=f*f+v*v;if(m<g*g){const p=Math.sqrt(m)||.001;a=d.x+f/p*g,l=d.z+v/p*g}}for(const d of this.envObstacles){const f=a-d.x,v=l-d.z,g=d.r+s,m=f*f+v*v;if(m<g*g){const p=Math.sqrt(m)||.001;a=d.x+f/p*g,l=d.z+v/p*g}}for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}for(const d of this.placedBuilds){if(!d.collider)continue;const f=this.pushOutBox(a,l,s,d.collider);a=f.x,l=f.z}h=Math.hypot(a,l),h>c&&(a=a/h*c,l=l/h*c)}return{x:a,z:l}}attachFlashlight(t){t.parent||this.scene.add(t);const e=new ne;t.add(e),this.flashlightRig=e;const n=new af(13953279,26,44,.58,.78,1);n.position.set(.16,-.14,-.95),n.target.position.set(.04,-.04,-13),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=.4,n.shadow.camera.far=48,n.shadow.bias=-8e-4,n.shadow.normalBias=.035,n.shadow.camera.updateProjectionMatrix(),e.add(n),e.add(n.target),this.flashlightLight=n,e.traverse(i=>{i.visible=!1})}setFlashlight(t,e,n){this.flashlightActive=t,this.flashlightOn=e,this.flashlightRig&&(this.flashlightRig.visible=t,this.flashlightLight&&(this.flashlightLight.visible=t&&e))}makeHollowMesh(){const t=new ne,e={hems:[],eyeMats:[]};t.userData.parts=e;const n=new D(0,1,0),i=(M,_,w,T,C,b,S=6)=>{const A=new D(..._),P=new D(...w),L=P.clone().sub(A),U=L.length(),F=new tt(new se(C,T,U,S),b);return F.position.copy(A).add(P).multiplyScalar(.5),F.quaternion.setFromUnitVectors(n,L.normalize()),F.castShadow=!0,M.add(F),F},s=[[.66,.02],[.54,.26],[.42,.58],[.31,1],[.25,1.42],[.26,1.86],[.42,2.18],[.35,2.38],[.2,2.5],[.12,2.6]],r=new Cl(s.map(([M,_])=>new ht(M,_)),16),a=r.attributes.position;for(let M=0;M<a.count;M++){const _=a.getX(M),w=a.getY(M),T=a.getZ(M),C=Math.atan2(T,_),b=Nt(1-w/.9,0,1),S=1+b*(.13*Math.sin(C*5+.7)+.07*Math.sin(C*9-1.1)),A=_*S,P=T*S,L=w-b*b*(.1+.12*Math.max(0,Math.sin(C*5+1.3)));a.setXYZ(M,A,L,P)}a.needsUpdate=!0,r.computeVertexNormals();const l=new tt(r,this.hollowBarkMat);l.castShadow=!0,t.add(l);const c=7;for(let M=0;M<c;M++){const _=M/c*Math.PI*2+.35,w=.72+M%3*.16,T=new ne;T.position.set(Math.cos(_)*.36,1.26-M%2*.1,Math.sin(_)*.36);const C=new tt(new rn(.075,w,5),M%2===0?this.hollowMat:this.hollowBarkMat);C.position.y=-w*.42,C.rotation.x=Math.PI,C.rotation.z=Math.cos(_)*.22,C.rotation.x+=Math.sin(_)*.22,T.add(C),t.add(T),e.hems.push(T)}for(let M=0;M<5;M++){const _=1.42+M*.15,w=.3+Math.sin(M/4*Math.PI)*.11,T=new tt(new je(w,.03,6,22),this.hollowRibMat);T.position.set(0,_,.09),T.rotation.x=Math.PI/2+(M-2)*.06,T.scale.z=.86,T.castShadow=!0,t.add(T);for(const C of[-1,1])i(t,[C*.17,_,.2],[C*.07,_-.05-M%2*.03,.4],.023,.008,this.hollowRibMat,5)}const h=new Ye({color:10351871,toneMapped:!1});e.coreMat=h;const u=new tt(new Re(.135,14,10),h);u.position.set(0,1.8,.2),u.scale.set(.9,1.3,.75),t.add(u);const d=Dn(7661300,.36,1.3);d.position.set(0,1.8,.27),t.add(d);const f=new Ue(5432050,1.6,4.8,2);f.position.set(0,1.8,.34),t.add(f),e.coreLight=f;for(const M of[-1,1]){const _=new tt(new kn(.24,1),this.hollowBarkMat);_.position.set(M*.4,2.26,0),_.scale.set(1.25,.72,1),_.rotation.set(M*.3,M*.5,M*.35),_.castShadow=!0,t.add(_),i(t,[M*.5,2.34,-.02],[M*.82,2.62,-.12],.046,.014,this.hollowRibMat,5),i(t,[M*.66,2.46,-.06],[M*.96,2.42,.08],.026,.008,this.hollowRibMat,5),i(t,[M*.58,2.3,.12],[M*.78,2.2,.34],.028,.008,this.hollowRibMat,5),i(t,[M*.24,2.42,-.14],[M*.36,2.95,-.36],.04,.01,this.hollowRibMat,5)}for(let M=0;M<3;M++){const _=new ne;_.position.set(0,2.12-M*.26,-.3-M*.03);const w=new tt(new rn(.055,.85+M*.1,5),this.hollowMat);w.position.y=-.42,w.rotation.x=Math.PI-.25,_.add(w),t.add(_),e.hems.push(_)}const v=new ne;v.position.set(0,2.58,.04),t.add(v),e.head=v;const g=new tt(new Re(.24,16,12),this.hollowBarkMat);g.scale.set(.8,1.16,.98),g.castShadow=!0,v.add(g);const m=new tt(new Re(.22,12,8),this.hollowBarkMat);m.scale.set(1.05,.6,1),m.position.set(0,.15,-.04),v.add(m);const p=new tt(new re(.3,.055,.13),this.hollowBarkMat);p.position.set(0,.1,.17),p.rotation.x=.2,v.add(p);const x=new tt(new rn(.115,.3,7),this.hollowBarkMat);x.position.set(0,-.12,.15),x.rotation.x=Math.PI-.25,x.scale.z=.8,v.add(x);for(const M of[-1,1])i(v,[M*.065,-.16,.23],[M*.075,-.32,.27],.022,.004,this.hollowRibMat,5),i(v,[M*.14,-.02,.14],[M*.21,-.1,.2],.028,.006,this.hollowBarkMat,5);for(const M of[-1,1]){const _=new tt(new Re(.078,10,8),this.hollowMat);_.position.set(M*.1,.025,.17),_.scale.set(1,.82,.5),v.add(_);const w=new tt(new Re(.036,10,8),this.hollowEyeMat);w.position.set(M*.098,.025,.215),w.scale.set(1.15,.8,.7),v.add(w);const T=Dn(16756062,.72,.72);T.position.set(M*.098,.03,.26),v.add(T),e.eyeMats.push(T.material)}const y=[[.08,.2,0,.4,.88,-.02,.046],[.4,.88,-.02,.68,1.16,.06,.03],[.22,.48,-.01,.58,.62,.16,.03],[.52,1.02,0,.44,1.36,-.08,.025],[.34,.72,-.01,.2,1.08,.12,.023],[.56,.58,.1,.74,.8,.22,.02]];for(const M of[-1,1])for(const[_,w,T,C,b,S,A]of y)i(v,[_*M,w,T],[C*M,b,S],A,A*.5,this.hollowRibMat,6);for(const M of[-1,1]){const _=new ne;_.position.set(M*.46,2.2,.02),t.add(_),M<0?e.armL=_:e.armR=_;const w=new tt(new Re(.105,10,8),this.hollowBarkMat);w.castShadow=!0,_.add(w),i(_,[0,0,0],[M*.2,-.66,.16],.085,.062,this.hollowBarkMat,7);const T=new tt(new Re(.078,8,6),this.hollowRibMat);T.position.set(M*.2,-.66,.16),_.add(T),i(_,[M*.2,-.66,.16],[M*.12,-1.48,.52],.066,.045,this.hollowBarkMat,7),i(_,[M*.2,-.66,.16],[M*.42,-.58,-.08],.04,.01,this.hollowRibMat,5);for(let A=0;A<2;A++){const P=.55+A*.28,L=new ne;L.position.set(M*(.2-.08*P),-.66-.82*P,.16+.36*P);const U=new tt(new rn(.045,.5+A*.16,4),this.hollowMat);U.position.y=-(.25+A*.08),U.rotation.x=Math.PI-.2,L.add(U),_.add(L),e.hems.push(L)}const C=[M*.12,-1.48,.52],b=new tt(new Re(.065,8,6),this.hollowBarkMat);b.position.set(...C),b.scale.set(1,.8,1.25),_.add(b);const S=[[M*.02,-2.08,.76],[M*.11,-2.16,.7],[M*.2,-2.1,.66],[M*.27,-1.96,.64]];for(let A=0;A<S.length;A++){const[P,L,U]=S[A];i(_,[M*.12+M*(A-1.5)*.028,-1.48,.52],[P,L,U],.027,.004,this.hollowRibMat,5)}i(_,[M*.12,-1.48,.52],[M*-.04,-1.82,.74],.026,.005,this.hollowRibMat,5)}return t}spawnHollows(t){for(const i of this.hollows)this.scene.remove(i.group);this.hollows=[];const e=Math.min(5,t+1),n=Kt(t*919+11);for(let i=0;i<e;i++){const s=this.makeHollowMesh(),r=n()*Math.PI*2,a=34+n()*16,l=Math.cos(r)*a,c=Math.sin(r)*a;s.position.set(l,this.terrainHeight(l,c),c),s.visible=!1,this.scene.add(s),s.scale.setScalar(.94+n()*.2),this.hollows.push({group:s,phase:n()*6.28,stun:0,exposure:0,cooldown:0,orbitDir:i%2===0?1:-1,speed:1.65+t*.12+n()*.2,walk:n()*6.28,parts:s.userData.parts})}}repelHollows(t,e,n){let i=0;for(const s of this.hollows){const r=s.group.position.x-t.x,a=s.group.position.z-t.z,l=Math.hypot(r,a);if(l<e){const c=l>.001?r/l:1,h=l>.001?a/l:0,u=28;s.group.position.x=Nt(t.x+c*u,-88,88),s.group.position.z=Nt(t.z+h*u,-88,88),s.stun=Math.max(s.stun,7.5),s.exposure=0,i++}}return i}updateHollows(t,e,n,i,s,r,a,l){if(a){for(const v of this.hollows)v.group.visible=!1;return{danger:0,damage:0,repelled:0,nearest:999}}let c=0,h=0,u=0,d=999;const f=27+l*2.2;for(const v of this.hollows){v.group.visible=!0;const g=v.group;let m=g.position.x,p=g.position.z;const x=n.x-m,y=n.z-p,M=Math.hypot(x,y)||.001;d=Math.min(d,M),v.cooldown>0&&(v.cooldown-=t),v.stun>0&&(v.stun-=t);const _=x/M,w=y/M;let C=Math.atan2(_,w)-g.rotation.y;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;g.rotation.y+=C*Math.min(1,t*3.2),s&&v.stun<=0&&M<25?new D(m,g.position.y+1.9,p).sub(n.clone()).normalize().dot(i)>.955?(v.exposure+=t*(1.15-M/50),v.exposure>1.25&&(v.exposure=0,v.stun=11,g.position.x=Nt(m-_*18,-88,88),g.position.z=Nt(p-w*18,-88,88),u++)):v.exposure=Math.max(0,v.exposure-t*.9):v.exposure=Math.max(0,v.exposure-t);const b=v.exposure>.05?.28:1;if(v.stun>0)m-=_*3.3*t,p-=w*3.3*t,c=Math.max(c,0);else if(r.safe){const B=Math.max(r.safeRadius+10,22);if(M<B){const N=Math.min(B-M,4.5*t+.4*t*(B-M));m-=_*N*2.4,p-=w*N*2.4}else{const N=v.orbitDir;m+=-w*N*.55*t,p+=_*N*.55*t}}else if(M<f){const B=v.speed*(M<8?1.22:1)*b*t;m+=_*B,p+=w*B;const N=Nt(1-(M-2.8)/15,0,1);if(c=Math.max(c,N),M<1.5&&v.cooldown<=0){h+=17,v.cooldown=7.5,c=1;const Y=Math.random()*Math.PI*2;m=Nt(n.x+Math.cos(Y)*27,-88,88),p=Nt(n.z+Math.sin(Y)*27,-88,88),v.stun=2.5}}else{const B=v.orbitDir;m+=-w*B*.5*t,p+=_*B*.5*t,m+=_*.35*t,p+=w*.35*t}if(r.safe){const B=m-n.x,N=p-n.z,Y=Math.hypot(B,N)||.001,J=r.safeRadius+6;Y<J&&(m=n.x+B/Y*J,p=n.z+N/Y*J)}const S=Math.hypot(m,p);S>90&&(m=m/S*90,p=p/S*90),g.position.x=m,g.position.z=p,g.position.y=this.terrainHeight(m,p)+.07+Math.sin(e*1.7+v.phase)*.07;const A=v.stun<=0&&!r.safe&&M<f,P=M<7.5&&v.stun<=0;v.walk+=t*(v.stun>0?7.5:A?b<1?2.4:6:1.15);const L=Math.sin(v.walk+v.phase);g.rotation.z=Math.sin(e*.8+v.phase)*.035+L*.022*(A?1:.3),g.rotation.x=(A?.1+(P?.07:0):.025)+(v.stun>0?-.22:0);const U=v.parts;if(U.armL&&U.armR){const B=v.stun>0?2.02+Math.sin(e*22+v.phase)*.05:A?.62+(P?.6:0):.16,N=L*.22*(A?1:.28);U.armL.rotation.x=-B+N,U.armR.rotation.x=-B-N,U.armL.rotation.z=.06+Math.sin(v.walk*.5+v.phase)*.07+(v.stun>0?-.34:0),U.armR.rotation.z=-.06-Math.sin(v.walk*.5+v.phase)*.07+(v.stun>0?.34:0)}U.head&&(U.head.rotation.x=v.stun>0?-.52+Math.sin(e*19+v.phase)*.07:P?.18+Math.sin(e*4.2+v.phase)*.04:Math.sin(e*.9+v.phase)*.08,U.head.rotation.z=Math.sin(e*.7+v.phase*1.3)*(v.stun>0?.24:.06),U.head.rotation.y=Math.sin(e*.5+v.phase)*.13);for(let B=0;B<U.hems.length;B++){const N=U.hems[B];N.rotation.x=Math.sin(e*1.65+B*1.3+v.phase)*.13+(A?.16:0)+L*.06,N.rotation.z=Math.cos(e*1.25+B*.9+v.phase)*.1}const F=1+Math.max(0,v.exposure)*1.3,z=.8+.2*Math.sin(e*(2.3+F*2.2)+v.phase);if(U.coreMat){const B=z*F;U.coreMat.color.setRGB(.4*B,.88*B,1*B)}U.coreLight&&(U.coreLight.intensity=(v.stun>0?.6:1.6)*z*Math.min(2.2,F));for(const B of U.eyeMats)B.opacity=Nt((.52+.4*z)*(v.stun>0?.72:1),.15,1)}return{danger:c,damage:h,repelled:u,nearest:d}}clearGroup(t){for(;t.children.length>0;)t.children.pop().traverse(n=>{const i=n;i.isMesh&&i.geometry&&i.geometry.dispose()})}rebuildEchoCamp(t,e){this.clearGroup(this.echoGroup);const n=e.builds;if(n.length===0||t<2)return 0;const i=Kt(t*431+71),s=n.reduce((c,h)=>(c.x+=h.x,c.z+=h.z,c),{x:0,z:0});s.x/=n.length,s.z/=n.length;const r=Math.hypot(s.x,s.z);r>66&&(s.x*=66/r,s.z*=66/r);const a=Math.min(12,n.length*(t-1));let l=0;for(let c=0;c<a;c++){const u=n[(c*5+t)%n.length].type;let d=null;for(let v=0;v<6;v++){const g=c/a*Math.PI*2+t*.83+v*.61+(i()-.5)*.22,m=13.5+c%3*3.1+i()*1.2,p=s.x+Math.cos(g)*m,x=s.z+Math.sin(g)*m;if(!(Math.hypot(p,x)>86)&&!this.insideClearing(p,x,-.5)&&!n.some(y=>Me(y.x,y.z,p,x)<4.2)&&!this.trees.some(y=>Me(y.x,y.z,p,x)<2)){d={x:p,z:x};break}}if(!d)continue;const f=ha(u,"echo");f.position.set(d.x,this.placementY(u,d.x,d.z)+(u==="roof"?.5:0),d.z),f.rotation.y=Math.floor(i()*4)*Math.PI/2+(i()-.5)*.24,f.rotation.z=(i()-.5)*.045,f.scale.setScalar(1),this.echoGroup.add(f),l++}return l}rebuildTrailStones(t,e){if(this.clearGroup(this.trailGroup),t<2)return 0;const n=Object.entries(e.pathMemory).filter(([,c])=>c>=4).sort((c,h)=>h[1]-c[1]);if(n.length===0)return 0;const i=Math.min(8,1+t*2),s=Kt(t*733+19),r=new st({color:2436661,emissive:867666,emissiveIntensity:.55,roughness:.8,flatShading:!0});let a=0;const l=new Set;for(const[c]of n){if(a>=i)break;const h=c.split(","),u=Number(h[0]),d=Number(h[1]);if(!Number.isFinite(u)||!Number.isFinite(d))continue;const f=u*4+2+(s()-.5)*1.2,v=d*4+2+(s()-.5)*1.2,g=Me(f,v,0,0);if(g<7||g>84||this.insideClearing(f,v,1)||this.distanceToPaths(f,v)>5.5||l.has(`${u},${d}`))continue;l.add(`${u},${d}`);const m=new ne,p=this.terrainHeight(f,v);m.position.set(f,p,v),m.rotation.y=s()*Math.PI*2;const x=new tt(new _i(.42,0),r);x.scale.set(.85,3,.7),x.position.y=1.16,x.rotation.set((s()-.5)*.3,0,(s()-.5)*.32),x.castShadow=!0,m.add(x);const y=new tt(new re(.055,1.35,.05),Mi);y.position.set(0,1.3,.3),y.rotation.set(0,0,(s()-.5)*.2),m.add(y);const M=new tt(new je(.15,.024,6,18),Mi);M.position.set(0,1.72,.33),m.add(M);const _=Dn(6283762,.26,1.9);_.position.set(0,1.5,.2),m.add(_),this.trailGroup.add(m),a++}return a}applyNight(t,e){this.currentNight=t,this.setNightEnvironment(t),this.tower.group.visible=t>=2,this.echo.group.visible=t>=3,this.bunker.group.visible=t>=3&&!this.relayActive,this.setCoreVisible("alpha",!e.cores.alpha),this.setCoreVisible("beta",t>=2&&!e.cores.beta),this.setCoreVisible("gamma",t>=3&&!e.cores.gamma),this.scatterNodes(t);const n=this.shiftTrees(t),i=this.rebuildEchoCamp(t,e),s=this.rebuildTrailStones(t,e),r=e.cores.alpha&&e.cores.beta&&e.cores.gamma;this.setBunkerUnlocked(r);const a=[];return t===2&&a.push("Relay Tower 07 has risen in the east."),t===3&&(a.push("The Echo Cabin now stands in the west."),a.push("The Relay bunker has surfaced in the north-east.")),t>=2?(n>0&&a.push(`${n} trees pulled up their roots and moved.`),i>0?a.push(`${i} structure${i===1?"":"s"} copied from your camp.`):e.builds.length===0&&a.push("It had nothing of yours to copy. Yet."),s>0?a.push(`${s} standing stones grew along the trail you use most.`):a.push("It watched where you walked, and remembered.")):a.push("Resources have returned to the clearing."),{lines:a,echoCount:i,movedTrees:n,pathStones:s}}setBunkerUnlocked(t){this.bunkerUnlocked=t;const e=this.bunker;t?(e.keypadMat.color.setHex(11991551),e.keypadMat.emissive.setHex(4708848),e.keypadMat.emissiveIntensity=2.6,e.seamMat.color.setHex(10285048),e.seamMat.emissive.setHex(4380654),e.seamMat.emissiveIntensity=2.2,e.unlockLight.intensity=55):(e.keypadMat.color.setHex(3808796),e.keypadMat.emissive.setHex(16729656),e.keypadMat.emissiveIntensity=1.8,e.seamMat.color.setHex(2825501),e.seamMat.emissive.setHex(3805712),e.seamMat.emissiveIntensity=.35,e.unlockLight.intensity=0)}isBunkerUnlocked(){return this.bunkerUnlocked}getBunkerDoorPos(){return this.bunker.doorPos}getTerminalPos(){return this.relay.terminalPos}getRelayEntry(){return this.relay.entry}makeMoteCloud(t,e,n,i,s,r,a,l,c){const h=Kt(a),u=new Float32Array(t*3),d=new Float32Array(t*3),f=new Float32Array(t),v=new Float32Array(t),g=new Float32Array(t),m=new Float32Array(t*3),p=new bt;for(let _=0;_<t;_++){const w=i+Math.sqrt(h())*(s-i),T=h()*Math.PI*2,C=e+Math.cos(T)*w,b=n+Math.sin(T)*w,S=this.terrainHeight(C,b)+.35+h()*4.2;u[_*3]=C,u[_*3+2]=b,u[_*3+1]=S,d[_*3]=C,d[_*3+1]=S,d[_*3+2]=b,f[_]=h()*Math.PI*2,v[_]=.25+h()*.6,g[_]=.4+h()*1.3,p.setHex(l[Math.floor(h()*l.length)]),m[_*3]=p.r,m[_*3+1]=p.g,m[_*3+2]=p.b}const x=new fe;x.setAttribute("position",new ve(u,3)),x.setAttribute("color",new ve(m,3));const y=new Xi({size:r,map:Jn(),vertexColors:!0,transparent:!0,opacity:c,depthWrite:!1,blending:ke,sizeAttenuation:!0,toneMapped:!1}),M=new Hi(x,y);M.frustumCulled=!1,this.scene.add(M),this.motes.push({points:M,base:d,phase:f,speed:v,amp:g})}buildMotes(){this.makeMoteCloud(rh.camp,0,0,3,26,.28,512,[16757852,16765564,8382207],.74),this.makeMoteCloud(rh.wild,0,0,18,82,.36,620,[8380655,16760176,10152143,7261152],.56);const t=ah(),e=Kt(1701),n=(i,s,r,a,l,c,h)=>{const u=new xi({map:t,color:5140600,transparent:!0,opacity:l,depthWrite:!1,fog:!1,toneMapped:!1}),d=new Wi(u),f=r*(.15+e()*.07);d.scale.set(r,f,1),d.position.set(i,a,s),d.renderOrder=1,this.scene.add(d),this.fogWisps.push({sprite:d,x:i,z:s,baseY:a,phase:h,speed:c,baseOpacity:l})};for(let i=0;i<28;i++){const s=e()*Math.PI*2,r=17+Math.pow(e(),.7)*63,a=Math.cos(s)*r,l=Math.sin(s)*r,c=12+e()*20,h=this.terrainHeight(a,l)+1+e()*1.7;n(a,l,c,h,.035+e()*.045,.03+e()*.07,e()*6.28)}for(let i=0;i<8;i++){const s=i/8*Math.PI*2+.4,r=8.5+e()*4.5,a=pt.x+Math.cos(s)*r,l=pt.z+Math.sin(s)*r,c=13+e()*12,h=Math.max(this.terrainHeight(a,l),this.pondFloorY)+1+e()*.8;n(a,l,c,h,.05+e()*.045,.025+e()*.04,e()*6.28)}}buildFireFx(){this.emberPos=new Float32Array(this.emberCount*3),this.emberCol=new Float32Array(this.emberCount*3),this.emberVel=new Float32Array(this.emberCount*3),this.emberLife=new Float32Array(this.emberCount),this.emberMax=new Float32Array(this.emberCount).fill(1);for(let s=0;s<this.emberCount;s++)this.emberPos[s*3+1]=-999;const t=new fe;t.setAttribute("position",new ve(this.emberPos,3)),t.setAttribute("color",new ve(this.emberCol,3));const e=new Xi({map:Jn(),size:.085,transparent:!0,opacity:.95,depthWrite:!1,blending:ke,vertexColors:!0,toneMapped:!1,fog:!1,sizeAttenuation:!0});this.emberPoints=new Hi(t,e),this.emberPoints.frustumCulled=!1,this.emberPoints.renderOrder=4,this.scene.add(this.emberPoints),this.smokePos=new Float32Array(this.smokeCount*3),this.smokeVel=new Float32Array(this.smokeCount*3),this.smokeLife=new Float32Array(this.smokeCount),this.smokeMax=new Float32Array(this.smokeCount).fill(1),this.smokeSize=new Float32Array(this.smokeCount);const n=new fe,i=new Float32Array(this.smokeCount);for(let s=0;s<this.smokeCount;s++)this.smokePos[s*3+1]=-999,this.smokeSize[s]=.45+this.fireFxRng()*.4;n.setAttribute("position",new ve(this.smokePos,3)),n.setAttribute("aLife",new ve(i,1)),n.setAttribute("aSize",new ve(this.smokeSize,1)),this.smokeMat=new Se({uniforms:{uMap:{value:ah()},uColor:{value:new bt(9213083)},uPixelScale:{value:420}},vertexShader:`
        attribute float aLife;
        attribute float aSize;
        varying float vLife;
        uniform float uPixelScale;
        void main() {
          vLife = aLife;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float grow = 1.0 + (1.0 - aLife) * 1.9;
          gl_PointSize = aSize * grow * uPixelScale / max(0.6, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uColor;
        varying float vLife;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float fade = smoothstep(0.0, 0.2, vLife) * smoothstep(1.0, 0.62, vLife);
          gl_FragColor = vec4(uColor, tex.a * fade * 1.45);
        }
      `,transparent:!0,depthWrite:!1,blending:qi,fog:!1,toneMapped:!1}),this.smokePoints=new Hi(n,this.smokeMat),this.smokePoints.frustumCulled=!1,this.smokePoints.renderOrder=2,this.scene.add(this.smokePoints)}respawnEmber(t,e){const n=this.fireFxRng,i=e[Math.floor(n()*e.length)],s=i.kind==="campfire",r=i.group.position.y;this.emberPos[t*3]=i.x+(n()-.5)*.36,this.emberPos[t*3+1]=r+(s?.48+n()*.38:1.68+n()*.08),this.emberPos[t*3+2]=i.z+(n()-.5)*.36,this.emberVel[t*3]=(n()-.5)*.34,this.emberVel[t*3+1]=(s?.75:.35)+n()*(s?1.3:.35),this.emberVel[t*3+2]=(n()-.5)*.34;const a=.55+n()*1.05;this.emberLife[t]=a,this.emberMax[t]=a}respawnSmoke(t,e){const n=this.fireFxRng;this.smokePos[t*3]=e.x+(n()-.5)*.3,this.smokePos[t*3+1]=e.group.position.y+.95+n()*.25,this.smokePos[t*3+2]=e.z+(n()-.5)*.3,this.smokeVel[t*3]=(n()-.5)*.22+.12,this.smokeVel[t*3+1]=.5+n()*.38,this.smokeVel[t*3+2]=(n()-.5)*.22-.05;const i=1.7+n()*1.5;this.smokeLife[t]=i,this.smokeMax[t]=i,this.smokeSize[t]=.36+n()*.36}updateFireFx(t,e,n){const i=n?[]:this.fires.filter(a=>a.baseIntensity>0&&(a.kind==="campfire"||a.kind==="lantern")),s=i.filter(a=>a.kind==="campfire"),r=this.fireFxRng;if(this.emberPoints&&(this.emberPoints.visible=!n,!n)){const a=this.emberPoints.geometry.attributes.position,l=this.emberPoints.geometry.attributes.color;for(let c=0;c<this.emberCount;c++){let h=this.emberLife[c]-t;if(h<=0)if(i.length>0)this.respawnEmber(c,i),h=this.emberLife[c];else{this.emberLife[c]=0,l.setXYZ(c,0,0,0),a.setXYZ(c,0,-999,0);continue}this.emberLife[c]=h;const u=c*3;this.emberVel[u]+=Math.sin(e*3.1+c*1.7)*.28*t,this.emberVel[u+2]+=Math.cos(e*2.7+c*2.3)*.28*t,this.emberPos[u]+=this.emberVel[u]*t,this.emberPos[u+1]+=this.emberVel[u+1]*t,this.emberPos[u+2]+=this.emberVel[u+2]*t,a.setXYZ(c,this.emberPos[u],this.emberPos[u+1],this.emberPos[u+2]);const d=Math.max(0,h/this.emberMax[c]),f=.75+.25*Math.sin(e*17+c*4.1),v=(.08+d*d)*f;l.setXYZ(c,1.35*v,(.48+.3*d)*v,(.17+.12*d)*v)}a.needsUpdate=!0,l.needsUpdate=!0}if(this.smokePoints&&this.smokeMat&&(this.smokePoints.visible=!n&&s.length>0,!n)){this.smokeMat.uniforms.uPixelScale.value=window.innerHeight*.64*Math.min(window.devicePixelRatio||1,1.6);const a=this.smokePoints.geometry.attributes.position,l=this.smokePoints.geometry.attributes.aLife,c=this.smokePoints.geometry.attributes.aSize;for(let h=0;h<this.smokeCount;h++){let u=this.smokeLife[h]-t;if(u<=0)if(s.length>0&&r()<t*3.4)this.respawnSmoke(h,s[Math.floor(r()*s.length)]),u=this.smokeLife[h],c.setX(h,this.smokeSize[h]);else{this.smokeLife[h]=0,l.setX(h,0),a.setXYZ(h,0,-999,0);continue}this.smokeLife[h]=u;const d=h*3;this.smokeVel[d]+=Math.sin(e*.8+h)*.04*t,this.smokePos[d]+=this.smokeVel[d]*t,this.smokePos[d+1]+=this.smokeVel[d+1]*t,this.smokePos[d+2]+=this.smokeVel[d+2]*t,a.setXYZ(h,this.smokePos[d],this.smokePos[d+1],this.smokePos[d+2]),l.setX(h,Math.max(0,u/this.smokeMax[h]))}a.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0}}updateVisuals(t,e,n,i){this.time=e,this.skyGroup.position.set(n.x,0,n.z),this.skyMat.uniforms.uTime.value=e,this.stars.rotation.y=e*.0022,this.brightStars.rotation.y=e*.0022,this.brightStars.visible=this.stars.visible;const s=1+Math.sin(e*.6)*.035;if(this.moonHalo.scale.set(26*s,26*s,1),this.moonHaloWide.scale.set(76*s,76*s,1),i)this.meteor.visible=!1,this.meteorAge=-1;else if(this.meteorAge<0){if(e>=this.meteorNext){const r=[[[-118,108,-128],[-38,62,-134]],[[-72,112,-142],[12,72,-124]],[[92,104,-124],[26,58,-136]],[[-128,86,-108],[-62,48,-142]]],a=r[Math.floor(this.meteorRng()*r.length)];this.meteorFrom.set(...a[0]),this.meteorTo.set(...a[1]),this.meteorDur=.75+this.meteorRng()*.4,this.meteorAge=0,this.meteorMat.rotation=Math.atan2(this.meteorTo.y-this.meteorFrom.y,this.meteorTo.x-this.meteorFrom.x),this.meteor.visible=!0}}else{this.meteorAge+=t;const r=this.meteorAge/this.meteorDur;if(r>=1)this.meteor.visible=!1,this.meteorAge=-1,this.meteorNext=e+6+this.meteorRng()*11;else{this.meteor.position.lerpVectors(this.meteorFrom,this.meteorTo,r);const a=Math.pow(Math.sin(Math.PI*r),.7);this.meteorMat.opacity=a*.9,this.meteor.scale.set(24*(.55+.45*a),2.2,1)}}this.spinObjects(t,e);for(const r of this.fires){const a=r.kind==="campfire"?.86+.1*Math.sin(e*11+r.phase)+.05*Math.sin(e*23+r.phase*2):r.kind==="lantern"?.92+.06*Math.sin(e*5+r.phase)+.03*Math.sin(e*13+r.phase):.88+.12*Math.sin(e*2.3+r.phase);r.light.intensity=r.baseIntensity*a}if(Object.keys(this.cores).forEach((r,a)=>{const l=this.cores[r];if(!l.group.visible)return;l.group.position.y=l.base.y+Math.sin(e*1.7+a*2.1)*.13,l.crystal.rotation.y=e*.8+a,l.rings[0].rotation.z=e*.7+a,l.rings[1].rotation.z=-e*.55+a,l.light.intensity=26+Math.sin(e*2.4+a)*5;const c=1+Math.sin(e*2.2+a)*.08;l.halo.scale.set(3.4*c,3.4*c,1)}),this.tower.group.visible){const r=Math.pow(Math.max(0,Math.sin(e*2.1)),8);this.tower.beaconLight.intensity=10+r*170;const a=4.2+r*3.2;this.tower.beaconSprite.scale.set(a,a,1),this.tower.beaconSprite.material.opacity=.2+r*.6}if(this.bunker.group.visible){const r=Math.pow(Math.max(0,Math.sin(e*2.6+1.2)),8);this.bunker.beaconMat.emissiveIntensity=.8+r*4.5}this.echoGroup.traverse(r=>{const a=r.userData.spin;a&&a.forEach((l,c)=>{l.rotation.y=e*(.5+c*.17)+c,l.position.y=(l.userData.baseY??=l.position.y)+Math.sin(e*1.5+c)*.04})}),this.relayActive&&(this.relay.orb.position.y=3.2+Math.sin(e*1.4)*.09,this.relay.orb.scale.setScalar(1+Math.sin(e*2.2)*.05),this.relay.rings[0].rotation.set(e*.65,e*.4,.4),this.relay.rings[1].rotation.set(e*.5,-e*.55,.2),this.relay.rings[2].rotation.set(.6,e*.8,e*.3),this.relay.coreLight.intensity=20+Math.sin(e*2.6)*4);for(const r of this.nodes)r.active&&(e<r.pulseUntil?(r.beam.visible=!0,r.beamMat.opacity=.4+.2*Math.sin(e*5+r.phase),r.group.position.y=this.terrainHeight(r.x,r.z)):r.beam.visible&&(r.beam.visible=!1,r.beamMat.opacity=0));if(this.pulseWave.visible){const r=e-this.pulseStarted,a=1.35;if(r>a)this.pulseWave.visible=!1,this.pulseWaveMat.opacity=0;else{const l=Nt(r/a,0,1),c=1-Math.pow(1-l,3),h=Math.max(.1,c*this.pulseRadius);this.pulseWave.scale.set(h,h,1),this.pulseWaveMat.opacity=(1-l)*.65}}for(const r of this.motes){const a=r.points.geometry.attributes.position,l=a.array;for(let c=0;c<r.phase.length;c++){const h=r.phase[c],u=r.speed[c],d=r.amp[c];l[c*3]=r.base[c*3]+Math.sin(e*u+h)*d,l[c*3+1]=r.base[c*3+1]+Math.sin(e*u*1.7+h*2.1)*.45,l[c*3+2]=r.base[c*3+2]+Math.cos(e*u*.8+h)*d}a.needsUpdate=!0}for(const r of this.fogWisps){const a=Math.sin(e*r.speed+r.phase)*4.2,l=Math.cos(e*r.speed*.7+r.phase)*3;r.sprite.position.x=r.x+a,r.sprite.position.z=r.z+l,r.sprite.position.y=r.baseY+Math.sin(e*.21+r.phase*1.7)*.16;const c=.82+.18*Math.sin(e*.23+r.phase);r.sprite.material.opacity=r.baseOpacity*c}this.updateFireFx(t,e,i)}spinObjects(t,e){for(const i of this.placedBuilds){const s=i.group,r=s.userData.flames;r&&r.forEach((l,c)=>{const h=c+1;l.scale.x=1+.1*Math.sin(e*13*h+c*1.7),l.scale.y=1+.16*Math.sin(e*17*h+c*2.3),l.scale.z=1+.1*Math.cos(e*11*h+c),l.rotation.y=e*(1.2+c*.3),l.position.x=Math.sin(e*6*h+c)*(.015+c*.02)});const a=s.userData.spin;a&&a.forEach((l,c)=>{l.userData.baseY===void 0&&(l.userData.baseY=l.position.y),l.rotation.y=e*(.7+c*.25)+c,s.userData.kind==="ward"&&(l.rotation.z=e*.45*(c%2?-1:1)),(s.userData.kind==="ward"||s.userData.kind==="beacon")&&(l.position.y=l.userData.baseY+Math.sin(e*1.6+c)*.08)})}this.echoGroup.children.forEach((i,s)=>{const r=i.userData.spin;r&&r.forEach((a,l)=>{a.userData.baseY===void 0&&(a.userData.baseY=a.position.y),a.rotation.y=e*(.6+l*.2)+s,a.position.y=a.userData.baseY+Math.sin(e*1.5+l+s)*.06})})}getTime(){return this.time}getNightTheme(){return this.theme}getAtmosphereStats(){return{cloudSky:!0,moonTexture:this.moon.material.map!==null,brightStars:76,slowStarDrift:!0,shootingStars:!0,mistBanks:this.fogWisps.length,embers:this.emberCount,smokePuffs:this.smokeCount,hollowsDetailed:this.hollows.length}}}const fv={campfire:'<svg viewBox="0 0 24 24"><path d="M12 3c1.6 3.4 4.5 4.6 4.5 8.2a4.5 4.5 0 0 1-9 0c0-1.7.8-2.7 1.8-3.6.2 1.2.8 1.8 1.6 2.2-.1-2.3.3-4.5 1.1-6.8Z"/><path d="M4.5 20.5h15M6.5 20.5l1.7-2.2m9.3 2.2-1.7-2.2"/></svg>',floor:'<svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM3 12h18M8 8v8m8-8v8M6 8l-2 8m14-8 2 8"/></svg>',wall:'<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7m6 0v4.6m-9 0v4.7m6-14.3v4.7"/></svg>',door:'<svg viewBox="0 0 24 24"><path d="M5 21V4h14v17M5 21h14M8 8h8v10H8zM14 13h.01"/></svg>',roof:'<svg viewBox="0 0 24 24"><path d="M2.5 12 12 4l9.5 8M5 11v9h14v-9M9.5 20v-5h5v5"/></svg>',bed:'<svg viewBox="0 0 24 24"><path d="M3 19V7m0 8h18v4M3 13h18v2M7 11a2 2 0 1 0 0-.01M11 12h8a2 2 0 0 1 2 2"/></svg>',lantern:'<svg viewBox="0 0 24 24"><path d="M12 2v3m-4 4h8l1 10H7l1-10Zm2-4h4l1 4H9l1-4Zm2 7v6"/></svg>',ward:'<svg viewBox="0 0 24 24"><path d="m12 2 5 6-5 14L7 8l5-6Zm0 0v20M2 11h20M7 8h10"/></svg>',beacon:'<svg viewBox="0 0 24 24"><path d="M12 13v9m-4 0h8M8 5a6 6 0 0 1 8 0m-10 3a9 9 0 0 1 12 0M12 10a2 2 0 1 0 0 .01"/></svg>'},pa=["wood","stone","fiber","ember","ration"];function sn(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function pv(o){return o.split(/\n\s*\n/).map(t=>`<p>${sn(t.trim()).replace(/\n/g,"<br>")}</p>`).join("")}function mv(o){const t=Math.max(0,Math.ceil(o)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Oi(o){return String(o).padStart(2,"0")}function Ht(o){const t=document.getElementById(o);if(!t)throw new Error(`Missing element #${o}`);return t}class gv{actions;modal=null;titleScreen;hud;modalRoot;endingRoot;nightOverlay;fadeEl;toastsEl;promptEl;promptText;buildBanner;crosshair;fxStatus;nightActive=!1;nightTimer=0;nightStartedAt=0;nightCallback=null;radioTimer=0;cache={};compassLabels=[];inventoryEls=new Map;lastInv=null;lastDanger=0;lastCold=0;memoryBars=[];corePips=[];vitalsEls={};constructor(t){this.actions=t,this.titleScreen=Ht("title-screen"),this.hud=Ht("hud"),this.modalRoot=Ht("modal-root"),this.endingRoot=Ht("ending-root"),this.nightOverlay=Ht("night-overlay"),this.fadeEl=Ht("fade"),this.toastsEl=Ht("toasts"),this.promptEl=Ht("prompt"),this.promptText=Ht("prompt-text"),this.buildBanner=Ht("build-banner"),this.crosshair=Ht("crosshair"),this.fxStatus=Ht("fx-status"),this.bindStatic(),this.buildCompass(),this.buildInventory(),this.buildVitalRefs(),this.modalRoot.addEventListener("mousedown",e=>{e.target===this.modalRoot&&this.modal&&!["ending-choice","death"].includes(this.modal)&&this.actions.onCancelModal()}),window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(this.nightActive||!this.modal||this.modal==="ending-choice"||this.modal==="death")return;e.preventDefault(),this.actions.onCancelModal()}else(e.code==="Enter"||e.code==="Space")&&this.nightActive&&(e.preventDefault(),this.dismissNightOverlay())})}bindStatic(){Ht("btn-start").addEventListener("click",()=>this.actions.onStartNew()),Ht("btn-continue").addEventListener("click",()=>this.actions.onContinue()),Ht("btn-title-manual").addEventListener("click",()=>this.actions.onOpenManual()),Ht("btn-title-sound").addEventListener("click",()=>this.actions.onToggleSound()),Ht("night-continue").addEventListener("click",t=>{t.stopPropagation(),this.dismissNightOverlay()}),this.nightOverlay.addEventListener("click",()=>{this.nightActive&&Date.now()-this.nightStartedAt>500&&this.dismissNightOverlay()})}buildCompass(){const t=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SW",225],["W",270],["NW",315]],e=Ht("compass-labels");for(const[n,i]of t){const s=document.createElement("span");s.className="c-label"+(n.length===1?" cardinal":"")+(n==="N"?" north":""),s.textContent=n,e.appendChild(s),this.compassLabels.push({el:s,bearing:i})}}buildInventory(){const t=Ht("inventory");for(const e of pa){const n=sr[e],i=document.createElement("div");i.className="inv-chip",i.innerHTML=`<i style="--c:${n.color}"></i><span class="short">${n.short}</span><b>0</b>`,t.appendChild(i),this.inventoryEls.set(e,{root:i,value:i.querySelector("b")})}}buildVitalRefs(){for(const t of["warmth","hunger","resolve","health"]){const e=document.querySelector(`.vital[data-vital="${t}"]`);if(!e)continue;const n=e.querySelector(".v-fill"),i=e.querySelector(".v-num");this.vitalsEls[t]={fill:n,num:i,row:e}}if(this.memoryBars=Array.from(document.querySelectorAll("#hud-memory-bars i")),this.memoryBars.length===0){const t=Ht("hud-memory-bars");for(let e=0;e<5;e++){const n=document.createElement("i");t.appendChild(n),this.memoryBars.push(n)}}this.corePips=Array.from(document.querySelectorAll("#hud-cores i"))}setTitle(t,e,n){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden"),this.endingRoot.classList.add("hidden");const i=Ht("btn-start"),s=Ht("btn-continue"),r=i.parentElement,a=Ht("btn-start-label");t?(s.classList.remove("hidden"),s.classList.add("btn"),s.classList.add("primary"),s.classList.remove("ghost"),i.classList.add("ghost"),i.classList.remove("primary"),a.textContent="NEW ARRIVAL",r.insertBefore(s,i),Ht("title-save-note").textContent=e?"Journey complete. Start a new arrival to walk the loop again.":"Saved journey found. Continue where the forest remembers you."):(s.classList.add("hidden"),i.classList.add("primary"),i.classList.remove("ghost"),a.textContent="ENTER THE FOREST",r.insertBefore(i,s),Ht("title-save-note").textContent=e?"Both endings uncovered. Start a new arrival to walk the loop again.":"Three nights. One cabin. One way out."),this.setMuted(n)}setMuted(t){Ht("btn-title-sound").textContent=t?"SOUND: OFF":"SOUND: ON"}showHud(){this.titleScreen.classList.add("hidden"),this.hud.classList.remove("hidden"),this.cache={}}hideHud(){this.hud.classList.add("hidden")}showTitleChrome(){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden")}setText(t,e){if(this.cache[t]===e)return;this.cache[t]=e;const n=document.getElementById(t);n&&(n.textContent=e)}updateHud(t){const e=dr(t.night);this.setText("hud-night",`NIGHT ${Oi(t.night)}`),this.setText("hud-night-title",e.title),this.setText("hud-dawn-time",`${mv(t.timeLeft)} TO DAWN`);const n=Math.round(Nt(t.timeLeft/Ss,0,1)*100);this.cache.dawnPct!==n&&(this.cache.dawnPct=n,Ht("hud-dawn-fill").style.width=`${n}%`),this.setText("hud-objective",t.objective),this.setText("hud-objective-detail",t.objectiveDetail),this.setText("hud-objective-dist",t.targetDist!==null?`${Math.round(t.targetDist)} M`:"");const i=[["warmth",t.warmth],["hunger",t.hunger],["resolve",t.resolve],["health",t.hp]];for(const[g,m]of i){const p=this.vitalsEls[g];if(!p)continue;const x=Math.round(Nt(m,0,100)),y=`v-${g}`;this.cache[y]!==x&&(this.cache[y]=x,p.fill.style.width=`${x}%`,p.num.textContent=String(x));const M=m<28,_=`v-low-${g}`;this.cache[_]!==M&&(this.cache[_]=M,p.row.classList.toggle("low",M))}[t.cores.alpha,t.cores.beta,t.cores.gamma].forEach((g,m)=>{const p=`core-${m}`;this.cache[p]!==g&&(this.cache[p]=g,this.corePips[m]?.classList.toggle("on",g))});const r=Math.round(Nt(t.imitation,0,100));this.setText("hud-imitation",`${r}%`);const a=r<=0?0:Nt(Math.ceil(r/20),1,5);this.cache.memoryBars!==a&&(this.cache.memoryBars=a,this.memoryBars.forEach((g,m)=>g.classList.toggle("on",m<a)));for(const g of pa){const m=this.inventoryEls.get(g);if(!m)continue;const p=t.inv[g];if(this.cache[`inv-${g}`]!==p){const x=this.lastInv?this.lastInv[g]:p;this.cache[`inv-${g}`]=p,m.value.textContent=String(p),p>x&&(m.root.classList.remove("bump"),m.root.offsetWidth,m.root.classList.add("bump"))}}this.lastInv={...t.inv};const l=t.prompt??"";this.cache.prompt!==l&&(this.cache.prompt=l,t.prompt?(this.promptText.textContent=t.prompt,this.promptEl.classList.remove("hidden")):this.promptEl.classList.add("hidden"));const c=t.buildMode?t.ghostValid?"build":"invalid":"idle";if(this.cache.crosshair!==c&&(this.cache.crosshair=c,this.crosshair.classList.toggle("build",c==="build"),this.crosshair.classList.toggle("invalid",c==="invalid")),t.buildMode){this.cache.buildBanner!=="on"&&(this.cache.buildBanner="on",this.buildBanner.classList.remove("hidden")),this.setText("build-banner-name",to[t.buildMode].name),this.setText("build-banner-msg",t.buildMsg);const g=!t.ghostValid;this.cache.buildBad!==g&&(this.cache.buildBad=g,Ht("build-banner-msg").classList.toggle("bad",g))}else this.cache.buildBanner!=="off"&&(this.cache.buildBanner="off",this.buildBanner.classList.add("hidden"));const h=t.pulseCooldown>.05?`${Math.ceil(t.pulseCooldown)}s`:"READY";if(this.cache.pulse!==h){this.cache.pulse=h;const g=Ht("radio-pulse");g.textContent=h,g.classList.toggle("cooling",h!=="READY")}const u=Nt(t.danger,0,1),d=Nt(t.cold,0,1);(Math.abs(u-this.lastDanger)>.025||Math.abs(d-this.lastCold)>.025)&&(this.lastDanger=u,this.lastCold=d,this.fxStatus.style.setProperty("--danger",(u*.82).toFixed(2)),this.fxStatus.style.setProperty("--cold",(d*.7).toFixed(2)));for(const{el:g,bearing:m}of this.compassLabels){const p=al(m+t.yawDeg);if(Math.abs(p)>82){g.style.display!=="none"&&(g.style.display="none");continue}g.style.display==="none"&&(g.style.display=""),g.style.left=`${50+p*.62}%`;const x=Nt((82-Math.abs(p))/16,0,1);g.style.opacity=String((m%90===0?.85:.5)*x)}const f=Ht("compass-target");if(t.targetRel!==null&&t.targetDistCompass!==null){const g=t.targetRel;Math.abs(g)<=80?(f.style.display="",f.style.left=`${Nt(50+g*.62,6,94)}%`,f.style.opacity=String(Nt((80-Math.abs(g))/12,0,1))):f.style.display="none",Ht("compass-caption").textContent=`${t.targetLabel.toUpperCase()} · ${Math.round(t.targetDistCompass)} M`}else f.style.display="none",Ht("compass-caption").textContent=t.inRelay?"THE RELAY · BELOW THE FOREST":"NO ACTIVE SIGNAL";const v=Ht("compass-home");t.homeRel!==null&&t.homeDist>8&&Math.abs(t.homeRel)<=80?(v.style.display="",v.style.left=`${Nt(50+t.homeRel*.62,6,94)}%`,v.style.opacity=String(.75*Nt((80-Math.abs(t.homeRel))/12,0,1))):v.style.display="none"}showRadio(t,e,n=9e3){window.clearTimeout(this.radioTimer);const i=Ht("radio-panel");i.classList.add("talking"),Ht("radio-speaker").textContent=t,Ht("radio-status").textContent="RECEIVING",Ht("radio-text").textContent=e,this.radioTimer=window.setTimeout(()=>{i.classList.remove("talking"),Ht("radio-speaker").textContent="CARRIER WAVE",Ht("radio-status").textContent="LISTENING",Ht("radio-text").textContent="Only the wind on this channel."},n)}clearRadio(){window.clearTimeout(this.radioTimer),Ht("radio-panel").classList.remove("talking"),Ht("radio-speaker").textContent="CARRIER WAVE",Ht("radio-status").textContent="LISTENING",Ht("radio-text").textContent="Only the wind on this channel."}toast(t,e="info",n=3200){for(;this.toastsEl.children.length>=3;)this.toastsEl.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${e}`,i.textContent=t,i.style.animationDuration="0.3s, 0.45s",i.style.animationDelay=`0s, ${(n/1e3).toFixed(2)}s`,this.toastsEl.appendChild(i),window.setTimeout(()=>i.remove(),n*1e3+600)}fadeTo(t,e=550){return this.fadeEl.style.transitionDuration=`${e}ms`,t?this.fadeEl.classList.remove("clear"):(this.fadeEl.offsetWidth,this.fadeEl.classList.add("clear")),new Promise(n=>window.setTimeout(n,e+40))}showNightOverlay(t,e,n,i,s){window.clearTimeout(this.nightTimer),this.nightActive=!0,this.nightStartedAt=Date.now(),this.nightCallback=s,Ht("night-kicker").textContent=`NIGHT ${Oi(t)}`,Ht("night-title").textContent=e,Ht("night-line").textContent=n;const r=Ht("night-lines");r.innerHTML="",i.forEach((a,l)=>{const c=document.createElement("li");c.textContent=a,c.style.animationDelay=`${.25+l*.18}s`,r.appendChild(c)}),this.nightOverlay.classList.add("active"),this.nightTimer=window.setTimeout(()=>this.dismissNightOverlay(),5200)}dismissNightOverlay(){if(!this.nightActive)return;this.nightActive=!1,window.clearTimeout(this.nightTimer),this.nightOverlay.classList.remove("active");const t=this.nightCallback;this.nightCallback=null,t&&t()}showModal(t,e){this.modal=t,this.modalRoot.innerHTML=e,this.modalRoot.classList.remove("hidden"),this.modalRoot.scrollTop=0}closeModal(){this.modal=null,this.modalRoot.classList.add("hidden"),this.modalRoot.innerHTML=""}closeEnding(){this.endingRoot.classList.add("hidden"),this.endingRoot.innerHTML="",this.endingRoot.classList.remove("become")}bindCancel(t=this.modalRoot){t.querySelectorAll('[data-action="cancel"]').forEach(e=>{e.addEventListener("click",()=>this.actions.onCancelModal())})}openBuildMenu(t){const e=pa.map(i=>{const s=sr[i];return`<span class="bank-chip"><i style="--c:${s.color}"></i><span>${s.short}</span>${t[i]}</span>`}).join(""),n=Ul.map(i=>{const s=Object.entries(i.cost).every(([a,l])=>t[a]>=(l??0)),r=Object.entries(i.cost).map(([a,l])=>{const c=a;return`<span class="cost-chip${t[c]<(l??0)?" missing":""}">${sr[c].name} ${l}</span>`}).join("");return`
        <button class="build-card" type="button" data-build="${i.id}" ${s?"":"disabled"}>
          <span class="bc-key">${i.hotkey}</span>
          <div class="bc-top">
            <span class="bc-icon">${fv[i.id]}</span>
            <span class="bc-name">${i.name}</span>
          </div>
          <div class="bc-tag">${i.tag}</div>
          <div class="bc-desc">${i.desc}</div>
          <div class="bc-cost">${r}</div>
        </button>`}).join("");this.showModal("build",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">CAMP WORKBENCH</div>
            <h2>What will you leave behind?</h2>
            <p class="sub">Everything you build becomes a memory. The forest may copy it after dark.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close workbench">✕</button>
        </div>
        <div class="sheet-meta-row">
          <div class="resource-bank">${e}</div>
          <span class="memory-note">SELECT A STRUCTURE TO PLACE IT IN THE WORLD</span>
        </div>
        <div class="build-grid">${n}</div>
        <div class="sheet-foot">
          <span class="foot-hint">1–9 QUICK SELECT · LEFT CLICK PLACE · RIGHT CLICK CANCEL · B / ESC CLOSE</span>
        </div>
      </div>`),this.modalRoot.querySelectorAll(".build-card").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.build;this.actions.onSelectBuild(s)})}),this.bindCancel()}openJournal(t,e){const n=new Set(t.clues),i=t.clues.length,s=na.map((h,u)=>{const d=or[h];if(!n.has(h))return`<div class="clue-item locked">
          <span class="clue-icon">?</span>
          <span class="clue-text"><strong>Unrecovered memory ${Oi(u+1)}</strong><small>Still out there in the dark.</small></span>
        </div>`;const f=d.kind==="core"?"CORE":d.kind==="recording"?"REC":"NOTE";return`<button class="clue-item${d.kind==="core"?" core":""}" type="button" data-clue="${h}">
        <span class="clue-icon">${f}</span>
        <span class="clue-text"><strong>${sn(d.title)}</strong><small>${sn(d.meta)}</small></span>
        <span class="clue-open">OPEN →</span>
      </button>`}).join(""),r=t.memory.buildsPlaced,a=Math.round(t.memory.distance),l=`
      <div class="jm-stats">
        <div class="jm-stat"><span>NIGHTS</span><strong>${t.memory.nightsSurvived+1}</strong></div>
        <div class="jm-stat"><span>STEPS</span><strong>${t.memory.steps}</strong></div>
        <div class="jm-stat"><span>DISTANCE</span><strong>${a} m</strong></div>
        <div class="jm-stat"><span>BUILDS</span><strong>${r}</strong></div>
      </div>`,c=h1.map(h=>`<li>${sn(h)}</li>`).join("");this.showModal("journal",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD JOURNAL · ${Oi(i)} / ${na.length} FRAGMENTS</div>
            <h2>What have you learned?</h2>
            <p class="sub">Read what you have found. Watch what the forest has learned from you.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close journal">✕</button>
        </div>
        <div class="journal-grid">
          <div class="clue-list">${s}</div>
          <div class="journal-memory">
            <div class="jm-title"><strong>FOREST MEMORY</strong><span>IMITATION ${Math.round(Nt(e,0,100))}%</span></div>
            <div class="heatmap-wrap"><canvas id="journal-heatmap" width="640" height="484"></canvas></div>
            <div class="heatmap-legend"><span>WHERE YOU WALK BECOMES WHERE IT BUILDS</span><span>N ↑</span></div>
            ${l}
            <ul class="insights">${c}</ul>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">TAB / ESC TO CLOSE</span>
          <button class="text-btn" type="button" data-action="cancel">CLOSE JOURNAL <span>→</span></button>
        </div>
      </div>`),this.modalRoot.querySelectorAll(".clue-item[data-clue]").forEach(h=>{h.addEventListener("click",()=>this.actions.onClueOpen(h.dataset.clue))}),this.bindCancel(),this.drawHeatmap(t)}drawHeatmap(t){const e=document.getElementById("journal-heatmap");if(!e)return;const n=e.getContext("2d");if(!n)return;const i=e.width,s=e.height,r=176,a=v=>(v+r/2)/r*i,l=v=>(v+r/2)/r*s;n.fillStyle="#041012",n.fillRect(0,0,i,s),n.strokeStyle="rgba(122,182,184,0.08)",n.lineWidth=1;for(let v=0;v<=11;v++){const g=v/11*i,m=v/11*s;n.beginPath(),n.moveTo(g,0),n.lineTo(g,s),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(i,m),n.stroke()}n.strokeStyle="rgba(122,182,184,0.09)";for(const v of[22,44,66,86])n.beginPath(),n.ellipse(a(0),l(0),v/r*i,v/r*s,0,0,Math.PI*2),n.stroke();const c=Object.entries(t.pathMemory);let h=1;for(const[,v]of c)h=Math.max(h,v);const u=4/r*i,d=4/r*s;for(const[v,g]of c){if(g<=0)continue;const[m,p]=v.split(",").map(Number);if(!Number.isFinite(m)||!Number.isFinite(p))continue;const x=m*4,y=p*4,M=Math.pow(Nt(g/h,0,1),.6),_=Math.round(45+M*210),w=Math.round(135+M*45),T=Math.round(165-M*80),C=.12+M*.78,b=a(x),S=l(y);b<-u||S<-d||b>i||S>s||(n.fillStyle=`rgba(${_},${w},${T},${C.toFixed(2)})`,n.fillRect(b,S,u-1,d-1))}const f=[[0,0,"CAMP","#ffb056"],[8,-46,"RANGER","#d6e5df"],[58,-10,"TOWER","#d6e5df"],[-56,-18,"ECHO","#d6e5df"],[36,-42,"RELAY","#d6e5df"]];n.font='600 15px "IBM Plex Mono", monospace';for(const[v,g,m,p]of f){const x=a(v),y=l(g);n.save(),n.translate(x,y),n.rotate(Math.PI/4),n.fillStyle=p,n.fillRect(-4,-4,8,8),n.restore(),n.fillStyle=p,n.textAlign="left",n.fillText(m,x+9,y+5)}n.strokeStyle="rgba(127,227,230,0.35)",n.lineWidth=1.5,n.strokeRect(.5,.5,i-1,s-1),n.fillStyle="rgba(127,227,230,0.5)",n.font='500 13px "IBM Plex Mono", monospace',n.textAlign="left",n.fillText("BLACKPINE SECTOR · 176 M",14,s-14)}openNote(t,e){const n=t.id,i=t.kind==="recording"||t.kind==="core",s=t.kind==="core"?"RECOVERED ECHO CORE":t.kind==="recording"?"AUDIO LOG // TRANSCRIPT":"RECOVERED DOCUMENT",r=i?`<div class="rec-bar"><div class="rec-wave" aria-hidden="true">${Array.from({length:22}).map(()=>"<i></i>").join("")}</div><span class="rec-label">PLAYBACK RECOVERED · TRANSCRIPT ONLY</span></div>`:"",a=t.kind==="core"?"MEMORY FRAGMENT SECURED":t.kind==="recording"?"RECORDING ARCHIVED":"DOCUMENT ARCHIVED";this.showModal("note",`<article class="paper-sheet${i?" recording":""}" data-clue-id="${n}">
        <div class="note-meta"><span>${s}</span><span>${sn(t.meta)}</span></div>
        <h2 class="note-title">${sn(t.title)}${e?'<span class="new-badge">NEW</span>':""}</h2>
        <div class="note-source">${sn(t.source)}</div>
        ${r}
        <div class="note-body">${pv(t.body)}</div>
        <div class="note-footer">
          <span class="note-tag">${a}</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE <span class="btn-arrow">→</span></button>
        </div>
      </article>`),this.bindCancel()}openRest(t,e){const n=dr(t),i=e.map(s=>`<li>${sn(s)}</li>`).join("");this.showModal("rest",`<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">LET THE NIGHT TURN</div>
            <h2>Rest until Night ${Oi(t)}?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel rest">✕</button>
        </div>
        <p class="sub">The fire will hold. When you wake, Night ${Oi(t)} — ${sn(n.title)} — will have already rearranged itself around what the forest remembers.</p>
        <ul class="confirm-list">${i}</ul>
        <div class="sheet-actions">
          <button class="btn ghost" type="button" data-action="cancel">NOT YET</button>
          <button class="btn primary" type="button" data-action="rest">CLOSE YOUR EYES <span class="btn-arrow">→</span></button>
        </div>
        <div class="foot-hint" style="margin-top:14px">YOU CAN ALSO LET THE NIGHT END NATURALLY AT DAWN.</div>
      </div>`),this.modalRoot.querySelector('[data-action="rest"]')?.addEventListener("click",()=>this.actions.onConfirmRest()),this.bindCancel()}openPause(t,e){const n=Math.round(t.sensitivity*100)/100,i=Math.round(t.volume*100);this.showModal("pause",`<div class="sheet narrow">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">SIGNAL HELD</div>
            <h2>Paused</h2>
            <p class="sub">${sn(e??"The forest waits. It is patient.")}</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Resume">✕</button>
        </div>
        <div class="pause-actions">
          <button class="btn primary full" type="button" data-pause="resume"><span>RESUME JOURNEY</span><span class="btn-arrow">→</span></button>
          <button class="btn ghost full" type="button" data-pause="title"><span>SAVE &amp; RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
        </div>
        <div class="settings-grid">
          <label class="setting-row"><span>Look sensitivity</span><input id="set-sens" type="range" min="0.4" max="2" step="0.05" value="${n}" /><output id="set-sens-out">${n.toFixed(2)}×</output></label>
          <label class="setting-row"><span>Master volume</span><input id="set-vol" type="range" min="0" max="100" step="1" value="${i}" /><output id="set-vol-out">${i}%</output></label>
        </div>
        <div class="foot-hint" style="margin-top:16px">YOUR PROGRESS IS SAVED AUTOMATICALLY AT KEY MOMENTS AND EVERY 15 SECONDS.</div>
      </div>`);const s={...t},r=document.getElementById("set-sens"),a=document.getElementById("set-vol");r.addEventListener("input",()=>{s.sensitivity=Number(r.value),Ht("set-sens-out").textContent=`${s.sensitivity.toFixed(2)}×`,this.actions.onSettingsChange({...s})}),a.addEventListener("input",()=>{s.volume=Number(a.value)/100,Ht("set-vol-out").textContent=`${Math.round(s.volume*100)}%`,this.actions.onSettingsChange({...s})}),this.modalRoot.querySelector('[data-pause="resume"]')?.addEventListener("click",()=>this.actions.onResume()),this.modalRoot.querySelector('[data-pause="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.bindCancel()}openManual(){this.showModal("manual",`<div class="sheet medium">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD MANUAL</div>
            <h2>How to survive the loop</h2>
            <p class="sub">Three nights. Three Echo Cores. One machine under the forest.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close manual">✕</button>
        </div>
        <div class="manual-grid">
          <div class="manual-block">
            <h3>The Loop</h3>
            <p>You wake beside a cold fire ring. Ranger Station 07 lies north. Recover Echo Core Alpha there, then build a campfire and rest to turn the night.</p>
            <p>On Night 02 the relay tower rises in the east and Echo Core Beta appears. On Night 03 the Echo Cabin rises in the west with Core Gamma. With all three cores, enter the Relay bunker in the north-east and face the Memory Engine.</p>
            <p><strong style="color:#d9f7f8">The forest remembers.</strong> Every structure you build may be copied outside your camp. Paths you walk often grow standing stones. Trees move, and resources move with them.</p>
          </div>
          <div class="manual-block">
            <h3>Controls</h3>
            <ul>
              <li><kbd>W A S D</kbd><span>Move. Hold <kbd>SHIFT</kbd> to run.</span></li>
              <li><kbd>MOUSE</kbd><span>Look around. Click the world if the cursor reappears.</span></li>
              <li><kbd>E</kbd><span>Interact: gather, read, take cores, rest, enter the Relay.</span></li>
              <li><kbd>F</kbd><span>Toggle your flashlight. A steady beam repels a Hollow.</span></li>
              <li><kbd>B</kbd><span>Open the camp workbench. <kbd>LMB</kbd> places, <kbd>RMB</kbd> cancels.</span></li>
              <li><kbd>TAB</kbd><span>Open the field journal and forest memory map.</span></li>
              <li><kbd>R</kbd><span>Radio pulse: reveal resources, push Hollow back.</span></li>
              <li><kbd>G</kbd><span>Eat a ration to restore hunger.</span></li>
            </ul>
          </div>
          <div class="manual-block">
            <h3>Staying Alive</h3>
            <p><strong>Warmth, Hunger, Resolve, Body.</strong> Cold and hunger drain your body. Stand near fire or lanterns to warm up. Eat rations from crates.</p>
            <p>Hollow figures stalk you outside safe light. Campfires and Hush Wards hold them back. A flashlight beam aimed at one for a moment, or a radio pulse, makes it retreat.</p>
          </div>
          <div class="manual-block">
            <h3>What the Forest Copies</h3>
            <p>It cannot invent. After each night it copies your built structures into cold glass echoes, raises stones along your most-used trail cells, and moves trees. Large camps leave a larger impression.</p>
            <p>You can end the loop in two ways. Both are waiting at the Memory Engine. Neither is free.</p>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">HEADPHONES RECOMMENDED · KEYBOARD + MOUSE REQUIRED</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE MANUAL</button>
        </div>
      </div>`),this.bindCancel()}openNewConfirm(){this.showModal("newgame",`<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">BEGIN AGAIN</div>
            <h2>Start a new arrival?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel">✕</button>
        </div>
        <p class="sub">A saved journey already exists. Starting over will erase your current camp, clues, and forest memory.</p>
        <ul class="confirm-list">
          <li>Your cabin and placed structures will be lost.</li>
          <li>Your journal and Echo Cores will reset.</li>
          <li>Night begins again at Night 01 — The Signal.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn ghost" type="button" data-action="cancel">KEEP MY JOURNEY</button>
          <button class="btn danger" type="button" data-newgame="confirm">BEGIN AGAIN</button>
        </div>
      </div>`),this.modalRoot.querySelector('[data-newgame="confirm"]')?.addEventListener("click",()=>this.actions.onConfirmNewGame()),this.bindCancel()}openDeath(t){this.showModal("death",`<div class="sheet narrow confirm-sheet">
        <div class="eyebrow" style="color:var(--red)">THE NIGHT CLOSED OVER YOU</div>
        <h2>The forest took you.</h2>
        <p class="sub">${sn(t??"Cold, hunger, or something in the trees caught up with you. The clearing still remembers your name.")}</p>
        <ul class="confirm-list">
          <li>You wake beside the cold fire ring.</li>
          <li>Warmth and body return to a weak flicker.</li>
          <li>You lose a quarter of what you carried.</li>
          <li>The forest does not forget. Your buildings remain.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn primary" type="button" data-death="respawn">WAKE BESIDE THE CLEARING <span class="btn-arrow">→</span></button>
        </div>
      </div>`),this.modalRoot.querySelector('[data-death="respawn"]')?.addEventListener("click",()=>this.actions.onRespawn())}openEndingChoice(){const t=["alpha","beta","gamma"].map(e=>`<span class="core-chip">◆ ${rl[e]}</span>`).join("");this.showModal("ending-choice",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">THE RELAY · MEMORY ENGINE</div>
            <h2>One last choice.</h2>
            <p class="sub">Three cores turn inside the engine. Wren's voice has gone quiet. The forest is listening for what you do next.</p>
          </div>
        </div>
        <div class="cores-installed"><span>CORES INSTALLED</span>${t}<span>· 3 / 3</span></div>
        <div class="ending-choice-grid">
          <div class="choice-card sever">
            <span class="choice-kicker">ENDING I</span>
            <h3>Sever the Loop</h3>
            <p>Break the anchor and let the archive collapse. The copied cabins, the borrowed fires, the voices it kept — all of it ends. Morning returns. You walk out with almost nothing, and almost nothing is yours.</p>
            <button class="btn primary" type="button" data-ending="sever"><span>SEVER THE LOOP</span><span class="btn-arrow">→</span></button>
          </div>
          <div class="choice-card become">
            <span class="choice-kicker">ENDING II</span>
            <h3>Become the Signal</h3>
            <p>Take Wren's place at the engine. The loop settles. Every lost thing the forest holds stays alive, and someone new will wake in a copied cabin tomorrow. You will guide them. You will never leave.</p>
            <button class="btn cyan" type="button" data-ending="become"><span>BECOME THE SIGNAL</span><span class="btn-arrow">→</span></button>
          </div>
        </div>
        <div class="sheet-foot">
          <span class="foot-hint">THIS CHOICE CANNOT BE UNDONE. BOTH ENDINGS ARE SAVED TO YOUR JOURNAL.</span>
        </div>
      </div>`),this.modalRoot.querySelectorAll("[data-ending]").forEach(e=>{e.addEventListener("click",()=>this.actions.onChooseEnding(e.dataset.ending))})}showEnding(t,e){const n=c1[t];this.closeModal(),this.hideHud(),this.endingRoot.className=`ending-root${t==="become"?" become":""}`;const i=n.paragraphs.map((s,r)=>`<p style="animation-delay:${(.7+r*.45).toFixed(2)}s">${sn(s)}</p>`).join("");this.endingRoot.innerHTML=`
      <div class="ending-inner">
        <div class="ending-kicker">${sn(n.kicker)}</div>
        <h2 class="ending-title">${sn(n.title)}</h2>
        <div class="ending-body">${i}</div>
        <div class="ending-last">${sn(n.lastLine)}</div>
        <div class="ending-stats">
          <div class="ending-stat"><span>NIGHTS SURVIVED</span><strong>${Oi(e.nights)}</strong></div>
          <div class="ending-stat"><span>FRAGMENTS</span><strong>${e.clues} / ${na.length}</strong></div>
          <div class="ending-stat"><span>STRUCTURES LEFT</span><strong>${e.builds}</strong></div>
          <div class="ending-stat"><span>WALKED</span><strong>${Math.round(e.distance)} m</strong></div>
          <div class="ending-stat"><span>ECHO CORES</span><strong>${e.cores} / 3</strong></div>
        </div>
        <div class="ending-actions">
          <button class="btn ghost" type="button" data-end="title"><span>RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
          <button class="btn ${t==="become"?"cyan":"primary"}" type="button" data-end="again"><span>BEGIN AGAIN</span><span class="btn-arrow">→</span></button>
        </div>
      </div>`,this.endingRoot.classList.remove("hidden"),this.endingRoot.scrollTop=0,this.endingRoot.querySelector('[data-end="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.endingRoot.querySelector('[data-end="again"]')?.addEventListener("click",()=>this.actions.onPlayAgain())}}class vv{ctx=null;master=null;sfx=null;noiseBuffer=null;windFilter=null;windGain=null;droneGain=null;padGain=null;fireGain=null;dangerGain=null;started=!1;volume=.7;muted=!1;firePopTimer=0;chimeTimer=6;heartTimer=0;env={fire:0,danger:0,cold:0,inRelay:!1};get ready(){return this.started&&!!this.ctx}async init(){if(this.started){this.ctx?.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.started=!0;const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=5,i.attack.value=.005,i.release.value=.25,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=.9,s.connect(n),this.sfx=s;const r=Math.floor(e.sampleRate*2),a=e.createBuffer(1,r,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<r;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a,this.buildWind(e,n),this.buildDrone(e,n),this.buildPad(e,n),this.buildFire(e,n),this.buildDanger(e,n),e.state==="suspended"&&await e.resume()}catch{this.started=!1,this.ctx=null}}loopNoise(t){const e=t.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(),e}lfo(t,e,n,i){const s=t.createOscillator(),r=t.createGain();s.frequency.value=e,r.gain.value=n,s.connect(r),r.connect(i),s.start()}buildWind(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.7;const s=t.createGain();s.gain.value=.14,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.061,180,i.frequency),this.lfo(t,.093,.045,s.gain),this.windFilter=i,this.windGain=s}buildDrone(t,e){const n=t.createGain();n.gain.value=.055;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=230,i.Q.value=.6,i.connect(n),n.connect(e),[43.65,65.41,87.31,110].forEach((r,a)=>{const l=t.createOscillator();l.type=a%2===0?"sine":"triangle",l.frequency.value=r*(1+(a===3?.0025:0));const c=t.createGain();c.gain.value=a===3?.16:.36,l.connect(c),c.connect(i),l.start(),a<2&&this.lfo(t,.031+a*.017,.1,c.gain)}),this.droneGain=n}buildPad(t,e){const n=t.createGain();n.gain.value=.035;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=640,i.Q.value=.4,i.connect(n),n.connect(e),[220,261.63,329.63,392,493.88].forEach((r,a)=>{const l=t.createOscillator();l.type="sine",l.frequency.value=r,l.detune.value=(a-2)*3.5;const c=t.createGain();c.gain.value=.11+(a===4?-.04:0),l.connect(c),c.connect(i),l.start(),this.lfo(t,.043+a*.021,.08,c.gain)}),this.lfo(t,.027,180,i.frequency),this.padGain=n}buildFire(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=720,i.Q.value=.55;const s=t.createGain();s.gain.value=0,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.8,170,i.frequency),this.fireGain=s}buildDanger(t,e){const n=t.createGain();n.gain.value=0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=150;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=38;const r=t.createOscillator();r.type="triangle",r.frequency.value=57.3;const a=t.createGain();a.gain.value=.35,s.connect(i),r.connect(a),a.connect(i),i.connect(n),n.connect(e),s.start(),r.start(),this.lfo(t,.19,.04,n.gain),this.dangerGain=n}setVolume(t,e){this.volume=Nt(t,0,1),this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08)}update(t,e){this.env=e;const n=this.ctx;if(!n||!this.started)return;const i=n.currentTime,s=Nt(e.fire,0,1),r=Nt(e.danger,0,1),a=e.inRelay?.065:.032+r*.018;if(this.fireGain?.gain.setTargetAtTime(s*.12,i,.25),this.dangerGain?.gain.setTargetAtTime(r*.14+e.cold*.05,i,.6),this.padGain?.gain.setTargetAtTime(a,i,1.4),this.windGain?.gain.setTargetAtTime(e.inRelay?.018:.13,i,1),this.droneGain?.gain.setTargetAtTime(e.inRelay?.085:.052,i,1.2),s>.12&&(this.firePopTimer-=t,this.firePopTimer<=0&&(this.firePopTimer=.08+Math.random()*.35,this.firePop(s))),this.chimeTimer-=t,this.chimeTimer<=0){this.chimeTimer=9+Math.random()*15;const c=[440,523.25,587.33,659.25,783.99,880],h=c[Math.floor(Math.random()*c.length)];this.tone(h,3.4,"sine",.022,h*.997,0,.8),Math.random()>.5&&this.tone(h*1.5,2.6,"sine",.011,h*1.5,.35,1)}if(r>.25||e.cold>.45){if(this.heartTimer-=t,this.heartTimer<=0){this.heartTimer=.82-Math.min(.25,r*.22);const c=.13*Math.max(r,e.cold*.8);this.thump(56,c),setTimeout(()=>this.thump(48,c*.72),160)}}else this.heartTimer=0}firePop(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuffer)return;const n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900+Math.random()*1800,i.Q.value=1.8;const s=e.createGain(),r=e.currentTime,a=(.025+Math.random()*.075)*t;s.gain.setValueAtTime(a,r),s.gain.exponentialRampToValueAtTime(1e-4,r+.06+Math.random()*.05),n.connect(i),i.connect(s),s.connect(this.sfx),n.start(r,Math.random(),.16)}thump(t,e){const n=this.ctx;if(!n||!this.sfx)return;const i=n.currentTime,s=n.createOscillator(),r=n.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.35,i),s.frequency.exponentialRampToValueAtTime(t*.72,i+.16),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),i+.018),r.gain.exponentialRampToValueAtTime(1e-4,i+.22),s.connect(r),r.connect(this.sfx),s.start(i),s.stop(i+.25)}tone(t,e,n,i,s,r=0,a=.01){const l=this.ctx;if(!l||!this.sfx)return;const c=l.currentTime+r,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(Math.max(20,t),c),s!==void 0&&h.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.sfx),h.start(c),h.stop(c+e+.05)}noiseBurst(t,e,n,i,s="bandpass",r=0){const a=this.ctx;if(!a||!this.sfx||!this.noiseBuffer)return;const l=a.currentTime+r,c=a.createBufferSource();c.buffer=this.noiseBuffer;const h=a.createBiquadFilter();h.type=s,h.frequency.value=e,h.Q.value=n;const u=a.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),l+.015),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(l,Math.random(),t+.05)}click(){this.tone(620,.06,"triangle",.04,440)}select(){this.tone(330,.09,"sine",.05,494),this.tone(660,.14,"sine",.03,880,.05)}pickup(t){const e={wood:220,stone:140,fiber:392,ember:587,ration:330}[t];this.noiseBurst(.09,e*2,1.1,.05),this.tone(e,.16,"triangle",.055,e*1.5,.02),t==="ember"&&this.tone(e*2,.6,"sine",.035,e*2.02,.06,.05)}build(){this.noiseBurst(.12,180,.7,.12,"lowpass"),this.tone(92,.18,"triangle",.09,58),this.noiseBurst(.08,1300,1.2,.05,"bandpass",.07),this.tone(392,.2,"sine",.035,587,.1)}deny(){this.tone(130,.12,"square",.025,96)}step(t){this.noiseBurst(t?.09:.12,t?320:230,.8,t?.07:.045,"lowpass"),this.noiseBurst(.04,1900,1,.012)}radioStart(){this.noiseBurst(.26,1500,.7,.055),this.tone(880,.05,"sine",.03,720,.02),this.tone(660,.06,"sine",.025,990,.1),this.noiseBurst(.14,900,.9,.035,"bandpass",.18)}pulse(){this.noiseBurst(.3,500,.6,.04),this.tone(880,.55,"sine",.085,440,.02,.02),this.tone(880,.9,"sine",.035,440,.34,.03),this.tone(1320,.4,"sine",.025,660,.18)}damage(){this.noiseBurst(.25,130,.8,.16,"lowpass"),this.tone(70,.35,"sawtooth",.07,42),this.noiseBurst(.12,2400,2,.05,"bandpass",.02)}corePickup(){[392,523.25,659.25,783.99].forEach((t,e)=>{this.tone(t,1.6,"sine",.055,t*1.002,e*.12,.04),this.tone(t*2,.9,"triangle",.015,t*2,e*.12+.02,.04)}),this.noiseBurst(.8,5e3,.8,.025,"highpass")}nightShift(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(164.8,e),n.frequency.exponentialRampToValueAtTime(55,e+2.6),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.1,e+.6),i.gain.exponentialRampToValueAtTime(1e-4,e+3.1),n.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+3.2),this.noiseBurst(2.4,320,.4,.1,"lowpass",.1),[659.25,587.33,440,329.63].forEach((s,r)=>{this.tone(s,2.2,"sine",.03,s*.995,.5+r*.32,.15)})}gainBurst(){this.noiseBurst(.08,2600,2,.05),this.tone(330,.12,"square",.03,495)}ending(){this.noiseBurst(2.8,180,.5,.09,"lowpass"),[110,220,277.18,329.63,440,554.37].forEach((t,e)=>{this.tone(t,5.5,"sine",.045,t,e*.28,1.4)})}}const ar="afterlight_save_v1",fu="afterlight_settings_v1",Mv=10,lh=.0022;function xv(o){return Ul[o]}function hl(){return{sensitivity:1,volume:.75,muted:!1}}function _v(){try{const o=localStorage.getItem(fu);if(!o)return hl();const t=JSON.parse(o);return{sensitivity:Nt(Number(t.sensitivity??1),.4,2),volume:Nt(Number(t.volume??.75),0,1),muted:!!(t.muted??!1)}}catch{return hl()}}function ch(o){try{localStorage.setItem(fu,JSON.stringify(o))}catch{}}function ul(o){return{version:1,night:1,timeLeft:Ss,inv:{...nu},hp:100,warmth:100,hunger:100,resolve:100,cores:{alpha:!1,beta:!1,gamma:!1},clues:["arrival"],builds:[],pathMemory:{},memory:{steps:0,distance:0,buildsPlaced:0,nightsSurvived:0,pulseCount:0},inRelay:!1,completed:null,flashlightOn:!0,settings:{...o},savedAt:Date.now(),player:{x:0,z:5.5,yaw:0,pitch:0}}}function hh(){try{const o=localStorage.getItem(ar);if(!o)return null;const t=JSON.parse(o);if(!t||t.version!==1)return null;const e=ul(hl()),n={...e.inv,...t.inv??{}},i={...e,...t,inv:n,cores:{...e.cores,...t.cores??{}},memory:{...e.memory,...t.memory??{}},clues:Array.isArray(t.clues)?t.clues:["arrival"],builds:Array.isArray(t.builds)?t.builds:[],pathMemory:t.pathMemory&&typeof t.pathMemory=="object"?t.pathMemory:{},player:{...e.player,...t.player??{}},settings:{...e.settings,...t.settings??{}}};return(typeof i.night!="number"||i.night<1)&&(i.night=1),(typeof i.timeLeft!="number"||i.timeLeft<=0)&&(i.timeLeft=Ss),i}catch{return null}}function js(o){return o*180/Math.PI}class yv{canvas;renderer;scene;camera;composer;bloom;ssao;bokeh;colorGrade;fx;world;ui;audio=new vv;state;settings;mode="title";hasSave=!1;savedCompleted=null;elapsed=0;lastFrame=performance.now();keys=new Set;player={x:0,z:5.5};yaw=0;pitch=0;velX=0;velZ=0;viewModel;bobPhase=0;bobAmp=0;fovCurrent=52;stepTimer=0;pathTimer=0;saveTimer=15;hudTimer=0;radioTimer=0;pulseCooldown=0;currentDanger=0;shake=0;warnAt={};transitioning=!1;busyFade=!1;dead=!1;endingOpen=!1;noteContext={fromJournal:!1};suppressUnlock=!1;pointerLocked=!1;dragging=!1;lockWarnShown=!1;buildMode=null;ghostValid=!1;buildMsg="";ghostX=0;ghostY=0;ghostZ=0;ghostRy=0;nextBuildId=1;shelterNotified=!1;deniedAt=0;interaction=null;radioQueue=[];radioBusy=!1;hudView;frameHandle=0;constructor(t){this.canvas=t,this.settings=_v(),this.state=ul(this.settings),this.renderer=new Kg({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});const e=Math.min(window.devicePixelRatio||1,1.6);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=fl,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=dh,this.scene=new Vh,this.camera=new cn(52,window.innerWidth/window.innerHeight,.06,260),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.world=new dv(this.scene),this.world.attachFlashlight(this.camera),this.world.setFlashlight(!1,!1,!1),this.fx=new O1(this.scene,this.camera,this.renderer,this.world),this.viewModel=new W1(this.camera);const n=new tn(1,1,{type:hn,samples:4});this.composer=new e1(this.renderer,n),this.composer.setPixelRatio(e),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new n1(this.scene,this.camera)),this.ssao=new ei(this.scene,this.camera,window.innerWidth,window.innerHeight),this.ssao.kernelRadius=10,this.ssao.minDistance=.002,this.ssao.maxDistance=.085,this.ssao.output=ei.OUTPUT.Default,this.composer.addPass(this.ssao),this.bloom=new Ls(new ht(window.innerWidth,window.innerHeight),.36,.5,.82),this.composer.addPass(this.bloom),this.bokeh=new r1(this.scene,this.camera,{focus:8,aperture:3e-4,maxblur:.005}),this.composer.addPass(this.bokeh),this.composer.addPass(new s1),this.colorGrade=new eu(z1),this.composer.addPass(this.colorGrade),this.maskTransparentInDepthPass(this.ssao),this.maskTransparentInDepthPass(this.bokeh),this.ui=new gv({onStartNew:()=>this.handleStartNew(),onContinue:()=>this.handleContinue(),onOpenManual:()=>{this.audio.init(),this.audio.click(),this.ui.openManual()},onToggleSound:()=>this.handleToggleSound(),onSelectBuild:i=>this.handleSelectBuild(i),onCancelModal:()=>this.handleCancelModal(),onResume:()=>this.handleResume(),onReturnTitle:()=>this.handleReturnTitle(),onConfirmRest:()=>this.handleConfirmRest(),onChooseEnding:i=>this.handleChooseEnding(i),onRespawn:()=>this.handleRespawn(),onPlayAgain:()=>this.handlePlayAgain(),onSettingsChange:i=>this.handleSettingsChange(i),onClueOpen:i=>this.handleClueOpen(i),onConfirmNewGame:()=>this.handleConfirmNewGame()}),this.hudView={night:1,timeLeft:Ss,objective:"",objectiveDetail:"",targetLabel:"",targetDist:null,hp:100,warmth:100,hunger:100,resolve:100,inv:{...nu},imitation:0,cores:{alpha:!1,beta:!1,gamma:!1},prompt:null,buildMode:null,ghostValid:!0,buildMsg:"",pulseCooldown:0,danger:0,cold:0,yawDeg:0,targetRel:null,targetDistCompass:null,homeRel:null,homeDist:0,inRelay:!1},this.bindEvents(),this.bootTitle(),this.installDebug(),this.lastFrame=performance.now(),this.loop()}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),document.addEventListener("pointerlockerror",()=>this.onPointerLockUnavailable()),window.addEventListener("mousemove",t=>{this.simRunning&&(document.pointerLockElement===this.canvas?this.applyLook(t.movementX||0,t.movementY||0):this.dragging&&!this.buildMode&&this.applyLook(t.movementX||0,t.movementY||0))}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("mousedown",t=>{this.simRunning&&(t.button===0?this.buildMode?this.tryPlaceBuild():document.pointerLockElement!==this.canvas&&(this.dragging=!0,this.requestPointerLock()):t.button===2&&this.buildMode&&this.cancelBuildMode())}),window.addEventListener("mouseup",()=>{this.dragging=!1})}maskTransparentInDepthPass(t){const e=t,n=e.render.bind(t),i=this.scene;e.render=(...s)=>{const r=[];i.traverse(a=>{if(!a.visible)return;const l=a,c=l.material,u=(Array.isArray(c)?c:c?[c]:[]).some(d=>d.transparent);(l.isMesh&&u||a.userData.noPostDepth===!0)&&r.push(a)});for(const a of r)a.visible=!1;try{n(...s)}finally{for(const a of r)a.visible=!0}}}handleResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.composer.setSize(t,e),this.bloom.setSize(t,e)}applyLook(t,e){const n=this.state.settings.sensitivity,i=Nt(t,-120,120),s=Nt(e,-120,120);this.yaw-=i*lh*n,this.pitch-=s*lh*n,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2),this.pitch=Nt(this.pitch,-1.32,1.32)}onPointerLockChange(){const t=document.pointerLockElement===this.canvas;if(this.pointerLocked=t,t){this.suppressUnlock=!1;return}if(this.suppressUnlock){this.suppressUnlock=!1;return}this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.endingOpen&&!this.dead&&!this.busyFade&&this.openPause("The forest waits. It is patient.")}onPointerLockUnavailable(){this.lockWarnShown||(this.lockWarnShown=!0,this.mode==="playing"&&this.ui.toast("Mouse capture is unavailable. Drag to look, or click the world to try again.","info",4200))}requestPointerLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onPointerLockUnavailable())}catch{this.onPointerLockUnavailable()}}releasePointerForModal(){this.keys.clear(),document.pointerLockElement===this.canvas&&(this.suppressUnlock=!0,document.exitPointerLock())}get simRunning(){return this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.busyFade&&!this.dead&&!this.endingOpen}onKeyDown(t){if(this.ui.modal==="build"){if(t.code==="KeyB"||t.code==="Tab"){t.preventDefault(),this.ui.closeModal(),this.handleResume();return}const e=/^Digit([1-9])$/.exec(t.code);if(e){const n=Number(e[1])-1,i=xv(n);i&&this.canAfford(i.id)?this.handleSelectBuild(i.id):this.audio.deny()}return}if(this.ui.modal==="journal"){(t.code==="Tab"||t.code==="KeyJ")&&(t.preventDefault(),this.handleCancelModal());return}if(!this.ui.modal&&!(this.mode!=="playing"||this.transitioning||this.dead||this.endingOpen))switch(t.code){case"KeyW":case"KeyA":case"KeyS":case"KeyD":case"ShiftLeft":case"ShiftRight":case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":this.keys.add(t.code),t.code.startsWith("Arrow")&&t.preventDefault();break;case"KeyE":t.repeat||this.handleInteract();break;case"KeyF":t.repeat||this.toggleFlashlight();break;case"KeyB":t.repeat||this.openBuildWorkbench();break;case"Tab":case"KeyJ":t.preventDefault(),t.repeat||this.openJournal();break;case"KeyR":t.repeat||this.doRadioPulse();break;case"KeyG":t.repeat||this.eatRation();break;case"Escape":document.pointerLockElement||this.openPause("The forest waits. It is patient.");break}}onKeyUp(t){this.keys.delete(t.code)}bootTitle(){const t=hh();this.hasSave=t!==null,this.savedCompleted=t?.completed??null,this.mode="title",this.ui.setTitle(this.hasSave,this.savedCompleted!==null,this.settings.muted),this.world.setFlashlight(!1,!1,!1),this.camera.fov=52,this.camera.updateProjectionMatrix(),this.ui.fadeTo(!1,950)}handleStartNew(){if(this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click(),this.hasSave||this.savedCompleted){this.ui.openNewConfirm();return}this.startFresh()}handleConfirmNewGame(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();try{localStorage.removeItem(ar)}catch{}this.hasSave=!1,this.savedCompleted=null,this.startFresh()}startFresh(){this.state=ul(this.settings),this.settings={...this.settings},this.state.settings={...this.settings},this.beginSession(!0)}handleContinue(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();const t=hh();if(!t){this.startFresh();return}t.settings={...this.settings},this.state=t,this.hasSave=!0,this.beginSession(!1)}beginSession(t){if(this.ui.closeEnding(),this.ui.closeModal(),this.mode="playing",this.endingOpen=!1,this.dead=!1,this.transitioning=!1,this.busyFade=!1,this.noteContext.fromJournal=!1,this.keys.clear(),this.radioQueue=[],this.radioBusy=!1,this.radioTimer=0,this.introQueue=[],this.pulseCooldown=0,this.currentDanger=0,this.velX=0,this.velZ=0,this.shake=0,this.warnAt={},this.buildMode=null,this.world.setGhost(null),this.state.settings={...this.settings},this.state.player={...this.state.player},t)this.world.clearBuilds(),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.shelterNotified=!1;else{this.player.x=this.state.player.x,this.player.z=this.state.player.z,this.yaw=this.state.player.yaw,this.pitch=this.state.player.pitch,this.shelterNotified=this.state.builds.some(e=>e.type==="wall"||e.type==="floor");for(const e of this.state.builds)this.world.addBuild({...e})}this.nextBuildId=this.state.builds.length+1,this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.setRelayActive(this.state.inRelay),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.camera.rotation.order="YXZ",this.fovCurrent=72,this.camera.fov=72,this.camera.updateProjectionMatrix(),this.ui.showHud(),this.ui.setMuted(this.settings.muted),this.ui.clearRadio(),this.audio.setVolume(this.settings.volume,this.settings.muted),this.saveTimer=15,this.hudTimer=0,this.lastFrame=performance.now(),t?(this.introQueue=gn.intro.map(e=>({speaker:e.speaker,text:e.text,duration:Math.max(5200,2800+e.text.length*42)})),this.save()):(this.queueRadio({speaker:"WREN",text:"Signal reacquired. The forest kept your place. Keep moving.",duration:5600}),this.ui.toast(`NIGHT ${String(this.state.night).padStart(2,"0")} — ${dr(this.state.night).title}`,"memory",3600)),this.requestPointerLock(),this.ui.fadeTo(!1,750)}introQueue=[];handleToggleSound(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.settings.muted=!this.settings.muted,this.state.settings={...this.settings,muted:this.settings.muted},this.audio.setVolume(this.settings.volume,this.settings.muted),ch(this.settings),this.ui.setMuted(this.settings.muted),this.settings.muted&&this.ui.clearRadio()}handleSettingsChange(t){this.settings={...t},this.state.settings={...this.settings},this.audio.setVolume(this.settings.volume,this.settings.muted),ch(this.settings)}openPause(t){this.mode!=="playing"||this.ui.modal||this.transitioning||this.endingOpen||this.dead||(this.releasePointerForModal(),this.audio.click(),this.ui.openPause(this.settings,t))}save(){if(this.mode==="playing"){this.state.player={x:this.player.x,z:this.player.z,yaw:this.yaw,pitch:this.pitch},this.state.settings={...this.settings},this.state.savedAt=Date.now();try{localStorage.setItem(ar,JSON.stringify(this.state)),this.hasSave=!0}catch{}}}handleReturnTitle(){this.save(),this.releasePointerForModal(),window.location.reload()}handlePlayAgain(){try{localStorage.removeItem(ar)}catch{}window.location.reload()}handleCancelModal(){if(this.mode==="title"){this.ui.closeModal(),this.audio.click();return}const t=this.ui.modal;if(t==="note"&&this.noteContext.fromJournal){this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation());return}t==="pause"&&this.ui.modal!=="pause"||(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.mode==="playing"&&!this.transitioning&&!this.endingOpen&&this.requestPointerLock())}handleResume(){this.mode==="playing"&&(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.requestPointerLock())}handleClueOpen(t){const e=or[t];e&&(this.noteContext.fromJournal=!0,this.audio.click(),e.kind!=="note"&&this.audio.radioStart(),this.ui.openNote(e,!1))}queueRadio(t,e=!1,n){const i="duration"in t&&typeof t.duration=="number",s={speaker:t.speaker,text:t.text,duration:i?t.duration:n??Math.max(5200,2800+t.text.length*42)};this.introQueue=[],e?this.radioQueue.unshift(s):this.radioQueue.push(s)}startRadio(t){this.radioBusy=!0,this.radioTimer=t.duration/1e3+.35,this.ui.showRadio(t.speaker,t.text,t.duration),this.audio.radioStart()}updateRadio(t){this.radioBusy&&(this.radioTimer-=t,this.radioTimer<=0&&(this.radioBusy=!1)),this.radioBusy||(this.radioQueue.length>0?this.startRadio(this.radioQueue.shift()):this.introQueue.length>0&&this.startRadio(this.introQueue.shift()))}canAfford(t){const e=to[t].cost;return Object.entries(e).every(([n,i])=>this.state.inv[n]>=(i??0))}payCost(t){const e=to[t].cost;for(const[n,i]of Object.entries(e))this.state.inv[n]-=i??0}handleSelectBuild(t){if(!this.canAfford(t)){this.audio.deny(),this.ui.toast(`Missing resources for ${to[t].name}.`,"warn",1900);return}this.ui.closeModal(),this.audio.select(),this.startBuildMode(t),this.requestPointerLock()}startBuildMode(t){this.cancelBuildMode(!1),this.buildMode=t,this.ghostValid=!0,this.buildMsg="Left click to place · it will remember this.",this.world.setGhost(t),this.updateBuildGhost()}cancelBuildMode(t=!0){this.buildMode&&(this.buildMode=null,this.ghostValid=!1,this.buildMsg="",this.world.setGhost(null),t&&this.audio.click())}openBuildWorkbench(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.ui.openBuildMenu(this.state.inv))}updateBuildGhost(){if(!this.buildMode)return;const t=this.buildMode,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);let i=this.player.x+e*4.3,s=this.player.z+n*4.3;const r=t==="floor"||t==="wall"||t==="door"||t==="roof",a=r||t==="bed"?2:1;i=Math.round(i/a)*a,s=Math.round(s/a)*a;const l=r?Math.round(this.yaw/(Math.PI/2))*(Math.PI/2):Math.round(this.yaw/(Math.PI/6))*(Math.PI/6),c=this.world.placementY(t,i,s),h=this.world.canPlaceAt(t,i,s,l,this.player.x,this.player.z),u=this.canAfford(t);this.ghostX=i,this.ghostY=c,this.ghostZ=s,this.ghostRy=l,this.ghostValid=!h&&u,this.buildMsg=u?h??"Left click to place · it will remember this.":"Not enough resources. Right-click to leave build mode.",this.world.positionGhost(i,c,s,l),this.world.setGhostValid(this.ghostValid)}tryPlaceBuild(){if(!this.buildMode)return;if(this.updateBuildGhost(),!this.ghostValid){this.audio.deny(),this.elapsed-this.deniedAt>.7&&(this.deniedAt=this.elapsed,this.buildMsg&&this.ui.toast(this.buildMsg,"warn",1700));return}const t=this.buildMode,e=to[t];this.payCost(t);const n={id:`build-${this.nextBuildId++}`,type:t,x:this.ghostX,y:this.ghostY,z:this.ghostZ,ry:this.ghostRy};this.state.builds.push(n),this.state.memory.buildsPlaced++,this.world.addBuild(n),this.audio.build(),this.ui.toast(`${e.name} built`,"good",2e3),t==="campfire"?(this.queueRadio(gn.campfire),this.cancelBuildMode(!1)):(t==="wall"||t==="floor"||t==="roof"||t==="door")&&!this.shelterNotified&&(this.shelterNotified=!0,this.queueRadio(gn.shelter)),this.save()}openJournal(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation()))}computeImitation(){const t=this.state;let e=0;for(const l of Object.values(t.pathMemory))e=Math.max(e,l);const n=Object.keys(t.pathMemory).length,i=Math.min(22,e*.5+n*.18),s=Math.min(46,t.builds.length*4.5),r=Math.max(0,t.night-1)*15,a=Math.min(4,t.memory.pulseCount*.6);return Math.round(Nt(r+s+i+a+(t.inRelay?6:0),0,100))}allCores(){return this.state.cores.alpha&&this.state.cores.beta&&this.state.cores.gamma}countCores(){return Number(this.state.cores.alpha)+Number(this.state.cores.beta)+Number(this.state.cores.gamma)}addClue(t){return this.state.clues.includes(t)?!1:(this.state.clues.push(t),t==="relay_note"&&(this.state.resolve=Math.min(100,this.state.resolve+8)),!0)}openNoteModal(t,e,n){this.noteContext.fromJournal=n;const i=or[t];i.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(i,e)}openJournalNote(t){this.noteContext.fromJournal=!0;const e=or[t];e.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(e,!1)}collectNode(t){if(!t.active)return;const e=t.type,n=t.amount;this.world.collectNode(t),this.state.inv[e]+=n,this.audio.pickup(e);const i=sr[e];this.ui.toast(e==="ration"?`Supply crate searched · Ration +${n}`:`${i.name} +${n}`,e==="ember"?"good":"info",1800),e==="ration"&&(this.state.memory.pulseCount=this.state.memory.pulseCount),this.save()}readNote(t){const e=this.addClue(t);e&&this.save(),this.releasePointerForModal(),this.openNoteModal(t,e,!1)}collectCore(t){this.state.cores[t]||(this.state.cores[t]=!0,this.world.setCoreVisible(t,!1),this.addClue(t),this.state.resolve=Math.min(100,this.state.resolve+18),this.audio.corePickup(),this.allCores()?(this.world.setBunkerUnlocked(!0),this.queueRadio(gn.gamma,!0)):t==="alpha"?this.queueRadio(gn.alpha,!0):t==="beta"&&this.queueRadio(gn.beta,!0),this.save(),this.releasePointerForModal(),this.openNoteModal(t,!0,!1),this.ui.toast(`${rl[t]} recovered`,"good",2600))}interactBunker(){this.allCores()?this.enterRelay():(this.audio.deny(),this.ui.toast(`The keypad blinks red. Three Echo Cores are required (${this.countCores()} / 3).`,"warn",3e3))}async enterRelay(){if(this.transitioning||this.busyFade)return;this.cancelBuildMode(!1),this.keys.clear(),this.releasePointerForModal(),this.busyFade=!0,this.audio.click(),await this.ui.fadeTo(!0,620),this.state.inRelay=!0;const t=this.world.getRelayEntry();this.player.x=t.x,this.player.z=t.z,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.interaction=null,this.world.setFocusedNode(null),this.world.setRelayActive(!0),this.world.setFlashlight(!0,this.state.flashlightOn,!0),this.busyFade=!1;const e=this.addClue("relay_note");this.save(),this.releasePointerForModal(),this.openNoteModal("relay_note",e,!1),this.queueRadio({speaker:"WREN",text:"You are inside. The engine is listening. Whatever it offers you now — choose with your eyes open.",duration:6500},!0),this.ui.fadeTo(!1,720)}openRestModal(){if(!this.simRunning)return;this.cancelBuildMode(!1);const t=this.state.night+1,e=["Wounds, warmth, hunger and resolve recover partly.","Gathered resources return to the forest."];t===2?e.push("Relay Tower 07 will rise in the east, holding Echo Core Beta."):t===3?e.push("The Echo Cabin and the Relay bunker will surface. Echo Core Gamma waits inside."):e.push("The forest will rearrange itself around your habits."),this.releasePointerForModal(),this.audio.click(),this.ui.openRest(t,e)}handleConfirmRest(){this.ui.closeModal(),this.audio.click(),this.advanceNight(!0)}async advanceNight(t){if(this.transitioning||this.endingOpen||this.dead)return;this.transitioning=!0,this.keys.clear(),this.cancelBuildMode(!1),this.releasePointerForModal(),this.interaction=null,this.world.setFocusedNode(null),this.audio.click(),await this.ui.fadeTo(!0,600);const e=this.state.night+1;this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.state.night=e,this.state.timeLeft=Ss,this.state.memory.nightsSurvived=Math.max(this.state.memory.nightsSurvived,e-1),this.state.hp=Math.min(100,this.state.hp+(t?32:20)),this.state.warmth=Math.min(100,this.state.warmth+55),this.state.hunger=Math.min(100,this.state.hunger+16),this.state.resolve=100,this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.bobPhase=0,this.currentDanger=0,this.shake=0,this.pulseCooldown=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.world.resetResources();const n=this.world.applyNight(e,this.state);this.world.spawnHollows(e),this.save();const i=dr(e);this.ui.fadeTo(!1,520),this.ui.showNightOverlay(e,i.title,i.line,n.lines,()=>{this.transitioning=!1,e===2?this.queueRadio(gn.night2,!0):e===3?this.queueRadio(gn.night3,!0):this.state.completed===null&&!this.allCores()&&this.queueRadio({speaker:"WREN",text:"It is still copying you. The loop has not let go. Find the Relay and finish this.",duration:6e3},!0),this.requestPointerLock()})}openEndingChoiceModal(){if(!this.allCores()){this.audio.deny(),this.ui.toast("The engine is silent. Three Echo Cores are required.","warn",2800);return}this.releasePointerForModal(),this.audio.select(),this.ui.openEndingChoice()}handleChooseEnding(t){this.state.completed||(this.state.completed=t,this.savedCompleted=t,this.endingOpen=!0,this.noteContext.fromJournal=!1,this.keys.clear(),this.save(),this.playEnding(t))}async playEnding(t){this.audio.ending(),await this.ui.fadeTo(!0,720),this.ui.showEnding(t,{nights:this.state.night,clues:this.state.clues.length,builds:this.state.memory.buildsPlaced,distance:this.state.memory.distance,cores:this.countCores()}),this.ui.fadeTo(!1,1400)}doRadioPulse(){if(!this.simRunning||this.state.inRelay)return;if(this.pulseCooldown>0){this.audio.deny();return}this.pulseCooldown=Mv,this.audio.pulse();const t=this.state.builds.filter(i=>i.type==="beacon").length,e=this.world.triggerPulse(new D(this.player.x,0,this.player.z),Math.min(30,t*12),this.elapsed);this.state.memory.pulseCount++,this.state.resolve=Math.min(100,this.state.resolve+5);const n=[`${e.revealed} source${e.revealed===1?"":"s"} marked`];e.repelled>0&&n.push(`${e.repelled} Hollow repelled`),this.ui.toast(`RADIO PULSE · ${n.join(" · ")}`,"memory",2600),e.repelled>0&&(this.queueRadio(gn.repelled,!0),this.audio.gainBurst()),this.save()}eatRation(){if(this.simRunning){if(this.state.inv.ration<=0){this.audio.deny(),this.ui.toast("No rations left. Search supply crates at the landmarks.","warn",2400);return}if(this.state.hunger>=99){this.audio.deny(),this.ui.toast("You are not hungry yet.","info",1600);return}this.state.inv.ration--,this.state.hunger=Math.min(100,this.state.hunger+34),this.state.warmth=Math.min(100,this.state.warmth+4),this.audio.pickup("ration"),this.ui.toast("Ration eaten · hunger restored","good",2e3),this.save()}}toggleFlashlight(){this.simRunning&&(this.state.flashlightOn=!this.state.flashlightOn,this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.audio.click(),this.ui.toast(`Flashlight ${this.state.flashlightOn?"on":"off"}`,"info",1200))}applyHollowHit(t){this.state.hp=Nt(this.state.hp-t,0,100),this.state.resolve=Nt(this.state.resolve-12,0,100),this.shake=Math.max(this.shake,.75),this.audio.damage(),this.ui.toast("Something cold closes around you.","warn",2e3),this.state.hp<=0&&this.triggerDeath("Something in the pines caught you.")}triggerDeath(t){this.dead||(this.dead=!0,this.cancelBuildMode(!1),this.interaction=null,this.world.setFocusedNode(null),this.keys.clear(),this.releasePointerForModal(),this.audio.damage(),this.ui.openDeath(t))}handleRespawn(){this.ui.closeModal(),this.dead=!1,this.keys.clear();const t=this.state.inv;["wood","stone","fiber","ember"].forEach(e=>{t[e]=Math.floor(t[e]*.75)}),t.ration>1&&(t.ration-=1),this.state.hp=62,this.state.warmth=58,this.state.hunger=55,this.state.resolve=76,this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.currentDanger=0,this.shake=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.queueRadio(gn.rescue,!0),this.audio.pickup("ration"),this.save(),this.requestPointerLock()}handleInteract(){!this.interaction||!this.simRunning||(this.audio.click(),this.interaction.action())}lookDir=new D(0,0,-1);gradeState={focus:8,lift:[0,0,0],gain:[1,1,1],shadow:[0,0,0],highlight:[0,0,0],contrast:1.06,saturation:1.04,vignette:.32,grain:.028,aberration:.0014};updatePostFx(t){const e=this.mode==="title",n=Nt(this.state.night,1,3),i=this.gradeState,s={focus:e?6.4:t?4.8:8.2,lift:e?[.004,.008,.013]:t?[0,.008,.006]:[0,.006,.011],gain:e?[1.02,1.01,.992]:t?[.98,1.02,1]:n===2?[1,1.018,1.022]:n>=3?[1.034,1.006,.976]:[1.024,1.015,.988],shadow:t?[0,.03,.024]:n===2?[.018,.008,.048]:n>=3?[.032,0,.036]:[0,.022,.042],highlight:t?[.018,.038,.036]:n===2?[0,.032,.04]:n>=3?[.06,.026,.008]:[.06,.032,0],contrast:e?1.12:t?1.1:1.12,saturation:e?1.1:t?1:n>=3?1.13:1.12,vignette:e?.36:t?.42:.3,grain:e?.03:.025,aberration:e?.0017:t?.0022:.0014},r=.07;i.focus+=(s.focus-i.focus)*r;for(let c=0;c<3;c++)i.lift[c]+=(s.lift[c]-i.lift[c])*r,i.gain[c]+=(s.gain[c]-i.gain[c])*r,i.shadow[c]+=(s.shadow[c]-i.shadow[c])*r,i.highlight[c]+=(s.highlight[c]-i.highlight[c])*r;i.contrast+=(s.contrast-i.contrast)*r,i.saturation+=(s.saturation-i.saturation)*r,i.vignette+=(s.vignette-i.vignette)*r,i.grain+=(s.grain-i.grain)*r,i.aberration+=(s.aberration-i.aberration)*r;const a=this.bokeh.uniforms;a.focus.value=i.focus,a.aperture.value=e?58e-5:t?34e-5:3e-4,a.maxblur.value=e?.0078:t?.0042:.0048;const l=this.colorGrade.uniforms;l.uTime.value=this.elapsed,l.uLift.value=i.lift,l.uGain.value=i.gain,l.uShadowTint.value=i.shadow,l.uHighlightTint.value=i.highlight,l.uContrast.value=i.contrast,l.uSaturation.value=i.saturation,l.uVignette.value=i.vignette,l.uGrain.value=i.grain,l.uAberration.value=i.aberration}loop=()=>{this.frameHandle=requestAnimationFrame(this.loop);const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastFrame)/1e3));if(this.lastFrame=t,this.elapsed+=e,this.mode==="title"){this.updateTitleCamera(),this.world.updateVisuals(e,this.elapsed,this.camera.position,!1),this.fx.update(e,this.elapsed,this.camera.position,!1,!0,!1),this.viewModel.update(e,this.elapsed,{visible:!1,yaw:0,pitch:0,bobPhase:0,bobAmp:0,sprint:!1,flashOn:!1}),this.fx.prepareRefraction(this.renderer,this.camera,!0),this.updatePostFx(!1),this.audio.ready&&this.audio.update(e,{fire:0,danger:0,cold:0,inRelay:!1}),this.composer.render();return}this.simRunning&&this.updateGame(e);const n=this.state.inRelay;this.world.updateVisuals(e,this.elapsed,this.camera.position,n),this.fx.update(e,this.elapsed,this.camera.position,n,!1,this.world.isFlashlightOn());const i=this.mode==="playing"&&!this.ui.modal&&!n&&!this.dead&&!this.endingOpen&&!this.transitioning;this.viewModel.update(e,this.elapsed,{visible:i,yaw:this.yaw,pitch:this.pitch,bobPhase:this.bobPhase,bobAmp:this.bobAmp,sprint:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),flashOn:this.state.flashlightOn});const s=this.viewModel.root.visible;if(this.viewModel.root.visible=!1,this.fx.prepareRefraction(this.renderer,this.camera,!n),this.viewModel.root.visible=s,this.updatePostFx(n),this.audio.ready){const r=this.world.getSafeStatus(this.player.x,this.player.z,this.state.inRelay);this.audio.update(e,{fire:this.simRunning?r.fireLevel:0,danger:this.simRunning?this.currentDanger:0,cold:this.simRunning?Nt((32-this.state.warmth)/32,0,1):0,inRelay:this.state.inRelay})}this.composer.render()};updateTitleCamera(){Math.abs(this.camera.fov-52)>.01&&(this.camera.fov=52,this.camera.updateProjectionMatrix());const t=this.elapsed,e=6.3+Math.sin(t*.045)*1.7,n=12.7+Math.cos(t*.038)*.8,i=this.world.terrainHeight(e,n)+2.55+Math.sin(t*.21)*.12;this.camera.position.set(e,i,n),this.camera.up.set(0,1,0);const s=-2.8+Math.sin(t*.06)*.9,r=-13,a=this.world.terrainHeight(s,r)+3.7;this.camera.lookAt(s,a,r)}updateGame(t){const e=this.state;if(e.timeLeft=Math.max(0,e.timeLeft-t),e.timeLeft<=0){this.advanceNight(!1);return}this.pulseCooldown=Math.max(0,this.pulseCooldown-t);const n=(this.keys.has("ArrowLeft")?1:0)-(this.keys.has("ArrowRight")?1:0),i=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0);n!==0&&(this.yaw+=n*1.95*t,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2)),i!==0&&(this.pitch=Nt(this.pitch+i*1.15*t,-1.32,1.32));const s=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),r=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),a=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),h=-Math.sin(this.yaw);let u=a*s+c*r,d=l*s+h*r;const f=Math.hypot(u,d);f>.001&&(u/=f,d/=f);const v=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&s>0&&f>.001,g=e.inRelay?v?4.1:3.3:v?5.8:3.6,m=u*g,p=d*g,x=Math.min(1,t*(f>.001?11:14));this.velX+=(m-this.velX)*x,this.velZ+=(p-this.velZ)*x;const y=this.player.x+this.velX*t,M=this.player.z+this.velZ*t,_=this.world.resolveMovement(this.player.x,this.player.z,y,M,.4,e.inRelay),w=Math.hypot(_.x-this.player.x,_.z-this.player.z);this.player.x=_.x,this.player.z=_.z;const C=(t>0?w/t:0)>.4;if(e.memory.distance+=w,C?(this.bobPhase+=t*(v?12.5:8.6),this.bobAmp+=(1-this.bobAmp)*Math.min(1,t*8)):this.bobAmp+=(0-this.bobAmp)*Math.min(1,t*8),C&&!e.inRelay){if(this.pathTimer-=t,this.pathTimer<=0){this.pathTimer=.26;const Y=Math.floor(this.player.x/4),J=Math.floor(this.player.z/4),ut=`${Y},${J}`;e.pathMemory[ut]=(e.pathMemory[ut]??0)+1}this.stepTimer-=t,this.stepTimer<=0&&(this.audio.step(v),e.memory.steps++,this.stepTimer=v?.31:.45)}else C||(this.stepTimer=Math.min(this.stepTimer,.08));const b=e.inRelay?fr:this.world.terrainHeight(this.player.x,this.player.z),S=Math.sin(this.bobPhase*2)*.032*this.bobAmp*(v?1.3:1);this.camera.position.set(this.player.x,b+jc+S,this.player.z);let A=0,P=0,L=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.1);const Y=this.shake;A=Math.sin(this.elapsed*53)*.03*Y,P=Math.cos(this.elapsed*47)*.025*Y,L=Math.sin(this.elapsed*39)*.028*Y}this.camera.rotation.set(this.pitch+P,this.yaw+A,Math.sin(this.bobPhase)*.007*this.bobAmp+L);const U=Math.cos(this.pitch);this.lookDir.set(-Math.sin(this.yaw)*U,Math.sin(this.pitch),-Math.cos(this.yaw)*U).normalize();const F=C&&v?76:72;Math.abs(this.camera.fov-F)>.02&&(this.fovCurrent+=(F-this.fovCurrent)*Math.min(1,t*5),this.camera.fov=this.fovCurrent,this.camera.updateProjectionMatrix());const z=this.world.getSafeStatus(this.player.x,this.player.z,e.inRelay),B=this.world.updateHollows(t,this.elapsed,this.camera.position,this.lookDir,e.flashlightOn,z,e.inRelay,e.night),N=e.inRelay?0:B.danger;if(N>this.currentDanger?this.currentDanger+=(N-this.currentDanger)*Math.min(1,t*4.5):this.currentDanger=Math.max(N,this.currentDanger-t*1.8),B.damage>0&&this.applyHollowHit(B.damage),B.repelled>0&&(this.state.resolve=Math.min(100,this.state.resolve+6),this.audio.gainBurst(),this.ui.toast("Hollow repelled by the beam","good",1800)),!this.dead){e.inRelay?e.warmth+=4.2*t:z.fireLevel>.025?e.warmth+=(1.2+z.fireLevel*9.5)*t:e.warmth-=.48*t,e.warmth=Nt(e.warmth,0,100),e.hunger-=(.2+(C&&v?.13:0))*t,e.hunger=Nt(e.hunger,0,100),e.inRelay?e.resolve+=4.5*t:z.safe?e.resolve+=(1+z.fireLevel*2.6)*t:e.resolve+=(.22-this.currentDanger*5.2)*t,e.resolve=Nt(e.resolve,0,100);let Y="";e.warmth<=12&&(e.hp-=2*t,Y="The cold took you."),e.hunger<=10&&(e.hp-=1.4*t,Y="Hunger took you."),e.resolve<=1&&(e.hp-=1*t,Y="Your mind slipped beneath the dark."),z.nearFire&&e.hunger>35&&e.warmth>45&&(e.hp=Math.min(100,e.hp+.55*t)),e.inRelay&&(e.hp=Math.min(100,e.hp+.45*t)),e.hp=Nt(e.hp,0,100),e.hp<=0?this.triggerDeath(Y||"The night closed over you."):this.lowStatWarnings()}this.buildMode&&this.updateBuildGhost(),this.updateInteraction(),this.updateRadio(t),this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.07,this.refreshHud()),this.saveTimer-=t,this.saveTimer<=0&&(this.saveTimer=15,this.save())}lowStatWarnings(){const t=this.state,e=n=>this.elapsed-(this.warnAt[n]??-999)>58;t.warmth<28&&e("warmth")?(this.warnAt.warmth=this.elapsed,this.queueRadio(gn.lowWarmth,!0)):t.hunger<22&&e("hunger")?(this.warnAt.hunger=this.elapsed,this.queueRadio(gn.lowHunger,!0)):t.resolve<26&&e("resolve")&&(this.warnAt.resolve=this.elapsed,this.queueRadio(gn.lowResolve,!0))}updateInteraction(){if(this.buildMode){this.interaction=null,this.world.setFocusedNode(null);return}const t=this.camera.position,e=this.lookDir,n=[],i=(r,a,l,c,h,u)=>{const d=a-t.x,f=l-t.y,v=c-t.z,g=Math.hypot(d,f,v);if(g>h||g<.05)return;const m=(d*e.x+f*e.y+v*e.z)/g;m<u||n.push({it:r,score:m*2-g*.08})},s=this.state;if(s.inRelay){const r=this.world.getTerminalPos();i({kind:"terminal",label:"Use the Memory Engine",x:r.x,z:r.z,action:()=>this.openEndingChoiceModal()},r.x,r.y,r.z,5.4,.12)}else{for(const a of this.world.nodes){if(!a.active||Me(a.x,a.z,this.player.x,this.player.z)>6.2)continue;const l=this.world.terrainHeight(a.x,a.z)+.38;i({kind:"node",label:l1[a.type],x:a.x,z:a.z,node:a,action:()=>this.collectNode(a)},a.x,l,a.z,5.3,.5)}["alpha","beta","gamma"].forEach(a=>{if(s.cores[a]||a==="beta"&&s.night<2||a==="gamma"&&s.night<3)return;const l=a==="alpha"?this.world.ranger.corePos:a==="beta"?this.world.tower.corePos:this.world.echo.corePos,c=`Take ${rl[a]}`;i({kind:"core",label:c,x:l.x,z:l.z,action:()=>this.collectCore(a)},l.x,l.y,l.z,5,.32)});const r=[{id:"ranger_note",label:"Read the ranger's log"},{id:"tower_tape",label:"Play the console tape"},{id:"echo_note",label:"Read the note on the table"}];for(const a of r){if(a.id==="tower_tape"&&s.night<2||a.id==="echo_note"&&s.night<3)continue;const l=this.world.getNotePosition(a.id);i({kind:"note",label:a.label,x:l.x,z:l.z,action:()=>this.readNote(a.id)},l.x,l.y+.05,l.z,3.8,.4)}if(s.night>=3){const a=this.world.getBunkerDoorPos(),l=this.allCores()?"Enter the Relay":"Examine the sealed Relay door";i({kind:"bunker",label:l,x:a.x,z:a.z,action:()=>this.interactBunker()},a.x,a.y,a.z,6,.28)}for(const a of this.world.placedBuilds){if(a.data.type!=="campfire"&&a.data.type!=="bed"||Me(a.data.x,a.data.z,this.player.x,this.player.z)>4.2)continue;const l=a.data.type==="campfire"?"Rest by the campfire until the next night":"Sleep until the next night";i({kind:"rest",label:l,x:a.data.x,z:a.data.z,action:()=>this.openRestModal()},a.data.x,a.data.y+.55,a.data.z,4.2,-.05)}}n.sort((r,a)=>a.score-r.score),this.interaction=n[0]?.it??null,this.world.setFocusedNode(this.interaction?.node??null)}refreshHud(){const t=this.state;let e="",n="",i=null,s="";t.inRelay?(e="Confront the Memory Engine",n="The Relay · below Blackpine Forest"):this.allCores()?(e="Enter the Relay and end the loop",n="Relay 09 · north-east of camp",i=this.world.getBunkerDoorPos(),s="RELAY 09"):t.night>=3&&!t.cores.gamma?(e="Recover Echo Core Gamma",n="The Echo Cabin · west of camp",i=this.world.echo.corePos,s="ECHO CABIN"):t.night>=2&&!t.cores.beta?(e="Recover Echo Core Beta",n="Relay Tower 07 · east of camp",i=this.world.tower.corePos,s="RELAY TOWER"):t.cores.alpha?(e="Rest until the forest turns",n="Build a campfire, then rest by the fire"):(e="Recover Echo Core Alpha",n="Ranger Station 07 · follow the north trail",i=this.world.ranger.corePos,s="RANGER STATION");let r=null,a=null;if(i){const u=i.x-this.player.x,d=i.z-this.player.z;r=Math.hypot(u,d),a=al(js(Math.atan2(u,-d))+js(this.yaw))}let l=null,c=0;if(!t.inRelay){const u=0-this.player.x,d=3.2-this.player.z;c=Math.hypot(u,d),l=al(js(Math.atan2(u,-d))+js(this.yaw))}const h=this.hudView;h.night=t.night,h.timeLeft=t.timeLeft,h.objective=e,h.objectiveDetail=n,h.targetLabel=s,h.targetDist=r,h.targetDistCompass=r,h.targetRel=a,h.hp=t.hp,h.warmth=t.warmth,h.hunger=t.hunger,h.resolve=t.resolve,h.inv=t.inv,h.imitation=this.computeImitation(),h.cores=t.cores,h.prompt=this.buildMode||!this.simRunning?null:this.interaction?.label??null,h.buildMode=this.buildMode,h.ghostValid=this.ghostValid,h.buildMsg=this.buildMsg,h.pulseCooldown=this.pulseCooldown,h.danger=this.simRunning?this.currentDanger:0,h.cold=Nt((32-t.warmth)/32,0,1),h.yawDeg=js(this.yaw),h.homeRel=l,h.homeDist=c,h.inRelay=t.inRelay,this.ui.updateHud(h)}debugSetNight(t){this.mode!=="playing"&&this.startFresh(),this.ui.dismissNightOverlay(),this.ui.closeModal(),this.ui.closeEnding(),this.transitioning=!1,this.busyFade=!1,this.dead=!1,this.endingOpen=!1,this.state.completed=null,this.ui.showHud(),this.state.night=Math.max(1,Math.floor(t)),this.state.timeLeft=Ss,this.currentDanger=0,this.shake=0,this.state.inRelay=!1,this.world.setRelayActive(!1),this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.save(),this.ui.fadeTo(!1,100),this.requestPointerLock()}installDebug(){const t=this,e={game:t,get state(){return t.state},startFresh:()=>t.startFresh(),teleport:(n,i,s=0,r=0)=>{t.player.x=n,t.player.z=i,t.yaw=s*Math.PI/180,t.pitch=r*Math.PI/180,t.velX=0,t.velZ=0,t.bobAmp=0},lookAt:(n,i,s)=>{const a=(t.state.inRelay?fr:t.world.terrainHeight(t.player.x,t.player.z))+jc,l=n-t.player.x,c=i-t.player.z;t.yaw=Math.atan2(-l,-c),t.pitch=Nt(Math.atan2(s-a,Math.hypot(l,c)),-1.3,1.3)},give:(n,i)=>{t.state.inv[n]+=i},setNight:n=>t.debugSetNight(n),skipOverlay:()=>t.ui.dismissNightOverlay(),closeModal:()=>{t.ui.closeModal()},openBuild:()=>t.openBuildWorkbench(),openJournal:()=>t.openJournal(),selectBuild:n=>t.handleSelectBuild(n),place:()=>t.tryPlaceBuild(),interact:()=>t.handleInteract(),pulse:()=>t.doRadioPulse(),getBuildMode:()=>t.buildMode,getInteraction:()=>t.interaction?.label??null,getPrompt:()=>document.getElementById("prompt-text")?.textContent??null,isSimRunning:()=>t.simRunning,enterRelayForTest:()=>{t.state.inRelay=!0,t.player.x=0,t.player.z=323.5,t.yaw=0,t.pitch=0,t.world.setRelayActive(!0),t.world.setFlashlight(!0,t.state.flashlightOn,!0),t.ui.closeModal()},chooseEnding:n=>{t.ui.closeModal(),t.handleChooseEnding(n)},graphics:()=>({...t.fx.getDebugInfo(),postPasses:t.composer.passes.map(n=>n.constructor.name),depthOfField:!!t.bokeh&&!!t.composer.passes.includes(t.bokeh),colorGrading:!!t.colorGrade&&!!t.composer.passes.includes(t.colorGrade),viewModel:t.viewModel.isBuilt,atmosphere:t.world.getAtmosphereStats(),ambientOcclusionPass:!!t.ssao&&!!t.composer.passes.includes(t.ssao),gradeFocus:t.gradeState.focus,bokehFocus:t.bokeh.uniforms.focus.value})};window.__afterlight=e}}async function wv(){try{await document.fonts.ready}catch{}const o=document.getElementById("scene");if(o)try{const t=new yv(o);window.__afterlightGame=t}catch(t){console.error("AFTERLIGHT failed to start",t);const e=document.getElementById("app");if(e){const n=document.createElement("div");n.style.cssText="position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:32px;background:#04090b;color:#e9eee8;text-align:center;font-family:Georgia,serif;",n.innerHTML='<div><div style="font-size:12px;letter-spacing:.3em;color:#ffb056;margin-bottom:14px">AFTERLIGHT</div><h1 style="margin:0 0 12px;font-weight:600">The forest could not load.</h1><p style="max-width:520px;margin:0 auto;color:#9fb0a9;font-family:Arial,sans-serif;line-height:1.5">This game needs WebGL 2 and hardware acceleration. Try a current desktop browser such as Chrome, Edge, Firefox, or Safari with graphics acceleration enabled.</p></div>',e.appendChild(n)}}}wv();
