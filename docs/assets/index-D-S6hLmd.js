(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const hl="180",pu=0,zl=1,mu=2,rh=1,oh=2,Kn=3,ii=0,je=1,_e=2,Ke=0,vs=1,Xe=2,Hl=3,Gl=4,ah=5,jn=100,gu=101,vu=102,_u=103,xu=104,fa=200,Mu=201,yu=202,wu=203,pa=204,ma=205,lh=206,Su=207,ch=208,bu=209,Eu=210,Tu=211,Au=212,Cu=213,Ru=214,ga=0,va=1,_a=2,Ms=3,xa=4,Ma=5,ya=6,wa=7,hh=0,Pu=1,Du=2,_i=0,uh=1,dh=2,fh=3,ul=4,ph=5,mh=6,gh=7,vh=300,ys=301,ws=302,Sa=303,ba=304,po=306,Ln=1e3,Bi=1001,Ea=1002,qe=1003,Iu=1004,fr=1005,Sn=1006,Mo=1007,zi=1008,zn=1009,_h=1010,xh=1011,tr=1012,dl=1013,Wi=1014,Pn=1015,ln=1016,fl=1017,pl=1018,Ss=1020,Mh=35902,yh=35899,wh=1021,Sh=1022,Dn=1023,er=1026,bs=1027,mo=1028,ml=1029,bh=1030,gl=1031,vl=1033,Zr=33776,Kr=33777,jr=33778,Jr=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,Da=37492,Ia=37496,La=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,ka=37813,Ba=37814,za=37815,Ha=37816,Ga=37817,Va=37818,Wa=37819,Xa=37820,Ya=37821,qa=36492,$a=36494,Za=36495,Ka=36283,ja=36284,Ja=36285,Qa=36286,Lu=3200,Eh=3201,_l=0,Uu=1,Jn="",Fe="srgb",Es="srgb-linear",so="linear",de="srgb",qi=7680,Vl=519,Nu=512,Fu=513,Ou=514,Th=515,ku=516,Bu=517,zu=518,Hu=519,tl=35044,Wl=35048,Xl="300 es",kn=2e3,ro=2001;class Rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const Zs=Math.PI/180,Ts=180/Math.PI;function ei(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function te(r,t,e){return Math.max(t,Math.min(e,r))}function xl(r,t){return(r%t+t)%t}function Gu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Vu(r,t,e){return r!==t?(e-r)/(t-r):0}function Ks(r,t,e){return(1-e)*r+e*t}function Wu(r,t,e,n){return Ks(r,t,1-Math.exp(-e*n))}function Xu(r,t=1){return t-Math.abs(xl(r,t*2)-t)}function Yu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function qu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function $u(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Zu(r,t){return r+Math.random()*(t-r)}function Ku(r){return r*(.5-Math.random())}function ju(r){r!==void 0&&(Yl=r);let t=Yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ju(r){return r*Zs}function Qu(r){return r*Ts}function td(r){return(r&r-1)===0&&r!==0}function ed(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function nd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function id(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),v=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*v,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*v,a*c);break;case"ZYZ":r.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const sd={DEG2RAD:Zs,RAD2DEG:Ts,generateUUID:ei,clamp:te,euclideanModulo:xl,mapLinear:Gu,inverseLerp:Vu,lerp:Ks,damp:Wu,pingpong:Xu,smoothstep:Yu,smootherstep:qu,randInt:$u,randFloat:Zu,randFloatSpread:Ku,seededRandom:ju,degToRad:Ju,radToDeg:Qu,isPowerOfTwo:td,ceilPowerOfTwo:ed,floorPowerOfTwo:nd,setQuaternionFromProperEuler:id,normalize:pe,denormalize:Rn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],v=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-a;const p=l*d+c*f+h*v+u*g,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),b=Math.atan2(w,p*x);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}const _=a*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+v*_,u=u*m+g*_,m===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],v=s[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new P,ql=new xi;class jt{constructor(t,e,n,i,s,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],g=i[0],m=i[3],p=i[6],x=i[1],M=i[4],_=i[7],w=i[2],b=i[5],T=i[8];return s[0]=o*g+a*x+l*w,s[3]=o*m+a*M+l*b,s[6]=o*p+a*_+l*T,s[1]=c*g+h*x+u*w,s[4]=c*m+h*M+u*b,s[7]=c*p+h*_+u*T,s[2]=d*g+f*x+v*w,s[5]=d*m+f*M+v*b,s[8]=d*p+f*_+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,v=e*u+n*d+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new jt;function Ah(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function oo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rd(){const r=oo("canvas");return r.style.display="block",r}const $l={};function nr(r){r in $l||($l[r]=!0,console.warn(r))}function od(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Zl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){const r={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===de&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?so:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Es]:{primaries:t,whitePoint:n,transfer:so,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),r}const re=ad();function ni(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let $i;class ld{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=oo("canvas")),$i.width=t.width,$i.height=t.height;const i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ni(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cd=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(So(i[o].image)):s.push(So(i[o]))}else s=So(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function So(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ld.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hd=0;const bo=new P;class Je extends Rs{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Bi,i=Bi,s=Sn,o=zi,a=Dn,l=zn,c=Je.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ei(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=vh;Je.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,i=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,w=(p+1)/2,b=(h+d)/4,T=(u+g)/4,R=(v+m)/4;return M>_&&M>w?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=b/n,s=T/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=R/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ud extends Rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Je(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ml(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ch extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dd extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(s,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),mr.subVectors(this.max,Ls),Zi.subVectors(t.a,Ls),Ki.subVectors(t.b,Ls),ji.subVectors(t.c,Ls),oi.subVectors(Ki,Zi),ai.subVectors(ji,Ki),Ai.subVectors(Zi,ji);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ai.y,Ai.x,0];return!Eo(e,Zi,Ki,ji,mr)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,Zi,Ki,ji,mr))?!1:(gr.crossVectors(oi,ai),e=[gr.x,gr.y,gr.z],Eo(e,Zi,Ki,ji,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new P,new P,new P,new P,new P,new P,new P,new P],bn=new P,pr=new Xi,Zi=new P,Ki=new P,ji=new P,oi=new P,ai=new P,Ai=new P,Ls=new P,mr=new P,gr=new P,Ci=new P;function Eo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ci.fromArray(r,s);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const fd=new Xi,Us=new P,To=new P;class Ps{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(To)),this.expandByPoint(Us.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new P,Ao=new P,vr=new P,li=new P,Co=new P,_r=new P,Ro=new P;class Rh{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ao.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Ao);const s=t.distanceTo(e)*.5,o=-this.direction.dot(vr),a=li.dot(this.direction),l=-li.dot(vr),c=li.lengthSq(),h=Math.abs(1-o*o);let u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=s*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ao).addScaledVector(vr,d),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,s){Co.subVectors(e,t),_r.subVectors(n,t),Ro.crossVectors(Co,_r);let o=this.direction.dot(Ro),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);const l=a*this.direction.dot(_r.crossVectors(li,_r));if(l<0)return null;const c=a*this.direction.dot(Co.cross(li));if(c<0||l+c>o)return null;const h=-a*li.dot(Ro);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,v,g,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,v,g,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ci.crossVectors(n,dn),ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ci.crossVectors(n,dn)),ci.normalize(),xr.crossVectors(dn,ci),i[0]=ci.x,i[4]=xr.x,i[8]=dn.x,i[1]=ci.y,i[5]=xr.y,i[9]=dn.y,i[2]=ci.z,i[6]=xr.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],g=n[6],m=n[10],p=n[14],x=n[3],M=n[7],_=n[11],w=n[15],b=i[0],T=i[4],R=i[8],y=i[12],S=i[1],A=i[5],L=i[9],U=i[13],N=i[2],F=i[6],B=i[10],W=i[14],k=i[3],$=i[7],nt=i[11],ft=i[15];return s[0]=o*b+a*S+l*N+c*k,s[4]=o*T+a*A+l*F+c*$,s[8]=o*R+a*L+l*B+c*nt,s[12]=o*y+a*U+l*W+c*ft,s[1]=h*b+u*S+d*N+f*k,s[5]=h*T+u*A+d*F+f*$,s[9]=h*R+u*L+d*B+f*nt,s[13]=h*y+u*U+d*W+f*ft,s[2]=v*b+g*S+m*N+p*k,s[6]=v*T+g*A+m*F+p*$,s[10]=v*R+g*L+m*B+p*nt,s[14]=v*y+g*U+m*W+p*ft,s[3]=x*b+M*S+_*N+w*k,s[7]=x*T+M*A+_*F+w*$,s[11]=x*R+M*L+_*B+w*nt,s[15]=x*y+M*U+_*W+w*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,M=v*d*c-h*m*c-v*l*f+o*m*f+h*l*p-o*d*p,_=h*g*c-v*u*c+v*a*f-o*g*f-h*a*p+o*u*p,w=v*u*l-h*g*l-v*a*d+o*g*d+h*a*m-o*u*m,b=e*x+n*M+i*_+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=x*T,t[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=M*T,t[5]=(h*m*s-v*d*s+v*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(v*l*s-o*m*s-v*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=_*T,t[9]=(v*u*s-h*g*s-v*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(o*g*s-v*a*s+v*n*c-e*g*c-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=w*T,t[13]=(h*g*i-v*u*i+v*n*d-e*g*d-h*n*m+e*u*m)*T,t[14]=(v*a*i-o*g*i-v*n*l+e*g*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,v=s*u,g=o*h,m=o*u,p=a*u,x=l*c,M=l*h,_=l*u,w=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+_)*w,i[2]=(v-M)*w,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+p))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(v+M)*T,i[9]=(m-x)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ji.set(i[0],i[1],i[2]).length();const o=Ji.set(i[4],i[5],i[6]).length(),a=Ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);const c=1/s,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=kn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let v,g;if(l)v=s/(o-s),g=o*s/(o-s);else if(a===kn)v=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ro)v=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=kn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let v,g;if(l)v=1/(o-s),g=o/(o-s);else if(a===kn)v=-2/(o-s),g=-(o+s)/(o-s);else if(a===ro)v=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new P,En=new le,pd=new P(0,0,0),md=new P(1,1,1),ci=new P,xr=new P,dn=new P,jl=new le,Jl=new xi;class Un{constructor(t=0,e=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gd=0;const Ql=new P,Qi=new xi,Yn=new le,Mr=new P,Ns=new P,vd=new P,_d=new xi,tc=new P(1,0,0),ec=new P(0,1,0),nc=new P(0,0,1),ic={type:"added"},xd={type:"removed"},ts={type:"childadded",child:null},Po={type:"childremoved",child:null};class Ee extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new P,e=new Un,n=new xi,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ns,Mr,this.up):Yn.lookAt(Mr,Ns,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),Qi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new P(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new P,qn=new P,Do=new P,$n=new P,es=new P,ns=new P,sc=new P,Io=new P,Lo=new P,Uo=new P,No=new ge,Fo=new ge,Oo=new ge;class wn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Tn.subVectors(i,e),qn.subVectors(n,e),Do.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(qn),l=Tn.dot(Do),c=qn.dot(qn),h=qn.dot(Do),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return No.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,n),Oo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(No,s.x),o.addScaledVector(Fo,s.y),o.addScaledVector(Oo,s.z),o}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),qn.subVectors(t,e),Tn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;es.subVectors(i,n),ns.subVectors(s,n),Io.subVectors(t,n);const l=es.dot(Io),c=ns.dot(Io);if(l<=0&&c<=0)return e.copy(n);Lo.subVectors(t,i);const h=es.dot(Lo),u=ns.dot(Lo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(es,o);Uo.subVectors(t,s);const f=es.dot(Uo),v=ns.dot(Uo);if(v>=0&&f<=v)return e.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(ns,a);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return sc.subVectors(s,i),a=(u-h)/(u-h+(f-v)),e.copy(i).addScaledVector(sc,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},yr={h:0,s:0,l:0};function ko(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=xl(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ko(o,s,t+1/3),this.g=ko(o,s,t),this.b=ko(o,s,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return re.workingToColorSpace(Ze.copy(this),t),Math.round(te(Ze.r*255,0,255))*65536+Math.round(te(Ze.g*255,0,255))*256+Math.round(te(Ze.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ze.copy(this),e);const n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Fe){re.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,i=Ze.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(yr);const n=Ks(hi.h,yr.h,e),i=Ks(hi.s,yr.s,e),s=Ks(hi.l,yr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Rt;Rt.NAMES=Dh;let Md=0;class wi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=vs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ye extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new P,wr=new dt;let yd=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}}class Ih extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lh extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wd=0;const xn=new le,Bo=new Ee,is=new P,fn=new Xi,Fs=new Xi,Ge=new P;class Te extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Lh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(fn.min,Fs.min),fn.expandByPoint(Ge),Ge.addVectors(fn.max,Fs.max),fn.expandByPoint(Ge)):(fn.expandByPoint(Fs.min),fn.expandByPoint(Fs.max))}fn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Ge.add(is)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,d=new dt,f=new dt,v=new dt,g=new P,m=new P;function p(R,y,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,y),v.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const A=1/(f.x*v.y-v.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(A),a[R].add(g),a[y].add(g),a[S].add(g),l[R].add(m),l[y].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){const S=x[R],A=S.start,L=S.count;for(let U=A,N=A+L;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new P,_=new P,w=new P,b=new P;function T(R){w.fromBufferAttribute(i,R),b.copy(w);const y=a[R];M.copy(y),M.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(b,y);const A=_.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,y=x.length;R<y;++R){const S=x[R],A=S.start,L=S.count;for(let U=A,N=A+L;U<N;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new Le(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new le,Ri=new Rh,Sr=new Ps,oc=new P,br=new P,Er=new P,Tr=new P,zo=new P,Ar=new P,ac=new P,Cr=new P;class et extends Ee{constructor(t=new Te,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(zo.fromBufferAttribute(u,t),o?Ar.addScaledVector(zo,h):Ar.addScaledVector(zo.sub(e),h))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Ri.copy(t.ray).recast(t.near),!(Sr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Sr,oc)===null||Ri.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(rc.copy(s).invert(),Ri.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,w=M;_<w;_+=3){const b=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);i=Rr(this,p,t,n,c,h,u,b,T,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=Rr(this,o,t,n,c,h,u,x,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,w=M;_<w;_+=3){const b=_,T=_+1,R=_+2;i=Rr(this,p,t,n,c,h,u,b,T,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,M=m+1,_=m+2;i=Rr(this,o,t,n,c,h,u,x,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Sd(r,t,e,n,i,s,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ii,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:r}}function Rr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,br),r.getVertexPosition(l,Er),r.getVertexPosition(c,Tr);const h=Sd(r,t,e,n,br,Er,Tr,ac);if(h){const u=new P;wn.getBarycoord(ac,br,Er,Tr,u),i&&(h.uv=wn.getInterpolatedAttribute(i,a,l,c,u,new dt)),s&&(h.uv1=wn.getInterpolatedAttribute(s,a,l,c,u,new dt)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};wn.getNormal(br,Er,Tr,d.normal),h.face=d,h.barycoord=u}return h}class Ve extends Te{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,i,o,2),v("x","z","y",1,-1,t,n,-e,i,o,3),v("x","y","z",1,-1,t,e,n,i,s,4),v("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function v(g,m,p,x,M,_,w,b,T,R,y){const S=_/T,A=w/R,L=_/2,U=w/2,N=b/2,F=T+1,B=R+1;let W=0,k=0;const $=new P;for(let nt=0;nt<B;nt++){const ft=nt*A-U;for(let Ft=0;Ft<F;Ft++){const Et=Ft*S-L;$[g]=Et*x,$[m]=ft*M,$[p]=N,c.push($.x,$.y,$.z),$[g]=0,$[m]=0,$[p]=b>0?1:-1,h.push($.x,$.y,$.z),u.push(Ft/T),u.push(1-nt/R),W+=1}}for(let nt=0;nt<R;nt++)for(let ft=0;ft<T;ft++){const Ft=d+ft+F*nt,Et=d+ft+F*(nt+1),kt=d+(ft+1)+F*(nt+1),Bt=d+(ft+1)+F*nt;l.push(Ft,Et,Bt),l.push(Et,kt,Bt),k+=6}a.addGroup(f,k,y),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function sn(r){const t={};for(let e=0;e<r.length;e++){const n=As(r[e]);for(const i in n)t[i]=n[i]}return t}function bd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Uh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Bn={clone:As,merge:sn};var Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nh extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new P,lc=new dt,cc=new dt;class an extends Nh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class Ad extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(ss,rs,t,e);i.layers=this.layers,this.add(i);const s=new an(ss,rs,t,e);s.layers=this.layers,this.add(s);const o=new an(ss,rs,t,e);o.layers=this.layers,this.add(o);const a=new an(ss,rs,t,e);a.layers=this.layers,this.add(a);const l=new an(ss,rs,t,e);l.layers=this.layers,this.add(l);const c=new an(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Fh extends Je{constructor(t=[],e=ys,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cd extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ve(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ke});s.uniforms.tEquirect.value=e;const o=new et(i,s),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=Sn),new Ad(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Me extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rd={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oh extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new P;class ao{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ir extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const Os=new P,as=new P,ls=new P,cs=new dt,ks=new dt,kh=new le,Pr=new P,Bs=new P,Dr=new P,hc=new dt,Go=new dt,uc=new dt;class lo extends Ee{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pd(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new ao(n,3,0,!1)),os.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-ls.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Ir(Pr.set(-.5,-.5,0),ls,o,as,i,s),Ir(Bs.set(.5,-.5,0),ls,o,as,i,s),Ir(Dr.set(.5,.5,0),ls,o,as,i,s),hc.set(0,0),Go.set(1,0),uc.set(1,1);let a=t.ray.intersectTriangle(Pr,Bs,Dr,!1,Os);if(a===null&&(Ir(Bs.set(-.5,.5,0),ls,o,as,i,s),Go.set(0,1),a=t.ray.intersectTriangle(Pr,Dr,Bs,!1,Os),a===null))return;const l=t.ray.origin.distanceTo(Os);l<t.near||l>t.far||e.push({distance:l,point:Os.clone(),uv:wn.getInterpolation(Os,Pr,Bs,Dr,hc,Go,uc,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ir(r,t,e,n,i,s){cs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ks.x=s*cs.x-i*cs.y,ks.y=i*cs.x+s*cs.y):ks.copy(cs),r.copy(t),r.x+=ks.x,r.y+=ks.y,r.applyMatrix4(kh)}class Bh extends Je{constructor(t=null,e=1,n=1,i,s,o,a,l,c=qe,h=qe,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends Le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new le,fc=new le,Lr=[],pc=new Xi,Dd=new le,zs=new et,Hs=new Ps;class We extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),pc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Hs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hs),fc.multiplyMatrices(n,hs),zs.matrixWorld=fc,zs.raycast(t,Lr);for(let o=0,a=Lr.length;o<a;o++){const l=Lr[o];l.instanceId=s,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bh(new Float32Array(i*this.count),i,this.count,mo,Pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vo=new P,Id=new P,Ld=new jt;class Fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Vo.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(Vo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Ps,Ud=new dt(.5,.5),Ur=new P;class wl{constructor(t=new Fi,e=new Fi,n=new Fi,i=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],v=s[8],g=s[9],m=s[10],p=s[11],x=s[12],M=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-o,f-h,p-v,w-x).normalize(),i[1].setComponents(c+o,f+h,p+v,w+x).normalize(),i[2].setComponents(c+a,f+u,p+g,w+M).normalize(),i[3].setComponents(c-a,f-u,p-g,w-M).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,w-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,w-_).normalize(),e===kn)i[5].setComponents(c+l,f+d,p+m,w+_).normalize();else if(e===ro)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);const e=Ud.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sr extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mc=new le,el=new Rh,Nr=new Ps,Fr=new P;class co extends Ee{constructor(t=new Te,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=s,t.ray.intersectsSphere(Nr)===!1)return;mc.copy(i).invert(),el.copy(t.ray).applyMatrix4(mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Fr.fromBufferAttribute(u,m),gc(Fr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,g=f;v<g;v++)Fr.fromBufferAttribute(u,v),gc(Fr,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function gc(r,t,e,n,i,s,o){const a=el.distanceSqToPoint(r);if(a<e){const l=new P;el.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class si extends Je{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends Je{constructor(t,e,n=Wi,i,s,o,a=qe,l=qe,c,h=er,u=1){if(h!==er&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zh extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class or extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new P,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Re extends Te{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){const _=new P,w=new P;let b=0;const T=(e-t)/n;for(let R=0;R<=s;R++){const y=[],S=R/s,A=S*(e-t)+t;for(let L=0;L<=i;L++){const U=L/i,N=U*l+a,F=Math.sin(N),B=Math.cos(N);w.x=A*F,w.y=-S*n+m,w.z=A*B,u.push(w.x,w.y,w.z),_.set(F,T,B).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-S),y.push(v++)}g.push(y)}for(let R=0;R<i;R++)for(let y=0;y<s;y++){const S=g[y][R],A=g[y+1][R],L=g[y+1][R+1],U=g[y][R+1];(t>0||y!==0)&&(h.push(S,A,U),b+=3),(e>0||y!==s-1)&&(h.push(A,L,U),b+=3)}c.addGroup(p,b,0),p+=b}function M(_){const w=v,b=new dt,T=new P;let R=0;const y=_===!0?t:e,S=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),v++;const A=v;for(let L=0;L<=i;L++){const N=L/i*l+a,F=Math.cos(N),B=Math.sin(N);T.x=y*B,T.y=m*S,T.z=y*F,u.push(T.x,T.y,T.z),d.push(0,S,0),b.x=F*.5+.5,b.y=B*.5*S+.5,f.push(b.x,b.y),v++}for(let L=0;L<i;L++){const U=w+L,N=A+L;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gn extends Re{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new P,_=new P,w=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],w),l(M,_,w,x)}function l(x,M,_,w){const b=w+1,T=[];for(let R=0;R<=b;R++){T[R]=[];const y=x.clone().lerp(_,R/b),S=M.clone().lerp(_,R/b),A=b-R;for(let L=0;L<=A;L++)L===0&&R===b?T[R][L]=y:T[R][L]=y.clone().lerp(S,L/A)}for(let R=0;R<b;R++)for(let y=0;y<2*(b-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(T[R][S+1]),d(T[R+1][S]),d(T[R][S])):(d(T[R][S+1]),d(T[R+1][S+1]),d(T[R+1][S]))}}function c(x){const M=new P;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(x),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const x=new P;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const _=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(_,1-w)}v(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],_=o[x+2],w=o[x+4],b=Math.max(M,_,w),T=Math.min(M,_,w);b>.9&&T<.1&&(M<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function v(){const x=new P,M=new P,_=new P,w=new P,b=new dt,T=new dt,R=new dt;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(x).add(M).add(_).divideScalar(3);const A=m(w);g(b,S+0,x,A),g(T,S+2,M,A),g(R,S+4,_,A)}}function g(x,M,_,w){w<0&&x.x===1&&(o[M]=x.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.vertices,t.indices,t.radius,t.details)}}class mi extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mi(t.radius,t.detail)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new dt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],s=[],o=[],a=new P,l=new le;for(let f=0;f<=t;f++){const v=f/t;i[f]=this.getTangentAt(v,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(te(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(te(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(i[v],f*v)),o[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hh extends ri{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nd extends Hh{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Or=new P,Wo=new bl,Xo=new bl,Yo=new bl;class Ys extends ri{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Or.subVectors(i[0],i[1]).add(i[0]),c=Or);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Or.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Wo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Xo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),Yo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wo.calc(l),Xo.calc(l),Yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Fd(r,t){const e=1-r;return e*e*t}function Od(r,t){return 2*(1-r)*r*t}function kd(r,t){return r*r*t}function js(r,t,e,n){return Fd(r,t)+Od(r,e)+kd(r,n)}function Bd(r,t){const e=1-r;return e*e*e*t}function zd(r,t){const e=1-r;return 3*e*e*r*t}function Hd(r,t){return 3*(1-r)*r*r*t}function Gd(r,t){return r*r*r*t}function Js(r,t,e,n,i){return Bd(r,t)+zd(r,e)+Hd(r,n)+Gd(r,i)}class Vd extends ri{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,i.x,s.x,o.x,a.x),Js(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wd extends ri{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,i.x,s.x,o.x,a.x),Js(t,i.y,s.y,o.y,a.y),Js(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends ri{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yd extends ri{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends ri{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(js(t,i.x,s.x,o.x),js(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends ri{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(js(t,i.x,s.x,o.x),js(t,i.y,s.y,o.y),js(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $d extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(vc(a,l.x,c.x,h.x,u.x),vc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var Zd=Object.freeze({__proto__:null,ArcCurve:Nd,CatmullRomCurve3:Ys,CubicBezierCurve:Vd,CubicBezierCurve3:Wd,EllipseCurve:Hh,LineCurve:Xd,LineCurve3:Yd,QuadraticBezierCurve:qd,QuadraticBezierCurve3:Gh,SplineCurve:$d});class Hn extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hn(t.radius,t.detail)}}class Mi extends ar{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mi(t.radius,t.detail)}}class Oe extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let M=0;M<c;M++){const _=M*u-s;v.push(_,-x,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,_=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;f.push(M,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class El extends Te{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,v=new dt;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,_=x+n+1,w=x+n+2,b=x+1;a.push(M,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends Te{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const b=w/e;u.x=-t*Math.cos(i+b*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+b*s)*Math.sin(o+M*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+_,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],_=h[p][x],w=h[p+1][x],b=h[p+1][x+1];(p!==0||o>0)&&f.push(M,_,b),(p!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Te{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){const g=v/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){const g=(i+1)*f+v-1,m=(i+1)*(f-1)+v-1,p=(i+1)*(f-1)+v,x=(i+1)*f+v;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Tl extends Te{constructor(t=new Gh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new dt;let h=new P;const u=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function g(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),x(),p()}function m(M){h=t.getPointAt(M/e,h);const _=o.normals[M],w=o.binormals[M];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,R=Math.sin(T),y=-Math.cos(T);l.x=y*_.x+R*w.x,l.y=y*_.y+R*w.y,l.z=y*_.z+R*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){const w=(i+1)*(M-1)+(_-1),b=(i+1)*M+(_-1),T=(i+1)*M+_,R=(i+1)*(M-1)+_;v.push(w,b,R),v.push(b,T,R)}}function x(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Tl(new Zd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Kd extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qs extends ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class jd extends wi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Vh extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jd extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class lr extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qd extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qo=new le,_c=new P,xc=new P;class Al{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xc),e.updateMatrixWorld(),qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tf extends Al{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ts*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ef extends lr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new tf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Mc=new le,Gs=new P,$o=new P;class nf extends Al{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),$o.copy(n.position),$o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($o),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,n.coordinateSystem,n.reversedDepth)}}class Ie extends lr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cl extends Nh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sf extends Al{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rf extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class of extends lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class af extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class lf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yc(r,t,e,n){const i=cf(n);switch(e){case wh:return r*t;case mo:return r*t/i.components*i.byteLength;case ml:return r*t/i.components*i.byteLength;case bh:return r*t*2/i.components*i.byteLength;case gl:return r*t*2/i.components*i.byteLength;case Sh:return r*t*3/i.components*i.byteLength;case Dn:return r*t*4/i.components*i.byteLength;case vl:return r*t*4/i.components*i.byteLength;case Zr:case Kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jr:case Jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(r,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(r,8)*Math.max(t,8)/2;case Pa:case Da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case qa:case $a:case Za:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ka:case ja:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ja:case Qa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(r){switch(r){case zn:case _h:return{byteLength:1,components:1};case tr:case xh:case ln:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Wi:case dl:case Pn:return{byteLength:4,components:1};case Mh:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);function Wh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function hf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,O0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:xf,batching_vertex:Mf,begin_vertex:yf,beginnormal_vertex:wf,bsdfs:Sf,iridescence_fragment:bf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:If,color_vertex:Lf,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:kf,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:ip,envmap_vertex:qf,fog_vertex:$f,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:op,lights_phong_pars_fragment:ap,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:xp,map_particle_pars_fragment:Mp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Sp,morphcolor_vertex:bp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Pp,normal_pars_vertex:Dp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:kp,packing:Bp,premultiplied_alpha_fragment:zp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:qp,shadowmap_vertex:$p,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:jp,skinning_vertex:Jp,skinnormal_vertex:Qp,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:o0,uv_pars_vertex:a0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:v0,distanceRGBA_vert:_0,distanceRGBA_frag:x0,equirect_vert:M0,equirect_frag:y0,linedashed_vert:w0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:C0,meshmatcap_frag:R0,meshnormal_vert:P0,meshnormal_frag:D0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:U0,meshphysical_frag:N0,meshtoon_vert:F0,meshtoon_frag:O0,points_vert:k0,points_frag:B0,shadow_vert:z0,shadow_frag:H0,sprite_vert:G0,sprite_frag:V0},_t={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:sn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:sn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:sn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:sn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:sn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:sn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:sn([_t.points,_t.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:sn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:sn([_t.common,_t.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:sn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:sn([_t.sprite,_t.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:sn([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:sn([_t.lights,_t.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:sn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const kr={r:0,b:0,g:0},Di=new Un,W0=new le;function X0(r,t,e,n,i,s,o){const a=new Rt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function v(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1;const w=v(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,_){const w=v(_);w&&(w.isCubeTexture||w.mapping===po)?(h===void 0&&(h=new et(new Ve(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:As(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Di.copy(_.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Di)),h.material.toneMapped=re.getTransfer(w.colorSpace)!==de,(u!==w||d!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new et(new Oe(2,2),new we({name:"BackgroundMaterial",uniforms:As(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(kr,Uh(r)),n.buffers.color.setClear(kr.r,kr.g,kr.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:x}}function Y0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(S,A,L,U,N){let F=!1;const B=u(U,L,A);s!==B&&(s=B,c(s.object)),F=f(S,U,L,N),F&&v(S,U,L,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,A,L,U),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,A,L){const U=L.wireframe===!0;let N=n[S.id];N===void 0&&(N={},n[S.id]=N);let F=N[A.id];F===void 0&&(F={},N[A.id]=F);let B=F[U];return B===void 0&&(B=d(l()),F[U]=B),B}function d(S){const A=[],L=[],U=[];for(let N=0;N<e;N++)A[N]=0,L[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,A,L,U){const N=s.attributes,F=A.attributes;let B=0;const W=L.getAttributes();for(const k in W)if(W[k].location>=0){const nt=N[k];let ft=F[k];if(ft===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),nt===void 0||nt.attribute!==ft||ft&&nt.data!==ft.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function v(S,A,L,U){const N={},F=A.attributes;let B=0;const W=L.getAttributes();for(const k in W)if(W[k].location>=0){let nt=F[k];nt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));const ft={};ft.attribute=nt,nt&&nt.data&&(ft.data=nt.data),N[k]=ft,B++}s.attributes=N,s.attributesNum=B,s.index=U}function g(){const S=s.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const L=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;L[S]=1,U[S]===0&&(r.enableVertexAttribArray(S),U[S]=1),N[S]!==A&&(r.vertexAttribDivisor(S,A),N[S]=A)}function x(){const S=s.newAttributes,A=s.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==S[L]&&(r.disableVertexAttribArray(L),A[L]=0)}function M(S,A,L,U,N,F,B){B===!0?r.vertexAttribIPointer(S,A,L,N,F):r.vertexAttribPointer(S,A,L,U,N,F)}function _(S,A,L,U){g();const N=U.attributes,F=L.getAttributes(),B=A.defaultAttributeValues;for(const W in F){const k=F[W];if(k.location>=0){let $=N[W];if($===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const nt=$.normalized,ft=$.itemSize,Ft=t.get($);if(Ft===void 0)continue;const Et=Ft.buffer,kt=Ft.type,Bt=Ft.bytesPerElement,Y=kt===r.INT||kt===r.UNSIGNED_INT||$.gpuType===dl;if($.isInterleavedBufferAttribute){const j=$.data,rt=j.stride,wt=$.offset;if(j.isInstancedInterleavedBuffer){for(let vt=0;vt<k.locationSize;vt++)p(k.location+vt,j.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<k.locationSize;vt++)m(k.location+vt);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let vt=0;vt<k.locationSize;vt++)M(k.location+vt,ft/k.locationSize,kt,nt,rt*Bt,(wt+ft/k.locationSize*vt)*Bt,Y)}else{if($.isInstancedBufferAttribute){for(let j=0;j<k.locationSize;j++)p(k.location+j,$.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<k.locationSize;j++)m(k.location+j);r.bindBuffer(r.ARRAY_BUFFER,Et);for(let j=0;j<k.locationSize;j++)M(k.location+j,ft/k.locationSize,kt,nt,ft*Bt,ft/k.locationSize*j*Bt,Y)}}else if(B!==void 0){const nt=B[W];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(k.location,nt);break;case 3:r.vertexAttrib3fv(k.location,nt);break;case 4:r.vertexAttrib4fv(k.location,nt);break;default:r.vertexAttrib1fv(k.location,nt)}}}}x()}function w(){R();for(const S in n){const A=n[S];for(const L in A){const U=A[L];for(const N in U)h(U[N].object),delete U[N];delete A[L]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const L in A){const U=A[L];for(const N in U)h(U[N].object),delete U[N];delete A[L]}delete n[S.id]}function T(S){for(const A in n){const L=n[A];if(L[S.id]===void 0)continue;const U=L[S.id];for(const N in U)h(U[N].object),delete U[N];delete L[S.id]}}function R(){y(),o=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function q0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Dn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==zn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!R)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function Z0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Fi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||v===null||v.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,M=x*4;let _=p.clippingState||null;l.value=_,_=h(v,d,M,f);for(let w=0;w!==M;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==g;++M,_+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function K0(r){let t=new WeakMap;function e(o,a){return a===Sa?o.mapping=ys:a===ba&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sa||a===ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Cd(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ps=4,wc=[.125,.215,.35,.446,.526,.582],ki=20,Zo=new Cl,Sc=new Rt;let Ko=null,jo=0,Jo=0,Qo=!1;const Oi=(1+Math.sqrt(5))/2,us=1/Oi,bc=[new P(-Oi,us,0),new P(Oi,us,0),new P(-us,0,Oi),new P(us,0,Oi),new P(0,Oi,-us),new P(0,Oi,us),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],j0=new P;class nl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=j0}=s;Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ko,jo,Jo),this._renderer.xr.enabled=Qo,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ln,format:Dn,colorSpace:Es,depthBuffer:!1},i=Ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ec(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(s)),this._blurMaterial=Q0(s,t,e)}return i}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,i,s){const l=new an(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sc),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const g=new Ye({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new et(new Ve,g);let p=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(Sc),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const w=this._cubeSize;Br(i,_*w,M>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ys||t.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bc[(i-s-1)%bc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new et(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ki-1),g=s/v,m=isFinite(s)?1+Math.floor(h*g):ki;m>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let x=0;for(let T=0;T<ki;++T){const R=T/g,y=Math.exp(-R*R/2);p.push(y),T===0?x+=y:T<m&&(x+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;const _=this._sizeLods[i],w=3*_*(i>M-ps?i-M+ps:0),b=4*(this._cubeSize-_);Br(e,w,b,3*_,2*_),l.setRenderTarget(e),l.render(u,Zo)}}function J0(r){const t=[],e=[],n=[];let i=r;const s=r-ps+1+wc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ps?l=wc[o-r+ps-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),M=new Float32Array(m*v*f),_=new Float32Array(p*v*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,R=b>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(y,g*v*b),M.set(d,m*v*b);const S=[b,b,b,b,b,b];_.set(S,p*v*b)}const w=new Te;w.setAttribute("position",new Le(x,g)),w.setAttribute("uv",new Le(M,m)),w.setAttribute("faceIndex",new Le(_,p)),t.push(w),i>ps&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ec(r,t,e){const n=new Qe(r,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Q0(r,t,e){const n=new Float32Array(ki),i=new P(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Ke,depthTest:!1,depthWrite:!1})}function Tc(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Ke,depthTest:!1,depthWrite:!1})}function Ac(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ke,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function tm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sa||l===ba,h=l===ys||l===ws;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new nl(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new nl(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function em(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&nr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nm(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let M=0,_=x.length;M<_;M+=3){const w=x[M+0],b=x[M+1],T=x[M+2];d.push(w,b,b,T,T,w)}}else if(v!==void 0){const x=v.array;g=v.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const w=M+0,b=M+1,T=M+2;d.push(w,b,b,T,T,w)}}else return;const m=new(Ah(d)?Lh:Ih)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function im(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,v){v!==0&&(r.drawElementsInstanced(n,f,s,d*o,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rm(r,t,e){const n=new WeakMap,i=new ge;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let w=a.attributes.position.count*_,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*b*4*u),R=new Ch(T,w,b,u);R.type=Pn,R.needsUpdate=!0;const y=_*4;for(let A=0;A<u;A++){const L=p[A],U=x[A],N=M[A],F=w*b*4*A;for(let B=0;B<L.count;B++){const W=B*y;v===!0&&(i.fromBufferAttribute(L,B),T[F+W+0]=i.x,T[F+W+1]=i.y,T[F+W+2]=i.z,T[F+W+3]=0),g===!0&&(i.fromBufferAttribute(U,B),T[F+W+4]=i.x,T[F+W+5]=i.y,T[F+W+6]=i.z,T[F+W+7]=0),m===!0&&(i.fromBufferAttribute(N,B),T[F+W+8]=i.x,T[F+W+9]=i.y,T[F+W+10]=i.z,T[F+W+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new dt(w,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function om(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Xh=new Je,Cc=new Sl(1,1),Yh=new Ch,qh=new dd,$h=new Fh,Rc=[],Pc=[],Dc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function Ds(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Rc[i];if(s===void 0&&(s=new Float32Array(i),Rc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function go(r,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function am(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function cm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function hm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function um(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Lc.set(n),r.uniformMatrix2fv(this.addr,!1,Lc),He(e,n)}}function dm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Ic.set(n),r.uniformMatrix3fv(this.addr,!1,Ic),He(e,n)}}function fm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Dc.set(n),r.uniformMatrix4fv(this.addr,!1,Dc),He(e,n)}}function pm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function gm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function vm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function _m(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function xm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Mm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function ym(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function wm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Cc.compareFunction=Th,s=Cc):s=Xh,e.setTexture2D(t||s,i)}function Sm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qh,i)}function bm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$h,i)}function Em(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yh,i)}function Tm(r){switch(r){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return xm;case 36295:return Mm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(r,t){r.uniform1fv(this.addr,t)}function Cm(r,t){const e=Ds(t,this.size,2);r.uniform2fv(this.addr,e)}function Rm(r,t){const e=Ds(t,this.size,3);r.uniform3fv(this.addr,e)}function Pm(r,t){const e=Ds(t,this.size,4);r.uniform4fv(this.addr,e)}function Dm(r,t){const e=Ds(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Im(r,t){const e=Ds(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Lm(r,t){const e=Ds(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Um(r,t){r.uniform1iv(this.addr,t)}function Nm(r,t){r.uniform2iv(this.addr,t)}function Fm(r,t){r.uniform3iv(this.addr,t)}function Om(r,t){r.uniform4iv(this.addr,t)}function km(r,t){r.uniform1uiv(this.addr,t)}function Bm(r,t){r.uniform2uiv(this.addr,t)}function zm(r,t){r.uniform3uiv(this.addr,t)}function Hm(r,t){r.uniform4uiv(this.addr,t)}function Gm(r,t,e){const n=this.cache,i=t.length,s=go(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Xh,s[o])}function Vm(r,t,e){const n=this.cache,i=t.length,s=go(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||qh,s[o])}function Wm(r,t,e){const n=this.cache,i=t.length,s=go(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||$h,s[o])}function Xm(r,t,e){const n=this.cache,i=t.length,s=go(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Yh,s[o])}function Ym(r){switch(r){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Dm;case 35675:return Im;case 35676:return Lm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return km;case 36294:return Bm;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function Uc(r,t){r.seq.push(t),r.map[t.id]=t}function Km(r,t,e){const n=r.name,i=n.length;for(ta.lastIndex=0;;){const s=ta.exec(n),o=ta.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Uc(e,c===void 0?new qm(a,r,t):new $m(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Zm(a),Uc(e,u)),e=u}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Km(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Nc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const jm=37297;let Jm=0;function Qm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fc=new jt;function tg(r){re._getMatrix(Fc,re.workingColorSpace,r);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(r)){case so:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Oc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Qm(r.getShaderSource(t),a)}else return s}function eg(r,t){const e=tg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(r,t){let e;switch(t){case uh:e="Linear";break;case dh:e="Reinhard";break;case fh:e="Cineon";break;case ul:e="ACESFilmic";break;case mh:e="AgX";break;case gh:e="Neutral";break;case ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new P;function ig(){re.getLuminanceCoefficients(zr);const r=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function rg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function qs(r){return r!==""}function kc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(r){return r.replace(ag,cg)}const lg=new Map;function cg(r,t){let e=Qt[t];if(e===void 0){const n=lg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(r){return r.replace(hg,ug)}function ug(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ys:case ws:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case hh:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function gg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=dg(e),c=fg(e),h=pg(e),u=mg(e),d=gg(e),f=sg(e),v=rg(s),g=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=il(o),o=kc(o,e),o=Bc(o,e),a=il(a),a=kc(a,e),a=Bc(a,e),o=zc(o),a=zc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,_=x+p+a,w=Nc(i,i.VERTEX_SHADER,M),b=Nc(i,i.FRAGMENT_SHADER,_);i.attachShader(g,w),i.attachShader(g,b),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(A){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(w)||"",N=i.getShaderInfoLog(b)||"",F=L.trim(),B=U.trim(),W=N.trim();let k=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,w,b);else{const nt=Oc(i,w,"vertex"),ft=Oc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+nt+`
`+ft)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||W==="")&&($=!1);$&&(A.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:p}})}i.deleteShader(w),i.deleteShader(b),R=new Qr(i,g),y=og(i,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,jm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}let _g=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mg(t),e.set(t,n)),n}}class Mg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function yg(r,t,e,n,i,s,o){const a=new Ph,l=new xg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,A,L,U){const N=L.fog,F=U.geometry,B=y.isMeshStandardMaterial?L.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),k=W&&W.mapping===po?W.image.height:null,$=v[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ft=nt!==void 0?nt.length:0;let Ft=0;F.morphAttributes.position!==void 0&&(Ft=1),F.morphAttributes.normal!==void 0&&(Ft=2),F.morphAttributes.color!==void 0&&(Ft=3);let Et,kt,Bt,Y;if($){const ce=On[$];Et=ce.vertexShader,kt=ce.fragmentShader}else Et=y.vertexShader,kt=y.fragmentShader,l.update(y),Bt=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);const j=r.getRenderTarget(),rt=r.state.buffers.depth.getReversed(),wt=U.isInstancedMesh===!0,vt=U.isBatchedMesh===!0,$t=!!y.map,St=!!y.matcap,D=!!W,yt=!!y.aoMap,mt=!!y.lightMap,ot=!!y.bumpMap,Q=!!y.normalMap,Gt=!!y.displacementMap,At=!!y.emissiveMap,Zt=!!y.metalnessMap,Pe=!!y.roughnessMap,Se=y.anisotropy>0,I=y.clearcoat>0,E=y.dispersion>0,V=y.iridescence>0,K=y.sheen>0,tt=y.transmission>0,Z=Se&&!!y.anisotropyMap,Pt=I&&!!y.clearcoatMap,ct=I&&!!y.clearcoatNormalMap,Tt=I&&!!y.clearcoatRoughnessMap,Ut=V&&!!y.iridescenceMap,at=V&&!!y.iridescenceThicknessMap,xt=K&&!!y.sheenColorMap,Vt=K&&!!y.sheenRoughnessMap,Nt=!!y.specularMap,gt=!!y.specularColorMap,Yt=!!y.specularIntensityMap,O=tt&&!!y.transmissionMap,it=tt&&!!y.thicknessMap,ht=!!y.gradientMap,Ct=!!y.alphaMap,st=y.alphaTest>0,J=!!y.alphaHash,It=!!y.extensions;let Kt=_i;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Kt=r.toneMapping);const xe={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Et,fragmentShader:kt,defines:y.defines,customVertexShaderID:Bt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:vt,batchingColor:vt&&U._colorsTexture!==null,instancing:wt,instancingColor:wt&&U.instanceColor!==null,instancingMorph:wt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Es,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:St,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:k,aoMap:yt,lightMap:mt,bumpMap:ot,normalMap:Q,displacementMap:d&&Gt,emissiveMap:At,normalMapObjectSpace:Q&&y.normalMapType===Uu,normalMapTangentSpace:Q&&y.normalMapType===_l,metalnessMap:Zt,roughnessMap:Pe,anisotropy:Se,anisotropyMap:Z,clearcoat:I,clearcoatMap:Pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:E,iridescence:V,iridescenceMap:Ut,iridescenceThicknessMap:at,sheen:K,sheenColorMap:xt,sheenRoughnessMap:Vt,specularMap:Nt,specularColorMap:gt,specularIntensityMap:Yt,transmission:tt,transmissionMap:O,thicknessMap:it,gradientMap:ht,opaque:y.transparent===!1&&y.blending===vs&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:st,alphaHash:J,combine:y.combine,mapUv:$t&&g(y.map.channel),aoMapUv:yt&&g(y.aoMap.channel),lightMapUv:mt&&g(y.lightMap.channel),bumpMapUv:ot&&g(y.bumpMap.channel),normalMapUv:Q&&g(y.normalMap.channel),displacementMapUv:Gt&&g(y.displacementMap.channel),emissiveMapUv:At&&g(y.emissiveMap.channel),metalnessMapUv:Zt&&g(y.metalnessMap.channel),roughnessMapUv:Pe&&g(y.roughnessMap.channel),anisotropyMapUv:Z&&g(y.anisotropyMap.channel),clearcoatMapUv:Pt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&g(y.sheenRoughnessMap.channel),specularMapUv:Nt&&g(y.specularMap.channel),specularColorMapUv:gt&&g(y.specularColorMap.channel),specularIntensityMapUv:Yt&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:it&&g(y.thicknessMap.channel),alphaMapUv:Ct&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||Se),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&($t||Ct),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Kt,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:At&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_e,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(r.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=v[y.type];let A;if(S){const L=On[S];A=Bn.clone(L.uniforms)}else A=y.uniforms;return A}function w(y,S){let A;for(let L=0,U=h.length;L<U;L++){const N=h[L];if(N.cacheKey===S){A=N,++A.usedTimes;break}}return A===void 0&&(A=new vg(r,S,y,s),h.push(A)),A}function b(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function wg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Sg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Gc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,v,g,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Sg),n.length>1&&n.sort(d||Gc),i.length>1&&i.sort(d||Gc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function bg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Vc,r.set(n,[o])):i>=s.length?(o=new Vc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Eg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Rt};break;case"SpotLight":e={position:new P,direction:new P,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function Tg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Ag=0;function Cg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Rg(r){const t=new Eg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,M=0,_=0,w=0,b=0,T=0;c.sort(Cg);for(let y=0,S=c.length;y<S;y++){const A=c[y],L=A.color,U=A.intensity,N=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],U);T++}else if(A.isDirectionalLight){const B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const W=A.shadow,k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=A.shadow.matrix,x++}n.directional[f]=B,f++}else if(A.isSpotLight){const B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(L).multiplyScalar(U),B.distance=N,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[g]=B;const W=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,W.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[g]=W.matrix,A.castShadow){const k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=F,_++}g++}else if(A.isRectAreaLight){const B=t.get(A);B.color.copy(L).multiplyScalar(U),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){const B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){const W=A.shadow,k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=A.shadow.matrix,M++}n.point[v]=B,v++}else if(A.isHemisphereLight){const B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(U),B.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=B,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,R.directionalLength=f,R.pointLength=v,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=T,n.version=Ag++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Wc(r){const t=new Rg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Pg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Wc(r),t.set(i,[a])):s>=o.length?(a=new Wc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Lg(r,t,e){let n=new wl;const i=new dt,s=new dt,o=new ge,a=new Vh({depthPacking:Eh}),l=new Jd,c={},h=e.maxTextureSize,u={[ii]:je,[je]:ii,[_e]:_e},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Te;v.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new et(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=r.getRenderTarget(),S=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Ke),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==Kn&&this.type===Kn,N=p===Kn&&this.type!==Kn;for(let F=0,B=b.length;F<B;F++){const W=b[F],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const $=k.getFrameExtents();if(i.multiply($),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,k.mapSize.y=s.y)),k.map===null||U===!0||N===!0){const ft=this.type!==Kn?{minFilter:qe,magFilter:qe}:{};k.map!==null&&k.map.dispose(),k.map=new Qe(i.x,i.y,ft),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const nt=k.getViewportCount();for(let ft=0;ft<nt;ft++){const Ft=k.getViewport(ft);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),L.viewport(o),k.updateMatrices(W,ft),n=k.getFrustum(),_(T,R,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Kn&&x(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(y,S,A)};function x(b,T){const R=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qe(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,f,g,null)}function M(b,T,R,y){let S=null;const A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)S=A;else if(S=R.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=S.uuid,U=T.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let F=N[U];F===void 0&&(F=S.clone(),N[U]=F,T.addEventListener("dispose",w)),S=F}if(S.visible=T.visible,S.wireframe=T.wireframe,y===Kn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=r.properties.get(S);L.light=R}return S}function _(b,T,R,y,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const U=t.update(b),N=b.material;if(Array.isArray(N)){const F=U.groups;for(let B=0,W=F.length;B<W;B++){const k=F[B],$=N[k.materialIndex];if($&&$.visible){const nt=M(b,$,y,S);b.onBeforeShadow(r,b,T,R,U,nt,k),r.renderBufferDirect(R,null,U,nt,b,k),b.onAfterShadow(r,b,T,R,U,nt,k)}}}else if(N.visible){const F=M(b,N,y,S);b.onBeforeShadow(r,b,T,R,U,F,null),r.renderBufferDirect(R,null,U,F,b,null),b.onAfterShadow(r,b,T,R,U,F,null)}}const L=b.children;for(let U=0,N=L.length;U<N;U++)_(L[U],T,R,y,S)}function w(b){b.target.removeEventListener("dispose",w);for(const R in c){const y=c[R],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Ug={[ga]:va,[_a]:ya,[xa]:wa,[Ms]:Ma,[va]:ga,[ya]:_a,[wa]:xa,[Ma]:Ms};function Ng(r,t){function e(){let O=!1;const it=new ge;let ht=null;const Ct=new ge(0,0,0,0);return{setMask:function(st){ht!==st&&!O&&(r.colorMask(st,st,st,st),ht=st)},setLocked:function(st){O=st},setClear:function(st,J,It,Kt,xe){xe===!0&&(st*=Kt,J*=Kt,It*=Kt),it.set(st,J,It,Kt),Ct.equals(it)===!1&&(r.clearColor(st,J,It,Kt),Ct.copy(it))},reset:function(){O=!1,ht=null,Ct.set(-1,0,0,0)}}}function n(){let O=!1,it=!1,ht=null,Ct=null,st=null;return{setReversed:function(J){if(it!==J){const It=t.get("EXT_clip_control");J?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),it=J;const Kt=st;st=null,this.setClear(Kt)}},getReversed:function(){return it},setTest:function(J){J?j(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(J){ht!==J&&!O&&(r.depthMask(J),ht=J)},setFunc:function(J){if(it&&(J=Ug[J]),Ct!==J){switch(J){case ga:r.depthFunc(r.NEVER);break;case va:r.depthFunc(r.ALWAYS);break;case _a:r.depthFunc(r.LESS);break;case Ms:r.depthFunc(r.LEQUAL);break;case xa:r.depthFunc(r.EQUAL);break;case Ma:r.depthFunc(r.GEQUAL);break;case ya:r.depthFunc(r.GREATER);break;case wa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ct=J}},setLocked:function(J){O=J},setClear:function(J){st!==J&&(it&&(J=1-J),r.clearDepth(J),st=J)},reset:function(){O=!1,ht=null,Ct=null,st=null,it=!1}}}function i(){let O=!1,it=null,ht=null,Ct=null,st=null,J=null,It=null,Kt=null,xe=null;return{setTest:function(ce){O||(ce?j(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(ce){it!==ce&&!O&&(r.stencilMask(ce),it=ce)},setFunc:function(ce,Vn,Nn){(ht!==ce||Ct!==Vn||st!==Nn)&&(r.stencilFunc(ce,Vn,Nn),ht=ce,Ct=Vn,st=Nn)},setOp:function(ce,Vn,Nn){(J!==ce||It!==Vn||Kt!==Nn)&&(r.stencilOp(ce,Vn,Nn),J=ce,It=Vn,Kt=Nn)},setLocked:function(ce){O=ce},setClear:function(ce){xe!==ce&&(r.clearStencil(ce),xe=ce)},reset:function(){O=!1,it=null,ht=null,Ct=null,st=null,J=null,It=null,Kt=null,xe=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,M=null,_=null,w=null,b=null,T=new Rt(0,0,0),R=0,y=!1,S=null,A=null,L=null,U=null,N=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=W>=2);let $=null,nt={};const ft=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),Et=new ge().fromArray(ft),kt=new ge().fromArray(Ft);function Bt(O,it,ht,Ct){const st=new Uint8Array(4),J=r.createTexture();r.bindTexture(O,J),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let It=0;It<ht;It++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,Ct,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(it+It,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return J}const Y={};Y[r.TEXTURE_2D]=Bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=Bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=Bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=Bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(r.DEPTH_TEST),o.setFunc(Ms),ot(!1),Q(zl),j(r.CULL_FACE),yt(Ke);function j(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function rt(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function wt(O,it){return u[O]!==it?(r.bindFramebuffer(O,it),u[O]=it,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function vt(O,it){let ht=f,Ct=!1;if(O){ht=d.get(it),ht===void 0&&(ht=[],d.set(it,ht));const st=O.textures;if(ht.length!==st.length||ht[0]!==r.COLOR_ATTACHMENT0){for(let J=0,It=st.length;J<It;J++)ht[J]=r.COLOR_ATTACHMENT0+J;ht.length=st.length,Ct=!0}}else ht[0]!==r.BACK&&(ht[0]=r.BACK,Ct=!0);Ct&&r.drawBuffers(ht)}function $t(O){return v!==O?(r.useProgram(O),v=O,!0):!1}const St={[jn]:r.FUNC_ADD,[gu]:r.FUNC_SUBTRACT,[vu]:r.FUNC_REVERSE_SUBTRACT};St[_u]=r.MIN,St[xu]=r.MAX;const D={[fa]:r.ZERO,[Mu]:r.ONE,[yu]:r.SRC_COLOR,[pa]:r.SRC_ALPHA,[Eu]:r.SRC_ALPHA_SATURATE,[ch]:r.DST_COLOR,[lh]:r.DST_ALPHA,[wu]:r.ONE_MINUS_SRC_COLOR,[ma]:r.ONE_MINUS_SRC_ALPHA,[bu]:r.ONE_MINUS_DST_COLOR,[Su]:r.ONE_MINUS_DST_ALPHA,[Tu]:r.CONSTANT_COLOR,[Au]:r.ONE_MINUS_CONSTANT_COLOR,[Cu]:r.CONSTANT_ALPHA,[Ru]:r.ONE_MINUS_CONSTANT_ALPHA};function yt(O,it,ht,Ct,st,J,It,Kt,xe,ce){if(O===Ke){g===!0&&(rt(r.BLEND),g=!1);return}if(g===!1&&(j(r.BLEND),g=!0),O!==ah){if(O!==m||ce!==y){if((p!==jn||_!==jn)&&(r.blendEquation(r.FUNC_ADD),p=jn,_=jn),ce)switch(O){case vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xe:r.blendFunc(r.ONE,r.ONE);break;case Hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xe:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,w=null,b=null,T.set(0,0,0),R=0,m=O,y=ce}return}st=st||it,J=J||ht,It=It||Ct,(it!==p||st!==_)&&(r.blendEquationSeparate(St[it],St[st]),p=it,_=st),(ht!==x||Ct!==M||J!==w||It!==b)&&(r.blendFuncSeparate(D[ht],D[Ct],D[J],D[It]),x=ht,M=Ct,w=J,b=It),(Kt.equals(T)===!1||xe!==R)&&(r.blendColor(Kt.r,Kt.g,Kt.b,xe),T.copy(Kt),R=xe),m=O,y=!1}function mt(O,it){O.side===_e?rt(r.CULL_FACE):j(r.CULL_FACE);let ht=O.side===je;it&&(ht=!ht),ot(ht),O.blending===vs&&O.transparent===!1?yt(Ke):yt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Ct=O.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),At(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){S!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),S=O)}function Q(O){O!==pu?(j(r.CULL_FACE),O!==A&&(O===zl?r.cullFace(r.BACK):O===mu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),A=O}function Gt(O){O!==L&&(B&&r.lineWidth(O),L=O)}function At(O,it,ht){O?(j(r.POLYGON_OFFSET_FILL),(U!==it||N!==ht)&&(r.polygonOffset(it,ht),U=it,N=ht)):rt(r.POLYGON_OFFSET_FILL)}function Zt(O){O?j(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function Pe(O){O===void 0&&(O=r.TEXTURE0+F-1),$!==O&&(r.activeTexture(O),$=O)}function Se(O,it,ht){ht===void 0&&($===null?ht=r.TEXTURE0+F-1:ht=$);let Ct=nt[ht];Ct===void 0&&(Ct={type:void 0,texture:void 0},nt[ht]=Ct),(Ct.type!==O||Ct.texture!==it)&&($!==ht&&(r.activeTexture(ht),$=ht),r.bindTexture(O,it||Y[O]),Ct.type=O,Ct.texture=it)}function I(){const O=nt[$];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{r.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{r.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{r.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{r.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{r.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{r.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{r.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(O){Et.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Et.copy(O))}function Vt(O){kt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),kt.copy(O))}function Nt(O,it){let ht=c.get(it);ht===void 0&&(ht=new WeakMap,c.set(it,ht));let Ct=ht.get(O);Ct===void 0&&(Ct=r.getUniformBlockIndex(it,O.name),ht.set(O,Ct))}function gt(O,it){const Ct=c.get(it).get(O);l.get(it)!==Ct&&(r.uniformBlockBinding(it,Ct,O.__bindingPointIndex),l.set(it,Ct))}function Yt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},$=null,nt={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,M=null,_=null,w=null,b=null,T=new Rt(0,0,0),R=0,y=!1,S=null,A=null,L=null,U=null,N=null,Et.set(0,0,r.canvas.width,r.canvas.height),kt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:rt,bindFramebuffer:wt,drawBuffers:vt,useProgram:$t,setBlending:yt,setMaterial:mt,setFlipSided:ot,setCullFace:Q,setLineWidth:Gt,setPolygonOffset:At,setScissorTest:Zt,activeTexture:Pe,bindTexture:Se,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ut,texImage3D:at,updateUBOMapping:Nt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:xt,viewport:Vt,reset:Yt}}function Fg(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,E){return f?new OffscreenCanvas(I,E):oo("canvas")}function g(I,E,V){let K=1;const tt=Se(I);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Z=Math.floor(K*tt.width),Pt=Math.floor(K*tt.height);u===void 0&&(u=v(Z,Pt));const ct=E?v(Z,Pt):u;return ct.width=Z,ct.height=Pt,ct.getContext("2d").drawImage(I,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Pt+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,E,V,K,tt=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=E;if(E===r.RED&&(V===r.FLOAT&&(Z=r.R32F),V===r.HALF_FLOAT&&(Z=r.R16F),V===r.UNSIGNED_BYTE&&(Z=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.R8UI),V===r.UNSIGNED_SHORT&&(Z=r.R16UI),V===r.UNSIGNED_INT&&(Z=r.R32UI),V===r.BYTE&&(Z=r.R8I),V===r.SHORT&&(Z=r.R16I),V===r.INT&&(Z=r.R32I)),E===r.RG&&(V===r.FLOAT&&(Z=r.RG32F),V===r.HALF_FLOAT&&(Z=r.RG16F),V===r.UNSIGNED_BYTE&&(Z=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RG8UI),V===r.UNSIGNED_SHORT&&(Z=r.RG16UI),V===r.UNSIGNED_INT&&(Z=r.RG32UI),V===r.BYTE&&(Z=r.RG8I),V===r.SHORT&&(Z=r.RG16I),V===r.INT&&(Z=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),V===r.UNSIGNED_INT&&(Z=r.RGB32UI),V===r.BYTE&&(Z=r.RGB8I),V===r.SHORT&&(Z=r.RGB16I),V===r.INT&&(Z=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),V===r.UNSIGNED_INT&&(Z=r.RGBA32UI),V===r.BYTE&&(Z=r.RGBA8I),V===r.SHORT&&(Z=r.RGBA16I),V===r.INT&&(Z=r.RGBA32I)),E===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),E===r.RGBA){const Pt=tt?so:re.getTransfer(K);V===r.FLOAT&&(Z=r.RGBA32F),V===r.HALF_FLOAT&&(Z=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Z=Pt===de?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(I,E){let V;return I?E===null||E===Wi||E===Ss?V=r.DEPTH24_STENCIL8:E===Pn?V=r.DEPTH32F_STENCIL8:E===tr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===Ss?V=r.DEPTH_COMPONENT24:E===Pn?V=r.DEPTH_COMPONENT32F:E===tr&&(V=r.DEPTH_COMPONENT16),V}function w(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==qe&&I.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function b(I){const E=I.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&h.delete(E)}function T(I){const E=I.target;E.removeEventListener("dispose",T),S(E)}function R(I){const E=n.get(I);if(E.__webglInit===void 0)return;const V=I.source,K=d.get(V);if(K){const tt=K[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(I),Object.keys(K).length===0&&d.delete(V)}n.remove(I)}function y(I){const E=n.get(I);r.deleteTexture(E.__webglTexture);const V=I.source,K=d.get(V);delete K[E.__cacheKey],o.memory.textures--}function S(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let tt=0;tt<E.__webglFramebuffer[K].length;tt++)r.deleteFramebuffer(E.__webglFramebuffer[K][tt]);else r.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)r.deleteFramebuffer(E.__webglFramebuffer[K]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=I.textures;for(let K=0,tt=V.length;K<tt;K++){const Z=n.get(V[K]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(I)}let A=0;function L(){A=0}function U(){const I=A;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),A+=1,I}function N(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function F(I,E){const V=n.get(I);if(I.isVideoTexture&&Zt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){const K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function B(I,E){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function W(I,E){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function k(I,E){const V=n.get(I);if(I.version>0&&V.__version!==I.version){j(V,I,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}const $={[Ln]:r.REPEAT,[Bi]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},nt={[qe]:r.NEAREST,[Iu]:r.NEAREST_MIPMAP_NEAREST,[fr]:r.NEAREST_MIPMAP_LINEAR,[Sn]:r.LINEAR,[Mo]:r.LINEAR_MIPMAP_NEAREST,[zi]:r.LINEAR_MIPMAP_LINEAR},ft={[Nu]:r.NEVER,[Hu]:r.ALWAYS,[Fu]:r.LESS,[Th]:r.LEQUAL,[Ou]:r.EQUAL,[zu]:r.GEQUAL,[ku]:r.GREATER,[Bu]:r.NOTEQUAL};function Ft(I,E){if(E.type===Pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Sn||E.magFilter===Mo||E.magFilter===fr||E.magFilter===zi||E.minFilter===Sn||E.minFilter===Mo||E.minFilter===fr||E.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,$[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,$[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,$[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,nt[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==fr&&E.minFilter!==zi||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Et(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",b));const K=E.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const Z=N(E);if(Z!==I.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[Z].usedTimes++;const Pt=tt[I.__cacheKey];Pt!==void 0&&(tt[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(E)),I.__cacheKey=Z,I.__webglTexture=tt[Z].texture}return V}function kt(I,E,V){return Math.floor(Math.floor(I/V)/E)}function Bt(I,E,V,K){const Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,V,K,E.data);else{Z.sort((at,xt)=>at.start-xt.start);let Pt=0;for(let at=1;at<Z.length;at++){const xt=Z[Pt],Vt=Z[at],Nt=xt.start+xt.count,gt=kt(Vt.start,E.width,4),Yt=kt(xt.start,E.width,4);Vt.start<=Nt+1&&gt===Yt&&kt(Vt.start+Vt.count-1,E.width,4)===gt?xt.count=Math.max(xt.count,Vt.start+Vt.count-xt.start):(++Pt,Z[Pt]=Vt)}Z.length=Pt+1;const ct=r.getParameter(r.UNPACK_ROW_LENGTH),Tt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ut=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let at=0,xt=Z.length;at<xt;at++){const Vt=Z[at],Nt=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),Yt=Nt%E.width,O=Math.floor(Nt/E.width),it=gt,ht=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Yt),r.pixelStorei(r.UNPACK_SKIP_ROWS,O),e.texSubImage2D(r.TEXTURE_2D,0,Yt,O,it,ht,V,K,E.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ct),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Tt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ut)}}function Y(I,E,V){let K=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=r.TEXTURE_3D);const tt=Et(I,E),Z=E.source;e.bindTexture(K,I.__webglTexture,r.TEXTURE0+V);const Pt=n.get(Z);if(Z.version!==Pt.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const ct=re.getPrimaries(re.workingColorSpace),Tt=E.colorSpace===Jn?null:re.getPrimaries(E.colorSpace),Ut=E.colorSpace===Jn||ct===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let at=g(E.image,!1,i.maxTextureSize);at=Pe(E,at);const xt=s.convert(E.format,E.colorSpace),Vt=s.convert(E.type);let Nt=M(E.internalFormat,xt,Vt,E.colorSpace,E.isVideoTexture);Ft(K,E);let gt;const Yt=E.mipmaps,O=E.isVideoTexture!==!0,it=Pt.__version===void 0||tt===!0,ht=Z.dataReady,Ct=w(E,at);if(E.isDepthTexture)Nt=_(E.format===bs,E.type),it&&(O?e.texStorage2D(r.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,Nt,at.width,at.height,0,xt,Vt,null));else if(E.isDataTexture)if(Yt.length>0){O&&it&&e.texStorage2D(r.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let st=0,J=Yt.length;st<J;st++)gt=Yt[st],O?ht&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(r.TEXTURE_2D,st,Nt,gt.width,gt.height,0,xt,Vt,gt.data);E.generateMipmaps=!1}else O?(it&&e.texStorage2D(r.TEXTURE_2D,Ct,Nt,at.width,at.height),ht&&Bt(E,at,xt,Vt)):e.texImage2D(r.TEXTURE_2D,0,Nt,at.width,at.height,0,xt,Vt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ct,Nt,Yt[0].width,Yt[0].height,at.depth);for(let st=0,J=Yt.length;st<J;st++)if(gt=Yt[st],E.format!==Dn)if(xt!==null)if(O){if(ht)if(E.layerUpdates.size>0){const It=yc(gt.width,gt.height,E.format,E.type);for(const Kt of E.layerUpdates){const xe=gt.data.subarray(Kt*It/gt.data.BYTES_PER_ELEMENT,(Kt+1)*It/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,Kt,gt.width,gt.height,1,xt,xe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,at.depth,xt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ht&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,at.depth,xt,Vt,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,at.depth,0,xt,Vt,gt.data)}else{O&&it&&e.texStorage2D(r.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let st=0,J=Yt.length;st<J;st++)gt=Yt[st],E.format!==Dn?xt!==null?O?ht&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,st,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ht&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(r.TEXTURE_2D,st,Nt,gt.width,gt.height,0,xt,Vt,gt.data)}else if(E.isDataArrayTexture)if(O){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ct,Nt,at.width,at.height,at.depth),ht)if(E.layerUpdates.size>0){const st=yc(at.width,at.height,E.format,E.type);for(const J of E.layerUpdates){const It=at.data.subarray(J*st/at.data.BYTES_PER_ELEMENT,(J+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,xt,Vt,It)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Vt,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,xt,Vt,at.data);else if(E.isData3DTexture)O?(it&&e.texStorage3D(r.TEXTURE_3D,Ct,Nt,at.width,at.height,at.depth),ht&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Vt,at.data)):e.texImage3D(r.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,xt,Vt,at.data);else if(E.isFramebufferTexture){if(it)if(O)e.texStorage2D(r.TEXTURE_2D,Ct,Nt,at.width,at.height);else{let st=at.width,J=at.height;for(let It=0;It<Ct;It++)e.texImage2D(r.TEXTURE_2D,It,Nt,st,J,0,xt,Vt,null),st>>=1,J>>=1}}else if(Yt.length>0){if(O&&it){const st=Se(Yt[0]);e.texStorage2D(r.TEXTURE_2D,Ct,Nt,st.width,st.height)}for(let st=0,J=Yt.length;st<J;st++)gt=Yt[st],O?ht&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,xt,Vt,gt):e.texImage2D(r.TEXTURE_2D,st,Nt,xt,Vt,gt);E.generateMipmaps=!1}else if(O){if(it){const st=Se(at);e.texStorage2D(r.TEXTURE_2D,Ct,Nt,st.width,st.height)}ht&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Vt,at)}else e.texImage2D(r.TEXTURE_2D,0,Nt,xt,Vt,at);m(E)&&p(K),Pt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function j(I,E,V){if(E.image.length!==6)return;const K=Et(I,E),tt=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);const Z=n.get(tt);if(tt.version!==Z.__version||K===!0){e.activeTexture(r.TEXTURE0+V);const Pt=re.getPrimaries(re.workingColorSpace),ct=E.colorSpace===Jn?null:re.getPrimaries(E.colorSpace),Tt=E.colorSpace===Jn||Pt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Ut=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Ut&&!at?xt[J]=g(E.image[J],!0,i.maxCubemapSize):xt[J]=at?E.image[J].image:E.image[J],xt[J]=Pe(E,xt[J]);const Vt=xt[0],Nt=s.convert(E.format,E.colorSpace),gt=s.convert(E.type),Yt=M(E.internalFormat,Nt,gt,E.colorSpace),O=E.isVideoTexture!==!0,it=Z.__version===void 0||K===!0,ht=tt.dataReady;let Ct=w(E,Vt);Ft(r.TEXTURE_CUBE_MAP,E);let st;if(Ut){O&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,Yt,Vt.width,Vt.height);for(let J=0;J<6;J++){st=xt[J].mipmaps;for(let It=0;It<st.length;It++){const Kt=st[It];E.format!==Dn?Nt!==null?O?ht&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It,0,0,Kt.width,Kt.height,Nt,Kt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It,Yt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It,0,0,Kt.width,Kt.height,Nt,gt,Kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It,Yt,Kt.width,Kt.height,0,Nt,gt,Kt.data)}}}else{if(st=E.mipmaps,O&&it){st.length>0&&Ct++;const J=Se(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(at){O?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Nt,gt,xt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,xt[J].width,xt[J].height,0,Nt,gt,xt[J].data);for(let It=0;It<st.length;It++){const xe=st[It].image[J].image;O?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It+1,0,0,xe.width,xe.height,Nt,gt,xe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It+1,Yt,xe.width,xe.height,0,Nt,gt,xe.data)}}else{O?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Nt,gt,xt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Nt,gt,xt[J]);for(let It=0;It<st.length;It++){const Kt=st[It];O?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It+1,0,0,Nt,gt,Kt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,It+1,Yt,Nt,gt,Kt.image[J])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),Z.__version=tt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function rt(I,E,V,K,tt,Z){const Pt=s.convert(V.format,V.colorSpace),ct=s.convert(V.type),Tt=M(V.internalFormat,Pt,ct,V.colorSpace),Ut=n.get(E),at=n.get(V);if(at.__renderTarget=E,!Ut.__hasExternalTextures){const xt=Math.max(1,E.width>>Z),Vt=Math.max(1,E.height>>Z);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,Tt,xt,Vt,E.depth,0,Pt,ct,null):e.texImage2D(tt,Z,Tt,xt,Vt,0,Pt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),At(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,tt,at.__webglTexture,0,Gt(E)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,tt,at.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function wt(I,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){const K=E.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Z=_(E.stencilBuffer,tt),Pt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Gt(E);At(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,Z,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,Z,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Z,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pt,r.RENDERBUFFER,I)}else{const K=E.textures;for(let tt=0;tt<K.length;tt++){const Z=K[tt],Pt=s.convert(Z.format,Z.colorSpace),ct=s.convert(Z.type),Tt=M(Z.internalFormat,Pt,ct,Z.colorSpace),Ut=Gt(E);V&&At(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,Tt,E.width,E.height):At(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,Tt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function vt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const tt=K.__webglTexture,Z=Gt(E);if(E.depthTexture.format===er)At(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(E.depthTexture.format===bs)At(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function $t(I){const E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const K=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=K}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=I.texture.mipmaps;K&&K.length>0?vt(E.__webglFramebuffer[0],I):vt(E.__webglFramebuffer,I)}else if(V){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=r.createRenderbuffer(),wt(E.__webglDepthbuffer[K],I,!1);else{const tt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,Z)}}else{const K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),wt(E.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,Z)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(I,E,V){const K=n.get(I);E!==void 0&&rt(K.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&$t(I)}function D(I){const E=I.texture,V=n.get(I),K=n.get(E);I.addEventListener("dispose",T);const tt=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Pt=tt.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=E.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)V.__webglFramebuffer[ct][Tt]=r.createFramebuffer()}else V.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)V.__webglFramebuffer[ct]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Pt)for(let ct=0,Tt=tt.length;ct<Tt;ct++){const Ut=n.get(tt[ct]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&At(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const Tt=tt[ct];V.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ct]);const Ut=s.convert(Tt.format,Tt.colorSpace),at=s.convert(Tt.type),xt=M(Tt.internalFormat,Ut,at,Tt.colorSpace,I.isXRRenderTarget===!0),Vt=Gt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,xt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,V.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),wt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ft(r.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)rt(V.__webglFramebuffer[ct][Tt],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else rt(V.__webglFramebuffer[ct],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ct=0,Tt=tt.length;ct<Tt;ct++){const Ut=tt[ct],at=n.get(Ut);let xt=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),Ft(xt,Ut),rt(V.__webglFramebuffer,I,Ut,r.COLOR_ATTACHMENT0+ct,xt,0),m(Ut)&&p(xt)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),Ft(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)rt(V.__webglFramebuffer[Tt],I,E,r.COLOR_ATTACHMENT0,ct,Tt);else rt(V.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,ct,0);m(E)&&p(ct),e.unbindTexture()}I.depthBuffer&&$t(I)}function yt(I){const E=I.textures;for(let V=0,K=E.length;V<K;V++){const tt=E[V];if(m(tt)){const Z=x(I),Pt=n.get(tt).__webglTexture;e.bindTexture(Z,Pt),p(Z),e.unbindTexture()}}}const mt=[],ot=[];function Q(I){if(I.samples>0){if(At(I)===!1){const E=I.textures,V=I.width,K=I.height;let tt=r.COLOR_BUFFER_BIT;const Z=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=n.get(I),ct=E.length>1;if(ct)for(let Ut=0;Ut<E.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Tt=I.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const at=n.get(E[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,at,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,tt,r.NEAREST),l===!0&&(mt.length=0,ot.length=0,mt.push(r.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(mt.push(Z),ot.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ot)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let Ut=0;Ut<E.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const at=n.get(E[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,at,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Gt(I){return Math.min(i.maxSamples,I.samples)}function At(I){const E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Zt(I){const E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Pe(I,E){const V=I.colorSpace,K=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Es&&V!==Jn&&(re.getTransfer(V)===de?(K!==Dn||tt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=D,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=At}function Og(r,t){function e(n,i=Jn){let s;const o=re.getTransfer(i);if(n===zn)return r.UNSIGNED_BYTE;if(n===fl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return r.BYTE;if(n===xh)return r.SHORT;if(n===tr)return r.UNSIGNED_SHORT;if(n===dl)return r.INT;if(n===Wi)return r.UNSIGNED_INT;if(n===Pn)return r.FLOAT;if(n===ln)return r.HALF_FLOAT;if(n===wh)return r.ALPHA;if(n===Sh)return r.RGB;if(n===Dn)return r.RGBA;if(n===er)return r.DEPTH_COMPONENT;if(n===bs)return r.DEPTH_STENCIL;if(n===mo)return r.RED;if(n===ml)return r.RED_INTEGER;if(n===bh)return r.RG;if(n===gl)return r.RG_INTEGER;if(n===vl)return r.RGBA_INTEGER;if(n===Zr||n===Kr||n===jr||n===Jr)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Da||n===Ia)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pa||n===Da)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Ua||n===Na||n===Fa||n===Oa||n===ka||n===Ba||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===Ya)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===$a||n===Za)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===qa)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===ja||n===Ja||n===Qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`;class zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:kg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends Rs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=typeof XRWebGLBinding<"u",m=new zg,p={},x=e.getContextAttributes();let M=null,_=null;const w=[],b=[],T=new dt;let R=null;const y=new an;y.viewport=new ge;const S=new an;S.viewport=new ge;const A=[y,S],L=new af;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=w[Y];return j===void 0&&(j=new Ho,w[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=w[Y];return j===void 0&&(j=new Ho,w[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=w[Y];return j===void 0&&(j=new Ho,w[Y]=j),j.getHandSpace()};function F(Y){const j=b.indexOf(Y.inputSource);if(j===-1)return;const rt=w[j];rt!==void 0&&(rt.update(Y.inputSource,Y.frame,c||o),rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let Y=0;Y<w.length;Y++){const j=b[Y];j!==null&&(b[Y]=null,w[Y].disconnect(j))}U=null,N=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,wt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?bs:er,wt=x.stencil?Ss:Wi);const $t={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer($t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Qe(d.textureWidth,d.textureHeight,{format:Dn,type:zn,depthTexture:new Sl(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qe(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let j=0;j<Y.removed.length;j++){const rt=Y.removed[j],wt=b.indexOf(rt);wt>=0&&(b[wt]=null,w[wt].disconnect(rt))}for(let j=0;j<Y.added.length;j++){const rt=Y.added[j];let wt=b.indexOf(rt);if(wt===-1){for(let $t=0;$t<w.length;$t++)if($t>=b.length){b.push(rt),wt=$t;break}else if(b[$t]===null){b[$t]=rt,wt=$t;break}if(wt===-1)break}const vt=w[wt];vt&&vt.connect(rt)}}const k=new P,$=new P;function nt(Y,j,rt){k.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(rt.matrixWorld);const wt=k.distanceTo($),vt=j.projectionMatrix.elements,$t=rt.projectionMatrix.elements,St=vt[14]/(vt[10]-1),D=vt[14]/(vt[10]+1),yt=(vt[9]+1)/vt[5],mt=(vt[9]-1)/vt[5],ot=(vt[8]-1)/vt[0],Q=($t[8]+1)/$t[0],Gt=St*ot,At=St*Q,Zt=wt/(-ot+Q),Pe=Zt*-ot;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pe),Y.translateZ(Zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Se=St+Zt,I=D+Zt,E=Gt-Pe,V=At+(wt-Pe),K=yt*D/I*Se,tt=mt*D/I*Se;Y.projectionMatrix.makePerspective(E,V,K,tt,Se,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let j=Y.near,rt=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),L.near=S.near=y.near=j,L.far=S.far=y.far=rt,(U!==L.near||N!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,N=L.far),L.layers.mask=Y.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const wt=Y.parent,vt=L.cameras;ft(L,wt);for(let $t=0;$t<vt.length;$t++)ft(vt[$t],wt);vt.length===2?nt(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),Ft(Y,L,wt)};function Ft(Y,j,rt){rt===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Et=null;function kt(Y,j){if(h=j.getViewerPose(c||o),v=j,h!==null){const rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let wt=!1;rt.length!==L.cameras.length&&(L.cameras.length=0,wt=!0);for(let D=0;D<rt.length;D++){const yt=rt[D];let mt=null;if(f!==null)mt=f.getViewport(yt);else{const Q=u.getViewSubImage(d,yt);mt=Q.viewport,D===0&&(t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_))}let ot=A[D];ot===void 0&&(ot=new an,ot.layers.enable(D),ot.viewport=new ge,A[D]=ot),ot.matrix.fromArray(yt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(yt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(mt.x,mt.y,mt.width,mt.height),D===0&&(L.matrix.copy(ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),wt===!0&&L.cameras.push(ot)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const D=u.getDepthInformation(rt[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<rt.length;D++){const yt=rt[D].camera;if(yt){let mt=p[yt];mt||(mt=new zh,p[yt]=mt);const ot=u.getCameraImage(yt);mt.sourceTexture=ot}}}}for(let rt=0;rt<w.length;rt++){const wt=b[rt],vt=w[rt];wt!==null&&vt!==void 0&&vt.update(wt,j,c||o)}Et&&Et(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}const Bt=new Wh;Bt.setAnimationLoop(kt),this.setAnimationLoop=function(Y){Et=Y},this.dispose=function(){}}}const Ii=new Un,Gg=new le;function Vg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,Ii.copy(_),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wg(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;n.uniformBlockBinding(x,_)}function c(x,M){let _=i[x.id];_===void 0&&(v(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const w=M.program;n.updateUBOMapping(x,w);const b=t.render.frame;s[x.id]!==b&&(d(x),s[x.id]=b)}function h(x){const M=u();x.__bindingPointIndex=M;const _=r.createBuffer(),w=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],_=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let b=0,T=_.length;b<T;b++){const R=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,S=R.length;y<S;y++){const A=R[y];if(f(A,b,y,w)===!0){const L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let F=0;F<U.length;F++){const B=U[F],W=g(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,L+N,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,M,_,w){const b=x.value,T=M+"_"+_;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const R=w[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function v(x){const M=x.uniforms;let _=0;const w=16;for(let T=0,R=M.length;T<R;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,A=y.length;S<A;S++){const L=y[S],U=Array.isArray(L.value)?L.value:[L.value];for(let N=0,F=U.length;N<F;N++){const B=U[N],W=g(B),k=_%w,$=k%W.boundary,nt=k+$;_+=$,nt!==0&&w-nt<W.storage&&(_+=w-nt),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=W.storage}}}const b=_%w;return b>0&&(_+=w-b),x.__size=_,x.__cache={},this}function g(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Xg{constructor(t={}){const{canvas:e=rd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=Fe;let b=0,T=0,R=null,y=-1,S=null;const A=new ge,L=new ge;let U=null;const N=new Rt(0);let F=0,B=e.width,W=e.height,k=1,$=null,nt=null;const ft=new ge(0,0,B,W),Ft=new ge(0,0,B,W);let Et=!1;const kt=new wl;let Bt=!1,Y=!1;const j=new le,rt=new P,wt=new ge,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function St(){return R===null?k:1}let D=n;function yt(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hl}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){const z="webgl2";if(D=yt(z,C),D===null)throw yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,ot,Q,Gt,At,Zt,Pe,Se,I,E,V,K,tt,Z,Pt,ct,Tt,Ut,at,xt,Vt,Nt,gt,Yt;function O(){mt=new em(D),mt.init(),Nt=new Og(D,mt),ot=new $0(D,mt,t,Nt),Q=new Ng(D,mt),ot.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),Gt=new sm(D),At=new wg,Zt=new Fg(D,mt,Q,At,ot,Nt,Gt),Pe=new K0(_),Se=new tm(_),I=new hf(D),gt=new Y0(D,I),E=new nm(D,I,Gt,gt),V=new om(D,E,I,Gt),at=new rm(D,ot,Zt),ct=new Z0(At),K=new yg(_,Pe,Se,mt,ot,gt,ct),tt=new Vg(_,At),Z=new bg,Pt=new Pg(mt),Ut=new X0(_,Pe,Se,Q,V,f,l),Tt=new Lg(_,V,ot),Yt=new Wg(D,Gt,ot,Q),xt=new q0(D,mt,Gt),Vt=new im(D,mt,Gt),Gt.programs=K.programs,_.capabilities=ot,_.extensions=mt,_.properties=At,_.renderLists=Z,_.shadowMap=Tt,_.state=Q,_.info=Gt}O();const it=new Hg(_,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(B,W,!1))},this.getSize=function(C){return C.set(B,W)},this.setSize=function(C,z,X=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,W=z,e.width=Math.floor(C*k),e.height=Math.floor(z*k),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(B*k,W*k).floor()},this.setDrawingBufferSize=function(C,z,X){B=C,W=z,k=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,z,X,q){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,z,X,q),Q.viewport(A.copy(ft).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ft)},this.setScissor=function(C,z,X,q){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,z,X,q),Q.scissor(L.copy(Ft).multiplyScalar(k).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(C){Q.setScissorTest(Et=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let q=0;if(C){let H=!1;if(R!==null){const lt=R.texture.format;H=lt===vl||lt===gl||lt===ml}if(H){const lt=R.texture.type,Mt=lt===zn||lt===Wi||lt===tr||lt===Ss||lt===fl||lt===pl,Dt=Ut.getClearColor(),bt=Ut.getClearAlpha(),Xt=Dt.r,qt=Dt.g,zt=Dt.b;Mt?(v[0]=Xt,v[1]=qt,v[2]=zt,v[3]=bt,D.clearBufferuiv(D.COLOR,0,v)):(g[0]=Xt,g[1]=qt,g[2]=zt,g[3]=bt,D.clearBufferiv(D.COLOR,0,g))}else q|=D.COLOR_BUFFER_BIT}z&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ut.dispose(),Z.dispose(),Pt.dispose(),At.dispose(),Pe.dispose(),Se.dispose(),V.dispose(),gt.dispose(),Yt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",Nn),it.removeEventListener("sessionend",Ul),Ei.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=Gt.autoReset,z=Tt.enabled,X=Tt.autoUpdate,q=Tt.needsUpdate,H=Tt.type;O(),Gt.autoReset=C,Tt.enabled=z,Tt.autoUpdate=X,Tt.needsUpdate=q,Tt.type=H}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function J(C){const z=C.target;z.removeEventListener("dispose",J),It(z)}function It(C){Kt(C),At.remove(C)}function Kt(C){const z=At.get(C).programs;z!==void 0&&(z.forEach(function(X){K.releaseProgram(X)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,q,H,lt){z===null&&(z=vt);const Mt=H.isMesh&&H.matrixWorld.determinant()<0,Dt=lu(C,z,X,q,H);Q.setMaterial(q,Mt);let bt=X.index,Xt=1;if(q.wireframe===!0){if(bt=E.getWireframeAttribute(X),bt===void 0)return;Xt=2}const qt=X.drawRange,zt=X.attributes.position;let ee=qt.start*Xt,me=(qt.start+qt.count)*Xt;lt!==null&&(ee=Math.max(ee,lt.start*Xt),me=Math.min(me,(lt.start+lt.count)*Xt)),bt!==null?(ee=Math.max(ee,0),me=Math.min(me,bt.count)):zt!=null&&(ee=Math.max(ee,0),me=Math.min(me,zt.count));const De=me-ee;if(De<0||De===1/0)return;gt.setup(H,q,Dt,X,bt);let be,ve=xt;if(bt!==null&&(be=I.get(bt),ve=Vt,ve.setIndex(be)),H.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*St()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(H.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),Q.setLineWidth(Ht*St()),H.isLineSegments?ve.setMode(D.LINES):H.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else H.isPoints?ve.setMode(D.POINTS):H.isSprite&&ve.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ht=H._multiDrawStarts,Ae=H._multiDrawCounts,ae=H._multiDrawCount,hn=bt?I.get(bt).bytesPerElement:1,Yi=At.get(q).currentProgram.getUniforms();for(let un=0;un<ae;un++)Yi.setValue(D,"_gl_DrawID",un),ve.render(Ht[un]/hn,Ae[un])}else if(H.isInstancedMesh)ve.renderInstances(ee,De,H.count);else if(X.isInstancedBufferGeometry){const Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Ht);ve.renderInstances(ee,De,Ae)}else ve.render(ee,De)};function xe(C,z,X){C.transparent===!0&&C.side===_e&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,dr(C,z,X),C.side=ii,C.needsUpdate=!0,dr(C,z,X),C.side=_e):dr(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),p=Pt.get(X),p.init(z),M.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==X&&C.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const q=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){const Dt=lt[Mt];xe(Dt,X,H),q.add(Dt)}else xe(lt,X,H),q.add(lt)}),p=M.pop(),q},this.compileAsync=function(C,z,X=null){const q=this.compile(C,z,X);return new Promise(H=>{function lt(){if(q.forEach(function(Mt){At.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){H(C);return}setTimeout(lt,10)}mt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ce=null;function Vn(C){ce&&ce(C)}function Nn(){Ei.stop()}function Ul(){Ei.start()}const Ei=new Wh;Ei.setAnimationLoop(Vn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){ce=C,it.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},it.addEventListener("sessionstart",Nn),it.addEventListener("sessionend",Ul),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,R),p=Pt.get(C,M.length),p.init(z),M.push(p),j.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),kt.setFromProjectionMatrix(j,kn,z.reversedDepth),Y=this.localClippingEnabled,Bt=ct.init(this.clippingPlanes,Y),m=Z.get(C,x.length),m.init(),x.push(m),it.enabled===!0&&it.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&_o(lt,z,-1/0,_.sortObjects)}_o(C,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,nt),$t=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,$t&&Ut.addToRenderList(m,C),this.info.render.frame++,Bt===!0&&ct.beginShadows();const X=p.state.shadowsArray;Tt.render(X,C,z),Bt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){const lt=z.cameras;if(H.length>0)for(let Mt=0,Dt=lt.length;Mt<Dt;Mt++){const bt=lt[Mt];Fl(q,H,C,bt)}$t&&Ut.render(C);for(let Mt=0,Dt=lt.length;Mt<Dt;Mt++){const bt=lt[Mt];Nl(m,C,bt,bt.viewport)}}else H.length>0&&Fl(q,H,C,z),$t&&Ut.render(C),Nl(m,C,z);R!==null&&T===0&&(Zt.updateMultisampleRenderTarget(R),Zt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,z),gt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Bt===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function _o(C,z,X,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||kt.intersectsSprite(C)){q&&wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);const Mt=V.update(C),Dt=C.material;Dt.visible&&m.push(C,Mt,Dt,X,wt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||kt.intersectsObject(C))){const Mt=V.update(C),Dt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),wt.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),wt.copy(Mt.boundingSphere.center)),wt.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(Dt)){const bt=Mt.groups;for(let Xt=0,qt=bt.length;Xt<qt;Xt++){const zt=bt[Xt],ee=Dt[zt.materialIndex];ee&&ee.visible&&m.push(C,Mt,ee,X,wt.z,zt)}}else Dt.visible&&m.push(C,Mt,Dt,X,wt.z,null)}}const lt=C.children;for(let Mt=0,Dt=lt.length;Mt<Dt;Mt++)_o(lt[Mt],z,X,q)}function Nl(C,z,X,q){const H=C.opaque,lt=C.transmissive,Mt=C.transparent;p.setupLightsView(X),Bt===!0&&ct.setGlobalState(_.clippingPlanes,X),q&&Q.viewport(A.copy(q)),H.length>0&&ur(H,z,X),lt.length>0&&ur(lt,z,X),Mt.length>0&&ur(Mt,z,X),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Fl(C,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Qe(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ln:zn,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const lt=p.state.transmissionRenderTarget[q.id],Mt=q.viewport||A;lt.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const Dt=_.getRenderTarget(),bt=_.getActiveCubeFace(),Xt=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(N),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Ut.render(X);const qt=_.toneMapping;_.toneMapping=_i;const zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Bt===!0&&ct.setGlobalState(_.clippingPlanes,q),ur(C,X,q),Zt.updateMultisampleRenderTarget(lt),Zt.updateRenderTargetMipmap(lt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,De=z.length;me<De;me++){const be=z[me],ve=be.object,Ht=be.geometry,Ae=be.material,ae=be.group;if(Ae.side===_e&&ve.layers.test(q.layers)){const hn=Ae.side;Ae.side=je,Ae.needsUpdate=!0,Ol(ve,X,q,Ht,Ae,ae),Ae.side=hn,Ae.needsUpdate=!0,ee=!0}}ee===!0&&(Zt.updateMultisampleRenderTarget(lt),Zt.updateRenderTargetMipmap(lt))}_.setRenderTarget(Dt,bt,Xt),_.setClearColor(N,F),zt!==void 0&&(q.viewport=zt),_.toneMapping=qt}function ur(C,z,X){const q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,lt=C.length;H<lt;H++){const Mt=C[H],Dt=Mt.object,bt=Mt.geometry,Xt=Mt.group;let qt=Mt.material;qt.allowOverride===!0&&q!==null&&(qt=q),Dt.layers.test(X.layers)&&Ol(Dt,z,X,bt,qt,Xt)}}function Ol(C,z,X,q,H,lt){C.onBeforeRender(_,z,X,q,H,lt),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,z,X,q,C,lt),H.transparent===!0&&H.side===_e&&H.forceSinglePass===!1?(H.side=je,H.needsUpdate=!0,_.renderBufferDirect(X,z,q,H,C,lt),H.side=ii,H.needsUpdate=!0,_.renderBufferDirect(X,z,q,H,C,lt),H.side=_e):_.renderBufferDirect(X,z,q,H,C,lt),C.onAfterRender(_,z,X,q,H,lt)}function dr(C,z,X){z.isScene!==!0&&(z=vt);const q=At.get(C),H=p.state.lights,lt=p.state.shadowsArray,Mt=H.state.version,Dt=K.getParameters(C,H.state,lt,z,X),bt=K.getProgramCacheKey(Dt);let Xt=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?Se:Pe).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",J),Xt=new Map,q.programs=Xt);let qt=Xt.get(bt);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===Mt)return Bl(C,Dt),qt}else Dt.uniforms=K.getUniforms(C),C.onBeforeCompile(Dt,_),qt=K.acquireProgram(Dt,bt),Xt.set(bt,qt),q.uniforms=Dt.uniforms;const zt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=ct.uniform),Bl(C,Dt),q.needsLights=hu(C),q.lightsStateVersion=Mt,q.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMap.value=H.state.directionalShadowMap,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotShadowMap.value=H.state.spotShadowMap,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMap.value=H.state.pointShadowMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function kl(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Qr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Bl(C,z){const X=At.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function lu(C,z,X,q,H){z.isScene!==!0&&(z=vt),Zt.resetTextureUnits();const lt=z.fog,Mt=q.isMeshStandardMaterial?z.environment:null,Dt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Es,bt=(q.isMeshStandardMaterial?Se:Pe).get(q.envMap||Mt),Xt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,me=!!X.morphAttributes.color;let De=_i;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(De=_.toneMapping);const be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=be!==void 0?be.length:0,Ht=At.get(q),Ae=p.state.lights;if(Bt===!0&&(Y===!0||C!==S)){const tn=C===S&&q.id===y;ct.setState(q,C,tn)}let ae=!1;q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ae.state.version||Ht.outputColorSpace!==Dt||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==bt||q.fog===!0&&Ht.fog!==lt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==qt||Ht.morphTargets!==zt||Ht.morphNormals!==ee||Ht.morphColors!==me||Ht.toneMapping!==De||Ht.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Ht.__version=q.version);let hn=Ht.currentProgram;ae===!0&&(hn=dr(q,z,H));let Yi=!1,un=!1,Is=!1;const Ce=hn.getUniforms(),vn=Ht.uniforms;if(Q.useProgram(hn.program)&&(Yi=!0,un=!0,Is=!0),q.id!==y&&(y=q.id,un=!0),Yi||S!==C){Q.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(D,"projectionMatrix",C.projectionMatrix),Ce.setValue(D,"viewMatrix",C.matrixWorldInverse);const rn=Ce.map.cameraPosition;rn!==void 0&&rn.setValue(D,rt.setFromMatrixPosition(C.matrixWorld)),ot.logarithmicDepthBuffer&&Ce.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,un=!0,Is=!0)}if(H.isSkinnedMesh){Ce.setOptional(D,H,"bindMatrix"),Ce.setOptional(D,H,"bindMatrixInverse");const tn=H.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ce.setValue(D,"boneTexture",tn.boneTexture,Zt))}H.isBatchedMesh&&(Ce.setOptional(D,H,"batchingTexture"),Ce.setValue(D,"batchingTexture",H._matricesTexture,Zt),Ce.setOptional(D,H,"batchingIdTexture"),Ce.setValue(D,"batchingIdTexture",H._indirectTexture,Zt),Ce.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ce.setValue(D,"batchingColorTexture",H._colorsTexture,Zt));const _n=X.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&at.update(H,X,hn),(un||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,Ce.setValue(D,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vn.envMap.value=bt,vn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),un&&(Ce.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&cu(vn,Is),lt&&q.fog===!0&&tt.refreshFogUniforms(vn,lt),tt.refreshMaterialUniforms(vn,q,k,W,p.state.transmissionRenderTarget[C.id]),Qr.upload(D,kl(Ht),vn,Zt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Qr.upload(D,kl(Ht),vn,Zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(D,"center",H.center),Ce.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ce.setValue(D,"normalMatrix",H.normalMatrix),Ce.setValue(D,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const tn=q.uniformsGroups;for(let rn=0,xo=tn.length;rn<xo;rn++){const Ti=tn[rn];Yt.update(Ti,hn),Yt.bind(Ti,hn)}}return hn}function cu(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function hu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,z,X){const q=At.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),At.get(C.texture).__webglTexture=z,At.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const X=At.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const uu=D.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){R=C,b=z,T=X;let q=!0,H=null,lt=!1,Mt=!1;if(C){const bt=At.get(C);if(bt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(C);else if(bt.__hasExternalTextures)Zt.rebindTextures(C,At.get(C.texture).__webglTexture,At.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const zt=C.depthTexture;if(bt.__boundDepthTexture!==zt){if(zt!==null&&At.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);const qt=At.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?H=qt[z][X]:H=qt[z],lt=!0):C.samples>0&&Zt.useMultisampledRTT(C)===!1?H=At.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[X]:H=qt,A.copy(C.viewport),L.copy(C.scissor),U=C.scissorTest}else A.copy(ft).multiplyScalar(k).floor(),L.copy(Ft).multiplyScalar(k).floor(),U=Et;if(X!==0&&(H=uu),Q.bindFramebuffer(D.FRAMEBUFFER,H)&&q&&Q.drawBuffers(C,H),Q.viewport(A),Q.scissor(L),Q.setScissorTest(U),lt){const bt=At.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,X)}else if(Mt){const bt=z;for(let Xt=0;Xt<C.textures.length;Xt++){const qt=At.get(C.textures[Xt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xt,qt.__webglTexture,X,bt)}}else if(C!==null&&X!==0){const bt=At.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(C,z,X,q,H,lt,Mt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt]),bt){Q.bindFramebuffer(D.FRAMEBUFFER,bt);try{const Xt=C.textures[Dt],qt=Xt.format,zt=Xt.type;if(!ot.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&X>=0&&X<=C.height-H&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(z,X,q,H,Nt.convert(qt),Nt.convert(zt),lt))}finally{const Xt=R!==null?At.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,q,H,lt,Mt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt]),bt)if(z>=0&&z<=C.width-q&&X>=0&&X<=C.height-H){Q.bindFramebuffer(D.FRAMEBUFFER,bt);const Xt=C.textures[Dt],qt=Xt.format,zt=Xt.type;if(!ot.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(z,X,q,H,Nt.convert(qt),Nt.convert(zt),0);const me=R!==null?At.get(R).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,me);const De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await od(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(ee),D.deleteSync(De),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){const q=Math.pow(2,-X),H=Math.floor(C.image.width*q),lt=Math.floor(C.image.height*q),Mt=z!==null?z.x:0,Dt=z!==null?z.y:0;Zt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Mt,Dt,H,lt),Q.unbindTexture()};const du=D.createFramebuffer(),fu=D.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,q=null,H=0,lt=null){lt===null&&(H!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let Mt,Dt,bt,Xt,qt,zt,ee,me,De;const be=C.isCompressedTexture?C.mipmaps[lt]:C.image;if(X!==null)Mt=X.max.x-X.min.x,Dt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Xt=X.min.x,qt=X.min.y,zt=X.isBox3?X.min.z:0;else{const _n=Math.pow(2,-H);Mt=Math.floor(be.width*_n),Dt=Math.floor(be.height*_n),C.isDataArrayTexture?bt=be.depth:C.isData3DTexture?bt=Math.floor(be.depth*_n):bt=1,Xt=0,qt=0,zt=0}q!==null?(ee=q.x,me=q.y,De=q.z):(ee=0,me=0,De=0);const ve=Nt.convert(z.format),Ht=Nt.convert(z.type);let Ae;z.isData3DTexture?(Zt.setTexture3D(z,0),Ae=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Zt.setTexture2DArray(z,0),Ae=D.TEXTURE_2D_ARRAY):(Zt.setTexture2D(z,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ae=D.getParameter(D.UNPACK_ROW_LENGTH),hn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yi=D.getParameter(D.UNPACK_SKIP_PIXELS),un=D.getParameter(D.UNPACK_SKIP_ROWS),Is=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Ce=C.isDataArrayTexture||C.isData3DTexture,vn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const _n=At.get(C),tn=At.get(z),rn=At.get(_n.__renderTarget),xo=At.get(tn.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let Ti=0;Ti<bt;Ti++)Ce&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(C).__webglTexture,H,zt+Ti),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(z).__webglTexture,lt,De+Ti)),D.blitFramebuffer(Xt,qt,Mt,Dt,ee,me,Mt,Dt,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||At.has(C)){const _n=At.get(C),tn=At.get(z);Q.bindFramebuffer(D.READ_FRAMEBUFFER,du),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,fu);for(let rn=0;rn<bt;rn++)Ce?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,H,zt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,H),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,lt,De+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,lt),H!==0?D.blitFramebuffer(Xt,qt,Mt,Dt,ee,me,Mt,Dt,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(Ae,lt,ee,me,De+rn,Xt,qt,Mt,Dt):D.copyTexSubImage2D(Ae,lt,ee,me,Xt,qt,Mt,Dt);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ae,lt,ee,me,De,Mt,Dt,bt,ve,Ht,be.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,lt,ee,me,De,Mt,Dt,bt,ve,be.data):D.texSubImage3D(Ae,lt,ee,me,De,Mt,Dt,bt,ve,Ht,be):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,ee,me,Mt,Dt,ve,Ht,be.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,ee,me,be.width,be.height,ve,be.data):D.texSubImage2D(D.TEXTURE_2D,lt,ee,me,Mt,Dt,ve,Ht,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,hn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yi),D.pixelStorei(D.UNPACK_SKIP_ROWS,un),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Is),lt===0&&z.generateMipmaps&&D.generateMipmap(Ae),Q.unbindTexture()},this.initRenderTarget=function(C){At.get(C).__webglFramebuffer===void 0&&Zt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Zt.setTextureCube(C,0):C.isData3DTexture?Zt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Zt.setTexture2DArray(C,0):Zt.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,Q.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Gi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Si{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yg=new Cl(-1,1,1,-1,0,1);class qg extends Te{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const $g=new qg;class cr{constructor(t){this._mesh=new et($g,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Yg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Zh extends Si{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bn.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xc extends Si{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Zg extends Si{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Kg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zh(Gi),this.copyPass.material.blending=Ke,this.clock=new lf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xc!==void 0&&(o instanceof Xc?n=!0:o instanceof Zg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jg extends Si{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cs extends Si{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(s,o,{type:ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Qe(s,o,{type:ln});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Qe(s,o,{type:ln});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Jg;this.highPassUniforms=Bn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bn.clone(Gi.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Gi.vertexShader,fragmentShader:Gi.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new Ye,this._fsQuad=new cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new dt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Cs.BlurDirectionX=new dt(1,0);Cs.BlurDirectionY=new dt(0,1);const Hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Qg extends Si{constructor(){super(),this.uniforms=Bn.clone(Hr.uniforms),this.material=new Kd({name:Hr.name,uniforms:this.uniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader}),this._fsQuad=new cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ph&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tv{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,v=t-d,g=e-f;let m,p;v>g?(m=1,p=0):(m=0,p=1);const x=v-m+h,M=g-p+h,_=v-1+2*h,w=g-1+2*h,b=l&255,T=c&255,R=this.perm[b+this.perm[T]]%12,y=this.perm[b+m+this.perm[T+p]]%12,S=this.perm[b+1+this.perm[T+1]]%12;let A=.5-v*v-g*g;A<0?n=0:(A*=A,n=A*A*this._dot(this.grad3[R],v,g));let L=.5-x*x-M*M;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[y],x,M));let U=.5-_*_-w*w;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[S],_,w)),70*(n+i+s)}noise3d(t,e,n){let i,s,o,a;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,v=(h+u+d)*f,g=h-v,m=u-v,p=d-v,x=t-g,M=e-m,_=n-p;let w,b,T,R,y,S;x>=M?M>=_?(w=1,b=0,T=0,R=1,y=1,S=0):x>=_?(w=1,b=0,T=0,R=1,y=0,S=1):(w=0,b=0,T=1,R=1,y=0,S=1):M<_?(w=0,b=0,T=1,R=0,y=1,S=1):x<_?(w=0,b=1,T=0,R=0,y=1,S=1):(w=0,b=1,T=0,R=1,y=1,S=0);const A=x-w+f,L=M-b+f,U=_-T+f,N=x-R+2*f,F=M-y+2*f,B=_-S+2*f,W=x-1+3*f,k=M-1+3*f,$=_-1+3*f,nt=h&255,ft=u&255,Ft=d&255,Et=this.perm[nt+this.perm[ft+this.perm[Ft]]]%12,kt=this.perm[nt+w+this.perm[ft+b+this.perm[Ft+T]]]%12,Bt=this.perm[nt+R+this.perm[ft+y+this.perm[Ft+S]]]%12,Y=this.perm[nt+1+this.perm[ft+1+this.perm[Ft+1]]]%12;let j=.6-x*x-M*M-_*_;j<0?i=0:(j*=j,i=j*j*this._dot3(this.grad3[Et],x,M,_));let rt=.6-A*A-L*L-U*U;rt<0?s=0:(rt*=rt,s=rt*rt*this._dot3(this.grad3[kt],A,L,U));let wt=.6-N*N-F*F-B*B;wt<0?o=0:(wt*=wt,o=wt*wt*this._dot3(this.grad3[Bt],N,F,B));let vt=.6-W*W-k*k-$*$;return vt<0?a=0:(vt*=vt,a=vt*vt*this._dot3(this.grad3[Y],W,k,$)),32*(i+s+o+a)}noise4d(t,e,n,i){const s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,v;const g=(t+e+n+i)*l,m=Math.floor(t+g),p=Math.floor(e+g),x=Math.floor(n+g),M=Math.floor(i+g),_=(m+p+x+M)*c,w=m-_,b=p-_,T=x-_,R=M-_,y=t-w,S=e-b,A=n-T,L=i-R,U=y>S?32:0,N=y>A?16:0,F=S>A?8:0,B=y>L?4:0,W=S>L?2:0,k=A>L?1:0,$=U+N+F+B+W+k,nt=o[$][0]>=3?1:0,ft=o[$][1]>=3?1:0,Ft=o[$][2]>=3?1:0,Et=o[$][3]>=3?1:0,kt=o[$][0]>=2?1:0,Bt=o[$][1]>=2?1:0,Y=o[$][2]>=2?1:0,j=o[$][3]>=2?1:0,rt=o[$][0]>=1?1:0,wt=o[$][1]>=1?1:0,vt=o[$][2]>=1?1:0,$t=o[$][3]>=1?1:0,St=y-nt+c,D=S-ft+c,yt=A-Ft+c,mt=L-Et+c,ot=y-kt+2*c,Q=S-Bt+2*c,Gt=A-Y+2*c,At=L-j+2*c,Zt=y-rt+3*c,Pe=S-wt+3*c,Se=A-vt+3*c,I=L-$t+3*c,E=y-1+4*c,V=S-1+4*c,K=A-1+4*c,tt=L-1+4*c,Z=m&255,Pt=p&255,ct=x&255,Tt=M&255,Ut=a[Z+a[Pt+a[ct+a[Tt]]]]%32,at=a[Z+nt+a[Pt+ft+a[ct+Ft+a[Tt+Et]]]]%32,xt=a[Z+kt+a[Pt+Bt+a[ct+Y+a[Tt+j]]]]%32,Vt=a[Z+rt+a[Pt+wt+a[ct+vt+a[Tt+$t]]]]%32,Nt=a[Z+1+a[Pt+1+a[ct+1+a[Tt+1]]]]%32;let gt=.6-y*y-S*S-A*A-L*L;gt<0?h=0:(gt*=gt,h=gt*gt*this._dot4(s[Ut],y,S,A,L));let Yt=.6-St*St-D*D-yt*yt-mt*mt;Yt<0?u=0:(Yt*=Yt,u=Yt*Yt*this._dot4(s[at],St,D,yt,mt));let O=.6-ot*ot-Q*Q-Gt*Gt-At*At;O<0?d=0:(O*=O,d=O*O*this._dot4(s[xt],ot,Q,Gt,At));let it=.6-Zt*Zt-Pe*Pe-Se*Se-I*I;it<0?f=0:(it*=it,f=it*it*this._dot4(s[Vt],Zt,Pe,Se,I));let ht=.6-E*E-V*V-K*K-tt*tt;return ht<0?v=0:(ht*=ht,v=ht*ht*this._dot4(s[Nt],E,V,K,tt)),27*(h+u+d+f+v)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}}const Gr={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new dt},cameraProjectionMatrix:{value:new le},cameraInverseProjectionMatrix:{value:new le},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Vr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},Wr={uniforms:{tDiffuse:{value:null},resolution:{value:new dt}},vertexShader:`varying vec2 vUv;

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

		}`};class Qn extends Si{constructor(t,e,n=512,i=512,s=32){super(),this.width=n,this.height=i,this.clear=!0,this.needsSwap=!1,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(s),this._generateRandomKernelRotations();const o=new Sl;o.format=bs,o.type=Ss,this.normalRenderTarget=new Qe(this.width,this.height,{minFilter:qe,magFilter:qe,type:ln,depthTexture:o}),this.ssaoRenderTarget=new Qe(this.width,this.height,{type:ln}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new we({defines:Object.assign({},Gr.defines),uniforms:Bn.clone(Gr.uniforms),vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,blending:Ke}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new jd,this.normalMaterial.blending=Ke,this.blurMaterial=new we({defines:Object.assign({},Wr.defines),uniforms:Bn.clone(Wr.uniforms),vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new we({defines:Object.assign({},Vr.defines),uniforms:Bn.clone(Vr.uniforms),vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,blending:Ke}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new we({uniforms:Bn.clone(Gi.uniforms),vertexShader:Gi.vertexShader,fragmentShader:Gi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ch,blendDst:fa,blendEquation:jn,blendSrcAlpha:lh,blendDstAlpha:fa,blendEquationAlpha:jn}),this._fsQuad=new cr(null),this._originalClearColor=new Rt}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(t,e,n){switch(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case Qn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Qn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Qn.OUTPUT.Depth:this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case Qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ah,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(t,e){this.width=t,this.height=e,this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_generateSampleKernel(t){const e=this.kernel;for(let n=0;n<t;n++){const i=new P;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let s=n/t;s=sd.lerp(.1,1,s*s),i.multiplyScalar(s),e.push(i)}}_generateRandomKernelRotations(){const n=new tv,i=16,s=new Float32Array(i);for(let o=0;o<i;o++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;s[o]=n.noise3d(a,l,c)}this.noiseTexture=new Bh(s,4,4,mo,Pn),this.noiseTexture.wrapS=Ln,this.noiseTexture.wrapT=Ln,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}}Qn.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const Xr={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class ev extends Si{constructor(t,e,n){super(),this.scene=t,this.camera=e;const i=n.focus!==void 0?n.focus:1,s=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new Qe(1,1,{minFilter:qe,magFilter:qe,type:ln}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Vh,this._materialDepth.depthPacking=Eh,this._materialDepth.blending=Ke;const a=Bn.clone(Xr.uniforms);a.tDepth.value=this._renderTargetDepth.texture,a.focus.value=i,a.aspect.value=e.aspect,a.aperture.value=s,a.maxblur.value=o,a.nearClip.value=e.near,a.farClip.value=e.far,this.materialBokeh=new we({defines:Object.assign({},Xr.defines),uniforms:a,vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader}),this.uniforms=a,this._fsQuad=new cr(this.materialBokeh),this._oldClearColor=new Rt}render(t,e,n){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);const i=t.getClearAlpha(),s=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(i),t.autoClear=s}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}function yi(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Te;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Yc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);const v=Yc(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Yc(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Le(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const g=h.getComponent(d,v);a.setComponent(d+u,v,g)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const xs=360,Yr=96,qc=1.72,Li={camp:{x:0,z:0,name:"Your Camp"},ranger:{x:8,z:-46,name:"Ranger Station 07"},tower:{x:58,z:-10,name:"Relay Tower 07"},echo:{x:-56,z:-18,name:"The Echo Cabin"},bunker:{x:36,z:-42,name:"The Relay"}},pt={x:-24,z:13,floorR:5.6,blend:5.5,clearR:11.2,depth:1.55,waterRadius:9.4,waterDepth:.95},Kh={wood:5,stone:3,fiber:2,ember:0,ration:1},to={wood:{name:"Wood",short:"WD",color:"#c99762"},stone:{name:"Stone",short:"ST",color:"#b7c0c2"},fiber:{name:"Fiber",short:"FB",color:"#9ec88a"},ember:{name:"Ember",short:"EM",color:"#ffb056"},ration:{name:"Ration",short:"RT",color:"#e5d6ae"}},Pl=[{id:"campfire",name:"Campfire",tag:"WARMTH · LIGHT · REST",cost:{wood:5,stone:3,fiber:1},desc:"A warm heart for the camp. Stand near it to recover, or rest here to let the night turn.",hotkey:"1"},{id:"floor",name:"Timber Floor",tag:"FOUNDATION · 4 × 4 M",cost:{wood:3},desc:"Four metres of timber decking. The first mark of a home.",hotkey:"2"},{id:"wall",name:"Cabin Wall",tag:"SHELTER · BLOCKS THE DARK",cost:{wood:4},desc:"A solid four-metre wall. The forest is watching how you build it.",hotkey:"3"},{id:"door",name:"Door Frame",tag:"SHELTER · OPEN PASSAGE",cost:{wood:3,fiber:1},desc:"A timber frame with an open door. Walk through, and let the light in.",hotkey:"4"},{id:"roof",name:"Hipped Roof",tag:"SHELTER · CROWN",cost:{wood:5,fiber:2},desc:"A dark roof to finish the cabin. Large camps leave a deeper impression.",hotkey:"5"},{id:"bed",name:"Camp Bed",tag:"REST · RECOVERY",cost:{wood:3,fiber:4},desc:"A rough cot. Sleep here to advance the night and wake with your strength back.",hotkey:"6"},{id:"lantern",name:"Hanging Lantern",tag:"LIGHT · WARMTH",cost:{wood:1,ember:1},desc:"A small amber light. Keeps a little warmth in the surrounding dark.",hotkey:"7"},{id:"ward",name:"Hush Ward",tag:"PROTECTION · SAFE RADIUS",cost:{stone:4,fiber:2,ember:2},desc:"A humming stone that pushes the Hollow back. The dark will not cross its ring.",hotkey:"8"},{id:"beacon",name:"Echo Beacon",tag:"SIGNAL · RADIO BOOST",cost:{wood:2,stone:2,ember:1},desc:"A copper relay that answers your radio pulse with a wider call.",hotkey:"9"}],$s=Pl.reduce((r,t)=>(r[t.id]=t,r),{}),nv={wood:3,stone:2,fiber:2,ember:1},iv={wood:"Gather fallen branches",stone:"Collect loose stones",fiber:"Harvest pale reeds",ember:"Pick embercap mushrooms",ration:"Search the supply crate"},eo={arrival:{id:"arrival",title:"Patient 09 — Intake",source:"A card pinned inside your jacket",kind:"note",meta:"CAMP CLEARING · BEFORE NIGHT 01",body:`SUBJECT: 09. VOLUNTEER ANCHOR.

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

There is no third option. We checked.`}},ea=["arrival","ranger_note","alpha","tower_tape","beta","echo_note","gamma","relay_note"],na=[{title:"THE SIGNAL",line:"The first night is always a question.",tint:"#79d5d2"},{title:"THE REFLECTION",line:"It has started to copy what you build.",tint:"#ffb056"},{title:"THE ECHO",line:"It no longer knows which home is yours.",tint:"#ff7b93"},{title:"THE LISTENING",line:"Every step is becoming a path it can follow.",tint:"#a58cff"},{title:"THE RETURN",line:"The forest has learned the shape of your name.",tint:"#ffcf7c"}];function ho(r){return na[Math.min(r-1,na.length-1)]??na[0]}const pn={intro:[{speaker:"WREN",text:"You are awake. Good. Do not trust the path behind you. It is already learning it."},{speaker:"WREN",text:"This is Wren. Follow the trail north to Ranger Station 07. Find Echo Core Alpha. Then build a fire and rest."},{speaker:"WREN",text:"One more thing. The forest copies what you do. If you make a home, it will want one too."}],campfire:{speaker:"WREN",text:"A fire. Smart. Stand close to stay warm. Rest at it when you are ready to let the night turn."},shelter:{speaker:"WREN",text:"It is watching you build. Every wall is a sentence in a language it understands."},alpha:{speaker:"WREN",text:"That hum in your hand is a piece of the machine. One core found. Now build a fire and rest. Let the night show you what it learned."},night2:{speaker:"WREN",text:"Look east. The tower was not there a moment ago. It copied the idea of a radio tower from somewhere in your head. Climb it. Find Core Beta."},beta:{speaker:"WREN",text:"Two cores. The forest is building something west of your camp now. A house. It is copying your idea of home. Do not take it as a compliment."},night3:{speaker:"WREN",text:"The Echo Cabin is west of your camp. The third core is inside. After that, the Relay opens to the north-east. Finish this."},gamma:{speaker:"WREN",text:"All three cores. The hatch in the north-east will open now. Whatever it offers you down there, choose with your eyes open."},lowWarmth:{speaker:"WREN",text:"You are going cold. Find heat, or build a fire. The forest takes the cold ones first."},lowHunger:{speaker:"WREN",text:"Eat something. Press G. A starving anchor makes a poor witness."},lowResolve:{speaker:"WREN",text:"Breathe. Do not let it into your head. Stand in the light."},repelled:{speaker:"RADIO",text:"Hollow repelled. Keep moving. It will remember your face."},rescue:{speaker:"WREN",text:"You slipped under. The fire pulled you back. You lost time — and some of what you carried."}},sv={sever:{kicker:"ENDING I — SEVER THE LOOP",title:"THE LONG DAWN",paragraphs:["You drive the three cores into the engine and turn them against each other. For one breath the whole forest holds its shape — every copied wall, every borrowed fire, every table set for someone who never came home.","Then it lets go. The Echo Cabin folds into pine needles. The tower becomes a single, ordinary tree. Far above you, for the first time in years, the sky begins to pale.","Wren is not on the radio anymore. You climb out of the Relay into a grey, wet morning. You do not remember the way back to the clearing. You do not need to. The forest is only a forest now.","Somewhere behind you, a kettle sings. You do not turn around."],lastLine:"You chose to lose the archive, and keep the morning."},become:{kicker:"ENDING II — BECOME THE SIGNAL",title:"THE SIGNAL KEEPS",paragraphs:["You lay your hands on the engine. The cores turn warm, then weightless, then part of you. Wren’s voice fades from the radio like someone setting down a heavy bag.","You feel every path at once. The clearing. The tower. A house with a door on the wrong side. The campfire you built on the first night, burning in a dozen copied rooms, in a dozen copied lives.","The forest settles. The Hollow stop at the edge of the light and wait, patient as furniture. Outside the Relay, a new cabin stands beside your old one. Its windows are lit.","Someone will wake there tomorrow with a flashlight, a radio, and no memory. You will be the voice that guides them. You will be very kind. You will not tell them everything."],lastLine:"You chose to remember everything, and never leave."}},sl={alpha:"Echo Core Alpha",beta:"Echo Core Beta",gamma:"Echo Core Gamma"},rv=["The forest cannot invent. It can only copy what you show it.","Paths you walk often return as standing stones. Builds you make return as glass echoes.","Each night, trees move and new structures appear where your habits were strongest."];function Ot(r,t,e){return Math.max(t,Math.min(e,r))}function Lt(r,t,e){return r+(t-r)*e}function Jt(r,t,e){const n=Ot((e-r)/(t-r),0,1);return n*n*(3-2*n)}function se(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qr(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function ia(r,t,e=1337){const n=Math.floor(r),i=Math.floor(t),s=r-n,o=t-i,a=s*s*(3-2*s),l=o*o*(3-2*o),c=qr(n,i,e),h=qr(n+1,i,e),u=qr(n,i+1,e),d=qr(n+1,i+1,e);return Lt(Lt(c,h,a),Lt(u,d,a),l)}function sa(r,t){const e=ia(r*.032+11.3,t*.032+4.7,91)*2.5,n=ia(r*.085-2.1,t*.085+8.4,47)*.55,i=ia(r*.016+1.5,t*.016-7.2,13)*1.1;return e+n+i-2.1}function rl(r){let t=r%360;return t>180&&(t-=360),t<-180&&(t+=360),t}function ue(r,t,e,n){const i=r-e,s=t-n;return Math.hypot(i,s)}function ov(r,t,e,n,i,s){const o=i-e,a=s-n,l=o*o+a*a;if(l===0)return ue(r,t,e,n);let c=((r-e)*o+(t-n)*a)/l;return c=Ot(c,0,1),ue(r,t,e+o*c,n+a*c)}const av=["wood","woodDark","stone","rock","metal","roof","fabric","bark","leaf","moss","concrete","ground"],lv={wood:512,woodDark:512,stone:512,rock:512,metal:512,roof:512,bark:512,leaf:512,concrete:512,ground:512,fabric:256,moss:256},cv={wood:3.8,woodDark:3.8,stone:4,rock:4.2,metal:3,roof:4.4,bark:4.6,leaf:2.1,concrete:2.8,ground:3.9,fabric:3.2,moss:2.6},hv={wood:.85,woodDark:.85,stone:1,rock:1.05,metal:.7,roof:1.05,bark:1.2,leaf:.62,concrete:.85,ground:1,fabric:.75,moss:.72},mn={uWindTime:{value:0},uWindDir:{value:new dt(.82,.57)},uWindStrength:{value:.65}},jh={uSssLight:{value:.6}};function Jh(r,t,e){const n=r,i=n.onBeforeCompile.bind(n),s=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(o,a)=>{i(o,a),e(o)},n.customProgramCacheKey=()=>`${s()}|${t}`}function Cn(r,t){const e=t.amount.toFixed(4),n=t.heightMin.toFixed(4),i=t.heightMax.toFixed(4),s=(t.frequency??1.7).toFixed(4),o=`wind:${e}:${n}:${i}:${s}`;Jh(r,o,a=>{a.uniforms.uWindTime=mn.uWindTime,a.uniforms.uWindDir=mn.uWindDir,a.uniforms.uWindStrength=mn.uWindStrength,a.vertexShader=`uniform float uWindTime;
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
      }`)})}function on(r,t){const e=new Rt(t.color),n=(t.strength??.5).toFixed(3),i=(t.power??2.4).toFixed(3),s=`sss:${e.getHexString()}:${n}:${i}`;Jh(r,s,o=>{o.uniforms.uSssColor={value:e},o.uniforms.uSssStrength={value:Number(n)},o.uniforms.uSssPower={value:Number(i)},o.uniforms.uSssLight=jh.uSssLight,o.fragmentShader=`uniform vec3 uSssColor;
uniform float uSssStrength;
uniform float uSssPower;
uniform float uSssLight;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 sssView = normalize(vViewPosition);
        vec3 sssN = normalize(normal);
        float sssRim = pow(clamp(1.0 - abs(dot(sssN, sssView)), 0.0, 1.0), uSssPower);
        float sssBack = pow(clamp(dot(-sssView, sssN), 0.0, 1.0), 1.2);
        totalEmissiveRadiance += uSssColor * (0.18 + 0.58 * sssRim + 0.55 * sssBack) * uSssStrength * uSssLight;
      }`)})}function ms(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function uv(r,t,e,n){const i=Math.floor(r),s=Math.floor(t),o=r-i,a=t-s,l=o*o*(3-2*o),c=a*a*(3-2*a),h=g=>(g%e+e)%e,u=ms(h(i),h(s),n),d=ms(h(i+1),h(s),n),f=ms(h(i),h(s+1),n),v=ms(h(i+1),h(s+1),n);return Lt(Lt(u,d,l),Lt(f,v,l),c)}function he(r,t,e,n,i){let s=0,o=.5,a=0,l=e;for(let c=0;c<n;c++)s+=uv(r*l,t*l,l,i+c*37)*o,a+=o,o*=.5,l*=2;return s/a}const $c=new Map,Qh={};function dv(r,t,e){const n=he(t,e,14,3,911),i=he(t,e,4,2,131);let s=.9,o=.9,a=.9,l=.86,c=.5+(n-.5)*.34+(i-.5)*.4;switch(r){case"wood":case"woodDark":{const h=he(t*6.4,e*.4,8,3,51),u=he(t*14,e*.8,12,2,57),d=he(t*3.1,e*1.3,5,2,87),f=Jt(.66,.82,d)*Jt(.45,.75,i),v=Jt(.54,.66,h)*(1-Jt(.7,.82,h)),g=Jt(.04,0,Math.abs(he(t*5.2,e*.45,7,2,301)-.5)),m=i*.05;s=Lt(.8,.97,i)+(u-.5)*.2-v*.24-g*.32-f*.24+m,o=Lt(.76,.92,i)+(u-.5)*.18-v*.26-g*.34-f*.26+m*.5,a=Lt(.69,.85,i)+(u-.5)*.16-v*.27-g*.34-f*.24,l=Lt(.7,.95,u)+v*.06+g*.07,c=.48+(h-.5)*.72+(u-.5)*.28-v*.2-g*.5-f*.12,r==="woodDark"&&(s*=.8,o*=.82,a*=.85);break}case"stone":case"rock":case"concrete":{const h=Math.abs(he(t,e,6,3,419)*2-1),u=Math.abs(he(t,e,13,2,371)*2-1),d=Jt(.075,.005,h),f=Jt(.035,0,u)*.7,v=Jt(.68,.86,he(t,e,24,2,303)),g=he(t*1.1+e*.4,e*5.2,7,2,55),m=Jt(.68,.84,he(t*2.2,e*2.2,9,2,717)),p=Jt(.56,.82,i*.55+he(t,e,5,2,277)*.52+(1-h)*.08);let x;r==="rock"?x=Lt(.62,.86,i)+(g-.5)*.22+(n-.5)*.16:r==="concrete"?x=Lt(.72,.92,i)+(n-.5)*.12:x=Lt(.68,.9,i)+(g-.5)*.1+(n-.5)*.14;const M=d*.3+f*.2+v*.16;if(s=x-M,o=x+.025-M*1.02,a=x+.035-M*1.05,r==="rock"&&(s+=.02,o+=.005,a-=.01),r==="concrete"){const b=Jt(.045,0,Math.abs(e*4%1-.5)),T=Jt(.055,.02,Math.hypot(t*3%1-.5,e*4%1-.25));s-=b*.09+T*.1,o-=b*.09+T*.1,a-=b*.08+T*.1}const _=m*(r==="rock"?.34:.24);s=Lt(s,.74,_),o=Lt(o,.8,_),a=Lt(a,.68,_);const w=p*(r==="concrete"?.42:.62);s=Lt(s,.34,w),o=Lt(o,.56,w),a=Lt(a,.28,w),l=Ot(Lt(.7,.95,n)+w*.08+d*.04-_*.05,0,1),c=.46+(i-.5)*.46+(n-.5)*.24+(g-.5)*(r==="rock"?.3:.1)-d*.3-f*.16-v*.16-_*.05+w*.05;break}case"roof":{const d=e*7,f=Math.floor(d),v=d-f,g=f%2===0?0:.5,m=t*6+g,p=Math.floor(m),x=m-p,M=ms(p,f,44)-.5,_=ms(p,f,97)>.74,b=1-Jt(0,.07,x)*(1-Jt(.93,1,x)),T=Jt(.86,1,v)*.55+(1-Jt(0,.1,v))*.3,R=.76+M*.2+(n-.5)*.22+(i-.5)*.1;s=R*(_?.96:.78),o=R*(_?.88:.86),a=R*(_?.78:.9),s-=b*.3+T*.34,o-=b*.3+T*.34,a-=b*.28+T*.34;const y=Jt(.62,.82,he(t,e,5,2,277)*.5+i*.4+v*.2);s=Lt(s,.33,y*.55),o=Lt(o,.52,y*.6),a=Lt(a,.28,y*.5),l=Ot(Lt(.58,.86,n)+y*.1+T*.06,0,1),c=.5+v*.26+M*.14+(n-.5)*.16-b*.34-(1-Jt(0,.12,v))*.25+y*.04;break}case"metal":{const h=he(t*12,e*.22,16,2,611),u=Jt(.76,.9,he(t*16,e*.3,22,2,655)),d=he(t,e,6,3,149)*.62+n*.28+i*.1,f=Jt(.52,.7,d),v=Jt(.72,.88,he(t,e,20,2,183)),g=Lt(.68,.94,i)+(h-.5)*.26+u*.12;s=g+.02,o=g+.03,a=g+.05;const m=.82+(n-.5)*.2;s=Lt(s,m,f*.86),o=Lt(o,m*.56,f*.84),a=Lt(a,m*.3,f*.86),l=Ot(Lt(.24,.52,n)+f*.42+v*.1+u*.06,0,1),c=.54+(h-.5)*.26+(n-.5)*.1-f*.12*(.5+v)+v*.1-u*.2;break}case"fabric":{const h=Math.sin((t+e)*160*Math.PI)*.5+.5,u=Math.sin(t*220*Math.PI)*.5+.5,d=Math.sin(e*220*Math.PI)*.5+.5,f=u*d,v=h*.55+f*.45,g=he(t*2.2,e*2.2,5,2,811),m=Jt(.56,.8,i);s=Lt(.84,1,g)-m*.16-(1-v)*.08,o=Lt(.82,.97,g)-m*.18-(1-v)*.08,a=Lt(.78,.94,g)-m*.2-(1-v)*.08,l=.88+(1-v)*.08,c=.5+(v-.5)*.2+(g-.5)*.3+(n-.5)*.16-m*.12;break}case"bark":{const h=he(t*5.4,e*.36,8,3,211),u=he(t*12,e*.5,10,2,293),d=1-Math.abs(h*2-1),f=Jt(.4,.08,d),v=Jt(.055,0,Math.abs(he(t*3.4,e*2.4,8,2,617)-.5)),g=Jt(.7,.86,he(t*3.5,e*3.5,8,2,401)),m=Jt(.56,.8,i*.52+he(t,e,5,2,631)*.5),p=.68+d*.28+(u-.5)*.22+(n-.5)*.14;s=p,o=p*.9,a=p*.8,s-=f*.24+v*.24,o-=f*.24+v*.24,a-=f*.22+v*.22,s=Lt(s,.72,g*.34),o=Lt(o,.78,g*.34),a=Lt(a,.64,g*.3),s=Lt(s,.38,m*.5),o=Lt(o,.58,m*.55),a=Lt(a,.3,m*.48),l=Lt(.8,.98,n)+m*.03,c=.26+d*.58+(u-.5)*.2-v*.32+(n-.5)*.1;break}case"moss":case"leaf":{const h=he(t,e,16,3,97),u=he(t,e,34,2,171),d=Jt(.66,.84,u),f=Jt(.055,0,Math.abs(he(t*5.5,e*2.8,8,2,53)-.5)),v=Jt(.45,.8,i);s=Lt(.82,1,h)+(v-.5)*.12-d*.12-f*.08,o=Lt(.87,1,h)+(v-.5)*.12-d*.07-f*.05,a=Lt(.8,.98,h)+(v-.5)*.1-d*.12-f*.08,l=.82+n*.14-f*.1,c=.44+(h-.5)*.4+(u-.5)*.24+f*.16+v*.08;break}case"ground":{const h=he(t,e,6,3,331),u=Jt(.46,.72,h*.68+n*.32),d=Jt(.72,.86,he(t,e,16,2,477)),f=Jt(.76,.88,he(t*2.2,e*2.2,10,2,591)),v=Math.abs(he(t*2.4,e*1,6,2,661)-.5),g=Jt(.032,0,v)*Jt(.45,.72,i),m=Jt(.56,.4,h),p=.64+(i-.5)*.24+(n-.5)*.2;s=p,o=p*.96,a=p*.86,s=Lt(s,.46,u*.5),o=Lt(o,.64,u*.55),a=Lt(a,.4,u*.46),s=Lt(s,.72,d*.5),o=Lt(o,.76,d*.5),a=Lt(a,.72,d*.48),s=Lt(s,.7,f*.45),o=Lt(o,.55,f*.42),a=Lt(a,.34,f*.4),s-=g*.28,o-=g*.28,a-=g*.24,l=Ot(Lt(.8,.97,n)-m*.34+d*.05,0,1),c=.46+(h-.5)*.46+(n-.5)*.24+u*.1+d*.24+f*.1-g*.38;break}}return{r:Ot(s,0,1),g:Ot(o,0,1),b:Ot(a,0,1),rough:Ot(l,0,1),height:Ot(c,0,1)}}function tu(r){const t=$c.get(r);if(t)return t;const e=performance.now(),n=lv[r],i=n*n*4,s=new Uint8ClampedArray(new ArrayBuffer(i)),o=new Uint8ClampedArray(new ArrayBuffer(i)),a=new Uint8ClampedArray(new ArrayBuffer(i)),l=new Uint8ClampedArray(new ArrayBuffer(i)),c=new Float32Array(n*n);for(let f=0;f<n;f++)for(let v=0;v<n;v++){const g=dv(r,v/n,f/n),m=f*n+v;c[m]=g.height;const p=m*4;s[p]=Math.round(g.r*255),s[p+1]=Math.round(g.g*255),s[p+2]=Math.round(g.b*255),s[p+3]=255;const x=Math.round(g.rough*255);a[p]=x,a[p+1]=x,a[p+2]=x,a[p+3]=255}const h=cv[r];for(let f=0;f<n;f++)for(let v=0;v<n;v++){const g=f*n+v,m=(v-1+n)%n,p=(v+1)%n,x=(f-1+n)%n,M=(f+1)%n,_=(c[f*n+p]-c[f*n+m])*h,w=(c[M*n+v]-c[x*n+v])*h;let b=-_,T=w,R=1;const y=1/Math.hypot(b,T,R);b*=y,T*=y,R*=y;const S=g*4;o[S]=Math.round((b*.5+.5)*255),o[S+1]=Math.round((T*.5+.5)*255),o[S+2]=Math.round((R*.5+.5)*255),o[S+3]=255;const A=.46+.54*Jt(.16,.84,c[g]),L=Math.round(A*255);l[S]=L,l[S+1]=L,l[S+2]=L,l[S+3]=255}const u=(f,v)=>{const g=document.createElement("canvas");g.width=n,g.height=n,g.getContext("2d").putImageData(new ImageData(f,n,n),0,0);const p=new si(g);return p.wrapS=Ln,p.wrapT=Ln,p.anisotropy=8,p.colorSpace=v?Fe:Jn,p.needsUpdate=!0,p},d={map:u(s,!0),normalMap:u(o,!1),roughnessMap:u(a,!1),aoMap:u(l,!1)};return $c.set(r,d),Qh[r]=Math.round(performance.now()-e),d}function Hi(r,t){const e=r.clone();return e.wrapS=Ln,e.wrapT=Ln,e.repeat.set(t,t),e.anisotropy=8,e.needsUpdate=!0,e}function ie(r,t,e=1){if(r.userData.weatherKind||!(r instanceof ut))return!1;const n=tu(t),i=t==="leaf"||t==="moss",s=e!==1;r.map=s?Hi(n.map,e):n.map,r.roughnessMap=s?Hi(n.roughnessMap,e):n.roughnessMap,r.normalMap=s?Hi(n.normalMap,e):n.normalMap,r.aoMap=s?Hi(n.aoMap,e):n.aoMap;const o=hv[t];return r.normalScale.set(o,o),r.aoMapIntensity=i?.38:.88,r.envMapIntensity=.9,r.userData.weatherKind=t,r.userData.weatherRepeat=e,r.needsUpdate=!0,!0}function fv(r,t=46){const e=tu("ground");r.normalMap=Hi(e.normalMap,t),r.normalScale.set(1.05,1.05),r.roughnessMap=Hi(e.roughnessMap,t),r.aoMap=Hi(e.aoMap,t),r.aoMapIntensity=.55,r.userData.weatherKind="ground",r.needsUpdate=!0}function pv(r){let t=0;const e=new Set,n={h:0,s:0,l:0};return r.traverse(i=>{const s=i;if(!s.isMesh)return;const o=Array.isArray(s.material)?s.material:[s.material];for(const a of o){if(!(a instanceof ut)||e.has(a)||(e.add(a),a.userData.weatherKind||a.map||a.transparent||a.userData.noWeather)||a.emissive.r+a.emissive.g+a.emissive.b>.6&&a.emissiveIntensity>.45||a.opacity<.95)continue;let c;const h=a.color;h.getHSL(n),a.metalness>.35?c="metal":h.g>h.r*1.12&&h.g>h.b*1.03&&a.flatShading?c="leaf":h.r>h.b*1.2?c="wood":a.flatShading&&n.l<.22?c="roof":n.l>.36&&n.s<.16?c="concrete":c="stone",ie(a,c)&&t++}}),t}function di(r,t,e,n){let i=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)+Math.imul(n,1274126177);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,i=(i^i>>>16)>>>0,i/4294967295}function mv(r,t,e,n=1){const i=Math.floor(r),s=Math.floor(t),o=Math.floor(e),a=r-i,l=t-s,c=e-o,h=a*a*(3-2*a),u=l*l*(3-2*l),d=c*c*(3-2*c),f=di(i,s,o,n),v=di(i+1,s,o,n),g=di(i,s+1,o,n),m=di(i+1,s+1,o,n),p=di(i,s,o+1,n),x=di(i+1,s,o+1,n),M=di(i,s+1,o+1,n),_=di(i+1,s+1,o+1,n);return Lt(Lt(Lt(f,v,h),Lt(g,m,h),u),Lt(Lt(p,x,h),Lt(M,_,h),u),d)}function eu(r,t,e,n=1,i=3){let s=0,o=.5,a=0,l=1;for(let c=0;c<i;c++)s+=mv(r*l,t*l,e*l,n+c*53)*o,a+=o,o*=.5,l*=2.03;return s/a}function bi(r,t,e,n=1,i=!0){r.computeBoundingBox();const s=new P;r.boundingBox.getCenter(s),r.computeVertexNormals();const o=r.attributes.position,a=r.attributes.normal,l=new P,c=new P;for(let h=0;h<o.count;h++){l.fromBufferAttribute(o,h),i?(c.copy(l).sub(s),c.lengthSq()<1e-6&&c.set(0,1,0),c.normalize()):c.fromBufferAttribute(a,h);const u=(eu(l.x*e+3.1,l.y*e+7.7,l.z*e-1.9,n,3)-.5)*2*t;l.addScaledVector(c,u),o.setXYZ(h,l.x,l.y,l.z)}return o.needsUpdate=!0,r.computeVertexNormals(),r.computeBoundingSphere(),r}function rr(r,t,e,n){const i=r.length/3,s=Math.max(1,n.length-1);for(let o=0;o<n.length;o++){const{c:a,s:l}=n[o];r.push(a.x-l.x,a.y-l.y,a.z-l.z,a.x+l.x,a.y+l.y,a.z+l.z);const c=o/s;t.push(0,c,1,c)}for(let o=0;o<n.length-1;o++){const a=i+o*2;e.push(a,a+2,a+1,a+1,a+2,a+3)}}function vo(r,t,e){const n=new Te;return n.setAttribute("position",new oe(r,3)),n.setAttribute("uv",new oe(t,2)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}function Zc(r,t,e,n){const i=r.attributes.position.count,s=new Float32Array(i*3);for(let o=0;o<i;o++)s[o*3]=t,s[o*3+1]=e,s[o*3+2]=n;r.setAttribute("color",new Le(s,3))}function nu(r=1,t=10,e=.58){const n=se(r),i=[],s=[],o=[];for(let a=0;a<t;a++){const l=n()*Math.PI*2,c=Math.cos(l),h=Math.sin(l),u=-h,d=c,f=e*(.62+n()*.58),v=.14+n()*.44,g=n()*.08,m=c*g,p=h*g,x=.013+n()*.012,M=3,_=[];for(let w=0;w<=M;w++){const b=w/M,T=g+v*b*b*f,R=f*(b-.17*b*b*b),y=x*(1-b*.86)*(.62+.38*Math.sin(Math.min(1,b*1.3)*Math.PI*.5));_.push({c:new P(m+c*T,R,p+h*T),s:new P(u*y,0,d*y)})}rr(i,s,o,_)}return vo(i,s,o)}function gv(r=7,t=8){const e=se(r),n=[],i=[],s=[];for(let o=0;o<t;o++){const a=o/t*Math.PI*2+(e()-.5)*.52,l=Math.cos(a),c=Math.sin(a),h=-c,u=l,d=.72+e()*.5,f=.46+e()*.34,v=9,g=[];for(let m=0;m<=v;m++){const p=m/v,x=.05+d*(1-Math.pow(1-p,1.75)),M=.035+f*(1.28*p-.82*p*p),_=Math.pow(Math.sin(Math.PI*Math.min(1,p*1.02)),.62),w=.68+.32*Math.abs(Math.sin(p*Math.PI*6.5)),b=.125*_*w*(.75+.25*(1-p));g.push({c:new P(l*x,M,c*x),s:new P(h*b,.012+b*.12,u*b)})}rr(n,i,s,g)}return vo(n,i,s)}function vv(){const r=new gn(1,1,24,5,!0),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e);const o=Math.hypot(n,s),a=1-(i+.5);if(o>1e-4){const l=Math.atan2(s,n),c=Math.sin(l*7+.6)*.5+.5,h=Math.sin(l*13-.4)*.5+.5,u=1+a*(.52*(c-.5)+.16*(h-.5)+.08*Math.sin(l*3+1.9));n*=u,s*=u,i-=a*a*(.07+.2*c)+a*.04*Math.sin(l*13+1.7);const d=a*.12,f=n*Math.cos(d)-s*Math.sin(d),v=n*Math.sin(d)+s*Math.cos(d);n=f,s=v}t.setXYZ(e,n,i,s)}return t.needsUpdate=!0,r.computeVertexNormals(),r.computeBoundingSphere(),r}function _v(r=303){const t=se(r),e=[],n=5;for(let s=0;s<n;s++){const o=new Hn(1,s<2?1:0);bi(o,.17,1.8,r+s*13,!0);const a=s===0?.72+t()*.18:.4+t()*.36;o.scale(a*(.95+t()*.35),a*(.6+t()*.22),a*(.95+t()*.35)),o.rotateY(t()*Math.PI*2),o.rotateZ((t()-.5)*.5);const l=s/(n-1)*Math.PI*2+t()*.5,c=s===0?0:.42+t()*.2;o.translate(Math.cos(l)*c,.34+(s===0?.1:t()*.3),Math.sin(l)*c),e.push(o)}const i=yi(e,!1);for(const s of e)s.dispose();if(!i)throw new Error("Bush geometry merge failed");return i.computeVertexNormals(),i.computeBoundingSphere(),i}function xv(r=77,t=6){const e=se(r),n=[],i=[],s=[],o=[];for(let d=0;d<t;d++){const f=e()*Math.PI*2,v=Math.cos(f),g=Math.sin(f),m=-g,p=v,x=.86+e()*.46,M=.07+e()*.22,_=.04+e()*.12,w=v*_,b=g*_,T=.011+e()*.007,R=4,y=[];for(let S=0;S<=R;S++){const A=S/R,L=_+M*A*A*x,U=T*(1-A*.72);y.push({c:new P(w+v*L,x*(A-.09*A*A*A),b+g*L),s:new P(m*U,0,p*U)})}if(rr(n,i,s,y),d%3===0){const S=new Re(.028,.028,.16,6,1,!1),A=_+M*.84*x;S.translate(w+v*A,x*.84,b+g*A),S.rotateZ((e()-.5)*.16),o.push(S)}}const l=[vo(n,i,s)];for(const d of o){const f=d.attributes.position.count;if(!d.attributes.color){const v=new Float32Array(f*3).fill(1);d.setAttribute("color",new Le(v,3))}l.push(d)}const c=l[0],h=c.attributes.position.count;c.setAttribute("color",new Le(new Float32Array(h*3).fill(1),3));const u=yi(l,!1);for(const d of l)d.dispose();if(!u)throw new Error("Reed geometry merge failed");return u.computeVertexNormals(),u.computeBoundingSphere(),u}function Mv(r=21){const t=se(r),e=[],n=[],i=[],s=5,o=[];for(let a=0;a<=s;a++){const l=a/s,c=.013*(1-l*.55);o.push({c:new P(Math.sin(l*Math.PI)*.035,l*.44,Math.sin(l*Math.PI*2)*.018),s:new P(c,0,c*.4)})}rr(e,n,i,o);for(let a=0;a<2;a++){const l=t()*Math.PI*2,c=Math.cos(l),h=Math.sin(l),u=[];for(let d=0;d<=3;d++){const f=d/3,v=.02+.16*f,g=.036*Math.sin(Math.PI*Math.min(1,f*.92+.08));u.push({c:new P(c*v,.04+.07*f+a*.05,h*v),s:new P(-h*g,0,c*g)})}rr(e,n,i,u)}return vo(e,n,i)}function yv(r=22){const t=se(r),e=[],n=6;for(let o=0;o<2;o++){const a=o===0?n:n-2,l=o===0?.075:.05,c=o===0?.32:.72;for(let h=0;h<a;h++){const u=h/a*Math.PI*2+o*.5+t()*.08,d=new Oe(l,l*.72,1,1),f=d.attributes.position;for(let g=0;g<f.count;g++){const m=f.getX(g),p=f.getY(g),x=1-Math.pow(Math.abs(p)/(l*.36),1.2)*.55;f.setXYZ(g,m,p*.8,m*(x-1)*.35)}d.rotateX(-c),d.translate(l*.48,.02+o*.015,0),d.rotateY(u),d.translate(0,.42,0),d.computeVertexNormals();const v=d.toNonIndexed();d.dispose(),e.push(v)}}const i=new Hn(.032,0);i.scale(1,.6,1),i.translate(0,.45,0),e.push(i.index?i.toNonIndexed():i),e[e.length-1]!==i&&i.dispose();const s=yi(e,!1);for(const o of e)o.dispose();if(!s)throw new Error("Flower bloom merge failed");return s.computeBoundingSphere(),s}function wv(r=61,t=4){const e=se(r),n=[];for(let s=0;s<t;s++){const o=.085+e()*.075,a=.12+e()*.16,l=e()*Math.PI*2,c=s===0?0:.1+e()*.16,h=Math.cos(l)*c,u=Math.sin(l)*c,d=new Re(o*.28,o*.42,a,7,2);d.translate(h,a/2,u),Zc(d,.5,.6,.56),n.push(d);const f=new ke(o,10,6,0,Math.PI*2,0,Math.PI*.54);f.scale(1,.62,1),f.translate(h,a+o*.08,u),Zc(f,.52+e()*.14,.82,.78),n.push(f)}const i=yi(n,!1);for(const s of n)s.dispose();if(!i)throw new Error("Mushroom merge failed");return i.computeBoundingSphere(),i}function Sv(r=91){const t=new Re(.3,.38,3.2,12,6,!1);t.rotateZ(Math.PI/2),bi(t,.075,2.2,r,!1);const e=new Re(.07,.13,.85,7,2);e.rotateZ(-.75),e.translate(-.55,.42,.14);const n=new Re(.06,.11,.7,7,2);n.rotateX(.7),n.rotateZ(.45),n.translate(.72,.36,-.22);const i=yi([t,e,n],!1);if(t.dispose(),e.dispose(),n.dispose(),!i)throw new Error("Log geometry merge failed");return i.computeVertexNormals(),i.computeBoundingSphere(),i}function bv(r=71){const t=new Hn(1,2);return bi(t,.26,1.55,r,!0),t.scale(1.08,.56,.92),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Ev(r=881){const t=new Ve(.72,.36,.5,3,2,2);return bi(t,.07,2.6,r,!0),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Tv(){const r=new or(.085,6);return r.scale(.68,1.65,1),r.computeVertexNormals(),r}const Av=`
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
`,Cv=`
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
`,Rv=`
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
`;class Pv{group=new Me;water;waterY;floorY;scene;world;surfaceGroup=new Me;waterMat;causticMat;refractionRT;rtSize=new dt(0,0);resolution=new dt(1,1);lilyPads=null;lilyBase=[];lotusPetals=null;lotusHearts=null;lotusBase=[];fireflies=null;fireflyBase=null;fireflyPhase=null;dummy=new Ee;tmpColor=new Rt;tmpSize=new dt;glowLight;constructor(t,e){this.scene=t,this.world=e,this.floorY=e.getPondFloorY(),this.waterY=this.floorY+pt.waterDepth,this.group.name="moonwell-pond",this.refractionRT=new Qe(512,512,{type:ln,minFilter:Sn,magFilter:Sn,depthBuffer:!0}),this.waterMat=new we({name:"MoonwellWater",vertexShader:Av,fragmentShader:Cv,transparent:!0,depthWrite:!1,side:ii,uniforms:{tRefraction:{value:this.refractionRT.texture},uResolution:{value:this.resolution},uCenter:{value:new dt(pt.x,pt.z)},uRadius:{value:pt.waterRadius},uTime:{value:0},uWindStrength:mn.uWindStrength,uRefract:{value:1},uSkyTop:{value:new Rt(133135)},uSkyHorizon:{value:new Rt(663592)},uSunColor:{value:new Rt(10996975)},uDeepColor:{value:new Rt(6268596)},uShallowColor:{value:new Rt(11855074)}}});const n=new Oe(22,22,80,80);n.rotateX(-Math.PI/2),this.water=new et(n,this.waterMat),this.water.position.set(pt.x,this.waterY,pt.z),this.water.renderOrder=6,this.water.name="pond-water",this.group.add(this.water),this.causticMat=new we({name:"PondCaustics",transparent:!0,depthWrite:!1,blending:Xe,uniforms:{uCenter:{value:new dt(pt.x,pt.z)},uTime:{value:0},uIntensity:{value:.55},uColor:{value:new Rt(9694709)}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:Rv});const i=new Oe(16,16,1,1);i.rotateX(-Math.PI/2);const s=new et(i,this.causticMat);s.position.set(pt.x,this.floorY+.3,pt.z),s.renderOrder=2,s.name="pond-caustics",this.group.add(s);const o=bi(new Hn(1,2),.2,1.8,37,!0),a=new Qs({color:16777215,roughness:.42,metalness:.03,flatShading:!0,clearcoat:.7,clearcoatRoughness:.2});ie(a,"rock"),a.color.setHex(16777215);const l=58,c=new We(o,a,l);c.receiveShadow=!0,c.name="pond-pebbles";const h=se(6011);for(let Et=0;Et<l;Et++){const kt=h()*Math.PI*2,Bt=1+Math.sqrt(h())*4.9,Y=pt.x+Math.cos(kt)*Bt,j=pt.z+Math.sin(kt)*Bt,rt=.085+Math.pow(h(),1.4)*.3;this.dummy.position.set(Y,this.floorY+rt*.22,j),this.dummy.rotation.set(h()*.5,h()*6.28,h()*.5),this.dummy.scale.set(rt*(.9+h()*.8),rt*.46,rt*(.8+h()*.6)),this.dummy.updateMatrix(),c.setMatrixAt(Et,this.dummy.matrix);const wt=.42+h()*.3;this.tmpColor.setRGB(wt*.86,wt*1,wt*.95),c.setColorAt(Et,this.tmpColor)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.group.add(c);const u=xv(77,7),d=new ut({color:5271134,roughness:.97,side:_e});ie(d,"leaf"),d.envMapIntensity=.45,Cn(d,{amount:.12,heightMin:.06,heightMax:1.25,frequency:2}),on(d,{color:4887406,strength:.07,power:2.2});const f=380,v=new We(u,d,f);v.name="pond-reeds";let g=0;const m=se(8821);let p=0;for(;g<f&&p<9e3;){p++;const Et=m()*Math.PI*2,kt=6.4+m()*2.9,Bt=pt.x+Math.cos(Et)*kt,Y=pt.z+Math.sin(Et)*kt,j=e.terrainHeight(Bt,Y);if(j<this.waterY-.36||j>this.waterY+.38)continue;const rt=.74+m()*.42;this.dummy.position.set(Bt,Math.min(j,this.waterY+.02)-.04,Y),this.dummy.rotation.set((m()-.5)*.18,m()*6.28,(m()-.5)*.18),this.dummy.scale.set(rt,rt*(.8+m()*.4),rt),this.dummy.updateMatrix(),v.setMatrixAt(g,this.dummy.matrix),this.tmpColor.setHSL(.26+m()*.07,.34+m()*.15,.07+m()*.04),v.setColorAt(g,this.tmpColor),g++}v.count=g,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.group.add(v);const x=new or(.34,18,.32,Math.PI*2-.64);x.rotateX(-Math.PI/2);const M=new Qs({color:16777215,roughness:.52,metalness:.02,side:_e,clearcoat:.3,clearcoatRoughness:.3,envMapIntensity:.5});ie(M,"leaf"),M.envMapIntensity=.5,on(M,{color:5156486,strength:.16,power:2});const _=34;this.lilyPads=new We(x,M,_),this.lilyPads.receiveShadow=!0;const w=se(3107);for(let Et=0;Et<_;Et++){const kt=w()*Math.PI*2,Bt=1.8+Math.sqrt(w())*4.6,Y=pt.x+Math.cos(kt)*Bt,j=pt.z+Math.sin(kt)*Bt,rt=.65+w()*.9,wt=w()*Math.PI*2,vt=w()*Math.PI*2;this.lilyBase.push({x:Y,z:j,s:rt,rot:wt,phase:vt}),this.tmpColor.setHSL(.32+w()*.06,.38+w()*.14,.065+w()*.04),this.lilyPads.setColorAt(Et,this.tmpColor)}this.lilyPads.instanceColor&&(this.lilyPads.instanceColor.needsUpdate=!0),this.surfaceGroup.add(this.lilyPads);const b=new ut({color:6066073,emissive:1725280,emissiveIntensity:.4,roughness:.42,side:_e});on(b,{color:9426144,strength:.24,power:1.8});const T=new ut({color:8828605,emissive:2781050,emissiveIntensity:.5,roughness:.48}),R=[],y=(Et,kt,Bt,Y,j,rt)=>{for(let wt=0;wt<Et;wt++){const vt=new gn(Y,Bt,5);vt.translate(0,Bt/2,0),vt.rotateX(j),vt.translate(0,rt,kt),vt.rotateY(wt/Et*Math.PI*2+kt*9),R.push(vt)}};y(8,.06,.31,.078,.95,0),y(6,.035,.23,.06,.58,.02);const S=Dv(R,"Lotus petals"),A=7,L=new We(S,b,A),U=new We(new Hn(.056,1),T,A);L.name="lotus-petals",U.name="lotus-hearts";for(let Et=0;Et<A;Et++){const kt=this.lilyBase[(4+Et*5)%this.lilyBase.length];this.lotusBase.push({x:kt.x,z:kt.z,s:.95+kt.s*.4,phase:kt.phase,rot:kt.phase*.7})}this.surfaceGroup.add(L,U),this.lotusPetals=L,this.lotusHearts=U;const N=document.createElement("canvas");N.width=64,N.height=64;const F=N.getContext("2d"),B=F.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.28,"rgba(190,240,255,0.85)"),B.addColorStop(1,"rgba(80,180,220,0)"),F.fillStyle=B,F.fillRect(0,0,64,64);const W=new si(N),k=64,$=new Float32Array(k*3);this.fireflyBase=new Float32Array(k*3),this.fireflyPhase=new Float32Array(k);const nt=se(9301);for(let Et=0;Et<k;Et++){const kt=nt()*Math.PI*2,Bt=1.5+Math.sqrt(nt())*7.8,Y=pt.x+Math.cos(kt)*Bt,j=pt.z+Math.sin(kt)*Bt,rt=this.waterY+.25+nt()*2.4;this.fireflyBase[Et*3]=Y,this.fireflyBase[Et*3+1]=rt,this.fireflyBase[Et*3+2]=j,this.fireflyPhase[Et]=nt()*Math.PI*2,$[Et*3]=Y,$[Et*3+1]=rt,$[Et*3+2]=j}const ft=new Te;ft.setAttribute("position",new Le($,3));const Ft=new sr({map:W,color:10479860,size:.19,transparent:!0,opacity:.66,blending:Xe,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.fireflies=new co(ft,Ft),this.fireflies.renderOrder=7,this.group.add(this.fireflies),this.glowLight=new Ie(5031124,3.4,12,2),this.glowLight.position.set(pt.x,this.waterY+1.3,pt.z),this.group.add(this.glowLight),this.group.add(this.surfaceGroup),t.add(this.group)}prepareRefraction(t,e,n){if(this.group.visible=n,!n)return;t.getDrawingBufferSize(this.tmpSize);const i=Math.max(2,Math.floor(this.tmpSize.x*.75)),s=Math.max(2,Math.floor(this.tmpSize.y*.75));(this.rtSize.x!==i||this.rtSize.y!==s)&&(this.rtSize.set(i,s),this.refractionRT.setSize(i,s)),this.resolution.set(this.tmpSize.x,this.tmpSize.y),this.water.visible=!1,this.surfaceGroup.visible=!1;const o=t.getRenderTarget();t.setRenderTarget(this.refractionRT),t.clear(),t.render(this.scene,e),t.setRenderTarget(o),this.water.visible=!0,this.surfaceGroup.visible=!0}update(t,e,n,i){this.waterMat.uniforms.uTime.value=t,this.causticMat.uniforms.uTime.value=t,this.waterMat.uniforms.uSkyTop.value.setHex(e.skyTop),this.waterMat.uniforms.uSkyHorizon.value.setHex(e.skyHorizon),this.waterMat.uniforms.uSunColor.value.setHex(e.sunColor);const s=this.tmpColor.setHex(e.skyHorizon).lerp(new Rt(10482431),.62);if(this.causticMat.uniforms.uColor.value.copy(s),this.causticMat.uniforms.uIntensity.value=i?0:.72+.1*Math.sin(t*.7),this.glowLight.intensity=i?0:2+Math.sin(t*1.3)*.45,Iv(this.lilyPads,this.lilyBase,this.waterY,t,i),this.lotusPetals&&this.lotusHearts){for(let o=0;o<this.lotusBase.length;o++){const a=this.lotusBase[o],l=Math.sin(t*1.1+a.phase)*.022,c=i?1e-4:1;this.dummy.position.set(a.x+Math.sin(t*.4+a.phase)*.04,this.waterY+.06+l,a.z+Math.cos(t*.36+a.phase)*.04),this.dummy.rotation.set(Math.sin(t*.9+a.phase)*.03,a.rot+Math.sin(t*.25+a.phase)*.3,Math.cos(t*.7+a.phase)*.03),this.dummy.scale.setScalar(a.s*c),this.dummy.updateMatrix(),this.lotusPetals.setMatrixAt(o,this.dummy.matrix),this.dummy.position.y+=.03*a.s,this.dummy.scale.setScalar(a.s*c*(.9+Math.sin(t*1.7+a.phase)*.08)),this.dummy.updateMatrix(),this.lotusHearts.setMatrixAt(o,this.dummy.matrix)}this.lotusPetals.instanceMatrix.needsUpdate=!0,this.lotusHearts.instanceMatrix.needsUpdate=!0}if(this.fireflies&&this.fireflyBase&&this.fireflyPhase){const o=this.fireflies.geometry.attributes.position,a=o.array,l=this.fireflyPhase.length,c=mn.uWindDir.value,h=mn.uWindStrength.value;for(let u=0;u<l;u++){const d=this.fireflyPhase[u];a[u*3]=this.fireflyBase[u*3]+Math.sin(t*.42+d)*1.1+Math.sin(t*.13+d*2)*h*2*c.x,a[u*3+1]=this.fireflyBase[u*3+1]+Math.sin(t*.9+d*1.7)*.35,a[u*3+2]=this.fireflyBase[u*3+2]+Math.cos(t*.37+d)*1.1+Math.sin(t*.11+d*1.3)*h*2*c.y}o.needsUpdate=!0,this.fireflies.material.opacity=i?0:.46+.18*Math.sin(t*2.1)+(n?.08:0)}}}function Dv(r,t){const e=yi(r,!1);for(const n of r)n.dispose();if(!e)throw new Error(`${t} geometry merge failed`);return e.computeBoundingSphere(),e}function Iv(r,t,e,n,i){if(!r)return;const s=new Ee;for(let o=0;o<t.length;o++){const a=t[o];s.position.set(a.x+Math.sin(n*.31+a.phase)*.05,e+.03+Math.sin(n*1.15+a.phase)*.018,a.z),s.rotation.set(Math.sin(n*.8+a.phase)*.025,a.rot+Math.sin(n*.2+a.phase)*.08,Math.cos(n*.7+a.phase)*.025),s.scale.setScalar(a.s*(i?1e-4:1)),s.updateMatrix(),r.setMatrixAt(o,s.matrix)}r.instanceMatrix.needsUpdate=!0}const ra=new P(0,1,0);function $r(r,t=4,e=!1){const n=se(r),i=[],s=[],o=[],a=new Hn(1,1),l=(g,m,p=1)=>{const x=a.clone(),M=x.attributes.position;for(let b=0;b<M.count;b++){const T=.85+n()*.3;M.setXYZ(b,M.getX(b)*T,M.getY(b)*T,M.getZ(b)*T)}M.needsUpdate=!0,x.computeVertexNormals();const _=new Un(n()*Math.PI,n()*Math.PI*2,n()*Math.PI),w=new P(m*(.9+n()*.45),m*(.5+n()*.28)*p,m*(.9+n()*.45));x.applyMatrix4(new le().compose(g.clone(),new xi().setFromEuler(_),w)),s.push(x)},c=(g,m,p)=>{l(g,p);const x=e?2:1;for(let M=0;M<x;M++){const _=n()*Math.PI*2,w=new P(Math.cos(_),(n()-.5)*.8,Math.sin(_)).multiplyScalar(.24+n()*.3).addScaledVector(m,.16+n()*.24);l(g.clone().add(w),p*(.56+n()*.26),.9)}},h=(g,m,p,x,M)=>{const _=g.clone().addScaledVector(m,p),w=x*.66,b=new Re(w,x,p,M>2?8:M>0?6:4,2,!0);b.translate(0,p/2,0);const T=new xi().setFromUnitVectors(ra,m);if(b.applyQuaternion(T),b.translate(g.x,g.y,g.z),i.push(b),M<=0||x<.028){o.push(_.clone()),c(_,m,.48+n()*.34);return}M<=2&&n()<(e?.82:.66)&&l(g.clone().addScaledVector(m,p*(.55+n()*.3)),.34+n()*.3,.88);const R=M>=3||n()<.5?3:2,y=new P().crossVectors(m,Math.abs(m.y)>.82?new P(1,0,.2):ra);y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize();const S=n()*Math.PI*2;for(let A=0;A<R;A++){const L=S+A/R*Math.PI*2+(n()-.5)*.7,U=.42+n()*.38,N=y.clone().applyAxisAngle(m,L),F=m.clone().applyAxisAngle(N,U);F.y+=.13,F.normalize();const B=M>=3?g.clone().addScaledVector(m,p*(.72+n()*.28)):_;h(B,F,p*(.64+n()*.09),w*(.72+n()*.1),M-1)}},u=new P((n()-.5)*.14,1,(n()-.5)*.14).normalize();h(new P(0,0,0),u,2.9,.44,t);const d=6;for(let g=0;g<d;g++){const m=g/d*Math.PI*2+(n()-.5)*.36,p=.78+n()*.34,x=new Re(.05,.16,p,5,1,!0);x.translate(0,p/2,0);const M=new P(Math.cos(m),-.42-n()*.12,Math.sin(m)).normalize();x.applyQuaternion(new xi().setFromUnitVectors(ra,M)),x.translate(Math.cos(m)*.16,.36,Math.sin(m)*.16),i.push(x)}const f=yi(i,!1),v=yi(s,!1);a.dispose();for(const g of i)g.dispose();for(const g of s)g.dispose();if(!f||!v)throw new Error("Fractal tree geometry merge failed");return f.computeBoundingSphere(),v.computeBoundingSphere(),{branchGeo:f,leafGeo:v,tips:o}}function oa(r){const t=new Hn(1,2);bi(t,.32,1.3,r,!0),t.scale(1.08,.72,.95),t.computeVertexNormals();const e=t.attributes.position,n=t.attributes.normal,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const o=e.getX(s),a=e.getY(s),l=e.getZ(s),c=Jt(.08,.85,n.getY(s)),h=eu(o*1.7+r*.31,a*1.7+3.2,l*1.7-1.4,r+17,3),u=Jt(.46,.78,c*.72+h*.5)*.58,d=Jt(-.15,-.85,a)*.24,f=.62+h*.22-d;i[s*3]=f*(1-u)+.46*u,i[s*3+1]=f*(1-u)+.62*u,i[s*3+2]=f*.97*(1-u)+.42*u}return t.setAttribute("color",new Le(i,3)),t}class Lv{pond;group=new Me;scene;camera;renderer;world;envRenderTarget=null;fractalMeshes=[];shaftMat=null;shaftGroup=new Me;flashBeam=null;flashBeamMat=null;heroGroup=null;heroLight=null;heroPodsMat=null;ruinLight=null;pondsLightSeen=!1;bounceLights=[];leafMesh=null;leafState=[];heroMushrooms=[];dust=null;dustBase=null;dustPhase=null;dummy=new Ee;tmpColor=new Rt;tmpColorB=new Rt;stats={fractalVariants:3,instancedTrees:0,fractalSegments:0,heroTree:!1,weathered:0,sssMaterials:6,instancedMeshes:0,totalInstances:0,physicalMaterials:0,textureSets:0,boulders:0,shafts:0,leaves:0,dust:0,bounceLights:0,heroX:0,heroZ:0,saplings:0,ferns:0,flowers:0,mushrooms:0,logs:0,rubble:0,wetStones:0,pondGrass:0,pebbles:0};constructor(t,e,n,i){this.scene=t,this.camera=e,this.renderer=n,this.world=i,this.group.name="graphics-fx",this.buildEnvironmentMap(),this.pond=new Pv(t,i),this.stats.weathered+=pv(t),this.buildFractalTrees(),this.buildBouldersAndRuins(),this.buildUnderstory(),this.buildVolumetricShafts(),this.buildFlashlightBeam(),this.buildBounceLights(),this.buildWindParticles(),t.add(this.group);let s=0,o=0;const a=new Set;t.traverse(l=>{const c=l;c.isInstancedMesh&&(s++,o+=c.count);const h=l;if(h.isMesh){const u=Array.isArray(h.material)?h.material:[h.material];for(const d of u)d.isMeshPhysicalMaterial&&a.add(d)}}),this.stats.instancedMeshes=s,this.stats.totalInstances=o,this.stats.physicalMaterials=a.size,this.stats.textureSets=av.length}buildEnvironmentMap(){const t=new nl(this.renderer),e=new Oh,n=[],i=new we({side:je,vertexShader:`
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
      `}),s=new et(new ke(40,24,16),i);e.add(s),n.push(s.geometry,i);const o=(l,c,h)=>{const u=new Ye({side:_e});u.color.setRGB(l[0],l[1],l[2]);const d=new Oe(c,c),f=new et(d,u);f.position.set(h[0],h[1],h[2]),f.lookAt(0,0,0),e.add(f),n.push(d,u)};o([2.8,3.6,4.8],6,[-11,15,10]),o([.7,2.4,2.7],9,[-14,3,-8]),o([3.2,1.7,.7],7,[15,2,-6]);const a=t.fromScene(e,.045,.1,100);this.envRenderTarget=a,this.scene.environment=a.texture,this.scene.environmentIntensity=.36,t.dispose();for(const l of n)l.dispose()}buildFractalTrees(){const t=[$r(1701),$r(2718),$r(3141)],e=se(55021),n=[],i=[],s=(N,F,B,W,k=1.1,$=.82,nt=1.32)=>{if(Math.hypot(N,F)>92||Vs(N,F,pt.x,pt.z)<pt.clearR+1||!this.world.isEnvSpotFree(N,F,k))return!1;for(const Ft of i)if(Vs(N,F,Ft.x,Ft.z)<B)return!1;const ft=$+e()*(nt-$);return n.push({x:N,z:F,rot:e()*Math.PI*2,scale:ft,variant:n.length%3}),i.push({x:N,z:F}),this.world.addEnvObstacle(N,F,.5*ft+.18),!0};for(let N=0;N<26;N++){const F=e()*Math.PI*2,B=pt.clearR+1.4+e()*11.5;s(pt.x+Math.cos(F)*B,pt.z+Math.sin(F)*B,3.4,!0,1.2)}for(let N=0;N<14;N++){const F=.15+e()*.75,B=-8+(pt.x+7- -8)*F,W=3+(pt.z+2-3)*F,k=e()<.5?-1:1,$=4.2+e()*4.2;s(B+k*$*.55,W+k*$*.84,3.2,!0,1.1)}let o=0;for(;n.length<48&&o<400;){o++;const N=e()*Math.PI*2,F=20+Math.sqrt(e())*62;s(Math.cos(N)*F,Math.sin(N)*F,4.2,!0,1.4)}let a=0;for(;this.stats.saplings<18&&a<400;){a++;const N=e()*Math.PI*2,F=pt.clearR+1.4+e()*9.5;s(pt.x+Math.cos(N)*F,pt.z+Math.sin(N)*F,2.2,!0,.55,.34,.58)&&this.stats.saplings++}const l=new ut({color:7759959,roughness:.95,metalness:.02});ie(l,"bark"),Cn(l,{amount:.018,heightMin:.8,heightMax:8.5,frequency:1.2});const c=new ut({color:16777215,roughness:.9,flatShading:!0});ie(c,"leaf"),Cn(c,{amount:.055,heightMin:1.6,heightMax:8.8,frequency:1.42}),on(c,{color:5222032,strength:.36,power:2.3}),this.stats.sssMaterials++;for(let N=0;N<t.length;N++){const F=t[N],B=n.filter($=>$.variant===N);if(!B.length)continue;this.stats.fractalSegments+=F.branchGeo.attributes.position.count/3;const W=new We(F.branchGeo,l,B.length);W.castShadow=!0,W.receiveShadow=!0,W.name=`fractal-branches-${N}`;const k=new We(F.leafGeo,c,B.length);k.castShadow=!0,k.name=`fractal-canopy-${N}`;for(let $=0;$<B.length;$++){const nt=B[$],ft=this.world.terrainHeight(nt.x,nt.z);this.dummy.position.set(nt.x,ft-.08,nt.z),this.dummy.rotation.set(0,nt.rot,0),this.dummy.scale.setScalar(nt.scale),this.dummy.updateMatrix(),W.setMatrixAt($,this.dummy.matrix),k.setMatrixAt($,this.dummy.matrix);const Ft=.68+e()*.25;this.tmpColor.setRGB(.56*Ft,.5*Ft,.43*Ft),W.setColorAt($,this.tmpColor),this.tmpColor.setHSL(.35+e()*.07,.3+e()*.16,.17+e()*.085),k.setColorAt($,this.tmpColor)}W.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),k.instanceColor&&(k.instanceColor.needsUpdate=!0),this.fractalMeshes.push(W,k),this.group.add(W,k)}this.stats.instancedTrees=n.length;const h=$r(8851,5,!0),u=se(8802);let d=pt.x-9.4,f=pt.z+9.6;for(let N=0;N<14;N++){const F=Math.PI*.62+N*.19,B=pt.clearR+2.7+N%3*.9,W=pt.x+Math.cos(F)*B,k=pt.z+Math.sin(F)*B;if(this.world.isEnvSpotFree(W,k,1.9)){d=W,f=k;break}}const v=this.world.terrainHeight(d,f),g=new Me;g.name="elder-tree",g.position.set(d,v-.15,f),g.rotation.y=.7,g.scale.setScalar(1.62);const m=new ut({color:4883572,roughness:.88,flatShading:!0});ie(m,"leaf"),Cn(m,{amount:.05,heightMin:1.8,heightMax:8.6,frequency:1.28}),on(m,{color:5222032,strength:.32,power:2.3}),this.stats.sssMaterials++;const p=new et(h.branchGeo,l);p.castShadow=!0,p.receiveShadow=!0;const x=new et(h.leafGeo,m);x.castShadow=!0,g.add(p,x);const M=new Hn(.11,1),_=new ut({color:10478828,emissive:3061446,emissiveIntensity:1.15,roughness:.25,metalness:.15});on(_,{color:10478847,strength:.55,power:1.6}),this.stats.sssMaterials++,this.heroPodsMat=_;const w=Math.min(14,h.tips.length),b=new We(M,_,w);b.name="elder-memory-pods";for(let N=0;N<w;N++){const F=h.tips[Math.floor((N+.5)*(h.tips.length/w))%h.tips.length];this.dummy.position.set(F.x+(u()-.5)*.45,F.y-.35-u()*.55,F.z+(u()-.5)*.45),this.dummy.rotation.set(u()*.6,u()*6.28,u()*.6),this.dummy.scale.setScalar(.7+u()*.75),this.dummy.updateMatrix(),b.setMatrixAt(N,this.dummy.matrix)}b.instanceMatrix.needsUpdate=!0,g.add(b);const T=new ut({color:9163464,emissive:2260356,emissiveIntensity:.6,roughness:.55});on(T,{color:10809058,strength:.55,power:1.7}),this.stats.sssMaterials++;const R=new ut({color:9218212,roughness:.85});ie(R,"leaf");const y=new ke(.17,10,6,0,Math.PI*2,0,Math.PI/2),S=new Re(.035,.055,.24,7),A=new We(y,T,11),L=new We(S,R,11);A.name="elder-mushroom-caps",L.name="elder-mushroom-stems";for(let N=0;N<11;N++){const F=u()*Math.PI*2,B=2.1+u()*2.1,W=d+Math.cos(F)*B,k=f+Math.sin(F)*B,$=this.world.terrainHeight(W,k),nt=.8+u()*.9;this.dummy.rotation.set(0,u()*6.28,0),this.dummy.position.set(W,$+.18+nt*.1,k),this.dummy.scale.setScalar(nt),this.dummy.updateMatrix(),A.setMatrixAt(N,this.dummy.matrix),this.dummy.position.set(W,$+.11*nt,k),this.dummy.scale.setScalar(nt),this.dummy.updateMatrix(),L.setMatrixAt(N,this.dummy.matrix)}A.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0,this.scene.add(A,L),this.heroMushrooms.push(A,L);const U=new Ie(4834514,5.5,15,2);U.position.set(.2,4.6,.2),g.add(U),this.heroLight=U,this.heroGroup=g,this.scene.add(g),this.world.addEnvObstacle(d,f,1.45),this.stats.heroTree=!0,this.stats.heroX=d,this.stats.heroZ=f}buildBouldersAndRuins(){const t=se(40217),e=new Qs({color:16777215,roughness:.72,metalness:.03,vertexColors:!0,flatShading:!0,clearcoat:.32,clearcoatRoughness:.42});ie(e,"rock"),e.color.setHex(8161411);const n=[oa(101),oa(202),oa(303)],i=[[],[],[]],s=[],o=(g,m,p,x,M)=>{if(Math.hypot(g,m)>92||!this.world.isEnvSpotFree(g,m,.35,M))return!1;for(const _ of s)if(Vs(g,m,_.x,_.z)<_.r+p*.65+.4)return!1;return i[x].push({x:g,z:m,s:p,sy:.78+t()*.42,rot:t()*Math.PI*2}),s.push({x:g,z:m,r:p*.65}),this.world.addEnvObstacle(g,m,p*.58),!0};let a=0;for(;i.flat().length<28&&a<700;){a++;const g=t()*Math.PI*2,m=7+t()*3.8,p=pt.x+Math.cos(g)*m,x=pt.z+Math.sin(g)*m;this.world.terrainHeight(p,x)>this.pond.waterY+1||o(p,x,.42+t()*.85,Math.floor(t()*3),!0)}a=0;let l=i.flat().length;for(;l<58&&a<900;){a++;const g=t()*Math.PI*2,m=18+Math.sqrt(t())*66;o(Math.cos(g)*m,Math.sin(g)*m,.5+t()*1.25,Math.floor(t()*3),!1)&&l++}for(let g=0;g<3;g++){const m=i[g];if(!m.length)continue;const p=new We(n[g],e,m.length);p.castShadow=!0,p.receiveShadow=!0,p.name=`noise-boulders-${g}`;for(let x=0;x<m.length;x++){const M=m[x],_=this.world.terrainHeight(M.x,M.z);this.dummy.position.set(M.x,_+M.s*.2,M.z),this.dummy.rotation.set((t()-.5)*.25,M.rot,(t()-.5)*.25),this.dummy.scale.set(M.s,M.s*M.sy,M.s*(.85+t()*.35)),this.dummy.updateMatrix(),p.setMatrixAt(x,this.dummy.matrix)}p.instanceMatrix.needsUpdate=!0,this.stats.boulders+=m.length,this.stats.instancedMeshes++,this.group.add(p)}const c=new ut({color:5068377,roughness:.93,flatShading:!0});ie(c,"stone");const h=new ut({color:9430254,emissive:3127754,emissiveIntensity:1.45,roughness:.35}),u=[.36,.6,.84,1.08,1.32],d=pt.x+Math.cos(.84)*12.4,f=pt.z+Math.sin(.84)*12.4;for(let g=0;g<u.length;g++){const m=u[g],p=12+g%2*.45;let x=pt.x+Math.cos(m)*p,M=pt.z+Math.sin(m)*p;this.world.isEnvSpotFree(x,M,.55)||(x=pt.x+Math.cos(m)*(p-.6),M=pt.z+Math.sin(m)*(p-.6));const _=1.95+g%3*.38+(g===2?.5:0),w=new Ve(.82,_,.48,2,5,1);bi(w,.09,2.3,500+g*17,!0);const b=new et(w,c),T=this.world.terrainHeight(x,M);b.position.set(x,T+_/2-.22,M),b.rotation.y=Math.atan2(pt.x-x,pt.z-M)+(g%2?.06:-.08),b.rotation.z=(g%2?1:-1)*(.035+g*.008),b.castShadow=!0,b.receiveShadow=!0,b.name=`memory-stone-${g}`;const R=_*.1,y=[[-.16,R,.05,.44],[.16,R+.04,.05,.34],[0,R+.22,.36,.05],[0,R-.08,.24,.045]];for(const[S,A,L,U]of y){const N=new et(new Ve(L,U,.035),h);N.position.set(S,A,.275),N.castShadow=!1,b.add(N)}this.scene.add(b),this.world.addEnvObstacle(x,M,.62)}const v=new Ie(4376280,3,11,2);v.position.set(d,this.world.terrainHeight(d,f)+2,f),this.scene.add(v),this.ruinLight=v}buildUnderstory(){const t=se(73193),e=this.dummy,n=(St,D,yt,mt,ot,Q)=>{const Gt=new We(D,yt,mt);return Gt.name=St,Gt.castShadow=ot,Gt.receiveShadow=Q,this.group.add(Gt),Gt},i=(St,D)=>{St.count=D,St.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0)};let s=0;const o=Sv(91),a=new ut({color:10125671,roughness:.92,metalness:.02});ie(a,"bark");const l=16,c=n("fallen-logs",o,a,l,!0,!0);let h=0;for(s=0;h<l&&s<1100;){s++;const St=t()*Math.PI*2,D=16+Math.sqrt(t())*72,yt=Math.cos(St)*D,mt=Math.sin(St)*D;if(!this.world.isEnvSpotFree(yt,mt,1.45))continue;const ot=.72+t()*.65;e.position.set(yt,this.world.terrainHeight(yt,mt)+.2*ot,mt),e.rotation.set((t()-.5)*.18,t()*Math.PI*2,(t()-.5)*.14),e.scale.set(ot,ot*(.85+t()*.3),ot),e.updateMatrix(),c.setMatrixAt(h,e.matrix);const Q=.72+t()*.28;this.tmpColor.setRGB(Q,Q*.98,Q*.94),c.setColorAt(h,this.tmpColor),this.world.addEnvObstacle(yt,mt,.78*ot),h++}i(c,h),this.stats.logs=h;const u=bv(71),d=new Qs({color:16777215,roughness:.3,metalness:.02,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.35});ie(d,"rock"),d.color.setHex(16777215),d.envMapIntensity=1.35;const f=88,v=n("shore-wet-stones",u,d,f,!1,!0);let g=0;for(s=0;g<f&&s<3200;){s++;const St=t()*Math.PI*2,D=7.5+t()*3.8,yt=pt.x+Math.cos(St)*D,mt=pt.z+Math.sin(St)*D,ot=this.world.terrainHeight(yt,mt);if(ot<this.pond.waterY-.46||ot>this.pond.waterY+.32||!this.world.isEnvSpotFree(yt,mt,.06,!0))continue;const Q=.1+Math.pow(t(),1.7)*.4;e.position.set(yt,Math.min(ot,this.pond.waterY-.03)+Q*.12,mt),e.rotation.set((t()-.5)*.5,t()*6.28,(t()-.5)*.5),e.scale.set(Q*(.9+t()*.5),Q*(.6+t()*.35),Q*(.85+t()*.45)),e.updateMatrix(),v.setMatrixAt(g,e.matrix);const Gt=.4+t()*.32;this.tmpColor.setRGB(Gt*.9,Gt*.99,Gt*.95),v.setColorAt(g,this.tmpColor),g++}i(v,g),this.stats.wetStones=g;const m=new Qs({color:16777215,roughness:.58,metalness:.02,clearcoat:.35,clearcoatRoughness:.42});ie(m,"stone"),m.color.setHex(16777215);const p=150,x=n("floor-pebbles",u,m,p,!1,!0);let M=0;for(s=0;M<p&&s<4200;){s++;const St=t()*Math.PI*2,D=12+Math.sqrt(t())*68,yt=Math.cos(St)*D,mt=Math.sin(St)*D;if(!this.world.isEnvSpotFree(yt,mt,.08))continue;const ot=.055+Math.pow(t(),1.6)*.24;e.position.set(yt,this.world.terrainHeight(yt,mt)+ot*.16,mt),e.rotation.set((t()-.5)*.7,t()*6.28,(t()-.5)*.7),e.scale.set(ot*(.9+t()*.6),ot*(.5+t()*.4),ot*(.8+t()*.5)),e.updateMatrix(),x.setMatrixAt(M,e.matrix);const Q=.34+t()*.3;this.tmpColor.setRGB(Q*.94,Q*.98,Q*1),x.setColorAt(M,this.tmpColor),M++}i(x,M),this.stats.pebbles=M;const _=Ev(881),w=new ut({color:9082776,roughness:.92,flatShading:!0});ie(w,"stone");const b=18,T=n("ruin-rubble",_,w,b,!0,!0);let R=0;for(s=0;R<b&&s<1400;){s++;const St=.2+t()*1.28,D=10.7+t()*2.9,yt=pt.x+Math.cos(St)*D,mt=pt.z+Math.sin(St)*D;if(!this.world.isEnvSpotFree(yt,mt,.12,!0))continue;const ot=.42+t()*.85;e.position.set(yt,this.world.terrainHeight(yt,mt)+ot*.13,mt),e.rotation.set((t()-.5)*.5,t()*6.28,(t()-.5)*.55),e.scale.set(ot*(.8+t()*.6),ot*(.65+t()*.45),ot*(.8+t()*.6)),e.updateMatrix(),T.setMatrixAt(R,e.matrix);const Q=.62+t()*.34;this.tmpColor.setRGB(Q*.92,Q*.98,Q),T.setColorAt(R,this.tmpColor),R++}i(T,R),this.stats.rubble=R;const y=gv(501),S=new ut({color:16777215,roughness:.84,side:_e});ie(S,"leaf"),Cn(S,{amount:.12,heightMin:.03,heightMax:.85,frequency:1.9}),on(S,{color:4168304,strength:.22,power:2.1}),this.stats.sssMaterials++;const A=660,L=n("ferns",y,S,A,!1,!0);let U=0;for(s=0;U<A&&s<11e3;){s++;let St=0,D=0,yt=0;if(U<290){const ot=t()*Math.PI*2,Q=8+t()*3.2;if(St=pt.x+Math.cos(ot)*Q,D=pt.z+Math.sin(ot)*Q,yt=this.world.terrainHeight(St,D),yt<this.pond.waterY-.04||yt>this.pond.waterY+1||!this.world.isEnvSpotFree(St,D,.14,!0))continue}else{const ot=t()*Math.PI*2,Q=13+Math.sqrt(t())*74;if(St=Math.cos(ot)*Q,D=Math.sin(ot)*Q,!this.world.isEnvSpotFree(St,D,.24))continue;yt=this.world.terrainHeight(St,D)}const mt=.52+t()*.6;e.position.set(St,yt-.02,D),e.rotation.set((t()-.5)*.14,t()*6.28,(t()-.5)*.14),e.scale.set(mt*(.85+t()*.35),mt*(.8+t()*.35),mt*(.85+t()*.35)),e.updateMatrix(),L.setMatrixAt(U,e.matrix),this.tmpColor.setHSL(.3+t()*.075,.32+t()*.15,.11+t()*.075),L.setColorAt(U,this.tmpColor),U++}i(L,U),this.stats.ferns=U;const N=nu(909,12,.62),F=new ut({color:16777215,roughness:.94,side:_e});ie(F,"leaf"),Cn(F,{amount:.11,heightMin:.02,heightMax:.64,frequency:2.05}),on(F,{color:4892792,strength:.28,power:2.2}),this.stats.sssMaterials++;const B=460,W=n("moonwell-bank-grass",N,F,B,!1,!0);let k=0;for(s=0;k<B&&s<8e3;){s++;const St=t()*Math.PI*2,D=8+t()*3.15,yt=pt.x+Math.cos(St)*D,mt=pt.z+Math.sin(St)*D,ot=this.world.terrainHeight(yt,mt);if(ot<this.pond.waterY+.02||ot>this.pond.waterY+1.12||!this.world.isEnvSpotFree(yt,mt,.06,!0))continue;const Q=.6+t()*.42;e.position.set(yt,ot-.01,mt),e.rotation.set(0,t()*6.28,0),e.scale.set(Q,Q*(.8+t()*.4),Q),e.updateMatrix(),W.setMatrixAt(k,e.matrix),this.tmpColor.setHSL(.28+t()*.08,.32+t()*.15,.1+t()*.065),W.setColorAt(k,this.tmpColor),k++}i(W,k),this.stats.pondGrass=k;const $=Mv(21),nt=yv(22),ft=new ut({color:16777215,roughness:.85,side:_e});ie(ft,"leaf"),Cn(ft,{amount:.1,heightMin:.02,heightMax:.46,frequency:2.2});const Ft=new ut({color:16777215,roughness:.5,emissive:2845816,emissiveIntensity:.5,side:_e});ie(Ft,"leaf"),on(Ft,{color:12577279,strength:.4,power:1.8}),this.stats.sssMaterials++;const Et=190,kt=n("flower-stems",$,ft,Et,!1,!1),Bt=n("flower-blooms",nt,Ft,Et,!1,!1);let Y=0;for(s=0;Y<Et&&s<9e3;){s++;let St=0,D=0,yt=0;if(Y<104){const Q=t()*Math.PI*2,Gt=9.7+t()*1.8;if(St=pt.x+Math.cos(Q)*Gt,D=pt.z+Math.sin(Q)*Gt,yt=this.world.terrainHeight(St,D),yt<this.pond.waterY-.02||yt>this.pond.waterY+1.15||!this.world.isEnvSpotFree(St,D,.06,!0))continue}else{const Q=t()*Math.PI*2,Gt=13+Math.sqrt(t())*58;if(St=Math.cos(Q)*Gt,D=Math.sin(Q)*Gt,!this.world.isEnvSpotFree(St,D,.16))continue;yt=this.world.terrainHeight(St,D)}const mt=.82+t()*.58;e.position.set(St,yt,D),e.rotation.set(0,t()*6.28,(t()-.5)*.16),e.scale.setScalar(mt),e.updateMatrix(),kt.setMatrixAt(Y,e.matrix),Bt.setMatrixAt(Y,e.matrix),this.tmpColor.setHSL(.3+t()*.06,.3+t()*.16,.16+t()*.08),kt.setColorAt(Y,this.tmpColor);const ot=t();ot<.62?this.tmpColor.setHSL(.52+t()*.07,.26+t()*.26,.64+t()*.16):ot<.82?this.tmpColor.setHSL(.72+t()*.05,.3+t()*.2,.66+t()*.14):this.tmpColor.setHSL(.9+t()*.04,.26+t()*.18,.68+t()*.14),Bt.setColorAt(Y,this.tmpColor),Y++}i(kt,Y),i(Bt,Y),this.stats.flowers=Y;const j=wv(61,4),rt=new ut({color:16777215,roughness:.55,vertexColors:!0,emissive:1922400,emissiveIntensity:.72});ie(rt,"leaf"),on(rt,{color:9430744,strength:.46,power:1.9}),this.stats.sssMaterials++;const wt=120,vt=n("moon-mushrooms",j,rt,wt,!1,!0);let $t=0;for(s=0;$t<wt&&s<8e3;){s++;let St=0,D=0,yt=0;if($t<56){const Q=t()*Math.PI*2,Gt=8.2+t()*3;if(St=pt.x+Math.cos(Q)*Gt,D=pt.z+Math.sin(Q)*Gt,yt=this.world.terrainHeight(St,D),yt<this.pond.waterY-.02||yt>this.pond.waterY+.95||!this.world.isEnvSpotFree(St,D,.08,!0))continue}else{const Q=t()*Math.PI*2,Gt=13+Math.sqrt(t())*66;if(St=Math.cos(Q)*Gt,D=Math.sin(Q)*Gt,!this.world.isEnvSpotFree(St,D,.12))continue;yt=this.world.terrainHeight(St,D)}const mt=.55+t()*.62;e.position.set(St,yt,D),e.rotation.set(0,t()*6.28,0),e.scale.set(mt,mt*(.85+t()*.35),mt),e.updateMatrix(),vt.setMatrixAt($t,e.matrix);const ot=.82+t()*.18;this.tmpColor.setRGB(ot*.92,ot,ot*.98),vt.setColorAt($t,this.tmpColor),$t++}i(vt,$t),this.stats.mushrooms=$t}buildVolumetricShafts(){const t=new we({name:"MoonShaft",transparent:!0,depthWrite:!1,side:_e,blending:Xe,uniforms:{uTime:{value:0},uColor:{value:new Rt(10209768)},uIntensity:{value:.12}},vertexShader:`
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
      `});this.shaftMat=t;const e=[[pt.x-4.5,pt.z-3.5,4.6,16,-.2],[pt.x+4.2,pt.z+1.5,5.2,17,-.26],[pt.x-1.5,pt.z+6.8,4,15,-.17],[pt.x+7,pt.z-5,3.6,14,-.24],[pt.x-8.5,pt.z+.8,4.2,16,-.18],[-14,-3,4.3,15,-.22],[-7,-15,5,17,-.25],[3,-19,4.4,16,-.19],[13,-9,4,15,-.23],[18,4,4.5,16,-.21],[-34,-6,4.4,16,-.2],[30,-21,4.2,15,-.24]];for(let n=0;n<e.length;n++){const[i,s,o,a,l]=e[n],c=this.world.terrainHeight(i,s)-.25,h=new Me;h.position.set(i,c,s),h.rotation.z=l,h.rotation.y=n*1.07;for(const u of[0,Math.PI/2]){const d=new Oe(o,a,1,1);d.translate(0,a/2,0);const f=new et(d,t);f.rotation.y=u,f.renderOrder=3,f.frustumCulled=!0,h.add(f)}this.shaftGroup.add(h)}this.group.add(this.shaftGroup),this.stats.shafts=e.length}buildFlashlightBeam(){const n=new Re(.12,2.45,12,32,1,!0);n.translate(0,-12/2-1.35,0),n.rotateX(Math.PI/2);const i=new we({name:"FlashlightVolume",transparent:!0,depthWrite:!1,side:_e,blending:Xe,uniforms:{uTime:{value:0},uColor:{value:new Rt(12376063)},uIntensity:{value:.022}},vertexShader:`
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
      `}),s=new et(n,i);s.name="flashlight-volume",s.position.set(.12,-.1,0),s.renderOrder=5,s.visible=!1,s.frustumCulled=!1,this.camera.add(s),this.flashBeam=s,this.flashBeamMat=i}buildBounceLights(){for(let t=0;t<4;t++){const e=new Ie(16747848,0,11,2);e.name=`fire-bounce-${t}`,this.scene.add(e),this.bounceLights.push({light:e})}this.stats.bounceLights=this.bounceLights.length}buildWindParticles(){const t=Tv(),e=new ut({color:16777215,roughness:.85,side:_e});ie(e,"leaf");const n=110,i=new We(t,e,n);i.name="wind-leaves",i.frustumCulled=!1;const s=se(18027);for(let g=0;g<n;g++)this.leafState.push({x:s()*30,z:s()*30,y:s()*4.6,phase:s()*Math.PI*2,spin:1+s()*2.6,size:.6+s()*.9}),this.tmpColor.setHSL(.18+s()*.2,.3+s()*.16,.2+s()*.12),i.setColorAt(g,this.tmpColor);i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.scene.add(i),this.leafMesh=i,this.stats.leaves=n;const o=260,a=new Float32Array(o*3),l=new Float32Array(o),c=new Float32Array(o*3),h=se(99013);for(let g=0;g<o;g++)a[g*3]=h()*26,a[g*3+1]=h()*4.4,a[g*3+2]=h()*26,l[g]=h()*Math.PI*2;const u=new Te;u.setAttribute("position",new Le(c,3));const d=Uv(),f=new sr({map:d,color:12181488,size:.065,transparent:!0,opacity:.55,blending:Xe,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),v=new co(u,f);v.name="wind-dust",v.frustumCulled=!1,this.scene.add(v),this.dust=v,this.dustBase=a,this.dustPhase=l,this.stats.dust=o}update(t,e,n,i,s,o){const a=this.world.getNightTheme();mn.uWindTime.value=e;const l=.55+Math.sin(e*.043)*.58+Math.sin(e*.117+1.3)*.16;mn.uWindDir.value.set(Math.cos(l),Math.sin(l));const h=.42+(.55+.25*Math.sin(e*.29)+.2*Math.sin(e*.71+2.1)+.28*Math.pow(Math.max(0,Math.sin(e*.16+.8)),4))*.62;if(mn.uWindStrength.value=h,jh.uSssLight.value=i?.32:o?1:.62,this.pond.update(e,{skyTop:a.skyTop,skyHorizon:a.skyHorizon,sunColor:a.sunColor,ambient:a.ambient},o,i),this.shaftGroup.visible=!i,this.shaftMat){const g=this.shaftMat.uniforms;g.uTime.value=e,this.tmpColor.setHex(a.sunColor).lerp(this.tmpColorB.setHex(a.skyHorizon),.35),g.uColor.value.copy(this.tmpColor),g.uIntensity.value=(s?.13:.105)+Math.sin(e*.33)*.018}this.flashBeam&&this.flashBeamMat&&(this.flashBeam.visible=o&&!i,this.flashBeamMat.uniforms.uTime.value=e,this.flashBeamMat.uniforms.uIntensity.value=.017+.003*Math.sin(e*7.3));const d=(i?[]:this.world.getFires()).filter(g=>g.kind==="campfire"&&g.baseIntensity>0).sort((g,m)=>Vs(g.x,g.z,n.x,n.z)-Vs(m.x,m.z,n.x,n.z)).slice(0,this.bounceLights.length);for(let g=0;g<this.bounceLights.length;g++){const m=this.bounceLights[g],p=d[g];if(!p){m.light.intensity=0;continue}const x=g*2.4+.6,M=1.1,_=p.x+Math.cos(x)*M,w=p.z+Math.sin(x)*M;m.light.position.set(_,this.world.terrainHeight(_,w)+.32,w),m.light.intensity=(3.2+Math.sin(e*9.3+g*1.7)*.4)*(s?0:1),m.light.distance=10.5}this.heroLight&&(this.heroLight.intensity=i?0:4.6+Math.sin(e*1.25)*1,this.heroLight.visible=!i),this.heroPodsMat&&(this.heroPodsMat.emissiveIntensity=.95+.3*Math.sin(e*1.7)),this.ruinLight&&(this.ruinLight.intensity=i?0:2.5+Math.sin(e*1.05+.7)*.7,this.ruinLight.visible=!i),this.heroGroup&&(this.heroGroup.visible=!i);for(const g of this.heroMushrooms)g.visible=!i;const f=mn.uWindDir.value,v=1.6+h*3.4;if(this.leafMesh&&(this.leafMesh.visible=!i,!i)){for(let p=0;p<this.leafState.length;p++){const x=this.leafState[p],M=((x.x+e*v*f.x+Math.sin(e*.9+x.phase)*.8)%30+30)%30,_=((x.z+e*v*f.y+Math.cos(e*.7+x.phase)*.8)%30+30)%30,w=n.x+M-15,b=n.z+_-15,T=n.y+.9+x.y+Math.sin(e*1.8+x.phase)*.55;this.dummy.position.set(w,T,b),this.dummy.rotation.set(Math.sin(e*x.spin+x.phase)*1.1,e*x.spin*.6+x.phase,Math.cos(e*x.spin*.8+x.phase)*.9),this.dummy.scale.setScalar(x.size),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(p,this.dummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0}if(this.dust&&this.dustBase&&this.dustPhase&&(this.dust.visible=!i,!i)){const g=this.dust.geometry.attributes.position,m=g.array,p=26,x=p/2,M=.35+h*.65;for(let _=0;_<this.dustPhase.length;_++){const w=this.dustPhase[_],b=((this.dustBase[_*3]+e*M*f.x)%p+p)%p,T=((this.dustBase[_*3+2]+e*M*f.y)%p+p)%p;m[_*3]=n.x+b-x+Math.sin(e*.5+w)*.35,m[_*3+1]=n.y-.4+this.dustBase[_*3+1]+Math.sin(e*.62+w*2.3)*.35,m[_*3+2]=n.z+T-x+Math.cos(e*.43+w)*.35}g.needsUpdate=!0,this.dust.material.opacity=.45+.14*Math.sin(e*.8)}}prepareRefraction(t,e,n){this.pond.prepareRefraction(t,e,n)}getDebugInfo(){return{noiseDisplacement:"3D fBm vertex displacement on boulders, pebbles, ruin stones; multi-wave GPU water displacement",fractalBranching:{variants:this.stats.fractalVariants,instancedTrees:this.stats.instancedTrees,heroTree:this.stats.heroTree,segments:this.stats.fractalSegments},instancing:{instancedMeshes:this.stats.instancedMeshes,totalInstances:this.stats.totalInstances,fractalTrees:this.stats.instancedTrees,saplings:this.stats.saplings,ferns:this.stats.ferns,flowers:this.stats.flowers,mushrooms:this.stats.mushrooms,logs:this.stats.logs,rubble:this.stats.rubble,wetStones:this.stats.wetStones,pondGrass:this.stats.pondGrass,pebbles:this.stats.pebbles},pbrMaterials:{weatheredMaterials:this.stats.weathered,textureSets:this.stats.textureSets,physicalMaterials:this.stats.physicalMaterials,textureBuildMs:Object.values(Qh).reduce((t,e)=>t+e,0)},weathering:"Procedural moss, rust, cracks, grain, roof seams, damp pits baked into PBR map sets",ambientOcclusion:"SSAO post-process pass + AO texture maps on weathered materials",waterRefraction:{enabled:!0,target:"half-res HDR scene capture sampled through animated ripple normals"},caustics:{enabled:!0,mode:"projected additive caustic shader on pond bed + submerged stones"},subsurfaceScattering:{enabled:!0,materials:this.stats.sssMaterials},windSimulation:{direction:[Number(mn.uWindDir.value.x.toFixed(2)),Number(mn.uWindDir.value.y.toFixed(2))],strength:Number(mn.uWindStrength.value.toFixed(2)),leaves:this.stats.leaves,dust:this.stats.dust},volumetricLight:{shafts:this.stats.shafts,flashlightBeam:!!this.flashBeam},globalIllumination:{envMap:!!this.scene.environment,environmentIntensity:Number(this.scene.environmentIntensity.toFixed(2)),bounceLights:this.stats.bounceLights},depthOfField:!0,colorGrading:!0,heroTreePos:[Number(this.stats.heroX.toFixed(1)),Number(this.stats.heroZ.toFixed(1))]}}}function Vs(r,t,e,n){return Math.hypot(r-e,t-n)}function Uv(){const r=document.createElement("canvas");r.width=48,r.height=48;const t=r.getContext("2d"),e=t.createRadialGradient(24,24,0,24,24,24);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(190,230,255,0.7)"),e.addColorStop(1,"rgba(120,180,220,0)"),t.fillStyle=e,t.fillRect(0,0,48,48),new si(r)}const Nv={name:"AfterlightColorGrade",uniforms:{tDiffuse:{value:null},uTime:{value:0},uLift:{value:[0,0,0]},uGain:{value:[1,1,1]},uShadowTint:{value:[0,0,0]},uHighlightTint:{value:[0,0,0]},uContrast:{value:1.05},uSaturation:{value:1.04},uVignette:{value:.32},uGrain:{value:.028},uAberration:{value:.0014}},vertexShader:`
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
  `},cn={wood:new ut({color:7295033,roughness:.92}),woodLight:new ut({color:9004615,roughness:.9}),woodDark:new ut({color:3877409,roughness:.95}),roof:new ut({color:1844523,roughness:.78,metalness:.12,flatShading:!0}),stone:new ut({color:6055275,roughness:.96,flatShading:!0}),stoneDark:new ut({color:3489091,roughness:.95,flatShading:!0}),metal:new ut({color:4938335,roughness:.48,metalness:.7}),metalDark:new ut({color:1844779,roughness:.55,metalness:.65}),fabric:new ut({color:8217930,roughness:1}),fabricDark:new ut({color:4930094,roughness:1}),paper:new ut({color:14208950,roughness:1,emissive:3352859,emissiveIntensity:.4}),glow:new ut({color:16765578,roughness:.4,emissive:16751421,emissiveIntensity:2.8}),glowSoft:new ut({color:7163439,roughness:.6,emissive:16747051,emissiveIntensity:1.15}),cyan:new ut({color:11072756,roughness:.25,emissive:4381160,emissiveIntensity:2.6}),flameOuter:new Ye({color:16743214,transparent:!0,opacity:.42,blending:Xe,depthWrite:!1,toneMapped:!1}),flameInner:new Ye({color:16768402,transparent:!0,opacity:.56,blending:Xe,depthWrite:!1,toneMapped:!1}),echoEdge:new ut({color:10351871,emissive:4446190,emissiveIntensity:2.4,roughness:.25})},ds=new ut({color:532523,emissive:1534854,emissiveIntensity:.9,roughness:.18,metalness:.78,transparent:!0,opacity:.88}),Ws=new ut({color:265491,emissive:934487,emissiveIntensity:.65,roughness:.24,metalness:.82,transparent:!0,opacity:.9}),Dl=new ut({color:11992063,emissive:5497590,emissiveIntensity:2.9,roughness:.2,metalness:.3}),ti=new ut({color:11860223,emissive:4379887,emissiveIntensity:2.7,roughness:.14,metalness:.25,transparent:!0,opacity:.92}),iu={wood:ds,woodLight:ds,woodDark:Ws,roof:Ws,stone:ds,stoneDark:Ws,metal:ds,metalDark:Ws,fabric:ds,fabricDark:Ws,paper:ti,glow:ti,glowSoft:ds,cyan:ti,flameOuter:ti,flameInner:ti,echoEdge:Dl},su=new Ye({color:6540722,transparent:!0,opacity:.3,depthWrite:!1}),Fv=new Ye({color:15755868,transparent:!0,opacity:.28,depthWrite:!1}),Gn=r=>r;ie(Gn(cn.wood),"wood");ie(Gn(cn.woodLight),"wood");ie(Gn(cn.woodDark),"woodDark");ie(Gn(cn.roof),"roof");ie(Gn(cn.stone),"stone");ie(Gn(cn.stoneDark),"stone");ie(Gn(cn.metal),"metal");ie(Gn(cn.metalDark),"metal");ie(Gn(cn.fabric),"fabric");ie(Gn(cn.fabricDark),"fabric");const fe=cn,pi=Dl,Ov=ti;function kv(r){return r==="echo"?iu:cn}function Bv(r,t){const e=t?su:Fv;r.traverse(n=>{const i=n;i.isMesh&&(i.material=e)})}function ne(r,t,e,n,i,s,o,a,l=0,c=0,h=0){const u=new et(new Ve(t,e,n),i);return u.position.set(s,o,a),u.rotation.set(l,c,h),u.castShadow=!0,u.receiveShadow=!0,r.add(u),u}function gi(r,t,e,n,i,s,o,a,l,c=0,h=0,u=0){const d=new et(new Re(t,e,n,i),s);return d.position.set(o,a,l),d.rotation.set(c,h,u),d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}function ol(r,t,e,n,i,s,o,a=0,l=0,c=0){const h=new et(new In(t,e,6,28),n);return h.position.set(i,s,o),h.rotation.set(a,l,c),r.add(h),h}function aa(r,t,e,n,i,s,o,a=0,l=0){const c=new et(new Mi(t,0),n);return c.scale.y=e,c.position.set(i,s,o),c.rotation.set(a,0,l),r.add(c),c}function Be(r,t,e,n,i,s,o,a=0){const l=ne(r,t,e,n,Dl,i,s,o,0,a,0);l.castShadow=!1,l.receiveShadow=!1}function zv(r,t,e){for(let l=0;l<9;l++){const c=l/9*Math.PI*2,h=new et(new mi(.21+l%3*.035,0),e.stone);h.position.set(Math.cos(c)*.66,.14+l%2*.03,Math.sin(c)*.66),h.scale.y=.75,h.rotation.set(l*.7,l*1.3,l*.4),h.castShadow=!0,h.receiveShadow=!0,r.add(h)}if(gi(r,.5,.56,.06,10,e.stoneDark,0,.06,0),gi(r,.085,.1,1.28,6,e.woodDark,0,.2,.05,0,.5,Math.PI/2),gi(r,.08,.095,1.22,6,e.woodDark,.04,.27,-.04,.2,-.7,Math.PI/2),gi(r,.07,.085,1.05,6,iu.woodDark,-.02,.33,.02,-.55,.15,Math.PI/2),t==="ghost")return;if(t==="echo"){const l=aa(r,.24,2.2,ti,0,.7,0,.08,.12),c=aa(r,.16,1.9,ti,.2,.58,.1,.2,-.3),h=aa(r,.14,1.7,ti,-.17,.55,-.08,-.24,.35);r.userData.spin=[l,c,h],r.userData.kind="echo-campfire";return}const n=cn.flameOuter,i=cn.flameInner,s=new et(new gn(.37,1.05,7),n);s.position.set(0,.68,0);const o=new et(new gn(.26,.82,6),n);o.position.set(.16,.58,.08),o.rotation.z=-.22;const a=new et(new gn(.2,.62,6),i);a.position.set(-.03,.55,-.02),s.renderOrder=3,o.renderOrder=3,a.renderOrder=4,r.add(s,o,a),r.userData.flames=[s,o,a],r.userData.kind="campfire"}function Hv(r,t,e){for(let n=0;n<4;n++){const i=-1.5+n;ne(r,3.98,.16,.94,n%2===0?e.wood:e.woodLight,0,.08,i)}ne(r,3.8,.12,.18,e.woodDark,0,-.02,-1.3),ne(r,3.8,.12,.18,e.woodDark,0,-.02,1.3),t==="echo"&&(Be(r,4.02,.035,.05,0,.172,-1.98),Be(r,4.02,.035,.05,0,.172,1.98),Be(r,.05,.035,4.02,-1.98,.172,0),Be(r,.05,.035,4.02,1.98,.172,0))}function Gv(r,t,e){ne(r,4.04,.22,.28,e.woodDark,0,.2,0),ne(r,4.04,.24,.28,e.woodDark,0,2.68,0);const n=[.7,.76,.72,.8,.72,.76,.7];let i=-1.98;n.forEach((s,o)=>{const a=i+s/2,l=o===2||o===5?e.woodLight:e.wood;ne(r,s,2.36,.17,l,a,1.44,.02+o%2*.012),i+=s+.035}),ne(r,.11,2.85,.24,e.woodDark,-.28,1.48,.115,0,0,.64),t==="echo"&&(Be(r,4.06,.045,.03,0,2.83,.16),Be(r,.045,2.62,.03,-1.97,1.44,.16),Be(r,.045,2.62,.03,1.97,1.44,.16))}function Vv(r,t,e){ne(r,.28,2.86,.32,e.woodDark,-1.87,1.47,0),ne(r,.28,2.86,.32,e.woodDark,1.87,1.47,0),ne(r,4.04,.34,.34,e.woodDark,0,2.72,0),ne(r,3.44,.12,.2,e.woodLight,0,2.5,.02);const n=new Me;n.position.set(-1.68,0,.06),n.rotation.y=-1.12,ne(n,1.42,2.3,.11,e.wood,.71,1.3,0),ne(n,.1,2.25,.14,e.woodDark,1.36,1.3,.02),ne(n,1.25,.12,.14,e.woodDark,.71,2.35,.02),ne(n,1.25,.12,.14,e.woodDark,.71,.3,.02);const i=new et(new ke(.065,8,6),e.metal);i.position.set(1.2,1.3,.1),n.add(i),r.add(n),t==="echo"&&(Be(r,.05,2.55,.04,-1.7,1.5,.18),Be(r,.05,2.55,.04,1.7,1.5,.18))}function Wv(r,t,e){ne(r,4.72,.16,4.72,e.woodDark,0,.08,0);const n=new et(new gn(3.32,1.45,4),e.roof);n.rotation.y=Math.PI/4,n.position.y=.86,n.castShadow=!0,n.receiveShadow=!0,r.add(n);const i=new et(new ke(.11,8,6),t==="echo"?e.echoEdge:e.metalDark);i.position.y=1.64,r.add(i),t==="echo"&&(Be(r,4.76,.045,.05,0,.17,-2.32),Be(r,4.76,.045,.05,0,.17,2.32),Be(r,.05,.045,4.76,-2.32,.17,0),Be(r,.05,.045,4.76,2.32,.17,0))}function Xv(r,t,e){[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]].forEach(([i,s])=>ne(r,.11,.36,.11,e.woodDark,i,.18,s)),ne(r,2.06,.18,1.04,e.woodDark,0,.37,0),ne(r,1.92,.17,.9,e.fabric,0,.55,0),ne(r,1.08,.09,.94,e.fabricDark,.4,.655,0),ne(r,.46,.14,.62,e.paper,-.67,.69,0,0,.05,0),ne(r,.09,.86,1.04,e.woodDark,-1.04,.62,0),t==="echo"&&(Be(r,2.08,.035,.04,0,.47,-.53),Be(r,2.08,.035,.04,0,.47,.53))}function Yv(r,t,e){gi(r,.06,.1,2.45,6,e.woodDark,0,1.225,0),ne(r,.82,.08,.08,e.woodDark,.34,2.42,0),ne(r,.07,.38,.07,e.metalDark,.66,2.27,0),gi(r,.04,.2,.16,6,e.metalDark,.66,2,0),ne(r,.25,.34,.25,e.glow,.66,1.77,0),ne(r,.31,.06,.31,e.metalDark,.66,1.57,0),ne(r,.045,.4,.045,e.metalDark,.52,1.77,-.12),ne(r,.045,.4,.045,e.metalDark,.8,1.77,-.12),ne(r,.045,.4,.045,e.metalDark,.52,1.77,.12),ne(r,.045,.4,.045,e.metalDark,.8,1.77,.12),ne(r,.5,.08,.5,e.stone,0,.04,0),r.userData.kind="lantern",t==="echo"&&Be(r,.03,2.4,.03,.1,1.24,.08)}function qv(r,t,e){[[.58,.22,0,.24],[.42,.42,.04,.62],[.32,.35,-.03,.98]].forEach(([a,l,c,h],u)=>{const d=new et(new mi(a,0),e.stone);d.position.set(c,h,.03*u),d.scale.y=l*2.2,d.rotation.set(.2*u,.6*u,.1),d.castShadow=!0,r.add(d)}),ne(r,.34,.8,.34,e.stoneDark,0,1.22,0,.02,.2,.02);const i=new et(new Mi(.28,0),e.cyan);i.scale.y=1.5,i.position.set(0,2,0),r.add(i);const s=ol(r,.56,.026,e.echoEdge,0,1.98,0,Math.PI/2,0,.15),o=ol(r,.72,.018,e.echoEdge,0,1.96,0,Math.PI/2+.4,.3,0);r.userData.spin=[i,s,o],r.userData.kind="ward",t==="echo"&&(Be(r,.04,1.9,.04,-.52,1.1,.1,.1),Be(r,.04,1.9,.04,.52,1.1,-.1,.1))}function $v(r,t,e){for(let s=0;s<3;s++){const o=s/3*Math.PI*2+.4,a=gi(r,.045,.06,1.75,5,e.metalDark,Math.cos(o)*.34,.72,Math.sin(o)*.34);a.rotation.z=Math.cos(o)*.28,a.rotation.x=-Math.sin(o)*.28}gi(r,.055,.08,2.4,6,e.metal,0,2,0),ne(r,.34,.42,.26,e.metalDark,0,.78,.2),ne(r,.22,.15,.03,e.cyan,0,.85,.34);const n=ol(r,.4,.035,e.metal,0,2.65,0,Math.PI/2,0,0);r.add(n);const i=new et(new ke(.15,12,10),e.cyan);i.position.set(0,3.25,0),r.add(i),ne(r,.035,.72,.035,e.metalDark,.12,3.02,.04),r.userData.spin=[i],r.userData.kind="beacon",t==="echo"&&Be(r,.03,2.4,.03,.12,2,.12)}function la(r,t){const e=new Me,n=kv(t);switch(r){case"campfire":zv(e,t,n);break;case"floor":Hv(e,t,n);break;case"wall":Gv(e,t,n);break;case"door":Vv(e,t,n);break;case"roof":Wv(e,t,n);break;case"bed":Xv(e,t,n);break;case"lantern":Yv(e,t,n);break;case"ward":qv(e,t,n);break;case"beacon":$v(e,t,n);break}return t==="ghost"&&(e.traverse(i=>{const s=i;s.isMesh&&(s.material=su,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=5)}),e.userData.isGhost=!0),e}function Kc(r){switch(r){case"campfire":return{w:1.45,d:1.45,blocking:!0};case"floor":return{w:4,d:4,blocking:!1};case"wall":return{w:4,d:.4,blocking:!0};case"door":return{w:4,d:.4,blocking:!1};case"roof":return{w:4.4,d:4.4,blocking:!1};case"bed":return{w:2.05,d:1.05,blocking:!0};case"lantern":return{w:.4,d:.4,blocking:!1};case"ward":return{w:1.2,d:1.2,blocking:!0};case"beacon":return{w:1,d:1,blocking:!0}}}let ca=null;function gs(){if(ca)return ca;const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,0.78)"),e.addColorStop(.5,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new si(r);return n.colorSpace=Fe,ca=n,n}function ru(r,t={}){const i=document.createElement("canvas");i.width=768,i.height=320;const s=i.getContext("2d"),o=t.bg??"#0d1718",a=t.fg??"#e5d9bb",l=t.accent??"#e2a45b";s.fillStyle=o,s.fillRect(0,0,768,320);for(let d=0;d<700;d++)s.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,s.fillRect(Math.random()*768,Math.random()*320,Math.random()*90+10,Math.random()*2+1);s.strokeStyle=t.border??"rgba(226,164,91,0.55)",s.lineWidth=5,s.strokeRect(16,16,736,288),s.strokeStyle="rgba(229,217,187,0.16)",s.lineWidth=2,s.strokeRect(28,28,712,264),s.textAlign="center",s.textBaseline="middle";const c=r[0]??"",h=r[1]??"";if(s.fillStyle=l,s.fillRect(768/2-44,54,88,4),s.fillStyle=a,s.font="700 86px Cinzel, Georgia, serif",s.fillText(c,768/2,142,648),h){s.fillStyle=l,s.font='600 36px "Barlow Condensed", "Arial Narrow", sans-serif';const d=h.toUpperCase().split("");s.fillText(d.join(" "),768/2,232,658)}const u=new si(i);return u.colorSpace=Fe,u.anisotropy=4,u}function al(r){const n=document.createElement("canvas");n.width=640,n.height=360;const i=n.getContext("2d");if(i.fillStyle=r==="wall"?"#02080b":"#041216",i.fillRect(0,0,640,360),r==="wall"){const c=i.createLinearGradient(0,0,0,360);c.addColorStop(0,"rgba(41,189,214,0.12)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,640,360),i.textAlign="center",i.fillStyle="#c9fbff",i.shadowColor="#45d9f0",i.shadowBlur=26,i.font="700 112px Cinzel, Georgia, serif",i.fillText("AFTERLIGHT",640/2,160,600),i.shadowBlur=12,i.font='600 30px "Barlow Condensed", sans-serif',i.fillStyle="#6ce2f2",i.fillText("M E M O R Y   A N C H O R   ·   0 9",640/2,238),i.fillStyle="rgba(108,226,242,0.4)",i.fillRect(120,272,400,2),i.font='500 20px "IBM Plex Mono", monospace',i.fillStyle="rgba(160,236,244,0.7)",i.fillText("BLACKPINE FOREST  //  LOOP ACTIVE  //  03 CORES",640/2,312);const h=new si(n);return h.colorSpace=Fe,h}i.strokeStyle="rgba(89,208,226,0.11)",i.lineWidth=1;for(let c=0;c<640;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,360),i.stroke();for(let c=0;c<360;c+=32)i.beginPath(),i.moveTo(0,c),i.lineTo(640,c),i.stroke();const s={tower:["RELAY TOWER 07",["SIGNAL LOCK: 87.6 MHz","MEMORY DENSITY: 0.82","ECHO SOURCE: UNKNOWN"]],relay:["AFTERLIGHT // ENGINE",["CORES: 0 / 3","ANCHOR STABILITY: 61%","SUBJECT 09: AWAKE"]],terminal:["MEMORY ENGINE",["SELECT PROCESS","> SEVER LOOP","> BECOME SIGNAL"]]},[o,a]=s[r]??s.terminal;i.fillStyle="#8cecf5",i.shadowColor="#40d4e8",i.shadowBlur=12,i.font='700 40px "IBM Plex Mono", monospace',i.fillText(o,34,62),i.shadowBlur=0,i.fillStyle="rgba(140,236,245,0.8)",i.font='500 24px "IBM Plex Mono", monospace',a.forEach((c,h)=>{i.fillText(c,34,118+h*42)}),i.strokeStyle="#ffb056",i.lineWidth=3,i.beginPath();for(let c=30;c<610;c+=5){const h=292+Math.sin(c*.04)*18*Math.sin(c*.011)+Math.sin(c*.17)*6;c===30?i.moveTo(c,h):i.lineTo(c,h)}i.stroke(),r==="terminal"&&(i.strokeStyle="rgba(255,176,86,0.75)",i.lineWidth=2,i.strokeRect(26,78,588,174),i.fillStyle="#ffb056",i.fillRect(46,98,12,22));const l=new si(n);return l.colorSpace=Fe,l.anisotropy=4,l}function Zv(){const r=document.createElement("canvas");r.width=256,r.height=64;const t=r.getContext("2d");t.fillStyle="#0b0e0e",t.fillRect(0,0,256,64),t.fillStyle="#d49a3f";for(let n=-64;n<300;n+=56)t.beginPath(),t.moveTo(n,64),t.lineTo(n+28,64),t.lineTo(n+76,0),t.lineTo(n+48,0),t.closePath(),t.fill();for(let n=0;n<240;n++)t.fillStyle=`rgba(0,0,0,${Math.random()*.35})`,t.fillRect(Math.random()*256,Math.random()*64,Math.random()*14+2,Math.random()*3+1);const e=new si(r);return e.colorSpace=Fe,e.wrapS=Ln,e.wrapT=Ln,e}const uo=-42,Ui=new P(0,uo,320),fi={minX:-6.35,maxX:6.35,minZ:316.25,maxZ:323.95},yn=new ut({color:5265756,roughness:.93}),Vi=new ut({color:2173229,roughness:.95}),vi=new ut({color:6845045,roughness:.9}),ou=new ut({color:16742251,emissive:16724772,emissiveIntensity:2.8,roughness:.4}),jc=new ut({color:16764554,emissive:16751429,emissiveIntensity:1.5,roughness:.5}),fs=new ut({color:10023413,emissive:4183527,emissiveIntensity:1.8,roughness:.4}),Kv=new ut({color:14866621,emissive:7298364,emissiveIntensity:.5,roughness:1,side:_e}),ha=new ut({color:5193265,roughness:.93}),Jc=new ut({color:6508605,roughness:.92}),Qc=new ut({color:3484194,roughness:.95,side:_e}),An=new ut({color:465701,emissive:1134698,emissiveIntensity:.85,roughness:.2,metalness:.78,transparent:!0,opacity:.9}),Mn=new ut({color:265491,emissive:931143,emissiveIntensity:.75,roughness:.24,metalness:.8}),th=new ut({color:332829,emissive:867666,emissiveIntensity:.8,roughness:.25,metalness:.7,side:_e,transparent:!0,opacity:.92}),no=new ut({map:Zv(),roughness:.75,metalness:.2});function G(r,t,e,n,i,s,o,a,l=0,c=0,h=0,u=!0){const d=new et(new Ve(t,e,n),i);return d.position.set(s,o,a),d.rotation.set(l,c,h),d.castShadow=u,d.receiveShadow=!0,r.add(d),d}function ye(r,t,e,n,i,s,o,a,l=0,c=0,h=0,u=8,d=!0){const f=new et(new Re(t,e,n,u),i);return f.position.set(s,o,a),f.rotation.set(l,c,h),f.castShadow=d,f.receiveShadow=!0,r.add(f),f}function Fn(r,t,e,n,i,s=6){const o=new P(...t),a=new P(...e),l=o.distanceTo(a),c=new et(new Re(n,n,l,s),i);return c.position.copy(o).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().sub(o).normalize()),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function fo(r,t,e,n,i,s,o){const a=new Te,l=t/2;a.setAttribute("position",new oe([-l,0,0,l,0,0,0,e,0],3)),a.setIndex([0,1,2]),a.computeVertexNormals();const c=new et(a,n);c.position.set(i,s,o),r.add(c)}function hr(r,t,e,n,i,s,o,a=!0){const l=new ir({map:gs(),color:t,transparent:!0,opacity:e,blending:Xe,depthWrite:!1,depthTest:a,toneMapped:!1}),c=new lo(l);return c.scale.set(n,n,1),c.position.set(i,s,o),r.add(c),c}function Il(r,t,e,n,i,s,o,a={},l=0){const c=ru(t,a),h=new ut({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.55,roughness:.75}),u=new et(new Oe(e,n),h);return u.position.set(i,s,o),u.rotation.y=l,r.add(u),u}function Ll(r,t,e,n,i=.2){const s=new et(new Oe(.38,.5),Kv);return s.rotation.x=-Math.PI/2,s.rotation.z=i,s.position.set(t,e,n),r.add(s),hr(r,16761709,.26,1.25,t,e+.22,n),s}function Ue(r,t,e,n,i,s){return{minX:r+e-i/2,maxX:r+e+i/2,minZ:t+n-s/2,maxZ:t+n+s/2}}function jv(r,t,e,n){const i=new Me;i.position.set(t,e,n),r.add(i);const s=fe;G(i,8.2,.22,6.6,s.woodDark,0,.09,0);for(let u=0;u<8;u++)G(i,.94,.12,6.3,u%2?s.wood:s.woodLight,-3.5+u,.24,0);G(i,8.2,3.35,.26,ha,0,1.82,-3.13),G(i,.26,3.35,6.4,ha,-3.97,1.82,0),G(i,.26,3.35,6.4,Jc,3.97,1.82,0),G(i,2.43,3.35,.26,ha,-2.66,1.82,3.13),G(i,2.43,3.35,.26,Jc,2.66,1.82,3.13),G(i,2.95,.52,.28,s.woodDark,0,3.24,3.13),[.75,1.72,2.7].forEach(u=>{G(i,8.12,.07,.3,s.woodDark,0,u,3.14,0,0,0,!1),G(i,.3,.07,6.3,s.woodDark,3.98,u,0,0,0,0,!1),G(i,.3,.07,6.3,s.woodDark,-3.98,u,0,0,0,0,!1)}),fo(i,8.1,1.9,Qc,0,3.48,-3.12),fo(i,8.1,1.9,Qc,0,3.48,3.12),G(i,9,.2,4.25,s.roof,0,4.42,1.72,.55,0,0),G(i,9,.2,4.25,s.roof,0,4.42,-1.72,-.55,0,0),G(i,9.1,.18,.24,s.metalDark,0,5.47,0,0,0,0,!1),G(i,.72,2.2,.72,yn,2.55,5.15,-1.15),[2.66,-2.66].forEach(u=>{G(i,1.1,.9,.05,jc,u,2.12,3.28,0,0,0,!1),G(i,1.2,.09,.11,s.woodDark,u,2.62,3.3,0,0,0,!1),G(i,1.2,.09,.11,s.woodDark,u,1.62,3.3,0,0,0,!1),G(i,.08,.9,.11,s.woodDark,u,2.12,3.3,0,0,0,!1)}),G(i,.05,.95,1.55,jc,4.12,2.1,.9,0,0,0,!1),G(i,.09,.09,1.65,s.woodDark,4.14,2.6,.9,0,0,0,!1),G(i,.09,.09,1.65,s.woodDark,4.14,1.6,.9,0,0,0,!1),G(i,.09,.95,.08,s.woodDark,4.14,2.1,.9,0,0,0,!1),G(i,7.5,.16,2.15,s.wood,0,.12,4.32),G(i,2.6,.13,.62,s.woodLight,0,.08,5.68),[-3.25,3.25].forEach(u=>{G(i,.2,3,.2,s.woodDark,u,1.58,5.1),G(i,.13,.85,.13,s.wood,u,2.2,4.2,.65,0,0)}),G(i,7.9,.15,2.5,s.roof,0,3.12,4.25,.12,0,0),G(i,7.9,.13,.16,s.woodDark,0,3.02,5.48,0,0,0,!1),Il(i,["RANGER STATION","07  ·  BLACKPINE"],2.65,1.02,0,3.33,3.3),G(i,.05,.45,.05,s.metalDark,-1.7,2.86,3.55,0,0,0,!1),G(i,.24,.3,.24,s.glow,-1.7,2.54,3.55,0,0,0,!1),G(i,.3,.06,.3,s.metalDark,-1.7,2.72,3.55,0,0,0,!1),G(i,.3,.06,.3,s.metalDark,-1.7,2.37,3.55,0,0,0,!1),G(i,2.45,.1,1,s.woodLight,1.2,1.02,-1.95),G(i,.12,.78,.9,s.woodDark,.05,.62,-1.95),G(i,.12,.78,.9,s.woodDark,2.35,.62,-1.95),G(i,.72,.74,.82,s.wood,1.92,.6,-1.95),G(i,.68,.24,.06,s.woodDark,1.92,.76,-1.52),G(i,.68,.24,.06,s.woodDark,1.92,.42,-1.52),G(i,.58,.32,.3,s.metalDark,.9,1.24,-1.98),G(i,.4,.12,.03,s.cyan,.9,1.28,-1.82,0,0,0,!1),ye(i,.02,.02,.55,s.metal,.7,1.5,-2.05,0,0,.25,5,!1),ye(i,.13,.16,.05,s.metalDark,2,1.1,-2.1,0,0,0,10,!1),ye(i,.025,.025,.42,s.metal,2,1.32,-2.1,0,0,0,5,!1);const o=new et(new gn(.22,.24,10,1,!0),s.glowSoft);o.position.set(2,1.53,-2.1),o.rotation.x=Math.PI,i.add(o),Ll(i,1.28,1.1,-1.72,.22),G(i,.02,.02,.25,s.metal,1.62,1.09,-1.68,0,.5,0,!1),G(i,.55,.08,.55,s.woodDark,1.25,.62,-.7),G(i,.55,.7,.08,s.wood,1.25,1,-.44),[[1,-.45],[1.5,-.45],[1,-.95],[1.5,-.95]].forEach(([u,d])=>G(i,.07,.44,.07,s.woodDark,u,.42,d)),[1.05,1.72,2.38].forEach(u=>{G(i,.32,.07,2.3,s.woodDark,-3.72,u,-1.1)}),G(i,.26,.42,1.2,s.fabricDark,-3.68,1.32,-1.5),G(i,.28,.36,.4,s.paper,-3.66,1.96,-1.75),G(i,.3,.34,.34,s.metalDark,-3.66,1.96,-1.2),G(i,.26,.3,.5,s.fabric,-3.7,2.6,-.7),G(i,.96,.22,2.1,s.woodDark,3.12,.48,.82),G(i,.86,.16,1.95,s.fabric,3.12,.64,.82),G(i,.74,.1,.9,s.fabricDark,3.12,.76,1.25),G(i,.6,.14,.42,s.paper,3.12,.8,-.02),ye(i,.5,.6,.76,s.woodDark,-1.35,.7,-.75,0,0,0,10),G(i,1.1,.12,1.1,s.woodLight,-1.35,1.12,-.75),ye(i,.34,.4,.16,s.metalDark,-1.35,1.25,-.75,0,0,0,12);const a=new Ie(16754518,16,15,1.7);a.position.set(-1.7,2.6,3.7),i.add(a);const l=new Ie(16756838,13,13,1.7);l.position.set(.8,2.35,-1),i.add(l);const c=new Ie(16760698,6,6,1.8);c.position.set(2,1.45,-2.05),i.add(c);const h=[Ue(t,n,0,-3.13,8.2,.36),Ue(t,n,-3.97,0,.36,6.4),Ue(t,n,3.97,0,.36,6.4),Ue(t,n,-2.66,3.13,2.45,.36),Ue(t,n,2.66,3.13,2.45,.36),Ue(t,n,1.2,-1.95,2.5,1.05),Ue(t,n,3.12,.82,1.02,2.15),Ue(t,n,-1.35,-.75,1.15,1.15)];return{group:i,colliders:h,corePos:new P(t-1.35,e+1.82,n-.75),notePos:new P(t+1.28,e+1.2,n-1.72)}}function Jv(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i);const s=fe;G(i,5.4,.2,5.4,Vi,0,.05,0),G(i,4.7,.12,4.7,yn,0,.16,0);const o=[.2,4.1,8,11.9,15.8,19.7],a=w=>1.58-(1.58-.34)*w,l=(w,b,T)=>{const R=a(T/5);return[w*R,o[T],b*R]};for(let w=0;w<5;w++){const b=(w+1)/5;for(const U of[-1,1])for(const N of[-1,1])Fn(i,l(U,N,w),l(U,N,w+1),.085,s.metal);const T=a(b),R=o[w+1];Fn(i,[-T,R,-T],[T,R,-T],.045,s.metal),Fn(i,[-T,R,T],[T,R,T],.045,s.metal),Fn(i,[-T,R,-T],[-T,R,T],.045,s.metal),Fn(i,[T,R,-T],[T,R,T],.045,s.metal);const y=l(-1,1,w),S=l(1,1,w+1);Fn(i,y,S,.04,s.metal);const A=l(1,-1,w),L=l(-1,-1,w+1);Fn(i,A,L,.04,s.metal)}ye(i,.05,.09,3.1,s.metalDark,0,21.25,0,0,0,0,6),ye(i,.025,.035,1.4,s.metal,0,23.2,0,0,0,0,5);for(const[w,b]of[[9,1],[14.2,-1]]){const T=new et(new ke(.72,12,8,0,Math.PI*2,0,Math.PI/2),s.metal);T.position.set(b*1.15,w,.25),T.rotation.set(Math.PI/2,0,b*.9),T.castShadow=!0,i.add(T),Fn(i,[b*a(w/20),w,0],[b*1.1,w,.2],.05,s.metalDark)}ye(i,.03,.03,2.5,s.metal,.9,18.6,0,0,0,0,5,!1),ye(i,.03,.03,2,s.metal,-.9,18,0,0,0,0,5,!1);const c=new et(new ke(.2,12,10),ou);c.position.set(0,24,0),i.add(c);const h=new Ie(16728374,95,46,1.6);h.position.set(0,24,0),i.add(h);const u=hr(i,16730684,.6,5.5,0,24,0),d=-3.85,f=1.95;[[d-1.65,f-1.45],[d+1.65,f-1.45],[d-1.65,f+1.45],[d+1.65,f+1.45]].forEach(([w,b])=>G(i,.1,2.7,.1,s.metalDark,w,1.42,b)),G(i,3.7,.13,3.25,s.roof,d,2.85,f,0,0,.035),G(i,3.7,.1,.1,s.metalDark,d,2.68,f-1.5);for(let w=-2;w<=2;w++)G(i,.05,.05,3.2,s.metalDark,d+w*.7,2.93-w*.025,f,0,0,0,!1);G(i,.5,.06,.14,s.glow,d-.4,2.62,f);const g=new Ie(7333106,52,12,1.7);g.position.set(d-.2,2.35,f+.4),i.add(g),G(i,1.75,.95,.68,s.metalDark,-4.55,.66,1.15),G(i,1.82,.1,.78,s.metal,-4.55,1.16,1.15);const m=al("tower"),p=new Ye({map:m,toneMapped:!1}),x=new et(new Oe(1.15,.62),p);x.position.set(-4.5,1.46,1.38),x.rotation.set(-.48,-.12,0),i.add(x),G(i,1,.4,.08,s.metalDark,-4.55,.86,1.51);for(let w=0;w<5;w++)G(i,.07,.07,.04,w%2?s.cyan:s.glow,-4.92+w*.18,.9,1.56,0,0,0,!1);Fn(i,[-4.2,.19,1.5],[-1.7,.25,1.2],.035,s.metalDark,5),Fn(i,[-3.7,.2,2.2],[-1.5,.28,1.6],.03,s.metalDark,5),G(i,1.1,.92,1,s.woodDark,-3.35,.66,2.55),G(i,1.16,.1,1.06,s.wood,-3.35,1.11,2.55),G(i,.9,.08,.05,s.metal,-3.35,.7,3.07),G(i,.05,.76,.08,s.metal,-3.8,.66,2.58),G(i,.05,.76,.08,s.metal,-2.9,.66,2.58),Ll(i,-4.24,1.22,1.14,-.35),ye(i,.02,.02,.55,s.metal,-5.12,1.46,1.14,0,0,.18,5,!1);const M=new et(new gn(.15,.2,8,1,!0),s.glowSoft);M.position.set(-5.06,1.72,1.2),M.rotation.set(.5,0,.3),i.add(M),G(i,1.05,.78,.68,s.metalDark,-5.05,.55,2.65),G(i,.8,.08,.05,s.glowSoft,-5.05,.62,3,0,0,0,!1),ye(i,.07,.07,.45,s.metal,-4.55,.82,2.8),Il(i,["RELAY TOWER","07  ·  KEEP CLEAR"],2.5,.98,-1.95,1.65,1.92,{bg:"#12100c",fg:"#f2dfb7",accent:"#ffb056"},-.35),G(i,.1,1.65,.1,s.metalDark,-2.8,.9,1.95),G(i,.1,1.65,.1,s.metalDark,-1.1,.9,1.95);const _=[Ue(t,n,0,0,4,4),Ue(t,n,-4.55,1.15,1.85,.8),Ue(t,n,-3.35,2.55,1.2,1.1),Ue(t,n,-5.05,2.65,1.1,.75)];return{group:i,colliders:_,corePos:new P(t-3.35,e+1.72,n+2.55),notePos:new P(t-4.24,e+1.32,n+1.14),beaconLight:h,beaconSprite:u}}function Qv(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i);for(let f=0;f<8;f++)G(i,.94,.14,6.3,f%2?An:Mn,-3.5+f,.15,0,0,0,(f%3-1)*.012);G(i,8.25,.1,.05,pi,0,.23,3.18,0,0,0,!1),G(i,8.2,3.35,.26,An,0,1.82,-3.13,0,0,.014),G(i,.26,3.35,6.4,An,-3.97,1.82,0,0,0,-.02),G(i,.26,3.35,6.4,Mn,3.97,1.82,0,.018,0,0),G(i,2.43,3.35,.26,An,-2.66,1.82,3.13,0,0,.022),G(i,2.43,3.35,.26,Mn,2.66,1.82,3.13,0,0,-.025),G(i,2.95,.52,.28,Mn,0,3.24,3.13),[[.045,2,.05,-1.44,2.02,3.28],[.045,2,.05,1.44,2.02,3.28],[2.92,.045,.05,0,3.27,3.29],[.05,2.6,.05,-4.12,1.86,0],[.05,3.2,.05,-4.11,1.84,-2.75],[.05,3.2,.05,4.11,1.84,2.6],[2.6,.05,.05,1.9,1.45,-3.28],[2.4,.045,.05,-1.8,2.45,-3.28],[.045,3.1,.05,3.15,1.8,3.29]].forEach(([f,v,g,m,p,x])=>G(i,f,v,g,pi,m,p,x,0,0,0,!1)),fo(i,8.1,1.9,th,0,3.48,-3.12),fo(i,8.1,1.9,th,0,3.48,3.12),G(i,9.15,.2,4.35,Mn,-.08,4.52,1.75,.56,0,.035),G(i,9.15,.2,4.35,Mn,.08,4.42,-1.72,-.52,0,-.045),G(i,9.2,.06,.1,pi,0,5.58,.06,0,0,.035,!1),G(i,9.25,.06,.1,pi,-.08,5.25,3.68,0,0,.035,!1),[2.66,-2.66].forEach(f=>{G(i,1.25,.11,.06,fs,f,2.12,3.3,0,0,-.05,!1),G(i,1.25,.11,.06,fs,f,1.62,3.3,0,0,-.05,!1),G(i,.11,.6,.06,fs,f,1.87,3.3,0,0,0,!1)}),G(i,.05,1.1,1.9,fs,-4.13,2.1,-1,0,0,.08,!1),G(i,.05,1.3,.12,fs,4.13,2.05,.9,0,0,0,!1),G(i,.05,.12,1.6,fs,4.13,1.9,.9,0,0,0,!1),G(i,7.5,.16,2.2,Mn,0,.1,4.32,0,0,.012),[-3.25,3.25].forEach((f,v)=>{G(i,.2,3,.2,An,f,1.58,5.1,.05*(v?1:-1),0,.08*(v?1:-1))}),G(i,7.95,.15,2.5,Mn,0,3.1,4.25,.14,0,.02),G(i,7.8,.045,.06,pi,0,2.95,5.48,0,0,0,!1);const o=new ut({map:ru(["ECHO CABIN","IT REMEMBERS YOU"],{bg:"#06141b",fg:"#c9f7fb",accent:"#65e0f0",border:"rgba(101,224,240,0.55)"}),emissive:16777215,emissiveIntensity:.6,roughness:.6});o.emissiveMap=o.map;const a=new et(new Oe(2.6,1.02),o);a.position.set(0,3.34,3.3),a.rotation.z=-.035,i.add(a),G(i,2.05,.12,1.05,An,-1.5,1.02,-1.8),G(i,.12,.8,.9,Mn,-2.4,.6,-1.8),G(i,.12,.8,.9,Mn,-.6,.6,-1.8),Ll(i,-1.5,1.1,-1.72,-.18),ye(i,.13,.16,.05,An,-2.15,1.11,-1.95,0,0,0,10,!1),ye(i,.03,.03,.45,An,-2.05,1.36,-1.95,0,0,.35,5,!1),ye(i,.5,.62,.78,Mn,.75,.7,-.55,0,0,0,8),G(i,1.2,.12,1.2,An,.75,1.13,-.55,0,0,.02),ye(i,.38,.44,.16,pi,.75,1.28,-.55,0,0,0,14,!1),G(i,.55,.08,.55,An,.55,.62,.85),G(i,.55,.7,.08,An,.55,1,1.1),[[.3,1.08],[.8,1.08],[.3,.6],[.8,.6]].forEach(([f,v])=>G(i,.07,.44,.07,Mn,f,.4,v));const l=[];[[-3.2,3.7,3,.28,1.8],[3.1,4.1,3.3,.2,1.5],[.2,5,4.1,.18,1.6],[-4.9,2.8,1.4,.16,1.3]].forEach(([f,v,g,m,p])=>{const x=new et(new Mi(m,0),Ov);x.position.set(f,v,g),x.scale.y=p,i.add(x),l.push(x)});const h=new Ie(5890034,24,19,1.7);h.position.set(0,2.5,-.4),i.add(h);const u=new Ie(4704226,16,13,1.8);u.position.set(0,2.8,4.2),i.add(u),hr(i,5822702,.36,9,0,2.6,1);const d=[Ue(t,n,0,-3.13,8.2,.36),Ue(t,n,-3.97,0,.36,6.4),Ue(t,n,3.97,0,.36,6.4),Ue(t,n,-2.66,3.13,2.45,.36),Ue(t,n,2.66,3.13,2.45,.36),Ue(t,n,-1.5,-1.8,2.1,1.1),Ue(t,n,.75,-.55,1.2,1.2),Ue(t,n,.55,.85,.6,.65)];return{group:i,colliders:d,corePos:new P(t+.75,e+1.82,n-.55),notePos:new P(t-1.5,e+1.22,n-1.72),spins:l}}function t1(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i),G(i,6.4,3.6,5,Vi,0,1.85,-.65),G(i,2.3,2.7,1.3,yn,-3.45,1.4,.95,0,.52,0),G(i,2.3,2.7,1.3,yn,3.45,1.4,.95,0,-.52,0),G(i,6.9,.5,5.4,yn,0,3.72,-.6),G(i,4.2,.3,1,Vi,1,4.05,-1.8),ye(i,.24,.3,.8,yn,-1.7,4.35,-1.6,0,0,0,10),G(i,1.2,.7,.7,yn,-2,4.2,-.4),G(i,5.2,.14,1.9,yn,0,.05,3.05),G(i,4.4,.12,.6,vi,0,.12,4.15),G(i,.5,3.15,.75,vi,-1.62,1.6,1.96),G(i,.5,3.15,.75,vi,1.62,1.6,1.96),G(i,3.75,.52,.8,vi,0,3.14,1.96),G(i,4.2,1.25,.45,yn,0,3.86,1.72),G(i,2.78,2.8,.2,Vi,0,1.44,1.72),G(i,2.55,2.62,.18,fe.metalDark,0,1.43,2.03),G(i,2.1,2.2,.06,fe.metal,0,1.43,2.13);for(let m=-1;m<=1;m++)G(i,.11,2.25,.08,fe.metalDark,m*.68,1.43,2.15);G(i,2.12,.11,.08,fe.metalDark,0,1.43,2.15);const s=new et(new In(.52,.06,8,28),fe.metal);s.position.set(0,1.5,2.22),i.add(s),G(i,.94,.08,.06,fe.metal,0,1.5,2.23),G(i,.08,.94,.06,fe.metal,0,1.5,2.23),ye(i,.13,.13,.12,fe.metalDark,0,1.5,2.26,Math.PI/2,0,0,10);const o=new ut({color:2825501,emissive:3805712,emissiveIntensity:.35,roughness:.5});G(i,.055,2.52,.04,o,0,1.43,2.17,0,0,0,!1).visible=!1,G(i,.05,2.75,.06,o,-1.33,1.55,2.36,0,0,0,!1),G(i,.05,2.75,.06,o,1.33,1.55,2.36,0,0,0,!1),G(i,2.7,.05,.06,o,0,2.91,2.36,0,0,0,!1),G(i,.36,.5,.1,fe.metalDark,1.14,1.55,2.26);const a=new ut({color:3808796,emissive:16729656,emissiveIntensity:1.8,roughness:.4});G(i,.22,.24,.04,a,1.14,1.6,2.33,0,0,0,!1);for(let m=0;m<3;m++)G(i,.26,.03,.03,fe.metal,1.14,1.4-m*.07,2.33,0,0,0,!1);const l=new et(new Oe(3.3,.28),no);l.position.set(0,2.87,2.37),i.add(l);const c=new et(new Oe(.26,2.55),no);c.position.set(-1.36,1.55,2.35),c.rotation.z=Math.PI/2,i.add(c);const h=new et(new Oe(.26,2.55),no);h.position.set(1.75,1.55,2.95),h.rotation.y=0,h.visible=!1,i.add(h),Il(i,["RELAY 09","AUTHORIZED MINDS ONLY"],3.3,1.03,0,3.86,1.96,{bg:"#0c1214",fg:"#dfe6df",accent:"#e3a44c"}),ye(i,.05,.09,3,fe.metalDark,-2.2,5.4,-1.6,0,0,0,6),ye(i,.025,.03,1.1,fe.metal,-2.2,7.3,-1.6,0,0,0,5);const u=ou.clone(),d=new et(new ke(.15,10,8),u);d.position.set(-2.2,7.95,-1.6),i.add(d);const f=new Ie(16730687,55,26,1.7);f.position.set(-2.2,7.95,-1.6),i.add(f),hr(i,16731201,.5,4,-2.2,7.95,-1.6),G(i,.9,.8,.9,fe.woodDark,4.35,.45,2.85,0,.25,0),G(i,.95,.1,.95,fe.wood,4.35,.88,2.85,0,.25,0),ye(i,.34,.34,.95,fe.metalDark,-4.4,.5,2.75,0,0,0,12),G(i,.02,.4,.05,fe.metal,4.35,.55,3.31,0,.25,0,!1).visible=!1;const v=new Ie(6611700,0,14,1.8);v.position.set(0,2.9,3.4),i.add(v);const g=[Ue(t,n,0,-.35,8.6,6.1)];return{group:i,colliders:g,doorPos:new P(t,e+1.5,n+2.8),unlockLight:v,keypadMat:a,seamMat:o,beaconMat:u}}function e1(r){const t=new Me;t.position.copy(Ui),t.visible=!1,r.add(t);const e=fe;G(t,14.6,.24,9.6,Vi,0,-.12,-.05),G(t,14.6,.24,9.6,Vi,0,4.5,-.05),G(t,14.6,4.7,.3,Vi,0,2.25,-4.8),G(t,14.6,4.7,.3,yn,0,2.25,4.68),G(t,.3,4.7,9.6,yn,-7.1,2.25,-.05),G(t,.3,4.7,9.6,yn,7.1,2.25,-.05);for(let A=-4;A<=4;A++)G(t,.06,.025,9,e.metalDark,A*1.55,.015,0,0,0,0,!1);for(let A=-2;A<=2;A++)G(t,13.4,.025,.06,e.metalDark,0,.016,A*1.7,0,0,0,!1);[-6.8,-4.4,-2,.4,2.8,5.2,6.8].forEach(A=>{G(t,.22,4.4,.28,vi,A,2.22,-4.6,0,0,0,!1),G(t,.22,4.4,.28,vi,A,2.22,4.5,0,0,0,!1)}),[-4,-1.3,1.3,4].forEach(A=>{G(t,13.9,.24,.28,vi,0,4.36,A,0,0,0,!1)}),[-6.92,6.92].forEach(A=>{G(t,.06,.09,7.4,e.cyan,A,3.35,-.1,0,0,0,!1),G(t,.06,.05,7.4,e.cyan,A,.42,-.1,0,0,0,!1)});const n=al("wall"),i=new Ye({map:n,toneMapped:!0,color:12899290}),s=new et(new Oe(6.8,3.5),i);s.position.set(0,3.05,-4.62),t.add(s),[-5.95,5.95].forEach((A,L)=>{[-2.7,-.85,1].forEach((U,N)=>{G(t,1.15,2.55,.9,e.metalDark,A,1.3,U),G(t,.96,.06,.06,vi,A,2.55,U);for(let F=0;F<5;F++){const B=(F+N+L)%3===0?e.glow:e.cyan;G(t,.04,.035,.5,B,A+(L===0?.6:-.6),.55+F*.34,U,0,0,0,!1)}})});const o=new ut({color:1054748,roughness:.6,metalness:.4});[new Ys([new P(-5.8,4.35,-2.6),new P(-4.6,3.3,-2.2),new P(-2.2,3.6,-2),new P(-.6,3.45,-1)]),new Ys([new P(5.8,4.35,-2.6),new P(4.4,3.1,-2.35),new P(2.4,3.75,-2.2),new P(.6,3.45,-1)]),new Ys([new P(-5.6,4.35,1),new P(-4.5,2.6,1.2),new P(-2.4,1.25,.3),new P(-1.8,.7,-.55)]),new Ys([new P(5.6,4.35,1),new P(4.5,2.6,1.2),new P(2.4,1.25,.3),new P(1.8,.7,-.55)])].forEach(A=>{const L=new et(new Tl(A,28,.075,6,!1),o);L.castShadow=!0,t.add(L)});const l=0,c=-1.05;ye(t,2.05,2.25,.42,e.metalDark,l,.21,c,0,0,0,28),ye(t,1.72,1.92,.5,e.metal,l,.67,c,0,0,0,28),ye(t,1.2,1.45,.34,e.metalDark,l,1.08,c,0,0,0,28),ye(t,.62,.82,1.2,e.metal,l,1.82,c,0,0,0,16),ye(t,.34,.46,.65,e.metalDark,l,2.66,c,0,0,0,12);const h=new et(new In(2.55,.035,6,54),e.cyan);h.rotation.x=Math.PI/2,h.position.set(l,.05,c),t.add(h);for(let A=0;A<12;A++){const L=A/12*Math.PI*2;G(t,.09,.03,.2,A%3===0?e.glow:e.cyan,l+Math.cos(L)*2.14,.44,c+Math.sin(L)*2.14,0,-L,0,!1)}const u=new ut({color:4008482,emissive:16747578,emissiveIntensity:1.2,roughness:.5}),d=new ut({color:11991551,emissive:4708848,emissiveIntensity:1.8,roughness:.3}),f=[];[-1.35,0,1.35].forEach(A=>{ye(t,.22,.28,.58,e.metalDark,A,.72,c+.8,0,0,0,8);const L=new et(new Mi(.17,0),u);L.position.set(A,1.18,c+.8),L.scale.y=1.45,t.add(L),f.push(L)});const v=new et(new ke(.42,20,16),new Ye({color:7653594,toneMapped:!0}));v.position.set(l,3.2,c),t.add(v),hr(t,7333883,.22,3.2,l,3.2,c);const g=new ut({color:10285048,emissive:4511981,emissiveIntensity:1.3,roughness:.25,metalness:.6}),m=new et(new In(1.05,.045,8,48),g);m.position.set(l,3.2,c),m.rotation.x=1.1,t.add(m);const p=new et(new In(1.45,.035,8,54),g);p.position.set(l,3.2,c),p.rotation.x=-.7,t.add(p);const x=new et(new In(.86,.03,8,42),e.glow);x.position.set(l,3.2,c),x.rotation.y=1.2,t.add(x),G(t,2.1,.82,.62,e.metalDark,0,.55,1.38),G(t,2.2,.12,.85,e.metal,0,1,1.32,-.25,0,0);const M=al("terminal"),_=new Ye({map:M,toneMapped:!0,color:13622754}),w=new et(new Oe(1.45,.54),_);w.position.set(0,1.16,1.54),w.rotation.x=-.62,t.add(w),G(t,1.5,.05,.3,e.metalDark,0,1.08,1.05,.15,0,0,!1);for(let A=0;A<8;A++)G(t,.1,.035,.07,A%3===0?e.glow:e.cyan,-.6+A*.17,1.13,1.04,.15,0,0,!1);G(t,2.7,3,.16,e.metalDark,0,1.5,4.52),G(t,.06,2.8,.06,e.glow,-1.38,1.5,4.42,0,0,0,!1),G(t,.06,2.8,.06,e.glow,1.38,1.5,4.42,0,0,0,!1),G(t,2.82,.06,.06,e.glow,0,2.95,4.42,0,0,0,!1);for(let A=0;A<4;A++)G(t,.12,.65,.05,no,-.9+A*.6,3.55,4.44,0,0,0,!1);const b=new Ie(8251899,34,20,1.8);b.position.set(l,3.1,c),t.add(b);const T=new Ie(16755550,10,13,1.85);T.position.set(-4.5,3.3,2.2),t.add(T);const R=new Ie(5560302,12,13,1.85);R.position.set(4.5,3.3,2),t.add(R);const y=new Ie(5035758,10,11,1.85);y.position.set(0,3.1,-3.7),t.add(y);const S=[{minX:-2.1,maxX:2.1,minZ:Ui.z-3.45,maxZ:Ui.z+1.72},{minX:-6.9,maxX:-5.3,minZ:Ui.z-3.3,maxZ:Ui.z+1.55},{minX:5.3,maxX:6.9,minZ:Ui.z-3.3,maxZ:Ui.z+1.55}];return{group:t,colliders:S,terminalPos:new P(0,uo+1.3,320+1.15),orb:v,rings:[m,p,x],sockets:f,socketOnMat:d,coreLight:b,entry:new P(0,0,323.5)}}const ua=[{fog:266262,fogDensity:.028,skyTop:133135,skyHorizon:663592,hemiSky:6989252,hemiGround:1384730,hemiIntensity:.4,sunColor:10996975,sunIntensity:.62,ambient:.13,moonColor:14675711,starOpacity:.72},{fog:461848,fogDensity:.03,skyTop:197647,skyHorizon:1382965,hemiSky:8226503,hemiGround:1579816,hemiIntensity:.4,sunColor:11057391,sunIntensity:.6,ambient:.14,moonColor:14870271,starOpacity:.78},{fog:985362,fogDensity:.031,skyTop:525068,skyHorizon:2758185,hemiSky:10779304,hemiGround:2103328,hemiIntensity:.44,sunColor:13937112,sunIntensity:.62,ambient:.14,moonColor:16770272,starOpacity:.74},{fog:395542,fogDensity:.032,skyTop:132113,skyHorizon:1448770,hemiSky:8031196,hemiGround:1119782,hemiIntensity:.4,sunColor:10467071,sunIntensity:.6,ambient:.14,moonColor:14674175,starOpacity:.8},{fog:920339,fogDensity:.033,skyTop:459786,skyHorizon:2695219,hemiSky:11900089,hemiGround:1971996,hemiIntensity:.4,sunColor:14398665,sunIntensity:.6,ambient:.14,moonColor:16771548,starOpacity:.76}],eh={camp:74,wild:74};function Zn(r,t,e){const n=new ir({map:gs(),color:r,transparent:!0,opacity:t,blending:Xe,depthWrite:!1,toneMapped:!1,fog:!1}),i=new lo(n);return i.scale.set(e,e,1),i}class n1{scene;skyGroup=new Me;skyMat;stars;starsMat;moon;moonHalo;hemi;sun;ambient;theme=ua[0];time=0;features=[];featureByKey=new Map;envObstacles=[];pondFloorY=0;terrain;trees=[];trunkMesh;foliageMeshes=[];dummy=new Ee;treeColor=new Rt;ranger;tower;echo;bunker;relay;relayActive=!1;staticColliders=[];notePositions={};cores;echoGroup=new Me;trailGroup=new Me;nodes=[];placedBuilds=[];fires=[];ghost=null;ghostType=null;focusedNode=null;pulseWave;pulseWaveMat;pulseStarted=-10;pulseRadius=36;hollows=[];hollowMat=new ut({color:329996,roughness:1,metalness:0});hollowEyeMat=new Ye({color:16760178,toneMapped:!1});motes=[];fogWisps=[];flashlightRig=null;flashlightLight=null;flashlightOn=!1;flashlightActive=!1;currentNight=1;bunkerUnlocked=!1;coreSocketsOn=0;constructor(t){this.scene=t,this.setupFeatures(),this.scene.add(this.echoGroup),this.scene.add(this.trailGroup),this.echoGroup.name="echo-camp",this.trailGroup.name="echo-trail",this.buildSky(),this.buildTerrain(),this.buildForest(),this.buildLandmarks(),this.buildCores(),this.buildResources(),this.buildMotes(),this.addStartDecor(),this.pulseWaveMat=new Ye({color:9169397,transparent:!0,opacity:0,blending:Xe,depthWrite:!1,side:_e,toneMapped:!1}),this.pulseWave=new et(new El(.96,1,80),this.pulseWaveMat),this.pulseWave.rotation.x=-Math.PI/2,this.pulseWave.visible=!1,this.scene.add(this.pulseWave),this.setNightEnvironment(1)}setupFeatures(){const t=[{key:"camp",flatR:15,clearR:15.5},{key:"ranger",flatR:13,clearR:15},{key:"tower",flatR:11,clearR:12.5},{key:"echo",flatR:13,clearR:15},{key:"bunker",flatR:11.5,clearR:12.5}];for(const i of t){const s=Li[i.key],o={key:i.key,x:s.x,z:s.z,flatR:i.flatR,blend:8,clearR:i.clearR,h:sa(s.x,s.z)};this.features.push(o),this.featureByKey.set(i.key,o)}const e=sa(pt.x,pt.z)-pt.depth,n={key:"pond",x:pt.x,z:pt.z,flatR:pt.floorR,blend:pt.blend,clearR:pt.clearR,h:e};this.features.push(n),this.featureByKey.set("pond",n),this.pondFloorY=e}terrainHeight(t,e){let n=sa(t,e);for(const i of this.features){const s=Math.hypot(t-i.x,e-i.z);if(s<i.flatR+i.blend){const o=Jt(i.flatR,i.flatR+i.blend,s);n=Lt(i.h,n,o)}}return n}featureHeight(t){return this.featureByKey.get(t).h}pathPolylines(){const t=Li.camp,e=Li.ranger,n=Li.tower,i=Li.echo,s=Li.bunker;return[[[t.x,t.z],[3,-12],[0,-28],[e.x,e.z]],[[t.x,t.z],[16,2],[37,-2],[n.x,n.z]],[[t.x,t.z],[-17,-3],[-37,-10],[i.x,i.z]],[[t.x,t.z],[14,-12],[27,-28],[s.x,s.z]],[[e.x,e.z],[20,-35],[29,-38],[s.x,s.z]]]}distanceToPaths(t,e){let n=1/0;for(const i of this.pathPolylines())for(let s=0;s<i.length-1;s++){const o=i[s],a=i[s+1];n=Math.min(n,ov(t,e,o[0],o[1],a[0],a[1]))}return n}insideClearing(t,e,n=0){for(const i of this.features)if(ue(t,e,i.x,i.z)<i.clearR+n)return!0;return!1}makeGroundTexture(){const n=4.266666666666667,i=document.createElement("canvas");i.width=1024,i.height=1024;const s=i.getContext("2d"),o=w=>(w/240+.5)*1024;s.fillStyle="#16251d",s.fillRect(0,0,1024,1024);const a=se(90210),l=["#112019","#1b2e23","#1e3528","#243a2c","#19271d","#283223","#1a2a25"];for(let w=0;w<360;w++){const b=a()*1024,T=a()*1024,R=35+a()*120,y=s.createRadialGradient(b,T,0,b,T,R),S=l[Math.floor(a()*l.length)];y.addColorStop(0,S),y.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=y,s.fillRect(b-R,T-R,R*2,R*2)}s.globalAlpha=1;const c=(w,b,T)=>{s.globalAlpha=T,s.strokeStyle=b,s.lineWidth=w*n,s.lineCap="round",s.lineJoin="round";for(const R of this.pathPolylines())s.beginPath(),R.forEach(([y,S],A)=>{const L=o(y)+(A>0&&A<R.length-1?Math.sin(y*.3)*7:0),U=o(S)+(A>0&&A<R.length-1?Math.cos(S*.2)*7:0);A===0?s.moveTo(L,U):s.lineTo(L,U)}),s.stroke()};c(6.2,"#242e25",.65),c(4.5,"#3f3d31",.9),c(2.5,"#5a503f",.72);const h=[["camp",14.5,.82],["ranger",11.5,.9],["tower",10.2,.88],["echo",11.5,.88],["bunker",10.4,.92]];for(const[w,b,T]of h){const R=this.featureByKey.get(w),y=o(R.x),S=o(R.z),A=b*n,L=s.createRadialGradient(y,S,0,y,S,A);L.addColorStop(0,`rgba(86,76,59,${T})`),L.addColorStop(.62,`rgba(70,63,49,${T*.82})`),L.addColorStop(.86,`rgba(51,52,41,${T*.45})`),L.addColorStop(1,"rgba(35,44,34,0)"),s.globalAlpha=1,s.fillStyle=L,s.beginPath(),s.arc(y,S,A,0,Math.PI*2),s.fill();for(let U=0;U<90;U++){const N=a()*Math.PI*2,F=Math.pow(a(),.7)*A*.85;s.fillStyle=a()>.5?"rgba(116,103,80,0.22)":"rgba(31,37,30,0.24)",s.beginPath(),s.ellipse(y+Math.cos(N)*F,S+Math.sin(N)*F,2+a()*9,1+a()*4,a()*3,0,Math.PI*2),s.fill()}}for(let w=0;w<7e3;w++){const b=a()*1024,T=a()*1024,R=1+a()*7,y=a();s.fillStyle=y>.62?`rgba(112,128,88,${.035+a()*.05})`:`rgba(5,12,9,${.05+a()*.08})`,s.beginPath(),s.arc(b,T,R,0,Math.PI*2),s.fill()}for(let w=0;w<2400;w++){const b=a()*1024,T=a()*1024;s.strokeStyle=a()>.5?"rgba(88,112,76,0.22)":"rgba(35,58,45,0.3)",s.lineWidth=1,s.beginPath(),s.moveTo(b,T),s.lineTo(b+(a()-.5)*5,T-2-a()*5),s.stroke()}const u=document.createElement("canvas");u.width=2048,u.height=2048;const d=u.getContext("2d");d.imageSmoothingEnabled=!0,d.drawImage(i,0,0,2048,2048);const f=2048/240,v=w=>(w/240+.5)*2048,g=se(4411),m=v(pt.x),p=v(pt.z),x=d.createRadialGradient(m,p,Math.max(0,pt.waterRadius-1)*f,m,p,(pt.clearR+3.2)*f);x.addColorStop(0,"rgba(6,14,13,0.8)"),x.addColorStop(.45,"rgba(15,26,21,0.62)"),x.addColorStop(.78,"rgba(26,38,29,0.28)"),x.addColorStop(1,"rgba(30,42,32,0)"),d.fillStyle=x,d.beginPath(),d.arc(m,p,(pt.clearR+3.4)*f,0,Math.PI*2),d.fill();for(let w=0;w<16e3;w++){const b=g()*2048,T=g()*2048,R=.6+g()*2.6,y=g();d.fillStyle=y>.58?`rgba(126,142,96,${.035+g()*.05})`:`rgba(4,10,8,${.05+g()*.075})`,d.beginPath(),d.arc(b,T,R,0,Math.PI*2),d.fill()}const M=["#8a6636","#74502b","#9a7a45","#5d4a2d","#7d6a3a","#4f5230","#6f4226","#a38752"];for(let w=0;w<3200;w++){const b=g()*2048,T=g()*2048,R=1.4+g()*4.2,y=R*(.35+g()*.35);d.save(),d.translate(b,T),d.rotate(g()*Math.PI),d.globalAlpha=.16+g()*.34,d.fillStyle=M[Math.floor(g()*M.length)],d.beginPath(),d.ellipse(0,0,R,y,0,0,Math.PI*2),d.fill(),R>3&&(d.strokeStyle="rgba(190,168,110,0.35)",d.lineWidth=.6,d.beginPath(),d.moveTo(-R*.85,0),d.lineTo(R*.85,0),d.stroke()),d.restore()}for(let w=0;w<1500;w++){const b=g()*2048,T=g()*2048,R=.8+Math.pow(g(),1.8)*4.5;d.globalAlpha=.35+g()*.4,d.fillStyle=g()>.45?"#7c8582":"#4c5654",d.beginPath(),d.ellipse(b,T,R,R*(.55+g()*.35),g()*Math.PI,0,Math.PI*2),d.fill(),d.globalAlpha=.3,d.fillStyle="#c4cfc8",d.beginPath(),d.ellipse(b-R*.25,T-R*.2,R*.38,R*.22,0,0,Math.PI*2),d.fill()}d.globalAlpha=1;for(let w=0;w<420;w++){const b=g()*2048,T=g()*2048,R=8+g()*34,y=g()*Math.PI*2;d.strokeStyle=g()>.3?"rgba(32,24,16,0.5)":"rgba(92,74,50,0.48)",d.lineWidth=.7+g()*1.8,d.lineCap="round",d.beginPath(),d.moveTo(b,T);const S=b+Math.cos(y)*R*.55+(g()-.5)*6,A=T+Math.sin(y)*R*.55+(g()-.5)*6;d.quadraticCurveTo(S,A,b+Math.cos(y)*R,T+Math.sin(y)*R),d.stroke()}for(let w=0;w<6e3;w++){const b=g()*2048,T=g()*2048,R=2+g()*6,y=(g()-.5)*4;d.strokeStyle=g()>.5?"rgba(104,132,82,0.32)":"rgba(38,64,44,0.42)",d.lineWidth=.7+g()*.5,d.beginPath(),d.moveTo(b,T),d.lineTo(b+y,T-R),d.stroke()}const _=new si(u);return _.colorSpace=Fe,_.anisotropy=8,_}buildTerrain(){const n=new Oe(240,240,150,150);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let o=0;o<i.count;o++){const a=i.getX(o),l=i.getZ(o);i.setY(o,this.terrainHeight(a,l))}n.computeVertexNormals();const s=new ut({map:this.makeGroundTexture(),roughness:1,metalness:.02});fv(s,52),this.terrain=new et(n,s),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildSky(){this.scene.add(this.skyGroup),this.skyMat=new we({side:je,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Rt(133135)},horizonColor:{value:new Rt(928305)}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        varying vec3 vWorld;
        void main() {
          float h = normalize(vWorld).y;
          float t = smoothstep(-0.07, 0.62, h);
          vec3 col = mix(horizonColor, topColor, t);
          // soft band near the horizon
          float glowBand = exp(-pow(max(h + 0.02, 0.0) * 7.0, 2.0));
          col += horizonColor * glowBand * 0.32;
          gl_FragColor = vec4(col, 1.0);
        }
      `});const t=new et(new ke(190,32,18),this.skyMat);t.renderOrder=-20,this.skyGroup.add(t);const e=560,n=se(5519),i=new Float32Array(e*3);for(let o=0;o<e;o++){const a=n()*Math.PI*2,l=.08+Math.pow(n(),.7)*.92,c=Math.sqrt(Math.max(0,1-l*l)),h=168+n()*12;i[o*3]=Math.cos(a)*c*h,i[o*3+1]=l*h,i[o*3+2]=Math.sin(a)*c*h}const s=new Te;s.setAttribute("position",new Le(i,3)),this.starsMat=new sr({color:13821951,size:1.35,map:gs(),transparent:!0,opacity:.72,depthWrite:!1,blending:Xe,fog:!1,sizeAttenuation:!0,toneMapped:!1}),this.stars=new co(s,this.starsMat),this.skyGroup.add(this.stars),this.moon=new et(new ke(3.9,24,18),new Ye({color:14675711,fog:!1,toneMapped:!1})),this.moon.position.set(38,62,-128),this.skyGroup.add(this.moon),this.moonHalo=new lo(new ir({map:gs(),color:10471167,transparent:!0,opacity:.18,blending:Xe,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.moonHalo.scale.set(30,30,1),this.moonHalo.position.copy(this.moon.position),this.skyGroup.add(this.moonHalo),this.hemi=new Qd(6989252,1384730,.4),this.scene.add(this.hemi),this.sun=new rf(10996975,.62),this.sun.position.set(-32,48,-52),this.sun.target.position.set(0,0,0),this.scene.add(this.sun),this.scene.add(this.sun.target),this.ambient=new of(2767436,.13),this.scene.add(this.ambient),this.scene.fog=new yl(266262,.028),this.scene.background=new Rt(266262)}setNightEnvironment(t){const e=ua[Math.min(t-1,ua.length-1)];this.theme=e,this.skyMat.uniforms.topColor.value.setHex(e.skyTop),this.skyMat.uniforms.horizonColor.value.setHex(e.skyHorizon);const n=this.scene.fog;n.color.setHex(e.fog),n.density=this.relayActive?.012:e.fogDensity,this.scene.background.setHex(e.fog),this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.ambient.intensity=e.ambient,this.ambient.color.setHex(2636364),this.moon.material.color.setHex(e.moonColor),this.starsMat.opacity=e.starOpacity,this.moonHalo.material.color.setHex(e.moonColor);for(const i of this.fogWisps)i.sprite.material.color.setHex(e.skyHorizon).lerp(new Rt(10466998),.4)}treeSpotAllowed(t,e,n=-1){const i=Math.hypot(t,e);if(i<17||i>91)return!1;for(const s of this.features)if(ue(t,e,s.x,s.z)<s.clearR+3.5)return!1;if(this.distanceToPaths(t,e)<5)return!1;for(let s=0;s<this.trees.length;s++){if(s===n)continue;const o=this.trees[s];if(ue(t,e,o.x,o.z)<2.7)return!1}for(const s of this.envObstacles)if(ue(t,e,s.x,s.z)<s.r+2.2)return!1;return!0}buildForest(){const t=se(7731),e=470;let n=0;for(;this.trees.length<e&&n<9e3;){n++;let U;t()<.36?U=92+t()*24:U=9+Math.sqrt(t())*102;const N=t()*Math.PI*2,F=Math.cos(N)*U,B=Math.sin(N)*U;if(Math.abs(F)>132||Math.abs(B)>132)continue;let W=!0;for(const ft of this.features)if(ue(F,B,ft.x,ft.z)<ft.clearR+(U>92?-3:1.2)){W=!1;break}if(!W||U<92&&this.distanceToPaths(F,B)<4.4||U>=92&&this.distanceToPaths(F,B)<2.2)continue;const k=t()<.06&&U<88,$=.8+t()*.65,nt=(k?4.6:5.6)+t()*(k?2.2:4.8);this.trees.push({x:F,z:B,ox:F,oz:B,radius:.34*$+.12,height:nt,width:$,rot:t()*Math.PI*2,kind:k?1:0,phase:t()*Math.PI*2})}const i=this.trees.length,s=new Re(.22,.46,1,10,3);bi(s,.035,2.4,71,!0);const o=new ut({color:16777215,roughness:.96});ie(o,"bark"),Cn(o,{amount:.022,heightMin:0,heightMax:.5,frequency:1.15}),this.trunkMesh=new We(s,o,i),this.trunkMesh.castShadow=!0,this.trunkMesh.receiveShadow=!1,this.trunkMesh.instanceMatrix.setUsage(Wl),this.scene.add(this.trunkMesh);const a=new ut({color:16777215,roughness:.96});ie(a,"leaf"),Cn(a,{amount:.05,heightMin:-.5,heightMax:.5,frequency:1.55}),on(a,{color:4169602,strength:.42,power:2.35});const l=vv();for(let U=0;U<5;U++){const N=new We(l,a,i);N.castShadow=!0,N.receiveShadow=!1,N.instanceMatrix.setUsage(Wl),this.foliageMeshes.push(N),this.scene.add(N)}const c=se(991);for(let U=0;U<i;U++){this.trees[U];const N=c();this.treeColor.setHSL(.075+N*.04,.22+c()*.12,.115+c()*.055),this.trunkMesh.setColorAt(U,this.treeColor);for(let F=0;F<5;F++){const B=.355+c()*.06,W=.25+c()*.15,k=.068+F*.016+c()*.032;this.treeColor.setHSL(B,W,k),this.foliageMeshes[F].setColorAt(U,this.treeColor)}this.setTreeInstance(U)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.trunkMesh.instanceColor&&(this.trunkMesh.instanceColor.needsUpdate=!0),this.foliageMeshes.forEach(U=>{U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0)});const h=_v(303),u=new ut({color:16777215,roughness:.95,flatShading:!0});ie(u,"leaf"),Cn(u,{amount:.05,heightMin:.05,heightMax:.95,frequency:1.7}),on(u,{color:5816210,strength:.42,power:2.3});const d=380,f=new We(h,u,d);f.receiveShadow=!0;let v=0,g=0;const m=se(312);for(;v<d&&g<6500;){g++;const U=12+Math.sqrt(m())*88,N=m()*Math.PI*2,F=Math.cos(N)*U,B=Math.sin(N)*U;if(this.insideClearing(F,B,-.5)||this.distanceToPaths(F,B)<2.8)continue;const W=this.terrainHeight(F,B),k=.5+m()*.85;this.dummy.position.set(F,W-.05*k,B),this.dummy.rotation.set(0,m()*6.28,0),this.dummy.scale.set(k*(.95+m()*.5),k*(.8+m()*.35),k*(.95+m()*.5)),this.dummy.updateMatrix(),f.setMatrixAt(v,this.dummy.matrix),this.treeColor.setHSL(.32+m()*.08,.3+m()*.15,.09+m()*.055),f.setColorAt(v,this.treeColor),v++}f.count=v,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f);const p=nu(404,11,.58),x=new ut({color:16777215,roughness:.94,side:_e});ie(x,"leaf"),Cn(x,{amount:.12,heightMin:.02,heightMax:.6,frequency:2}),on(x,{color:4892792,strength:.3,power:2.2});const M=3600,_=new We(p,x,M);_.receiveShadow=!0;let w=0;g=0;const b=se(818);for(;w<M&&g<18e3;){g++;const U=b()<.74?4+Math.sqrt(b())*52:52+Math.sqrt(b())*42,N=b()*Math.PI*2,F=Math.cos(N)*U,B=Math.sin(N)*U;if(this.insideClearing(F,B,-4.5)&&b()<.78||this.distanceToPaths(F,B)<1.7&&b()<.85)continue;const W=this.terrainHeight(F,B),k=.56+b()*.56;this.dummy.position.set(F,W-.01,B),this.dummy.rotation.set(0,b()*6.28,0),this.dummy.scale.set(k*(.95+b()*.3),k*(.8+b()*.5),k*(.95+b()*.3)),this.dummy.updateMatrix(),_.setMatrixAt(w,this.dummy.matrix),this.treeColor.setHSL(.29+b()*.085,.3+b()*.15,.1+b()*.065),_.setColorAt(w,this.treeColor),w++}_.count=w,_.instanceColor&&(_.instanceColor.needsUpdate=!0),this.scene.add(_);const T=new mi(.6,0),R=new ut({color:16777215,roughness:.95,flatShading:!0});ie(R,"rock");const y=48,S=new We(T,R,y);S.castShadow=!0,S.receiveShadow=!0;let A=0;g=0;const L=se(2323);for(;A<y&&g<1300;){g++;const U=14+Math.sqrt(L())*74,N=L()*Math.PI*2,F=Math.cos(N)*U,B=Math.sin(N)*U;if(this.insideClearing(F,B,0)||this.distanceToPaths(F,B)<3)continue;const W=.5+L()*1.6;this.dummy.position.set(F,this.terrainHeight(F,B)+W*.18,B),this.dummy.rotation.set(L()*2,L()*6.28,L()*2),this.dummy.scale.set(W,W*(.45+L()*.4),W*(.7+L()*.5)),this.dummy.updateMatrix(),S.setMatrixAt(A,this.dummy.matrix);const k=.17+L()*.1;this.treeColor.setRGB(k*.92,k*1.02,k*1.05),S.setColorAt(A,this.treeColor),A++}S.count=A,this.scene.add(S)}setTreeInstance(t){const e=this.trees[t],n=this.terrainHeight(e.x,e.z);this.dummy.rotation.set(0,e.rot,0),this.dummy.position.set(e.x,n+e.height/2,e.z),this.dummy.scale.set(e.width,e.height,e.width),this.dummy.updateMatrix(),this.trunkMesh.setMatrixAt(t,this.dummy.matrix);const i=[{cy:.46,h:.36,r:2.36},{cy:.58,h:.33,r:2.02},{cy:.7,h:.3,r:1.65},{cy:.81,h:.27,r:1.28},{cy:.91,h:.23,r:.9}];for(let s=0;s<5;s++){const o=i[s];e.kind===1?(this.dummy.position.set(e.x,-100,e.z),this.dummy.scale.set(1e-4,1e-4,1e-4)):(this.dummy.position.set(e.x,n+e.height*o.cy,e.z),this.dummy.rotation.set(0,e.rot+s*.5,0),this.dummy.scale.set(o.r*e.width,e.height*o.h,o.r*e.width)),this.dummy.updateMatrix(),this.foliageMeshes[s].setMatrixAt(t,this.dummy.matrix)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.foliageMeshes.forEach(s=>s.instanceMatrix.needsUpdate=!0)}shiftTrees(t){if(t<2)return 0;const e=se(t*811+53),n=[];for(let o=0;o<this.trees.length;o++){const a=this.trees[o],l=Math.hypot(a.x,a.z);l>20&&l<88&&n.push(o)}for(let o=n.length-1;o>0;o--){const a=Math.floor(e()*(o+1));[n[o],n[a]]=[n[a],n[o]]}const i=Math.min(26,8+t*4);let s=0;for(const o of n){if(s>=i)break;const a=this.trees[o],l=e()*Math.PI*2,c=2.4+e()*4.2,h=a.x+Math.cos(l)*c,u=a.z+Math.sin(l)*c;if(!this.treeSpotAllowed(h,u,o))continue;let d=!1;for(const f of this.nodes)if(f.active&&ue(h,u,f.x,f.z)<2.4){d=!0;break}d||(a.x=h,a.z=u,this.setTreeInstance(o),s++)}return s}buildLandmarks(){const t=this.featureHeight("ranger"),e=this.featureHeight("tower"),n=this.featureHeight("echo"),i=this.featureHeight("bunker"),s=Li;this.ranger=jv(this.scene,s.ranger.x,t,s.ranger.z),this.tower=Jv(this.scene,s.tower.x,e,s.tower.z),this.echo=Qv(this.scene,s.echo.x,n,s.echo.z),this.bunker=t1(this.scene,s.bunker.x,i,s.bunker.z),this.relay=e1(this.scene),this.notePositions.ranger_note=this.ranger.notePos.clone(),this.notePositions.tower_tape=this.tower.notePos.clone(),this.notePositions.echo_note=this.echo.notePos.clone();for(const o of this.ranger.colliders)this.staticColliders.push({box:o,active:()=>this.ranger.group.visible});for(const o of this.tower.colliders)this.staticColliders.push({box:o,active:()=>this.tower.group.visible});for(const o of this.echo.colliders)this.staticColliders.push({box:o,active:()=>this.echo.group.visible});for(const o of this.bunker.colliders)this.staticColliders.push({box:o,active:()=>this.bunker.group.visible});for(const o of this.relay.colliders)this.staticColliders.push({box:o,active:()=>this.relayActive})}buildCores(){const t=["alpha","beta","gamma"],e={alpha:this.ranger.corePos.clone(),beta:this.tower.corePos.clone(),gamma:this.echo.corePos.clone()},n=new ut({color:16766619,emissive:16747060,emissiveIntensity:2.9,roughness:.16,metalness:.22,transparent:!0,opacity:.96}),i=new Ye({color:16774102,toneMapped:!1}),s=new ut({color:12572889,emissive:5425112,emissiveIntensity:1.8,roughness:.3,metalness:.6}),o={};for(const a of t){const l=e[a],c=new Me;c.position.copy(l),c.visible=!1,this.scene.add(c);const h=new et(new Mi(.29,0),n);h.scale.y=1.55,c.add(h);const u=new et(new Mi(.13,0),i);u.scale.y=1.5,c.add(u);const d=new et(new In(.48,.026,6,30),s);d.rotation.x=1.1,c.add(d);const f=new et(new In(.62,.018,6,32),s);f.rotation.x=-.6,f.rotation.y=.8,c.add(f);const v=Zn(16756062,.55,3.4);c.add(v);const g=new Ie(16752715,46,12,1.75);c.add(g),o[a]={id:a,group:c,base:l,crystal:h,rings:[d,f],light:g,halo:v}}this.cores=o}setCoreVisible(t,e){this.cores[t].group.visible=e}getNotePosition(t){return this.notePositions[t]}setRelayActive(t){this.relayActive=t,this.relay.group.visible=t,this.bunker.group.visible=!t&&this.currentNight>=3;const e=this.scene.fog;e.density=t?.011:this.theme.fogDensity,this.hemi.intensity=t?.06:this.theme.hemiIntensity,this.sun.intensity=t?.08:this.theme.sunIntensity,this.ambient.intensity=t?.04:this.theme.ambient,this.moon.visible=!t,this.moonHalo.visible=!t,this.stars.visible=!t,this.coreSocketsOn=t?3:0,this.refreshRelaySockets()}refreshRelaySockets(){this.relay.sockets.forEach((t,e)=>{const n=t;n.material=e<this.coreSocketsOn?this.relay.socketOnMat:fe.glowSoft})}addStartDecor(){const t=new Me;this.scene.add(t);const e=0,n=-2.4,i=this.terrainHeight(e,n);for(let f=0;f<8;f++){const v=f/8*Math.PI*2,g=new et(new mi(.2+f%2*.05,0),fe.stone);g.position.set(e+Math.cos(v)*.64,i+.12,n+Math.sin(v)*.64),g.rotation.set(f,f*1.7,f*.3),g.castShadow=!0,t.add(g)}const s=new et(new Re(.46,.52,.05,12),fe.stoneDark);s.position.set(e,i+.04,n),t.add(s);const o=new et(new Ve(.9,.7,.7),fe.woodDark),a=this.terrainHeight(2.5,3.1);o.position.set(2.5,a+.35,3.1),o.rotation.y=.4,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new et(new Ve(.98,.08,.78),fe.wood);l.position.set(2.5,a+.72,3.1),l.rotation.y=.4,t.add(l);const c=new et(new Oe(1.4,1),new ut({color:4083525,roughness:1,side:_e}));c.rotation.x=-Math.PI/2,c.rotation.z=.5,c.position.set(-2,this.terrainHeight(-2,3.7)+.04,3.7),t.add(c);const h=this.terrainHeight(-4,-6.2),u=new et(new Re(.06,.08,1.8,6),fe.woodDark);u.position.set(-4,h+.85,-6.2),u.rotation.z=.14,u.castShadow=!0,t.add(u);const d=new et(new Ve(1.1,.34,.07),fe.wood);d.position.set(-3.65,h+1.5,-6.2),d.rotation.z=-.16,d.rotation.y=.3,t.add(d)}resourceColors={wood:14727040,stone:12641008,fiber:11005354,ember:16756822,ration:16769418};nodeVisual(t){const e=new Me;if(t==="wood"){const n=new Re(.08,.09,.95,6),i=new ut({color:6046513,roughness:.95}),s=new ut({color:4600357,roughness:.95}),o=new et(n,i);o.rotation.set(Math.PI/2,0,.5),o.position.set(0,.1,0);const a=new et(n,s);a.rotation.set(0,.6,Math.PI/2),a.position.set(.05,.2,.05);const l=new et(n,i);l.scale.set(.85,.85,.85),l.rotation.set(1.2,.2,Math.PI/2),l.position.set(-.03,.28,-.02),[o,a,l].forEach(h=>{h.castShadow=!0,h.receiveShadow=!0,e.add(h)});const c=new ut({color:8623469,roughness:1,side:_e});for(let h=0;h<2;h++){const u=new et(new or(.16,5),c);u.rotation.x=-Math.PI/2+.4,u.position.set(.35-h*.5,.18,.25+h*.1),e.add(u)}}else if(t==="stone"){const n=new ut({color:8029320,roughness:.95,flatShading:!0}),i=new ut({color:5594723,roughness:.95,flatShading:!0});[[.28,.22,.24,.2],[-.22,.16,.2,-.03],[.02,.46,.16,.18],[.3,.1,-.25,.1]].forEach(([o,a,l,c],h)=>{const u=new et(new mi(c+.08,0),h%2?i:n);u.position.set(o,a,l),u.rotation.set(h*.9,h*1.4,h*.6),u.castShadow=!0,e.add(u)})}else if(t==="fiber"){const n=new ut({color:11128729,emissive:4022864,emissiveIntensity:.55,roughness:.85});for(let s=0;s<7;s++){const o=s/7*Math.PI*2+.3,a=.22+s%3*.12,l=new et(new gn(.05,.62+s%2*.2,4),n);l.position.set(Math.cos(o)*.2,.28,Math.sin(o)*.2),l.rotation.set(Math.sin(o)*a,o,-Math.cos(o)*a),l.castShadow=!0,e.add(l)}const i=new et(new ke(.09,6,5),fe.paper);i.position.set(.04,.58,.02),e.add(i)}else if(t==="ember"){const n=new ut({color:14075301,emissive:7232576,emissiveIntensity:.35,roughness:.85}),i=new ut({color:16761709,emissive:16747574,emissiveIntensity:2.3,roughness:.5});[[0,.3,0,.2,.5],[.24,.2,.1,.14,.34],[-.2,.2,-.1,.15,.36],[.04,.16,-.24,.11,.28]].forEach(([a,l,c,h,u],d)=>{const f=new et(new Re(.04,.055,u,6),n);f.position.set(a,l,c),f.rotation.z=(d-1.5)*.08,e.add(f);const v=new et(new ke(h,10,6,0,Math.PI*2,0,Math.PI/2),i);v.position.set(a+(d-1.5)*.02,l+u/2-.02,c),v.scale.y=.72,e.add(v)});const o=Zn(16752456,.34,1.7);o.position.set(0,.42,0),e.add(o)}else if(t==="ration"){const n=new ut({color:3819325,roughness:.8,metalness:.2}),i=new et(new Ve(.78,.48,.58),n);i.position.y=.25,i.castShadow=!0,e.add(i);const s=new et(new Ve(.84,.08,.64),new ut({color:5991e3,roughness:.8}));s.position.y=.52,e.add(s);const o=new et(new Ve(.3,.06,.04),fe.cyan);o.position.set(0,.4,.31),e.add(o);const a=new et(new Ve(.3,.06,.04),fe.glow);a.position.set(0,.26,.31),e.add(a);const l=Zn(16767116,.26,1.5);l.position.y=.45,e.add(l)}return e}addNode(t,e,n,i,s,o){if(Math.hypot(e,n)>Yr-4||this.nodes.some(g=>ue(g.x,g.z,e,n)<1.75))return null;for(const g of this.trees)if(ue(g.x,g.z,e,n)<g.radius+1.25)return null;for(const g of this.features)if(g.key!=="camp"&&ue(e,n,g.x,g.z)<g.clearR-3.2)return null;const a=this.terrainHeight(e,n),l=this.nodeVisual(t);l.position.set(e,a,n);const c=this.nodes.length;l.rotation.y=c*1.37%(Math.PI*2);const h=this.resourceColors[t],u=new Ye({color:h,transparent:!0,opacity:0,blending:Xe,depthWrite:!1,toneMapped:!1}),d=new et(new Re(.045,.02,5.5,6,1,!0),u);d.position.y=2.75,d.visible=!1,l.add(d);const f=Zn(13629439,0,2.3);f.material.depthTest=!1,f.position.set(0,.45,0),l.add(f),this.scene.add(l);const v={id:c,type:t,x:e,z:n,amount:i,group:l,beam:d,beamMat:u,focus:f,active:!0,pulseUntil:-1,phase:c*1.71%6.28,procedural:s,movable:o};return this.nodes.push(v),v}buildResources(){const t=[["wood",2.9,-4.4,3],["wood",-4.2,-3.6,3],["wood",3.4,1.1,3],["stone",-4.6,2.4,2],["stone",4.8,4,2],["fiber",2.3,5.1,2],["fiber",-3.3,5.4,2],["ember",-5.7,-1.4,1],["ember",5.6,-2.2,1]];for(const[s,o,a,l]of t){const c=this.addNode(s,o,a,l,!1,!1);c&&(c.movable=!1)}const e=se(60417),n=[{type:"wood",count:20,minR:8,maxR:58},{type:"stone",count:15,minR:9,maxR:62},{type:"fiber",count:15,minR:8,maxR:58},{type:"ember",count:17,minR:10,maxR:68}];for(const s of n){let o=0,a=0;for(;o<s.count&&a<500;){a++;const l=s.minR+Math.sqrt(e())*(s.maxR-s.minR),c=e()*Math.PI*2,h=Math.cos(c)*l,u=Math.sin(c)*l,d=this.nodes.length;this.addNode(s.type,h,u,nv[s.type],!0,!0)&&this.nodes.length>d&&o++}}const i=[["fiber",11.5,-39.5,2],["ember",4.2,-37.6,1],["wood",15.6,-38.2,3],["stone",49.5,-14,2],["fiber",50.5,-4,2],["ember",49,-5,1],["wood",-48,-12,3],["ember",-47,-22.8,1],["fiber",-49.2,-24,2],["wood",30.5,-34,3],["stone",42,-33.5,2]];for(const[s,o,a,l]of i){const c=this.addNode(s,o,a,l,!1,!1);c&&(c.movable=!1)}this.addNode("ration",11.7,-42.2,2,!1,!1),this.addNode("ration",50.2,-12,2,!1,!1),this.addNode("ration",-52.9,-14.8,2,!1,!1)}scatterNodes(t){if(t<2)return;const e=se(t*313+7);for(const n of this.nodes)if(!(!n.movable||n.type!=="ember"&&n.type!=="fiber"||n.id%3!==0))for(let i=0;i<8;i++){const s=9+Math.sqrt(e())*56,o=e()*Math.PI*2,a=Math.cos(o)*s,l=Math.sin(o)*s;if(!this.insideClearing(a,l,-1)&&!this.trees.some(c=>ue(c.x,c.z,a,l)<c.radius+1.8)&&!this.nodes.some(c=>c!==n&&ue(c.x,c.z,a,l)<2)){n.x=a,n.z=l,n.group.position.set(a,this.terrainHeight(a,l),l);break}}}collectNode(t){t.active=!1,t.pulseUntil=-1,t.group.visible=!1,this.focusedNode===t&&(this.focusedNode=null,t.focus.material.opacity=0)}resetResources(){this.setFocusedNode(null);for(const t of this.nodes)t.active=!0,t.group.visible=!0,t.pulseUntil=-1,t.beam.visible=!1,t.beamMat.opacity=0,t.focus.material.opacity=0}setFocusedNode(t){this.focusedNode!==t&&(this.focusedNode&&(this.focusedNode.focus.material.opacity=0),this.focusedNode=t,t&&t.active&&(t.focus.material.opacity=.55))}triggerPulse(t,e,n){const i=36+e;this.pulseStarted=n,this.pulseRadius=i,this.pulseWave.visible=!0,this.pulseWave.position.set(t.x,this.terrainHeight(t.x,t.z)+.16,t.z);let s=0;for(const a of this.nodes){if(!a.active)continue;ue(t.x,t.z,a.x,a.z)<=i&&(a.pulseUntil=n+9,a.beam.visible=!0,s++)}const o=this.repelHollows(t,Math.min(i,26),n);return{revealed:s,repelled:o,radius:i}}footprintHalf(t,e){const n=Kc(t);return Math.abs(Math.sin(e))>.7?{hw:n.d/2,hd:n.w/2}:{hw:n.w/2,hd:n.d/2}}placementY(t,e,n){const i=this.terrainHeight(e,n);if(t==="wall"||t==="door"){const s=this.placedBuilds.some(o=>o.data.type==="floor"&&Math.abs(o.data.x-e)<=2.1&&Math.abs(o.data.z-n)<=2.1);return i+(s?.16:0)}if(t==="roof"){const s=this.placedBuilds.some(o=>o.data.type==="floor"&&Math.abs(o.data.x-e)<=2.1&&Math.abs(o.data.z-n)<=2.1);return i+(s?2.88:2.72)}return i}canPlaceAt(t,e,n,i,s,o){if(this.relayActive)return"Cannot build down here.";if(Math.hypot(e,n)>Yr-5)return"The forest will not hold it.";if(ue(e,n,s,o)<1.5)return"Step back to place it.";const{hw:a,hd:l}=this.footprintHalf(t,i),c=t==="roof"||t==="floor"?0:.18;for(const u of this.features){if(u.key==="camp")continue;if(ue(e,n,u.x,u.z)<9.2)return"The landmark memory is too strong here."}const h=[{x:2.5,z:3.1,r:.95},{x:0,z:-2.4,r:1.05},{x:-4,z:-6.2,r:.65}];for(const u of h)if(ue(e,n,u.x,u.z)<u.r+Math.max(a,l)*.85)return"The old campsite clutter is in the way.";for(const u of this.trees){const d=Math.abs(e-u.x),f=Math.abs(n-u.z);if(d<a+u.radius+.15&&f<l+u.radius+.15)return"A tree is in the way."}for(const u of this.envObstacles){const d=u.r+Math.max(a,l)*.85+c;if(Math.hypot(e-u.x,n-u.z)<d)return"A rock or ancient root is in the way."}for(const u of this.staticColliders){if(!u.active())continue;const d=u.box;if(e+a+c>d.minX&&e-a-c<d.maxX&&n+l+c>d.minZ&&n-l-c<d.maxZ)return"Something is already here."}for(const u of this.placedBuilds)if(ue(e,n,u.data.x,u.data.z)<(t==="wall"||t==="door"||t==="roof"?1.15:1.2))return"Too close to another structure.";return null}setGhost(t){this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.ghostType=t,t&&(this.ghost=la(t,"ghost"),this.ghost.visible=!0,this.scene.add(this.ghost))}positionGhost(t,e,n,i){this.ghost&&(this.ghost.position.set(t,e,n),this.ghost.rotation.y=i)}setGhostValid(t){this.ghost&&Bv(this.ghost,t)}clearBuilds(){for(const t of this.placedBuilds)this.scene.remove(t.group);this.placedBuilds.length=0,this.fires.length=0,this.ghost=null,this.focusedNode=null}addBuild(t){const e=la(t.type,"real");e.position.set(t.x,t.y,t.z),e.rotation.y=t.ry,this.scene.add(e);const n={data:t,group:e};this.placedBuilds.push(n);const i=(t.x*.37+t.z*.21+this.placedBuilds.length)%6.28;if(t.type==="campfire"){const s=new Ie(16751173,22,15,1.8);s.position.set(0,.95,0),e.add(s),n.light=s,n.fire={kind:"campfire",group:e,light:s,baseIntensity:22,safeRadius:9.2,warmRadius:8.6,strength:1,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="lantern"){const s=new Ie(16754775,14,9,1.85);s.position.set(.66,1.77,0),e.add(s);const o=Zn(16755550,.38,1.6);o.position.set(.66,1.77,0),e.add(o),n.light=s,n.fire={kind:"lantern",group:e,light:s,baseIntensity:14,safeRadius:0,warmRadius:5,strength:.4,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="ward"){const s=new Ie(5692658,24,14,1.75);s.position.set(0,2,0),e.add(s);const o=Zn(6284277,.26,3.2);o.position.set(0,2,0),e.add(o),n.light=s,n.fire={kind:"ward",group:e,light:s,baseIntensity:24,safeRadius:14,warmRadius:0,strength:.55,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="beacon"){const s=new Ie(5692658,18,11,1.8);s.position.set(0,3.2,0),e.add(s);const o=Zn(6546933,.32,2);o.position.set(0,3.25,0),e.add(o),n.light=s,n.fire={kind:"beacon",group:e,light:s,baseIntensity:18,safeRadius:0,warmRadius:0,strength:.2,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}if(Kc(t.type).blocking){const{hw:s,hd:o}=this.footprintHalf(t.type,t.ry);n.collider={minX:t.x-s,maxX:t.x+s,minZ:t.z-o,maxZ:t.z+o}}return n}addEnvObstacle(t,e,n){this.envObstacles.push({x:t,z:e,r:n})}isEnvSpotFree(t,e,n,i=!1){if(Math.hypot(t,e)>Yr-6||this.distanceToPaths(t,e)<n+(i?1.5:2.2))return!1;for(const s of this.features)if(!(i&&s.key==="pond")&&ue(t,e,s.x,s.z)<s.clearR+n*.6+.4)return!1;for(const s of this.trees)if(ue(t,e,s.x,s.z)<s.radius+n+1)return!1;for(const s of this.envObstacles)if(ue(t,e,s.x,s.z)<s.r+n+.55)return!1;for(const s of this.staticColliders){if(!s.active())continue;const o=s.box;if(t>o.minX-n-1&&t<o.maxX+n+1&&e>o.minZ-n-1&&e<o.maxZ+n+1)return!1}for(const s of this.placedBuilds)if(ue(t,e,s.data.x,s.data.z)<n+2)return!1;for(const s of this.nodes)if(s.active&&ue(t,e,s.x,s.z)<n+1.6)return!1;return!0}getPondFloorY(){return this.pondFloorY}getFires(){return this.fires}isFlashlightOn(){return this.flashlightOn}getSafeStatus(t,e,n){if(n)return{safe:!0,safeRadius:99,fireLevel:.5,nearFire:!0};let i=!1,s=0,o=0,a=!1;for(const l of this.fires){const c=ue(t,e,l.x,l.z);if(l.safeRadius>0&&c<=l.safeRadius&&(i=!0,s=Math.max(s,l.safeRadius)),l.warmRadius>0&&c<l.warmRadius){l.kind==="campfire"&&(a=!0);const h=Ot((1-c/l.warmRadius)*l.strength,0,1);o=Math.max(o,h)}}return{safe:i,safeRadius:s,fireLevel:o,nearFire:a}}pushOutBox(t,e,n,i){if(t>i.minX-n&&t<i.maxX+n&&e>i.minZ-n&&e<i.maxZ+n){const s=t-(i.minX-n),o=i.maxX+n-t,a=e-(i.minZ-n),l=i.maxZ+n-e,c=Math.min(s,o,a,l);return c===s?t=i.minX-n:c===o?t=i.maxX+n:c===a?e=i.minZ-n:e=i.maxZ+n,{x:t,z:e,hit:!0}}return{x:t,z:e,hit:!1}}resolveMovement(t,e,n,i,s,o){let a=n,l=i;if(o){a=Ot(a,fi.minX,fi.maxX),l=Ot(l,fi.minZ,fi.maxZ);for(let u=0;u<2;u++){for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}a=Ot(a,fi.minX,fi.maxX),l=Ot(l,fi.minZ,fi.maxZ)}return{x:a,z:l}}const c=Yr-.65;let h=Math.hypot(a,l);h>c&&(a=a/h*c,l=l/h*c);for(let u=0;u<2;u++){for(const d of this.trees){const f=a-d.x,v=l-d.z,g=d.radius+s,m=f*f+v*v;if(m<g*g){const p=Math.sqrt(m)||.001;a=d.x+f/p*g,l=d.z+v/p*g}}for(const d of this.envObstacles){const f=a-d.x,v=l-d.z,g=d.r+s,m=f*f+v*v;if(m<g*g){const p=Math.sqrt(m)||.001;a=d.x+f/p*g,l=d.z+v/p*g}}for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}for(const d of this.placedBuilds){if(!d.collider)continue;const f=this.pushOutBox(a,l,s,d.collider);a=f.x,l=f.z}h=Math.hypot(a,l),h>c&&(a=a/h*c,l=l/h*c)}return{x:a,z:l}}attachFlashlight(t){t.parent||this.scene.add(t);const e=new Me;t.add(e),this.flashlightRig=e;const n=new ef(13953279,26,44,.58,.78,1);n.position.set(.18,-.16,.02),n.target.position.set(.02,-.03,-12),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=.4,n.shadow.camera.far=48,n.shadow.bias=-8e-4,n.shadow.normalBias=.035,n.shadow.camera.updateProjectionMatrix(),e.add(n),e.add(n.target),this.flashlightLight=n,e.traverse(i=>{i.visible=!1})}setFlashlight(t,e,n){this.flashlightActive=t,this.flashlightOn=e,this.flashlightRig&&(this.flashlightRig.visible=t,this.flashlightLight&&(this.flashlightLight.visible=t&&e))}makeHollowMesh(){const t=new Me,e=new et(new gn(.5,2.35,7),this.hollowMat);e.position.y=1.18,e.castShadow=!0,t.add(e);const n=new et(new ke(.34,8,7),this.hollowMat);n.scale.set(1.2,.62,.8),n.position.y=2.25,t.add(n);const i=new et(new ke(.25,10,8),this.hollowMat);i.scale.set(.85,1.22,.92),i.position.set(0,2.62,.03),t.add(i);for(const a of[-1,1]){const l=new et(new Re(.035,.075,1.7,5),this.hollowMat);l.position.set(a*.52,1.55,.05),l.rotation.z=a*.16,l.rotation.x=.1,t.add(l);const c=new et(new gn(.06,.35,4),this.hollowMat);c.position.set(a*.66,.68,.14),c.rotation.x=Math.PI,t.add(c)}const s=this.hollowMat,o=[[-.12,2.82,0,-.42,3.55,0,.018,0,-.35],[.12,2.82,0,.42,3.55,0,.018,0,.35],[-.3,3.32,0,-.62,3.72,.05,.014,.1,-.5],[.3,3.32,0,.62,3.72,.05,.014,.1,.5],[-.38,3.5,0,-.3,3.9,-.05,.012,-.2,.12],[.38,3.5,0,.3,3.9,-.05,.012,-.2,-.12]];for(const a of o){const l=Math.hypot(a[3]-a[0],a[4]-a[1],a[5]-a[2]),c=new et(new Re(a[6],a[6]*1.5,l,4),s);c.position.set((a[0]+a[3])/2,(a[1]+a[4])/2,(a[2]+a[5])/2),c.rotation.z=a[8],c.rotation.x=a[7],t.add(c)}for(const a of[-1,1]){const l=new et(new ke(.055,8,6),this.hollowEyeMat);l.position.set(a*.095,2.66,.24),t.add(l);const c=Zn(16756062,.65,.62);c.position.set(a*.095,2.66,.27),t.add(c)}return t}spawnHollows(t){for(const i of this.hollows)this.scene.remove(i.group);this.hollows=[];const e=Math.min(5,t+1),n=se(t*919+11);for(let i=0;i<e;i++){const s=this.makeHollowMesh(),o=n()*Math.PI*2,a=34+n()*16,l=Math.cos(o)*a,c=Math.sin(o)*a;s.position.set(l,this.terrainHeight(l,c),c),s.visible=!1,this.scene.add(s),this.hollows.push({group:s,phase:n()*6.28,stun:0,exposure:0,cooldown:0,orbitDir:i%2===0?1:-1,speed:1.65+t*.12+n()*.2})}}repelHollows(t,e,n){let i=0;for(const s of this.hollows){const o=s.group.position.x-t.x,a=s.group.position.z-t.z,l=Math.hypot(o,a);if(l<e){const c=l>.001?o/l:1,h=l>.001?a/l:0,u=28;s.group.position.x=Ot(t.x+c*u,-88,88),s.group.position.z=Ot(t.z+h*u,-88,88),s.stun=Math.max(s.stun,7.5),s.exposure=0,i++}}return i}updateHollows(t,e,n,i,s,o,a,l){if(a){for(const v of this.hollows)v.group.visible=!1;return{danger:0,damage:0,repelled:0,nearest:999}}let c=0,h=0,u=0,d=999;const f=27+l*2.2;for(const v of this.hollows){v.group.visible=!0;const g=v.group;let m=g.position.x,p=g.position.z;const x=n.x-m,M=n.z-p,_=Math.hypot(x,M)||.001;d=Math.min(d,_),v.cooldown>0&&(v.cooldown-=t),v.stun>0&&(v.stun-=t);const w=x/_,b=M/_;let R=Math.atan2(w,b)-g.rotation.y;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;g.rotation.y+=R*Math.min(1,t*3.2),s&&v.stun<=0&&_<25?new P(m,g.position.y+1.9,p).sub(n.clone()).normalize().dot(i)>.955?(v.exposure+=t*(1.15-_/50),v.exposure>1.25&&(v.exposure=0,v.stun=11,g.position.x=Ot(m-w*18,-88,88),g.position.z=Ot(p-b*18,-88,88),u++)):v.exposure=Math.max(0,v.exposure-t*.9):v.exposure=Math.max(0,v.exposure-t);const y=v.exposure>.05?.28:1;if(v.stun>0)m-=w*3.3*t,p-=b*3.3*t,c=Math.max(c,0);else if(o.safe){const A=Math.max(o.safeRadius+10,22);if(_<A){const L=Math.min(A-_,4.5*t+.4*t*(A-_));m-=w*L*2.4,p-=b*L*2.4}else{const L=v.orbitDir;m+=-b*L*.55*t,p+=w*L*.55*t}}else if(_<f){const A=v.speed*(_<8?1.22:1)*y*t;m+=w*A,p+=b*A;const L=Ot(1-(_-2.8)/15,0,1);if(c=Math.max(c,L),_<1.5&&v.cooldown<=0){h+=17,v.cooldown=7.5,c=1;const U=Math.random()*Math.PI*2;m=Ot(n.x+Math.cos(U)*27,-88,88),p=Ot(n.z+Math.sin(U)*27,-88,88),v.stun=2.5}}else{const A=v.orbitDir;m+=-b*A*.5*t,p+=w*A*.5*t,m+=w*.35*t,p+=b*.35*t}if(o.safe){const A=m-n.x,L=p-n.z,U=Math.hypot(A,L)||.001,N=o.safeRadius+6;U<N&&(m=n.x+A/U*N,p=n.z+L/U*N)}const S=Math.hypot(m,p);S>90&&(m=m/S*90,p=p/S*90),g.position.x=m,g.position.z=p,g.position.y=this.terrainHeight(m,p)+.07+Math.sin(e*1.7+v.phase)*.07,g.rotation.z=Math.sin(e*.8+v.phase)*.035}return{danger:c,damage:h,repelled:u,nearest:d}}clearGroup(t){for(;t.children.length>0;)t.children.pop().traverse(n=>{const i=n;i.isMesh&&i.geometry&&i.geometry.dispose()})}rebuildEchoCamp(t,e){this.clearGroup(this.echoGroup);const n=e.builds;if(n.length===0||t<2)return 0;const i=se(t*431+71),s=n.reduce((c,h)=>(c.x+=h.x,c.z+=h.z,c),{x:0,z:0});s.x/=n.length,s.z/=n.length;const o=Math.hypot(s.x,s.z);o>66&&(s.x*=66/o,s.z*=66/o);const a=Math.min(12,n.length*(t-1));let l=0;for(let c=0;c<a;c++){const u=n[(c*5+t)%n.length].type;let d=null;for(let v=0;v<6;v++){const g=c/a*Math.PI*2+t*.83+v*.61+(i()-.5)*.22,m=13.5+c%3*3.1+i()*1.2,p=s.x+Math.cos(g)*m,x=s.z+Math.sin(g)*m;if(!(Math.hypot(p,x)>86)&&!this.insideClearing(p,x,-.5)&&!n.some(M=>ue(M.x,M.z,p,x)<4.2)&&!this.trees.some(M=>ue(M.x,M.z,p,x)<2)){d={x:p,z:x};break}}if(!d)continue;const f=la(u,"echo");f.position.set(d.x,this.placementY(u,d.x,d.z)+(u==="roof"?.5:0),d.z),f.rotation.y=Math.floor(i()*4)*Math.PI/2+(i()-.5)*.24,f.rotation.z=(i()-.5)*.045,f.scale.setScalar(1),this.echoGroup.add(f),l++}return l}rebuildTrailStones(t,e){if(this.clearGroup(this.trailGroup),t<2)return 0;const n=Object.entries(e.pathMemory).filter(([,c])=>c>=4).sort((c,h)=>h[1]-c[1]);if(n.length===0)return 0;const i=Math.min(8,1+t*2),s=se(t*733+19),o=new ut({color:2436661,emissive:867666,emissiveIntensity:.55,roughness:.8,flatShading:!0});let a=0;const l=new Set;for(const[c]of n){if(a>=i)break;const h=c.split(","),u=Number(h[0]),d=Number(h[1]);if(!Number.isFinite(u)||!Number.isFinite(d))continue;const f=u*4+2+(s()-.5)*1.2,v=d*4+2+(s()-.5)*1.2,g=ue(f,v,0,0);if(g<7||g>84||this.insideClearing(f,v,1)||this.distanceToPaths(f,v)>5.5||l.has(`${u},${d}`))continue;l.add(`${u},${d}`);const m=new Me,p=this.terrainHeight(f,v);m.position.set(f,p,v),m.rotation.y=s()*Math.PI*2;const x=new et(new mi(.42,0),o);x.scale.set(.85,3,.7),x.position.y=1.16,x.rotation.set((s()-.5)*.3,0,(s()-.5)*.32),x.castShadow=!0,m.add(x);const M=new et(new Ve(.055,1.35,.05),pi);M.position.set(0,1.3,.3),M.rotation.set(0,0,(s()-.5)*.2),m.add(M);const _=new et(new In(.15,.024,6,18),pi);_.position.set(0,1.72,.33),m.add(_);const w=Zn(6283762,.26,1.9);w.position.set(0,1.5,.2),m.add(w),this.trailGroup.add(m),a++}return a}applyNight(t,e){this.currentNight=t,this.setNightEnvironment(t),this.tower.group.visible=t>=2,this.echo.group.visible=t>=3,this.bunker.group.visible=t>=3&&!this.relayActive,this.setCoreVisible("alpha",!e.cores.alpha),this.setCoreVisible("beta",t>=2&&!e.cores.beta),this.setCoreVisible("gamma",t>=3&&!e.cores.gamma),this.scatterNodes(t);const n=this.shiftTrees(t),i=this.rebuildEchoCamp(t,e),s=this.rebuildTrailStones(t,e),o=e.cores.alpha&&e.cores.beta&&e.cores.gamma;this.setBunkerUnlocked(o);const a=[];return t===2&&a.push("Relay Tower 07 has risen in the east."),t===3&&(a.push("The Echo Cabin now stands in the west."),a.push("The Relay bunker has surfaced in the north-east.")),t>=2?(n>0&&a.push(`${n} trees pulled up their roots and moved.`),i>0?a.push(`${i} structure${i===1?"":"s"} copied from your camp.`):e.builds.length===0&&a.push("It had nothing of yours to copy. Yet."),s>0?a.push(`${s} standing stones grew along the trail you use most.`):a.push("It watched where you walked, and remembered.")):a.push("Resources have returned to the clearing."),{lines:a,echoCount:i,movedTrees:n,pathStones:s}}setBunkerUnlocked(t){this.bunkerUnlocked=t;const e=this.bunker;t?(e.keypadMat.color.setHex(11991551),e.keypadMat.emissive.setHex(4708848),e.keypadMat.emissiveIntensity=2.6,e.seamMat.color.setHex(10285048),e.seamMat.emissive.setHex(4380654),e.seamMat.emissiveIntensity=2.2,e.unlockLight.intensity=55):(e.keypadMat.color.setHex(3808796),e.keypadMat.emissive.setHex(16729656),e.keypadMat.emissiveIntensity=1.8,e.seamMat.color.setHex(2825501),e.seamMat.emissive.setHex(3805712),e.seamMat.emissiveIntensity=.35,e.unlockLight.intensity=0)}isBunkerUnlocked(){return this.bunkerUnlocked}getBunkerDoorPos(){return this.bunker.doorPos}getTerminalPos(){return this.relay.terminalPos}getRelayEntry(){return this.relay.entry}makeMoteCloud(t,e,n,i,s,o,a,l,c){const h=se(a),u=new Float32Array(t*3),d=new Float32Array(t*3),f=new Float32Array(t),v=new Float32Array(t),g=new Float32Array(t),m=new Float32Array(t*3),p=new Rt;for(let w=0;w<t;w++){const b=i+Math.sqrt(h())*(s-i),T=h()*Math.PI*2,R=e+Math.cos(T)*b,y=n+Math.sin(T)*b,S=this.terrainHeight(R,y)+.35+h()*4.2;u[w*3]=R,u[w*3+2]=y,u[w*3+1]=S,d[w*3]=R,d[w*3+1]=S,d[w*3+2]=y,f[w]=h()*Math.PI*2,v[w]=.25+h()*.6,g[w]=.4+h()*1.3,p.setHex(l[Math.floor(h()*l.length)]),m[w*3]=p.r,m[w*3+1]=p.g,m[w*3+2]=p.b}const x=new Te;x.setAttribute("position",new Le(u,3)),x.setAttribute("color",new Le(m,3));const M=new sr({size:o,map:gs(),vertexColors:!0,transparent:!0,opacity:c,depthWrite:!1,blending:Xe,sizeAttenuation:!0,toneMapped:!1}),_=new co(x,M);_.frustumCulled=!1,this.scene.add(_),this.motes.push({points:_,base:d,phase:f,speed:v,amp:g})}buildMotes(){this.makeMoteCloud(eh.camp,0,0,3,26,.28,512,[16757852,16765564,8382207],.74),this.makeMoteCloud(eh.wild,0,0,18,82,.36,620,[8380655,16760176,10152143,7261152],.56);const t=se(1701);for(let e=0;e<10;e++){const n=new ir({map:gs(),color:5140600,transparent:!0,opacity:.05+t()*.035,depthWrite:!1,fog:!1,toneMapped:!1}),i=new lo(n),s=t()*Math.PI*2,o=10+t()*55,a=Math.cos(s)*o,l=Math.sin(s)*o,c=16+t()*18;i.scale.set(c,c*.36,1),i.position.set(a,this.terrainHeight(a,l)+1.2+t()*1.2,l),this.scene.add(i),this.fogWisps.push({sprite:i,x:a,z:l,phase:t()*6.28,speed:.05+t()*.08})}}updateVisuals(t,e,n,i){this.time=e,this.skyGroup.position.set(n.x,0,n.z),this.spinObjects(t,e);for(const s of this.fires){const o=s.kind==="campfire"?.86+.1*Math.sin(e*11+s.phase)+.05*Math.sin(e*23+s.phase*2):s.kind==="lantern"?.92+.06*Math.sin(e*5+s.phase)+.03*Math.sin(e*13+s.phase):.88+.12*Math.sin(e*2.3+s.phase);s.light.intensity=s.baseIntensity*o}if(Object.keys(this.cores).forEach((s,o)=>{const a=this.cores[s];if(!a.group.visible)return;a.group.position.y=a.base.y+Math.sin(e*1.7+o*2.1)*.13,a.crystal.rotation.y=e*.8+o,a.rings[0].rotation.z=e*.7+o,a.rings[1].rotation.z=-e*.55+o,a.light.intensity=26+Math.sin(e*2.4+o)*5;const l=1+Math.sin(e*2.2+o)*.08;a.halo.scale.set(3.4*l,3.4*l,1)}),this.tower.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.1)),8);this.tower.beaconLight.intensity=10+s*170;const o=4.2+s*3.2;this.tower.beaconSprite.scale.set(o,o,1),this.tower.beaconSprite.material.opacity=.2+s*.6}if(this.bunker.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.6+1.2)),8);this.bunker.beaconMat.emissiveIntensity=.8+s*4.5}this.echoGroup.traverse(s=>{const o=s.userData.spin;o&&o.forEach((a,l)=>{a.rotation.y=e*(.5+l*.17)+l,a.position.y=(a.userData.baseY??=a.position.y)+Math.sin(e*1.5+l)*.04})}),this.relayActive&&(this.relay.orb.position.y=3.2+Math.sin(e*1.4)*.09,this.relay.orb.scale.setScalar(1+Math.sin(e*2.2)*.05),this.relay.rings[0].rotation.set(e*.65,e*.4,.4),this.relay.rings[1].rotation.set(e*.5,-e*.55,.2),this.relay.rings[2].rotation.set(.6,e*.8,e*.3),this.relay.coreLight.intensity=20+Math.sin(e*2.6)*4);for(const s of this.nodes)s.active&&(e<s.pulseUntil?(s.beam.visible=!0,s.beamMat.opacity=.4+.2*Math.sin(e*5+s.phase),s.group.position.y=this.terrainHeight(s.x,s.z)):s.beam.visible&&(s.beam.visible=!1,s.beamMat.opacity=0));if(this.pulseWave.visible){const s=e-this.pulseStarted,o=1.35;if(s>o)this.pulseWave.visible=!1,this.pulseWaveMat.opacity=0;else{const a=Ot(s/o,0,1),l=1-Math.pow(1-a,3),c=Math.max(.1,l*this.pulseRadius);this.pulseWave.scale.set(c,c,1),this.pulseWaveMat.opacity=(1-a)*.65}}for(const s of this.motes){const o=s.points.geometry.attributes.position,a=o.array;for(let l=0;l<s.phase.length;l++){const c=s.phase[l],h=s.speed[l],u=s.amp[l];a[l*3]=s.base[l*3]+Math.sin(e*h+c)*u,a[l*3+1]=s.base[l*3+1]+Math.sin(e*h*1.7+c*2.1)*.45,a[l*3+2]=s.base[l*3+2]+Math.cos(e*h*.8+c)*u}o.needsUpdate=!0}for(const s of this.fogWisps){const o=Math.sin(e*s.speed+s.phase)*3.8,a=Math.cos(e*s.speed*.7+s.phase)*2.6;s.sprite.position.x=s.x+o,s.sprite.position.z=s.z+a}}spinObjects(t,e){for(const i of this.placedBuilds){const s=i.group,o=s.userData.flames;o&&o.forEach((l,c)=>{const h=c+1;l.scale.x=1+.1*Math.sin(e*13*h+c*1.7),l.scale.y=1+.16*Math.sin(e*17*h+c*2.3),l.scale.z=1+.1*Math.cos(e*11*h+c),l.rotation.y=e*(1.2+c*.3),l.position.x=Math.sin(e*6*h+c)*(.015+c*.02)});const a=s.userData.spin;a&&a.forEach((l,c)=>{l.userData.baseY===void 0&&(l.userData.baseY=l.position.y),l.rotation.y=e*(.7+c*.25)+c,s.userData.kind==="ward"&&(l.rotation.z=e*.45*(c%2?-1:1)),(s.userData.kind==="ward"||s.userData.kind==="beacon")&&(l.position.y=l.userData.baseY+Math.sin(e*1.6+c)*.08)})}this.echoGroup.children.forEach((i,s)=>{const o=i.userData.spin;o&&o.forEach((a,l)=>{a.userData.baseY===void 0&&(a.userData.baseY=a.position.y),a.rotation.y=e*(.6+l*.2)+s,a.position.y=a.userData.baseY+Math.sin(e*1.5+l+s)*.06})})}getTime(){return this.time}getNightTheme(){return this.theme}}const i1={campfire:'<svg viewBox="0 0 24 24"><path d="M12 3c1.6 3.4 4.5 4.6 4.5 8.2a4.5 4.5 0 0 1-9 0c0-1.7.8-2.7 1.8-3.6.2 1.2.8 1.8 1.6 2.2-.1-2.3.3-4.5 1.1-6.8Z"/><path d="M4.5 20.5h15M6.5 20.5l1.7-2.2m9.3 2.2-1.7-2.2"/></svg>',floor:'<svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM3 12h18M8 8v8m8-8v8M6 8l-2 8m14-8 2 8"/></svg>',wall:'<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7m6 0v4.6m-9 0v4.7m6-14.3v4.7"/></svg>',door:'<svg viewBox="0 0 24 24"><path d="M5 21V4h14v17M5 21h14M8 8h8v10H8zM14 13h.01"/></svg>',roof:'<svg viewBox="0 0 24 24"><path d="M2.5 12 12 4l9.5 8M5 11v9h14v-9M9.5 20v-5h5v5"/></svg>',bed:'<svg viewBox="0 0 24 24"><path d="M3 19V7m0 8h18v4M3 13h18v2M7 11a2 2 0 1 0 0-.01M11 12h8a2 2 0 0 1 2 2"/></svg>',lantern:'<svg viewBox="0 0 24 24"><path d="M12 2v3m-4 4h8l1 10H7l1-10Zm2-4h4l1 4H9l1-4Zm2 7v6"/></svg>',ward:'<svg viewBox="0 0 24 24"><path d="m12 2 5 6-5 14L7 8l5-6Zm0 0v20M2 11h20M7 8h10"/></svg>',beacon:'<svg viewBox="0 0 24 24"><path d="M12 13v9m-4 0h8M8 5a6 6 0 0 1 8 0m-10 3a9 9 0 0 1 12 0M12 10a2 2 0 1 0 0 .01"/></svg>'},da=["wood","stone","fiber","ember","ration"];function nn(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function s1(r){return r.split(/\n\s*\n/).map(t=>`<p>${nn(t.trim()).replace(/\n/g,"<br>")}</p>`).join("")}function r1(r){const t=Math.max(0,Math.ceil(r)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Ni(r){return String(r).padStart(2,"0")}function Wt(r){const t=document.getElementById(r);if(!t)throw new Error(`Missing element #${r}`);return t}class o1{actions;modal=null;titleScreen;hud;modalRoot;endingRoot;nightOverlay;fadeEl;toastsEl;promptEl;promptText;buildBanner;crosshair;fxStatus;nightActive=!1;nightTimer=0;nightStartedAt=0;nightCallback=null;radioTimer=0;cache={};compassLabels=[];inventoryEls=new Map;lastInv=null;lastDanger=0;lastCold=0;memoryBars=[];corePips=[];vitalsEls={};constructor(t){this.actions=t,this.titleScreen=Wt("title-screen"),this.hud=Wt("hud"),this.modalRoot=Wt("modal-root"),this.endingRoot=Wt("ending-root"),this.nightOverlay=Wt("night-overlay"),this.fadeEl=Wt("fade"),this.toastsEl=Wt("toasts"),this.promptEl=Wt("prompt"),this.promptText=Wt("prompt-text"),this.buildBanner=Wt("build-banner"),this.crosshair=Wt("crosshair"),this.fxStatus=Wt("fx-status"),this.bindStatic(),this.buildCompass(),this.buildInventory(),this.buildVitalRefs(),this.modalRoot.addEventListener("mousedown",e=>{e.target===this.modalRoot&&this.modal&&!["ending-choice","death"].includes(this.modal)&&this.actions.onCancelModal()}),window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(this.nightActive||!this.modal||this.modal==="ending-choice"||this.modal==="death")return;e.preventDefault(),this.actions.onCancelModal()}else(e.code==="Enter"||e.code==="Space")&&this.nightActive&&(e.preventDefault(),this.dismissNightOverlay())})}bindStatic(){Wt("btn-start").addEventListener("click",()=>this.actions.onStartNew()),Wt("btn-continue").addEventListener("click",()=>this.actions.onContinue()),Wt("btn-title-manual").addEventListener("click",()=>this.actions.onOpenManual()),Wt("btn-title-sound").addEventListener("click",()=>this.actions.onToggleSound()),Wt("night-continue").addEventListener("click",t=>{t.stopPropagation(),this.dismissNightOverlay()}),this.nightOverlay.addEventListener("click",()=>{this.nightActive&&Date.now()-this.nightStartedAt>500&&this.dismissNightOverlay()})}buildCompass(){const t=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SW",225],["W",270],["NW",315]],e=Wt("compass-labels");for(const[n,i]of t){const s=document.createElement("span");s.className="c-label"+(n.length===1?" cardinal":"")+(n==="N"?" north":""),s.textContent=n,e.appendChild(s),this.compassLabels.push({el:s,bearing:i})}}buildInventory(){const t=Wt("inventory");for(const e of da){const n=to[e],i=document.createElement("div");i.className="inv-chip",i.innerHTML=`<i style="--c:${n.color}"></i><span class="short">${n.short}</span><b>0</b>`,t.appendChild(i),this.inventoryEls.set(e,{root:i,value:i.querySelector("b")})}}buildVitalRefs(){for(const t of["warmth","hunger","resolve","health"]){const e=document.querySelector(`.vital[data-vital="${t}"]`);if(!e)continue;const n=e.querySelector(".v-fill"),i=e.querySelector(".v-num");this.vitalsEls[t]={fill:n,num:i,row:e}}if(this.memoryBars=Array.from(document.querySelectorAll("#hud-memory-bars i")),this.memoryBars.length===0){const t=Wt("hud-memory-bars");for(let e=0;e<5;e++){const n=document.createElement("i");t.appendChild(n),this.memoryBars.push(n)}}this.corePips=Array.from(document.querySelectorAll("#hud-cores i"))}setTitle(t,e,n){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden"),this.endingRoot.classList.add("hidden");const i=Wt("btn-start"),s=Wt("btn-continue"),o=i.parentElement,a=Wt("btn-start-label");t?(s.classList.remove("hidden"),s.classList.add("btn"),s.classList.add("primary"),s.classList.remove("ghost"),i.classList.add("ghost"),i.classList.remove("primary"),a.textContent="NEW ARRIVAL",o.insertBefore(s,i),Wt("title-save-note").textContent=e?"Journey complete. Start a new arrival to walk the loop again.":"Saved journey found. Continue where the forest remembers you."):(s.classList.add("hidden"),i.classList.add("primary"),i.classList.remove("ghost"),a.textContent="ENTER THE FOREST",o.insertBefore(i,s),Wt("title-save-note").textContent=e?"Both endings uncovered. Start a new arrival to walk the loop again.":"Three nights. One cabin. One way out."),this.setMuted(n)}setMuted(t){Wt("btn-title-sound").textContent=t?"SOUND: OFF":"SOUND: ON"}showHud(){this.titleScreen.classList.add("hidden"),this.hud.classList.remove("hidden"),this.cache={}}hideHud(){this.hud.classList.add("hidden")}showTitleChrome(){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden")}setText(t,e){if(this.cache[t]===e)return;this.cache[t]=e;const n=document.getElementById(t);n&&(n.textContent=e)}updateHud(t){const e=ho(t.night);this.setText("hud-night",`NIGHT ${Ni(t.night)}`),this.setText("hud-night-title",e.title),this.setText("hud-dawn-time",`${r1(t.timeLeft)} TO DAWN`);const n=Math.round(Ot(t.timeLeft/xs,0,1)*100);this.cache.dawnPct!==n&&(this.cache.dawnPct=n,Wt("hud-dawn-fill").style.width=`${n}%`),this.setText("hud-objective",t.objective),this.setText("hud-objective-detail",t.objectiveDetail),this.setText("hud-objective-dist",t.targetDist!==null?`${Math.round(t.targetDist)} M`:"");const i=[["warmth",t.warmth],["hunger",t.hunger],["resolve",t.resolve],["health",t.hp]];for(const[g,m]of i){const p=this.vitalsEls[g];if(!p)continue;const x=Math.round(Ot(m,0,100)),M=`v-${g}`;this.cache[M]!==x&&(this.cache[M]=x,p.fill.style.width=`${x}%`,p.num.textContent=String(x));const _=m<28,w=`v-low-${g}`;this.cache[w]!==_&&(this.cache[w]=_,p.row.classList.toggle("low",_))}[t.cores.alpha,t.cores.beta,t.cores.gamma].forEach((g,m)=>{const p=`core-${m}`;this.cache[p]!==g&&(this.cache[p]=g,this.corePips[m]?.classList.toggle("on",g))});const o=Math.round(Ot(t.imitation,0,100));this.setText("hud-imitation",`${o}%`);const a=o<=0?0:Ot(Math.ceil(o/20),1,5);this.cache.memoryBars!==a&&(this.cache.memoryBars=a,this.memoryBars.forEach((g,m)=>g.classList.toggle("on",m<a)));for(const g of da){const m=this.inventoryEls.get(g);if(!m)continue;const p=t.inv[g];if(this.cache[`inv-${g}`]!==p){const x=this.lastInv?this.lastInv[g]:p;this.cache[`inv-${g}`]=p,m.value.textContent=String(p),p>x&&(m.root.classList.remove("bump"),m.root.offsetWidth,m.root.classList.add("bump"))}}this.lastInv={...t.inv};const l=t.prompt??"";this.cache.prompt!==l&&(this.cache.prompt=l,t.prompt?(this.promptText.textContent=t.prompt,this.promptEl.classList.remove("hidden")):this.promptEl.classList.add("hidden"));const c=t.buildMode?t.ghostValid?"build":"invalid":"idle";if(this.cache.crosshair!==c&&(this.cache.crosshair=c,this.crosshair.classList.toggle("build",c==="build"),this.crosshair.classList.toggle("invalid",c==="invalid")),t.buildMode){this.cache.buildBanner!=="on"&&(this.cache.buildBanner="on",this.buildBanner.classList.remove("hidden")),this.setText("build-banner-name",$s[t.buildMode].name),this.setText("build-banner-msg",t.buildMsg);const g=!t.ghostValid;this.cache.buildBad!==g&&(this.cache.buildBad=g,Wt("build-banner-msg").classList.toggle("bad",g))}else this.cache.buildBanner!=="off"&&(this.cache.buildBanner="off",this.buildBanner.classList.add("hidden"));const h=t.pulseCooldown>.05?`${Math.ceil(t.pulseCooldown)}s`:"READY";if(this.cache.pulse!==h){this.cache.pulse=h;const g=Wt("radio-pulse");g.textContent=h,g.classList.toggle("cooling",h!=="READY")}const u=Ot(t.danger,0,1),d=Ot(t.cold,0,1);(Math.abs(u-this.lastDanger)>.025||Math.abs(d-this.lastCold)>.025)&&(this.lastDanger=u,this.lastCold=d,this.fxStatus.style.setProperty("--danger",(u*.82).toFixed(2)),this.fxStatus.style.setProperty("--cold",(d*.7).toFixed(2)));for(const{el:g,bearing:m}of this.compassLabels){const p=rl(m+t.yawDeg);if(Math.abs(p)>82){g.style.display!=="none"&&(g.style.display="none");continue}g.style.display==="none"&&(g.style.display=""),g.style.left=`${50+p*.62}%`;const x=Ot((82-Math.abs(p))/16,0,1);g.style.opacity=String((m%90===0?.85:.5)*x)}const f=Wt("compass-target");if(t.targetRel!==null&&t.targetDistCompass!==null){const g=t.targetRel;Math.abs(g)<=80?(f.style.display="",f.style.left=`${Ot(50+g*.62,6,94)}%`,f.style.opacity=String(Ot((80-Math.abs(g))/12,0,1))):f.style.display="none",Wt("compass-caption").textContent=`${t.targetLabel.toUpperCase()} · ${Math.round(t.targetDistCompass)} M`}else f.style.display="none",Wt("compass-caption").textContent=t.inRelay?"THE RELAY · BELOW THE FOREST":"NO ACTIVE SIGNAL";const v=Wt("compass-home");t.homeRel!==null&&t.homeDist>8&&Math.abs(t.homeRel)<=80?(v.style.display="",v.style.left=`${Ot(50+t.homeRel*.62,6,94)}%`,v.style.opacity=String(.75*Ot((80-Math.abs(t.homeRel))/12,0,1))):v.style.display="none"}showRadio(t,e,n=9e3){window.clearTimeout(this.radioTimer);const i=Wt("radio-panel");i.classList.add("talking"),Wt("radio-speaker").textContent=t,Wt("radio-status").textContent="RECEIVING",Wt("radio-text").textContent=e,this.radioTimer=window.setTimeout(()=>{i.classList.remove("talking"),Wt("radio-speaker").textContent="CARRIER WAVE",Wt("radio-status").textContent="LISTENING",Wt("radio-text").textContent="Only the wind on this channel."},n)}clearRadio(){window.clearTimeout(this.radioTimer),Wt("radio-panel").classList.remove("talking"),Wt("radio-speaker").textContent="CARRIER WAVE",Wt("radio-status").textContent="LISTENING",Wt("radio-text").textContent="Only the wind on this channel."}toast(t,e="info",n=3200){for(;this.toastsEl.children.length>=3;)this.toastsEl.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${e}`,i.textContent=t,i.style.animationDuration="0.3s, 0.45s",i.style.animationDelay=`0s, ${(n/1e3).toFixed(2)}s`,this.toastsEl.appendChild(i),window.setTimeout(()=>i.remove(),n*1e3+600)}fadeTo(t,e=550){return this.fadeEl.style.transitionDuration=`${e}ms`,t?this.fadeEl.classList.remove("clear"):(this.fadeEl.offsetWidth,this.fadeEl.classList.add("clear")),new Promise(n=>window.setTimeout(n,e+40))}showNightOverlay(t,e,n,i,s){window.clearTimeout(this.nightTimer),this.nightActive=!0,this.nightStartedAt=Date.now(),this.nightCallback=s,Wt("night-kicker").textContent=`NIGHT ${Ni(t)}`,Wt("night-title").textContent=e,Wt("night-line").textContent=n;const o=Wt("night-lines");o.innerHTML="",i.forEach((a,l)=>{const c=document.createElement("li");c.textContent=a,c.style.animationDelay=`${.25+l*.18}s`,o.appendChild(c)}),this.nightOverlay.classList.add("active"),this.nightTimer=window.setTimeout(()=>this.dismissNightOverlay(),5200)}dismissNightOverlay(){if(!this.nightActive)return;this.nightActive=!1,window.clearTimeout(this.nightTimer),this.nightOverlay.classList.remove("active");const t=this.nightCallback;this.nightCallback=null,t&&t()}showModal(t,e){this.modal=t,this.modalRoot.innerHTML=e,this.modalRoot.classList.remove("hidden"),this.modalRoot.scrollTop=0}closeModal(){this.modal=null,this.modalRoot.classList.add("hidden"),this.modalRoot.innerHTML=""}closeEnding(){this.endingRoot.classList.add("hidden"),this.endingRoot.innerHTML="",this.endingRoot.classList.remove("become")}bindCancel(t=this.modalRoot){t.querySelectorAll('[data-action="cancel"]').forEach(e=>{e.addEventListener("click",()=>this.actions.onCancelModal())})}openBuildMenu(t){const e=da.map(i=>{const s=to[i];return`<span class="bank-chip"><i style="--c:${s.color}"></i><span>${s.short}</span>${t[i]}</span>`}).join(""),n=Pl.map(i=>{const s=Object.entries(i.cost).every(([a,l])=>t[a]>=(l??0)),o=Object.entries(i.cost).map(([a,l])=>{const c=a;return`<span class="cost-chip${t[c]<(l??0)?" missing":""}">${to[c].name} ${l}</span>`}).join("");return`
        <button class="build-card" type="button" data-build="${i.id}" ${s?"":"disabled"}>
          <span class="bc-key">${i.hotkey}</span>
          <div class="bc-top">
            <span class="bc-icon">${i1[i.id]}</span>
            <span class="bc-name">${i.name}</span>
          </div>
          <div class="bc-tag">${i.tag}</div>
          <div class="bc-desc">${i.desc}</div>
          <div class="bc-cost">${o}</div>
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
      </div>`),this.modalRoot.querySelectorAll(".build-card").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.build;this.actions.onSelectBuild(s)})}),this.bindCancel()}openJournal(t,e){const n=new Set(t.clues),i=t.clues.length,s=ea.map((h,u)=>{const d=eo[h];if(!n.has(h))return`<div class="clue-item locked">
          <span class="clue-icon">?</span>
          <span class="clue-text"><strong>Unrecovered memory ${Ni(u+1)}</strong><small>Still out there in the dark.</small></span>
        </div>`;const f=d.kind==="core"?"CORE":d.kind==="recording"?"REC":"NOTE";return`<button class="clue-item${d.kind==="core"?" core":""}" type="button" data-clue="${h}">
        <span class="clue-icon">${f}</span>
        <span class="clue-text"><strong>${nn(d.title)}</strong><small>${nn(d.meta)}</small></span>
        <span class="clue-open">OPEN →</span>
      </button>`}).join(""),o=t.memory.buildsPlaced,a=Math.round(t.memory.distance),l=`
      <div class="jm-stats">
        <div class="jm-stat"><span>NIGHTS</span><strong>${t.memory.nightsSurvived+1}</strong></div>
        <div class="jm-stat"><span>STEPS</span><strong>${t.memory.steps}</strong></div>
        <div class="jm-stat"><span>DISTANCE</span><strong>${a} m</strong></div>
        <div class="jm-stat"><span>BUILDS</span><strong>${o}</strong></div>
      </div>`,c=rv.map(h=>`<li>${nn(h)}</li>`).join("");this.showModal("journal",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD JOURNAL · ${Ni(i)} / ${ea.length} FRAGMENTS</div>
            <h2>What have you learned?</h2>
            <p class="sub">Read what you have found. Watch what the forest has learned from you.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close journal">✕</button>
        </div>
        <div class="journal-grid">
          <div class="clue-list">${s}</div>
          <div class="journal-memory">
            <div class="jm-title"><strong>FOREST MEMORY</strong><span>IMITATION ${Math.round(Ot(e,0,100))}%</span></div>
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
      </div>`),this.modalRoot.querySelectorAll(".clue-item[data-clue]").forEach(h=>{h.addEventListener("click",()=>this.actions.onClueOpen(h.dataset.clue))}),this.bindCancel(),this.drawHeatmap(t)}drawHeatmap(t){const e=document.getElementById("journal-heatmap");if(!e)return;const n=e.getContext("2d");if(!n)return;const i=e.width,s=e.height,o=176,a=v=>(v+o/2)/o*i,l=v=>(v+o/2)/o*s;n.fillStyle="#041012",n.fillRect(0,0,i,s),n.strokeStyle="rgba(122,182,184,0.08)",n.lineWidth=1;for(let v=0;v<=11;v++){const g=v/11*i,m=v/11*s;n.beginPath(),n.moveTo(g,0),n.lineTo(g,s),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(i,m),n.stroke()}n.strokeStyle="rgba(122,182,184,0.09)";for(const v of[22,44,66,86])n.beginPath(),n.ellipse(a(0),l(0),v/o*i,v/o*s,0,0,Math.PI*2),n.stroke();const c=Object.entries(t.pathMemory);let h=1;for(const[,v]of c)h=Math.max(h,v);const u=4/o*i,d=4/o*s;for(const[v,g]of c){if(g<=0)continue;const[m,p]=v.split(",").map(Number);if(!Number.isFinite(m)||!Number.isFinite(p))continue;const x=m*4,M=p*4,_=Math.pow(Ot(g/h,0,1),.6),w=Math.round(45+_*210),b=Math.round(135+_*45),T=Math.round(165-_*80),R=.12+_*.78,y=a(x),S=l(M);y<-u||S<-d||y>i||S>s||(n.fillStyle=`rgba(${w},${b},${T},${R.toFixed(2)})`,n.fillRect(y,S,u-1,d-1))}const f=[[0,0,"CAMP","#ffb056"],[8,-46,"RANGER","#d6e5df"],[58,-10,"TOWER","#d6e5df"],[-56,-18,"ECHO","#d6e5df"],[36,-42,"RELAY","#d6e5df"]];n.font='600 15px "IBM Plex Mono", monospace';for(const[v,g,m,p]of f){const x=a(v),M=l(g);n.save(),n.translate(x,M),n.rotate(Math.PI/4),n.fillStyle=p,n.fillRect(-4,-4,8,8),n.restore(),n.fillStyle=p,n.textAlign="left",n.fillText(m,x+9,M+5)}n.strokeStyle="rgba(127,227,230,0.35)",n.lineWidth=1.5,n.strokeRect(.5,.5,i-1,s-1),n.fillStyle="rgba(127,227,230,0.5)",n.font='500 13px "IBM Plex Mono", monospace',n.textAlign="left",n.fillText("BLACKPINE SECTOR · 176 M",14,s-14)}openNote(t,e){const n=t.id,i=t.kind==="recording"||t.kind==="core",s=t.kind==="core"?"RECOVERED ECHO CORE":t.kind==="recording"?"AUDIO LOG // TRANSCRIPT":"RECOVERED DOCUMENT",o=i?`<div class="rec-bar"><div class="rec-wave" aria-hidden="true">${Array.from({length:22}).map(()=>"<i></i>").join("")}</div><span class="rec-label">PLAYBACK RECOVERED · TRANSCRIPT ONLY</span></div>`:"",a=t.kind==="core"?"MEMORY FRAGMENT SECURED":t.kind==="recording"?"RECORDING ARCHIVED":"DOCUMENT ARCHIVED";this.showModal("note",`<article class="paper-sheet${i?" recording":""}" data-clue-id="${n}">
        <div class="note-meta"><span>${s}</span><span>${nn(t.meta)}</span></div>
        <h2 class="note-title">${nn(t.title)}${e?'<span class="new-badge">NEW</span>':""}</h2>
        <div class="note-source">${nn(t.source)}</div>
        ${o}
        <div class="note-body">${s1(t.body)}</div>
        <div class="note-footer">
          <span class="note-tag">${a}</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE <span class="btn-arrow">→</span></button>
        </div>
      </article>`),this.bindCancel()}openRest(t,e){const n=ho(t),i=e.map(s=>`<li>${nn(s)}</li>`).join("");this.showModal("rest",`<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">LET THE NIGHT TURN</div>
            <h2>Rest until Night ${Ni(t)}?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel rest">✕</button>
        </div>
        <p class="sub">The fire will hold. When you wake, Night ${Ni(t)} — ${nn(n.title)} — will have already rearranged itself around what the forest remembers.</p>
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
            <p class="sub">${nn(e??"The forest waits. It is patient.")}</p>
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
      </div>`);const s={...t},o=document.getElementById("set-sens"),a=document.getElementById("set-vol");o.addEventListener("input",()=>{s.sensitivity=Number(o.value),Wt("set-sens-out").textContent=`${s.sensitivity.toFixed(2)}×`,this.actions.onSettingsChange({...s})}),a.addEventListener("input",()=>{s.volume=Number(a.value)/100,Wt("set-vol-out").textContent=`${Math.round(s.volume*100)}%`,this.actions.onSettingsChange({...s})}),this.modalRoot.querySelector('[data-pause="resume"]')?.addEventListener("click",()=>this.actions.onResume()),this.modalRoot.querySelector('[data-pause="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.bindCancel()}openManual(){this.showModal("manual",`<div class="sheet medium">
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
        <p class="sub">${nn(t??"Cold, hunger, or something in the trees caught up with you. The clearing still remembers your name.")}</p>
        <ul class="confirm-list">
          <li>You wake beside the cold fire ring.</li>
          <li>Warmth and body return to a weak flicker.</li>
          <li>You lose a quarter of what you carried.</li>
          <li>The forest does not forget. Your buildings remain.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn primary" type="button" data-death="respawn">WAKE BESIDE THE CLEARING <span class="btn-arrow">→</span></button>
        </div>
      </div>`),this.modalRoot.querySelector('[data-death="respawn"]')?.addEventListener("click",()=>this.actions.onRespawn())}openEndingChoice(){const t=["alpha","beta","gamma"].map(e=>`<span class="core-chip">◆ ${sl[e]}</span>`).join("");this.showModal("ending-choice",`<div class="sheet">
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
      </div>`),this.modalRoot.querySelectorAll("[data-ending]").forEach(e=>{e.addEventListener("click",()=>this.actions.onChooseEnding(e.dataset.ending))})}showEnding(t,e){const n=sv[t];this.closeModal(),this.hideHud(),this.endingRoot.className=`ending-root${t==="become"?" become":""}`;const i=n.paragraphs.map((s,o)=>`<p style="animation-delay:${(.7+o*.45).toFixed(2)}s">${nn(s)}</p>`).join("");this.endingRoot.innerHTML=`
      <div class="ending-inner">
        <div class="ending-kicker">${nn(n.kicker)}</div>
        <h2 class="ending-title">${nn(n.title)}</h2>
        <div class="ending-body">${i}</div>
        <div class="ending-last">${nn(n.lastLine)}</div>
        <div class="ending-stats">
          <div class="ending-stat"><span>NIGHTS SURVIVED</span><strong>${Ni(e.nights)}</strong></div>
          <div class="ending-stat"><span>FRAGMENTS</span><strong>${e.clues} / ${ea.length}</strong></div>
          <div class="ending-stat"><span>STRUCTURES LEFT</span><strong>${e.builds}</strong></div>
          <div class="ending-stat"><span>WALKED</span><strong>${Math.round(e.distance)} m</strong></div>
          <div class="ending-stat"><span>ECHO CORES</span><strong>${e.cores} / 3</strong></div>
        </div>
        <div class="ending-actions">
          <button class="btn ghost" type="button" data-end="title"><span>RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
          <button class="btn ${t==="become"?"cyan":"primary"}" type="button" data-end="again"><span>BEGIN AGAIN</span><span class="btn-arrow">→</span></button>
        </div>
      </div>`,this.endingRoot.classList.remove("hidden"),this.endingRoot.scrollTop=0,this.endingRoot.querySelector('[data-end="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.endingRoot.querySelector('[data-end="again"]')?.addEventListener("click",()=>this.actions.onPlayAgain())}}class a1{ctx=null;master=null;sfx=null;noiseBuffer=null;windFilter=null;windGain=null;droneGain=null;padGain=null;fireGain=null;dangerGain=null;started=!1;volume=.7;muted=!1;firePopTimer=0;chimeTimer=6;heartTimer=0;env={fire:0,danger:0,cold:0,inRelay:!1};get ready(){return this.started&&!!this.ctx}async init(){if(this.started){this.ctx?.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.started=!0;const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=5,i.attack.value=.005,i.release.value=.25,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=.9,s.connect(n),this.sfx=s;const o=Math.floor(e.sampleRate*2),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a,this.buildWind(e,n),this.buildDrone(e,n),this.buildPad(e,n),this.buildFire(e,n),this.buildDanger(e,n),e.state==="suspended"&&await e.resume()}catch{this.started=!1,this.ctx=null}}loopNoise(t){const e=t.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(),e}lfo(t,e,n,i){const s=t.createOscillator(),o=t.createGain();s.frequency.value=e,o.gain.value=n,s.connect(o),o.connect(i),s.start()}buildWind(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.7;const s=t.createGain();s.gain.value=.14,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.061,180,i.frequency),this.lfo(t,.093,.045,s.gain),this.windFilter=i,this.windGain=s}buildDrone(t,e){const n=t.createGain();n.gain.value=.055;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=230,i.Q.value=.6,i.connect(n),n.connect(e),[43.65,65.41,87.31,110].forEach((o,a)=>{const l=t.createOscillator();l.type=a%2===0?"sine":"triangle",l.frequency.value=o*(1+(a===3?.0025:0));const c=t.createGain();c.gain.value=a===3?.16:.36,l.connect(c),c.connect(i),l.start(),a<2&&this.lfo(t,.031+a*.017,.1,c.gain)}),this.droneGain=n}buildPad(t,e){const n=t.createGain();n.gain.value=.035;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=640,i.Q.value=.4,i.connect(n),n.connect(e),[220,261.63,329.63,392,493.88].forEach((o,a)=>{const l=t.createOscillator();l.type="sine",l.frequency.value=o,l.detune.value=(a-2)*3.5;const c=t.createGain();c.gain.value=.11+(a===4?-.04:0),l.connect(c),c.connect(i),l.start(),this.lfo(t,.043+a*.021,.08,c.gain)}),this.lfo(t,.027,180,i.frequency),this.padGain=n}buildFire(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=720,i.Q.value=.55;const s=t.createGain();s.gain.value=0,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.8,170,i.frequency),this.fireGain=s}buildDanger(t,e){const n=t.createGain();n.gain.value=0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=150;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=38;const o=t.createOscillator();o.type="triangle",o.frequency.value=57.3;const a=t.createGain();a.gain.value=.35,s.connect(i),o.connect(a),a.connect(i),i.connect(n),n.connect(e),s.start(),o.start(),this.lfo(t,.19,.04,n.gain),this.dangerGain=n}setVolume(t,e){this.volume=Ot(t,0,1),this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08)}update(t,e){this.env=e;const n=this.ctx;if(!n||!this.started)return;const i=n.currentTime,s=Ot(e.fire,0,1),o=Ot(e.danger,0,1),a=e.inRelay?.065:.032+o*.018;if(this.fireGain?.gain.setTargetAtTime(s*.12,i,.25),this.dangerGain?.gain.setTargetAtTime(o*.14+e.cold*.05,i,.6),this.padGain?.gain.setTargetAtTime(a,i,1.4),this.windGain?.gain.setTargetAtTime(e.inRelay?.018:.13,i,1),this.droneGain?.gain.setTargetAtTime(e.inRelay?.085:.052,i,1.2),s>.12&&(this.firePopTimer-=t,this.firePopTimer<=0&&(this.firePopTimer=.08+Math.random()*.35,this.firePop(s))),this.chimeTimer-=t,this.chimeTimer<=0){this.chimeTimer=9+Math.random()*15;const c=[440,523.25,587.33,659.25,783.99,880],h=c[Math.floor(Math.random()*c.length)];this.tone(h,3.4,"sine",.022,h*.997,0,.8),Math.random()>.5&&this.tone(h*1.5,2.6,"sine",.011,h*1.5,.35,1)}if(o>.25||e.cold>.45){if(this.heartTimer-=t,this.heartTimer<=0){this.heartTimer=.82-Math.min(.25,o*.22);const c=.13*Math.max(o,e.cold*.8);this.thump(56,c),setTimeout(()=>this.thump(48,c*.72),160)}}else this.heartTimer=0}firePop(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuffer)return;const n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900+Math.random()*1800,i.Q.value=1.8;const s=e.createGain(),o=e.currentTime,a=(.025+Math.random()*.075)*t;s.gain.setValueAtTime(a,o),s.gain.exponentialRampToValueAtTime(1e-4,o+.06+Math.random()*.05),n.connect(i),i.connect(s),s.connect(this.sfx),n.start(o,Math.random(),.16)}thump(t,e){const n=this.ctx;if(!n||!this.sfx)return;const i=n.currentTime,s=n.createOscillator(),o=n.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.35,i),s.frequency.exponentialRampToValueAtTime(t*.72,i+.16),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),i+.018),o.gain.exponentialRampToValueAtTime(1e-4,i+.22),s.connect(o),o.connect(this.sfx),s.start(i),s.stop(i+.25)}tone(t,e,n,i,s,o=0,a=.01){const l=this.ctx;if(!l||!this.sfx)return;const c=l.currentTime+o,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(Math.max(20,t),c),s!==void 0&&h.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.sfx),h.start(c),h.stop(c+e+.05)}noiseBurst(t,e,n,i,s="bandpass",o=0){const a=this.ctx;if(!a||!this.sfx||!this.noiseBuffer)return;const l=a.currentTime+o,c=a.createBufferSource();c.buffer=this.noiseBuffer;const h=a.createBiquadFilter();h.type=s,h.frequency.value=e,h.Q.value=n;const u=a.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),l+.015),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(l,Math.random(),t+.05)}click(){this.tone(620,.06,"triangle",.04,440)}select(){this.tone(330,.09,"sine",.05,494),this.tone(660,.14,"sine",.03,880,.05)}pickup(t){const e={wood:220,stone:140,fiber:392,ember:587,ration:330}[t];this.noiseBurst(.09,e*2,1.1,.05),this.tone(e,.16,"triangle",.055,e*1.5,.02),t==="ember"&&this.tone(e*2,.6,"sine",.035,e*2.02,.06,.05)}build(){this.noiseBurst(.12,180,.7,.12,"lowpass"),this.tone(92,.18,"triangle",.09,58),this.noiseBurst(.08,1300,1.2,.05,"bandpass",.07),this.tone(392,.2,"sine",.035,587,.1)}deny(){this.tone(130,.12,"square",.025,96)}step(t){this.noiseBurst(t?.09:.12,t?320:230,.8,t?.07:.045,"lowpass"),this.noiseBurst(.04,1900,1,.012)}radioStart(){this.noiseBurst(.26,1500,.7,.055),this.tone(880,.05,"sine",.03,720,.02),this.tone(660,.06,"sine",.025,990,.1),this.noiseBurst(.14,900,.9,.035,"bandpass",.18)}pulse(){this.noiseBurst(.3,500,.6,.04),this.tone(880,.55,"sine",.085,440,.02,.02),this.tone(880,.9,"sine",.035,440,.34,.03),this.tone(1320,.4,"sine",.025,660,.18)}damage(){this.noiseBurst(.25,130,.8,.16,"lowpass"),this.tone(70,.35,"sawtooth",.07,42),this.noiseBurst(.12,2400,2,.05,"bandpass",.02)}corePickup(){[392,523.25,659.25,783.99].forEach((t,e)=>{this.tone(t,1.6,"sine",.055,t*1.002,e*.12,.04),this.tone(t*2,.9,"triangle",.015,t*2,e*.12+.02,.04)}),this.noiseBurst(.8,5e3,.8,.025,"highpass")}nightShift(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(164.8,e),n.frequency.exponentialRampToValueAtTime(55,e+2.6),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.1,e+.6),i.gain.exponentialRampToValueAtTime(1e-4,e+3.1),n.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+3.2),this.noiseBurst(2.4,320,.4,.1,"lowpass",.1),[659.25,587.33,440,329.63].forEach((s,o)=>{this.tone(s,2.2,"sine",.03,s*.995,.5+o*.32,.15)})}gainBurst(){this.noiseBurst(.08,2600,2,.05),this.tone(330,.12,"square",.03,495)}ending(){this.noiseBurst(2.8,180,.5,.09,"lowpass"),[110,220,277.18,329.63,440,554.37].forEach((t,e)=>{this.tone(t,5.5,"sine",.045,t,e*.28,1.4)})}}const io="afterlight_save_v1",au="afterlight_settings_v1",l1=10,nh=.0022;function c1(r){return Pl[r]}function ll(){return{sensitivity:1,volume:.75,muted:!1}}function h1(){try{const r=localStorage.getItem(au);if(!r)return ll();const t=JSON.parse(r);return{sensitivity:Ot(Number(t.sensitivity??1),.4,2),volume:Ot(Number(t.volume??.75),0,1),muted:!!(t.muted??!1)}}catch{return ll()}}function ih(r){try{localStorage.setItem(au,JSON.stringify(r))}catch{}}function cl(r){return{version:1,night:1,timeLeft:xs,inv:{...Kh},hp:100,warmth:100,hunger:100,resolve:100,cores:{alpha:!1,beta:!1,gamma:!1},clues:["arrival"],builds:[],pathMemory:{},memory:{steps:0,distance:0,buildsPlaced:0,nightsSurvived:0,pulseCount:0},inRelay:!1,completed:null,flashlightOn:!0,settings:{...r},savedAt:Date.now(),player:{x:0,z:5.5,yaw:0,pitch:0}}}function sh(){try{const r=localStorage.getItem(io);if(!r)return null;const t=JSON.parse(r);if(!t||t.version!==1)return null;const e=cl(ll()),n={...e.inv,...t.inv??{}},i={...e,...t,inv:n,cores:{...e.cores,...t.cores??{}},memory:{...e.memory,...t.memory??{}},clues:Array.isArray(t.clues)?t.clues:["arrival"],builds:Array.isArray(t.builds)?t.builds:[],pathMemory:t.pathMemory&&typeof t.pathMemory=="object"?t.pathMemory:{},player:{...e.player,...t.player??{}},settings:{...e.settings,...t.settings??{}}};return(typeof i.night!="number"||i.night<1)&&(i.night=1),(typeof i.timeLeft!="number"||i.timeLeft<=0)&&(i.timeLeft=xs),i}catch{return null}}function Xs(r){return r*180/Math.PI}class u1{canvas;renderer;scene;camera;composer;bloom;ssao;bokeh;colorGrade;fx;world;ui;audio=new a1;state;settings;mode="title";hasSave=!1;savedCompleted=null;elapsed=0;lastFrame=performance.now();keys=new Set;player={x:0,z:5.5};yaw=0;pitch=0;velX=0;velZ=0;bobPhase=0;bobAmp=0;fovCurrent=52;stepTimer=0;pathTimer=0;saveTimer=15;hudTimer=0;radioTimer=0;pulseCooldown=0;currentDanger=0;shake=0;warnAt={};transitioning=!1;busyFade=!1;dead=!1;endingOpen=!1;noteContext={fromJournal:!1};suppressUnlock=!1;pointerLocked=!1;dragging=!1;lockWarnShown=!1;buildMode=null;ghostValid=!1;buildMsg="";ghostX=0;ghostY=0;ghostZ=0;ghostRy=0;nextBuildId=1;shelterNotified=!1;deniedAt=0;interaction=null;radioQueue=[];radioBusy=!1;hudView;frameHandle=0;constructor(t){this.canvas=t,this.settings=h1(),this.state=cl(this.settings),this.renderer=new Xg({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});const e=Math.min(window.devicePixelRatio||1,1.6);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Fe,this.renderer.toneMapping=ul,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oh,this.scene=new Oh,this.camera=new an(52,window.innerWidth/window.innerHeight,.06,260),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.world=new n1(this.scene),this.world.attachFlashlight(this.camera),this.world.setFlashlight(!1,!1,!1),this.fx=new Lv(this.scene,this.camera,this.renderer,this.world);const n=new Qe(1,1,{type:ln,samples:4});this.composer=new Kg(this.renderer,n),this.composer.setPixelRatio(e),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new jg(this.scene,this.camera)),this.ssao=new Qn(this.scene,this.camera,window.innerWidth,window.innerHeight),this.ssao.kernelRadius=10,this.ssao.minDistance=.002,this.ssao.maxDistance=.085,this.ssao.output=Qn.OUTPUT.Default,this.composer.addPass(this.ssao),this.bloom=new Cs(new dt(window.innerWidth,window.innerHeight),.42,.5,.76),this.composer.addPass(this.bloom),this.bokeh=new ev(this.scene,this.camera,{focus:8,aperture:3e-4,maxblur:.005}),this.composer.addPass(this.bokeh),this.composer.addPass(new Qg),this.colorGrade=new Zh(Nv),this.composer.addPass(this.colorGrade),this.maskTransparentInDepthPass(this.ssao),this.maskTransparentInDepthPass(this.bokeh),this.ui=new o1({onStartNew:()=>this.handleStartNew(),onContinue:()=>this.handleContinue(),onOpenManual:()=>{this.audio.init(),this.audio.click(),this.ui.openManual()},onToggleSound:()=>this.handleToggleSound(),onSelectBuild:i=>this.handleSelectBuild(i),onCancelModal:()=>this.handleCancelModal(),onResume:()=>this.handleResume(),onReturnTitle:()=>this.handleReturnTitle(),onConfirmRest:()=>this.handleConfirmRest(),onChooseEnding:i=>this.handleChooseEnding(i),onRespawn:()=>this.handleRespawn(),onPlayAgain:()=>this.handlePlayAgain(),onSettingsChange:i=>this.handleSettingsChange(i),onClueOpen:i=>this.handleClueOpen(i),onConfirmNewGame:()=>this.handleConfirmNewGame()}),this.hudView={night:1,timeLeft:xs,objective:"",objectiveDetail:"",targetLabel:"",targetDist:null,hp:100,warmth:100,hunger:100,resolve:100,inv:{...Kh},imitation:0,cores:{alpha:!1,beta:!1,gamma:!1},prompt:null,buildMode:null,ghostValid:!0,buildMsg:"",pulseCooldown:0,danger:0,cold:0,yawDeg:0,targetRel:null,targetDistCompass:null,homeRel:null,homeDist:0,inRelay:!1},this.bindEvents(),this.bootTitle(),this.installDebug(),this.lastFrame=performance.now(),this.loop()}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),document.addEventListener("pointerlockerror",()=>this.onPointerLockUnavailable()),window.addEventListener("mousemove",t=>{this.simRunning&&(document.pointerLockElement===this.canvas?this.applyLook(t.movementX||0,t.movementY||0):this.dragging&&!this.buildMode&&this.applyLook(t.movementX||0,t.movementY||0))}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("mousedown",t=>{this.simRunning&&(t.button===0?this.buildMode?this.tryPlaceBuild():document.pointerLockElement!==this.canvas&&(this.dragging=!0,this.requestPointerLock()):t.button===2&&this.buildMode&&this.cancelBuildMode())}),window.addEventListener("mouseup",()=>{this.dragging=!1})}maskTransparentInDepthPass(t){const e=t,n=e.render.bind(t),i=this.scene;e.render=(...s)=>{const o=[];i.traverse(a=>{if(!a.visible)return;const l=a,c=l.material,u=(Array.isArray(c)?c:c?[c]:[]).some(d=>d.transparent);(l.isMesh&&u||a.userData.noPostDepth===!0)&&o.push(a)});for(const a of o)a.visible=!1;try{n(...s)}finally{for(const a of o)a.visible=!0}}}handleResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.composer.setSize(t,e),this.bloom.setSize(t,e)}applyLook(t,e){const n=this.state.settings.sensitivity,i=Ot(t,-120,120),s=Ot(e,-120,120);this.yaw-=i*nh*n,this.pitch-=s*nh*n,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2),this.pitch=Ot(this.pitch,-1.32,1.32)}onPointerLockChange(){const t=document.pointerLockElement===this.canvas;if(this.pointerLocked=t,t){this.suppressUnlock=!1;return}if(this.suppressUnlock){this.suppressUnlock=!1;return}this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.endingOpen&&!this.dead&&!this.busyFade&&this.openPause("The forest waits. It is patient.")}onPointerLockUnavailable(){this.lockWarnShown||(this.lockWarnShown=!0,this.mode==="playing"&&this.ui.toast("Mouse capture is unavailable. Drag to look, or click the world to try again.","info",4200))}requestPointerLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onPointerLockUnavailable())}catch{this.onPointerLockUnavailable()}}releasePointerForModal(){this.keys.clear(),document.pointerLockElement===this.canvas&&(this.suppressUnlock=!0,document.exitPointerLock())}get simRunning(){return this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.busyFade&&!this.dead&&!this.endingOpen}onKeyDown(t){if(this.ui.modal==="build"){if(t.code==="KeyB"||t.code==="Tab"){t.preventDefault(),this.ui.closeModal(),this.handleResume();return}const e=/^Digit([1-9])$/.exec(t.code);if(e){const n=Number(e[1])-1,i=c1(n);i&&this.canAfford(i.id)?this.handleSelectBuild(i.id):this.audio.deny()}return}if(this.ui.modal==="journal"){(t.code==="Tab"||t.code==="KeyJ")&&(t.preventDefault(),this.handleCancelModal());return}if(!this.ui.modal&&!(this.mode!=="playing"||this.transitioning||this.dead||this.endingOpen))switch(t.code){case"KeyW":case"KeyA":case"KeyS":case"KeyD":case"ShiftLeft":case"ShiftRight":case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":this.keys.add(t.code),t.code.startsWith("Arrow")&&t.preventDefault();break;case"KeyE":t.repeat||this.handleInteract();break;case"KeyF":t.repeat||this.toggleFlashlight();break;case"KeyB":t.repeat||this.openBuildWorkbench();break;case"Tab":case"KeyJ":t.preventDefault(),t.repeat||this.openJournal();break;case"KeyR":t.repeat||this.doRadioPulse();break;case"KeyG":t.repeat||this.eatRation();break;case"Escape":document.pointerLockElement||this.openPause("The forest waits. It is patient.");break}}onKeyUp(t){this.keys.delete(t.code)}bootTitle(){const t=sh();this.hasSave=t!==null,this.savedCompleted=t?.completed??null,this.mode="title",this.ui.setTitle(this.hasSave,this.savedCompleted!==null,this.settings.muted),this.world.setFlashlight(!1,!1,!1),this.camera.fov=52,this.camera.updateProjectionMatrix(),this.ui.fadeTo(!1,950)}handleStartNew(){if(this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click(),this.hasSave||this.savedCompleted){this.ui.openNewConfirm();return}this.startFresh()}handleConfirmNewGame(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();try{localStorage.removeItem(io)}catch{}this.hasSave=!1,this.savedCompleted=null,this.startFresh()}startFresh(){this.state=cl(this.settings),this.settings={...this.settings},this.state.settings={...this.settings},this.beginSession(!0)}handleContinue(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();const t=sh();if(!t){this.startFresh();return}t.settings={...this.settings},this.state=t,this.hasSave=!0,this.beginSession(!1)}beginSession(t){if(this.ui.closeEnding(),this.ui.closeModal(),this.mode="playing",this.endingOpen=!1,this.dead=!1,this.transitioning=!1,this.busyFade=!1,this.noteContext.fromJournal=!1,this.keys.clear(),this.radioQueue=[],this.radioBusy=!1,this.radioTimer=0,this.introQueue=[],this.pulseCooldown=0,this.currentDanger=0,this.velX=0,this.velZ=0,this.shake=0,this.warnAt={},this.buildMode=null,this.world.setGhost(null),this.state.settings={...this.settings},this.state.player={...this.state.player},t)this.world.clearBuilds(),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.shelterNotified=!1;else{this.player.x=this.state.player.x,this.player.z=this.state.player.z,this.yaw=this.state.player.yaw,this.pitch=this.state.player.pitch,this.shelterNotified=this.state.builds.some(e=>e.type==="wall"||e.type==="floor");for(const e of this.state.builds)this.world.addBuild({...e})}this.nextBuildId=this.state.builds.length+1,this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.setRelayActive(this.state.inRelay),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.camera.rotation.order="YXZ",this.fovCurrent=72,this.camera.fov=72,this.camera.updateProjectionMatrix(),this.ui.showHud(),this.ui.setMuted(this.settings.muted),this.ui.clearRadio(),this.audio.setVolume(this.settings.volume,this.settings.muted),this.saveTimer=15,this.hudTimer=0,this.lastFrame=performance.now(),t?(this.introQueue=pn.intro.map(e=>({speaker:e.speaker,text:e.text,duration:Math.max(5200,2800+e.text.length*42)})),this.save()):(this.queueRadio({speaker:"WREN",text:"Signal reacquired. The forest kept your place. Keep moving.",duration:5600}),this.ui.toast(`NIGHT ${String(this.state.night).padStart(2,"0")} — ${ho(this.state.night).title}`,"memory",3600)),this.requestPointerLock(),this.ui.fadeTo(!1,750)}introQueue=[];handleToggleSound(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.settings.muted=!this.settings.muted,this.state.settings={...this.settings,muted:this.settings.muted},this.audio.setVolume(this.settings.volume,this.settings.muted),ih(this.settings),this.ui.setMuted(this.settings.muted),this.settings.muted&&this.ui.clearRadio()}handleSettingsChange(t){this.settings={...t},this.state.settings={...this.settings},this.audio.setVolume(this.settings.volume,this.settings.muted),ih(this.settings)}openPause(t){this.mode!=="playing"||this.ui.modal||this.transitioning||this.endingOpen||this.dead||(this.releasePointerForModal(),this.audio.click(),this.ui.openPause(this.settings,t))}save(){if(this.mode==="playing"){this.state.player={x:this.player.x,z:this.player.z,yaw:this.yaw,pitch:this.pitch},this.state.settings={...this.settings},this.state.savedAt=Date.now();try{localStorage.setItem(io,JSON.stringify(this.state)),this.hasSave=!0}catch{}}}handleReturnTitle(){this.save(),this.releasePointerForModal(),window.location.reload()}handlePlayAgain(){try{localStorage.removeItem(io)}catch{}window.location.reload()}handleCancelModal(){if(this.mode==="title"){this.ui.closeModal(),this.audio.click();return}const t=this.ui.modal;if(t==="note"&&this.noteContext.fromJournal){this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation());return}t==="pause"&&this.ui.modal!=="pause"||(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.mode==="playing"&&!this.transitioning&&!this.endingOpen&&this.requestPointerLock())}handleResume(){this.mode==="playing"&&(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.requestPointerLock())}handleClueOpen(t){const e=eo[t];e&&(this.noteContext.fromJournal=!0,this.audio.click(),e.kind!=="note"&&this.audio.radioStart(),this.ui.openNote(e,!1))}queueRadio(t,e=!1,n){const i="duration"in t&&typeof t.duration=="number",s={speaker:t.speaker,text:t.text,duration:i?t.duration:n??Math.max(5200,2800+t.text.length*42)};this.introQueue=[],e?this.radioQueue.unshift(s):this.radioQueue.push(s)}startRadio(t){this.radioBusy=!0,this.radioTimer=t.duration/1e3+.35,this.ui.showRadio(t.speaker,t.text,t.duration),this.audio.radioStart()}updateRadio(t){this.radioBusy&&(this.radioTimer-=t,this.radioTimer<=0&&(this.radioBusy=!1)),this.radioBusy||(this.radioQueue.length>0?this.startRadio(this.radioQueue.shift()):this.introQueue.length>0&&this.startRadio(this.introQueue.shift()))}canAfford(t){const e=$s[t].cost;return Object.entries(e).every(([n,i])=>this.state.inv[n]>=(i??0))}payCost(t){const e=$s[t].cost;for(const[n,i]of Object.entries(e))this.state.inv[n]-=i??0}handleSelectBuild(t){if(!this.canAfford(t)){this.audio.deny(),this.ui.toast(`Missing resources for ${$s[t].name}.`,"warn",1900);return}this.ui.closeModal(),this.audio.select(),this.startBuildMode(t),this.requestPointerLock()}startBuildMode(t){this.cancelBuildMode(!1),this.buildMode=t,this.ghostValid=!0,this.buildMsg="Left click to place · it will remember this.",this.world.setGhost(t),this.updateBuildGhost()}cancelBuildMode(t=!0){this.buildMode&&(this.buildMode=null,this.ghostValid=!1,this.buildMsg="",this.world.setGhost(null),t&&this.audio.click())}openBuildWorkbench(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.ui.openBuildMenu(this.state.inv))}updateBuildGhost(){if(!this.buildMode)return;const t=this.buildMode,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);let i=this.player.x+e*4.3,s=this.player.z+n*4.3;const o=t==="floor"||t==="wall"||t==="door"||t==="roof",a=o||t==="bed"?2:1;i=Math.round(i/a)*a,s=Math.round(s/a)*a;const l=o?Math.round(this.yaw/(Math.PI/2))*(Math.PI/2):Math.round(this.yaw/(Math.PI/6))*(Math.PI/6),c=this.world.placementY(t,i,s),h=this.world.canPlaceAt(t,i,s,l,this.player.x,this.player.z),u=this.canAfford(t);this.ghostX=i,this.ghostY=c,this.ghostZ=s,this.ghostRy=l,this.ghostValid=!h&&u,this.buildMsg=u?h??"Left click to place · it will remember this.":"Not enough resources. Right-click to leave build mode.",this.world.positionGhost(i,c,s,l),this.world.setGhostValid(this.ghostValid)}tryPlaceBuild(){if(!this.buildMode)return;if(this.updateBuildGhost(),!this.ghostValid){this.audio.deny(),this.elapsed-this.deniedAt>.7&&(this.deniedAt=this.elapsed,this.buildMsg&&this.ui.toast(this.buildMsg,"warn",1700));return}const t=this.buildMode,e=$s[t];this.payCost(t);const n={id:`build-${this.nextBuildId++}`,type:t,x:this.ghostX,y:this.ghostY,z:this.ghostZ,ry:this.ghostRy};this.state.builds.push(n),this.state.memory.buildsPlaced++,this.world.addBuild(n),this.audio.build(),this.ui.toast(`${e.name} built`,"good",2e3),t==="campfire"?(this.queueRadio(pn.campfire),this.cancelBuildMode(!1)):(t==="wall"||t==="floor"||t==="roof"||t==="door")&&!this.shelterNotified&&(this.shelterNotified=!0,this.queueRadio(pn.shelter)),this.save()}openJournal(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation()))}computeImitation(){const t=this.state;let e=0;for(const l of Object.values(t.pathMemory))e=Math.max(e,l);const n=Object.keys(t.pathMemory).length,i=Math.min(22,e*.5+n*.18),s=Math.min(46,t.builds.length*4.5),o=Math.max(0,t.night-1)*15,a=Math.min(4,t.memory.pulseCount*.6);return Math.round(Ot(o+s+i+a+(t.inRelay?6:0),0,100))}allCores(){return this.state.cores.alpha&&this.state.cores.beta&&this.state.cores.gamma}countCores(){return Number(this.state.cores.alpha)+Number(this.state.cores.beta)+Number(this.state.cores.gamma)}addClue(t){return this.state.clues.includes(t)?!1:(this.state.clues.push(t),t==="relay_note"&&(this.state.resolve=Math.min(100,this.state.resolve+8)),!0)}openNoteModal(t,e,n){this.noteContext.fromJournal=n;const i=eo[t];i.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(i,e)}openJournalNote(t){this.noteContext.fromJournal=!0;const e=eo[t];e.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(e,!1)}collectNode(t){if(!t.active)return;const e=t.type,n=t.amount;this.world.collectNode(t),this.state.inv[e]+=n,this.audio.pickup(e);const i=to[e];this.ui.toast(e==="ration"?`Supply crate searched · Ration +${n}`:`${i.name} +${n}`,e==="ember"?"good":"info",1800),e==="ration"&&(this.state.memory.pulseCount=this.state.memory.pulseCount),this.save()}readNote(t){const e=this.addClue(t);e&&this.save(),this.releasePointerForModal(),this.openNoteModal(t,e,!1)}collectCore(t){this.state.cores[t]||(this.state.cores[t]=!0,this.world.setCoreVisible(t,!1),this.addClue(t),this.state.resolve=Math.min(100,this.state.resolve+18),this.audio.corePickup(),this.allCores()?(this.world.setBunkerUnlocked(!0),this.queueRadio(pn.gamma,!0)):t==="alpha"?this.queueRadio(pn.alpha,!0):t==="beta"&&this.queueRadio(pn.beta,!0),this.save(),this.releasePointerForModal(),this.openNoteModal(t,!0,!1),this.ui.toast(`${sl[t]} recovered`,"good",2600))}interactBunker(){this.allCores()?this.enterRelay():(this.audio.deny(),this.ui.toast(`The keypad blinks red. Three Echo Cores are required (${this.countCores()} / 3).`,"warn",3e3))}async enterRelay(){if(this.transitioning||this.busyFade)return;this.cancelBuildMode(!1),this.keys.clear(),this.releasePointerForModal(),this.busyFade=!0,this.audio.click(),await this.ui.fadeTo(!0,620),this.state.inRelay=!0;const t=this.world.getRelayEntry();this.player.x=t.x,this.player.z=t.z,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.interaction=null,this.world.setFocusedNode(null),this.world.setRelayActive(!0),this.world.setFlashlight(!0,this.state.flashlightOn,!0),this.busyFade=!1;const e=this.addClue("relay_note");this.save(),this.releasePointerForModal(),this.openNoteModal("relay_note",e,!1),this.queueRadio({speaker:"WREN",text:"You are inside. The engine is listening. Whatever it offers you now — choose with your eyes open.",duration:6500},!0),this.ui.fadeTo(!1,720)}openRestModal(){if(!this.simRunning)return;this.cancelBuildMode(!1);const t=this.state.night+1,e=["Wounds, warmth, hunger and resolve recover partly.","Gathered resources return to the forest."];t===2?e.push("Relay Tower 07 will rise in the east, holding Echo Core Beta."):t===3?e.push("The Echo Cabin and the Relay bunker will surface. Echo Core Gamma waits inside."):e.push("The forest will rearrange itself around your habits."),this.releasePointerForModal(),this.audio.click(),this.ui.openRest(t,e)}handleConfirmRest(){this.ui.closeModal(),this.audio.click(),this.advanceNight(!0)}async advanceNight(t){if(this.transitioning||this.endingOpen||this.dead)return;this.transitioning=!0,this.keys.clear(),this.cancelBuildMode(!1),this.releasePointerForModal(),this.interaction=null,this.world.setFocusedNode(null),this.audio.click(),await this.ui.fadeTo(!0,600);const e=this.state.night+1;this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.state.night=e,this.state.timeLeft=xs,this.state.memory.nightsSurvived=Math.max(this.state.memory.nightsSurvived,e-1),this.state.hp=Math.min(100,this.state.hp+(t?32:20)),this.state.warmth=Math.min(100,this.state.warmth+55),this.state.hunger=Math.min(100,this.state.hunger+16),this.state.resolve=100,this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.bobPhase=0,this.currentDanger=0,this.shake=0,this.pulseCooldown=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.world.resetResources();const n=this.world.applyNight(e,this.state);this.world.spawnHollows(e),this.save();const i=ho(e);this.ui.fadeTo(!1,520),this.ui.showNightOverlay(e,i.title,i.line,n.lines,()=>{this.transitioning=!1,e===2?this.queueRadio(pn.night2,!0):e===3?this.queueRadio(pn.night3,!0):this.state.completed===null&&!this.allCores()&&this.queueRadio({speaker:"WREN",text:"It is still copying you. The loop has not let go. Find the Relay and finish this.",duration:6e3},!0),this.requestPointerLock()})}openEndingChoiceModal(){if(!this.allCores()){this.audio.deny(),this.ui.toast("The engine is silent. Three Echo Cores are required.","warn",2800);return}this.releasePointerForModal(),this.audio.select(),this.ui.openEndingChoice()}handleChooseEnding(t){this.state.completed||(this.state.completed=t,this.savedCompleted=t,this.endingOpen=!0,this.noteContext.fromJournal=!1,this.keys.clear(),this.save(),this.playEnding(t))}async playEnding(t){this.audio.ending(),await this.ui.fadeTo(!0,720),this.ui.showEnding(t,{nights:this.state.night,clues:this.state.clues.length,builds:this.state.memory.buildsPlaced,distance:this.state.memory.distance,cores:this.countCores()}),this.ui.fadeTo(!1,1400)}doRadioPulse(){if(!this.simRunning||this.state.inRelay)return;if(this.pulseCooldown>0){this.audio.deny();return}this.pulseCooldown=l1,this.audio.pulse();const t=this.state.builds.filter(i=>i.type==="beacon").length,e=this.world.triggerPulse(new P(this.player.x,0,this.player.z),Math.min(30,t*12),this.elapsed);this.state.memory.pulseCount++,this.state.resolve=Math.min(100,this.state.resolve+5);const n=[`${e.revealed} source${e.revealed===1?"":"s"} marked`];e.repelled>0&&n.push(`${e.repelled} Hollow repelled`),this.ui.toast(`RADIO PULSE · ${n.join(" · ")}`,"memory",2600),e.repelled>0&&(this.queueRadio(pn.repelled,!0),this.audio.gainBurst()),this.save()}eatRation(){if(this.simRunning){if(this.state.inv.ration<=0){this.audio.deny(),this.ui.toast("No rations left. Search supply crates at the landmarks.","warn",2400);return}if(this.state.hunger>=99){this.audio.deny(),this.ui.toast("You are not hungry yet.","info",1600);return}this.state.inv.ration--,this.state.hunger=Math.min(100,this.state.hunger+34),this.state.warmth=Math.min(100,this.state.warmth+4),this.audio.pickup("ration"),this.ui.toast("Ration eaten · hunger restored","good",2e3),this.save()}}toggleFlashlight(){this.simRunning&&(this.state.flashlightOn=!this.state.flashlightOn,this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.audio.click(),this.ui.toast(`Flashlight ${this.state.flashlightOn?"on":"off"}`,"info",1200))}applyHollowHit(t){this.state.hp=Ot(this.state.hp-t,0,100),this.state.resolve=Ot(this.state.resolve-12,0,100),this.shake=Math.max(this.shake,.75),this.audio.damage(),this.ui.toast("Something cold closes around you.","warn",2e3),this.state.hp<=0&&this.triggerDeath("Something in the pines caught you.")}triggerDeath(t){this.dead||(this.dead=!0,this.cancelBuildMode(!1),this.interaction=null,this.world.setFocusedNode(null),this.keys.clear(),this.releasePointerForModal(),this.audio.damage(),this.ui.openDeath(t))}handleRespawn(){this.ui.closeModal(),this.dead=!1,this.keys.clear();const t=this.state.inv;["wood","stone","fiber","ember"].forEach(e=>{t[e]=Math.floor(t[e]*.75)}),t.ration>1&&(t.ration-=1),this.state.hp=62,this.state.warmth=58,this.state.hunger=55,this.state.resolve=76,this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.currentDanger=0,this.shake=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.queueRadio(pn.rescue,!0),this.audio.pickup("ration"),this.save(),this.requestPointerLock()}handleInteract(){!this.interaction||!this.simRunning||(this.audio.click(),this.interaction.action())}lookDir=new P(0,0,-1);gradeState={focus:8,lift:[0,0,0],gain:[1,1,1],shadow:[0,0,0],highlight:[0,0,0],contrast:1.06,saturation:1.04,vignette:.32,grain:.028,aberration:.0014};updatePostFx(t){const e=this.mode==="title",n=Ot(this.state.night,1,3),i=this.gradeState,s={focus:e?6.4:t?4.8:8.2,lift:e?[.004,.008,.013]:t?[0,.008,.006]:[0,.006,.011],gain:e?[1.02,1.01,.992]:t?[.98,1.02,1]:n===2?[1,1.018,1.022]:n>=3?[1.034,1.006,.976]:[1.024,1.015,.988],shadow:t?[0,.03,.024]:n===2?[.018,.008,.048]:n>=3?[.032,0,.036]:[0,.022,.042],highlight:t?[.018,.038,.036]:n===2?[0,.032,.04]:n>=3?[.055,.024,.008]:[.04,.025,0],contrast:e?1.075:t?1.085:1.062,saturation:e?1.06:t?.98:n>=3?1.07:1.045,vignette:e?.36:t?.42:.3,grain:e?.03:.025,aberration:e?.0017:t?.0022:.0014},o=.07;i.focus+=(s.focus-i.focus)*o;for(let c=0;c<3;c++)i.lift[c]+=(s.lift[c]-i.lift[c])*o,i.gain[c]+=(s.gain[c]-i.gain[c])*o,i.shadow[c]+=(s.shadow[c]-i.shadow[c])*o,i.highlight[c]+=(s.highlight[c]-i.highlight[c])*o;i.contrast+=(s.contrast-i.contrast)*o,i.saturation+=(s.saturation-i.saturation)*o,i.vignette+=(s.vignette-i.vignette)*o,i.grain+=(s.grain-i.grain)*o,i.aberration+=(s.aberration-i.aberration)*o;const a=this.bokeh.uniforms;a.focus.value=i.focus,a.aperture.value=e?58e-5:t?34e-5:3e-4,a.maxblur.value=e?.0078:t?.0042:.0048;const l=this.colorGrade.uniforms;l.uTime.value=this.elapsed,l.uLift.value=i.lift,l.uGain.value=i.gain,l.uShadowTint.value=i.shadow,l.uHighlightTint.value=i.highlight,l.uContrast.value=i.contrast,l.uSaturation.value=i.saturation,l.uVignette.value=i.vignette,l.uGrain.value=i.grain,l.uAberration.value=i.aberration}loop=()=>{this.frameHandle=requestAnimationFrame(this.loop);const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastFrame)/1e3));if(this.lastFrame=t,this.elapsed+=e,this.mode==="title"){this.updateTitleCamera(),this.world.updateVisuals(e,this.elapsed,this.camera.position,!1),this.fx.update(e,this.elapsed,this.camera.position,!1,!0,!1),this.fx.prepareRefraction(this.renderer,this.camera,!0),this.updatePostFx(!1),this.audio.ready&&this.audio.update(e,{fire:0,danger:0,cold:0,inRelay:!1}),this.composer.render();return}this.simRunning&&this.updateGame(e);const n=this.state.inRelay;if(this.world.updateVisuals(e,this.elapsed,this.camera.position,n),this.fx.update(e,this.elapsed,this.camera.position,n,!1,this.world.isFlashlightOn()),this.fx.prepareRefraction(this.renderer,this.camera,!n),this.updatePostFx(n),this.audio.ready){const i=this.world.getSafeStatus(this.player.x,this.player.z,this.state.inRelay);this.audio.update(e,{fire:this.simRunning?i.fireLevel:0,danger:this.simRunning?this.currentDanger:0,cold:this.simRunning?Ot((32-this.state.warmth)/32,0,1):0,inRelay:this.state.inRelay})}this.composer.render()};updateTitleCamera(){Math.abs(this.camera.fov-52)>.01&&(this.camera.fov=52,this.camera.updateProjectionMatrix());const t=this.elapsed,e=6.3+Math.sin(t*.045)*1.7,n=12.7+Math.cos(t*.038)*.8,i=this.world.terrainHeight(e,n)+2.55+Math.sin(t*.21)*.12;this.camera.position.set(e,i,n),this.camera.up.set(0,1,0);const s=-2.8+Math.sin(t*.06)*.9,o=-13,a=this.world.terrainHeight(s,o)+3.7;this.camera.lookAt(s,a,o)}updateGame(t){const e=this.state;if(e.timeLeft=Math.max(0,e.timeLeft-t),e.timeLeft<=0){this.advanceNight(!1);return}this.pulseCooldown=Math.max(0,this.pulseCooldown-t);const n=(this.keys.has("ArrowLeft")?1:0)-(this.keys.has("ArrowRight")?1:0),i=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0);n!==0&&(this.yaw+=n*1.95*t,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2)),i!==0&&(this.pitch=Ot(this.pitch+i*1.15*t,-1.32,1.32));const s=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),o=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),a=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),h=-Math.sin(this.yaw);let u=a*s+c*o,d=l*s+h*o;const f=Math.hypot(u,d);f>.001&&(u/=f,d/=f);const v=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&s>0&&f>.001,g=e.inRelay?v?4.1:3.3:v?5.8:3.6,m=u*g,p=d*g,x=Math.min(1,t*(f>.001?11:14));this.velX+=(m-this.velX)*x,this.velZ+=(p-this.velZ)*x;const M=this.player.x+this.velX*t,_=this.player.z+this.velZ*t,w=this.world.resolveMovement(this.player.x,this.player.z,M,_,.4,e.inRelay),b=Math.hypot(w.x-this.player.x,w.z-this.player.z);this.player.x=w.x,this.player.z=w.z;const R=(t>0?b/t:0)>.4;if(e.memory.distance+=b,R?(this.bobPhase+=t*(v?12.5:8.6),this.bobAmp+=(1-this.bobAmp)*Math.min(1,t*8)):this.bobAmp+=(0-this.bobAmp)*Math.min(1,t*8),R&&!e.inRelay){if(this.pathTimer-=t,this.pathTimer<=0){this.pathTimer=.26;const $=Math.floor(this.player.x/4),nt=Math.floor(this.player.z/4),ft=`${$},${nt}`;e.pathMemory[ft]=(e.pathMemory[ft]??0)+1}this.stepTimer-=t,this.stepTimer<=0&&(this.audio.step(v),e.memory.steps++,this.stepTimer=v?.31:.45)}else R||(this.stepTimer=Math.min(this.stepTimer,.08));const y=e.inRelay?uo:this.world.terrainHeight(this.player.x,this.player.z),S=Math.sin(this.bobPhase*2)*.032*this.bobAmp*(v?1.3:1);this.camera.position.set(this.player.x,y+qc+S,this.player.z);let A=0,L=0,U=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.1);const $=this.shake;A=Math.sin(this.elapsed*53)*.03*$,L=Math.cos(this.elapsed*47)*.025*$,U=Math.sin(this.elapsed*39)*.028*$}this.camera.rotation.set(this.pitch+L,this.yaw+A,Math.sin(this.bobPhase)*.007*this.bobAmp+U);const N=Math.cos(this.pitch);this.lookDir.set(-Math.sin(this.yaw)*N,Math.sin(this.pitch),-Math.cos(this.yaw)*N).normalize();const F=R&&v?76:72;Math.abs(this.camera.fov-F)>.02&&(this.fovCurrent+=(F-this.fovCurrent)*Math.min(1,t*5),this.camera.fov=this.fovCurrent,this.camera.updateProjectionMatrix());const B=this.world.getSafeStatus(this.player.x,this.player.z,e.inRelay),W=this.world.updateHollows(t,this.elapsed,this.camera.position,this.lookDir,e.flashlightOn,B,e.inRelay,e.night),k=e.inRelay?0:W.danger;if(k>this.currentDanger?this.currentDanger+=(k-this.currentDanger)*Math.min(1,t*4.5):this.currentDanger=Math.max(k,this.currentDanger-t*1.8),W.damage>0&&this.applyHollowHit(W.damage),W.repelled>0&&(this.state.resolve=Math.min(100,this.state.resolve+6),this.audio.gainBurst(),this.ui.toast("Hollow repelled by the beam","good",1800)),!this.dead){e.inRelay?e.warmth+=4.2*t:B.fireLevel>.025?e.warmth+=(1.2+B.fireLevel*9.5)*t:e.warmth-=.48*t,e.warmth=Ot(e.warmth,0,100),e.hunger-=(.2+(R&&v?.13:0))*t,e.hunger=Ot(e.hunger,0,100),e.inRelay?e.resolve+=4.5*t:B.safe?e.resolve+=(1+B.fireLevel*2.6)*t:e.resolve+=(.22-this.currentDanger*5.2)*t,e.resolve=Ot(e.resolve,0,100);let $="";e.warmth<=12&&(e.hp-=2*t,$="The cold took you."),e.hunger<=10&&(e.hp-=1.4*t,$="Hunger took you."),e.resolve<=1&&(e.hp-=1*t,$="Your mind slipped beneath the dark."),B.nearFire&&e.hunger>35&&e.warmth>45&&(e.hp=Math.min(100,e.hp+.55*t)),e.inRelay&&(e.hp=Math.min(100,e.hp+.45*t)),e.hp=Ot(e.hp,0,100),e.hp<=0?this.triggerDeath($||"The night closed over you."):this.lowStatWarnings()}this.buildMode&&this.updateBuildGhost(),this.updateInteraction(),this.updateRadio(t),this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.07,this.refreshHud()),this.saveTimer-=t,this.saveTimer<=0&&(this.saveTimer=15,this.save())}lowStatWarnings(){const t=this.state,e=n=>this.elapsed-(this.warnAt[n]??-999)>58;t.warmth<28&&e("warmth")?(this.warnAt.warmth=this.elapsed,this.queueRadio(pn.lowWarmth,!0)):t.hunger<22&&e("hunger")?(this.warnAt.hunger=this.elapsed,this.queueRadio(pn.lowHunger,!0)):t.resolve<26&&e("resolve")&&(this.warnAt.resolve=this.elapsed,this.queueRadio(pn.lowResolve,!0))}updateInteraction(){if(this.buildMode){this.interaction=null,this.world.setFocusedNode(null);return}const t=this.camera.position,e=this.lookDir,n=[],i=(o,a,l,c,h,u)=>{const d=a-t.x,f=l-t.y,v=c-t.z,g=Math.hypot(d,f,v);if(g>h||g<.05)return;const m=(d*e.x+f*e.y+v*e.z)/g;m<u||n.push({it:o,score:m*2-g*.08})},s=this.state;if(s.inRelay){const o=this.world.getTerminalPos();i({kind:"terminal",label:"Use the Memory Engine",x:o.x,z:o.z,action:()=>this.openEndingChoiceModal()},o.x,o.y,o.z,5.4,.12)}else{for(const a of this.world.nodes){if(!a.active||ue(a.x,a.z,this.player.x,this.player.z)>6.2)continue;const l=this.world.terrainHeight(a.x,a.z)+.38;i({kind:"node",label:iv[a.type],x:a.x,z:a.z,node:a,action:()=>this.collectNode(a)},a.x,l,a.z,5.3,.5)}["alpha","beta","gamma"].forEach(a=>{if(s.cores[a]||a==="beta"&&s.night<2||a==="gamma"&&s.night<3)return;const l=a==="alpha"?this.world.ranger.corePos:a==="beta"?this.world.tower.corePos:this.world.echo.corePos,c=`Take ${sl[a]}`;i({kind:"core",label:c,x:l.x,z:l.z,action:()=>this.collectCore(a)},l.x,l.y,l.z,5,.32)});const o=[{id:"ranger_note",label:"Read the ranger's log"},{id:"tower_tape",label:"Play the console tape"},{id:"echo_note",label:"Read the note on the table"}];for(const a of o){if(a.id==="tower_tape"&&s.night<2||a.id==="echo_note"&&s.night<3)continue;const l=this.world.getNotePosition(a.id);i({kind:"note",label:a.label,x:l.x,z:l.z,action:()=>this.readNote(a.id)},l.x,l.y+.05,l.z,3.8,.4)}if(s.night>=3){const a=this.world.getBunkerDoorPos(),l=this.allCores()?"Enter the Relay":"Examine the sealed Relay door";i({kind:"bunker",label:l,x:a.x,z:a.z,action:()=>this.interactBunker()},a.x,a.y,a.z,6,.28)}for(const a of this.world.placedBuilds){if(a.data.type!=="campfire"&&a.data.type!=="bed"||ue(a.data.x,a.data.z,this.player.x,this.player.z)>4.2)continue;const l=a.data.type==="campfire"?"Rest by the campfire until the next night":"Sleep until the next night";i({kind:"rest",label:l,x:a.data.x,z:a.data.z,action:()=>this.openRestModal()},a.data.x,a.data.y+.55,a.data.z,4.2,-.05)}}n.sort((o,a)=>a.score-o.score),this.interaction=n[0]?.it??null,this.world.setFocusedNode(this.interaction?.node??null)}refreshHud(){const t=this.state;let e="",n="",i=null,s="";t.inRelay?(e="Confront the Memory Engine",n="The Relay · below Blackpine Forest"):this.allCores()?(e="Enter the Relay and end the loop",n="Relay 09 · north-east of camp",i=this.world.getBunkerDoorPos(),s="RELAY 09"):t.night>=3&&!t.cores.gamma?(e="Recover Echo Core Gamma",n="The Echo Cabin · west of camp",i=this.world.echo.corePos,s="ECHO CABIN"):t.night>=2&&!t.cores.beta?(e="Recover Echo Core Beta",n="Relay Tower 07 · east of camp",i=this.world.tower.corePos,s="RELAY TOWER"):t.cores.alpha?(e="Rest until the forest turns",n="Build a campfire, then rest by the fire"):(e="Recover Echo Core Alpha",n="Ranger Station 07 · follow the north trail",i=this.world.ranger.corePos,s="RANGER STATION");let o=null,a=null;if(i){const u=i.x-this.player.x,d=i.z-this.player.z;o=Math.hypot(u,d),a=rl(Xs(Math.atan2(u,-d))+Xs(this.yaw))}let l=null,c=0;if(!t.inRelay){const u=0-this.player.x,d=3.2-this.player.z;c=Math.hypot(u,d),l=rl(Xs(Math.atan2(u,-d))+Xs(this.yaw))}const h=this.hudView;h.night=t.night,h.timeLeft=t.timeLeft,h.objective=e,h.objectiveDetail=n,h.targetLabel=s,h.targetDist=o,h.targetDistCompass=o,h.targetRel=a,h.hp=t.hp,h.warmth=t.warmth,h.hunger=t.hunger,h.resolve=t.resolve,h.inv=t.inv,h.imitation=this.computeImitation(),h.cores=t.cores,h.prompt=this.buildMode||!this.simRunning?null:this.interaction?.label??null,h.buildMode=this.buildMode,h.ghostValid=this.ghostValid,h.buildMsg=this.buildMsg,h.pulseCooldown=this.pulseCooldown,h.danger=this.simRunning?this.currentDanger:0,h.cold=Ot((32-t.warmth)/32,0,1),h.yawDeg=Xs(this.yaw),h.homeRel=l,h.homeDist=c,h.inRelay=t.inRelay,this.ui.updateHud(h)}debugSetNight(t){this.mode!=="playing"&&this.startFresh(),this.ui.dismissNightOverlay(),this.ui.closeModal(),this.ui.closeEnding(),this.transitioning=!1,this.busyFade=!1,this.dead=!1,this.endingOpen=!1,this.state.completed=null,this.ui.showHud(),this.state.night=Math.max(1,Math.floor(t)),this.state.timeLeft=xs,this.currentDanger=0,this.shake=0,this.state.inRelay=!1,this.world.setRelayActive(!1),this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.save(),this.ui.fadeTo(!1,100),this.requestPointerLock()}installDebug(){const t=this,e={game:t,get state(){return t.state},startFresh:()=>t.startFresh(),teleport:(n,i,s=0,o=0)=>{t.player.x=n,t.player.z=i,t.yaw=s*Math.PI/180,t.pitch=o*Math.PI/180,t.velX=0,t.velZ=0,t.bobAmp=0},lookAt:(n,i,s)=>{const a=(t.state.inRelay?uo:t.world.terrainHeight(t.player.x,t.player.z))+qc,l=n-t.player.x,c=i-t.player.z;t.yaw=Math.atan2(-l,-c),t.pitch=Ot(Math.atan2(s-a,Math.hypot(l,c)),-1.3,1.3)},give:(n,i)=>{t.state.inv[n]+=i},setNight:n=>t.debugSetNight(n),skipOverlay:()=>t.ui.dismissNightOverlay(),closeModal:()=>{t.ui.closeModal()},openBuild:()=>t.openBuildWorkbench(),openJournal:()=>t.openJournal(),selectBuild:n=>t.handleSelectBuild(n),place:()=>t.tryPlaceBuild(),interact:()=>t.handleInteract(),pulse:()=>t.doRadioPulse(),getBuildMode:()=>t.buildMode,getInteraction:()=>t.interaction?.label??null,getPrompt:()=>document.getElementById("prompt-text")?.textContent??null,isSimRunning:()=>t.simRunning,enterRelayForTest:()=>{t.state.inRelay=!0,t.player.x=0,t.player.z=323.5,t.yaw=0,t.pitch=0,t.world.setRelayActive(!0),t.world.setFlashlight(!0,t.state.flashlightOn,!0),t.ui.closeModal()},chooseEnding:n=>{t.ui.closeModal(),t.handleChooseEnding(n)},graphics:()=>({...t.fx.getDebugInfo(),postPasses:t.composer.passes.map(n=>n.constructor.name),depthOfField:!!t.bokeh&&!!t.composer.passes.includes(t.bokeh),colorGrading:!!t.colorGrade&&!!t.composer.passes.includes(t.colorGrade),ambientOcclusionPass:!!t.ssao&&!!t.composer.passes.includes(t.ssao),gradeFocus:t.gradeState.focus,bokehFocus:t.bokeh.uniforms.focus.value})};window.__afterlight=e}}async function d1(){try{await document.fonts.ready}catch{}const r=document.getElementById("scene");if(r)try{const t=new u1(r);window.__afterlightGame=t}catch(t){console.error("AFTERLIGHT failed to start",t);const e=document.getElementById("app");if(e){const n=document.createElement("div");n.style.cssText="position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:32px;background:#04090b;color:#e9eee8;text-align:center;font-family:Georgia,serif;",n.innerHTML='<div><div style="font-size:12px;letter-spacing:.3em;color:#ffb056;margin-bottom:14px">AFTERLIGHT</div><h1 style="margin:0 0 12px;font-weight:600">The forest could not load.</h1><p style="max-width:520px;margin:0 auto;color:#9fb0a9;font-family:Arial,sans-serif;line-height:1.5">This game needs WebGL 2 and hardware acceleration. Try a current desktop browser such as Chrome, Edge, Firefox, or Safari with graphics acceleration enabled.</p></div>',e.appendChild(n)}}}d1();
