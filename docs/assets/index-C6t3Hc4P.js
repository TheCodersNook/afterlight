(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const il="180",ou=0,Ul=1,au=2,th=1,eh=2,qn=3,ti=0,Ze=1,Ce=2,$e=0,fs=1,Ve=2,Nl=3,Fl=4,nh=5,$n=100,lu=101,cu=102,hu=103,uu=104,oa=200,du=201,fu=202,pu=203,aa=204,la=205,ih=206,mu=207,sh=208,gu=209,vu=210,_u=211,xu=212,yu=213,Mu=214,ca=0,ha=1,ua=2,gs=3,da=4,fa=5,pa=6,ma=7,rh=0,wu=1,Su=2,vi=0,oh=1,ah=2,lh=3,sl=4,ch=5,hh=6,uh=7,dh=300,vs=301,_s=302,ga=303,va=304,oo=306,ei=1e3,Fi=1001,_a=1002,Xe=1003,bu=1004,ar=1005,wn=1006,fo=1007,Oi=1008,Bn=1009,fh=1010,ph=1011,Ks=1012,rl=1013,zi=1014,Rn=1015,an=1016,ol=1017,al=1018,xs=1020,mh=35902,gh=35899,vh=1021,_h=1022,Cn=1023,js=1026,ys=1027,ao=1028,ll=1029,xh=1030,cl=1031,hl=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,xa=35840,ya=35841,Ma=35842,wa=35843,Sa=36196,ba=37492,Ea=37496,Ta=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,Da=37813,Ia=37814,La=37815,Ua=37816,Na=37817,Fa=37818,Oa=37819,Ba=37820,ka=37821,za=36492,Ha=36494,Ga=36495,Va=36283,Wa=36284,Xa=36285,Ya=36286,Eu=3200,yh=3201,ul=0,Tu=1,Zn="",Le="srgb",Ms="srgb-linear",jr="linear",re="srgb",Wi=7680,Ol=519,Au=512,Ru=513,Cu=514,Mh=515,Pu=516,Du=517,Iu=518,Lu=519,qa=35044,Bl=35048,kl="300 es",Nn=2e3,Jr=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Ys=Math.PI/180,ws=180/Math.PI;function Jn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[r&255]+Ye[r>>8&255]+Ye[r>>16&255]+Ye[r>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function qt(r,t,e){return Math.max(t,Math.min(e,r))}function dl(r,t){return(r%t+t)%t}function Uu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Nu(r,t,e){return r!==t?(e-r)/(t-r):0}function qs(r,t,e){return(1-e)*r+e*t}function Fu(r,t,e,n){return qs(r,t,1-Math.exp(-e*n))}function Ou(r,t=1){return t-Math.abs(dl(r,t*2)-t)}function Bu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ku(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Hu(r,t){return r+Math.random()*(t-r)}function Gu(r){return r*(.5-Math.random())}function Vu(r){r!==void 0&&(zl=r);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wu(r){return r*Ys}function Xu(r){return r*ws}function Yu(r){return(r&r-1)===0&&r!==0}function qu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function $u(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Zu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ku={DEG2RAD:Ys,RAD2DEG:ws,generateUUID:Jn,clamp:qt,euclideanModulo:dl,mapLinear:Uu,inverseLerp:Nu,lerp:qs,damp:Fu,pingpong:Ou,smoothstep:Bu,smootherstep:ku,randInt:zu,randFloat:Hu,randFloatSpread:Gu,seededRandom:Vu,degToRad:Wu,radToDeg:Xu,isPowerOfTwo:Yu,ceilPowerOfTwo:qu,floorPowerOfTwo:$u,setQuaternionFromProperEuler:Zu,normalize:ae,denormalize:An};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),A=Math.atan2(b,p*y);m=Math.sin(m*A)/b,a=Math.sin(a*A)/b}const _=a*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new D,Hl=new Hi;class Xt{constructor(t,e,n,i,s,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],M=i[4],_=i[7],b=i[2],A=i[5],R=i[8];return s[0]=o*v+a*y+l*b,s[3]=o*m+a*M+l*A,s[6]=o*p+a*_+l*R,s[1]=c*v+h*y+u*b,s[4]=c*m+h*M+u*A,s[7]=c*p+h*_+u*R,s[2]=d*v+f*y+g*b,s[5]=d*m+f*M+g*A,s[8]=d*p+f*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mo.makeScale(t,e)),this}rotate(t){return this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new Xt;function wh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ju(){const r=Qr("canvas");return r.style.display="block",r}const Gl={};function Js(r){r in Gl||(Gl[r]=!0,console.warn(r))}function Ju(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Vl=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){const r={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ms]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}const Qt=Qu();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ps(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Xi;class td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=Qr("canvas")),Xi.width=t.width,Xi.height=t.height;const i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(go(i[o].image)):s.push(go(i[o]))}else s=go(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function go(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?td.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;const vo=new D;class Ke extends Es{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Fi,i=Fi,s=wn,o=Oi,a=Cn,l=Bn,c=Ke.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Jn(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=dh;Ke.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,b=(p+1)/2,A=(h+d)/4,R=(u+v)/4,P=(g+m)/4;return M>_&&M>b?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=A/n,s=R/n):_>b?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=P/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=R/s,i=P/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends Es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Ke(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class je extends id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sh extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),cr.subVectors(this.max,Cs),Yi.subVectors(t.a,Cs),qi.subVectors(t.b,Cs),$i.subVectors(t.c,Cs),si.subVectors(qi,Yi),ri.subVectors($i,qi),bi.subVectors(Yi,$i);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-bi.z,bi.y,si.z,0,-si.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-si.y,si.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return!_o(e,Yi,qi,$i,cr)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Yi,qi,$i,cr))?!1:(hr.crossVectors(si,ri),e=[hr.x,hr.y,hr.z],_o(e,Yi,qi,$i,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,lr=new Gi,Yi=new D,qi=new D,$i=new D,si=new D,ri=new D,bi=new D,Cs=new D,cr=new D,hr=new D,Ei=new D;function _o(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ei.fromArray(r,s);const a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const rd=new Gi,Ps=new D,xo=new D;class Ts{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(xo)),this.expandByPoint(Ps.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new D,yo=new D,ur=new D,oi=new D,Mo=new D,dr=new D,wo=new D;class bh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yo.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(yo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ur),a=oi.dot(this.direction),l=-oi.dot(ur),c=oi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yo).addScaledVector(ur,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){Mo.subVectors(e,t),dr.subVectors(n,t),wo.crossVectors(Mo,dr);let o=this.direction.dot(wo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);const l=a*this.direction.dot(dr.crossVectors(oi,dr));if(l<0)return null;const c=a*this.direction.dot(Mo.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(wo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Zi.setFromMatrixColumn(t,0).length(),s=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ad)}lookAt(t,e,n){const i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ai.crossVectors(n,un),ai.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ai.crossVectors(n,un)),ai.normalize(),fr.crossVectors(un,ai),i[0]=ai.x,i[4]=fr.x,i[8]=un.x,i[1]=ai.y,i[5]=fr.y,i[9]=un.y,i[2]=ai.z,i[6]=fr.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],b=n[15],A=i[0],R=i[4],P=i[8],w=i[12],x=i[1],E=i[5],I=i[9],U=i[13],B=i[2],O=i[6],z=i[10],Y=i[14],F=i[3],$=i[7],et=i[11],ct=i[15];return s[0]=o*A+a*x+l*B+c*F,s[4]=o*R+a*E+l*O+c*$,s[8]=o*P+a*I+l*z+c*et,s[12]=o*w+a*U+l*Y+c*ct,s[1]=h*A+u*x+d*B+f*F,s[5]=h*R+u*E+d*O+f*$,s[9]=h*P+u*I+d*z+f*et,s[13]=h*w+u*U+d*Y+f*ct,s[2]=g*A+v*x+m*B+p*F,s[6]=g*R+v*E+m*O+p*$,s[10]=g*P+v*I+m*z+p*et,s[14]=g*w+v*U+m*Y+p*ct,s[3]=y*A+M*x+_*B+b*F,s[7]=y*R+M*E+_*O+b*$,s[11]=y*P+M*I+_*z+b*et,s[15]=y*w+M*U+_*Y+b*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,b=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,A=e*y+n*M+i*_+s*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*p+n*l*p)*R,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*R,t[4]=M*R,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*R,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*R,t[8]=_*R,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*R,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=b*R,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,y=l*c,M=l*h,_=l*u,b=n.x,A=n.y,R=n.z;return i[0]=(1-(v+p))*b,i[1]=(f+_)*b,i[2]=(g-M)*b,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(g+M)*R,i[9]=(m-y)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Zi.set(i[0],i[1],i[2]).length();const o=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const c=1/s,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Nn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Nn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Jr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Nn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Nn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Jr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new D,bn=new ee,od=new D(0,0,0),ad=new D(1,1,1),ai=new D,fr=new D,un=new D,Xl=new ee,Yl=new Hi;class Dn{constructor(t=0,e=0,n=0,i=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Eh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const ql=new D,Ki=new Hi,Vn=new ee,pr=new D,Ds=new D,cd=new D,hd=new Hi,$l=new D(1,0,0),Zl=new D(0,1,0),Kl=new D(0,0,1),jl={type:"added"},ud={type:"removed"},ji={type:"childadded",child:null},So={type:"childremoved",child:null};class Me extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new D,e=new Dn,n=new Hi,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Xt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(Kl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(Kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ds,pr,this.up):Vn.lookAt(pr,Ds,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jl),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jl),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new D(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new D,Wn=new D,bo=new D,Xn=new D,Ji=new D,Qi=new D,Jl=new D,Eo=new D,To=new D,Ao=new D,Ro=new de,Co=new de,Po=new de;class yn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){En.subVectors(i,e),Wn.subVectors(n,e),bo.subVectors(t,e);const o=En.dot(En),a=En.dot(Wn),l=En.dot(bo),c=Wn.dot(Wn),h=Wn.dot(bo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Po.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ro,s.x),o.addScaledVector(Co,s.y),o.addScaledVector(Po,s.z),o}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),Wn.subVectors(t,e),En.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),En.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ji.subVectors(i,n),Qi.subVectors(s,n),Eo.subVectors(t,n);const l=Ji.dot(Eo),c=Qi.dot(Eo);if(l<=0&&c<=0)return e.copy(n);To.subVectors(t,i);const h=Ji.dot(To),u=Qi.dot(To);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ji,o);Ao.subVectors(t,s);const f=Ji.dot(Ao),g=Qi.dot(Ao);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Jl.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Jl,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Do(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=dl(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Do(o,s,t+1/3),this.g=Do(o,s,t),this.b=Do(o,s,t-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Qt.workingToColorSpace(qe.copy(this),t),Math.round(qt(qe.r*255,0,255))*65536+Math.round(qt(qe.g*255,0,255))*256+Math.round(qt(qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,s=qe.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Le){Qt.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(mr);const n=qs(li.h,mr.h,e),i=qs(li.s,mr.s,e),s=qs(li.l,mr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new At;At.NAMES=Th;let dd=0;class yi extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=fs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class We extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new D,gr=new lt;let fd=0;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qa,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qa&&(t.usage=this.usage),t}}class Ah extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rh extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const vn=new ee,Io=new Me,ts=new D,dn=new Gi,Is=new Gi,ke=new D;class be extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Rh:Ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(dn.min,Is.min),dn.expandByPoint(ke),ke.addVectors(dn.max,Is.max),dn.expandByPoint(ke)):(dn.expandByPoint(Is.min),dn.expandByPoint(Is.max))}dn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(t,c),ke.add(ts)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,d=new lt,f=new lt,g=new lt,v=new D,m=new D;function p(P,w,x){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[P].add(v),a[w].add(v),a[x].add(v),l[P].add(m),l[w].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){const x=y[P],E=x.start,I=x.count;for(let U=E,B=E+I;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new D,_=new D,b=new D,A=new D;function R(P){b.fromBufferAttribute(i,P),A.copy(b);const w=a[P];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(A,w);const E=_.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,E)}for(let P=0,w=y.length;P<w;++P){const x=y[P],E=x.start,I=x.count;for(let U=E,B=E+I;U<B;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new ee,Ti=new bh,vr=new Ts,tc=new D,_r=new D,xr=new D,yr=new D,Lo=new D,Mr=new D,ec=new D,wr=new D;class J extends Me{constructor(t=new be,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Mr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Lo.fromBufferAttribute(u,t),o?Mr.addScaledVector(Lo,h):Mr.addScaledVector(Lo.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),Ti.copy(t.ray).recast(t.near),!(vr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(vr,tc)===null||Ti.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(s).invert(),Ti.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){const A=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);i=Sr(this,p,t,n,c,h,u,A,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=Sr(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){const A=_,R=_+1,P=_+2;i=Sr(this,p,t,n,c,h,u,A,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,M=m+1,_=m+2;i=Sr(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function md(r,t,e,n,i,s,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ti,a),l===null)return null;wr.copy(a),wr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:r}}function Sr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,_r),r.getVertexPosition(l,xr),r.getVertexPosition(c,yr);const h=md(r,t,e,n,_r,xr,yr,ec);if(h){const u=new D;yn.getBarycoord(ec,_r,xr,yr,u),i&&(h.uv=yn.getInterpolatedAttribute(i,a,l,c,u,new lt)),s&&(h.uv1=yn.getInterpolatedAttribute(s,a,l,c,u,new lt)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};yn.getNormal(_r,xr,yr,d.normal),h.face=d,h.barycoord=u}return h}class He extends be{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(v,m,p,y,M,_,b,A,R,P,w){const x=_/R,E=b/P,I=_/2,U=b/2,B=A/2,O=R+1,z=P+1;let Y=0,F=0;const $=new D;for(let et=0;et<z;et++){const ct=et*E-U;for(let Et=0;Et<O;Et++){const Lt=Et*x-I;$[v]=Lt*y,$[m]=ct*M,$[p]=B,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=A>0?1:-1,h.push($.x,$.y,$.z),u.push(Et/R),u.push(1-et/P),Y+=1}}for(let et=0;et<P;et++)for(let ct=0;ct<R;ct++){const Et=d+ct+O*et,Lt=d+ct+O*(et+1),Jt=d+(ct+1)+O*(et+1),$t=d+(ct+1)+O*et;l.push(Et,Lt,$t),l.push(Lt,Jt,$t),F+=6}a.addGroup(f,F,w),f+=F,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(r){const t={};for(let e=0;e<r.length;e++){const n=Ss(r[e]);for(const i in n)t[i]=n[i]}return t}function gd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ch(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Fn={clone:Ss,merge:nn};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new D,nc=new lt,ic=new lt;class on extends Ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class xd extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(es,ns,t,e);i.layers=this.layers,this.add(i);const s=new on(es,ns,t,e);s.layers=this.layers,this.add(s);const o=new on(es,ns,t,e);o.layers=this.layers,this.add(o);const a=new on(es,ns,t,e);a.layers=this.layers,this.add(a);const l=new on(es,ns,t,e);l.layers=this.layers,this.add(l);const c=new on(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dh extends Ke{constructor(t=[],e=vs,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yd extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Dh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:$e});s.uniforms.tEquirect.value=e;const o=new J(i,s),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=wn),new xd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class le extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Md={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new pl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ih extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new D;class to{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new to(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qs extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Ls=new D,ss=new D,rs=new D,os=new lt,Us=new lt,Lh=new ee,br=new D,Ns=new D,Er=new D,sc=new lt,No=new lt,rc=new lt;class eo extends Me{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wd(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new to(n,3,0,!1)),is.setAttribute("uv",new to(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Tr(br.set(-.5,-.5,0),rs,o,ss,i,s),Tr(Ns.set(.5,-.5,0),rs,o,ss,i,s),Tr(Er.set(.5,.5,0),rs,o,ss,i,s),sc.set(0,0),No.set(1,0),rc.set(1,1);let a=t.ray.intersectTriangle(br,Ns,Er,!1,Ls);if(a===null&&(Tr(Ns.set(-.5,.5,0),rs,o,ss,i,s),No.set(0,1),a=t.ray.intersectTriangle(br,Er,Ns,!1,Ls),a===null))return;const l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:yn.getInterpolation(Ls,br,Ns,Er,sc,No,rc,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Tr(r,t,e,n,i,s){os.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Us.x=s*os.x-i*os.y,Us.y=i*os.x+s*os.y):Us.copy(os),r.copy(t),r.x+=Us.x,r.y+=Us.y,r.applyMatrix4(Lh)}class Uh extends Ke{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Xe,h=Xe,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oc extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new ee,ac=new ee,Ar=[],lc=new Gi,Sd=new ee,Fs=new J,Os=new Ts;class Mn extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),lc.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Os.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,as),ac.multiplyMatrices(n,as),Fs.matrixWorld=ac,Fs.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){const l=Ar[o];l.instanceId=s,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uh(new Float32Array(i*this.count),i,this.count,ao,Rn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new D,bd=new D,Ed=new Xt;class Li{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Fo.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ed.getNormalMatrix(t),i=this.coplanarPoint(Fo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Ts,Td=new lt(.5,.5),Rr=new D;class ml{constructor(t=new Li,e=new Li,n=new Li,i=new Li,s=new Li,o=new Li){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],M=s[13],_=s[14],b=s[15];if(i[0].setComponents(c-o,f-h,p-g,b-y).normalize(),i[1].setComponents(c+o,f+h,p+g,b+y).normalize(),i[2].setComponents(c+a,f+u,p+v,b+M).normalize(),i[3].setComponents(c-a,f-u,p-v,b-M).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,b-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,b-_).normalize(),e===Nn)i[5].setComponents(c+l,f+d,p+m,b+_).normalize();else if(e===Jr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=Td.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Rr.x=i.normal.x>0?t.max.x:t.min.x,Rr.y=i.normal.y>0?t.max.y:t.min.y,Rr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tr extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cc=new ee,$a=new bh,Cr=new Ts,Pr=new D;class no extends Me{constructor(t=new be,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,t.ray.intersectsSphere(Cr)===!1)return;cc.copy(i).invert(),$a.copy(t.ray).applyMatrix4(cc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Pr.fromBufferAttribute(u,m),hc(Pr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Pr.fromBufferAttribute(u,g),hc(Pr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function hc(r,t,e,n,i,s,o){const a=$a.distanceSqToPoint(r);if(a<e){const l=new D;$a.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ni extends Ke{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gl extends Ke{constructor(t,e,n=zi,i,s,o,a=Xe,l=Xe,c,h=js,u=1){if(h!==js&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nh extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class lo extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new D,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ge extends be{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function y(){const _=new D,b=new D;let A=0;const R=(e-t)/n;for(let P=0;P<=s;P++){const w=[],x=P/s,E=x*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,B=U*l+a,O=Math.sin(B),z=Math.cos(B);b.x=E*O,b.y=-x*n+m,b.z=E*z,u.push(b.x,b.y,b.z),_.set(O,R,z).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-x),w.push(g++)}v.push(w)}for(let P=0;P<i;P++)for(let w=0;w<s;w++){const x=v[w][P],E=v[w+1][P],I=v[w+1][P+1],U=v[w][P+1];(t>0||w!==0)&&(h.push(x,E,U),A+=3),(e>0||w!==s-1)&&(h.push(E,I,U),A+=3)}c.addGroup(p,A,0),p+=A}function M(_){const b=g,A=new lt,R=new D;let P=0;const w=_===!0?t:e,x=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const E=g;for(let I=0;I<=i;I++){const B=I/i*l+a,O=Math.cos(B),z=Math.sin(B);R.x=w*z,R.y=m*x,R.z=w*O,u.push(R.x,R.y,R.z),d.push(0,x,0),A.x=O*.5+.5,A.y=z*.5*x+.5,f.push(A.x,A.y),g++}for(let I=0;I<i;I++){const U=b+I,B=E+I;_===!0?h.push(B,B+1,U):h.push(B+1,B,U),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn extends Ge{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new D,_=new D,b=new D;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],_),f(e[A+2],b),l(M,_,b,y)}function l(y,M,_,b){const A=b+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const w=y.clone().lerp(_,P/A),x=M.clone().lerp(_,P/A),E=A-P;for(let I=0;I<=E;I++)I===0&&P===A?R[P][I]=w:R[P][I]=w.clone().lerp(x,I/E)}for(let P=0;P<A;P++)for(let w=0;w<2*(A-P)-1;w++){const x=Math.floor(w/2);w%2===0?(d(R[P][x+1]),d(R[P+1][x]),d(R[P][x])):(d(R[P][x+1]),d(R[P+1][x+1]),d(R[P+1][x]))}}function c(y){const M=new D;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const y=new D;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],_=o[y+2],b=o[y+4],A=Math.max(M,_,b),R=Math.min(M,_,b);A>.9&&R<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const y=new D,M=new D,_=new D,b=new D,A=new lt,R=new lt,P=new lt;for(let w=0,x=0;w<s.length;w+=9,x+=6){y.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),A.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),P.set(o[x+4],o[x+5]),b.copy(y).add(M).add(_).divideScalar(3);const E=m(b);v(A,x+0,y,E),v(R,x+2,M,E),v(P,x+4,_,E)}}function v(y,M,_,b){b<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.vertices,t.indices,t.radius,t.details)}}class fi extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new lt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],s=[],o=[],a=new D,l=new ee;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(qt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(qt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fh extends ii{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ad extends Fh{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Dr=new D,Oo=new vl,Bo=new vl,ko=new vl;class Gs extends ii{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Dr.subVectors(i[0],i[1]).add(i[0]),c=Dr);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Dr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Oo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Bo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ko.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ko.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oo.calc(l),Bo.calc(l),ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Rd(r,t){const e=1-r;return e*e*t}function Cd(r,t){return 2*(1-r)*r*t}function Pd(r,t){return r*r*t}function $s(r,t,e,n){return Rd(r,t)+Cd(r,e)+Pd(r,n)}function Dd(r,t){const e=1-r;return e*e*e*t}function Id(r,t){const e=1-r;return 3*e*e*r*t}function Ld(r,t){return 3*(1-r)*r*r*t}function Ud(r,t){return r*r*r*t}function Zs(r,t,e,n,i){return Dd(r,t)+Id(r,e)+Ld(r,n)+Ud(r,i)}class Nd extends ii{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,s.x,o.x,a.x),Zs(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends ii{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,s.x,o.x,a.x),Zs(t,i.y,s.y,o.y,a.y),Zs(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Od extends ii{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends ii{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends ii{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set($s(t,i.x,s.x,o.x),$s(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends ii{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set($s(t,i.x,s.x,o.x),$s(t,i.y,s.y,o.y),$s(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(uc(a,l.x,c.x,h.x,u.x),uc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var Hd=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:Gs,CubicBezierCurve:Nd,CubicBezierCurve3:Fd,EllipseCurve:Fh,LineCurve:Od,LineCurve3:Bd,QuadraticBezierCurve:kd,QuadraticBezierCurve3:Oh,SplineCurve:zd});class _i extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class xi extends er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xi(t.radius,t.detail)}}class Ue extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<c;M++){const _=M*u-s;g.push(_,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),A=y+1+c*p;f.push(M,_,A),f.push(_,b,A)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class _l extends be{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new D,g=new lt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,M=y,_=y+n+1,b=y+n+2,A=y+1;a.push(M,_,A),a.push(_,b,A)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ze extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const A=b/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+_,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],b=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(M,_,A),(p!==n-1||l<Math.PI)&&f.push(_,b,A)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xl extends be{constructor(t=new Oh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new lt;let h=new D;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),y(),p()}function m(M){h=t.getPointAt(M/e,h);const _=o.normals[M],b=o.binormals[M];for(let A=0;A<=i;A++){const R=A/i*Math.PI*2,P=Math.sin(R),w=-Math.cos(R);l.x=w*_.x+P*b.x,l.y=w*_.y+P*b.y,l.z=w*_.z+P*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){const b=(i+1)*(M-1)+(_-1),A=(i+1)*M+(_-1),R=(i+1)*M+_,P=(i+1)*(M-1)+_;g.push(b,A,P),g.push(A,R,P)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xl(new Hd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Gd extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vd extends yi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Bh extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wd extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nr extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xd extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zo=new ee,dc=new D,fc=new D;class yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(dc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yd extends yl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class qd extends nr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Yd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const pc=new ee,Bs=new D,Ho=new D;class $d extends yl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),Ho.copy(n.position),Ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ho),n.updateMatrixWorld(),i.makeTranslation(-Bs.x,-Bs.y,-Bs.z),pc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc,n.coordinateSystem,n.reversedDepth)}}class Ae extends nr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $d}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ml extends Ph{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zd extends yl{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jd extends nr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Jd extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Qd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function mc(r,t,e,n){const i=tf(n);switch(e){case vh:return r*t;case ao:return r*t/i.components*i.byteLength;case ll:return r*t/i.components*i.byteLength;case xh:return r*t*2/i.components*i.byteLength;case cl:return r*t*2/i.components*i.byteLength;case _h:return r*t*3/i.components*i.byteLength;case Cn:return r*t*4/i.components*i.byteLength;case hl:return r*t*4/i.components*i.byteLength;case Gr:case Vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ya:case wa:return Math.max(r,16)*Math.max(t,8)/4;case xa:case Ma:return Math.max(r,8)*Math.max(t,8)/2;case Sa:case ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case za:case Ha:case Ga:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Va:case Wa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Xa:case Ya:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tf(r){switch(r){case Bn:case fh:return{byteLength:1,components:1};case Ks:case ph:case an:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case zi:case rl:case Rn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function kh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ef(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:vf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:wf,color_pars_fragment:Sf,color_pars_vertex:bf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Pf,emissivemap_fragment:Df,emissivemap_pars_fragment:If,colorspace_fragment:Lf,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Zf,envmap_vertex:kf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Gf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:qf,lights_pars_begin:$f,lights_toon_fragment:Kf,lights_toon_pars_fragment:jf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:vp,morphtarget_pars_vertex:_p,morphtarget_vertex:xp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:wp,normal_pars_vertex:Sp,normal_vertex:bp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Dp,premultiplied_alpha_fragment:Ip,project_vertex:Lp,dithering_fragment:Up,dithering_pars_fragment:Np,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Hp,skinbase_vertex:Gp,skinning_pars_vertex:Vp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:Yp,specularmap_pars_fragment:qp,tonemapping_fragment:$p,tonemapping_pars_fragment:Zp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:v0,meshlambert_vert:_0,meshlambert_frag:x0,meshmatcap_vert:y0,meshmatcap_frag:M0,meshnormal_vert:w0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:D0,shadow_vert:I0,shadow_frag:L0,sprite_vert:U0,sprite_frag:N0},dt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Un={basic:{uniforms:nn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:nn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:nn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:nn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:nn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:nn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:nn([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:nn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:nn([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:nn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:nn([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:nn([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:nn([dt.lights,dt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Un.physical={uniforms:nn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ir={r:0,b:0,g:0},Ri=new Dn,F0=new ee;function O0(r,t,e,n,i,s,o){const a=new At(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const b=g(M);b===null?p(a,l):b&&b.isColor&&(p(b,1),_=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===oo)?(h===void 0&&(h=new J(new He(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Ss(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(_.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Ri)),h.material.toneMapped=Qt.getTransfer(b.colorSpace)!==re,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new J(new Ue(2,2),new ve({name:"BackgroundMaterial",uniforms:Ss(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Ir,Ch(r)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:y}}function B0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(x,E,I,U,B){let O=!1;const z=u(U,I,E);s!==z&&(s=z,c(s.object)),O=f(x,U,I,B),O&&g(x,U,I,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(x,E,I,U),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function u(x,E,I){const U=I.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let O=B[E.id];O===void 0&&(O={},B[E.id]=O);let z=O[U];return z===void 0&&(z=d(l()),O[U]=z),z}function d(x){const E=[],I=[],U=[];for(let B=0;B<e;B++)E[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:x,attributes:{},index:null}}function f(x,E,I,U){const B=s.attributes,O=E.attributes;let z=0;const Y=I.getAttributes();for(const F in Y)if(Y[F].location>=0){const et=B[F];let ct=O[F];if(ct===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor)),et===void 0||et.attribute!==ct||ct&&et.data!==ct.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function g(x,E,I,U){const B={},O=E.attributes;let z=0;const Y=I.getAttributes();for(const F in Y)if(Y[F].location>=0){let et=O[F];et===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(et=x.instanceColor));const ct={};ct.attribute=et,et&&et.data&&(ct.data=et.data),B[F]=ct,z++}s.attributes=B,s.attributesNum=z,s.index=U}function v(){const x=s.newAttributes;for(let E=0,I=x.length;E<I;E++)x[E]=0}function m(x){p(x,0)}function p(x,E){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[x]=1,U[x]===0&&(r.enableVertexAttribArray(x),U[x]=1),B[x]!==E&&(r.vertexAttribDivisor(x,E),B[x]=E)}function y(){const x=s.newAttributes,E=s.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==x[I]&&(r.disableVertexAttribArray(I),E[I]=0)}function M(x,E,I,U,B,O,z){z===!0?r.vertexAttribIPointer(x,E,I,B,O):r.vertexAttribPointer(x,E,I,U,B,O)}function _(x,E,I,U){v();const B=U.attributes,O=I.getAttributes(),z=E.defaultAttributeValues;for(const Y in O){const F=O[Y];if(F.location>=0){let $=B[Y];if($===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){const et=$.normalized,ct=$.itemSize,Et=t.get($);if(Et===void 0)continue;const Lt=Et.buffer,Jt=Et.type,$t=Et.bytesPerElement,K=Jt===r.INT||Jt===r.UNSIGNED_INT||$.gpuType===rl;if($.isInterleavedBufferAttribute){const Q=$.data,mt=Q.stride,Pt=$.offset;if(Q.isInstancedInterleavedBuffer){for(let vt=0;vt<F.locationSize;vt++)p(F.location+vt,Q.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<F.locationSize;vt++)m(F.location+vt);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let vt=0;vt<F.locationSize;vt++)M(F.location+vt,ct/F.locationSize,Jt,et,mt*$t,(Pt+ct/F.locationSize*vt)*$t,K)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q,$.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<F.locationSize;Q++)m(F.location+Q);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let Q=0;Q<F.locationSize;Q++)M(F.location+Q,ct/F.locationSize,Jt,et,ct*$t,ct/F.locationSize*Q*$t,K)}}else if(z!==void 0){const et=z[Y];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(F.location,et);break;case 3:r.vertexAttrib3fv(F.location,et);break;case 4:r.vertexAttrib4fv(F.location,et);break;default:r.vertexAttrib1fv(F.location,et)}}}}y()}function b(){P();for(const x in n){const E=n[x];for(const I in E){const U=E[I];for(const B in U)h(U[B].object),delete U[B];delete E[I]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const I in E){const U=E[I];for(const B in U)h(U[B].object),delete U[B];delete E[I]}delete n[x.id]}function R(x){for(const E in n){const I=n[E];if(I[x.id]===void 0)continue;const U=I[x.id];for(const B in U)h(U[B].object),delete U[B];delete I[x.id]}}function P(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function k0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function z0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Cn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!P)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:A}}function H0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Li,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=h(g,d,M,f);for(let b=0;b!==M;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function G0(r){let t=new WeakMap;function e(o,a){return a===ga?o.mapping=vs:a===va&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ga||a===va)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yd(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const us=4,gc=[.125,.215,.35,.446,.526,.582],Ni=20,Go=new Ml,vc=new At;let Vo=null,Wo=0,Xo=0,Yo=!1;const Ui=(1+Math.sqrt(5))/2,ls=1/Ui,_c=[new D(-Ui,ls,0),new D(Ui,ls,0),new D(-ls,0,Ui),new D(ls,0,Ui),new D(0,Ui,-ls),new D(0,Ui,ls),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],V0=new D;class Za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=V0}=s;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Wo,Xo),this._renderer.xr.enabled=Yo,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:an,format:Cn,colorSpace:Ms,depthBuffer:!1},i=xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(s)),this._blurMaterial=X0(s,t,e)}return i}_compileMaterial(t){const e=new J(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,n,i,s){const l=new on(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vc),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new We({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new J(new He,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(vc),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const b=this._cubeSize;Lr(i,_*b,M>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===vs||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Go)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_c[(i-s-1)%_c.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new J(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const p=[];let y=0;for(let R=0;R<Ni;++R){const P=R/v,w=Math.exp(-P*P/2);p.push(w),R===0?y+=w:R<m&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[i],b=3*_*(i>M-us?i-M+us:0),A=4*(this._cubeSize-_);Lr(e,b,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Go)}}function W0(r){const t=[],e=[],n=[];let i=r;const s=r-us+1+gc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-us?l=gc[o-r+us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,P=A>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(w,v*g*A),M.set(d,m*g*A);const x=[A,A,A,A,A,A];_.set(x,p*g*A)}const b=new be;b.setAttribute("position",new Fe(y,v)),b.setAttribute("uv",new Fe(M,m)),b.setAttribute("faceIndex",new Fe(_,p)),t.push(b),i>us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xc(r,t,e){const n=new je(r,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function X0(r,t,e){const n=new Float32Array(Ni),i=new D(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wl(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function yc(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Mc(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function Y0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ga||l===va,h=l===vs||l===_s;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Za(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Za(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $0(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,_=y.length;M<_;M+=3){const b=y[M+0],A=y[M+1],R=y[M+2];d.push(b,A,A,R,R,b)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const b=M+0,A=M+1,R=M+2;d.push(b,A,A,R,R,b)}}else return;const m=new(wh(d)?Rh:Ah)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Z0(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function j0(r,t,e){const n=new WeakMap,i=new de;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let b=a.attributes.position.count*_,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*A*4*u),P=new Sh(R,b,A,u);P.type=Rn,P.needsUpdate=!0;const w=_*4;for(let E=0;E<u;E++){const I=p[E],U=y[E],B=M[E],O=b*A*4*E;for(let z=0;z<I.count;z++){const Y=z*w;g===!0&&(i.fromBufferAttribute(I,z),R[O+Y+0]=i.x,R[O+Y+1]=i.y,R[O+Y+2]=i.z,R[O+Y+3]=0),v===!0&&(i.fromBufferAttribute(U,z),R[O+Y+4]=i.x,R[O+Y+5]=i.y,R[O+Y+6]=i.z,R[O+Y+7]=0),m===!0&&(i.fromBufferAttribute(B,z),R[O+Y+8]=i.x,R[O+Y+9]=i.y,R[O+Y+10]=i.z,R[O+Y+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new lt(b,A)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function J0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const zh=new Ke,wc=new gl(1,1),Hh=new Sh,Gh=new sd,Vh=new Dh,Sc=[],bc=[],Ec=new Float32Array(16),Tc=new Float32Array(9),Ac=new Float32Array(4);function As(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Sc[i];if(s===void 0&&(s=new Float32Array(i),Sc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Oe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Be(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function co(r,t){let e=bc[t];e===void 0&&(e=new Int32Array(t),bc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Q0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function tm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2fv(this.addr,t),Be(e,t)}}function em(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;r.uniform3fv(this.addr,t),Be(e,t)}}function nm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4fv(this.addr,t),Be(e,t)}}function im(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Ac.set(n),r.uniformMatrix2fv(this.addr,!1,Ac),Be(e,n)}}function sm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Tc.set(n),r.uniformMatrix3fv(this.addr,!1,Tc),Be(e,n)}}function rm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Ec.set(n),r.uniformMatrix4fv(this.addr,!1,Ec),Be(e,n)}}function om(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function am(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2iv(this.addr,t),Be(e,t)}}function lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3iv(this.addr,t),Be(e,t)}}function cm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4iv(this.addr,t),Be(e,t)}}function hm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function um(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2uiv(this.addr,t),Be(e,t)}}function dm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3uiv(this.addr,t),Be(e,t)}}function fm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4uiv(this.addr,t),Be(e,t)}}function pm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(wc.compareFunction=Mh,s=wc):s=zh,e.setTexture2D(t||s,i)}function mm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gh,i)}function gm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vh,i)}function vm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hh,i)}function _m(r){switch(r){case 5126:return Q0;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return vm}}function xm(r,t){r.uniform1fv(this.addr,t)}function ym(r,t){const e=As(t,this.size,2);r.uniform2fv(this.addr,e)}function Mm(r,t){const e=As(t,this.size,3);r.uniform3fv(this.addr,e)}function wm(r,t){const e=As(t,this.size,4);r.uniform4fv(this.addr,e)}function Sm(r,t){const e=As(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function bm(r,t){const e=As(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Em(r,t){const e=As(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Tm(r,t){r.uniform1iv(this.addr,t)}function Am(r,t){r.uniform2iv(this.addr,t)}function Rm(r,t){r.uniform3iv(this.addr,t)}function Cm(r,t){r.uniform4iv(this.addr,t)}function Pm(r,t){r.uniform1uiv(this.addr,t)}function Dm(r,t){r.uniform2uiv(this.addr,t)}function Im(r,t){r.uniform3uiv(this.addr,t)}function Lm(r,t){r.uniform4uiv(this.addr,t)}function Um(r,t,e){const n=this.cache,i=t.length,s=co(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||zh,s[o])}function Nm(r,t,e){const n=this.cache,i=t.length,s=co(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gh,s[o])}function Fm(r,t,e){const n=this.cache,i=t.length,s=co(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Vh,s[o])}function Om(r,t,e){const n=this.cache,i=t.length,s=co(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Hh,s[o])}function Bm(r){switch(r){case 5126:return xm;case 35664:return ym;case 35665:return Mm;case 35666:return wm;case 35674:return Sm;case 35675:return bm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Dm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}}class zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}}class Hm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Rc(r,t){r.seq.push(t),r.map[t.id]=t}function Gm(r,t,e){const n=r.name,i=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),o=qo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Rc(e,c===void 0?new km(a,r,t):new zm(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Hm(a),Rc(e,u)),e=u}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Gm(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Cc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Vm=37297;let Wm=0;function Xm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Pc=new Xt;function Ym(r){Qt._getMatrix(Pc,Qt.workingColorSpace,r);const t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(r)){case jr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Dc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Xm(r.getShaderSource(t),a)}else return s}function qm(r,t){const e=Ym(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $m(r,t){let e;switch(t){case oh:e="Linear";break;case ah:e="Reinhard";break;case lh:e="Cineon";break;case sl:e="ACESFilmic";break;case hh:e="AgX";break;case uh:e="Neutral";break;case ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new D;function Zm(){Qt.getLuminanceCoefficients(Ur);const r=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function jm(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jm(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Vs(r){return r!==""}function Ic(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(r){return r.replace(Qm,eg)}const tg=new Map;function eg(r,t){let e=Yt[t];if(e===void 0){const n=tg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ka(e)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(r){return r.replace(ng,ig)}function ig(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Nc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function sg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function ag(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case wu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function lg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=sg(e),c=rg(e),h=og(e),u=ag(e),d=lg(e),f=Km(e),g=jm(s),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==vi?$m("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Ka(o),o=Ic(o,e),o=Lc(o,e),a=Ka(a),a=Ic(a,e),a=Lc(a,e),o=Uc(o),a=Uc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,_=y+p+a,b=Cc(i,i.VERTEX_SHADER,M),A=Cc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,b),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(E){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",U=i.getShaderInfoLog(b)||"",B=i.getShaderInfoLog(A)||"",O=I.trim(),z=U.trim(),Y=B.trim();let F=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,b,A);else{const et=Dc(i,b,"vertex"),ct=Dc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+et+`
`+ct)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||Y==="")&&($=!1);$&&(E.diagnostics={runnable:F,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(b),i.deleteShader(A),P=new Yr(i,v),w=Jm(i,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,Vm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let hg=0;class ug{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dg(t),e.set(t,n)),n}}class dg{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}}function fg(r,t,e,n,i,s,o){const a=new Eh,l=new ug,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,x,E,I,U){const B=I.fog,O=U.geometry,z=w.isMeshStandardMaterial?I.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),F=Y&&Y.mapping===oo?Y.image.height:null,$=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=et!==void 0?et.length:0;let Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let Lt,Jt,$t,K;if($){const ie=Un[$];Lt=ie.vertexShader,Jt=ie.fragmentShader}else Lt=w.vertexShader,Jt=w.fragmentShader,l.update(w),$t=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);const Q=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Pt=U.isInstancedMesh===!0,vt=U.isBatchedMesh===!0,Zt=!!w.map,Pe=!!w.matcap,L=!!Y,ce=!!w.aoMap,Gt=!!w.lightMap,Ut=!!w.bumpMap,xt=!!w.normalMap,he=!!w.displacementMap,yt=!!w.emissiveMap,Vt=!!w.metalnessMap,Ee=!!w.roughnessMap,_e=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,V=w.iridescence>0,Z=w.sheen>0,tt=w.transmission>0,q=_e&&!!w.anisotropyMap,wt=C&&!!w.clearcoatMap,ot=C&&!!w.clearcoatNormalMap,_t=C&&!!w.clearcoatRoughnessMap,Rt=V&&!!w.iridescenceMap,st=V&&!!w.iridescenceThicknessMap,ft=Z&&!!w.sheenColorMap,Ft=Z&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,ht=!!w.specularColorMap,zt=!!w.specularIntensityMap,N=tt&&!!w.transmissionMap,nt=tt&&!!w.thicknessMap,at=!!w.gradientMap,Mt=!!w.alphaMap,it=w.alphaTest>0,j=!!w.alphaHash,Tt=!!w.extensions;let Wt=vi;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Wt=r.toneMapping);const pe={shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:Jt,defines:w.defines,customVertexShaderID:$t,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:vt,batchingColor:vt&&U._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&U.instanceColor!==null,instancingMorph:Pt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:Zt,matcap:Pe,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:F,aoMap:ce,lightMap:Gt,bumpMap:Ut,normalMap:xt,displacementMap:d&&he,emissiveMap:yt,normalMapObjectSpace:xt&&w.normalMapType===Tu,normalMapTangentSpace:xt&&w.normalMapType===ul,metalnessMap:Vt,roughnessMap:Ee,anisotropy:_e,anisotropyMap:q,clearcoat:C,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:_t,dispersion:S,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:Ft,specularMap:Ct,specularColorMap:ht,specularIntensityMap:zt,transmission:tt,transmissionMap:N,thicknessMap:nt,gradientMap:at,opaque:w.transparent===!1&&w.blending===fs&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:it,alphaHash:j,combine:w.combine,mapUv:Zt&&v(w.map.channel),aoMapUv:ce&&v(w.aoMap.channel),lightMapUv:Gt&&v(w.lightMap.channel),bumpMapUv:Ut&&v(w.bumpMap.channel),normalMapUv:xt&&v(w.normalMap.channel),displacementMapUv:he&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:Vt&&v(w.metalnessMap.channel),roughnessMapUv:Ee&&v(w.roughnessMap.channel),anisotropyMapUv:q&&v(w.anisotropyMap.channel),clearcoatMapUv:wt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(w.sheenRoughnessMap.channel),specularMapUv:Ct&&v(w.specularMap.channel),specularColorMapUv:ht&&v(w.specularColorMap.channel),specularIntensityMapUv:zt&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:nt&&v(w.thicknessMap.channel),alphaMapUv:Mt&&v(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xt||_e),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Zt||Mt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Et,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Zt&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ce,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Tt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&w.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)x.push(E),x.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(x,w),M(x,w),x.push(r.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function y(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function M(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const x=g[w.type];let E;if(x){const I=Un[x];E=Fn.clone(I.uniforms)}else E=w.uniforms;return E}function b(w,x){let E;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===x){E=B,++E.usedTimes;break}}return E===void 0&&(E=new cg(r,x,w,s),h.push(E)),E}function A(w){if(--w.usedTimes===0){const x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function pg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function mg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Fc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Oc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||mg),n.length>1&&n.sort(d||Fc),i.length>1&&i.sort(d||Fc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function gg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Oc,r.set(n,[o])):i>=s.length?(o=new Oc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function vg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new At};break;case"SpotLight":e={position:new D,direction:new D,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function _g(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let xg=0;function yg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Mg(r){const t=new vg,e=_g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new ee,o=new ee;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,_=0,b=0,A=0,R=0;c.sort(yg);for(let w=0,x=c.length;w<x;w++){const E=c[w],I=E.color,U=E.intensity,B=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],U);R++}else if(E.isDirectionalLight){const z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Y=E.shadow,F=e.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=z,f++}else if(E.isSpotLight){const z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(I).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[v]=z;const Y=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,Y.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,E.castShadow){const F=e.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=O,_++}v++}else if(E.isRectAreaLight){const z=t.get(E);z.color.copy(I).multiplyScalar(U),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=z,m++}else if(E.isPointLight){const z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){const Y=E.shadow,F=e.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=z,g++}else if(E.isHemisphereLight){const z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(U),z.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==b||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=b,P.numLightProbes=R,n.version=xg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Bc(r){const t=new Mg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function wg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Bc(r),t.set(i,[a])):s>=o.length?(a=new Bc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Eg(r,t,e){let n=new ml;const i=new lt,s=new lt,o=new de,a=new Bh({depthPacking:yh}),l=new Wd,c={},h=e.maxTextureSize,u={[ti]:Ze,[Ze]:ti,[Ce]:Ce},d=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new J(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=r.getRenderTarget(),x=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),I=r.state;I.setBlending($e),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==qn&&this.type===qn,B=p===qn&&this.type!==qn;for(let O=0,z=A.length;O<z;O++){const Y=A[O],F=Y.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const $=F.getFrameExtents();if(i.multiply($),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,F.mapSize.y=s.y)),F.map===null||U===!0||B===!0){const ct=this.type!==qn?{minFilter:Xe,magFilter:Xe}:{};F.map!==null&&F.map.dispose(),F.map=new je(i.x,i.y,ct),F.map.texture.name=Y.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();const et=F.getViewportCount();for(let ct=0;ct<et;ct++){const Et=F.getViewport(ct);o.set(s.x*Et.x,s.y*Et.y,s.x*Et.z,s.y*Et.w),I.viewport(o),F.updateMatrices(Y,ct),n=F.getFrustum(),_(R,P,F.camera,Y,this.type)}F.isPointLightShadow!==!0&&this.type===qn&&y(F,P),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,x,E)};function y(A,R){const P=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new je(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(R,null,P,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(R,null,P,f,v,null)}function M(A,R,P,w){let x=null;const E=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)x=E;else if(x=P.isPointLight===!0?l:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=x.uuid,U=R.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let O=B[U];O===void 0&&(O=x.clone(),B[U]=O,R.addEventListener("dispose",b)),x=O}if(x.visible=R.visible,x.wireframe=R.wireframe,w===qn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=r.properties.get(x);I.light=P}return x}function _(A,R,P,w,x){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const U=t.update(A),B=A.material;if(Array.isArray(B)){const O=U.groups;for(let z=0,Y=O.length;z<Y;z++){const F=O[z],$=B[F.materialIndex];if($&&$.visible){const et=M(A,$,w,x);A.onBeforeShadow(r,A,R,P,U,et,F),r.renderBufferDirect(P,null,U,et,A,F),A.onAfterShadow(r,A,R,P,U,et,F)}}}else if(B.visible){const O=M(A,B,w,x);A.onBeforeShadow(r,A,R,P,U,O,null),r.renderBufferDirect(P,null,U,O,A,null),A.onAfterShadow(r,A,R,P,U,O,null)}}const I=A.children;for(let U=0,B=I.length;U<B;U++)_(I[U],R,P,w,x)}function b(A){A.target.removeEventListener("dispose",b);for(const P in c){const w=c[P],x=A.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const Tg={[ca]:ha,[ua]:pa,[da]:ma,[gs]:fa,[ha]:ca,[pa]:ua,[ma]:da,[fa]:gs};function Ag(r,t){function e(){let N=!1;const nt=new de;let at=null;const Mt=new de(0,0,0,0);return{setMask:function(it){at!==it&&!N&&(r.colorMask(it,it,it,it),at=it)},setLocked:function(it){N=it},setClear:function(it,j,Tt,Wt,pe){pe===!0&&(it*=Wt,j*=Wt,Tt*=Wt),nt.set(it,j,Tt,Wt),Mt.equals(nt)===!1&&(r.clearColor(it,j,Tt,Wt),Mt.copy(nt))},reset:function(){N=!1,at=null,Mt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,at=null,Mt=null,it=null;return{setReversed:function(j){if(nt!==j){const Tt=t.get("EXT_clip_control");j?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),nt=j;const Wt=it;it=null,this.setClear(Wt)}},getReversed:function(){return nt},setTest:function(j){j?Q(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(j){at!==j&&!N&&(r.depthMask(j),at=j)},setFunc:function(j){if(nt&&(j=Tg[j]),Mt!==j){switch(j){case ca:r.depthFunc(r.NEVER);break;case ha:r.depthFunc(r.ALWAYS);break;case ua:r.depthFunc(r.LESS);break;case gs:r.depthFunc(r.LEQUAL);break;case da:r.depthFunc(r.EQUAL);break;case fa:r.depthFunc(r.GEQUAL);break;case pa:r.depthFunc(r.GREATER);break;case ma:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Mt=j}},setLocked:function(j){N=j},setClear:function(j){it!==j&&(nt&&(j=1-j),r.clearDepth(j),it=j)},reset:function(){N=!1,at=null,Mt=null,it=null,nt=!1}}}function i(){let N=!1,nt=null,at=null,Mt=null,it=null,j=null,Tt=null,Wt=null,pe=null;return{setTest:function(ie){N||(ie?Q(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(ie){nt!==ie&&!N&&(r.stencilMask(ie),nt=ie)},setFunc:function(ie,zn,In){(at!==ie||Mt!==zn||it!==In)&&(r.stencilFunc(ie,zn,In),at=ie,Mt=zn,it=In)},setOp:function(ie,zn,In){(j!==ie||Tt!==zn||Wt!==In)&&(r.stencilOp(ie,zn,In),j=ie,Tt=zn,Wt=In)},setLocked:function(ie){N=ie},setClear:function(ie){pe!==ie&&(r.clearStencil(ie),pe=ie)},reset:function(){N=!1,nt=null,at=null,Mt=null,it=null,j=null,Tt=null,Wt=null,pe=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,b=null,A=null,R=new At(0,0,0),P=0,w=!1,x=null,E=null,I=null,U=null,B=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=Y>=2);let $=null,et={};const ct=r.getParameter(r.SCISSOR_BOX),Et=r.getParameter(r.VIEWPORT),Lt=new de().fromArray(ct),Jt=new de().fromArray(Et);function $t(N,nt,at,Mt){const it=new Uint8Array(4),j=r.createTexture();r.bindTexture(N,j),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Tt=0;Tt<at;Tt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(nt,0,r.RGBA,1,1,Mt,0,r.RGBA,r.UNSIGNED_BYTE,it):r.texImage2D(nt+Tt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,it);return j}const K={};K[r.TEXTURE_2D]=$t(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=$t(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=$t(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=$t(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),o.setFunc(gs),Ut(!1),xt(Ul),Q(r.CULL_FACE),ce($e);function Q(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Pt(N,nt){return u[N]!==nt?(r.bindFramebuffer(N,nt),u[N]=nt,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=nt),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=nt),!0):!1}function vt(N,nt){let at=f,Mt=!1;if(N){at=d.get(nt),at===void 0&&(at=[],d.set(nt,at));const it=N.textures;if(at.length!==it.length||at[0]!==r.COLOR_ATTACHMENT0){for(let j=0,Tt=it.length;j<Tt;j++)at[j]=r.COLOR_ATTACHMENT0+j;at.length=it.length,Mt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,Mt=!0);Mt&&r.drawBuffers(at)}function Zt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Pe={[$n]:r.FUNC_ADD,[lu]:r.FUNC_SUBTRACT,[cu]:r.FUNC_REVERSE_SUBTRACT};Pe[hu]=r.MIN,Pe[uu]=r.MAX;const L={[oa]:r.ZERO,[du]:r.ONE,[fu]:r.SRC_COLOR,[aa]:r.SRC_ALPHA,[vu]:r.SRC_ALPHA_SATURATE,[sh]:r.DST_COLOR,[ih]:r.DST_ALPHA,[pu]:r.ONE_MINUS_SRC_COLOR,[la]:r.ONE_MINUS_SRC_ALPHA,[gu]:r.ONE_MINUS_DST_COLOR,[mu]:r.ONE_MINUS_DST_ALPHA,[_u]:r.CONSTANT_COLOR,[xu]:r.ONE_MINUS_CONSTANT_COLOR,[yu]:r.CONSTANT_ALPHA,[Mu]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(N,nt,at,Mt,it,j,Tt,Wt,pe,ie){if(N===$e){v===!0&&(mt(r.BLEND),v=!1);return}if(v===!1&&(Q(r.BLEND),v=!0),N!==nh){if(N!==m||ie!==w){if((p!==$n||_!==$n)&&(r.blendEquation(r.FUNC_ADD),p=$n,_=$n),ie)switch(N){case fs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ve:r.blendFunc(r.ONE,r.ONE);break;case Nl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ve:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,M=null,b=null,A=null,R.set(0,0,0),P=0,m=N,w=ie}return}it=it||nt,j=j||at,Tt=Tt||Mt,(nt!==p||it!==_)&&(r.blendEquationSeparate(Pe[nt],Pe[it]),p=nt,_=it),(at!==y||Mt!==M||j!==b||Tt!==A)&&(r.blendFuncSeparate(L[at],L[Mt],L[j],L[Tt]),y=at,M=Mt,b=j,A=Tt),(Wt.equals(R)===!1||pe!==P)&&(r.blendColor(Wt.r,Wt.g,Wt.b,pe),R.copy(Wt),P=pe),m=N,w=!1}function Gt(N,nt){N.side===Ce?mt(r.CULL_FACE):Q(r.CULL_FACE);let at=N.side===Ze;nt&&(at=!at),Ut(at),N.blending===fs&&N.transparent===!1?ce($e):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Mt=N.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(N){x!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),x=N)}function xt(N){N!==ou?(Q(r.CULL_FACE),N!==E&&(N===Ul?r.cullFace(r.BACK):N===au?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),E=N}function he(N){N!==I&&(z&&r.lineWidth(N),I=N)}function yt(N,nt,at){N?(Q(r.POLYGON_OFFSET_FILL),(U!==nt||B!==at)&&(r.polygonOffset(nt,at),U=nt,B=at)):mt(r.POLYGON_OFFSET_FILL)}function Vt(N){N?Q(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function Ee(N){N===void 0&&(N=r.TEXTURE0+O-1),$!==N&&(r.activeTexture(N),$=N)}function _e(N,nt,at){at===void 0&&($===null?at=r.TEXTURE0+O-1:at=$);let Mt=et[at];Mt===void 0&&(Mt={type:void 0,texture:void 0},et[at]=Mt),(Mt.type!==N||Mt.texture!==nt)&&($!==at&&(r.activeTexture(at),$=at),r.bindTexture(N,nt||K[N]),Mt.type=N,Mt.texture=nt)}function C(){const N=et[$];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){Lt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Lt.copy(N))}function Ft(N){Jt.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Jt.copy(N))}function Ct(N,nt){let at=c.get(nt);at===void 0&&(at=new WeakMap,c.set(nt,at));let Mt=at.get(N);Mt===void 0&&(Mt=r.getUniformBlockIndex(nt,N.name),at.set(N,Mt))}function ht(N,nt){const Mt=c.get(nt).get(N);l.get(nt)!==Mt&&(r.uniformBlockBinding(nt,Mt,N.__bindingPointIndex),l.set(nt,Mt))}function zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},$=null,et={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,b=null,A=null,R=new At(0,0,0),P=0,w=!1,x=null,E=null,I=null,U=null,B=null,Lt.set(0,0,r.canvas.width,r.canvas.height),Jt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:mt,bindFramebuffer:Pt,drawBuffers:vt,useProgram:Zt,setBlending:ce,setMaterial:Gt,setFlipSided:Ut,setCullFace:xt,setLineWidth:he,setPolygonOffset:yt,setScissorTest:Vt,activeTexture:Ee,bindTexture:_e,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:Rt,texImage3D:st,updateUBOMapping:Ct,uniformBlockBinding:ht,texStorage2D:ot,texStorage3D:_t,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:wt,scissor:ft,viewport:Ft,reset:zt}}function Rg(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Qr("canvas")}function v(C,S,V){let Z=1;const tt=_e(C);if((tt.width>V||tt.height>V)&&(Z=V/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(Z*tt.width),wt=Math.floor(Z*tt.height);u===void 0&&(u=g(q,wt));const ot=S?g(q,wt):u;return ot.width=q,ot.height=wt,ot.getContext("2d").drawImage(C,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+wt+")."),ot}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(C,S,V,Z,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8)),S===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),S===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8)),S===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),S===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),S===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),S===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),S===r.RGBA){const wt=tt?jr:Qt.getTransfer(Z);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=wt===re?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(C,S){let V;return C?S===null||S===zi||S===xs?V=r.DEPTH24_STENCIL8:S===Rn?V=r.DEPTH32F_STENCIL8:S===Ks&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zi||S===xs?V=r.DEPTH_COMPONENT24:S===Rn?V=r.DEPTH_COMPONENT32F:S===Ks&&(V=r.DEPTH_COMPONENT16),V}function b(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){const S=C.target;S.removeEventListener("dispose",A),P(S),S.isVideoTexture&&h.delete(S)}function R(C){const S=C.target;S.removeEventListener("dispose",R),x(S)}function P(C){const S=n.get(C);if(S.__webglInit===void 0)return;const V=C.source,Z=d.get(V);if(Z){const tt=Z[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(C),Object.keys(Z).length===0&&d.delete(V)}n.remove(C)}function w(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const V=C.source,Z=d.get(V);delete Z[S.__cacheKey],o.memory.textures--}function x(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let tt=0;tt<S.__webglFramebuffer[Z].length;tt++)r.deleteFramebuffer(S.__webglFramebuffer[Z][tt]);else r.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)r.deleteFramebuffer(S.__webglFramebuffer[Z]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=C.textures;for(let Z=0,tt=V.length;Z<tt;Z++){const q=n.get(V[Z]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(C)}let E=0;function I(){E=0}function U(){const C=E;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),E+=1,C}function B(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function O(C,S){const V=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+S)}function z(C,S){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){K(V,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+S)}function Y(C,S){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){K(V,C,S);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+S)}function F(C,S){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Q(V,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+S)}const $={[ei]:r.REPEAT,[Fi]:r.CLAMP_TO_EDGE,[_a]:r.MIRRORED_REPEAT},et={[Xe]:r.NEAREST,[bu]:r.NEAREST_MIPMAP_NEAREST,[ar]:r.NEAREST_MIPMAP_LINEAR,[wn]:r.LINEAR,[fo]:r.LINEAR_MIPMAP_NEAREST,[Oi]:r.LINEAR_MIPMAP_LINEAR},ct={[Au]:r.NEVER,[Lu]:r.ALWAYS,[Ru]:r.LESS,[Mh]:r.LEQUAL,[Cu]:r.EQUAL,[Iu]:r.GEQUAL,[Pu]:r.GREATER,[Du]:r.NOTEQUAL};function Et(C,S){if(S.type===Rn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===fo||S.magFilter===ar||S.magFilter===Oi||S.minFilter===wn||S.minFilter===fo||S.minFilter===ar||S.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,$[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,$[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,$[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,et[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xe||S.minFilter!==ar&&S.minFilter!==Oi||S.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Lt(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));const Z=S.source;let tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));const q=B(S);if(q!==C.__cacheKey){tt[q]===void 0&&(tt[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[q].usedTimes++;const wt=tt[C.__cacheKey];wt!==void 0&&(tt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&w(S)),C.__cacheKey=q,C.__webglTexture=tt[q].texture}return V}function Jt(C,S,V){return Math.floor(Math.floor(C/V)/S)}function $t(C,S,V,Z){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,V,Z,S.data);else{q.sort((st,ft)=>st.start-ft.start);let wt=0;for(let st=1;st<q.length;st++){const ft=q[wt],Ft=q[st],Ct=ft.start+ft.count,ht=Jt(Ft.start,S.width,4),zt=Jt(ft.start,S.width,4);Ft.start<=Ct+1&&ht===zt&&Jt(Ft.start+Ft.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Ft.start+Ft.count-ft.start):(++wt,q[wt]=Ft)}q.length=wt+1;const ot=r.getParameter(r.UNPACK_ROW_LENGTH),_t=r.getParameter(r.UNPACK_SKIP_PIXELS),Rt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let st=0,ft=q.length;st<ft;st++){const Ft=q[st],Ct=Math.floor(Ft.start/4),ht=Math.ceil(Ft.count/4),zt=Ct%S.width,N=Math.floor(Ct/S.width),nt=ht,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,zt,N,nt,at,V,Z,S.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ot),r.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),r.pixelStorei(r.UNPACK_SKIP_ROWS,Rt)}}function K(C,S,V){let Z=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=r.TEXTURE_3D);const tt=Lt(C,S),q=S.source;e.bindTexture(Z,C.__webglTexture,r.TEXTURE0+V);const wt=n.get(q);if(q.version!==wt.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const ot=Qt.getPrimaries(Qt.workingColorSpace),_t=S.colorSpace===Zn?null:Qt.getPrimaries(S.colorSpace),Rt=S.colorSpace===Zn||ot===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let st=v(S.image,!1,i.maxTextureSize);st=Ee(S,st);const ft=s.convert(S.format,S.colorSpace),Ft=s.convert(S.type);let Ct=M(S.internalFormat,ft,Ft,S.colorSpace,S.isVideoTexture);Et(Z,S);let ht;const zt=S.mipmaps,N=S.isVideoTexture!==!0,nt=wt.__version===void 0||tt===!0,at=q.dataReady,Mt=b(S,st);if(S.isDepthTexture)Ct=_(S.format===ys,S.type),nt&&(N?e.texStorage2D(r.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Ct,st.width,st.height,0,ft,Ft,null));else if(S.isDataTexture)if(zt.length>0){N&&nt&&e.texStorage2D(r.TEXTURE_2D,Mt,Ct,zt[0].width,zt[0].height);for(let it=0,j=zt.length;it<j;it++)ht=zt[it],N?at&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ht.width,ht.height,ft,Ft,ht.data):e.texImage2D(r.TEXTURE_2D,it,Ct,ht.width,ht.height,0,ft,Ft,ht.data);S.generateMipmaps=!1}else N?(nt&&e.texStorage2D(r.TEXTURE_2D,Mt,Ct,st.width,st.height),at&&$t(S,st,ft,Ft)):e.texImage2D(r.TEXTURE_2D,0,Ct,st.width,st.height,0,ft,Ft,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&nt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Ct,zt[0].width,zt[0].height,st.depth);for(let it=0,j=zt.length;it<j;it++)if(ht=zt[it],S.format!==Cn)if(ft!==null)if(N){if(at)if(S.layerUpdates.size>0){const Tt=mc(ht.width,ht.height,S.format,S.type);for(const Wt of S.layerUpdates){const pe=ht.data.subarray(Wt*Tt/ht.data.BYTES_PER_ELEMENT,(Wt+1)*Tt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,Wt,ht.width,ht.height,1,ft,pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,ht.width,ht.height,st.depth,ft,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,Ct,ht.width,ht.height,st.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,ht.width,ht.height,st.depth,ft,Ft,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,Ct,ht.width,ht.height,st.depth,0,ft,Ft,ht.data)}else{N&&nt&&e.texStorage2D(r.TEXTURE_2D,Mt,Ct,zt[0].width,zt[0].height);for(let it=0,j=zt.length;it<j;it++)ht=zt[it],S.format!==Cn?ft!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,it,Ct,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?at&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ht.width,ht.height,ft,Ft,ht.data):e.texImage2D(r.TEXTURE_2D,it,Ct,ht.width,ht.height,0,ft,Ft,ht.data)}else if(S.isDataArrayTexture)if(N){if(nt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Ct,st.width,st.height,st.depth),at)if(S.layerUpdates.size>0){const it=mc(st.width,st.height,S.format,S.type);for(const j of S.layerUpdates){const Tt=st.data.subarray(j*it/st.data.BYTES_PER_ELEMENT,(j+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,ft,Ft,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(S.isData3DTexture)N?(nt&&e.texStorage3D(r.TEXTURE_3D,Mt,Ct,st.width,st.height,st.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)):e.texImage3D(r.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(S.isFramebufferTexture){if(nt)if(N)e.texStorage2D(r.TEXTURE_2D,Mt,Ct,st.width,st.height);else{let it=st.width,j=st.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(r.TEXTURE_2D,Tt,Ct,it,j,0,ft,Ft,null),it>>=1,j>>=1}}else if(zt.length>0){if(N&&nt){const it=_e(zt[0]);e.texStorage2D(r.TEXTURE_2D,Mt,Ct,it.width,it.height)}for(let it=0,j=zt.length;it<j;it++)ht=zt[it],N?at&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ft,Ft,ht):e.texImage2D(r.TEXTURE_2D,it,Ct,ft,Ft,ht);S.generateMipmaps=!1}else if(N){if(nt){const it=_e(st);e.texStorage2D(r.TEXTURE_2D,Mt,Ct,it.width,it.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Ft,st)}else e.texImage2D(r.TEXTURE_2D,0,Ct,ft,Ft,st);m(S)&&p(Z),wt.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,V){if(S.image.length!==6)return;const Z=Lt(C,S),tt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const q=n.get(tt);if(tt.version!==q.__version||Z===!0){e.activeTexture(r.TEXTURE0+V);const wt=Qt.getPrimaries(Qt.workingColorSpace),ot=S.colorSpace===Zn?null:Qt.getPrimaries(S.colorSpace),_t=S.colorSpace===Zn||wt===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Rt&&!st?ft[j]=v(S.image[j],!0,i.maxCubemapSize):ft[j]=st?S.image[j].image:S.image[j],ft[j]=Ee(S,ft[j]);const Ft=ft[0],Ct=s.convert(S.format,S.colorSpace),ht=s.convert(S.type),zt=M(S.internalFormat,Ct,ht,S.colorSpace),N=S.isVideoTexture!==!0,nt=q.__version===void 0||Z===!0,at=tt.dataReady;let Mt=b(S,Ft);Et(r.TEXTURE_CUBE_MAP,S);let it;if(Rt){N&&nt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,zt,Ft.width,Ft.height);for(let j=0;j<6;j++){it=ft[j].mipmaps;for(let Tt=0;Tt<it.length;Tt++){const Wt=it[Tt];S.format!==Cn?Ct!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Wt.width,Wt.height,Ct,Wt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,zt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Wt.width,Wt.height,Ct,ht,Wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,zt,Wt.width,Wt.height,0,Ct,ht,Wt.data)}}}else{if(it=S.mipmaps,N&&nt){it.length>0&&Mt++;const j=_e(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,zt,j.width,j.height)}for(let j=0;j<6;j++)if(st){N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Ct,ht,ft[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,ft[j].width,ft[j].height,0,Ct,ht,ft[j].data);for(let Tt=0;Tt<it.length;Tt++){const pe=it[Tt].image[j].image;N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,pe.width,pe.height,Ct,ht,pe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,zt,pe.width,pe.height,0,Ct,ht,pe.data)}}else{N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,ht,ft[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,Ct,ht,ft[j]);for(let Tt=0;Tt<it.length;Tt++){const Wt=it[Tt];N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,Ct,ht,Wt.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,zt,Ct,ht,Wt.image[j])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),q.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function mt(C,S,V,Z,tt,q){const wt=s.convert(V.format,V.colorSpace),ot=s.convert(V.type),_t=M(V.internalFormat,wt,ot,V.colorSpace),Rt=n.get(S),st=n.get(V);if(st.__renderTarget=S,!Rt.__hasExternalTextures){const ft=Math.max(1,S.width>>q),Ft=Math.max(1,S.height>>q);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,_t,ft,Ft,S.depth,0,wt,ot,null):e.texImage2D(tt,q,_t,ft,Ft,0,wt,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),yt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,tt,st.__webglTexture,0,he(S)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,tt,st.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(C,S,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const Z=S.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,q=_(S.stencilBuffer,tt),wt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=he(S);yt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ot,q,S.width,S.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ot,q,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,q,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,C)}else{const Z=S.textures;for(let tt=0;tt<Z.length;tt++){const q=Z[tt],wt=s.convert(q.format,q.colorSpace),ot=s.convert(q.type),_t=M(q.internalFormat,wt,ot,q.colorSpace),Rt=he(S);V&&yt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Rt,_t,S.width,S.height):yt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Rt,_t,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,_t,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function vt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);const tt=Z.__webglTexture,q=he(S);if(S.depthTexture.format===js)yt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ys)yt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Zt(C){const S=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=Z}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Z=C.texture.mipmaps;Z&&Z.length>0?vt(S.__webglFramebuffer[0],C):vt(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=r.createRenderbuffer(),Pt(S.__webglDepthbuffer[Z],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,q)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Pt(S.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(C,S,V){const Z=n.get(C);S!==void 0&&mt(Z.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Zt(C)}function L(C){const S=C.texture,V=n.get(C),Z=n.get(S);C.addEventListener("dispose",R);const tt=C.textures,q=C.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=S.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let _t=0;_t<S.mipmaps.length;_t++)V.__webglFramebuffer[ot][_t]=r.createFramebuffer()}else V.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)V.__webglFramebuffer[ot]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(wt)for(let ot=0,_t=tt.length;ot<_t;ot++){const Rt=n.get(tt[ot]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){const _t=tt[ot];V.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const Rt=s.convert(_t.format,_t.colorSpace),st=s.convert(_t.type),ft=M(_t.internalFormat,Rt,st,_t.colorSpace,C.isXRRenderTarget===!0),Ft=he(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,ft,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Pt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Et(r.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)mt(V.__webglFramebuffer[ot][_t],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t);else mt(V.__webglFramebuffer[ot],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,_t=tt.length;ot<_t;ot++){const Rt=tt[ot],st=n.get(Rt);let ft=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),Et(ft,Rt),mt(V.__webglFramebuffer,C,Rt,r.COLOR_ATTACHMENT0+ot,ft,0),m(Rt)&&p(ft)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Et(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)mt(V.__webglFramebuffer[_t],C,S,r.COLOR_ATTACHMENT0,ot,_t);else mt(V.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,ot,0);m(S)&&p(ot),e.unbindTexture()}C.depthBuffer&&Zt(C)}function ce(C){const S=C.textures;for(let V=0,Z=S.length;V<Z;V++){const tt=S[V];if(m(tt)){const q=y(C),wt=n.get(tt).__webglTexture;e.bindTexture(q,wt),p(q),e.unbindTexture()}}}const Gt=[],Ut=[];function xt(C){if(C.samples>0){if(yt(C)===!1){const S=C.textures,V=C.width,Z=C.height;let tt=r.COLOR_BUFFER_BIT;const q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(C),ot=S.length>1;if(ot)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const _t=C.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);const st=n.get(S[Rt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,st,0)}r.blitFramebuffer(0,0,V,Z,0,0,V,Z,tt,r.NEAREST),l===!0&&(Gt.length=0,Ut.length=0,Gt.push(r.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(q),Ut.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ut)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);const st=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,st,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function he(C){return Math.min(i.maxSamples,C.samples)}function yt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(C){const S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ee(C,S){const V=C.colorSpace,Z=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ms&&V!==Zn&&(Qt.getTransfer(V)===re?(Z!==Cn||tt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function _e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=F,this.rebindTextures=Pe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=yt}function Cg(r,t){function e(n,i=Zn){let s;const o=Qt.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===ol)return r.UNSIGNED_SHORT_4_4_4_4;if(n===al)return r.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return r.BYTE;if(n===ph)return r.SHORT;if(n===Ks)return r.UNSIGNED_SHORT;if(n===rl)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===Rn)return r.FLOAT;if(n===an)return r.HALF_FLOAT;if(n===vh)return r.ALPHA;if(n===_h)return r.RGB;if(n===Cn)return r.RGBA;if(n===js)return r.DEPTH_COMPONENT;if(n===ys)return r.DEPTH_STENCIL;if(n===ao)return r.RED;if(n===ll)return r.RED_INTEGER;if(n===xh)return r.RG;if(n===cl)return r.RG_INTEGER;if(n===hl)return r.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===Xr)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===ya||n===Ma||n===wa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===ba||n===Ea)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Sa||n===ba)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===Ia||n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ta)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===Ha||n===Ga)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===za)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===Ya)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Va)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ve({vertexShader:Pg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Es{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Ig,p={},y=e.getContextAttributes();let M=null,_=null;const b=[],A=[],R=new lt;let P=null;const w=new on;w.viewport=new de;const x=new on;x.viewport=new de;const E=[w,x],I=new Jd;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=b[K];return Q===void 0&&(Q=new Uo,b[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=b[K];return Q===void 0&&(Q=new Uo,b[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=b[K];return Q===void 0&&(Q=new Uo,b[K]=Q),Q.getHandSpace()};function O(K){const Q=A.indexOf(K.inputSource);if(Q===-1)return;const mt=b[Q];mt!==void 0&&(mt.update(K.inputSource,K.frame,c||o),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<b.length;K++){const Q=A[K];Q!==null&&(A[K]=null,b[K].disconnect(Q))}U=null,B=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Pt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?ys:js,Pt=y.stencil?xs:zi);const Zt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new je(d.textureWidth,d.textureHeight,{format:Cn,type:Bn,depthTexture:new gl(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new je(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let Q=0;Q<K.removed.length;Q++){const mt=K.removed[Q],Pt=A.indexOf(mt);Pt>=0&&(A[Pt]=null,b[Pt].disconnect(mt))}for(let Q=0;Q<K.added.length;Q++){const mt=K.added[Q];let Pt=A.indexOf(mt);if(Pt===-1){for(let Zt=0;Zt<b.length;Zt++)if(Zt>=A.length){A.push(mt),Pt=Zt;break}else if(A[Zt]===null){A[Zt]=mt,Pt=Zt;break}if(Pt===-1)break}const vt=b[Pt];vt&&vt.connect(mt)}}const F=new D,$=new D;function et(K,Q,mt){F.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(mt.matrixWorld);const Pt=F.distanceTo($),vt=Q.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Pe=vt[14]/(vt[10]-1),L=vt[14]/(vt[10]+1),ce=(vt[9]+1)/vt[5],Gt=(vt[9]-1)/vt[5],Ut=(vt[8]-1)/vt[0],xt=(Zt[8]+1)/Zt[0],he=Pe*Ut,yt=Pe*xt,Vt=Pt/(-Ut+xt),Ee=Vt*-Ut;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ee),K.translateZ(Vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),vt[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const _e=Pe+Vt,C=L+Vt,S=he-Ee,V=yt+(Pt-Ee),Z=ce*L/C*_e,tt=Gt*L/C*_e;K.projectionMatrix.makePerspective(S,V,Z,tt,_e,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ct(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Q=K.near,mt=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),I.near=x.near=w.near=Q,I.far=x.far=w.far=mt,(U!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=K.layers.mask|6,w.layers.mask=I.layers.mask&3,x.layers.mask=I.layers.mask&5;const Pt=K.parent,vt=I.cameras;ct(I,Pt);for(let Zt=0;Zt<vt.length;Zt++)ct(vt[Zt],Pt);vt.length===2?et(I,w,x):I.projectionMatrix.copy(w.projectionMatrix),Et(K,I,Pt)};function Et(K,Q,mt){mt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ws*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let Lt=null;function Jt(K,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Pt=!1;mt.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let L=0;L<mt.length;L++){const ce=mt[L];let Gt=null;if(f!==null)Gt=f.getViewport(ce);else{const xt=u.getViewSubImage(d,ce);Gt=xt.viewport,L===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let Ut=E[L];Ut===void 0&&(Ut=new on,Ut.layers.enable(L),Ut.viewport=new de,E[L]=Ut),Ut.matrix.fromArray(ce.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(ce.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),L===0&&(I.matrix.copy(Ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(Ut)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const L=u.getDepthInformation(mt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<mt.length;L++){const ce=mt[L].camera;if(ce){let Gt=p[ce];Gt||(Gt=new Nh,p[ce]=Gt);const Ut=u.getCameraImage(ce);Gt.sourceTexture=Ut}}}}for(let mt=0;mt<b.length;mt++){const Pt=A[mt],vt=b[mt];Pt!==null&&vt!==void 0&&vt.update(Pt,Q,c||o)}Lt&&Lt(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const $t=new kh;$t.setAnimationLoop(Jt),this.setAnimationLoop=function(K){Lt=K},this.dispose=function(){}}}const Ci=new Dn,Ug=new ee;function Ng(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Ci)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fg(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(y,b);const A=t.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){const M=u();y.__bindingPointIndex=M;const _=r.createBuffer(),b=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,b,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=i[y.id],_=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let A=0,R=_.length;A<R;A++){const P=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,x=P.length;w<x;w++){const E=P[w];if(f(E,A,w,b)===!0){const I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let B=0;for(let O=0;O<U.length;O++){const z=U[O],Y=v(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,I+B,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,M,_,b){const A=y.value,R=M+"_"+_;if(b[R]===void 0)return typeof A=="number"||typeof A=="boolean"?b[R]=A:b[R]=A.clone(),!0;{const P=b[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return b[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){const M=y.uniforms;let _=0;const b=16;for(let R=0,P=M.length;R<P;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,E=w.length;x<E;x++){const I=w[x],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,O=U.length;B<O;B++){const z=U[B],Y=v(z),F=_%b,$=F%Y.boundary,et=F+$;_+=$,et!==0&&b-et<Y.storage&&(_+=b-et),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Y.storage}}}const A=_%b;return A>0&&(_+=b-A),y.__size=_,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Og{constructor(t={}){const{canvas:e=ju(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let b=!1;this._outputColorSpace=Le;let A=0,R=0,P=null,w=-1,x=null;const E=new de,I=new de;let U=null;const B=new At(0);let O=0,z=e.width,Y=e.height,F=1,$=null,et=null;const ct=new de(0,0,z,Y),Et=new de(0,0,z,Y);let Lt=!1;const Jt=new ml;let $t=!1,K=!1;const Q=new ee,mt=new D,Pt=new de,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Pe(){return P===null?F:1}let L=n;function ce(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",it,!1),L===null){const k="webgl2";if(L=ce(k,T),L===null)throw ce(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,Ut,xt,he,yt,Vt,Ee,_e,C,S,V,Z,tt,q,wt,ot,_t,Rt,st,ft,Ft,Ct,ht,zt;function N(){Gt=new q0(L),Gt.init(),Ct=new Cg(L,Gt),Ut=new z0(L,Gt,t,Ct),xt=new Ag(L,Gt),Ut.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),he=new K0(L),yt=new pg,Vt=new Rg(L,Gt,xt,yt,Ut,Ct,he),Ee=new G0(_),_e=new Y0(_),C=new ef(L),ht=new B0(L,C),S=new $0(L,C,he,ht),V=new J0(L,S,C,he),st=new j0(L,Ut,Vt),ot=new H0(yt),Z=new fg(_,Ee,_e,Gt,Ut,ht,ot),tt=new Ng(_,yt),q=new gg,wt=new wg(Gt),Rt=new O0(_,Ee,_e,xt,V,f,l),_t=new Eg(_,V,Ut),zt=new Fg(L,he,Ut,xt),ft=new k0(L,Gt,he),Ft=new Z0(L,Gt,he),he.programs=Z.programs,_.capabilities=Ut,_.extensions=Gt,_.properties=yt,_.renderLists=q,_.shadowMap=_t,_.state=xt,_.info=he}N();const nt=new Lg(_,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(z,Y,!1))},this.getSize=function(T){return T.set(z,Y)},this.setSize=function(T,k,W=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,Y=k,e.width=Math.floor(T*F),e.height=Math.floor(k*F),W===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(z*F,Y*F).floor()},this.setDrawingBufferSize=function(T,k,W){z=T,Y=k,F=W,e.width=Math.floor(T*W),e.height=Math.floor(k*W),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,k,W,X){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,k,W,X),xt.viewport(E.copy(ct).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,k,W,X){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,k,W,X),xt.scissor(I.copy(Et).multiplyScalar(F).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(T){xt.setScissorTest(Lt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,W=!0){let X=0;if(T){let H=!1;if(P!==null){const rt=P.texture.format;H=rt===hl||rt===cl||rt===ll}if(H){const rt=P.texture.type,pt=rt===Bn||rt===zi||rt===Ks||rt===xs||rt===ol||rt===al,St=Rt.getClearColor(),gt=Rt.getClearAlpha(),Bt=St.r,Ht=St.g,It=St.b;pt?(g[0]=Bt,g[1]=Ht,g[2]=It,g[3]=gt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Bt,v[1]=Ht,v[2]=It,v[3]=gt,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}k&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Rt.dispose(),q.dispose(),wt.dispose(),yt.dispose(),Ee.dispose(),_e.dispose(),V.dispose(),ht.dispose(),zt.dispose(),Z.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",In),nt.removeEventListener("sessionend",Rl),wi.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=he.autoReset,k=_t.enabled,W=_t.autoUpdate,X=_t.needsUpdate,H=_t.type;N(),he.autoReset=T,_t.enabled=k,_t.autoUpdate=W,_t.needsUpdate=X,_t.type=H}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){const k=T.target;k.removeEventListener("dispose",j),Tt(k)}function Tt(T){Wt(T),yt.remove(T)}function Wt(T){const k=yt.get(T).programs;k!==void 0&&(k.forEach(function(W){Z.releaseProgram(W)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,W,X,H,rt){k===null&&(k=vt);const pt=H.isMesh&&H.matrixWorld.determinant()<0,St=tu(T,k,W,X,H);xt.setMaterial(X,pt);let gt=W.index,Bt=1;if(X.wireframe===!0){if(gt=S.getWireframeAttribute(W),gt===void 0)return;Bt=2}const Ht=W.drawRange,It=W.attributes.position;let Kt=Ht.start*Bt,ue=(Ht.start+Ht.count)*Bt;rt!==null&&(Kt=Math.max(Kt,rt.start*Bt),ue=Math.min(ue,(rt.start+rt.count)*Bt)),gt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,gt.count)):It!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,It.count));const Te=ue-Kt;if(Te<0||Te===1/0)return;ht.setup(H,X,St,W,gt);let xe,fe=ft;if(gt!==null&&(xe=C.get(gt),fe=Ft,fe.setIndex(xe)),H.isMesh)X.wireframe===!0?(xt.setLineWidth(X.wireframeLinewidth*Pe()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(H.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),xt.setLineWidth(Nt*Pe()),H.isLineSegments?fe.setMode(L.LINES):H.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else H.isPoints?fe.setMode(L.POINTS):H.isSprite&&fe.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Nt=H._multiDrawStarts,we=H._multiDrawCounts,te=H._multiDrawCount,cn=gt?C.get(gt).bytesPerElement:1,Vi=yt.get(X).currentProgram.getUniforms();for(let hn=0;hn<te;hn++)Vi.setValue(L,"_gl_DrawID",hn),fe.render(Nt[hn]/cn,we[hn])}else if(H.isInstancedMesh)fe.renderInstances(Kt,Te,H.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Nt);fe.renderInstances(Kt,Te,we)}else fe.render(Kt,Te)};function pe(T,k,W){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,or(T,k,W),T.side=ti,T.needsUpdate=!0,or(T,k,W),T.side=Ce):or(T,k,W)}this.compile=function(T,k,W=null){W===null&&(W=T),p=wt.get(W),p.init(k),M.push(p),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const X=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const rt=H.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const St=rt[pt];pe(St,W,H),X.add(St)}else pe(rt,W,H),X.add(rt)}),p=M.pop(),X},this.compileAsync=function(T,k,W=null){const X=this.compile(T,k,W);return new Promise(H=>{function rt(){if(X.forEach(function(pt){yt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){H(T);return}setTimeout(rt,10)}Gt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ie=null;function zn(T){ie&&ie(T)}function In(){wi.stop()}function Rl(){wi.start()}const wi=new kh;wi.setAnimationLoop(zn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(T){ie=T,nt.setAnimationLoop(T),T===null?wi.stop():wi.start()},nt.addEventListener("sessionstart",In),nt.addEventListener("sessionend",Rl),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,P),p=wt.get(T,M.length),p.init(k),M.push(p),Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Jt.setFromProjectionMatrix(Q,Nn,k.reversedDepth),K=this.localClippingEnabled,$t=ot.init(this.clippingPlanes,K),m=q.get(T,y.length),m.init(),y.push(m),nt.enabled===!0&&nt.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&ho(rt,k,-1/0,_.sortObjects)}ho(T,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,et),Zt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(m,T),this.info.render.frame++,$t===!0&&ot.beginShadows();const W=p.state.shadowsArray;_t.render(W,T,k),$t===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const rt=k.cameras;if(H.length>0)for(let pt=0,St=rt.length;pt<St;pt++){const gt=rt[pt];Pl(X,H,T,gt)}Zt&&Rt.render(T);for(let pt=0,St=rt.length;pt<St;pt++){const gt=rt[pt];Cl(m,T,gt,gt.viewport)}}else H.length>0&&Pl(X,H,T,k),Zt&&Rt.render(T),Cl(m,T,k);P!==null&&R===0&&(Vt.updateMultisampleRenderTarget(P),Vt.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,k),ht.resetDefaultState(),w=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],$t===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ho(T,k,W,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Jt.intersectsSprite(T)){X&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);const pt=V.update(T),St=T.material;St.visible&&m.push(T,pt,St,W,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Jt.intersectsObject(T))){const pt=V.update(T),St=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Pt.copy(pt.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(St)){const gt=pt.groups;for(let Bt=0,Ht=gt.length;Bt<Ht;Bt++){const It=gt[Bt],Kt=St[It.materialIndex];Kt&&Kt.visible&&m.push(T,pt,Kt,W,Pt.z,It)}}else St.visible&&m.push(T,pt,St,W,Pt.z,null)}}const rt=T.children;for(let pt=0,St=rt.length;pt<St;pt++)ho(rt[pt],k,W,X)}function Cl(T,k,W,X){const H=T.opaque,rt=T.transmissive,pt=T.transparent;p.setupLightsView(W),$t===!0&&ot.setGlobalState(_.clippingPlanes,W),X&&xt.viewport(E.copy(X)),H.length>0&&rr(H,k,W),rt.length>0&&rr(rt,k,W),pt.length>0&&rr(pt,k,W),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Pl(T,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new je(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?an:Bn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[X.id],pt=X.viewport||E;rt.setSize(pt.z*_.transmissionResolutionScale,pt.w*_.transmissionResolutionScale);const St=_.getRenderTarget(),gt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(rt),_.getClearColor(B),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&Rt.render(W);const Ht=_.toneMapping;_.toneMapping=vi;const It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),$t===!0&&ot.setGlobalState(_.clippingPlanes,X),rr(T,W,X),Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ue=0,Te=k.length;ue<Te;ue++){const xe=k[ue],fe=xe.object,Nt=xe.geometry,we=xe.material,te=xe.group;if(we.side===Ce&&fe.layers.test(X.layers)){const cn=we.side;we.side=Ze,we.needsUpdate=!0,Dl(fe,W,X,Nt,we,te),we.side=cn,we.needsUpdate=!0,Kt=!0}}Kt===!0&&(Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt))}_.setRenderTarget(St,gt,Bt),_.setClearColor(B,O),It!==void 0&&(X.viewport=It),_.toneMapping=Ht}function rr(T,k,W){const X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,rt=T.length;H<rt;H++){const pt=T[H],St=pt.object,gt=pt.geometry,Bt=pt.group;let Ht=pt.material;Ht.allowOverride===!0&&X!==null&&(Ht=X),St.layers.test(W.layers)&&Dl(St,k,W,gt,Ht,Bt)}}function Dl(T,k,W,X,H,rt){T.onBeforeRender(_,k,W,X,H,rt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,k,W,X,T,rt),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=Ze,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,rt),H.side=ti,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,rt),H.side=Ce):_.renderBufferDirect(W,k,X,H,T,rt),T.onAfterRender(_,k,W,X,H,rt)}function or(T,k,W){k.isScene!==!0&&(k=vt);const X=yt.get(T),H=p.state.lights,rt=p.state.shadowsArray,pt=H.state.version,St=Z.getParameters(T,H.state,rt,k,W),gt=Z.getProgramCacheKey(St);let Bt=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?_e:Ee).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",j),Bt=new Map,X.programs=Bt);let Ht=Bt.get(gt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===pt)return Ll(T,St),Ht}else St.uniforms=Z.getUniforms(T),T.onBeforeCompile(St,_),Ht=Z.acquireProgram(St,gt),Bt.set(gt,Ht),X.uniforms=St.uniforms;const It=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=ot.uniform),Ll(T,St),X.needsLights=nu(T),X.lightsStateVersion=pt,X.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Il(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ll(T,k){const W=yt.get(T);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function tu(T,k,W,X,H){k.isScene!==!0&&(k=vt),Vt.resetTextureUnits();const rt=k.fog,pt=X.isMeshStandardMaterial?k.environment:null,St=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ms,gt=(X.isMeshStandardMaterial?_e:Ee).get(X.envMap||pt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let Te=vi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=_.toneMapping);const xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=xe!==void 0?xe.length:0,Nt=yt.get(X),we=p.state.lights;if($t===!0&&(K===!0||T!==x)){const Je=T===x&&X.id===w;ot.setState(X,T,Je)}let te=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==we.state.version||Nt.outputColorSpace!==St||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==gt||X.fog===!0&&Nt.fog!==rt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Bt||Nt.vertexTangents!==Ht||Nt.morphTargets!==It||Nt.morphNormals!==Kt||Nt.morphColors!==ue||Nt.toneMapping!==Te||Nt.morphTargetsCount!==fe)&&(te=!0):(te=!0,Nt.__version=X.version);let cn=Nt.currentProgram;te===!0&&(cn=or(X,k,H));let Vi=!1,hn=!1,Rs=!1;const Se=cn.getUniforms(),mn=Nt.uniforms;if(xt.useProgram(cn.program)&&(Vi=!0,hn=!0,Rs=!0),X.id!==w&&(w=X.id,hn=!0),Vi||x!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(L,"projectionMatrix",T.projectionMatrix),Se.setValue(L,"viewMatrix",T.matrixWorldInverse);const rn=Se.map.cameraPosition;rn!==void 0&&rn.setValue(L,mt.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,hn=!0,Rs=!0)}if(H.isSkinnedMesh){Se.setOptional(L,H,"bindMatrix"),Se.setOptional(L,H,"bindMatrixInverse");const Je=H.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Se.setValue(L,"boneTexture",Je.boneTexture,Vt))}H.isBatchedMesh&&(Se.setOptional(L,H,"batchingTexture"),Se.setValue(L,"batchingTexture",H._matricesTexture,Vt),Se.setOptional(L,H,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",H._indirectTexture,Vt),Se.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",H._colorsTexture,Vt));const gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&st.update(H,W,cn),(hn||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,Se.setValue(L,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mn.envMap.value=gt,mn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),hn&&(Se.setValue(L,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&eu(mn,Rs),rt&&X.fog===!0&&tt.refreshFogUniforms(mn,rt),tt.refreshMaterialUniforms(mn,X,F,Y,p.state.transmissionRenderTarget[T.id]),Yr.upload(L,Il(Nt),mn,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(L,Il(Nt),mn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(L,"center",H.center),Se.setValue(L,"modelViewMatrix",H.modelViewMatrix),Se.setValue(L,"normalMatrix",H.normalMatrix),Se.setValue(L,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Je=X.uniformsGroups;for(let rn=0,uo=Je.length;rn<uo;rn++){const Si=Je[rn];zt.update(Si,cn),zt.bind(Si,cn)}}return cn}function eu(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function nu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,k,W){const X=yt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),yt.get(T.texture).__webglTexture=k,yt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const W=yt.get(T);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const iu=L.createFramebuffer();this.setRenderTarget=function(T,k=0,W=0){P=T,A=k,R=W;let X=!0,H=null,rt=!1,pt=!1;if(T){const gt=yt.get(T);if(gt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(gt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Vt.rebindTextures(T,yt.get(T.texture).__webglTexture,yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const It=T.depthTexture;if(gt.__boundDepthTexture!==It){if(It!==null&&yt.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}const Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);const Ht=yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?H=Ht[k][W]:H=Ht[k],rt=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?H=yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[W]:H=Ht,E.copy(T.viewport),I.copy(T.scissor),U=T.scissorTest}else E.copy(ct).multiplyScalar(F).floor(),I.copy(Et).multiplyScalar(F).floor(),U=Lt;if(W!==0&&(H=iu),xt.bindFramebuffer(L.FRAMEBUFFER,H)&&X&&xt.drawBuffers(T,H),xt.viewport(E),xt.scissor(I),xt.setScissorTest(U),rt){const gt=yt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,gt.__webglTexture,W)}else if(pt){const gt=k;for(let Bt=0;Bt<T.textures.length;Bt++){const Ht=yt.get(T.textures[Bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,W,gt)}}else if(T!==null&&W!==0){const gt=yt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(T,k,W,X,H,rt,pt,St=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),gt){xt.bindFramebuffer(L.FRAMEBUFFER,gt);try{const Bt=T.textures[St],Ht=Bt.format,It=Bt.type;if(!Ut.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+St),L.readPixels(k,W,X,H,Ct.convert(Ht),Ct.convert(It),rt))}finally{const Bt=P!==null?yt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,k,W,X,H,rt,pt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),gt)if(k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H){xt.bindFramebuffer(L.FRAMEBUFFER,gt);const Bt=T.textures[St],Ht=Bt.format,It=Bt.type;if(!Ut.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,rt.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+St),L.readPixels(k,W,X,H,Ct.convert(Ht),Ct.convert(It),0);const ue=P!==null?yt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,ue);const Te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ju(L,Te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,rt),L.deleteBuffer(Kt),L.deleteSync(Te),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,W=0){const X=Math.pow(2,-W),H=Math.floor(T.image.width*X),rt=Math.floor(T.image.height*X),pt=k!==null?k.x:0,St=k!==null?k.y:0;Vt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,pt,St,H,rt),xt.unbindTexture()};const su=L.createFramebuffer(),ru=L.createFramebuffer();this.copyTextureToTexture=function(T,k,W=null,X=null,H=0,rt=null){rt===null&&(H!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=H,H=0):rt=0);let pt,St,gt,Bt,Ht,It,Kt,ue,Te;const xe=T.isCompressedTexture?T.mipmaps[rt]:T.image;if(W!==null)pt=W.max.x-W.min.x,St=W.max.y-W.min.y,gt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Ht=W.min.y,It=W.isBox3?W.min.z:0;else{const gn=Math.pow(2,-H);pt=Math.floor(xe.width*gn),St=Math.floor(xe.height*gn),T.isDataArrayTexture?gt=xe.depth:T.isData3DTexture?gt=Math.floor(xe.depth*gn):gt=1,Bt=0,Ht=0,It=0}X!==null?(Kt=X.x,ue=X.y,Te=X.z):(Kt=0,ue=0,Te=0);const fe=Ct.convert(k.format),Nt=Ct.convert(k.type);let we;k.isData3DTexture?(Vt.setTexture3D(k,0),we=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),we=L.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),we=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const te=L.getParameter(L.UNPACK_ROW_LENGTH),cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vi=L.getParameter(L.UNPACK_SKIP_PIXELS),hn=L.getParameter(L.UNPACK_SKIP_ROWS),Rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,It);const Se=T.isDataArrayTexture||T.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const gn=yt.get(T),Je=yt.get(k),rn=yt.get(gn.__renderTarget),uo=yt.get(Je.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,rn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,uo.__webglFramebuffer);for(let Si=0;Si<gt;Si++)Se&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(T).__webglTexture,H,It+Si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,rt,Te+Si)),L.blitFramebuffer(Bt,Ht,pt,St,Kt,ue,pt,St,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||yt.has(T)){const gn=yt.get(T),Je=yt.get(k);xt.bindFramebuffer(L.READ_FRAMEBUFFER,su),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ru);for(let rn=0;rn<gt;rn++)Se?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,H,It+rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,H),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,rt,Te+rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,rt),H!==0?L.blitFramebuffer(Bt,Ht,pt,St,Kt,ue,pt,St,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(we,rt,Kt,ue,Te+rn,Bt,Ht,pt,St):L.copyTexSubImage2D(we,rt,Kt,ue,Bt,Ht,pt,St);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(we,rt,Kt,ue,Te,pt,St,gt,fe,Nt,xe.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(we,rt,Kt,ue,Te,pt,St,gt,fe,xe.data):L.texSubImage3D(we,rt,Kt,ue,Te,pt,St,gt,fe,Nt,xe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,rt,Kt,ue,pt,St,fe,Nt,xe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,rt,Kt,ue,xe.width,xe.height,fe,xe.data):L.texSubImage2D(L.TEXTURE_2D,rt,Kt,ue,pt,St,fe,Nt,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,te),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vi),L.pixelStorei(L.UNPACK_SKIP_ROWS,hn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rs),rt===0&&k.generateMipmaps&&L.generateMipmap(we),xt.unbindTexture()},this.initRenderTarget=function(T){yt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const Bi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Mi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bg=new Ml(-1,1,1,-1,0,1);class kg extends be{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const zg=new kg;class ir{constructor(t){this._mesh=new J(zg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wh extends Mi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fn.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ir(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kc extends Mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Hg extends Mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Gg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wh(Bi),this.copyPass.material.blending=$e,this.clock=new Qd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kc!==void 0&&(o instanceof kc?n=!0:o instanceof Hg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Vg extends Mi{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Wg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bs extends Mi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(s,o,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new je(s,o,{type:an});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new je(s,o,{type:an});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Wg;this.highPassUniforms=Fn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fn.clone(Bi.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:Bi.vertexShader,fragmentShader:Bi.fragmentShader,blending:Ve,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new ir(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}bs.BlurDirectionX=new lt(1,0);bs.BlurDirectionY=new lt(0,1);const Nr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xg extends Mi{constructor(){super(),this.uniforms=Fn.clone(Nr.uniforms),this.material=new Gd({name:Nr.name,uniforms:this.uniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ch&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Yg{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=t-d,v=e-f;let m,p;g>v?(m=1,p=0):(m=0,p=1);const y=g-m+h,M=v-p+h,_=g-1+2*h,b=v-1+2*h,A=l&255,R=c&255,P=this.perm[A+this.perm[R]]%12,w=this.perm[A+m+this.perm[R+p]]%12,x=this.perm[A+1+this.perm[R+1]]%12;let E=.5-g*g-v*v;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[P],g,v));let I=.5-y*y-M*M;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[w],y,M));let U=.5-_*_-b*b;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[x],_,b)),70*(n+i+s)}noise3d(t,e,n){let i,s,o,a;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,g=(h+u+d)*f,v=h-g,m=u-g,p=d-g,y=t-v,M=e-m,_=n-p;let b,A,R,P,w,x;y>=M?M>=_?(b=1,A=0,R=0,P=1,w=1,x=0):y>=_?(b=1,A=0,R=0,P=1,w=0,x=1):(b=0,A=0,R=1,P=1,w=0,x=1):M<_?(b=0,A=0,R=1,P=0,w=1,x=1):y<_?(b=0,A=1,R=0,P=0,w=1,x=1):(b=0,A=1,R=0,P=1,w=1,x=0);const E=y-b+f,I=M-A+f,U=_-R+f,B=y-P+2*f,O=M-w+2*f,z=_-x+2*f,Y=y-1+3*f,F=M-1+3*f,$=_-1+3*f,et=h&255,ct=u&255,Et=d&255,Lt=this.perm[et+this.perm[ct+this.perm[Et]]]%12,Jt=this.perm[et+b+this.perm[ct+A+this.perm[Et+R]]]%12,$t=this.perm[et+P+this.perm[ct+w+this.perm[Et+x]]]%12,K=this.perm[et+1+this.perm[ct+1+this.perm[Et+1]]]%12;let Q=.6-y*y-M*M-_*_;Q<0?i=0:(Q*=Q,i=Q*Q*this._dot3(this.grad3[Lt],y,M,_));let mt=.6-E*E-I*I-U*U;mt<0?s=0:(mt*=mt,s=mt*mt*this._dot3(this.grad3[Jt],E,I,U));let Pt=.6-B*B-O*O-z*z;Pt<0?o=0:(Pt*=Pt,o=Pt*Pt*this._dot3(this.grad3[$t],B,O,z));let vt=.6-Y*Y-F*F-$*$;return vt<0?a=0:(vt*=vt,a=vt*vt*this._dot3(this.grad3[K],Y,F,$)),32*(i+s+o+a)}noise4d(t,e,n,i){const s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,g;const v=(t+e+n+i)*l,m=Math.floor(t+v),p=Math.floor(e+v),y=Math.floor(n+v),M=Math.floor(i+v),_=(m+p+y+M)*c,b=m-_,A=p-_,R=y-_,P=M-_,w=t-b,x=e-A,E=n-R,I=i-P,U=w>x?32:0,B=w>E?16:0,O=x>E?8:0,z=w>I?4:0,Y=x>I?2:0,F=E>I?1:0,$=U+B+O+z+Y+F,et=o[$][0]>=3?1:0,ct=o[$][1]>=3?1:0,Et=o[$][2]>=3?1:0,Lt=o[$][3]>=3?1:0,Jt=o[$][0]>=2?1:0,$t=o[$][1]>=2?1:0,K=o[$][2]>=2?1:0,Q=o[$][3]>=2?1:0,mt=o[$][0]>=1?1:0,Pt=o[$][1]>=1?1:0,vt=o[$][2]>=1?1:0,Zt=o[$][3]>=1?1:0,Pe=w-et+c,L=x-ct+c,ce=E-Et+c,Gt=I-Lt+c,Ut=w-Jt+2*c,xt=x-$t+2*c,he=E-K+2*c,yt=I-Q+2*c,Vt=w-mt+3*c,Ee=x-Pt+3*c,_e=E-vt+3*c,C=I-Zt+3*c,S=w-1+4*c,V=x-1+4*c,Z=E-1+4*c,tt=I-1+4*c,q=m&255,wt=p&255,ot=y&255,_t=M&255,Rt=a[q+a[wt+a[ot+a[_t]]]]%32,st=a[q+et+a[wt+ct+a[ot+Et+a[_t+Lt]]]]%32,ft=a[q+Jt+a[wt+$t+a[ot+K+a[_t+Q]]]]%32,Ft=a[q+mt+a[wt+Pt+a[ot+vt+a[_t+Zt]]]]%32,Ct=a[q+1+a[wt+1+a[ot+1+a[_t+1]]]]%32;let ht=.6-w*w-x*x-E*E-I*I;ht<0?h=0:(ht*=ht,h=ht*ht*this._dot4(s[Rt],w,x,E,I));let zt=.6-Pe*Pe-L*L-ce*ce-Gt*Gt;zt<0?u=0:(zt*=zt,u=zt*zt*this._dot4(s[st],Pe,L,ce,Gt));let N=.6-Ut*Ut-xt*xt-he*he-yt*yt;N<0?d=0:(N*=N,d=N*N*this._dot4(s[ft],Ut,xt,he,yt));let nt=.6-Vt*Vt-Ee*Ee-_e*_e-C*C;nt<0?f=0:(nt*=nt,f=nt*nt*this._dot4(s[Ft],Vt,Ee,_e,C));let at=.6-S*S-V*V-Z*Z-tt*tt;return at<0?g=0:(at*=at,g=at*at*this._dot4(s[Ct],S,V,Z,tt)),27*(h+u+d+f+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}}const Fr={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new lt},cameraProjectionMatrix:{value:new ee},cameraInverseProjectionMatrix:{value:new ee},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Or={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},Br={uniforms:{tDiffuse:{value:null},resolution:{value:new lt}},vertexShader:`varying vec2 vUv;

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

		}`};class Kn extends Mi{constructor(t,e,n=512,i=512,s=32){super(),this.width=n,this.height=i,this.clear=!0,this.needsSwap=!1,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(s),this._generateRandomKernelRotations();const o=new gl;o.format=ys,o.type=xs,this.normalRenderTarget=new je(this.width,this.height,{minFilter:Xe,magFilter:Xe,type:an,depthTexture:o}),this.ssaoRenderTarget=new je(this.width,this.height,{type:an}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new ve({defines:Object.assign({},Fr.defines),uniforms:Fn.clone(Fr.uniforms),vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,blending:$e}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Vd,this.normalMaterial.blending=$e,this.blurMaterial=new ve({defines:Object.assign({},Br.defines),uniforms:Fn.clone(Br.uniforms),vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new ve({defines:Object.assign({},Or.defines),uniforms:Fn.clone(Or.uniforms),vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,blending:$e}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ve({uniforms:Fn.clone(Bi.uniforms),vertexShader:Bi.vertexShader,fragmentShader:Bi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:sh,blendDst:oa,blendEquation:$n,blendSrcAlpha:ih,blendDstAlpha:oa,blendEquationAlpha:$n}),this._fsQuad=new ir(null),this._originalClearColor=new At}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(t,e,n){switch(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case Kn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Kn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Kn.OUTPUT.Depth:this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case Kn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case Kn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=nh,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(t,e){this.width=t,this.height=e,this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_generateSampleKernel(t){const e=this.kernel;for(let n=0;n<t;n++){const i=new D;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let s=n/t;s=Ku.lerp(.1,1,s*s),i.multiplyScalar(s),e.push(i)}}_generateRandomKernelRotations(){const n=new Yg,i=16,s=new Float32Array(i);for(let o=0;o<i;o++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;s[o]=n.noise3d(a,l,c)}this.noiseTexture=new Uh(s,4,4,ao,Rn),this.noiseTexture.wrapS=ei,this.noiseTexture.wrapT=ei,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}}Kn.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const kr={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class qg extends Mi{constructor(t,e,n){super(),this.scene=t,this.camera=e;const i=n.focus!==void 0?n.focus:1,s=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new je(1,1,{minFilter:Xe,magFilter:Xe,type:an}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Bh,this._materialDepth.depthPacking=yh,this._materialDepth.blending=$e;const a=Fn.clone(kr.uniforms);a.tDepth.value=this._renderTargetDepth.texture,a.focus.value=i,a.aspect.value=e.aspect,a.aperture.value=s,a.maxblur.value=o,a.nearClip.value=e.near,a.farClip.value=e.far,this.materialBokeh=new ve({defines:Object.assign({},kr.defines),uniforms:a,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader}),this.uniforms=a,this._fsQuad=new ir(this.materialBokeh),this._oldClearColor=new At}render(t,e,n){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);const i=t.getClearAlpha(),s=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(i),t.autoClear=s}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}function zc(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new be;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Hc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=Hc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hc(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Fe(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const ms=360,zr=96,Gc=1.72,Pi={camp:{x:0,z:0,name:"Your Camp"},ranger:{x:8,z:-46,name:"Ranger Station 07"},tower:{x:58,z:-10,name:"Relay Tower 07"},echo:{x:-56,z:-18,name:"The Echo Cabin"},bunker:{x:36,z:-42,name:"The Relay"}},bt={x:-24,z:13,floorR:5.6,blend:5.5,clearR:11.2,depth:1.55,waterRadius:9.4,waterDepth:.95},Xh={wood:5,stone:3,fiber:2,ember:0,ration:1},qr={wood:{name:"Wood",short:"WD",color:"#c99762"},stone:{name:"Stone",short:"ST",color:"#b7c0c2"},fiber:{name:"Fiber",short:"FB",color:"#9ec88a"},ember:{name:"Ember",short:"EM",color:"#ffb056"},ration:{name:"Ration",short:"RT",color:"#e5d6ae"}},Sl=[{id:"campfire",name:"Campfire",tag:"WARMTH · LIGHT · REST",cost:{wood:5,stone:3,fiber:1},desc:"A warm heart for the camp. Stand near it to recover, or rest here to let the night turn.",hotkey:"1"},{id:"floor",name:"Timber Floor",tag:"FOUNDATION · 4 × 4 M",cost:{wood:3},desc:"Four metres of timber decking. The first mark of a home.",hotkey:"2"},{id:"wall",name:"Cabin Wall",tag:"SHELTER · BLOCKS THE DARK",cost:{wood:4},desc:"A solid four-metre wall. The forest is watching how you build it.",hotkey:"3"},{id:"door",name:"Door Frame",tag:"SHELTER · OPEN PASSAGE",cost:{wood:3,fiber:1},desc:"A timber frame with an open door. Walk through, and let the light in.",hotkey:"4"},{id:"roof",name:"Hipped Roof",tag:"SHELTER · CROWN",cost:{wood:5,fiber:2},desc:"A dark roof to finish the cabin. Large camps leave a deeper impression.",hotkey:"5"},{id:"bed",name:"Camp Bed",tag:"REST · RECOVERY",cost:{wood:3,fiber:4},desc:"A rough cot. Sleep here to advance the night and wake with your strength back.",hotkey:"6"},{id:"lantern",name:"Hanging Lantern",tag:"LIGHT · WARMTH",cost:{wood:1,ember:1},desc:"A small amber light. Keeps a little warmth in the surrounding dark.",hotkey:"7"},{id:"ward",name:"Hush Ward",tag:"PROTECTION · SAFE RADIUS",cost:{stone:4,fiber:2,ember:2},desc:"A humming stone that pushes the Hollow back. The dark will not cross its ring.",hotkey:"8"},{id:"beacon",name:"Echo Beacon",tag:"SIGNAL · RADIO BOOST",cost:{wood:2,stone:2,ember:1},desc:"A copper relay that answers your radio pulse with a wider call.",hotkey:"9"}],Ws=Sl.reduce((r,t)=>(r[t.id]=t,r),{}),$g={wood:3,stone:2,fiber:2,ember:1},Zg={wood:"Gather fallen branches",stone:"Collect loose stones",fiber:"Harvest pale reeds",ember:"Pick embercap mushrooms",ration:"Search the supply crate"},$r={arrival:{id:"arrival",title:"Patient 09 — Intake",source:"A card pinned inside your jacket",kind:"note",meta:"CAMP CLEARING · BEFORE NIGHT 01",body:`SUBJECT: 09. VOLUNTEER ANCHOR.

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

There is no third option. We checked.`}},$o=["arrival","ranger_note","alpha","tower_tape","beta","echo_note","gamma","relay_note"],Zo=[{title:"THE SIGNAL",line:"The first night is always a question.",tint:"#79d5d2"},{title:"THE REFLECTION",line:"It has started to copy what you build.",tint:"#ffb056"},{title:"THE ECHO",line:"It no longer knows which home is yours.",tint:"#ff7b93"},{title:"THE LISTENING",line:"Every step is becoming a path it can follow.",tint:"#a58cff"},{title:"THE RETURN",line:"The forest has learned the shape of your name.",tint:"#ffcf7c"}];function io(r){return Zo[Math.min(r-1,Zo.length-1)]??Zo[0]}const fn={intro:[{speaker:"WREN",text:"You are awake. Good. Do not trust the path behind you. It is already learning it."},{speaker:"WREN",text:"This is Wren. Follow the trail north to Ranger Station 07. Find Echo Core Alpha. Then build a fire and rest."},{speaker:"WREN",text:"One more thing. The forest copies what you do. If you make a home, it will want one too."}],campfire:{speaker:"WREN",text:"A fire. Smart. Stand close to stay warm. Rest at it when you are ready to let the night turn."},shelter:{speaker:"WREN",text:"It is watching you build. Every wall is a sentence in a language it understands."},alpha:{speaker:"WREN",text:"That hum in your hand is a piece of the machine. One core found. Now build a fire and rest. Let the night show you what it learned."},night2:{speaker:"WREN",text:"Look east. The tower was not there a moment ago. It copied the idea of a radio tower from somewhere in your head. Climb it. Find Core Beta."},beta:{speaker:"WREN",text:"Two cores. The forest is building something west of your camp now. A house. It is copying your idea of home. Do not take it as a compliment."},night3:{speaker:"WREN",text:"The Echo Cabin is west of your camp. The third core is inside. After that, the Relay opens to the north-east. Finish this."},gamma:{speaker:"WREN",text:"All three cores. The hatch in the north-east will open now. Whatever it offers you down there, choose with your eyes open."},lowWarmth:{speaker:"WREN",text:"You are going cold. Find heat, or build a fire. The forest takes the cold ones first."},lowHunger:{speaker:"WREN",text:"Eat something. Press G. A starving anchor makes a poor witness."},lowResolve:{speaker:"WREN",text:"Breathe. Do not let it into your head. Stand in the light."},repelled:{speaker:"RADIO",text:"Hollow repelled. Keep moving. It will remember your face."},rescue:{speaker:"WREN",text:"You slipped under. The fire pulled you back. You lost time — and some of what you carried."}},Kg={sever:{kicker:"ENDING I — SEVER THE LOOP",title:"THE LONG DAWN",paragraphs:["You drive the three cores into the engine and turn them against each other. For one breath the whole forest holds its shape — every copied wall, every borrowed fire, every table set for someone who never came home.","Then it lets go. The Echo Cabin folds into pine needles. The tower becomes a single, ordinary tree. Far above you, for the first time in years, the sky begins to pale.","Wren is not on the radio anymore. You climb out of the Relay into a grey, wet morning. You do not remember the way back to the clearing. You do not need to. The forest is only a forest now.","Somewhere behind you, a kettle sings. You do not turn around."],lastLine:"You chose to lose the archive, and keep the morning."},become:{kicker:"ENDING II — BECOME THE SIGNAL",title:"THE SIGNAL KEEPS",paragraphs:["You lay your hands on the engine. The cores turn warm, then weightless, then part of you. Wren’s voice fades from the radio like someone setting down a heavy bag.","You feel every path at once. The clearing. The tower. A house with a door on the wrong side. The campfire you built on the first night, burning in a dozen copied rooms, in a dozen copied lives.","The forest settles. The Hollow stop at the edge of the light and wait, patient as furniture. Outside the Relay, a new cabin stands beside your old one. Its windows are lit.","Someone will wake there tomorrow with a flashlight, a radio, and no memory. You will be the voice that guides them. You will be very kind. You will not tell them everything."],lastLine:"You chose to remember everything, and never leave."}},ja={alpha:"Echo Core Alpha",beta:"Echo Core Beta",gamma:"Echo Core Gamma"},jg=["The forest cannot invent. It can only copy what you show it.","Paths you walk often return as standing stones. Builds you make return as glass echoes.","Each night, trees move and new structures appear where your habits were strongest."];function Dt(r,t,e){return Math.max(t,Math.min(e,r))}function kt(r,t,e){return r+(t-r)*e}function Ie(r,t,e){const n=Dt((e-r)/(t-r),0,1);return n*n*(3-2*n)}function ye(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Hr(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function Ko(r,t,e=1337){const n=Math.floor(r),i=Math.floor(t),s=r-n,o=t-i,a=s*s*(3-2*s),l=o*o*(3-2*o),c=Hr(n,i,e),h=Hr(n+1,i,e),u=Hr(n,i+1,e),d=Hr(n+1,i+1,e);return kt(kt(c,h,a),kt(u,d,a),l)}function jo(r,t){const e=Ko(r*.032+11.3,t*.032+4.7,91)*2.5,n=Ko(r*.085-2.1,t*.085+8.4,47)*.55,i=Ko(r*.016+1.5,t*.016-7.2,13)*1.1;return e+n+i-2.1}function Ja(r){let t=r%360;return t>180&&(t-=360),t<-180&&(t+=360),t}function se(r,t,e,n){const i=r-e,s=t-n;return Math.hypot(i,s)}function Jg(r,t,e,n,i,s){const o=i-e,a=s-n,l=o*o+a*a;if(l===0)return se(r,t,e,n);let c=((r-e)*o+(t-n)*a)/l;return c=Dt(c,0,1),se(r,t,e+o*c,n+a*c)}const pn={uWindTime:{value:0},uWindDir:{value:new lt(.82,.57)},uWindStrength:{value:.65}},Yh={uSssLight:{value:.6}};function qh(r,t,e){const n=r,i=n.onBeforeCompile.bind(n),s=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(o,a)=>{i(o,a),e(o)},n.customProgramCacheKey=()=>`${s()}|${t}`}function pi(r,t){const e=t.amount.toFixed(4),n=t.heightMin.toFixed(4),i=t.heightMax.toFixed(4),s=(t.frequency??1.7).toFixed(4),o=`wind:${e}:${n}:${i}:${s}`;qh(r,o,a=>{a.uniforms.uWindTime=pn.uWindTime,a.uniforms.uWindDir=pn.uWindDir,a.uniforms.uWindStrength=pn.uWindStrength,a.vertexShader=`uniform float uWindTime;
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
      }`)})}function On(r,t){const e=new At(t.color),n=(t.strength??.5).toFixed(3),i=(t.power??2.4).toFixed(3),s=`sss:${e.getHexString()}:${n}:${i}`;qh(r,s,o=>{o.uniforms.uSssColor={value:e},o.uniforms.uSssStrength={value:Number(n)},o.uniforms.uSssPower={value:Number(i)},o.uniforms.uSssLight=Yh.uSssLight,o.fragmentShader=`uniform vec3 uSssColor;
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
      }`)})}function Xs(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function Qg(r,t,e,n){const i=Math.floor(r),s=Math.floor(t),o=r-i,a=t-s,l=o*o*(3-2*o),c=a*a*(3-2*a),h=v=>(v%e+e)%e,u=Xs(h(i),h(s),n),d=Xs(h(i+1),h(s),n),f=Xs(h(i),h(s+1),n),g=Xs(h(i+1),h(s+1),n);return kt(kt(u,d,l),kt(f,g,l),c)}function tn(r,t,e,n,i){let s=0,o=.5,a=0,l=e;for(let c=0;c<n;c++)s+=Qg(r*l,t*l,l,i+c*37)*o,a+=o,o*=.5,l*=2;return s/a}const Vc=new Map;function tv(r,t,e){const n=tn(t,e,14,3,911),i=tn(t,e,4,3,131);tn(t*3,e*.45,10,2,733);const s=Math.abs(tn(t,e,7,3,419)*2-1),o=Ie(.56,.8,tn(t,e,5,3,277));let a=.9,l=.9,c=.9,h=.85,u=.5+(n-.5)*.45+(i-.5)*.35;switch(r){case"wood":case"woodDark":{const d=tn(t*4.2,e*.55,12,3,51),f=tn(t,e,9,2,87),g=Ie(.54,.68,d)*(1-Ie(.68,.8,d));a=kt(.8,.97,i)-g*.26,l=kt(.77,.93,i)-g*.29,c=kt(.7,.87,i)-g*.3;const v=Ie(.62,.85,f)*.14;a+=v,l+=v,c+=v*.8,h=kt(.78,.97,n)+g*.1,u=.42+(d-.5)*.6+(i-.5)*.3-g*.25,r==="woodDark"&&(a*=.78,l*=.8,c*=.82);break}case"stone":case"rock":case"concrete":{const d=Ie(.7,.88,tn(t,e,22,2,303)),f=Ie(.09,0,s)*.17;a=kt(.7,.88,i)-f-d*.12,l=kt(.73,.9,i)-f*1.02-d*.12,c=kt(.74,.905,i)-f*1.05-d*.1,r==="concrete"&&(a=kt(.76,.92,i)-f*.45,l=kt(.79,.94,i)-f*.45,c=kt(.8,.94,i)-f*.4);const g=Ie(.56,.82,i*.55+o*.65);a=kt(a,.42,g*.62),l=kt(l,.62,g*.66),c=kt(c,.36,g*.58),h=kt(.8,.98,n)+g*.04,u=.47+(i-.5)*.55+(n-.5)*.3-f*.9-d*.32;break}case"roof":{const d=Math.floor(e*6),f=d%2===0?0:.5,g=Math.floor(t*5+f),v=Math.abs((t*5+f)%1-.5)*2,m=Math.abs(e*6%1-.5)*2,p=Math.max(Ie(.78,.98,v),Ie(.8,.98,m));a=kt(.72,.92,n)-p*.36+o*.05,l=kt(.76,.94,n)-p*.34+o*.24,c=kt(.76,.94,n)-p*.32+o*.04,h=kt(.7,.95,n)+o*.05,u=.52+(n-.5)*.4-p*.55+(Xs(g,d,44)-.5)*.15;break}case"metal":{const d=Ie(.72,.9,tn(t*9,e*.16,24,2,611)),f=Ie(.52,.74,tn(t,e,6,4,149))*(.55+.45*i),g=Ie(.7,.9,tn(t,e,15,2,183));a=kt(.72,.94,i)+d*.07,l=kt(.74,.95,i)+d*.07,c=kt(.78,.97,i)+d*.07,a=kt(a,.94,f*.82),l=kt(l,.6,f*.8),c=kt(c,.34,f*.82),h=Dt(kt(.32,.6,n)+f*.45+g*.15,0,1),u=.56+(n-.5)*.25-f*.12+g*.2-d*.16;break}case"fabric":{const d=(Math.sin(t*Math.PI*64)*.5+.5)*(Math.sin(e*Math.PI*64)*.5+.5),f=Ie(.55,.8,i);a=kt(.86,1,i)-f*.16-(1-d)*.06,l=kt(.85,.98,i)-f*.18-(1-d)*.06,c=kt(.82,.95,i)-f*.2-(1-d)*.06,h=.92+(1-d)*.06,u=.5+(d-.5)*.25+(n-.5)*.2-f*.14;break}case"bark":{const d=tn(t*5.5,e*.5,10,3,211),f=1-Math.abs(d*2-1),g=Ie(.62,.86,i*.6+tn(t,e,6,2,631)*.5);a=kt(.72,.98,f)-g*.14,l=kt(.7,.94,f)-g*.02,c=kt(.64,.88,f)-g*.16,h=kt(.82,.99,n),u=.28+f*.62+(n-.5)*.22;break}case"moss":case"leaf":{const d=tn(t,e,18,3,97),f=Ie(.64,.82,tn(t,e,30,2,171));a=kt(.86,1,d)-f*.1,l=kt(.9,1,d)-f*.06,c=kt(.84,.98,d)-f*.1,h=.86+n*.1,u=.45+(d-.5)*.45+(f-.5)*.22;break}}return{r:Dt(a,0,1),g:Dt(l,0,1),b:Dt(c,0,1),rough:Dt(h,0,1),height:Dt(u,0,1)}}function ev(r){const t=Vc.get(r);if(t)return t;const e=256,n=e*e*4,i=new Uint8ClampedArray(new ArrayBuffer(n)),s=new Uint8ClampedArray(new ArrayBuffer(n)),o=new Uint8ClampedArray(new ArrayBuffer(n)),a=new Uint8ClampedArray(new ArrayBuffer(n)),l=new Float32Array(e*e);for(let d=0;d<e;d++)for(let f=0;f<e;f++){const g=tv(r,f/e,d/e),v=d*e+f;l[v]=g.height;const m=v*4;i[m]=Math.round(g.r*255),i[m+1]=Math.round(g.g*255),i[m+2]=Math.round(g.b*255),i[m+3]=255;const p=Math.round(g.rough*255);o[m]=p,o[m+1]=p,o[m+2]=p,o[m+3]=255}const c=r==="leaf"?1.1:r==="concrete"?2.2:3;for(let d=0;d<e;d++)for(let f=0;f<e;f++){const g=d*e+f,v=(f-1+e)%e,m=(f+1)%e,p=(d-1+e)%e,y=(d+1)%e,M=(l[d*e+m]-l[d*e+v])*c,_=(l[y*e+f]-l[p*e+f])*c;let b=-M,A=_,R=1;const P=1/Math.hypot(b,A,R);b*=P,A*=P,R*=P;const w=g*4;s[w]=Math.round((b*.5+.5)*255),s[w+1]=Math.round((A*.5+.5)*255),s[w+2]=Math.round((R*.5+.5)*255),s[w+3]=255;const x=.58+.42*Ie(.2,.82,l[g]),E=Math.round(x*255);a[w]=E,a[w+1]=E,a[w+2]=E,a[w+3]=255}const h=(d,f)=>{const g=document.createElement("canvas");g.width=e,g.height=e,g.getContext("2d").putImageData(new ImageData(d,e,e),0,0);const m=new ni(g);return m.wrapS=ei,m.wrapT=ei,m.anisotropy=4,m.colorSpace=f?Le:Zn,m.needsUpdate=!0,m},u={map:h(i,!0),normalMap:h(s,!1),roughnessMap:h(o,!1),aoMap:h(a,!1)};return Vc.set(r,u),u}function me(r,t,e=1){if(r.userData.weatherKind||!(r instanceof ut))return!1;const n=ev(t),i=t==="leaf"||t==="moss";return r.map=n.map,r.roughnessMap=n.roughnessMap,r.normalMap=n.normalMap,r.normalScale.set(i?.22:.5,i?.22:.5),r.aoMap=n.aoMap,r.aoMapIntensity=i?.35:.75,r.envMapIntensity=.8,r.userData.weatherKind=t,r.userData.weatherRepeat=e,r.needsUpdate=!0,!0}function nv(r){let t=0;const e=new Set;return r.traverse(n=>{const i=n;if(!i.isMesh)return;const s=Array.isArray(i.material)?i.material:[i.material];for(const o of s){if(!(o instanceof ut)||e.has(o)||(e.add(o),o.userData.weatherKind||o.map||o.transparent||o.userData.noWeather)||o.emissive.r+o.emissive.g+o.emissive.b>.6&&o.emissiveIntensity>.45||o.opacity<.95)continue;let l;const c=o.color;o.metalness>.4?l="metal":c.r>c.b*1.22?l="wood":o.flatShading&&c.getHSL({h:0,s:0,l:0}).l<.2?l="roof":l="stone",me(o,l)&&t++}}),t}function hi(r,t,e,n){let i=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)+Math.imul(n,1274126177);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,i=(i^i>>>16)>>>0,i/4294967295}function iv(r,t,e,n=1){const i=Math.floor(r),s=Math.floor(t),o=Math.floor(e),a=r-i,l=t-s,c=e-o,h=a*a*(3-2*a),u=l*l*(3-2*l),d=c*c*(3-2*c),f=hi(i,s,o,n),g=hi(i+1,s,o,n),v=hi(i,s+1,o,n),m=hi(i+1,s+1,o,n),p=hi(i,s,o+1,n),y=hi(i+1,s,o+1,n),M=hi(i,s+1,o+1,n),_=hi(i+1,s+1,o+1,n);return kt(kt(kt(f,g,h),kt(v,m,h),u),kt(kt(p,y,h),kt(M,_,h),u),d)}function $h(r,t,e,n=1,i=3){let s=0,o=.5,a=0,l=1;for(let c=0;c<i;c++)s+=iv(r*l,t*l,e*l,n+c*53)*o,a+=o,o*=.5,l*=2.03;return s/a}function bl(r,t,e,n=1,i=!0){r.computeBoundingBox();const s=new D;r.boundingBox.getCenter(s),r.computeVertexNormals();const o=r.attributes.position,a=r.attributes.normal,l=new D,c=new D;for(let h=0;h<o.count;h++){l.fromBufferAttribute(o,h),i?(c.copy(l).sub(s),c.lengthSq()<1e-6&&c.set(0,1,0),c.normalize()):c.fromBufferAttribute(a,h);const u=($h(l.x*e+3.1,l.y*e+7.7,l.z*e-1.9,n,3)-.5)*2*t;l.addScaledVector(c,u),o.setXYZ(h,l.x,l.y,l.z)}return o.needsUpdate=!0,r.computeVertexNormals(),r.computeBoundingSphere(),r}const sv=`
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
`,rv=`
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

    vec3 color = mix(refracted, skyReflect, clamp(fresnel * 0.7, 0.0, 0.74));
    color += uSunColor * (spec + sparkle);
    // Faint moonlit sheen reveals the ripple field even at low viewing angles.
    color += mix(uSkyHorizon, uSunColor, 0.35) * (0.16 + 0.34 * fresnel);

    // Thin moonlit foam where water laps the shore.
    float shore = smoothstep(uRadius - 0.85, uRadius - 0.08, r);
    float lap = 0.5 + 0.5 * sin(atan(vWorld.z - uCenter.y, vWorld.x - uCenter.x) * 14.0 + t * 1.7);
    float foam = shore * shore * (0.18 + 0.42 * lap);
    color += mix(uSunColor, vec3(0.6, 0.8, 0.86), 0.55) * foam * 0.28;

    gl_FragColor = vec4(color, 1.0);
  }
`,ov=`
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
    return clamp(pow(abs(c), 7.5) * 0.95, 0.0, 1.0);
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
`;class av{group=new le;water;waterY;floorY;scene;world;surfaceGroup=new le;waterMat;causticMat;refractionRT;rtSize=new lt(0,0);resolution=new lt(1,1);lilyPads=null;lilyBase=[];lotusGroup=new le;fireflies=null;fireflyBase=null;fireflyPhase=null;dummy=new Me;tmpColor=new At;tmpSize=new lt;glowLight;constructor(t,e){this.scene=t,this.world=e,this.floorY=e.getPondFloorY(),this.waterY=this.floorY+bt.waterDepth,this.group.name="moonwell-pond",this.refractionRT=new je(512,512,{type:an,minFilter:wn,magFilter:wn,depthBuffer:!0}),this.waterMat=new ve({name:"MoonwellWater",vertexShader:sv,fragmentShader:rv,transparent:!0,depthWrite:!1,side:ti,uniforms:{tRefraction:{value:this.refractionRT.texture},uResolution:{value:this.resolution},uCenter:{value:new lt(bt.x,bt.z)},uRadius:{value:bt.waterRadius},uTime:{value:0},uWindStrength:pn.uWindStrength,uRefract:{value:1},uSkyTop:{value:new At(133135)},uSkyHorizon:{value:new At(663592)},uSunColor:{value:new At(10996975)},uDeepColor:{value:new At(6268596)},uShallowColor:{value:new At(11855074)}}});const n=new Ue(22,22,80,80);n.rotateX(-Math.PI/2),this.water=new J(n,this.waterMat),this.water.position.set(bt.x,this.waterY,bt.z),this.water.renderOrder=6,this.water.name="pond-water",this.group.add(this.water),this.causticMat=new ve({name:"PondCaustics",transparent:!0,depthWrite:!1,blending:Ve,uniforms:{uCenter:{value:new lt(bt.x,bt.z)},uTime:{value:0},uIntensity:{value:.55},uColor:{value:new At(9694709)}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:ov});const i=new Ue(16,16,1,1);i.rotateX(-Math.PI/2);const s=new J(i,this.causticMat);s.position.set(bt.x,this.floorY+.3,bt.z),s.renderOrder=2,s.name="pond-caustics",this.group.add(s);const o=bl(new _i(1,1),.22,1.8,37,!0),a=new ut({color:10200994,roughness:.86,metalness:.05,flatShading:!0});me(a,"rock"),a.color.setHex(5399135);const l=26,c=new Mn(o,a,l);c.receiveShadow=!0;const h=ye(6011);for(let F=0;F<l;F++){const $=h()*Math.PI*2,et=1.2+Math.sqrt(h())*4.7,ct=bt.x+Math.cos($)*et,Et=bt.z+Math.sin($)*et,Lt=.16+h()*.26;this.dummy.position.set(ct,this.floorY+Lt*.22,Et),this.dummy.rotation.set(h()*.5,h()*6.28,h()*.5),this.dummy.scale.set(Lt*(.9+h()*.8),Lt*.42,Lt*(.8+h()*.6)),this.dummy.updateMatrix(),c.setMatrixAt(F,this.dummy.matrix)}c.instanceMatrix.needsUpdate=!0,this.group.add(c);const u=new sn(.032,1.55,3);u.translate(0,.775,0);const d=new ut({color:16777215,roughness:.88,flatShading:!0});me(d,"leaf"),pi(d,{amount:.2,heightMin:.08,heightMax:1.55,frequency:2.1}),On(d,{color:5611128,strength:.24,power:2.2});const f=300,g=new Mn(u,d,f);let v=0;const m=ye(8821);let p=0;for(;v<f&&p<5e3;){p++;const F=m()*Math.PI*2,$=6.2+m()*3.1,et=bt.x+Math.cos(F)*$,ct=bt.z+Math.sin(F)*$,Et=e.terrainHeight(et,ct);if(Et<this.waterY-.34||Et>this.waterY+.42)continue;const Lt=.55+m()*.65;this.dummy.position.set(et,Math.min(Et,this.waterY+.08),ct),this.dummy.rotation.set((m()-.5)*.28,m()*6.28,(m()-.5)*.28),this.dummy.scale.set(Lt,Lt*(.8+m()*.75),Lt),this.dummy.updateMatrix(),g.setMatrixAt(v,this.dummy.matrix),this.tmpColor.setHSL(.25+m()*.08,.26+m()*.14,.1+m()*.06),g.setColorAt(v,this.tmpColor),v++}g.count=v,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),this.group.add(g);const y=new lo(.32,12,.32,Math.PI*2-.64);y.rotateX(-Math.PI/2);const M=new ut({color:16777215,roughness:.62,metalness:.02,side:Ce});me(M,"leaf"),On(M,{color:5156486,strength:.24,power:2});const _=22;this.lilyPads=new Mn(y,M,_),this.lilyPads.receiveShadow=!0;const b=ye(3107);for(let F=0;F<_;F++){const $=b()*Math.PI*2,et=1.8+Math.sqrt(b())*4.6,ct=bt.x+Math.cos($)*et,Et=bt.z+Math.sin($)*et,Lt=.65+b()*.9,Jt=b()*Math.PI*2,$t=b()*Math.PI*2;this.lilyBase.push({x:ct,z:Et,s:Lt,rot:Jt,phase:$t}),this.tmpColor.setHSL(.31+b()*.07,.25+b()*.12,.08+b()*.05),this.lilyPads.setColorAt(F,this.tmpColor)}this.lilyPads.instanceColor&&(this.lilyPads.instanceColor.needsUpdate=!0),this.surfaceGroup.add(this.lilyPads);const A=new ut({color:9423826,emissive:2916236,emissiveIntensity:.6,roughness:.4,side:Ce});On(A,{color:10478830,strength:.42,power:1.8});const R=new ut({color:11067364,emissive:3905700,emissiveIntensity:.7,roughness:.45}),P=new sn(.065,.27,4);P.translate(0,.135,0);for(const F of[2,7,13,19]){const $=this.lilyBase[F%this.lilyBase.length],et=new le;for(let Et=0;Et<5;Et++){const Lt=new J(P,A),Jt=Et/5*Math.PI*2;Lt.position.set(Math.cos(Jt)*.07,.03,Math.sin(Jt)*.07),Lt.rotation.order="YXZ",Lt.rotation.y=-Jt+Math.PI/2,Lt.rotation.x=.72,et.add(Lt)}const ct=new J(new _i(.055,0),R);ct.position.y=.09,et.add(ct),et.position.set($.x,this.waterY+.075,$.z),et.scale.setScalar(.9+$.s*.35),et.userData.phase=$.phase,et.userData.baseY=et.position.y,this.lotusGroup.add(et)}this.surfaceGroup.add(this.lotusGroup);const w=document.createElement("canvas");w.width=64,w.height=64;const x=w.getContext("2d"),E=x.createRadialGradient(32,32,0,32,32,32);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.28,"rgba(190,240,255,0.85)"),E.addColorStop(1,"rgba(80,180,220,0)"),x.fillStyle=E,x.fillRect(0,0,64,64);const I=new ni(w),U=64,B=new Float32Array(U*3);this.fireflyBase=new Float32Array(U*3),this.fireflyPhase=new Float32Array(U);const O=ye(9301);for(let F=0;F<U;F++){const $=O()*Math.PI*2,et=1.5+Math.sqrt(O())*7.8,ct=bt.x+Math.cos($)*et,Et=bt.z+Math.sin($)*et,Lt=this.waterY+.25+O()*2.4;this.fireflyBase[F*3]=ct,this.fireflyBase[F*3+1]=Lt,this.fireflyBase[F*3+2]=Et,this.fireflyPhase[F]=O()*Math.PI*2,B[F*3]=ct,B[F*3+1]=Lt,B[F*3+2]=Et}const z=new be;z.setAttribute("position",new Fe(B,3));const Y=new tr({map:I,color:10479860,size:.26,transparent:!0,opacity:.8,blending:Ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.fireflies=new no(z,Y),this.fireflies.renderOrder=7,this.group.add(this.fireflies),this.glowLight=new Ae(5031124,3.4,12,2),this.glowLight.position.set(bt.x,this.waterY+1.3,bt.z),this.group.add(this.glowLight),this.group.add(this.surfaceGroup),t.add(this.group)}prepareRefraction(t,e,n){if(this.group.visible=n,!n)return;t.getDrawingBufferSize(this.tmpSize);const i=Math.max(2,Math.floor(this.tmpSize.x*.75)),s=Math.max(2,Math.floor(this.tmpSize.y*.75));(this.rtSize.x!==i||this.rtSize.y!==s)&&(this.rtSize.set(i,s),this.refractionRT.setSize(i,s)),this.resolution.set(this.tmpSize.x,this.tmpSize.y),this.water.visible=!1,this.surfaceGroup.visible=!1;const o=t.getRenderTarget();t.setRenderTarget(this.refractionRT),t.clear(),t.render(this.scene,e),t.setRenderTarget(o),this.water.visible=!0,this.surfaceGroup.visible=!0}update(t,e,n,i){this.waterMat.uniforms.uTime.value=t,this.causticMat.uniforms.uTime.value=t,this.waterMat.uniforms.uSkyTop.value.setHex(e.skyTop),this.waterMat.uniforms.uSkyHorizon.value.setHex(e.skyHorizon),this.waterMat.uniforms.uSunColor.value.setHex(e.sunColor);const s=this.tmpColor.setHex(e.skyHorizon).lerp(new At(10482431),.62);this.causticMat.uniforms.uColor.value.copy(s),this.causticMat.uniforms.uIntensity.value=i?0:.5+.08*Math.sin(t*.7),this.glowLight.intensity=i?0:2.6+Math.sin(t*1.3)*.6,lv(this.lilyPads,this.lilyBase,this.waterY,t,i);for(const o of this.lotusGroup.children){const a=o.userData.phase??0;o.position.y=o.userData.baseY+Math.sin(t*1.1+a)*.02,o.rotation.y=Math.sin(t*.25+a)*.25}if(this.fireflies&&this.fireflyBase&&this.fireflyPhase){const o=this.fireflies.geometry.attributes.position,a=o.array,l=this.fireflyPhase.length,c=pn.uWindDir.value,h=pn.uWindStrength.value;for(let u=0;u<l;u++){const d=this.fireflyPhase[u];a[u*3]=this.fireflyBase[u*3]+Math.sin(t*.42+d)*1.1+Math.sin(t*.13+d*2)*h*2*c.x,a[u*3+1]=this.fireflyBase[u*3+1]+Math.sin(t*.9+d*1.7)*.35,a[u*3+2]=this.fireflyBase[u*3+2]+Math.cos(t*.37+d)*1.1+Math.sin(t*.11+d*1.3)*h*2*c.y}o.needsUpdate=!0,this.fireflies.material.opacity=i?0:.58+.22*Math.sin(t*2.1)+(n?.1:0)}}}function lv(r,t,e,n,i){if(!r)return;const s=new Me;for(let o=0;o<t.length;o++){const a=t[o];s.position.set(a.x+Math.sin(n*.31+a.phase)*.05,e+.03+Math.sin(n*1.15+a.phase)*.018,a.z),s.rotation.set(Math.sin(n*.8+a.phase)*.025,a.rot+Math.sin(n*.2+a.phase)*.08,Math.cos(n*.7+a.phase)*.025),s.scale.setScalar(a.s*(i?1e-4:1)),s.updateMatrix(),r.setMatrixAt(o,s.matrix)}r.instanceMatrix.needsUpdate=!0}const Wc=new D(0,1,0);function Jo(r){const t=ye(r),e=[],n=[],i=[],s=4,o=(u,d,f=1)=>{const g=new _i(1,0),v=new Dn(t()*Math.PI,t()*Math.PI*2,t()*Math.PI),m=new D(d*(.85+t()*.5),d*(.55+t()*.32)*f,d*(.85+t()*.5));g.applyMatrix4(new ee().compose(u.clone(),new Hi().setFromEuler(v),m)),n.push(g)},a=(u,d,f,g,v)=>{const m=u.clone().addScaledVector(d,f),p=g*.64,y=new Ge(p,g,f,v>2?6:4,1,!0);y.translate(0,f/2,0);const M=new Hi().setFromUnitVectors(Wc,d);if(y.applyQuaternion(M),y.translate(u.x,u.y,u.z),e.push(y),v<=0||g<.03){i.push(m.clone()),o(m,.62+t()*.55);return}v<=2&&t()<.72&&o(u.clone().addScaledVector(d,f*.62),.48+t()*.42,.9);const _=v>=3||t()<.42?3:2,b=new D().crossVectors(d,Math.abs(d.y)>.82?new D(1,0,.2):Wc);b.lengthSq()<1e-4&&b.set(1,0,0),b.normalize();const A=t()*Math.PI*2;for(let R=0;R<_;R++){const P=A+R/_*Math.PI*2+(t()-.5)*.7,w=.42+t()*.38,x=b.clone().applyAxisAngle(d,P),E=d.clone().applyAxisAngle(x,w);E.y+=.13,E.normalize();const I=v>=3?u.clone().addScaledVector(d,f*(.72+t()*.28)):m;a(I,E,f*(.65+t()*.09),p*(.76+t()*.08),v-1)}},l=new D((t()-.5)*.14,1,(t()-.5)*.14).normalize();a(new D(0,0,0),l,2.9,.4,s);const c=zc(e,!1),h=zc(n,!1);if(!c||!h)throw new Error("Fractal tree geometry merge failed");return c.computeBoundingSphere(),h.computeBoundingSphere(),{branchGeo:c,leafGeo:h,tips:i}}function Qo(r){const t=new _i(1,2);bl(t,.32,1.3,r,!0),t.scale(1.08,.72,.95),t.computeVertexNormals();const e=t.attributes.position,n=t.attributes.normal,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const o=e.getX(s),a=e.getY(s),l=e.getZ(s),c=Ie(.08,.85,n.getY(s)),h=$h(o*1.7+r*.31,a*1.7+3.2,l*1.7-1.4,r+17,3),u=Ie(.46,.78,c*.72+h*.5)*.58,d=Ie(-.15,-.85,a)*.24,f=.62+h*.22-d;i[s*3]=f*(1-u)+.46*u,i[s*3+1]=f*(1-u)+.62*u,i[s*3+2]=f*.97*(1-u)+.42*u}return t.setAttribute("color",new Fe(i,3)),t}class cv{pond;group=new le;scene;camera;renderer;world;envRenderTarget=null;fractalMeshes=[];shaftMat=null;shaftGroup=new le;flashBeam=null;flashBeamMat=null;heroGroup=null;heroLight=null;heroPodsMat=null;ruinLight=null;pondsLightSeen=!1;bounceLights=[];leafMesh=null;leafState=[];heroMushrooms=[];dust=null;dustBase=null;dustPhase=null;dummy=new Me;tmpColor=new At;tmpColorB=new At;stats={fractalVariants:3,instancedTrees:0,fractalSegments:0,heroTree:!1,weathered:0,sssMaterials:6,instancedMeshes:0,boulders:0,shafts:0,leaves:0,dust:0,bounceLights:0,heroX:0,heroZ:0};constructor(t,e,n,i){this.scene=t,this.camera=e,this.renderer=n,this.world=i,this.group.name="graphics-fx",this.buildEnvironmentMap(),this.pond=new av(t,i),this.stats.weathered+=nv(t),this.buildFractalTrees(),this.buildBouldersAndRuins(),this.buildVolumetricShafts(),this.buildFlashlightBeam(),this.buildBounceLights(),this.buildWindParticles(),t.add(this.group);let s=0;t.traverse(o=>{o.isInstancedMesh&&s++}),this.stats.instancedMeshes=s}buildEnvironmentMap(){const t=new Za(this.renderer),e=new Ih,n=[],i=new ve({side:Ze,vertexShader:`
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
      `}),s=new J(new ze(40,24,16),i);e.add(s),n.push(s.geometry,i);const o=(l,c,h)=>{const u=new We({side:Ce});u.color.setRGB(l[0],l[1],l[2]);const d=new Ue(c,c),f=new J(d,u);f.position.set(h[0],h[1],h[2]),f.lookAt(0,0,0),e.add(f),n.push(d,u)};o([2.8,3.6,4.8],6,[-11,15,10]),o([.7,2.4,2.7],9,[-14,3,-8]),o([3.2,1.7,.7],7,[15,2,-6]);const a=t.fromScene(e,.045,.1,100);this.envRenderTarget=a,this.scene.environment=a.texture,this.scene.environmentIntensity=.36,t.dispose();for(const l of n)l.dispose()}buildFractalTrees(){const t=[Jo(1701),Jo(2718),Jo(3141)],e=ye(55021),n=[],i=[],s=(x,E,I,U,B=1.1)=>{if(Math.hypot(x,E)>92||ks(x,E,bt.x,bt.z)<bt.clearR+1||!this.world.isEnvSpotFree(x,E,B))return!1;for(const z of i)if(ks(x,E,z.x,z.z)<I)return!1;const O=.82+e()*.5;return n.push({x,z:E,rot:e()*Math.PI*2,scale:O,variant:n.length%3}),i.push({x,z:E}),this.world.addEnvObstacle(x,E,.5*O+.18),!0};for(let x=0;x<26;x++){const E=e()*Math.PI*2,I=bt.clearR+1.4+e()*11.5;s(bt.x+Math.cos(E)*I,bt.z+Math.sin(E)*I,3.4,!0,1.2)}for(let x=0;x<14;x++){const E=.15+e()*.75,I=-8+(bt.x+7- -8)*E,U=3+(bt.z+2-3)*E,B=e()<.5?-1:1,O=4.2+e()*4.2;s(I+B*O*.55,U+B*O*.84,3.2,!0,1.1)}let o=0;for(;n.length<48&&o<400;){o++;const x=e()*Math.PI*2,E=20+Math.sqrt(e())*62;s(Math.cos(x)*E,Math.sin(x)*E,4.2,!0,1.4)}const a=new ut({color:7759959,roughness:.95,metalness:.02});me(a,"bark"),pi(a,{amount:.018,heightMin:.8,heightMax:8.5,frequency:1.2});const l=new ut({color:16777215,roughness:.9,flatShading:!0});me(l,"leaf"),pi(l,{amount:.055,heightMin:1.6,heightMax:8.8,frequency:1.42}),On(l,{color:5222032,strength:.36,power:2.3}),this.stats.sssMaterials++;for(let x=0;x<t.length;x++){const E=t[x],I=n.filter(O=>O.variant===x);if(!I.length)continue;this.stats.fractalSegments+=E.branchGeo.attributes.position.count/3;const U=new Mn(E.branchGeo,a,I.length);U.castShadow=!0,U.receiveShadow=!0,U.name=`fractal-branches-${x}`;const B=new Mn(E.leafGeo,l,I.length);B.castShadow=!0,B.name=`fractal-canopy-${x}`;for(let O=0;O<I.length;O++){const z=I[O],Y=this.world.terrainHeight(z.x,z.z);this.dummy.position.set(z.x,Y-.08,z.z),this.dummy.rotation.set(0,z.rot,0),this.dummy.scale.setScalar(z.scale),this.dummy.updateMatrix(),U.setMatrixAt(O,this.dummy.matrix),B.setMatrixAt(O,this.dummy.matrix);const F=.68+e()*.25;this.tmpColor.setRGB(.56*F,.5*F,.43*F),U.setColorAt(O,this.tmpColor),this.tmpColor.setHSL(.36+e()*.06,.26+e()*.14,.14+e()*.07),B.setColorAt(O,this.tmpColor)}U.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),B.instanceColor&&(B.instanceColor.needsUpdate=!0),this.fractalMeshes.push(U,B),this.group.add(U,B)}this.stats.instancedTrees=n.length;const c=t[0],h=ye(8802);let u=bt.x-9.4,d=bt.z+9.6;for(let x=0;x<14;x++){const E=Math.PI*.62+x*.19,I=bt.clearR+2.7+x%3*.9,U=bt.x+Math.cos(E)*I,B=bt.z+Math.sin(E)*I;if(this.world.isEnvSpotFree(U,B,1.9)){u=U,d=B;break}}const f=this.world.terrainHeight(u,d),g=new le;g.name="elder-tree",g.position.set(u,f-.15,d),g.rotation.y=.7,g.scale.setScalar(1.75);const v=new ut({color:4026979,roughness:.9,flatShading:!0});me(v,"leaf"),pi(v,{amount:.05,heightMin:1.8,heightMax:8.6,frequency:1.28}),On(v,{color:5222032,strength:.32,power:2.3}),this.stats.sssMaterials++;const m=new J(c.branchGeo,a);m.castShadow=!0,m.receiveShadow=!0;const p=new J(c.leafGeo,v);p.castShadow=!0,g.add(m,p);const y=new _i(.11,1),M=new ut({color:10478828,emissive:3061446,emissiveIntensity:1.15,roughness:.25,metalness:.15});On(M,{color:10478847,strength:.55,power:1.6}),this.stats.sssMaterials++,this.heroPodsMat=M;const _=Math.min(9,c.tips.length);for(let x=0;x<_;x++){const E=c.tips[Math.floor((x+.5)*(c.tips.length/_))%c.tips.length],I=new J(y,M);I.position.set(E.x+(h()-.5)*.4,E.y-.35-h()*.5,E.z+(h()-.5)*.4),I.scale.setScalar(.75+h()*.7),g.add(I)}const b=new ut({color:9163464,emissive:2260356,emissiveIntensity:.6,roughness:.55});On(b,{color:10809058,strength:.55,power:1.7}),this.stats.sssMaterials++;const A=new ut({color:9218212,roughness:.85});me(A,"leaf");const R=new ze(.17,9,5,0,Math.PI*2,0,Math.PI/2),P=new Ge(.035,.055,.24,6);for(let x=0;x<11;x++){const E=h()*Math.PI*2,I=2.1+h()*2.1,U=u+Math.cos(E)*I,B=d+Math.sin(E)*I,O=this.world.terrainHeight(U,B),z=new le,Y=new J(R,b);Y.scale.setScalar(.8+h()*.9),Y.position.y=.18+Y.scale.x*.1,z.add(Y);const F=new J(P,A);F.position.y=.11,F.scale.set(Y.scale.x,Y.scale.x,Y.scale.x),z.add(F),z.position.set(U,O,B),this.scene.add(z),this.heroMushrooms.push(z)}const w=new Ae(4834514,5.5,15,2);w.position.set(.2,4.6,.2),g.add(w),this.heroLight=w,this.heroGroup=g,this.scene.add(g),this.world.addEnvObstacle(u,d,1.45),this.stats.heroTree=!0,this.stats.heroX=u,this.stats.heroZ=d}buildBouldersAndRuins(){const t=ye(40217),e=new ut({color:12042426,roughness:.9,metalness:.04,vertexColors:!0,flatShading:!0});me(e,"rock"),e.color.setHex(8161154);const n=[Qo(101),Qo(202),Qo(303)],i=[[],[],[]],s=[],o=(v,m,p,y,M)=>{if(Math.hypot(v,m)>92||!this.world.isEnvSpotFree(v,m,.35,M))return!1;for(const _ of s)if(ks(v,m,_.x,_.z)<_.r+p*.65+.4)return!1;return i[y].push({x:v,z:m,s:p,sy:.78+t()*.42,rot:t()*Math.PI*2}),s.push({x:v,z:m,r:p*.65}),this.world.addEnvObstacle(v,m,p*.58),!0};let a=0;for(;i.flat().length<20&&a<500;){a++;const v=t()*Math.PI*2,m=7+t()*3.8,p=bt.x+Math.cos(v)*m,y=bt.z+Math.sin(v)*m;this.world.terrainHeight(p,y)>this.pond.waterY+1||o(p,y,.42+t()*.85,Math.floor(t()*3),!0)}a=0;let l=i.flat().length;for(;l<38&&a<600;){a++;const v=t()*Math.PI*2,m=18+Math.sqrt(t())*66;o(Math.cos(v)*m,Math.sin(v)*m,.5+t()*1.25,Math.floor(t()*3),!1)&&l++}for(let v=0;v<3;v++){const m=i[v];if(!m.length)continue;const p=new Mn(n[v],e,m.length);p.castShadow=!0,p.receiveShadow=!0,p.name=`noise-boulders-${v}`;for(let y=0;y<m.length;y++){const M=m[y],_=this.world.terrainHeight(M.x,M.z);this.dummy.position.set(M.x,_+M.s*.2,M.z),this.dummy.rotation.set((t()-.5)*.25,M.rot,(t()-.5)*.25),this.dummy.scale.set(M.s,M.s*M.sy,M.s*(.85+t()*.35)),this.dummy.updateMatrix(),p.setMatrixAt(y,this.dummy.matrix)}p.instanceMatrix.needsUpdate=!0,this.stats.boulders+=m.length,this.stats.instancedMeshes++,this.group.add(p)}const c=new ut({color:5068377,roughness:.93,flatShading:!0});me(c,"stone");const h=new ut({color:9430254,emissive:3127754,emissiveIntensity:1.45,roughness:.35}),u=[.36,.6,.84,1.08,1.32],d=bt.x+Math.cos(.84)*12.4,f=bt.z+Math.sin(.84)*12.4;for(let v=0;v<u.length;v++){const m=u[v],p=12+v%2*.45;let y=bt.x+Math.cos(m)*p,M=bt.z+Math.sin(m)*p;this.world.isEnvSpotFree(y,M,.55)||(y=bt.x+Math.cos(m)*(p-.6),M=bt.z+Math.sin(m)*(p-.6));const _=1.95+v%3*.38+(v===2?.5:0),b=new He(.82,_,.48,2,5,1);bl(b,.09,2.3,500+v*17,!0);const A=new J(b,c),R=this.world.terrainHeight(y,M);A.position.set(y,R+_/2-.22,M),A.rotation.y=Math.atan2(bt.x-y,bt.z-M)+(v%2?.06:-.08),A.rotation.z=(v%2?1:-1)*(.035+v*.008),A.castShadow=!0,A.receiveShadow=!0,A.name=`memory-stone-${v}`;const P=_*.1,w=[[-.16,P,.05,.44],[.16,P+.04,.05,.34],[0,P+.22,.36,.05],[0,P-.08,.24,.045]];for(const[x,E,I,U]of w){const B=new J(new He(I,U,.035),h);B.position.set(x,E,.275),B.castShadow=!1,A.add(B)}this.scene.add(A),this.world.addEnvObstacle(y,M,.62)}const g=new Ae(4376280,3,11,2);g.position.set(d,this.world.terrainHeight(d,f)+2,f),this.scene.add(g),this.ruinLight=g}buildVolumetricShafts(){const t=new ve({name:"MoonShaft",transparent:!0,depthWrite:!1,side:Ce,blending:Ve,uniforms:{uTime:{value:0},uColor:{value:new At(10209768)},uIntensity:{value:.12}},vertexShader:`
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
      `});this.shaftMat=t;const e=[[bt.x-4.5,bt.z-3.5,4.6,16,-.2],[bt.x+4.2,bt.z+1.5,5.2,17,-.26],[bt.x-1.5,bt.z+6.8,4,15,-.17],[bt.x+7,bt.z-5,3.6,14,-.24],[bt.x-8.5,bt.z+.8,4.2,16,-.18],[-14,-3,4.3,15,-.22],[-7,-15,5,17,-.25],[3,-19,4.4,16,-.19],[13,-9,4,15,-.23],[18,4,4.5,16,-.21],[-34,-6,4.4,16,-.2],[30,-21,4.2,15,-.24]];for(let n=0;n<e.length;n++){const[i,s,o,a,l]=e[n],c=this.world.terrainHeight(i,s)-.25,h=new le;h.position.set(i,c,s),h.rotation.z=l,h.rotation.y=n*1.07;for(const u of[0,Math.PI/2]){const d=new Ue(o,a,1,1);d.translate(0,a/2,0);const f=new J(d,t);f.rotation.y=u,f.renderOrder=3,f.frustumCulled=!0,h.add(f)}this.shaftGroup.add(h)}this.group.add(this.shaftGroup),this.stats.shafts=e.length}buildFlashlightBeam(){const e=new Ge(.09,2.85,13,28,1,!0);e.translate(0,-13/2,0),e.rotateX(Math.PI/2);const n=new ve({name:"FlashlightVolume",transparent:!0,depthWrite:!1,side:Ce,blending:Ve,uniforms:{uTime:{value:0},uColor:{value:new At(12376063)},uIntensity:{value:.032}},vertexShader:`
        varying float vAlong;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vAlong = clamp(-position.z / ${13 .toFixed(1)}, 0.0, 1.0);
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
          float softEdge = smoothstep(0.02, 0.52, facing);
          float along = smoothstep(0.0, 0.07, vAlong) * (1.0 - smoothstep(0.4, 1.0, vAlong));
          float grain = 0.74 + 0.26 * sin(vAlong * 23.0 - uTime * 2.1 + vViewDir.x * 17.0) * cos(vAlong * 13.0 + uTime * 1.4);
          float alpha = softEdge * along * grain * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),i=new J(e,n);i.name="flashlight-volume",i.position.set(.15,-.11,-.14),i.renderOrder=5,i.visible=!1,i.frustumCulled=!1,this.camera.add(i),this.flashBeam=i,this.flashBeamMat=n}buildBounceLights(){for(let t=0;t<4;t++){const e=new Ae(16747848,0,11,2);e.name=`fire-bounce-${t}`,this.scene.add(e),this.bounceLights.push({light:e})}this.stats.bounceLights=this.bounceLights.length}buildWindParticles(){const t=new Ue(.1,.17),e=new ut({color:16777215,roughness:.85,side:Ce});me(e,"leaf");const n=64,i=new Mn(t,e,n);i.name="wind-leaves",i.frustumCulled=!1;const s=ye(18027);for(let v=0;v<n;v++)this.leafState.push({x:s()*30,z:s()*30,y:s()*4.6,phase:s()*Math.PI*2,spin:1+s()*2.6,size:.6+s()*.9}),this.tmpColor.setHSL(.18+s()*.2,.3+s()*.16,.2+s()*.12),i.setColorAt(v,this.tmpColor);i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.scene.add(i),this.leafMesh=i,this.stats.leaves=n;const o=190,a=new Float32Array(o*3),l=new Float32Array(o),c=new Float32Array(o*3),h=ye(99013);for(let v=0;v<o;v++)a[v*3]=h()*26,a[v*3+1]=h()*4.4,a[v*3+2]=h()*26,l[v]=h()*Math.PI*2;const u=new be;u.setAttribute("position",new Fe(c,3));const d=hv(),f=new tr({map:d,color:12181488,size:.065,transparent:!0,opacity:.55,blending:Ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),g=new no(u,f);g.name="wind-dust",g.frustumCulled=!1,this.scene.add(g),this.dust=g,this.dustBase=a,this.dustPhase=l,this.stats.dust=o}update(t,e,n,i,s,o){const a=this.world.getNightTheme();pn.uWindTime.value=e;const l=.55+Math.sin(e*.043)*.58+Math.sin(e*.117+1.3)*.16;pn.uWindDir.value.set(Math.cos(l),Math.sin(l));const h=.42+(.55+.25*Math.sin(e*.29)+.2*Math.sin(e*.71+2.1)+.28*Math.pow(Math.max(0,Math.sin(e*.16+.8)),4))*.62;if(pn.uWindStrength.value=h,Yh.uSssLight.value=i?.32:o?1:.62,this.pond.update(e,{skyTop:a.skyTop,skyHorizon:a.skyHorizon,sunColor:a.sunColor,ambient:a.ambient},o,i),this.shaftGroup.visible=!i,this.shaftMat){const v=this.shaftMat.uniforms;v.uTime.value=e,this.tmpColor.setHex(a.sunColor).lerp(this.tmpColorB.setHex(a.skyHorizon),.35),v.uColor.value.copy(this.tmpColor),v.uIntensity.value=(s?.13:.105)+Math.sin(e*.33)*.018}this.flashBeam&&this.flashBeamMat&&(this.flashBeam.visible=o&&!i,this.flashBeamMat.uniforms.uTime.value=e,this.flashBeamMat.uniforms.uIntensity.value=.03+.005*Math.sin(e*7.3));const d=(i?[]:this.world.getFires()).filter(v=>v.kind==="campfire"&&v.baseIntensity>0).sort((v,m)=>ks(v.x,v.z,n.x,n.z)-ks(m.x,m.z,n.x,n.z)).slice(0,this.bounceLights.length);for(let v=0;v<this.bounceLights.length;v++){const m=this.bounceLights[v],p=d[v];if(!p){m.light.intensity=0;continue}const y=v*2.4+.6,M=1.1,_=p.x+Math.cos(y)*M,b=p.z+Math.sin(y)*M;m.light.position.set(_,this.world.terrainHeight(_,b)+.32,b),m.light.intensity=(3.2+Math.sin(e*9.3+v*1.7)*.4)*(s?0:1),m.light.distance=10.5}this.heroLight&&(this.heroLight.intensity=i?0:4.6+Math.sin(e*1.25)*1,this.heroLight.visible=!i),this.heroPodsMat&&(this.heroPodsMat.emissiveIntensity=.95+.3*Math.sin(e*1.7)),this.ruinLight&&(this.ruinLight.intensity=i?0:2.5+Math.sin(e*1.05+.7)*.7,this.ruinLight.visible=!i),this.heroGroup&&(this.heroGroup.visible=!i);for(const v of this.heroMushrooms)v.visible=!i;const f=pn.uWindDir.value,g=1.6+h*3.4;if(this.leafMesh&&(this.leafMesh.visible=!i,!i)){for(let p=0;p<this.leafState.length;p++){const y=this.leafState[p],M=((y.x+e*g*f.x+Math.sin(e*.9+y.phase)*.8)%30+30)%30,_=((y.z+e*g*f.y+Math.cos(e*.7+y.phase)*.8)%30+30)%30,b=n.x+M-15,A=n.z+_-15,R=n.y+.9+y.y+Math.sin(e*1.8+y.phase)*.55;this.dummy.position.set(b,R,A),this.dummy.rotation.set(Math.sin(e*y.spin+y.phase)*1.1,e*y.spin*.6+y.phase,Math.cos(e*y.spin*.8+y.phase)*.9),this.dummy.scale.setScalar(y.size),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(p,this.dummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0}if(this.dust&&this.dustBase&&this.dustPhase&&(this.dust.visible=!i,!i)){const v=this.dust.geometry.attributes.position,m=v.array,p=26,y=p/2,M=.35+h*.65;for(let _=0;_<this.dustPhase.length;_++){const b=this.dustPhase[_],A=((this.dustBase[_*3]+e*M*f.x)%p+p)%p,R=((this.dustBase[_*3+2]+e*M*f.y)%p+p)%p;m[_*3]=n.x+A-y+Math.sin(e*.5+b)*.35,m[_*3+1]=n.y-.4+this.dustBase[_*3+1]+Math.sin(e*.62+b*2.3)*.35,m[_*3+2]=n.z+R-y+Math.cos(e*.43+b)*.35}v.needsUpdate=!0,this.dust.material.opacity=.45+.14*Math.sin(e*.8)}}prepareRefraction(t,e,n){this.pond.prepareRefraction(t,e,n)}getDebugInfo(){return{noiseDisplacement:"3D fBm vertex displacement on boulders, pebbles, ruin stones; multi-wave GPU water displacement",fractalBranching:{variants:this.stats.fractalVariants,instancedTrees:this.stats.instancedTrees,heroTree:this.stats.heroTree,segments:this.stats.fractalSegments},instancing:{instancedMeshes:this.stats.instancedMeshes},pbrMaterials:{weatheredMaterials:this.stats.weathered,textureSets:this.stats.weathered>0?10:0},weathering:"Procedural moss, rust, cracks, grain, roof seams, damp pits baked into PBR map sets",ambientOcclusion:"SSAO post-process pass + AO texture maps on weathered materials",waterRefraction:{enabled:!0,target:"half-res HDR scene capture sampled through animated ripple normals"},caustics:{enabled:!0,mode:"projected additive caustic shader on pond bed + submerged stones"},subsurfaceScattering:{enabled:!0,materials:this.stats.sssMaterials},windSimulation:{direction:[Number(pn.uWindDir.value.x.toFixed(2)),Number(pn.uWindDir.value.y.toFixed(2))],strength:Number(pn.uWindStrength.value.toFixed(2)),leaves:this.stats.leaves,dust:this.stats.dust},volumetricLight:{shafts:this.stats.shafts,flashlightBeam:!!this.flashBeam},globalIllumination:{envMap:!!this.scene.environment,environmentIntensity:Number(this.scene.environmentIntensity.toFixed(2)),bounceLights:this.stats.bounceLights},depthOfField:!0,colorGrading:!0,heroTreePos:[Number(this.stats.heroX.toFixed(1)),Number(this.stats.heroZ.toFixed(1))]}}}function ks(r,t,e,n){return Math.hypot(r-e,t-n)}function hv(){const r=document.createElement("canvas");r.width=48,r.height=48;const t=r.getContext("2d"),e=t.createRadialGradient(24,24,0,24,24,24);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(190,230,255,0.7)"),e.addColorStop(1,"rgba(120,180,220,0)"),t.fillStyle=e,t.fillRect(0,0,48,48),new ni(r)}const uv={name:"AfterlightColorGrade",uniforms:{tDiffuse:{value:null},uTime:{value:0},uLift:{value:[0,0,0]},uGain:{value:[1,1,1]},uShadowTint:{value:[0,0,0]},uHighlightTint:{value:[0,0,0]},uContrast:{value:1.05},uSaturation:{value:1.04},uVignette:{value:.32},uGrain:{value:.028},uAberration:{value:.0014}},vertexShader:`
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
  `},ln={wood:new ut({color:7295033,roughness:.92}),woodLight:new ut({color:9004615,roughness:.9}),woodDark:new ut({color:3877409,roughness:.95}),roof:new ut({color:1844523,roughness:.78,metalness:.12,flatShading:!0}),stone:new ut({color:6055275,roughness:.96,flatShading:!0}),stoneDark:new ut({color:3489091,roughness:.95,flatShading:!0}),metal:new ut({color:4938335,roughness:.48,metalness:.7}),metalDark:new ut({color:1844779,roughness:.55,metalness:.65}),fabric:new ut({color:8217930,roughness:1}),fabricDark:new ut({color:4930094,roughness:1}),paper:new ut({color:14208950,roughness:1,emissive:3352859,emissiveIntensity:.4}),glow:new ut({color:16765578,roughness:.4,emissive:16751421,emissiveIntensity:2.8}),glowSoft:new ut({color:7163439,roughness:.6,emissive:16747051,emissiveIntensity:1.15}),cyan:new ut({color:11072756,roughness:.25,emissive:4381160,emissiveIntensity:2.6}),flameOuter:new We({color:16743214,transparent:!0,opacity:.42,blending:Ve,depthWrite:!1,toneMapped:!1}),flameInner:new We({color:16768402,transparent:!0,opacity:.56,blending:Ve,depthWrite:!1,toneMapped:!1}),echoEdge:new ut({color:10351871,emissive:4446190,emissiveIntensity:2.4,roughness:.25})},cs=new ut({color:532523,emissive:1534854,emissiveIntensity:.9,roughness:.18,metalness:.78,transparent:!0,opacity:.88}),zs=new ut({color:265491,emissive:934487,emissiveIntensity:.65,roughness:.24,metalness:.82,transparent:!0,opacity:.9}),El=new ut({color:11992063,emissive:5497590,emissiveIntensity:2.9,roughness:.2,metalness:.3}),jn=new ut({color:11860223,emissive:4379887,emissiveIntensity:2.7,roughness:.14,metalness:.25,transparent:!0,opacity:.92}),Zh={wood:cs,woodLight:cs,woodDark:zs,roof:zs,stone:cs,stoneDark:zs,metal:cs,metalDark:zs,fabric:cs,fabricDark:zs,paper:jn,glow:jn,glowSoft:cs,cyan:jn,flameOuter:jn,flameInner:jn,echoEdge:El},Kh=new We({color:6540722,transparent:!0,opacity:.3,depthWrite:!1}),dv=new We({color:15755868,transparent:!0,opacity:.28,depthWrite:!1}),kn=r=>r;me(kn(ln.wood),"wood");me(kn(ln.woodLight),"wood");me(kn(ln.woodDark),"woodDark");me(kn(ln.roof),"roof");me(kn(ln.stone),"stone");me(kn(ln.stoneDark),"stone");me(kn(ln.metal),"metal");me(kn(ln.metalDark),"metal");me(kn(ln.fabric),"fabric");me(kn(ln.fabricDark),"fabric");const oe=ln,di=El,fv=jn;function pv(r){return r==="echo"?Zh:ln}function mv(r,t){const e=t?Kh:dv;r.traverse(n=>{const i=n;i.isMesh&&(i.material=e)})}function jt(r,t,e,n,i,s,o,a,l=0,c=0,h=0){const u=new J(new He(t,e,n),i);return u.position.set(s,o,a),u.rotation.set(l,c,h),u.castShadow=!0,u.receiveShadow=!0,r.add(u),u}function mi(r,t,e,n,i,s,o,a,l,c=0,h=0,u=0){const d=new J(new Ge(t,e,n,i),s);return d.position.set(o,a,l),d.rotation.set(c,h,u),d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}function Qa(r,t,e,n,i,s,o,a=0,l=0,c=0){const h=new J(new Pn(t,e,6,28),n);return h.position.set(i,s,o),h.rotation.set(a,l,c),r.add(h),h}function ta(r,t,e,n,i,s,o,a=0,l=0){const c=new J(new xi(t,0),n);return c.scale.y=e,c.position.set(i,s,o),c.rotation.set(a,0,l),r.add(c),c}function Ne(r,t,e,n,i,s,o,a=0){const l=jt(r,t,e,n,El,i,s,o,0,a,0);l.castShadow=!1,l.receiveShadow=!1}function gv(r,t,e){for(let l=0;l<9;l++){const c=l/9*Math.PI*2,h=new J(new fi(.21+l%3*.035,0),e.stone);h.position.set(Math.cos(c)*.66,.14+l%2*.03,Math.sin(c)*.66),h.scale.y=.75,h.rotation.set(l*.7,l*1.3,l*.4),h.castShadow=!0,h.receiveShadow=!0,r.add(h)}if(mi(r,.5,.56,.06,10,e.stoneDark,0,.06,0),mi(r,.085,.1,1.28,6,e.woodDark,0,.2,.05,0,.5,Math.PI/2),mi(r,.08,.095,1.22,6,e.woodDark,.04,.27,-.04,.2,-.7,Math.PI/2),mi(r,.07,.085,1.05,6,Zh.woodDark,-.02,.33,.02,-.55,.15,Math.PI/2),t==="ghost")return;if(t==="echo"){const l=ta(r,.24,2.2,jn,0,.7,0,.08,.12),c=ta(r,.16,1.9,jn,.2,.58,.1,.2,-.3),h=ta(r,.14,1.7,jn,-.17,.55,-.08,-.24,.35);r.userData.spin=[l,c,h],r.userData.kind="echo-campfire";return}const n=ln.flameOuter,i=ln.flameInner,s=new J(new sn(.37,1.05,7),n);s.position.set(0,.68,0);const o=new J(new sn(.26,.82,6),n);o.position.set(.16,.58,.08),o.rotation.z=-.22;const a=new J(new sn(.2,.62,6),i);a.position.set(-.03,.55,-.02),s.renderOrder=3,o.renderOrder=3,a.renderOrder=4,r.add(s,o,a),r.userData.flames=[s,o,a],r.userData.kind="campfire"}function vv(r,t,e){for(let n=0;n<4;n++){const i=-1.5+n;jt(r,3.98,.16,.94,n%2===0?e.wood:e.woodLight,0,.08,i)}jt(r,3.8,.12,.18,e.woodDark,0,-.02,-1.3),jt(r,3.8,.12,.18,e.woodDark,0,-.02,1.3),t==="echo"&&(Ne(r,4.02,.035,.05,0,.172,-1.98),Ne(r,4.02,.035,.05,0,.172,1.98),Ne(r,.05,.035,4.02,-1.98,.172,0),Ne(r,.05,.035,4.02,1.98,.172,0))}function _v(r,t,e){jt(r,4.04,.22,.28,e.woodDark,0,.2,0),jt(r,4.04,.24,.28,e.woodDark,0,2.68,0);const n=[.7,.76,.72,.8,.72,.76,.7];let i=-1.98;n.forEach((s,o)=>{const a=i+s/2,l=o===2||o===5?e.woodLight:e.wood;jt(r,s,2.36,.17,l,a,1.44,.02+o%2*.012),i+=s+.035}),jt(r,.11,2.85,.24,e.woodDark,-.28,1.48,.115,0,0,.64),t==="echo"&&(Ne(r,4.06,.045,.03,0,2.83,.16),Ne(r,.045,2.62,.03,-1.97,1.44,.16),Ne(r,.045,2.62,.03,1.97,1.44,.16))}function xv(r,t,e){jt(r,.28,2.86,.32,e.woodDark,-1.87,1.47,0),jt(r,.28,2.86,.32,e.woodDark,1.87,1.47,0),jt(r,4.04,.34,.34,e.woodDark,0,2.72,0),jt(r,3.44,.12,.2,e.woodLight,0,2.5,.02);const n=new le;n.position.set(-1.68,0,.06),n.rotation.y=-1.12,jt(n,1.42,2.3,.11,e.wood,.71,1.3,0),jt(n,.1,2.25,.14,e.woodDark,1.36,1.3,.02),jt(n,1.25,.12,.14,e.woodDark,.71,2.35,.02),jt(n,1.25,.12,.14,e.woodDark,.71,.3,.02);const i=new J(new ze(.065,8,6),e.metal);i.position.set(1.2,1.3,.1),n.add(i),r.add(n),t==="echo"&&(Ne(r,.05,2.55,.04,-1.7,1.5,.18),Ne(r,.05,2.55,.04,1.7,1.5,.18))}function yv(r,t,e){jt(r,4.72,.16,4.72,e.woodDark,0,.08,0);const n=new J(new sn(3.32,1.45,4),e.roof);n.rotation.y=Math.PI/4,n.position.y=.86,n.castShadow=!0,n.receiveShadow=!0,r.add(n);const i=new J(new ze(.11,8,6),t==="echo"?e.echoEdge:e.metalDark);i.position.y=1.64,r.add(i),t==="echo"&&(Ne(r,4.76,.045,.05,0,.17,-2.32),Ne(r,4.76,.045,.05,0,.17,2.32),Ne(r,.05,.045,4.76,-2.32,.17,0),Ne(r,.05,.045,4.76,2.32,.17,0))}function Mv(r,t,e){[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]].forEach(([i,s])=>jt(r,.11,.36,.11,e.woodDark,i,.18,s)),jt(r,2.06,.18,1.04,e.woodDark,0,.37,0),jt(r,1.92,.17,.9,e.fabric,0,.55,0),jt(r,1.08,.09,.94,e.fabricDark,.4,.655,0),jt(r,.46,.14,.62,e.paper,-.67,.69,0,0,.05,0),jt(r,.09,.86,1.04,e.woodDark,-1.04,.62,0),t==="echo"&&(Ne(r,2.08,.035,.04,0,.47,-.53),Ne(r,2.08,.035,.04,0,.47,.53))}function wv(r,t,e){mi(r,.06,.1,2.45,6,e.woodDark,0,1.225,0),jt(r,.82,.08,.08,e.woodDark,.34,2.42,0),jt(r,.07,.38,.07,e.metalDark,.66,2.27,0),mi(r,.04,.2,.16,6,e.metalDark,.66,2,0),jt(r,.25,.34,.25,e.glow,.66,1.77,0),jt(r,.31,.06,.31,e.metalDark,.66,1.57,0),jt(r,.045,.4,.045,e.metalDark,.52,1.77,-.12),jt(r,.045,.4,.045,e.metalDark,.8,1.77,-.12),jt(r,.045,.4,.045,e.metalDark,.52,1.77,.12),jt(r,.045,.4,.045,e.metalDark,.8,1.77,.12),jt(r,.5,.08,.5,e.stone,0,.04,0),r.userData.kind="lantern",t==="echo"&&Ne(r,.03,2.4,.03,.1,1.24,.08)}function Sv(r,t,e){[[.58,.22,0,.24],[.42,.42,.04,.62],[.32,.35,-.03,.98]].forEach(([a,l,c,h],u)=>{const d=new J(new fi(a,0),e.stone);d.position.set(c,h,.03*u),d.scale.y=l*2.2,d.rotation.set(.2*u,.6*u,.1),d.castShadow=!0,r.add(d)}),jt(r,.34,.8,.34,e.stoneDark,0,1.22,0,.02,.2,.02);const i=new J(new xi(.28,0),e.cyan);i.scale.y=1.5,i.position.set(0,2,0),r.add(i);const s=Qa(r,.56,.026,e.echoEdge,0,1.98,0,Math.PI/2,0,.15),o=Qa(r,.72,.018,e.echoEdge,0,1.96,0,Math.PI/2+.4,.3,0);r.userData.spin=[i,s,o],r.userData.kind="ward",t==="echo"&&(Ne(r,.04,1.9,.04,-.52,1.1,.1,.1),Ne(r,.04,1.9,.04,.52,1.1,-.1,.1))}function bv(r,t,e){for(let s=0;s<3;s++){const o=s/3*Math.PI*2+.4,a=mi(r,.045,.06,1.75,5,e.metalDark,Math.cos(o)*.34,.72,Math.sin(o)*.34);a.rotation.z=Math.cos(o)*.28,a.rotation.x=-Math.sin(o)*.28}mi(r,.055,.08,2.4,6,e.metal,0,2,0),jt(r,.34,.42,.26,e.metalDark,0,.78,.2),jt(r,.22,.15,.03,e.cyan,0,.85,.34);const n=Qa(r,.4,.035,e.metal,0,2.65,0,Math.PI/2,0,0);r.add(n);const i=new J(new ze(.15,12,10),e.cyan);i.position.set(0,3.25,0),r.add(i),jt(r,.035,.72,.035,e.metalDark,.12,3.02,.04),r.userData.spin=[i],r.userData.kind="beacon",t==="echo"&&Ne(r,.03,2.4,.03,.12,2,.12)}function ea(r,t){const e=new le,n=pv(t);switch(r){case"campfire":gv(e,t,n);break;case"floor":vv(e,t,n);break;case"wall":_v(e,t,n);break;case"door":xv(e,t,n);break;case"roof":yv(e,t,n);break;case"bed":Mv(e,t,n);break;case"lantern":wv(e,t,n);break;case"ward":Sv(e,t,n);break;case"beacon":bv(e,t,n);break}return t==="ghost"&&(e.traverse(i=>{const s=i;s.isMesh&&(s.material=Kh,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=5)}),e.userData.isGhost=!0),e}function Xc(r){switch(r){case"campfire":return{w:1.45,d:1.45,blocking:!0};case"floor":return{w:4,d:4,blocking:!1};case"wall":return{w:4,d:.4,blocking:!0};case"door":return{w:4,d:.4,blocking:!1};case"roof":return{w:4.4,d:4.4,blocking:!1};case"bed":return{w:2.05,d:1.05,blocking:!0};case"lantern":return{w:.4,d:.4,blocking:!1};case"ward":return{w:1.2,d:1.2,blocking:!0};case"beacon":return{w:1,d:1,blocking:!0}}}let na=null;function ds(){if(na)return na;const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,0.78)"),e.addColorStop(.5,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new ni(r);return n.colorSpace=Le,na=n,n}function jh(r,t={}){const i=document.createElement("canvas");i.width=768,i.height=320;const s=i.getContext("2d"),o=t.bg??"#0d1718",a=t.fg??"#e5d9bb",l=t.accent??"#e2a45b";s.fillStyle=o,s.fillRect(0,0,768,320);for(let d=0;d<700;d++)s.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,s.fillRect(Math.random()*768,Math.random()*320,Math.random()*90+10,Math.random()*2+1);s.strokeStyle=t.border??"rgba(226,164,91,0.55)",s.lineWidth=5,s.strokeRect(16,16,736,288),s.strokeStyle="rgba(229,217,187,0.16)",s.lineWidth=2,s.strokeRect(28,28,712,264),s.textAlign="center",s.textBaseline="middle";const c=r[0]??"",h=r[1]??"";if(s.fillStyle=l,s.fillRect(768/2-44,54,88,4),s.fillStyle=a,s.font="700 86px Cinzel, Georgia, serif",s.fillText(c,768/2,142,648),h){s.fillStyle=l,s.font='600 36px "Barlow Condensed", "Arial Narrow", sans-serif';const d=h.toUpperCase().split("");s.fillText(d.join(" "),768/2,232,658)}const u=new ni(i);return u.colorSpace=Le,u.anisotropy=4,u}function tl(r){const n=document.createElement("canvas");n.width=640,n.height=360;const i=n.getContext("2d");if(i.fillStyle=r==="wall"?"#02080b":"#041216",i.fillRect(0,0,640,360),r==="wall"){const c=i.createLinearGradient(0,0,0,360);c.addColorStop(0,"rgba(41,189,214,0.12)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,640,360),i.textAlign="center",i.fillStyle="#c9fbff",i.shadowColor="#45d9f0",i.shadowBlur=26,i.font="700 112px Cinzel, Georgia, serif",i.fillText("AFTERLIGHT",640/2,160,600),i.shadowBlur=12,i.font='600 30px "Barlow Condensed", sans-serif',i.fillStyle="#6ce2f2",i.fillText("M E M O R Y   A N C H O R   ·   0 9",640/2,238),i.fillStyle="rgba(108,226,242,0.4)",i.fillRect(120,272,400,2),i.font='500 20px "IBM Plex Mono", monospace',i.fillStyle="rgba(160,236,244,0.7)",i.fillText("BLACKPINE FOREST  //  LOOP ACTIVE  //  03 CORES",640/2,312);const h=new ni(n);return h.colorSpace=Le,h}i.strokeStyle="rgba(89,208,226,0.11)",i.lineWidth=1;for(let c=0;c<640;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,360),i.stroke();for(let c=0;c<360;c+=32)i.beginPath(),i.moveTo(0,c),i.lineTo(640,c),i.stroke();const s={tower:["RELAY TOWER 07",["SIGNAL LOCK: 87.6 MHz","MEMORY DENSITY: 0.82","ECHO SOURCE: UNKNOWN"]],relay:["AFTERLIGHT // ENGINE",["CORES: 0 / 3","ANCHOR STABILITY: 61%","SUBJECT 09: AWAKE"]],terminal:["MEMORY ENGINE",["SELECT PROCESS","> SEVER LOOP","> BECOME SIGNAL"]]},[o,a]=s[r]??s.terminal;i.fillStyle="#8cecf5",i.shadowColor="#40d4e8",i.shadowBlur=12,i.font='700 40px "IBM Plex Mono", monospace',i.fillText(o,34,62),i.shadowBlur=0,i.fillStyle="rgba(140,236,245,0.8)",i.font='500 24px "IBM Plex Mono", monospace',a.forEach((c,h)=>{i.fillText(c,34,118+h*42)}),i.strokeStyle="#ffb056",i.lineWidth=3,i.beginPath();for(let c=30;c<610;c+=5){const h=292+Math.sin(c*.04)*18*Math.sin(c*.011)+Math.sin(c*.17)*6;c===30?i.moveTo(c,h):i.lineTo(c,h)}i.stroke(),r==="terminal"&&(i.strokeStyle="rgba(255,176,86,0.75)",i.lineWidth=2,i.strokeRect(26,78,588,174),i.fillStyle="#ffb056",i.fillRect(46,98,12,22));const l=new ni(n);return l.colorSpace=Le,l.anisotropy=4,l}function Ev(){const r=document.createElement("canvas");r.width=256,r.height=64;const t=r.getContext("2d");t.fillStyle="#0b0e0e",t.fillRect(0,0,256,64),t.fillStyle="#d49a3f";for(let n=-64;n<300;n+=56)t.beginPath(),t.moveTo(n,64),t.lineTo(n+28,64),t.lineTo(n+76,0),t.lineTo(n+48,0),t.closePath(),t.fill();for(let n=0;n<240;n++)t.fillStyle=`rgba(0,0,0,${Math.random()*.35})`,t.fillRect(Math.random()*256,Math.random()*64,Math.random()*14+2,Math.random()*3+1);const e=new ni(r);return e.colorSpace=Le,e.wrapS=ei,e.wrapT=ei,e}const so=-42,Di=new D(0,so,320),ui={minX:-6.35,maxX:6.35,minZ:316.25,maxZ:323.95},xn=new ut({color:5265756,roughness:.93}),ki=new ut({color:2173229,roughness:.95}),gi=new ut({color:6845045,roughness:.9}),Jh=new ut({color:16742251,emissive:16724772,emissiveIntensity:2.8,roughness:.4}),Yc=new ut({color:16764554,emissive:16751429,emissiveIntensity:1.5,roughness:.5}),hs=new ut({color:10023413,emissive:4183527,emissiveIntensity:1.8,roughness:.4}),Tv=new ut({color:14866621,emissive:7298364,emissiveIntensity:.5,roughness:1,side:Ce}),ia=new ut({color:5193265,roughness:.93}),qc=new ut({color:6508605,roughness:.92}),$c=new ut({color:3484194,roughness:.95,side:Ce}),Tn=new ut({color:465701,emissive:1134698,emissiveIntensity:.85,roughness:.2,metalness:.78,transparent:!0,opacity:.9}),_n=new ut({color:265491,emissive:931143,emissiveIntensity:.75,roughness:.24,metalness:.8}),Zc=new ut({color:332829,emissive:867666,emissiveIntensity:.8,roughness:.25,metalness:.7,side:Ce,transparent:!0,opacity:.92}),Zr=new ut({map:Ev(),roughness:.75,metalness:.2});function G(r,t,e,n,i,s,o,a,l=0,c=0,h=0,u=!0){const d=new J(new He(t,e,n),i);return d.position.set(s,o,a),d.rotation.set(l,c,h),d.castShadow=u,d.receiveShadow=!0,r.add(d),d}function ge(r,t,e,n,i,s,o,a,l=0,c=0,h=0,u=8,d=!0){const f=new J(new Ge(t,e,n,u),i);return f.position.set(s,o,a),f.rotation.set(l,c,h),f.castShadow=d,f.receiveShadow=!0,r.add(f),f}function Ln(r,t,e,n,i,s=6){const o=new D(...t),a=new D(...e),l=o.distanceTo(a),c=new J(new Ge(n,n,l,s),i);return c.position.copy(o).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new D(0,1,0),a.clone().sub(o).normalize()),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function ro(r,t,e,n,i,s,o){const a=new be,l=t/2;a.setAttribute("position",new ne([-l,0,0,l,0,0,0,e,0],3)),a.setIndex([0,1,2]),a.computeVertexNormals();const c=new J(a,n);c.position.set(i,s,o),r.add(c)}function sr(r,t,e,n,i,s,o,a=!0){const l=new Qs({map:ds(),color:t,transparent:!0,opacity:e,blending:Ve,depthWrite:!1,depthTest:a,toneMapped:!1}),c=new eo(l);return c.scale.set(n,n,1),c.position.set(i,s,o),r.add(c),c}function Tl(r,t,e,n,i,s,o,a={},l=0){const c=jh(t,a),h=new ut({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.55,roughness:.75}),u=new J(new Ue(e,n),h);return u.position.set(i,s,o),u.rotation.y=l,r.add(u),u}function Al(r,t,e,n,i=.2){const s=new J(new Ue(.38,.5),Tv);return s.rotation.x=-Math.PI/2,s.rotation.z=i,s.position.set(t,e,n),r.add(s),sr(r,16761709,.26,1.25,t,e+.22,n),s}function Re(r,t,e,n,i,s){return{minX:r+e-i/2,maxX:r+e+i/2,minZ:t+n-s/2,maxZ:t+n+s/2}}function Av(r,t,e,n){const i=new le;i.position.set(t,e,n),r.add(i);const s=oe;G(i,8.2,.22,6.6,s.woodDark,0,.09,0);for(let u=0;u<8;u++)G(i,.94,.12,6.3,u%2?s.wood:s.woodLight,-3.5+u,.24,0);G(i,8.2,3.35,.26,ia,0,1.82,-3.13),G(i,.26,3.35,6.4,ia,-3.97,1.82,0),G(i,.26,3.35,6.4,qc,3.97,1.82,0),G(i,2.43,3.35,.26,ia,-2.66,1.82,3.13),G(i,2.43,3.35,.26,qc,2.66,1.82,3.13),G(i,2.95,.52,.28,s.woodDark,0,3.24,3.13),[.75,1.72,2.7].forEach(u=>{G(i,8.12,.07,.3,s.woodDark,0,u,3.14,0,0,0,!1),G(i,.3,.07,6.3,s.woodDark,3.98,u,0,0,0,0,!1),G(i,.3,.07,6.3,s.woodDark,-3.98,u,0,0,0,0,!1)}),ro(i,8.1,1.9,$c,0,3.48,-3.12),ro(i,8.1,1.9,$c,0,3.48,3.12),G(i,9,.2,4.25,s.roof,0,4.42,1.72,.55,0,0),G(i,9,.2,4.25,s.roof,0,4.42,-1.72,-.55,0,0),G(i,9.1,.18,.24,s.metalDark,0,5.47,0,0,0,0,!1),G(i,.72,2.2,.72,xn,2.55,5.15,-1.15),[2.66,-2.66].forEach(u=>{G(i,1.1,.9,.05,Yc,u,2.12,3.28,0,0,0,!1),G(i,1.2,.09,.11,s.woodDark,u,2.62,3.3,0,0,0,!1),G(i,1.2,.09,.11,s.woodDark,u,1.62,3.3,0,0,0,!1),G(i,.08,.9,.11,s.woodDark,u,2.12,3.3,0,0,0,!1)}),G(i,.05,.95,1.55,Yc,4.12,2.1,.9,0,0,0,!1),G(i,.09,.09,1.65,s.woodDark,4.14,2.6,.9,0,0,0,!1),G(i,.09,.09,1.65,s.woodDark,4.14,1.6,.9,0,0,0,!1),G(i,.09,.95,.08,s.woodDark,4.14,2.1,.9,0,0,0,!1),G(i,7.5,.16,2.15,s.wood,0,.12,4.32),G(i,2.6,.13,.62,s.woodLight,0,.08,5.68),[-3.25,3.25].forEach(u=>{G(i,.2,3,.2,s.woodDark,u,1.58,5.1),G(i,.13,.85,.13,s.wood,u,2.2,4.2,.65,0,0)}),G(i,7.9,.15,2.5,s.roof,0,3.12,4.25,.12,0,0),G(i,7.9,.13,.16,s.woodDark,0,3.02,5.48,0,0,0,!1),Tl(i,["RANGER STATION","07  ·  BLACKPINE"],2.65,1.02,0,3.33,3.3),G(i,.05,.45,.05,s.metalDark,-1.7,2.86,3.55,0,0,0,!1),G(i,.24,.3,.24,s.glow,-1.7,2.54,3.55,0,0,0,!1),G(i,.3,.06,.3,s.metalDark,-1.7,2.72,3.55,0,0,0,!1),G(i,.3,.06,.3,s.metalDark,-1.7,2.37,3.55,0,0,0,!1),G(i,2.45,.1,1,s.woodLight,1.2,1.02,-1.95),G(i,.12,.78,.9,s.woodDark,.05,.62,-1.95),G(i,.12,.78,.9,s.woodDark,2.35,.62,-1.95),G(i,.72,.74,.82,s.wood,1.92,.6,-1.95),G(i,.68,.24,.06,s.woodDark,1.92,.76,-1.52),G(i,.68,.24,.06,s.woodDark,1.92,.42,-1.52),G(i,.58,.32,.3,s.metalDark,.9,1.24,-1.98),G(i,.4,.12,.03,s.cyan,.9,1.28,-1.82,0,0,0,!1),ge(i,.02,.02,.55,s.metal,.7,1.5,-2.05,0,0,.25,5,!1),ge(i,.13,.16,.05,s.metalDark,2,1.1,-2.1,0,0,0,10,!1),ge(i,.025,.025,.42,s.metal,2,1.32,-2.1,0,0,0,5,!1);const o=new J(new sn(.22,.24,10,1,!0),s.glowSoft);o.position.set(2,1.53,-2.1),o.rotation.x=Math.PI,i.add(o),Al(i,1.28,1.1,-1.72,.22),G(i,.02,.02,.25,s.metal,1.62,1.09,-1.68,0,.5,0,!1),G(i,.55,.08,.55,s.woodDark,1.25,.62,-.7),G(i,.55,.7,.08,s.wood,1.25,1,-.44),[[1,-.45],[1.5,-.45],[1,-.95],[1.5,-.95]].forEach(([u,d])=>G(i,.07,.44,.07,s.woodDark,u,.42,d)),[1.05,1.72,2.38].forEach(u=>{G(i,.32,.07,2.3,s.woodDark,-3.72,u,-1.1)}),G(i,.26,.42,1.2,s.fabricDark,-3.68,1.32,-1.5),G(i,.28,.36,.4,s.paper,-3.66,1.96,-1.75),G(i,.3,.34,.34,s.metalDark,-3.66,1.96,-1.2),G(i,.26,.3,.5,s.fabric,-3.7,2.6,-.7),G(i,.96,.22,2.1,s.woodDark,3.12,.48,.82),G(i,.86,.16,1.95,s.fabric,3.12,.64,.82),G(i,.74,.1,.9,s.fabricDark,3.12,.76,1.25),G(i,.6,.14,.42,s.paper,3.12,.8,-.02),ge(i,.5,.6,.76,s.woodDark,-1.35,.7,-.75,0,0,0,10),G(i,1.1,.12,1.1,s.woodLight,-1.35,1.12,-.75),ge(i,.34,.4,.16,s.metalDark,-1.35,1.25,-.75,0,0,0,12);const a=new Ae(16754518,42,15,1.7);a.position.set(-1.7,2.6,3.7),i.add(a);const l=new Ae(16756838,58,13,1.7);l.position.set(.8,2.35,-1),i.add(l);const c=new Ae(16760698,18,6,1.8);c.position.set(2,1.45,-2.05),i.add(c);const h=[Re(t,n,0,-3.13,8.2,.36),Re(t,n,-3.97,0,.36,6.4),Re(t,n,3.97,0,.36,6.4),Re(t,n,-2.66,3.13,2.45,.36),Re(t,n,2.66,3.13,2.45,.36),Re(t,n,1.2,-1.95,2.5,1.05),Re(t,n,3.12,.82,1.02,2.15),Re(t,n,-1.35,-.75,1.15,1.15)];return{group:i,colliders:h,corePos:new D(t-1.35,e+1.82,n-.75),notePos:new D(t+1.28,e+1.2,n-1.72)}}function Rv(r,t,e,n){const i=new le;i.position.set(t,e,n),i.visible=!1,r.add(i);const s=oe;G(i,5.4,.2,5.4,ki,0,.05,0),G(i,4.7,.12,4.7,xn,0,.16,0);const o=[.2,4.1,8,11.9,15.8,19.7],a=b=>1.58-(1.58-.34)*b,l=(b,A,R)=>{const P=a(R/5);return[b*P,o[R],A*P]};for(let b=0;b<5;b++){const A=(b+1)/5;for(const U of[-1,1])for(const B of[-1,1])Ln(i,l(U,B,b),l(U,B,b+1),.085,s.metal);const R=a(A),P=o[b+1];Ln(i,[-R,P,-R],[R,P,-R],.045,s.metal),Ln(i,[-R,P,R],[R,P,R],.045,s.metal),Ln(i,[-R,P,-R],[-R,P,R],.045,s.metal),Ln(i,[R,P,-R],[R,P,R],.045,s.metal);const w=l(-1,1,b),x=l(1,1,b+1);Ln(i,w,x,.04,s.metal);const E=l(1,-1,b),I=l(-1,-1,b+1);Ln(i,E,I,.04,s.metal)}ge(i,.05,.09,3.1,s.metalDark,0,21.25,0,0,0,0,6),ge(i,.025,.035,1.4,s.metal,0,23.2,0,0,0,0,5);for(const[b,A]of[[9,1],[14.2,-1]]){const R=new J(new ze(.72,12,8,0,Math.PI*2,0,Math.PI/2),s.metal);R.position.set(A*1.15,b,.25),R.rotation.set(Math.PI/2,0,A*.9),R.castShadow=!0,i.add(R),Ln(i,[A*a(b/20),b,0],[A*1.1,b,.2],.05,s.metalDark)}ge(i,.03,.03,2.5,s.metal,.9,18.6,0,0,0,0,5,!1),ge(i,.03,.03,2,s.metal,-.9,18,0,0,0,0,5,!1);const c=new J(new ze(.2,12,10),Jh);c.position.set(0,24,0),i.add(c);const h=new Ae(16728374,95,46,1.6);h.position.set(0,24,0),i.add(h);const u=sr(i,16730684,.6,5.5,0,24,0),d=-3.85,f=1.95;[[d-1.65,f-1.45],[d+1.65,f-1.45],[d-1.65,f+1.45],[d+1.65,f+1.45]].forEach(([b,A])=>G(i,.1,2.7,.1,s.metalDark,b,1.42,A)),G(i,3.7,.13,3.25,s.roof,d,2.85,f,0,0,.035),G(i,3.7,.1,.1,s.metalDark,d,2.68,f-1.5);for(let b=-2;b<=2;b++)G(i,.05,.05,3.2,s.metalDark,d+b*.7,2.93-b*.025,f,0,0,0,!1);G(i,.5,.06,.14,s.glow,d-.4,2.62,f);const v=new Ae(7333106,52,12,1.7);v.position.set(d-.2,2.35,f+.4),i.add(v),G(i,1.75,.95,.68,s.metalDark,-4.55,.66,1.15),G(i,1.82,.1,.78,s.metal,-4.55,1.16,1.15);const m=tl("tower"),p=new We({map:m,toneMapped:!1}),y=new J(new Ue(1.15,.62),p);y.position.set(-4.5,1.46,1.38),y.rotation.set(-.48,-.12,0),i.add(y),G(i,1,.4,.08,s.metalDark,-4.55,.86,1.51);for(let b=0;b<5;b++)G(i,.07,.07,.04,b%2?s.cyan:s.glow,-4.92+b*.18,.9,1.56,0,0,0,!1);Ln(i,[-4.2,.19,1.5],[-1.7,.25,1.2],.035,s.metalDark,5),Ln(i,[-3.7,.2,2.2],[-1.5,.28,1.6],.03,s.metalDark,5),G(i,1.1,.92,1,s.woodDark,-3.35,.66,2.55),G(i,1.16,.1,1.06,s.wood,-3.35,1.11,2.55),G(i,.9,.08,.05,s.metal,-3.35,.7,3.07),G(i,.05,.76,.08,s.metal,-3.8,.66,2.58),G(i,.05,.76,.08,s.metal,-2.9,.66,2.58),Al(i,-4.24,1.22,1.14,-.35),ge(i,.02,.02,.55,s.metal,-5.12,1.46,1.14,0,0,.18,5,!1);const M=new J(new sn(.15,.2,8,1,!0),s.glowSoft);M.position.set(-5.06,1.72,1.2),M.rotation.set(.5,0,.3),i.add(M),G(i,1.05,.78,.68,s.metalDark,-5.05,.55,2.65),G(i,.8,.08,.05,s.glowSoft,-5.05,.62,3,0,0,0,!1),ge(i,.07,.07,.45,s.metal,-4.55,.82,2.8),Tl(i,["RELAY TOWER","07  ·  KEEP CLEAR"],2.5,.98,-1.95,1.65,1.92,{bg:"#12100c",fg:"#f2dfb7",accent:"#ffb056"},-.35),G(i,.1,1.65,.1,s.metalDark,-2.8,.9,1.95),G(i,.1,1.65,.1,s.metalDark,-1.1,.9,1.95);const _=[Re(t,n,0,0,4,4),Re(t,n,-4.55,1.15,1.85,.8),Re(t,n,-3.35,2.55,1.2,1.1),Re(t,n,-5.05,2.65,1.1,.75)];return{group:i,colliders:_,corePos:new D(t-3.35,e+1.72,n+2.55),notePos:new D(t-4.24,e+1.32,n+1.14),beaconLight:h,beaconSprite:u}}function Cv(r,t,e,n){const i=new le;i.position.set(t,e,n),i.visible=!1,r.add(i);for(let f=0;f<8;f++)G(i,.94,.14,6.3,f%2?Tn:_n,-3.5+f,.15,0,0,0,(f%3-1)*.012);G(i,8.25,.1,.05,di,0,.23,3.18,0,0,0,!1),G(i,8.2,3.35,.26,Tn,0,1.82,-3.13,0,0,.014),G(i,.26,3.35,6.4,Tn,-3.97,1.82,0,0,0,-.02),G(i,.26,3.35,6.4,_n,3.97,1.82,0,.018,0,0),G(i,2.43,3.35,.26,Tn,-2.66,1.82,3.13,0,0,.022),G(i,2.43,3.35,.26,_n,2.66,1.82,3.13,0,0,-.025),G(i,2.95,.52,.28,_n,0,3.24,3.13),[[.045,2,.05,-1.44,2.02,3.28],[.045,2,.05,1.44,2.02,3.28],[2.92,.045,.05,0,3.27,3.29],[.05,2.6,.05,-4.12,1.86,0],[.05,3.2,.05,-4.11,1.84,-2.75],[.05,3.2,.05,4.11,1.84,2.6],[2.6,.05,.05,1.9,1.45,-3.28],[2.4,.045,.05,-1.8,2.45,-3.28],[.045,3.1,.05,3.15,1.8,3.29]].forEach(([f,g,v,m,p,y])=>G(i,f,g,v,di,m,p,y,0,0,0,!1)),ro(i,8.1,1.9,Zc,0,3.48,-3.12),ro(i,8.1,1.9,Zc,0,3.48,3.12),G(i,9.15,.2,4.35,_n,-.08,4.52,1.75,.56,0,.035),G(i,9.15,.2,4.35,_n,.08,4.42,-1.72,-.52,0,-.045),G(i,9.2,.06,.1,di,0,5.58,.06,0,0,.035,!1),G(i,9.25,.06,.1,di,-.08,5.25,3.68,0,0,.035,!1),[2.66,-2.66].forEach(f=>{G(i,1.25,.11,.06,hs,f,2.12,3.3,0,0,-.05,!1),G(i,1.25,.11,.06,hs,f,1.62,3.3,0,0,-.05,!1),G(i,.11,.6,.06,hs,f,1.87,3.3,0,0,0,!1)}),G(i,.05,1.1,1.9,hs,-4.13,2.1,-1,0,0,.08,!1),G(i,.05,1.3,.12,hs,4.13,2.05,.9,0,0,0,!1),G(i,.05,.12,1.6,hs,4.13,1.9,.9,0,0,0,!1),G(i,7.5,.16,2.2,_n,0,.1,4.32,0,0,.012),[-3.25,3.25].forEach((f,g)=>{G(i,.2,3,.2,Tn,f,1.58,5.1,.05*(g?1:-1),0,.08*(g?1:-1))}),G(i,7.95,.15,2.5,_n,0,3.1,4.25,.14,0,.02),G(i,7.8,.045,.06,di,0,2.95,5.48,0,0,0,!1);const o=new ut({map:jh(["ECHO CABIN","IT REMEMBERS YOU"],{bg:"#06141b",fg:"#c9f7fb",accent:"#65e0f0",border:"rgba(101,224,240,0.55)"}),emissive:16777215,emissiveIntensity:.6,roughness:.6});o.emissiveMap=o.map;const a=new J(new Ue(2.6,1.02),o);a.position.set(0,3.34,3.3),a.rotation.z=-.035,i.add(a),G(i,2.05,.12,1.05,Tn,-1.5,1.02,-1.8),G(i,.12,.8,.9,_n,-2.4,.6,-1.8),G(i,.12,.8,.9,_n,-.6,.6,-1.8),Al(i,-1.5,1.1,-1.72,-.18),ge(i,.13,.16,.05,Tn,-2.15,1.11,-1.95,0,0,0,10,!1),ge(i,.03,.03,.45,Tn,-2.05,1.36,-1.95,0,0,.35,5,!1),ge(i,.5,.62,.78,_n,.75,.7,-.55,0,0,0,8),G(i,1.2,.12,1.2,Tn,.75,1.13,-.55,0,0,.02),ge(i,.38,.44,.16,di,.75,1.28,-.55,0,0,0,14,!1),G(i,.55,.08,.55,Tn,.55,.62,.85),G(i,.55,.7,.08,Tn,.55,1,1.1),[[.3,1.08],[.8,1.08],[.3,.6],[.8,.6]].forEach(([f,g])=>G(i,.07,.44,.07,_n,f,.4,g));const l=[];[[-3.2,3.7,3,.28,1.8],[3.1,4.1,3.3,.2,1.5],[.2,5,4.1,.18,1.6],[-4.9,2.8,1.4,.16,1.3]].forEach(([f,g,v,m,p])=>{const y=new J(new xi(m,0),fv);y.position.set(f,g,v),y.scale.y=p,i.add(y),l.push(y)});const h=new Ae(5890034,78,19,1.7);h.position.set(0,2.5,-.4),i.add(h);const u=new Ae(4704226,36,13,1.8);u.position.set(0,2.8,4.2),i.add(u),sr(i,5822702,.36,9,0,2.6,1);const d=[Re(t,n,0,-3.13,8.2,.36),Re(t,n,-3.97,0,.36,6.4),Re(t,n,3.97,0,.36,6.4),Re(t,n,-2.66,3.13,2.45,.36),Re(t,n,2.66,3.13,2.45,.36),Re(t,n,-1.5,-1.8,2.1,1.1),Re(t,n,.75,-.55,1.2,1.2),Re(t,n,.55,.85,.6,.65)];return{group:i,colliders:d,corePos:new D(t+.75,e+1.82,n-.55),notePos:new D(t-1.5,e+1.22,n-1.72),spins:l}}function Pv(r,t,e,n){const i=new le;i.position.set(t,e,n),i.visible=!1,r.add(i),G(i,6.4,3.6,5,ki,0,1.85,-.65),G(i,2.3,2.7,1.3,xn,-3.45,1.4,.95,0,.52,0),G(i,2.3,2.7,1.3,xn,3.45,1.4,.95,0,-.52,0),G(i,6.9,.5,5.4,xn,0,3.72,-.6),G(i,4.2,.3,1,ki,1,4.05,-1.8),ge(i,.24,.3,.8,xn,-1.7,4.35,-1.6,0,0,0,10),G(i,1.2,.7,.7,xn,-2,4.2,-.4),G(i,5.2,.14,1.9,xn,0,.05,3.05),G(i,4.4,.12,.6,gi,0,.12,4.15),G(i,.5,3.15,.75,gi,-1.62,1.6,1.96),G(i,.5,3.15,.75,gi,1.62,1.6,1.96),G(i,3.75,.52,.8,gi,0,3.14,1.96),G(i,4.2,1.25,.45,xn,0,3.86,1.72),G(i,2.78,2.8,.2,ki,0,1.44,1.72),G(i,2.55,2.62,.18,oe.metalDark,0,1.43,2.03),G(i,2.1,2.2,.06,oe.metal,0,1.43,2.13);for(let m=-1;m<=1;m++)G(i,.11,2.25,.08,oe.metalDark,m*.68,1.43,2.15);G(i,2.12,.11,.08,oe.metalDark,0,1.43,2.15);const s=new J(new Pn(.52,.06,8,28),oe.metal);s.position.set(0,1.5,2.22),i.add(s),G(i,.94,.08,.06,oe.metal,0,1.5,2.23),G(i,.08,.94,.06,oe.metal,0,1.5,2.23),ge(i,.13,.13,.12,oe.metalDark,0,1.5,2.26,Math.PI/2,0,0,10);const o=new ut({color:2825501,emissive:3805712,emissiveIntensity:.35,roughness:.5});G(i,.055,2.52,.04,o,0,1.43,2.17,0,0,0,!1).visible=!1,G(i,.05,2.75,.06,o,-1.33,1.55,2.36,0,0,0,!1),G(i,.05,2.75,.06,o,1.33,1.55,2.36,0,0,0,!1),G(i,2.7,.05,.06,o,0,2.91,2.36,0,0,0,!1),G(i,.36,.5,.1,oe.metalDark,1.14,1.55,2.26);const a=new ut({color:3808796,emissive:16729656,emissiveIntensity:1.8,roughness:.4});G(i,.22,.24,.04,a,1.14,1.6,2.33,0,0,0,!1);for(let m=0;m<3;m++)G(i,.26,.03,.03,oe.metal,1.14,1.4-m*.07,2.33,0,0,0,!1);const l=new J(new Ue(3.3,.28),Zr);l.position.set(0,2.87,2.37),i.add(l);const c=new J(new Ue(.26,2.55),Zr);c.position.set(-1.36,1.55,2.35),c.rotation.z=Math.PI/2,i.add(c);const h=new J(new Ue(.26,2.55),Zr);h.position.set(1.75,1.55,2.95),h.rotation.y=0,h.visible=!1,i.add(h),Tl(i,["RELAY 09","AUTHORIZED MINDS ONLY"],3.3,1.03,0,3.86,1.96,{bg:"#0c1214",fg:"#dfe6df",accent:"#e3a44c"}),ge(i,.05,.09,3,oe.metalDark,-2.2,5.4,-1.6,0,0,0,6),ge(i,.025,.03,1.1,oe.metal,-2.2,7.3,-1.6,0,0,0,5);const u=Jh.clone(),d=new J(new ze(.15,10,8),u);d.position.set(-2.2,7.95,-1.6),i.add(d);const f=new Ae(16730687,55,26,1.7);f.position.set(-2.2,7.95,-1.6),i.add(f),sr(i,16731201,.5,4,-2.2,7.95,-1.6),G(i,.9,.8,.9,oe.woodDark,4.35,.45,2.85,0,.25,0),G(i,.95,.1,.95,oe.wood,4.35,.88,2.85,0,.25,0),ge(i,.34,.34,.95,oe.metalDark,-4.4,.5,2.75,0,0,0,12),G(i,.02,.4,.05,oe.metal,4.35,.55,3.31,0,.25,0,!1).visible=!1;const g=new Ae(6611700,0,14,1.8);g.position.set(0,2.9,3.4),i.add(g);const v=[Re(t,n,0,-.35,8.6,6.1)];return{group:i,colliders:v,doorPos:new D(t,e+1.5,n+2.8),unlockLight:g,keypadMat:a,seamMat:o,beaconMat:u}}function Dv(r){const t=new le;t.position.copy(Di),t.visible=!1,r.add(t);const e=oe;G(t,14.6,.24,9.6,ki,0,-.12,-.05),G(t,14.6,.24,9.6,ki,0,4.5,-.05),G(t,14.6,4.7,.3,ki,0,2.25,-4.8),G(t,14.6,4.7,.3,xn,0,2.25,4.68),G(t,.3,4.7,9.6,xn,-7.1,2.25,-.05),G(t,.3,4.7,9.6,xn,7.1,2.25,-.05);for(let E=-4;E<=4;E++)G(t,.06,.025,9,e.metalDark,E*1.55,.015,0,0,0,0,!1);for(let E=-2;E<=2;E++)G(t,13.4,.025,.06,e.metalDark,0,.016,E*1.7,0,0,0,!1);[-6.8,-4.4,-2,.4,2.8,5.2,6.8].forEach(E=>{G(t,.22,4.4,.28,gi,E,2.22,-4.6,0,0,0,!1),G(t,.22,4.4,.28,gi,E,2.22,4.5,0,0,0,!1)}),[-4,-1.3,1.3,4].forEach(E=>{G(t,13.9,.24,.28,gi,0,4.36,E,0,0,0,!1)}),[-6.92,6.92].forEach(E=>{G(t,.06,.09,7.4,e.cyan,E,3.35,-.1,0,0,0,!1),G(t,.06,.05,7.4,e.cyan,E,.42,-.1,0,0,0,!1)});const n=tl("wall"),i=new We({map:n,toneMapped:!0,color:12899290}),s=new J(new Ue(6.8,3.5),i);s.position.set(0,3.05,-4.62),t.add(s),[-5.95,5.95].forEach((E,I)=>{[-2.7,-.85,1].forEach((U,B)=>{G(t,1.15,2.55,.9,e.metalDark,E,1.3,U),G(t,.96,.06,.06,gi,E,2.55,U);for(let O=0;O<5;O++){const z=(O+B+I)%3===0?e.glow:e.cyan;G(t,.04,.035,.5,z,E+(I===0?.6:-.6),.55+O*.34,U,0,0,0,!1)}})});const o=new ut({color:1054748,roughness:.6,metalness:.4});[new Gs([new D(-5.8,4.35,-2.6),new D(-4.6,3.3,-2.2),new D(-2.2,3.6,-2),new D(-.6,3.45,-1)]),new Gs([new D(5.8,4.35,-2.6),new D(4.4,3.1,-2.35),new D(2.4,3.75,-2.2),new D(.6,3.45,-1)]),new Gs([new D(-5.6,4.35,1),new D(-4.5,2.6,1.2),new D(-2.4,1.25,.3),new D(-1.8,.7,-.55)]),new Gs([new D(5.6,4.35,1),new D(4.5,2.6,1.2),new D(2.4,1.25,.3),new D(1.8,.7,-.55)])].forEach(E=>{const I=new J(new xl(E,28,.075,6,!1),o);I.castShadow=!0,t.add(I)});const l=0,c=-1.05;ge(t,2.05,2.25,.42,e.metalDark,l,.21,c,0,0,0,28),ge(t,1.72,1.92,.5,e.metal,l,.67,c,0,0,0,28),ge(t,1.2,1.45,.34,e.metalDark,l,1.08,c,0,0,0,28),ge(t,.62,.82,1.2,e.metal,l,1.82,c,0,0,0,16),ge(t,.34,.46,.65,e.metalDark,l,2.66,c,0,0,0,12);const h=new J(new Pn(2.55,.035,6,54),e.cyan);h.rotation.x=Math.PI/2,h.position.set(l,.05,c),t.add(h);for(let E=0;E<12;E++){const I=E/12*Math.PI*2;G(t,.09,.03,.2,E%3===0?e.glow:e.cyan,l+Math.cos(I)*2.14,.44,c+Math.sin(I)*2.14,0,-I,0,!1)}const u=new ut({color:4008482,emissive:16747578,emissiveIntensity:1.2,roughness:.5}),d=new ut({color:11991551,emissive:4708848,emissiveIntensity:1.8,roughness:.3}),f=[];[-1.35,0,1.35].forEach(E=>{ge(t,.22,.28,.58,e.metalDark,E,.72,c+.8,0,0,0,8);const I=new J(new xi(.17,0),u);I.position.set(E,1.18,c+.8),I.scale.y=1.45,t.add(I),f.push(I)});const g=new J(new ze(.42,20,16),new We({color:7653594,toneMapped:!0}));g.position.set(l,3.2,c),t.add(g),sr(t,7333883,.22,3.2,l,3.2,c);const v=new ut({color:10285048,emissive:4511981,emissiveIntensity:1.3,roughness:.25,metalness:.6}),m=new J(new Pn(1.05,.045,8,48),v);m.position.set(l,3.2,c),m.rotation.x=1.1,t.add(m);const p=new J(new Pn(1.45,.035,8,54),v);p.position.set(l,3.2,c),p.rotation.x=-.7,t.add(p);const y=new J(new Pn(.86,.03,8,42),e.glow);y.position.set(l,3.2,c),y.rotation.y=1.2,t.add(y),G(t,2.1,.82,.62,e.metalDark,0,.55,1.38),G(t,2.2,.12,.85,e.metal,0,1,1.32,-.25,0,0);const M=tl("terminal"),_=new We({map:M,toneMapped:!0,color:13622754}),b=new J(new Ue(1.45,.54),_);b.position.set(0,1.16,1.54),b.rotation.x=-.62,t.add(b),G(t,1.5,.05,.3,e.metalDark,0,1.08,1.05,.15,0,0,!1);for(let E=0;E<8;E++)G(t,.1,.035,.07,E%3===0?e.glow:e.cyan,-.6+E*.17,1.13,1.04,.15,0,0,!1);G(t,2.7,3,.16,e.metalDark,0,1.5,4.52),G(t,.06,2.8,.06,e.glow,-1.38,1.5,4.42,0,0,0,!1),G(t,.06,2.8,.06,e.glow,1.38,1.5,4.42,0,0,0,!1),G(t,2.82,.06,.06,e.glow,0,2.95,4.42,0,0,0,!1);for(let E=0;E<4;E++)G(t,.12,.65,.05,Zr,-.9+E*.6,3.55,4.44,0,0,0,!1);const A=new Ae(8251899,34,20,1.8);A.position.set(l,3.1,c),t.add(A);const R=new Ae(16755550,10,13,1.85);R.position.set(-4.5,3.3,2.2),t.add(R);const P=new Ae(5560302,12,13,1.85);P.position.set(4.5,3.3,2),t.add(P);const w=new Ae(5035758,10,11,1.85);w.position.set(0,3.1,-3.7),t.add(w);const x=[{minX:-2.1,maxX:2.1,minZ:Di.z-3.45,maxZ:Di.z+1.72},{minX:-6.9,maxX:-5.3,minZ:Di.z-3.3,maxZ:Di.z+1.55},{minX:5.3,maxX:6.9,minZ:Di.z-3.3,maxZ:Di.z+1.55}];return{group:t,colliders:x,terminalPos:new D(0,so+1.3,320+1.15),orb:g,rings:[m,p,y],sockets:f,socketOnMat:d,coreLight:A,entry:new D(0,0,323.5)}}const sa=[{fog:266262,fogDensity:.028,skyTop:133135,skyHorizon:663592,hemiSky:6989252,hemiGround:1384730,hemiIntensity:.4,sunColor:10996975,sunIntensity:.62,ambient:.13,moonColor:14675711,starOpacity:.72},{fog:461848,fogDensity:.03,skyTop:197647,skyHorizon:1382965,hemiSky:8226503,hemiGround:1579816,hemiIntensity:.4,sunColor:11057391,sunIntensity:.6,ambient:.14,moonColor:14870271,starOpacity:.78},{fog:985362,fogDensity:.031,skyTop:525068,skyHorizon:2758185,hemiSky:10779304,hemiGround:2103328,hemiIntensity:.44,sunColor:13937112,sunIntensity:.62,ambient:.14,moonColor:16770272,starOpacity:.74},{fog:395542,fogDensity:.032,skyTop:132113,skyHorizon:1448770,hemiSky:8031196,hemiGround:1119782,hemiIntensity:.4,sunColor:10467071,sunIntensity:.6,ambient:.14,moonColor:14674175,starOpacity:.8},{fog:920339,fogDensity:.033,skyTop:459786,skyHorizon:2695219,hemiSky:11900089,hemiGround:1971996,hemiIntensity:.4,sunColor:14398665,sunIntensity:.6,ambient:.14,moonColor:16771548,starOpacity:.76}],Kc={camp:74,wild:74};function Yn(r,t,e){const n=new Qs({map:ds(),color:r,transparent:!0,opacity:t,blending:Ve,depthWrite:!1,toneMapped:!1,fog:!1}),i=new eo(n);return i.scale.set(e,e,1),i}class Iv{scene;skyGroup=new le;skyMat;stars;starsMat;moon;moonHalo;hemi;sun;ambient;theme=sa[0];time=0;features=[];featureByKey=new Map;envObstacles=[];pondFloorY=0;terrain;trees=[];trunkMesh;foliageMeshes=[];dummy=new Me;treeColor=new At;ranger;tower;echo;bunker;relay;relayActive=!1;staticColliders=[];notePositions={};cores;echoGroup=new le;trailGroup=new le;nodes=[];placedBuilds=[];fires=[];ghost=null;ghostType=null;focusedNode=null;pulseWave;pulseWaveMat;pulseStarted=-10;pulseRadius=36;hollows=[];hollowMat=new ut({color:329996,roughness:1,metalness:0});hollowEyeMat=new We({color:16760178,toneMapped:!1});motes=[];fogWisps=[];flashlightRig=null;flashlightLight=null;flashlightOn=!1;flashlightActive=!1;currentNight=1;bunkerUnlocked=!1;coreSocketsOn=0;constructor(t){this.scene=t,this.setupFeatures(),this.scene.add(this.echoGroup),this.scene.add(this.trailGroup),this.echoGroup.name="echo-camp",this.trailGroup.name="echo-trail",this.buildSky(),this.buildTerrain(),this.buildForest(),this.buildLandmarks(),this.buildCores(),this.buildResources(),this.buildMotes(),this.addStartDecor(),this.pulseWaveMat=new We({color:9169397,transparent:!0,opacity:0,blending:Ve,depthWrite:!1,side:Ce,toneMapped:!1}),this.pulseWave=new J(new _l(.96,1,80),this.pulseWaveMat),this.pulseWave.rotation.x=-Math.PI/2,this.pulseWave.visible=!1,this.scene.add(this.pulseWave),this.setNightEnvironment(1)}setupFeatures(){const t=[{key:"camp",flatR:15,clearR:15.5},{key:"ranger",flatR:13,clearR:15},{key:"tower",flatR:11,clearR:12.5},{key:"echo",flatR:13,clearR:15},{key:"bunker",flatR:11.5,clearR:12.5}];for(const i of t){const s=Pi[i.key],o={key:i.key,x:s.x,z:s.z,flatR:i.flatR,blend:8,clearR:i.clearR,h:jo(s.x,s.z)};this.features.push(o),this.featureByKey.set(i.key,o)}const e=jo(bt.x,bt.z)-bt.depth,n={key:"pond",x:bt.x,z:bt.z,flatR:bt.floorR,blend:bt.blend,clearR:bt.clearR,h:e};this.features.push(n),this.featureByKey.set("pond",n),this.pondFloorY=e}terrainHeight(t,e){let n=jo(t,e);for(const i of this.features){const s=Math.hypot(t-i.x,e-i.z);if(s<i.flatR+i.blend){const o=Ie(i.flatR,i.flatR+i.blend,s);n=kt(i.h,n,o)}}return n}featureHeight(t){return this.featureByKey.get(t).h}pathPolylines(){const t=Pi.camp,e=Pi.ranger,n=Pi.tower,i=Pi.echo,s=Pi.bunker;return[[[t.x,t.z],[3,-12],[0,-28],[e.x,e.z]],[[t.x,t.z],[16,2],[37,-2],[n.x,n.z]],[[t.x,t.z],[-17,-3],[-37,-10],[i.x,i.z]],[[t.x,t.z],[14,-12],[27,-28],[s.x,s.z]],[[e.x,e.z],[20,-35],[29,-38],[s.x,s.z]]]}distanceToPaths(t,e){let n=1/0;for(const i of this.pathPolylines())for(let s=0;s<i.length-1;s++){const o=i[s],a=i[s+1];n=Math.min(n,Jg(t,e,o[0],o[1],a[0],a[1]))}return n}insideClearing(t,e,n=0){for(const i of this.features)if(se(t,e,i.x,i.z)<i.clearR+n)return!0;return!1}makeGroundTexture(){const n=4.266666666666667,i=document.createElement("canvas");i.width=1024,i.height=1024;const s=i.getContext("2d"),o=d=>(d/240+.5)*1024;s.fillStyle="#16251d",s.fillRect(0,0,1024,1024);const a=ye(90210),l=["#112019","#1b2e23","#1e3528","#243a2c","#19271d","#283223","#1a2a25"];for(let d=0;d<360;d++){const f=a()*1024,g=a()*1024,v=35+a()*120,m=s.createRadialGradient(f,g,0,f,g,v),p=l[Math.floor(a()*l.length)];m.addColorStop(0,p),m.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=m,s.fillRect(f-v,g-v,v*2,v*2)}s.globalAlpha=1;const c=(d,f,g)=>{s.globalAlpha=g,s.strokeStyle=f,s.lineWidth=d*n,s.lineCap="round",s.lineJoin="round";for(const v of this.pathPolylines())s.beginPath(),v.forEach(([m,p],y)=>{const M=o(m)+(y>0&&y<v.length-1?Math.sin(m*.3)*7:0),_=o(p)+(y>0&&y<v.length-1?Math.cos(p*.2)*7:0);y===0?s.moveTo(M,_):s.lineTo(M,_)}),s.stroke()};c(6.2,"#242e25",.65),c(4.5,"#3f3d31",.9),c(2.5,"#5a503f",.72);const h=[["camp",14.5,.82],["ranger",11.5,.9],["tower",10.2,.88],["echo",11.5,.88],["bunker",10.4,.92]];for(const[d,f,g]of h){const v=this.featureByKey.get(d),m=o(v.x),p=o(v.z),y=f*n,M=s.createRadialGradient(m,p,0,m,p,y);M.addColorStop(0,`rgba(86,76,59,${g})`),M.addColorStop(.62,`rgba(70,63,49,${g*.82})`),M.addColorStop(.86,`rgba(51,52,41,${g*.45})`),M.addColorStop(1,"rgba(35,44,34,0)"),s.globalAlpha=1,s.fillStyle=M,s.beginPath(),s.arc(m,p,y,0,Math.PI*2),s.fill();for(let _=0;_<90;_++){const b=a()*Math.PI*2,A=Math.pow(a(),.7)*y*.85;s.fillStyle=a()>.5?"rgba(116,103,80,0.22)":"rgba(31,37,30,0.24)",s.beginPath(),s.ellipse(m+Math.cos(b)*A,p+Math.sin(b)*A,2+a()*9,1+a()*4,a()*3,0,Math.PI*2),s.fill()}}for(let d=0;d<7e3;d++){const f=a()*1024,g=a()*1024,v=1+a()*7,m=a();s.fillStyle=m>.62?`rgba(112,128,88,${.035+a()*.05})`:`rgba(5,12,9,${.05+a()*.08})`,s.beginPath(),s.arc(f,g,v,0,Math.PI*2),s.fill()}for(let d=0;d<2400;d++){const f=a()*1024,g=a()*1024;s.strokeStyle=a()>.5?"rgba(88,112,76,0.22)":"rgba(35,58,45,0.3)",s.lineWidth=1,s.beginPath(),s.moveTo(f,g),s.lineTo(f+(a()-.5)*5,g-2-a()*5),s.stroke()}const u=new ni(i);return u.colorSpace=Le,u.anisotropy=8,u}buildTerrain(){const n=new Ue(240,240,150,150);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let o=0;o<i.count;o++){const a=i.getX(o),l=i.getZ(o);i.setY(o,this.terrainHeight(a,l))}n.computeVertexNormals();const s=new ut({map:this.makeGroundTexture(),roughness:.98,metalness:.02});this.terrain=new J(n,s),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildSky(){this.scene.add(this.skyGroup),this.skyMat=new ve({side:Ze,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new At(133135)},horizonColor:{value:new At(928305)}},vertexShader:`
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
      `});const t=new J(new ze(190,32,18),this.skyMat);t.renderOrder=-20,this.skyGroup.add(t);const e=560,n=ye(5519),i=new Float32Array(e*3);for(let o=0;o<e;o++){const a=n()*Math.PI*2,l=.08+Math.pow(n(),.7)*.92,c=Math.sqrt(Math.max(0,1-l*l)),h=168+n()*12;i[o*3]=Math.cos(a)*c*h,i[o*3+1]=l*h,i[o*3+2]=Math.sin(a)*c*h}const s=new be;s.setAttribute("position",new Fe(i,3)),this.starsMat=new tr({color:13821951,size:1.35,map:ds(),transparent:!0,opacity:.72,depthWrite:!1,blending:Ve,fog:!1,sizeAttenuation:!0,toneMapped:!1}),this.stars=new no(s,this.starsMat),this.skyGroup.add(this.stars),this.moon=new J(new ze(3.9,24,18),new We({color:14675711,fog:!1,toneMapped:!1})),this.moon.position.set(38,62,-128),this.skyGroup.add(this.moon),this.moonHalo=new eo(new Qs({map:ds(),color:10471167,transparent:!0,opacity:.18,blending:Ve,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.moonHalo.scale.set(30,30,1),this.moonHalo.position.copy(this.moon.position),this.skyGroup.add(this.moonHalo),this.hemi=new Xd(6989252,1384730,.4),this.scene.add(this.hemi),this.sun=new Kd(10996975,.62),this.sun.position.set(-32,48,-52),this.sun.target.position.set(0,0,0),this.scene.add(this.sun),this.scene.add(this.sun.target),this.ambient=new jd(2767436,.13),this.scene.add(this.ambient),this.scene.fog=new pl(266262,.028),this.scene.background=new At(266262)}setNightEnvironment(t){const e=sa[Math.min(t-1,sa.length-1)];this.theme=e,this.skyMat.uniforms.topColor.value.setHex(e.skyTop),this.skyMat.uniforms.horizonColor.value.setHex(e.skyHorizon);const n=this.scene.fog;n.color.setHex(e.fog),n.density=this.relayActive?.012:e.fogDensity,this.scene.background.setHex(e.fog),this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.ambient.intensity=e.ambient,this.ambient.color.setHex(2636364),this.moon.material.color.setHex(e.moonColor),this.starsMat.opacity=e.starOpacity,this.moonHalo.material.color.setHex(e.moonColor);for(const i of this.fogWisps)i.sprite.material.color.setHex(e.skyHorizon).lerp(new At(10466998),.4)}treeSpotAllowed(t,e,n=-1){const i=Math.hypot(t,e);if(i<17||i>91)return!1;for(const s of this.features)if(se(t,e,s.x,s.z)<s.clearR+3.5)return!1;if(this.distanceToPaths(t,e)<5)return!1;for(let s=0;s<this.trees.length;s++){if(s===n)continue;const o=this.trees[s];if(se(t,e,o.x,o.z)<2.7)return!1}for(const s of this.envObstacles)if(se(t,e,s.x,s.z)<s.r+2.2)return!1;return!0}buildForest(){const t=ye(7731),e=470;let n=0;for(;this.trees.length<e&&n<9e3;){n++;let U;t()<.36?U=92+t()*24:U=9+Math.sqrt(t())*102;const B=t()*Math.PI*2,O=Math.cos(B)*U,z=Math.sin(B)*U;if(Math.abs(O)>132||Math.abs(z)>132)continue;let Y=!0;for(const ct of this.features)if(se(O,z,ct.x,ct.z)<ct.clearR+(U>92?-3:1.2)){Y=!1;break}if(!Y||U<92&&this.distanceToPaths(O,z)<4.4||U>=92&&this.distanceToPaths(O,z)<2.2)continue;const F=t()<.06&&U<88,$=.8+t()*.65,et=(F?4.6:5.6)+t()*(F?2.2:4.8);this.trees.push({x:O,z,ox:O,oz:z,radius:.34*$+.12,height:et,width:$,rot:t()*Math.PI*2,kind:F?1:0,phase:t()*Math.PI*2})}const i=this.trees.length,s=new Ge(.26,.4,1,6),o=new ut({color:16777215,roughness:.96});me(o,"bark"),pi(o,{amount:.022,heightMin:0,heightMax:.5,frequency:1.15}),this.trunkMesh=new Mn(s,o,i),this.trunkMesh.castShadow=!0,this.trunkMesh.receiveShadow=!1,this.trunkMesh.instanceMatrix.setUsage(Bl),this.scene.add(this.trunkMesh);const a=new ut({color:16777215,roughness:1,flatShading:!0});me(a,"leaf"),pi(a,{amount:.058,heightMin:-.5,heightMax:.5,frequency:1.55}),On(a,{color:5224596,strength:.58,power:2.35});const l=new sn(1,1,7);for(let U=0;U<3;U++){const B=new Mn(l,a,i);B.castShadow=!0,B.receiveShadow=!1,B.instanceMatrix.setUsage(Bl),this.foliageMeshes.push(B),this.scene.add(B)}const c=ye(991);for(let U=0;U<i;U++){this.trees[U];const B=c();this.treeColor.setHSL(.075+B*.04,.22+c()*.12,.115+c()*.055),this.trunkMesh.setColorAt(U,this.treeColor);for(let O=0;O<3;O++){const z=.38+c()*.055,Y=.34+c()*.18,F=.095+O*.016+c()*.04;this.treeColor.setHSL(z,Y,F),this.foliageMeshes[O].setColorAt(U,this.treeColor)}this.setTreeInstance(U)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.trunkMesh.instanceColor&&(this.trunkMesh.instanceColor.needsUpdate=!0),this.foliageMeshes.forEach(U=>{U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0)});const h=new _i(1,1),u=new ut({color:16777215,roughness:1,flatShading:!0});me(u,"leaf"),pi(u,{amount:.05,heightMin:0,heightMax:1,frequency:1.7}),On(u,{color:5816210,strength:.48,power:2.3});const d=300,f=new Mn(h,u,d);f.receiveShadow=!0;let g=0,v=0;const m=ye(312);for(;g<d&&v<5e3;){v++;const U=12+Math.sqrt(m())*88,B=m()*Math.PI*2,O=Math.cos(B)*U,z=Math.sin(B)*U;if(this.insideClearing(O,z,-.5)||this.distanceToPaths(O,z)<2.8)continue;const Y=this.terrainHeight(O,z),F=.55+m()*.95;this.dummy.position.set(O,Y+F*.34,z),this.dummy.rotation.set(0,m()*6.28,0),this.dummy.scale.set(F*(.9+m()*.5),F*.55,F*(.9+m()*.5)),this.dummy.updateMatrix(),f.setMatrixAt(g,this.dummy.matrix),this.treeColor.setHSL(.33+m()*.07,.28+m()*.16,.1+m()*.055),f.setColorAt(g,this.treeColor),g++}f.count=g,this.scene.add(f);const p=new sn(.085,.72,3);p.translate(0,.36,0);const y=new ut({color:16777215,roughness:1,flatShading:!0});me(y,"leaf"),pi(y,{amount:.17,heightMin:.04,heightMax:.72,frequency:2.1}),On(y,{color:6276746,strength:.5,power:2.2});const M=1500,_=new Mn(p,y,M);let b=0;v=0;const A=ye(818);for(;b<M&&v<7e3;){v++;const U=5+Math.sqrt(A())*88,B=A()*Math.PI*2,O=Math.cos(B)*U,z=Math.sin(B)*U;if(this.insideClearing(O,z,-4.5)&&A()<.78||this.distanceToPaths(O,z)<1.7&&A()<.85)continue;const Y=this.terrainHeight(O,z),F=.6+A()*1.15;this.dummy.position.set(O,Y,z),this.dummy.rotation.set((A()-.5)*.25,A()*6.28,(A()-.5)*.25),this.dummy.scale.set(F,F*(.7+A()*.8),F),this.dummy.updateMatrix(),_.setMatrixAt(b,this.dummy.matrix),this.treeColor.setHSL(.3+A()*.08,.26+A()*.14,.115+A()*.06),_.setColorAt(b,this.treeColor),b++}_.count=b,this.scene.add(_);const R=new fi(.6,0),P=new ut({color:16777215,roughness:.95,flatShading:!0});me(P,"rock");const w=34,x=new Mn(R,P,w);x.castShadow=!0,x.receiveShadow=!0;let E=0;v=0;const I=ye(2323);for(;E<w&&v<900;){v++;const U=14+Math.sqrt(I())*74,B=I()*Math.PI*2,O=Math.cos(B)*U,z=Math.sin(B)*U;if(this.insideClearing(O,z,0)||this.distanceToPaths(O,z)<3)continue;const Y=.5+I()*1.6;this.dummy.position.set(O,this.terrainHeight(O,z)+Y*.18,z),this.dummy.rotation.set(I()*2,I()*6.28,I()*2),this.dummy.scale.set(Y,Y*(.45+I()*.4),Y*(.7+I()*.5)),this.dummy.updateMatrix(),x.setMatrixAt(E,this.dummy.matrix);const F=.17+I()*.1;this.treeColor.setRGB(F*.92,F*1.02,F*1.05),x.setColorAt(E,this.treeColor),E++}x.count=E,this.scene.add(x)}setTreeInstance(t){const e=this.trees[t],n=this.terrainHeight(e.x,e.z);this.dummy.rotation.set(0,e.rot,0),this.dummy.position.set(e.x,n+e.height/2,e.z),this.dummy.scale.set(e.width,e.height,e.width),this.dummy.updateMatrix(),this.trunkMesh.setMatrixAt(t,this.dummy.matrix);const i=[{cy:.56,h:.46,r:2.25},{cy:.73,h:.38,r:1.78},{cy:.88,h:.31,r:1.3}];for(let s=0;s<3;s++){const o=i[s];e.kind===1?(this.dummy.position.set(e.x,-100,e.z),this.dummy.scale.set(1e-4,1e-4,1e-4)):(this.dummy.position.set(e.x,n+e.height*o.cy,e.z),this.dummy.rotation.set(0,e.rot+s*.5,0),this.dummy.scale.set(o.r*e.width,e.height*o.h,o.r*e.width)),this.dummy.updateMatrix(),this.foliageMeshes[s].setMatrixAt(t,this.dummy.matrix)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.foliageMeshes.forEach(s=>s.instanceMatrix.needsUpdate=!0)}shiftTrees(t){if(t<2)return 0;const e=ye(t*811+53),n=[];for(let o=0;o<this.trees.length;o++){const a=this.trees[o],l=Math.hypot(a.x,a.z);l>20&&l<88&&n.push(o)}for(let o=n.length-1;o>0;o--){const a=Math.floor(e()*(o+1));[n[o],n[a]]=[n[a],n[o]]}const i=Math.min(26,8+t*4);let s=0;for(const o of n){if(s>=i)break;const a=this.trees[o],l=e()*Math.PI*2,c=2.4+e()*4.2,h=a.x+Math.cos(l)*c,u=a.z+Math.sin(l)*c;if(!this.treeSpotAllowed(h,u,o))continue;let d=!1;for(const f of this.nodes)if(f.active&&se(h,u,f.x,f.z)<2.4){d=!0;break}d||(a.x=h,a.z=u,this.setTreeInstance(o),s++)}return s}buildLandmarks(){const t=this.featureHeight("ranger"),e=this.featureHeight("tower"),n=this.featureHeight("echo"),i=this.featureHeight("bunker"),s=Pi;this.ranger=Av(this.scene,s.ranger.x,t,s.ranger.z),this.tower=Rv(this.scene,s.tower.x,e,s.tower.z),this.echo=Cv(this.scene,s.echo.x,n,s.echo.z),this.bunker=Pv(this.scene,s.bunker.x,i,s.bunker.z),this.relay=Dv(this.scene),this.notePositions.ranger_note=this.ranger.notePos.clone(),this.notePositions.tower_tape=this.tower.notePos.clone(),this.notePositions.echo_note=this.echo.notePos.clone();for(const o of this.ranger.colliders)this.staticColliders.push({box:o,active:()=>this.ranger.group.visible});for(const o of this.tower.colliders)this.staticColliders.push({box:o,active:()=>this.tower.group.visible});for(const o of this.echo.colliders)this.staticColliders.push({box:o,active:()=>this.echo.group.visible});for(const o of this.bunker.colliders)this.staticColliders.push({box:o,active:()=>this.bunker.group.visible});for(const o of this.relay.colliders)this.staticColliders.push({box:o,active:()=>this.relayActive})}buildCores(){const t=["alpha","beta","gamma"],e={alpha:this.ranger.corePos.clone(),beta:this.tower.corePos.clone(),gamma:this.echo.corePos.clone()},n=new ut({color:16766619,emissive:16747060,emissiveIntensity:2.9,roughness:.16,metalness:.22,transparent:!0,opacity:.96}),i=new We({color:16774102,toneMapped:!1}),s=new ut({color:12572889,emissive:5425112,emissiveIntensity:1.8,roughness:.3,metalness:.6}),o={};for(const a of t){const l=e[a],c=new le;c.position.copy(l),c.visible=!1,this.scene.add(c);const h=new J(new xi(.29,0),n);h.scale.y=1.55,c.add(h);const u=new J(new xi(.13,0),i);u.scale.y=1.5,c.add(u);const d=new J(new Pn(.48,.026,6,30),s);d.rotation.x=1.1,c.add(d);const f=new J(new Pn(.62,.018,6,32),s);f.rotation.x=-.6,f.rotation.y=.8,c.add(f);const g=Yn(16756062,.55,3.4);c.add(g);const v=new Ae(16752715,46,12,1.75);c.add(v),o[a]={id:a,group:c,base:l,crystal:h,rings:[d,f],light:v,halo:g}}this.cores=o}setCoreVisible(t,e){this.cores[t].group.visible=e}getNotePosition(t){return this.notePositions[t]}setRelayActive(t){this.relayActive=t,this.relay.group.visible=t,this.bunker.group.visible=!t&&this.currentNight>=3;const e=this.scene.fog;e.density=t?.011:this.theme.fogDensity,this.hemi.intensity=t?.06:this.theme.hemiIntensity,this.sun.intensity=t?.08:this.theme.sunIntensity,this.ambient.intensity=t?.04:this.theme.ambient,this.moon.visible=!t,this.moonHalo.visible=!t,this.stars.visible=!t,this.coreSocketsOn=t?3:0,this.refreshRelaySockets()}refreshRelaySockets(){this.relay.sockets.forEach((t,e)=>{const n=t;n.material=e<this.coreSocketsOn?this.relay.socketOnMat:oe.glowSoft})}addStartDecor(){const t=new le;this.scene.add(t);const e=0,n=-2.4,i=this.terrainHeight(e,n);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new J(new fi(.2+f%2*.05,0),oe.stone);v.position.set(e+Math.cos(g)*.64,i+.12,n+Math.sin(g)*.64),v.rotation.set(f,f*1.7,f*.3),v.castShadow=!0,t.add(v)}const s=new J(new Ge(.46,.52,.05,12),oe.stoneDark);s.position.set(e,i+.04,n),t.add(s);const o=new J(new He(.9,.7,.7),oe.woodDark),a=this.terrainHeight(2.5,3.1);o.position.set(2.5,a+.35,3.1),o.rotation.y=.4,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new J(new He(.98,.08,.78),oe.wood);l.position.set(2.5,a+.72,3.1),l.rotation.y=.4,t.add(l);const c=new J(new Ue(1.4,1),new ut({color:4083525,roughness:1,side:Ce}));c.rotation.x=-Math.PI/2,c.rotation.z=.5,c.position.set(-2,this.terrainHeight(-2,3.7)+.04,3.7),t.add(c);const h=this.terrainHeight(-4,-6.2),u=new J(new Ge(.06,.08,1.8,6),oe.woodDark);u.position.set(-4,h+.85,-6.2),u.rotation.z=.14,u.castShadow=!0,t.add(u);const d=new J(new He(1.1,.34,.07),oe.wood);d.position.set(-3.65,h+1.5,-6.2),d.rotation.z=-.16,d.rotation.y=.3,t.add(d)}resourceColors={wood:14727040,stone:12641008,fiber:11005354,ember:16756822,ration:16769418};nodeVisual(t){const e=new le;if(t==="wood"){const n=new Ge(.08,.09,.95,6),i=new ut({color:6046513,roughness:.95}),s=new ut({color:4600357,roughness:.95}),o=new J(n,i);o.rotation.set(Math.PI/2,0,.5),o.position.set(0,.1,0);const a=new J(n,s);a.rotation.set(0,.6,Math.PI/2),a.position.set(.05,.2,.05);const l=new J(n,i);l.scale.set(.85,.85,.85),l.rotation.set(1.2,.2,Math.PI/2),l.position.set(-.03,.28,-.02),[o,a,l].forEach(h=>{h.castShadow=!0,h.receiveShadow=!0,e.add(h)});const c=new ut({color:8623469,roughness:1,side:Ce});for(let h=0;h<2;h++){const u=new J(new lo(.16,5),c);u.rotation.x=-Math.PI/2+.4,u.position.set(.35-h*.5,.18,.25+h*.1),e.add(u)}}else if(t==="stone"){const n=new ut({color:8029320,roughness:.95,flatShading:!0}),i=new ut({color:5594723,roughness:.95,flatShading:!0});[[.28,.22,.24,.2],[-.22,.16,.2,-.03],[.02,.46,.16,.18],[.3,.1,-.25,.1]].forEach(([o,a,l,c],h)=>{const u=new J(new fi(c+.08,0),h%2?i:n);u.position.set(o,a,l),u.rotation.set(h*.9,h*1.4,h*.6),u.castShadow=!0,e.add(u)})}else if(t==="fiber"){const n=new ut({color:11128729,emissive:4022864,emissiveIntensity:.55,roughness:.85});for(let s=0;s<7;s++){const o=s/7*Math.PI*2+.3,a=.22+s%3*.12,l=new J(new sn(.05,.62+s%2*.2,4),n);l.position.set(Math.cos(o)*.2,.28,Math.sin(o)*.2),l.rotation.set(Math.sin(o)*a,o,-Math.cos(o)*a),l.castShadow=!0,e.add(l)}const i=new J(new ze(.09,6,5),oe.paper);i.position.set(.04,.58,.02),e.add(i)}else if(t==="ember"){const n=new ut({color:14075301,emissive:7232576,emissiveIntensity:.35,roughness:.85}),i=new ut({color:16761709,emissive:16747574,emissiveIntensity:2.3,roughness:.5});[[0,.3,0,.2,.5],[.24,.2,.1,.14,.34],[-.2,.2,-.1,.15,.36],[.04,.16,-.24,.11,.28]].forEach(([a,l,c,h,u],d)=>{const f=new J(new Ge(.04,.055,u,6),n);f.position.set(a,l,c),f.rotation.z=(d-1.5)*.08,e.add(f);const g=new J(new ze(h,10,6,0,Math.PI*2,0,Math.PI/2),i);g.position.set(a+(d-1.5)*.02,l+u/2-.02,c),g.scale.y=.72,e.add(g)});const o=Yn(16752456,.34,1.7);o.position.set(0,.42,0),e.add(o)}else if(t==="ration"){const n=new ut({color:3819325,roughness:.8,metalness:.2}),i=new J(new He(.78,.48,.58),n);i.position.y=.25,i.castShadow=!0,e.add(i);const s=new J(new He(.84,.08,.64),new ut({color:5991e3,roughness:.8}));s.position.y=.52,e.add(s);const o=new J(new He(.3,.06,.04),oe.cyan);o.position.set(0,.4,.31),e.add(o);const a=new J(new He(.3,.06,.04),oe.glow);a.position.set(0,.26,.31),e.add(a);const l=Yn(16767116,.26,1.5);l.position.y=.45,e.add(l)}return e}addNode(t,e,n,i,s,o){if(Math.hypot(e,n)>zr-4||this.nodes.some(v=>se(v.x,v.z,e,n)<1.75))return null;for(const v of this.trees)if(se(v.x,v.z,e,n)<v.radius+1.25)return null;for(const v of this.features)if(v.key!=="camp"&&se(e,n,v.x,v.z)<v.clearR-3.2)return null;const a=this.terrainHeight(e,n),l=this.nodeVisual(t);l.position.set(e,a,n);const c=this.nodes.length;l.rotation.y=c*1.37%(Math.PI*2);const h=this.resourceColors[t],u=new We({color:h,transparent:!0,opacity:0,blending:Ve,depthWrite:!1,toneMapped:!1}),d=new J(new Ge(.045,.02,5.5,6,1,!0),u);d.position.y=2.75,d.visible=!1,l.add(d);const f=Yn(13629439,0,2.3);f.material.depthTest=!1,f.position.set(0,.45,0),l.add(f),this.scene.add(l);const g={id:c,type:t,x:e,z:n,amount:i,group:l,beam:d,beamMat:u,focus:f,active:!0,pulseUntil:-1,phase:c*1.71%6.28,procedural:s,movable:o};return this.nodes.push(g),g}buildResources(){const t=[["wood",2.9,-4.4,3],["wood",-4.2,-3.6,3],["wood",3.4,1.1,3],["stone",-4.6,2.4,2],["stone",4.8,4,2],["fiber",2.3,5.1,2],["fiber",-3.3,5.4,2],["ember",-5.7,-1.4,1],["ember",5.6,-2.2,1]];for(const[s,o,a,l]of t){const c=this.addNode(s,o,a,l,!1,!1);c&&(c.movable=!1)}const e=ye(60417),n=[{type:"wood",count:20,minR:8,maxR:58},{type:"stone",count:15,minR:9,maxR:62},{type:"fiber",count:15,minR:8,maxR:58},{type:"ember",count:17,minR:10,maxR:68}];for(const s of n){let o=0,a=0;for(;o<s.count&&a<500;){a++;const l=s.minR+Math.sqrt(e())*(s.maxR-s.minR),c=e()*Math.PI*2,h=Math.cos(c)*l,u=Math.sin(c)*l,d=this.nodes.length;this.addNode(s.type,h,u,$g[s.type],!0,!0)&&this.nodes.length>d&&o++}}const i=[["fiber",11.5,-39.5,2],["ember",4.2,-37.6,1],["wood",15.6,-38.2,3],["stone",49.5,-14,2],["fiber",50.5,-4,2],["ember",49,-5,1],["wood",-48,-12,3],["ember",-47,-22.8,1],["fiber",-49.2,-24,2],["wood",30.5,-34,3],["stone",42,-33.5,2]];for(const[s,o,a,l]of i){const c=this.addNode(s,o,a,l,!1,!1);c&&(c.movable=!1)}this.addNode("ration",11.7,-42.2,2,!1,!1),this.addNode("ration",50.2,-12,2,!1,!1),this.addNode("ration",-52.9,-14.8,2,!1,!1)}scatterNodes(t){if(t<2)return;const e=ye(t*313+7);for(const n of this.nodes)if(!(!n.movable||n.type!=="ember"&&n.type!=="fiber"||n.id%3!==0))for(let i=0;i<8;i++){const s=9+Math.sqrt(e())*56,o=e()*Math.PI*2,a=Math.cos(o)*s,l=Math.sin(o)*s;if(!this.insideClearing(a,l,-1)&&!this.trees.some(c=>se(c.x,c.z,a,l)<c.radius+1.8)&&!this.nodes.some(c=>c!==n&&se(c.x,c.z,a,l)<2)){n.x=a,n.z=l,n.group.position.set(a,this.terrainHeight(a,l),l);break}}}collectNode(t){t.active=!1,t.pulseUntil=-1,t.group.visible=!1,this.focusedNode===t&&(this.focusedNode=null,t.focus.material.opacity=0)}resetResources(){this.setFocusedNode(null);for(const t of this.nodes)t.active=!0,t.group.visible=!0,t.pulseUntil=-1,t.beam.visible=!1,t.beamMat.opacity=0,t.focus.material.opacity=0}setFocusedNode(t){this.focusedNode!==t&&(this.focusedNode&&(this.focusedNode.focus.material.opacity=0),this.focusedNode=t,t&&t.active&&(t.focus.material.opacity=.55))}triggerPulse(t,e,n){const i=36+e;this.pulseStarted=n,this.pulseRadius=i,this.pulseWave.visible=!0,this.pulseWave.position.set(t.x,this.terrainHeight(t.x,t.z)+.16,t.z);let s=0;for(const a of this.nodes){if(!a.active)continue;se(t.x,t.z,a.x,a.z)<=i&&(a.pulseUntil=n+9,a.beam.visible=!0,s++)}const o=this.repelHollows(t,Math.min(i,26),n);return{revealed:s,repelled:o,radius:i}}footprintHalf(t,e){const n=Xc(t);return Math.abs(Math.sin(e))>.7?{hw:n.d/2,hd:n.w/2}:{hw:n.w/2,hd:n.d/2}}placementY(t,e,n){const i=this.terrainHeight(e,n);if(t==="wall"||t==="door"){const s=this.placedBuilds.some(o=>o.data.type==="floor"&&Math.abs(o.data.x-e)<=2.1&&Math.abs(o.data.z-n)<=2.1);return i+(s?.16:0)}if(t==="roof"){const s=this.placedBuilds.some(o=>o.data.type==="floor"&&Math.abs(o.data.x-e)<=2.1&&Math.abs(o.data.z-n)<=2.1);return i+(s?2.88:2.72)}return i}canPlaceAt(t,e,n,i,s,o){if(this.relayActive)return"Cannot build down here.";if(Math.hypot(e,n)>zr-5)return"The forest will not hold it.";if(se(e,n,s,o)<1.5)return"Step back to place it.";const{hw:a,hd:l}=this.footprintHalf(t,i),c=t==="roof"||t==="floor"?0:.18;for(const u of this.features){if(u.key==="camp")continue;if(se(e,n,u.x,u.z)<9.2)return"The landmark memory is too strong here."}const h=[{x:2.5,z:3.1,r:.95},{x:0,z:-2.4,r:1.05},{x:-4,z:-6.2,r:.65}];for(const u of h)if(se(e,n,u.x,u.z)<u.r+Math.max(a,l)*.85)return"The old campsite clutter is in the way.";for(const u of this.trees){const d=Math.abs(e-u.x),f=Math.abs(n-u.z);if(d<a+u.radius+.15&&f<l+u.radius+.15)return"A tree is in the way."}for(const u of this.envObstacles){const d=u.r+Math.max(a,l)*.85+c;if(Math.hypot(e-u.x,n-u.z)<d)return"A rock or ancient root is in the way."}for(const u of this.staticColliders){if(!u.active())continue;const d=u.box;if(e+a+c>d.minX&&e-a-c<d.maxX&&n+l+c>d.minZ&&n-l-c<d.maxZ)return"Something is already here."}for(const u of this.placedBuilds)if(se(e,n,u.data.x,u.data.z)<(t==="wall"||t==="door"||t==="roof"?1.15:1.2))return"Too close to another structure.";return null}setGhost(t){this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.ghostType=t,t&&(this.ghost=ea(t,"ghost"),this.ghost.visible=!0,this.scene.add(this.ghost))}positionGhost(t,e,n,i){this.ghost&&(this.ghost.position.set(t,e,n),this.ghost.rotation.y=i)}setGhostValid(t){this.ghost&&mv(this.ghost,t)}clearBuilds(){for(const t of this.placedBuilds)this.scene.remove(t.group);this.placedBuilds.length=0,this.fires.length=0,this.ghost=null,this.focusedNode=null}addBuild(t){const e=ea(t.type,"real");e.position.set(t.x,t.y,t.z),e.rotation.y=t.ry,this.scene.add(e);const n={data:t,group:e};this.placedBuilds.push(n);const i=(t.x*.37+t.z*.21+this.placedBuilds.length)%6.28;if(t.type==="campfire"){const s=new Ae(16751173,22,15,1.8);s.position.set(0,.95,0),e.add(s),n.light=s,n.fire={kind:"campfire",group:e,light:s,baseIntensity:22,safeRadius:9.2,warmRadius:8.6,strength:1,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="lantern"){const s=new Ae(16754775,14,9,1.85);s.position.set(.66,1.77,0),e.add(s);const o=Yn(16755550,.38,1.6);o.position.set(.66,1.77,0),e.add(o),n.light=s,n.fire={kind:"lantern",group:e,light:s,baseIntensity:14,safeRadius:0,warmRadius:5,strength:.4,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="ward"){const s=new Ae(5692658,24,14,1.75);s.position.set(0,2,0),e.add(s);const o=Yn(6284277,.26,3.2);o.position.set(0,2,0),e.add(o),n.light=s,n.fire={kind:"ward",group:e,light:s,baseIntensity:24,safeRadius:14,warmRadius:0,strength:.55,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="beacon"){const s=new Ae(5692658,18,11,1.8);s.position.set(0,3.2,0),e.add(s);const o=Yn(6546933,.32,2);o.position.set(0,3.25,0),e.add(o),n.light=s,n.fire={kind:"beacon",group:e,light:s,baseIntensity:18,safeRadius:0,warmRadius:0,strength:.2,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}if(Xc(t.type).blocking){const{hw:s,hd:o}=this.footprintHalf(t.type,t.ry);n.collider={minX:t.x-s,maxX:t.x+s,minZ:t.z-o,maxZ:t.z+o}}return n}addEnvObstacle(t,e,n){this.envObstacles.push({x:t,z:e,r:n})}isEnvSpotFree(t,e,n,i=!1){if(Math.hypot(t,e)>zr-6||this.distanceToPaths(t,e)<n+(i?1.5:2.2))return!1;for(const s of this.features)if(!(i&&s.key==="pond")&&se(t,e,s.x,s.z)<s.clearR+n*.6+.4)return!1;for(const s of this.trees)if(se(t,e,s.x,s.z)<s.radius+n+1)return!1;for(const s of this.envObstacles)if(se(t,e,s.x,s.z)<s.r+n+.55)return!1;for(const s of this.staticColliders){if(!s.active())continue;const o=s.box;if(t>o.minX-n-1&&t<o.maxX+n+1&&e>o.minZ-n-1&&e<o.maxZ+n+1)return!1}for(const s of this.placedBuilds)if(se(t,e,s.data.x,s.data.z)<n+2)return!1;for(const s of this.nodes)if(s.active&&se(t,e,s.x,s.z)<n+1.6)return!1;return!0}getPondFloorY(){return this.pondFloorY}getFires(){return this.fires}isFlashlightOn(){return this.flashlightOn}getSafeStatus(t,e,n){if(n)return{safe:!0,safeRadius:99,fireLevel:.5,nearFire:!0};let i=!1,s=0,o=0,a=!1;for(const l of this.fires){const c=se(t,e,l.x,l.z);if(l.safeRadius>0&&c<=l.safeRadius&&(i=!0,s=Math.max(s,l.safeRadius)),l.warmRadius>0&&c<l.warmRadius){l.kind==="campfire"&&(a=!0);const h=Dt((1-c/l.warmRadius)*l.strength,0,1);o=Math.max(o,h)}}return{safe:i,safeRadius:s,fireLevel:o,nearFire:a}}pushOutBox(t,e,n,i){if(t>i.minX-n&&t<i.maxX+n&&e>i.minZ-n&&e<i.maxZ+n){const s=t-(i.minX-n),o=i.maxX+n-t,a=e-(i.minZ-n),l=i.maxZ+n-e,c=Math.min(s,o,a,l);return c===s?t=i.minX-n:c===o?t=i.maxX+n:c===a?e=i.minZ-n:e=i.maxZ+n,{x:t,z:e,hit:!0}}return{x:t,z:e,hit:!1}}resolveMovement(t,e,n,i,s,o){let a=n,l=i;if(o){a=Dt(a,ui.minX,ui.maxX),l=Dt(l,ui.minZ,ui.maxZ);for(let u=0;u<2;u++){for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}a=Dt(a,ui.minX,ui.maxX),l=Dt(l,ui.minZ,ui.maxZ)}return{x:a,z:l}}const c=zr-.65;let h=Math.hypot(a,l);h>c&&(a=a/h*c,l=l/h*c);for(let u=0;u<2;u++){for(const d of this.trees){const f=a-d.x,g=l-d.z,v=d.radius+s,m=f*f+g*g;if(m<v*v){const p=Math.sqrt(m)||.001;a=d.x+f/p*v,l=d.z+g/p*v}}for(const d of this.envObstacles){const f=a-d.x,g=l-d.z,v=d.r+s,m=f*f+g*g;if(m<v*v){const p=Math.sqrt(m)||.001;a=d.x+f/p*v,l=d.z+g/p*v}}for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(a,l,s,d.box);a=f.x,l=f.z}for(const d of this.placedBuilds){if(!d.collider)continue;const f=this.pushOutBox(a,l,s,d.collider);a=f.x,l=f.z}h=Math.hypot(a,l),h>c&&(a=a/h*c,l=l/h*c)}return{x:a,z:l}}attachFlashlight(t){t.parent||this.scene.add(t);const e=new le;t.add(e),this.flashlightRig=e;const n=new qd(13953279,88,42,.56,.68,1.42);n.position.set(.18,-.16,.02),n.target.position.set(.02,-.03,-12),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=.4,n.shadow.camera.far=48,n.shadow.bias=-8e-4,n.shadow.normalBias=.035,n.shadow.camera.updateProjectionMatrix(),e.add(n),e.add(n.target),this.flashlightLight=n,e.traverse(i=>{i.visible=!1})}setFlashlight(t,e,n){this.flashlightActive=t,this.flashlightOn=e,this.flashlightRig&&(this.flashlightRig.visible=t,this.flashlightLight&&(this.flashlightLight.visible=t&&e))}makeHollowMesh(){const t=new le,e=new J(new sn(.5,2.35,7),this.hollowMat);e.position.y=1.18,e.castShadow=!0,t.add(e);const n=new J(new ze(.34,8,7),this.hollowMat);n.scale.set(1.2,.62,.8),n.position.y=2.25,t.add(n);const i=new J(new ze(.25,10,8),this.hollowMat);i.scale.set(.85,1.22,.92),i.position.set(0,2.62,.03),t.add(i);for(const a of[-1,1]){const l=new J(new Ge(.035,.075,1.7,5),this.hollowMat);l.position.set(a*.52,1.55,.05),l.rotation.z=a*.16,l.rotation.x=.1,t.add(l);const c=new J(new sn(.06,.35,4),this.hollowMat);c.position.set(a*.66,.68,.14),c.rotation.x=Math.PI,t.add(c)}const s=this.hollowMat,o=[[-.12,2.82,0,-.42,3.55,0,.018,0,-.35],[.12,2.82,0,.42,3.55,0,.018,0,.35],[-.3,3.32,0,-.62,3.72,.05,.014,.1,-.5],[.3,3.32,0,.62,3.72,.05,.014,.1,.5],[-.38,3.5,0,-.3,3.9,-.05,.012,-.2,.12],[.38,3.5,0,.3,3.9,-.05,.012,-.2,-.12]];for(const a of o){const l=Math.hypot(a[3]-a[0],a[4]-a[1],a[5]-a[2]),c=new J(new Ge(a[6],a[6]*1.5,l,4),s);c.position.set((a[0]+a[3])/2,(a[1]+a[4])/2,(a[2]+a[5])/2),c.rotation.z=a[8],c.rotation.x=a[7],t.add(c)}for(const a of[-1,1]){const l=new J(new ze(.055,8,6),this.hollowEyeMat);l.position.set(a*.095,2.66,.24),t.add(l);const c=Yn(16756062,.65,.62);c.position.set(a*.095,2.66,.27),t.add(c)}return t}spawnHollows(t){for(const i of this.hollows)this.scene.remove(i.group);this.hollows=[];const e=Math.min(5,t+1),n=ye(t*919+11);for(let i=0;i<e;i++){const s=this.makeHollowMesh(),o=n()*Math.PI*2,a=34+n()*16,l=Math.cos(o)*a,c=Math.sin(o)*a;s.position.set(l,this.terrainHeight(l,c),c),s.visible=!1,this.scene.add(s),this.hollows.push({group:s,phase:n()*6.28,stun:0,exposure:0,cooldown:0,orbitDir:i%2===0?1:-1,speed:1.65+t*.12+n()*.2})}}repelHollows(t,e,n){let i=0;for(const s of this.hollows){const o=s.group.position.x-t.x,a=s.group.position.z-t.z,l=Math.hypot(o,a);if(l<e){const c=l>.001?o/l:1,h=l>.001?a/l:0,u=28;s.group.position.x=Dt(t.x+c*u,-88,88),s.group.position.z=Dt(t.z+h*u,-88,88),s.stun=Math.max(s.stun,7.5),s.exposure=0,i++}}return i}updateHollows(t,e,n,i,s,o,a,l){if(a){for(const g of this.hollows)g.group.visible=!1;return{danger:0,damage:0,repelled:0,nearest:999}}let c=0,h=0,u=0,d=999;const f=27+l*2.2;for(const g of this.hollows){g.group.visible=!0;const v=g.group;let m=v.position.x,p=v.position.z;const y=n.x-m,M=n.z-p,_=Math.hypot(y,M)||.001;d=Math.min(d,_),g.cooldown>0&&(g.cooldown-=t),g.stun>0&&(g.stun-=t);const b=y/_,A=M/_;let P=Math.atan2(b,A)-v.rotation.y;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;v.rotation.y+=P*Math.min(1,t*3.2),s&&g.stun<=0&&_<25?new D(m,v.position.y+1.9,p).sub(n.clone()).normalize().dot(i)>.955?(g.exposure+=t*(1.15-_/50),g.exposure>1.25&&(g.exposure=0,g.stun=11,v.position.x=Dt(m-b*18,-88,88),v.position.z=Dt(p-A*18,-88,88),u++)):g.exposure=Math.max(0,g.exposure-t*.9):g.exposure=Math.max(0,g.exposure-t);const w=g.exposure>.05?.28:1;if(g.stun>0)m-=b*3.3*t,p-=A*3.3*t,c=Math.max(c,0);else if(o.safe){const E=Math.max(o.safeRadius+10,22);if(_<E){const I=Math.min(E-_,4.5*t+.4*t*(E-_));m-=b*I*2.4,p-=A*I*2.4}else{const I=g.orbitDir;m+=-A*I*.55*t,p+=b*I*.55*t}}else if(_<f){const E=g.speed*(_<8?1.22:1)*w*t;m+=b*E,p+=A*E;const I=Dt(1-(_-2.8)/15,0,1);if(c=Math.max(c,I),_<1.5&&g.cooldown<=0){h+=17,g.cooldown=7.5,c=1;const U=Math.random()*Math.PI*2;m=Dt(n.x+Math.cos(U)*27,-88,88),p=Dt(n.z+Math.sin(U)*27,-88,88),g.stun=2.5}}else{const E=g.orbitDir;m+=-A*E*.5*t,p+=b*E*.5*t,m+=b*.35*t,p+=A*.35*t}if(o.safe){const E=m-n.x,I=p-n.z,U=Math.hypot(E,I)||.001,B=o.safeRadius+6;U<B&&(m=n.x+E/U*B,p=n.z+I/U*B)}const x=Math.hypot(m,p);x>90&&(m=m/x*90,p=p/x*90),v.position.x=m,v.position.z=p,v.position.y=this.terrainHeight(m,p)+.07+Math.sin(e*1.7+g.phase)*.07,v.rotation.z=Math.sin(e*.8+g.phase)*.035}return{danger:c,damage:h,repelled:u,nearest:d}}clearGroup(t){for(;t.children.length>0;)t.children.pop().traverse(n=>{const i=n;i.isMesh&&i.geometry&&i.geometry.dispose()})}rebuildEchoCamp(t,e){this.clearGroup(this.echoGroup);const n=e.builds;if(n.length===0||t<2)return 0;const i=ye(t*431+71),s=n.reduce((c,h)=>(c.x+=h.x,c.z+=h.z,c),{x:0,z:0});s.x/=n.length,s.z/=n.length;const o=Math.hypot(s.x,s.z);o>66&&(s.x*=66/o,s.z*=66/o);const a=Math.min(12,n.length*(t-1));let l=0;for(let c=0;c<a;c++){const u=n[(c*5+t)%n.length].type;let d=null;for(let g=0;g<6;g++){const v=c/a*Math.PI*2+t*.83+g*.61+(i()-.5)*.22,m=13.5+c%3*3.1+i()*1.2,p=s.x+Math.cos(v)*m,y=s.z+Math.sin(v)*m;if(!(Math.hypot(p,y)>86)&&!this.insideClearing(p,y,-.5)&&!n.some(M=>se(M.x,M.z,p,y)<4.2)&&!this.trees.some(M=>se(M.x,M.z,p,y)<2)){d={x:p,z:y};break}}if(!d)continue;const f=ea(u,"echo");f.position.set(d.x,this.placementY(u,d.x,d.z)+(u==="roof"?.5:0),d.z),f.rotation.y=Math.floor(i()*4)*Math.PI/2+(i()-.5)*.24,f.rotation.z=(i()-.5)*.045,f.scale.setScalar(1),this.echoGroup.add(f),l++}return l}rebuildTrailStones(t,e){if(this.clearGroup(this.trailGroup),t<2)return 0;const n=Object.entries(e.pathMemory).filter(([,c])=>c>=4).sort((c,h)=>h[1]-c[1]);if(n.length===0)return 0;const i=Math.min(8,1+t*2),s=ye(t*733+19),o=new ut({color:2436661,emissive:867666,emissiveIntensity:.55,roughness:.8,flatShading:!0});let a=0;const l=new Set;for(const[c]of n){if(a>=i)break;const h=c.split(","),u=Number(h[0]),d=Number(h[1]);if(!Number.isFinite(u)||!Number.isFinite(d))continue;const f=u*4+2+(s()-.5)*1.2,g=d*4+2+(s()-.5)*1.2,v=se(f,g,0,0);if(v<7||v>84||this.insideClearing(f,g,1)||this.distanceToPaths(f,g)>5.5||l.has(`${u},${d}`))continue;l.add(`${u},${d}`);const m=new le,p=this.terrainHeight(f,g);m.position.set(f,p,g),m.rotation.y=s()*Math.PI*2;const y=new J(new fi(.42,0),o);y.scale.set(.85,3,.7),y.position.y=1.16,y.rotation.set((s()-.5)*.3,0,(s()-.5)*.32),y.castShadow=!0,m.add(y);const M=new J(new He(.055,1.35,.05),di);M.position.set(0,1.3,.3),M.rotation.set(0,0,(s()-.5)*.2),m.add(M);const _=new J(new Pn(.15,.024,6,18),di);_.position.set(0,1.72,.33),m.add(_);const b=Yn(6283762,.26,1.9);b.position.set(0,1.5,.2),m.add(b),this.trailGroup.add(m),a++}return a}applyNight(t,e){this.currentNight=t,this.setNightEnvironment(t),this.tower.group.visible=t>=2,this.echo.group.visible=t>=3,this.bunker.group.visible=t>=3&&!this.relayActive,this.setCoreVisible("alpha",!e.cores.alpha),this.setCoreVisible("beta",t>=2&&!e.cores.beta),this.setCoreVisible("gamma",t>=3&&!e.cores.gamma),this.scatterNodes(t);const n=this.shiftTrees(t),i=this.rebuildEchoCamp(t,e),s=this.rebuildTrailStones(t,e),o=e.cores.alpha&&e.cores.beta&&e.cores.gamma;this.setBunkerUnlocked(o);const a=[];return t===2&&a.push("Relay Tower 07 has risen in the east."),t===3&&(a.push("The Echo Cabin now stands in the west."),a.push("The Relay bunker has surfaced in the north-east.")),t>=2?(n>0&&a.push(`${n} trees pulled up their roots and moved.`),i>0?a.push(`${i} structure${i===1?"":"s"} copied from your camp.`):e.builds.length===0&&a.push("It had nothing of yours to copy. Yet."),s>0?a.push(`${s} standing stones grew along the trail you use most.`):a.push("It watched where you walked, and remembered.")):a.push("Resources have returned to the clearing."),{lines:a,echoCount:i,movedTrees:n,pathStones:s}}setBunkerUnlocked(t){this.bunkerUnlocked=t;const e=this.bunker;t?(e.keypadMat.color.setHex(11991551),e.keypadMat.emissive.setHex(4708848),e.keypadMat.emissiveIntensity=2.6,e.seamMat.color.setHex(10285048),e.seamMat.emissive.setHex(4380654),e.seamMat.emissiveIntensity=2.2,e.unlockLight.intensity=55):(e.keypadMat.color.setHex(3808796),e.keypadMat.emissive.setHex(16729656),e.keypadMat.emissiveIntensity=1.8,e.seamMat.color.setHex(2825501),e.seamMat.emissive.setHex(3805712),e.seamMat.emissiveIntensity=.35,e.unlockLight.intensity=0)}isBunkerUnlocked(){return this.bunkerUnlocked}getBunkerDoorPos(){return this.bunker.doorPos}getTerminalPos(){return this.relay.terminalPos}getRelayEntry(){return this.relay.entry}makeMoteCloud(t,e,n,i,s,o,a,l,c){const h=ye(a),u=new Float32Array(t*3),d=new Float32Array(t*3),f=new Float32Array(t),g=new Float32Array(t),v=new Float32Array(t),m=new Float32Array(t*3),p=new At;for(let b=0;b<t;b++){const A=i+Math.sqrt(h())*(s-i),R=h()*Math.PI*2,P=e+Math.cos(R)*A,w=n+Math.sin(R)*A,x=this.terrainHeight(P,w)+.35+h()*4.2;u[b*3]=P,u[b*3+2]=w,u[b*3+1]=x,d[b*3]=P,d[b*3+1]=x,d[b*3+2]=w,f[b]=h()*Math.PI*2,g[b]=.25+h()*.6,v[b]=.4+h()*1.3,p.setHex(l[Math.floor(h()*l.length)]),m[b*3]=p.r,m[b*3+1]=p.g,m[b*3+2]=p.b}const y=new be;y.setAttribute("position",new Fe(u,3)),y.setAttribute("color",new Fe(m,3));const M=new tr({size:o,map:ds(),vertexColors:!0,transparent:!0,opacity:c,depthWrite:!1,blending:Ve,sizeAttenuation:!0,toneMapped:!1}),_=new no(y,M);_.frustumCulled=!1,this.scene.add(_),this.motes.push({points:_,base:d,phase:f,speed:g,amp:v})}buildMotes(){this.makeMoteCloud(Kc.camp,0,0,3,26,.36,512,[16757852,16765564,8382207],.82),this.makeMoteCloud(Kc.wild,0,0,18,82,.48,620,[8380655,16760176,10152143,7261152],.62);const t=ye(1701);for(let e=0;e<10;e++){const n=new Qs({map:ds(),color:5140600,transparent:!0,opacity:.05+t()*.035,depthWrite:!1,fog:!1,toneMapped:!1}),i=new eo(n),s=t()*Math.PI*2,o=10+t()*55,a=Math.cos(s)*o,l=Math.sin(s)*o,c=16+t()*18;i.scale.set(c,c*.36,1),i.position.set(a,this.terrainHeight(a,l)+1.2+t()*1.2,l),this.scene.add(i),this.fogWisps.push({sprite:i,x:a,z:l,phase:t()*6.28,speed:.05+t()*.08})}}updateVisuals(t,e,n,i){this.time=e,this.skyGroup.position.set(n.x,0,n.z),this.spinObjects(t,e);for(const s of this.fires){const o=s.kind==="campfire"?.86+.1*Math.sin(e*11+s.phase)+.05*Math.sin(e*23+s.phase*2):s.kind==="lantern"?.92+.06*Math.sin(e*5+s.phase)+.03*Math.sin(e*13+s.phase):.88+.12*Math.sin(e*2.3+s.phase);s.light.intensity=s.baseIntensity*o}if(Object.keys(this.cores).forEach((s,o)=>{const a=this.cores[s];if(!a.group.visible)return;a.group.position.y=a.base.y+Math.sin(e*1.7+o*2.1)*.13,a.crystal.rotation.y=e*.8+o,a.rings[0].rotation.z=e*.7+o,a.rings[1].rotation.z=-e*.55+o,a.light.intensity=26+Math.sin(e*2.4+o)*5;const l=1+Math.sin(e*2.2+o)*.08;a.halo.scale.set(3.4*l,3.4*l,1)}),this.tower.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.1)),8);this.tower.beaconLight.intensity=10+s*170;const o=4.2+s*3.2;this.tower.beaconSprite.scale.set(o,o,1),this.tower.beaconSprite.material.opacity=.2+s*.6}if(this.bunker.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.6+1.2)),8);this.bunker.beaconMat.emissiveIntensity=.8+s*4.5}this.echoGroup.traverse(s=>{const o=s.userData.spin;o&&o.forEach((a,l)=>{a.rotation.y=e*(.5+l*.17)+l,a.position.y=(a.userData.baseY??=a.position.y)+Math.sin(e*1.5+l)*.04})}),this.relayActive&&(this.relay.orb.position.y=3.2+Math.sin(e*1.4)*.09,this.relay.orb.scale.setScalar(1+Math.sin(e*2.2)*.05),this.relay.rings[0].rotation.set(e*.65,e*.4,.4),this.relay.rings[1].rotation.set(e*.5,-e*.55,.2),this.relay.rings[2].rotation.set(.6,e*.8,e*.3),this.relay.coreLight.intensity=20+Math.sin(e*2.6)*4);for(const s of this.nodes)s.active&&(e<s.pulseUntil?(s.beam.visible=!0,s.beamMat.opacity=.4+.2*Math.sin(e*5+s.phase),s.group.position.y=this.terrainHeight(s.x,s.z)):s.beam.visible&&(s.beam.visible=!1,s.beamMat.opacity=0));if(this.pulseWave.visible){const s=e-this.pulseStarted,o=1.35;if(s>o)this.pulseWave.visible=!1,this.pulseWaveMat.opacity=0;else{const a=Dt(s/o,0,1),l=1-Math.pow(1-a,3),c=Math.max(.1,l*this.pulseRadius);this.pulseWave.scale.set(c,c,1),this.pulseWaveMat.opacity=(1-a)*.65}}for(const s of this.motes){const o=s.points.geometry.attributes.position,a=o.array;for(let l=0;l<s.phase.length;l++){const c=s.phase[l],h=s.speed[l],u=s.amp[l];a[l*3]=s.base[l*3]+Math.sin(e*h+c)*u,a[l*3+1]=s.base[l*3+1]+Math.sin(e*h*1.7+c*2.1)*.45,a[l*3+2]=s.base[l*3+2]+Math.cos(e*h*.8+c)*u}o.needsUpdate=!0}for(const s of this.fogWisps){const o=Math.sin(e*s.speed+s.phase)*3.8,a=Math.cos(e*s.speed*.7+s.phase)*2.6;s.sprite.position.x=s.x+o,s.sprite.position.z=s.z+a}}spinObjects(t,e){for(const i of this.placedBuilds){const s=i.group,o=s.userData.flames;o&&o.forEach((l,c)=>{const h=c+1;l.scale.x=1+.1*Math.sin(e*13*h+c*1.7),l.scale.y=1+.16*Math.sin(e*17*h+c*2.3),l.scale.z=1+.1*Math.cos(e*11*h+c),l.rotation.y=e*(1.2+c*.3),l.position.x=Math.sin(e*6*h+c)*(.015+c*.02)});const a=s.userData.spin;a&&a.forEach((l,c)=>{l.userData.baseY===void 0&&(l.userData.baseY=l.position.y),l.rotation.y=e*(.7+c*.25)+c,s.userData.kind==="ward"&&(l.rotation.z=e*.45*(c%2?-1:1)),(s.userData.kind==="ward"||s.userData.kind==="beacon")&&(l.position.y=l.userData.baseY+Math.sin(e*1.6+c)*.08)})}this.echoGroup.children.forEach((i,s)=>{const o=i.userData.spin;o&&o.forEach((a,l)=>{a.userData.baseY===void 0&&(a.userData.baseY=a.position.y),a.rotation.y=e*(.6+l*.2)+s,a.position.y=a.userData.baseY+Math.sin(e*1.5+l+s)*.06})})}getTime(){return this.time}getNightTheme(){return this.theme}}const Lv={campfire:'<svg viewBox="0 0 24 24"><path d="M12 3c1.6 3.4 4.5 4.6 4.5 8.2a4.5 4.5 0 0 1-9 0c0-1.7.8-2.7 1.8-3.6.2 1.2.8 1.8 1.6 2.2-.1-2.3.3-4.5 1.1-6.8Z"/><path d="M4.5 20.5h15M6.5 20.5l1.7-2.2m9.3 2.2-1.7-2.2"/></svg>',floor:'<svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM3 12h18M8 8v8m8-8v8M6 8l-2 8m14-8 2 8"/></svg>',wall:'<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7m6 0v4.6m-9 0v4.7m6-14.3v4.7"/></svg>',door:'<svg viewBox="0 0 24 24"><path d="M5 21V4h14v17M5 21h14M8 8h8v10H8zM14 13h.01"/></svg>',roof:'<svg viewBox="0 0 24 24"><path d="M2.5 12 12 4l9.5 8M5 11v9h14v-9M9.5 20v-5h5v5"/></svg>',bed:'<svg viewBox="0 0 24 24"><path d="M3 19V7m0 8h18v4M3 13h18v2M7 11a2 2 0 1 0 0-.01M11 12h8a2 2 0 0 1 2 2"/></svg>',lantern:'<svg viewBox="0 0 24 24"><path d="M12 2v3m-4 4h8l1 10H7l1-10Zm2-4h4l1 4H9l1-4Zm2 7v6"/></svg>',ward:'<svg viewBox="0 0 24 24"><path d="m12 2 5 6-5 14L7 8l5-6Zm0 0v20M2 11h20M7 8h10"/></svg>',beacon:'<svg viewBox="0 0 24 24"><path d="M12 13v9m-4 0h8M8 5a6 6 0 0 1 8 0m-10 3a9 9 0 0 1 12 0M12 10a2 2 0 1 0 0 .01"/></svg>'},ra=["wood","stone","fiber","ember","ration"];function en(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Uv(r){return r.split(/\n\s*\n/).map(t=>`<p>${en(t.trim()).replace(/\n/g,"<br>")}</p>`).join("")}function Nv(r){const t=Math.max(0,Math.ceil(r)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Ii(r){return String(r).padStart(2,"0")}function Ot(r){const t=document.getElementById(r);if(!t)throw new Error(`Missing element #${r}`);return t}class Fv{actions;modal=null;titleScreen;hud;modalRoot;endingRoot;nightOverlay;fadeEl;toastsEl;promptEl;promptText;buildBanner;crosshair;fxStatus;nightActive=!1;nightTimer=0;nightStartedAt=0;nightCallback=null;radioTimer=0;cache={};compassLabels=[];inventoryEls=new Map;lastInv=null;lastDanger=0;lastCold=0;memoryBars=[];corePips=[];vitalsEls={};constructor(t){this.actions=t,this.titleScreen=Ot("title-screen"),this.hud=Ot("hud"),this.modalRoot=Ot("modal-root"),this.endingRoot=Ot("ending-root"),this.nightOverlay=Ot("night-overlay"),this.fadeEl=Ot("fade"),this.toastsEl=Ot("toasts"),this.promptEl=Ot("prompt"),this.promptText=Ot("prompt-text"),this.buildBanner=Ot("build-banner"),this.crosshair=Ot("crosshair"),this.fxStatus=Ot("fx-status"),this.bindStatic(),this.buildCompass(),this.buildInventory(),this.buildVitalRefs(),this.modalRoot.addEventListener("mousedown",e=>{e.target===this.modalRoot&&this.modal&&!["ending-choice","death"].includes(this.modal)&&this.actions.onCancelModal()}),window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(this.nightActive||!this.modal||this.modal==="ending-choice"||this.modal==="death")return;e.preventDefault(),this.actions.onCancelModal()}else(e.code==="Enter"||e.code==="Space")&&this.nightActive&&(e.preventDefault(),this.dismissNightOverlay())})}bindStatic(){Ot("btn-start").addEventListener("click",()=>this.actions.onStartNew()),Ot("btn-continue").addEventListener("click",()=>this.actions.onContinue()),Ot("btn-title-manual").addEventListener("click",()=>this.actions.onOpenManual()),Ot("btn-title-sound").addEventListener("click",()=>this.actions.onToggleSound()),Ot("night-continue").addEventListener("click",t=>{t.stopPropagation(),this.dismissNightOverlay()}),this.nightOverlay.addEventListener("click",()=>{this.nightActive&&Date.now()-this.nightStartedAt>500&&this.dismissNightOverlay()})}buildCompass(){const t=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SW",225],["W",270],["NW",315]],e=Ot("compass-labels");for(const[n,i]of t){const s=document.createElement("span");s.className="c-label"+(n.length===1?" cardinal":"")+(n==="N"?" north":""),s.textContent=n,e.appendChild(s),this.compassLabels.push({el:s,bearing:i})}}buildInventory(){const t=Ot("inventory");for(const e of ra){const n=qr[e],i=document.createElement("div");i.className="inv-chip",i.innerHTML=`<i style="--c:${n.color}"></i><span class="short">${n.short}</span><b>0</b>`,t.appendChild(i),this.inventoryEls.set(e,{root:i,value:i.querySelector("b")})}}buildVitalRefs(){for(const t of["warmth","hunger","resolve","health"]){const e=document.querySelector(`.vital[data-vital="${t}"]`);if(!e)continue;const n=e.querySelector(".v-fill"),i=e.querySelector(".v-num");this.vitalsEls[t]={fill:n,num:i,row:e}}if(this.memoryBars=Array.from(document.querySelectorAll("#hud-memory-bars i")),this.memoryBars.length===0){const t=Ot("hud-memory-bars");for(let e=0;e<5;e++){const n=document.createElement("i");t.appendChild(n),this.memoryBars.push(n)}}this.corePips=Array.from(document.querySelectorAll("#hud-cores i"))}setTitle(t,e,n){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden"),this.endingRoot.classList.add("hidden");const i=Ot("btn-start"),s=Ot("btn-continue"),o=i.parentElement,a=Ot("btn-start-label");t?(s.classList.remove("hidden"),s.classList.add("btn"),s.classList.add("primary"),s.classList.remove("ghost"),i.classList.add("ghost"),i.classList.remove("primary"),a.textContent="NEW ARRIVAL",o.insertBefore(s,i),Ot("title-save-note").textContent=e?"Journey complete. Start a new arrival to walk the loop again.":"Saved journey found. Continue where the forest remembers you."):(s.classList.add("hidden"),i.classList.add("primary"),i.classList.remove("ghost"),a.textContent="ENTER THE FOREST",o.insertBefore(i,s),Ot("title-save-note").textContent=e?"Both endings uncovered. Start a new arrival to walk the loop again.":"Three nights. One cabin. One way out."),this.setMuted(n)}setMuted(t){Ot("btn-title-sound").textContent=t?"SOUND: OFF":"SOUND: ON"}showHud(){this.titleScreen.classList.add("hidden"),this.hud.classList.remove("hidden"),this.cache={}}hideHud(){this.hud.classList.add("hidden")}showTitleChrome(){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden")}setText(t,e){if(this.cache[t]===e)return;this.cache[t]=e;const n=document.getElementById(t);n&&(n.textContent=e)}updateHud(t){const e=io(t.night);this.setText("hud-night",`NIGHT ${Ii(t.night)}`),this.setText("hud-night-title",e.title),this.setText("hud-dawn-time",`${Nv(t.timeLeft)} TO DAWN`);const n=Math.round(Dt(t.timeLeft/ms,0,1)*100);this.cache.dawnPct!==n&&(this.cache.dawnPct=n,Ot("hud-dawn-fill").style.width=`${n}%`),this.setText("hud-objective",t.objective),this.setText("hud-objective-detail",t.objectiveDetail),this.setText("hud-objective-dist",t.targetDist!==null?`${Math.round(t.targetDist)} M`:"");const i=[["warmth",t.warmth],["hunger",t.hunger],["resolve",t.resolve],["health",t.hp]];for(const[v,m]of i){const p=this.vitalsEls[v];if(!p)continue;const y=Math.round(Dt(m,0,100)),M=`v-${v}`;this.cache[M]!==y&&(this.cache[M]=y,p.fill.style.width=`${y}%`,p.num.textContent=String(y));const _=m<28,b=`v-low-${v}`;this.cache[b]!==_&&(this.cache[b]=_,p.row.classList.toggle("low",_))}[t.cores.alpha,t.cores.beta,t.cores.gamma].forEach((v,m)=>{const p=`core-${m}`;this.cache[p]!==v&&(this.cache[p]=v,this.corePips[m]?.classList.toggle("on",v))});const o=Math.round(Dt(t.imitation,0,100));this.setText("hud-imitation",`${o}%`);const a=o<=0?0:Dt(Math.ceil(o/20),1,5);this.cache.memoryBars!==a&&(this.cache.memoryBars=a,this.memoryBars.forEach((v,m)=>v.classList.toggle("on",m<a)));for(const v of ra){const m=this.inventoryEls.get(v);if(!m)continue;const p=t.inv[v];if(this.cache[`inv-${v}`]!==p){const y=this.lastInv?this.lastInv[v]:p;this.cache[`inv-${v}`]=p,m.value.textContent=String(p),p>y&&(m.root.classList.remove("bump"),m.root.offsetWidth,m.root.classList.add("bump"))}}this.lastInv={...t.inv};const l=t.prompt??"";this.cache.prompt!==l&&(this.cache.prompt=l,t.prompt?(this.promptText.textContent=t.prompt,this.promptEl.classList.remove("hidden")):this.promptEl.classList.add("hidden"));const c=t.buildMode?t.ghostValid?"build":"invalid":"idle";if(this.cache.crosshair!==c&&(this.cache.crosshair=c,this.crosshair.classList.toggle("build",c==="build"),this.crosshair.classList.toggle("invalid",c==="invalid")),t.buildMode){this.cache.buildBanner!=="on"&&(this.cache.buildBanner="on",this.buildBanner.classList.remove("hidden")),this.setText("build-banner-name",Ws[t.buildMode].name),this.setText("build-banner-msg",t.buildMsg);const v=!t.ghostValid;this.cache.buildBad!==v&&(this.cache.buildBad=v,Ot("build-banner-msg").classList.toggle("bad",v))}else this.cache.buildBanner!=="off"&&(this.cache.buildBanner="off",this.buildBanner.classList.add("hidden"));const h=t.pulseCooldown>.05?`${Math.ceil(t.pulseCooldown)}s`:"READY";if(this.cache.pulse!==h){this.cache.pulse=h;const v=Ot("radio-pulse");v.textContent=h,v.classList.toggle("cooling",h!=="READY")}const u=Dt(t.danger,0,1),d=Dt(t.cold,0,1);(Math.abs(u-this.lastDanger)>.025||Math.abs(d-this.lastCold)>.025)&&(this.lastDanger=u,this.lastCold=d,this.fxStatus.style.setProperty("--danger",(u*.82).toFixed(2)),this.fxStatus.style.setProperty("--cold",(d*.7).toFixed(2)));for(const{el:v,bearing:m}of this.compassLabels){const p=Ja(m+t.yawDeg);if(Math.abs(p)>82){v.style.display!=="none"&&(v.style.display="none");continue}v.style.display==="none"&&(v.style.display=""),v.style.left=`${50+p*.62}%`;const y=Dt((82-Math.abs(p))/16,0,1);v.style.opacity=String((m%90===0?.85:.5)*y)}const f=Ot("compass-target");if(t.targetRel!==null&&t.targetDistCompass!==null){const v=t.targetRel;Math.abs(v)<=80?(f.style.display="",f.style.left=`${Dt(50+v*.62,6,94)}%`,f.style.opacity=String(Dt((80-Math.abs(v))/12,0,1))):f.style.display="none",Ot("compass-caption").textContent=`${t.targetLabel.toUpperCase()} · ${Math.round(t.targetDistCompass)} M`}else f.style.display="none",Ot("compass-caption").textContent=t.inRelay?"THE RELAY · BELOW THE FOREST":"NO ACTIVE SIGNAL";const g=Ot("compass-home");t.homeRel!==null&&t.homeDist>8&&Math.abs(t.homeRel)<=80?(g.style.display="",g.style.left=`${Dt(50+t.homeRel*.62,6,94)}%`,g.style.opacity=String(.75*Dt((80-Math.abs(t.homeRel))/12,0,1))):g.style.display="none"}showRadio(t,e,n=9e3){window.clearTimeout(this.radioTimer);const i=Ot("radio-panel");i.classList.add("talking"),Ot("radio-speaker").textContent=t,Ot("radio-status").textContent="RECEIVING",Ot("radio-text").textContent=e,this.radioTimer=window.setTimeout(()=>{i.classList.remove("talking"),Ot("radio-speaker").textContent="CARRIER WAVE",Ot("radio-status").textContent="LISTENING",Ot("radio-text").textContent="Only the wind on this channel."},n)}clearRadio(){window.clearTimeout(this.radioTimer),Ot("radio-panel").classList.remove("talking"),Ot("radio-speaker").textContent="CARRIER WAVE",Ot("radio-status").textContent="LISTENING",Ot("radio-text").textContent="Only the wind on this channel."}toast(t,e="info",n=3200){for(;this.toastsEl.children.length>=3;)this.toastsEl.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${e}`,i.textContent=t,i.style.animationDuration="0.3s, 0.45s",i.style.animationDelay=`0s, ${(n/1e3).toFixed(2)}s`,this.toastsEl.appendChild(i),window.setTimeout(()=>i.remove(),n*1e3+600)}fadeTo(t,e=550){return this.fadeEl.style.transitionDuration=`${e}ms`,t?this.fadeEl.classList.remove("clear"):(this.fadeEl.offsetWidth,this.fadeEl.classList.add("clear")),new Promise(n=>window.setTimeout(n,e+40))}showNightOverlay(t,e,n,i,s){window.clearTimeout(this.nightTimer),this.nightActive=!0,this.nightStartedAt=Date.now(),this.nightCallback=s,Ot("night-kicker").textContent=`NIGHT ${Ii(t)}`,Ot("night-title").textContent=e,Ot("night-line").textContent=n;const o=Ot("night-lines");o.innerHTML="",i.forEach((a,l)=>{const c=document.createElement("li");c.textContent=a,c.style.animationDelay=`${.25+l*.18}s`,o.appendChild(c)}),this.nightOverlay.classList.add("active"),this.nightTimer=window.setTimeout(()=>this.dismissNightOverlay(),5200)}dismissNightOverlay(){if(!this.nightActive)return;this.nightActive=!1,window.clearTimeout(this.nightTimer),this.nightOverlay.classList.remove("active");const t=this.nightCallback;this.nightCallback=null,t&&t()}showModal(t,e){this.modal=t,this.modalRoot.innerHTML=e,this.modalRoot.classList.remove("hidden"),this.modalRoot.scrollTop=0}closeModal(){this.modal=null,this.modalRoot.classList.add("hidden"),this.modalRoot.innerHTML=""}closeEnding(){this.endingRoot.classList.add("hidden"),this.endingRoot.innerHTML="",this.endingRoot.classList.remove("become")}bindCancel(t=this.modalRoot){t.querySelectorAll('[data-action="cancel"]').forEach(e=>{e.addEventListener("click",()=>this.actions.onCancelModal())})}openBuildMenu(t){const e=ra.map(i=>{const s=qr[i];return`<span class="bank-chip"><i style="--c:${s.color}"></i><span>${s.short}</span>${t[i]}</span>`}).join(""),n=Sl.map(i=>{const s=Object.entries(i.cost).every(([a,l])=>t[a]>=(l??0)),o=Object.entries(i.cost).map(([a,l])=>{const c=a;return`<span class="cost-chip${t[c]<(l??0)?" missing":""}">${qr[c].name} ${l}</span>`}).join("");return`
        <button class="build-card" type="button" data-build="${i.id}" ${s?"":"disabled"}>
          <span class="bc-key">${i.hotkey}</span>
          <div class="bc-top">
            <span class="bc-icon">${Lv[i.id]}</span>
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
      </div>`),this.modalRoot.querySelectorAll(".build-card").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.build;this.actions.onSelectBuild(s)})}),this.bindCancel()}openJournal(t,e){const n=new Set(t.clues),i=t.clues.length,s=$o.map((h,u)=>{const d=$r[h];if(!n.has(h))return`<div class="clue-item locked">
          <span class="clue-icon">?</span>
          <span class="clue-text"><strong>Unrecovered memory ${Ii(u+1)}</strong><small>Still out there in the dark.</small></span>
        </div>`;const f=d.kind==="core"?"CORE":d.kind==="recording"?"REC":"NOTE";return`<button class="clue-item${d.kind==="core"?" core":""}" type="button" data-clue="${h}">
        <span class="clue-icon">${f}</span>
        <span class="clue-text"><strong>${en(d.title)}</strong><small>${en(d.meta)}</small></span>
        <span class="clue-open">OPEN →</span>
      </button>`}).join(""),o=t.memory.buildsPlaced,a=Math.round(t.memory.distance),l=`
      <div class="jm-stats">
        <div class="jm-stat"><span>NIGHTS</span><strong>${t.memory.nightsSurvived+1}</strong></div>
        <div class="jm-stat"><span>STEPS</span><strong>${t.memory.steps}</strong></div>
        <div class="jm-stat"><span>DISTANCE</span><strong>${a} m</strong></div>
        <div class="jm-stat"><span>BUILDS</span><strong>${o}</strong></div>
      </div>`,c=jg.map(h=>`<li>${en(h)}</li>`).join("");this.showModal("journal",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD JOURNAL · ${Ii(i)} / ${$o.length} FRAGMENTS</div>
            <h2>What have you learned?</h2>
            <p class="sub">Read what you have found. Watch what the forest has learned from you.</p>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Close journal">✕</button>
        </div>
        <div class="journal-grid">
          <div class="clue-list">${s}</div>
          <div class="journal-memory">
            <div class="jm-title"><strong>FOREST MEMORY</strong><span>IMITATION ${Math.round(Dt(e,0,100))}%</span></div>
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
      </div>`),this.modalRoot.querySelectorAll(".clue-item[data-clue]").forEach(h=>{h.addEventListener("click",()=>this.actions.onClueOpen(h.dataset.clue))}),this.bindCancel(),this.drawHeatmap(t)}drawHeatmap(t){const e=document.getElementById("journal-heatmap");if(!e)return;const n=e.getContext("2d");if(!n)return;const i=e.width,s=e.height,o=176,a=g=>(g+o/2)/o*i,l=g=>(g+o/2)/o*s;n.fillStyle="#041012",n.fillRect(0,0,i,s),n.strokeStyle="rgba(122,182,184,0.08)",n.lineWidth=1;for(let g=0;g<=11;g++){const v=g/11*i,m=g/11*s;n.beginPath(),n.moveTo(v,0),n.lineTo(v,s),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(i,m),n.stroke()}n.strokeStyle="rgba(122,182,184,0.09)";for(const g of[22,44,66,86])n.beginPath(),n.ellipse(a(0),l(0),g/o*i,g/o*s,0,0,Math.PI*2),n.stroke();const c=Object.entries(t.pathMemory);let h=1;for(const[,g]of c)h=Math.max(h,g);const u=4/o*i,d=4/o*s;for(const[g,v]of c){if(v<=0)continue;const[m,p]=g.split(",").map(Number);if(!Number.isFinite(m)||!Number.isFinite(p))continue;const y=m*4,M=p*4,_=Math.pow(Dt(v/h,0,1),.6),b=Math.round(45+_*210),A=Math.round(135+_*45),R=Math.round(165-_*80),P=.12+_*.78,w=a(y),x=l(M);w<-u||x<-d||w>i||x>s||(n.fillStyle=`rgba(${b},${A},${R},${P.toFixed(2)})`,n.fillRect(w,x,u-1,d-1))}const f=[[0,0,"CAMP","#ffb056"],[8,-46,"RANGER","#d6e5df"],[58,-10,"TOWER","#d6e5df"],[-56,-18,"ECHO","#d6e5df"],[36,-42,"RELAY","#d6e5df"]];n.font='600 15px "IBM Plex Mono", monospace';for(const[g,v,m,p]of f){const y=a(g),M=l(v);n.save(),n.translate(y,M),n.rotate(Math.PI/4),n.fillStyle=p,n.fillRect(-4,-4,8,8),n.restore(),n.fillStyle=p,n.textAlign="left",n.fillText(m,y+9,M+5)}n.strokeStyle="rgba(127,227,230,0.35)",n.lineWidth=1.5,n.strokeRect(.5,.5,i-1,s-1),n.fillStyle="rgba(127,227,230,0.5)",n.font='500 13px "IBM Plex Mono", monospace',n.textAlign="left",n.fillText("BLACKPINE SECTOR · 176 M",14,s-14)}openNote(t,e){const n=t.id,i=t.kind==="recording"||t.kind==="core",s=t.kind==="core"?"RECOVERED ECHO CORE":t.kind==="recording"?"AUDIO LOG // TRANSCRIPT":"RECOVERED DOCUMENT",o=i?`<div class="rec-bar"><div class="rec-wave" aria-hidden="true">${Array.from({length:22}).map(()=>"<i></i>").join("")}</div><span class="rec-label">PLAYBACK RECOVERED · TRANSCRIPT ONLY</span></div>`:"",a=t.kind==="core"?"MEMORY FRAGMENT SECURED":t.kind==="recording"?"RECORDING ARCHIVED":"DOCUMENT ARCHIVED";this.showModal("note",`<article class="paper-sheet${i?" recording":""}" data-clue-id="${n}">
        <div class="note-meta"><span>${s}</span><span>${en(t.meta)}</span></div>
        <h2 class="note-title">${en(t.title)}${e?'<span class="new-badge">NEW</span>':""}</h2>
        <div class="note-source">${en(t.source)}</div>
        ${o}
        <div class="note-body">${Uv(t.body)}</div>
        <div class="note-footer">
          <span class="note-tag">${a}</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE <span class="btn-arrow">→</span></button>
        </div>
      </article>`),this.bindCancel()}openRest(t,e){const n=io(t),i=e.map(s=>`<li>${en(s)}</li>`).join("");this.showModal("rest",`<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">LET THE NIGHT TURN</div>
            <h2>Rest until Night ${Ii(t)}?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel rest">✕</button>
        </div>
        <p class="sub">The fire will hold. When you wake, Night ${Ii(t)} — ${en(n.title)} — will have already rearranged itself around what the forest remembers.</p>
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
            <p class="sub">${en(e??"The forest waits. It is patient.")}</p>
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
      </div>`);const s={...t},o=document.getElementById("set-sens"),a=document.getElementById("set-vol");o.addEventListener("input",()=>{s.sensitivity=Number(o.value),Ot("set-sens-out").textContent=`${s.sensitivity.toFixed(2)}×`,this.actions.onSettingsChange({...s})}),a.addEventListener("input",()=>{s.volume=Number(a.value)/100,Ot("set-vol-out").textContent=`${Math.round(s.volume*100)}%`,this.actions.onSettingsChange({...s})}),this.modalRoot.querySelector('[data-pause="resume"]')?.addEventListener("click",()=>this.actions.onResume()),this.modalRoot.querySelector('[data-pause="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.bindCancel()}openManual(){this.showModal("manual",`<div class="sheet medium">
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
        <p class="sub">${en(t??"Cold, hunger, or something in the trees caught up with you. The clearing still remembers your name.")}</p>
        <ul class="confirm-list">
          <li>You wake beside the cold fire ring.</li>
          <li>Warmth and body return to a weak flicker.</li>
          <li>You lose a quarter of what you carried.</li>
          <li>The forest does not forget. Your buildings remain.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn primary" type="button" data-death="respawn">WAKE BESIDE THE CLEARING <span class="btn-arrow">→</span></button>
        </div>
      </div>`),this.modalRoot.querySelector('[data-death="respawn"]')?.addEventListener("click",()=>this.actions.onRespawn())}openEndingChoice(){const t=["alpha","beta","gamma"].map(e=>`<span class="core-chip">◆ ${ja[e]}</span>`).join("");this.showModal("ending-choice",`<div class="sheet">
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
      </div>`),this.modalRoot.querySelectorAll("[data-ending]").forEach(e=>{e.addEventListener("click",()=>this.actions.onChooseEnding(e.dataset.ending))})}showEnding(t,e){const n=Kg[t];this.closeModal(),this.hideHud(),this.endingRoot.className=`ending-root${t==="become"?" become":""}`;const i=n.paragraphs.map((s,o)=>`<p style="animation-delay:${(.7+o*.45).toFixed(2)}s">${en(s)}</p>`).join("");this.endingRoot.innerHTML=`
      <div class="ending-inner">
        <div class="ending-kicker">${en(n.kicker)}</div>
        <h2 class="ending-title">${en(n.title)}</h2>
        <div class="ending-body">${i}</div>
        <div class="ending-last">${en(n.lastLine)}</div>
        <div class="ending-stats">
          <div class="ending-stat"><span>NIGHTS SURVIVED</span><strong>${Ii(e.nights)}</strong></div>
          <div class="ending-stat"><span>FRAGMENTS</span><strong>${e.clues} / ${$o.length}</strong></div>
          <div class="ending-stat"><span>STRUCTURES LEFT</span><strong>${e.builds}</strong></div>
          <div class="ending-stat"><span>WALKED</span><strong>${Math.round(e.distance)} m</strong></div>
          <div class="ending-stat"><span>ECHO CORES</span><strong>${e.cores} / 3</strong></div>
        </div>
        <div class="ending-actions">
          <button class="btn ghost" type="button" data-end="title"><span>RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
          <button class="btn ${t==="become"?"cyan":"primary"}" type="button" data-end="again"><span>BEGIN AGAIN</span><span class="btn-arrow">→</span></button>
        </div>
      </div>`,this.endingRoot.classList.remove("hidden"),this.endingRoot.scrollTop=0,this.endingRoot.querySelector('[data-end="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.endingRoot.querySelector('[data-end="again"]')?.addEventListener("click",()=>this.actions.onPlayAgain())}}class Ov{ctx=null;master=null;sfx=null;noiseBuffer=null;windFilter=null;windGain=null;droneGain=null;padGain=null;fireGain=null;dangerGain=null;started=!1;volume=.7;muted=!1;firePopTimer=0;chimeTimer=6;heartTimer=0;env={fire:0,danger:0,cold:0,inRelay:!1};get ready(){return this.started&&!!this.ctx}async init(){if(this.started){this.ctx?.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.started=!0;const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=5,i.attack.value=.005,i.release.value=.25,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=.9,s.connect(n),this.sfx=s;const o=Math.floor(e.sampleRate*2),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a,this.buildWind(e,n),this.buildDrone(e,n),this.buildPad(e,n),this.buildFire(e,n),this.buildDanger(e,n),e.state==="suspended"&&await e.resume()}catch{this.started=!1,this.ctx=null}}loopNoise(t){const e=t.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(),e}lfo(t,e,n,i){const s=t.createOscillator(),o=t.createGain();s.frequency.value=e,o.gain.value=n,s.connect(o),o.connect(i),s.start()}buildWind(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.7;const s=t.createGain();s.gain.value=.14,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.061,180,i.frequency),this.lfo(t,.093,.045,s.gain),this.windFilter=i,this.windGain=s}buildDrone(t,e){const n=t.createGain();n.gain.value=.055;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=230,i.Q.value=.6,i.connect(n),n.connect(e),[43.65,65.41,87.31,110].forEach((o,a)=>{const l=t.createOscillator();l.type=a%2===0?"sine":"triangle",l.frequency.value=o*(1+(a===3?.0025:0));const c=t.createGain();c.gain.value=a===3?.16:.36,l.connect(c),c.connect(i),l.start(),a<2&&this.lfo(t,.031+a*.017,.1,c.gain)}),this.droneGain=n}buildPad(t,e){const n=t.createGain();n.gain.value=.035;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=640,i.Q.value=.4,i.connect(n),n.connect(e),[220,261.63,329.63,392,493.88].forEach((o,a)=>{const l=t.createOscillator();l.type="sine",l.frequency.value=o,l.detune.value=(a-2)*3.5;const c=t.createGain();c.gain.value=.11+(a===4?-.04:0),l.connect(c),c.connect(i),l.start(),this.lfo(t,.043+a*.021,.08,c.gain)}),this.lfo(t,.027,180,i.frequency),this.padGain=n}buildFire(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=720,i.Q.value=.55;const s=t.createGain();s.gain.value=0,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.8,170,i.frequency),this.fireGain=s}buildDanger(t,e){const n=t.createGain();n.gain.value=0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=150;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=38;const o=t.createOscillator();o.type="triangle",o.frequency.value=57.3;const a=t.createGain();a.gain.value=.35,s.connect(i),o.connect(a),a.connect(i),i.connect(n),n.connect(e),s.start(),o.start(),this.lfo(t,.19,.04,n.gain),this.dangerGain=n}setVolume(t,e){this.volume=Dt(t,0,1),this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08)}update(t,e){this.env=e;const n=this.ctx;if(!n||!this.started)return;const i=n.currentTime,s=Dt(e.fire,0,1),o=Dt(e.danger,0,1),a=e.inRelay?.065:.032+o*.018;if(this.fireGain?.gain.setTargetAtTime(s*.12,i,.25),this.dangerGain?.gain.setTargetAtTime(o*.14+e.cold*.05,i,.6),this.padGain?.gain.setTargetAtTime(a,i,1.4),this.windGain?.gain.setTargetAtTime(e.inRelay?.018:.13,i,1),this.droneGain?.gain.setTargetAtTime(e.inRelay?.085:.052,i,1.2),s>.12&&(this.firePopTimer-=t,this.firePopTimer<=0&&(this.firePopTimer=.08+Math.random()*.35,this.firePop(s))),this.chimeTimer-=t,this.chimeTimer<=0){this.chimeTimer=9+Math.random()*15;const c=[440,523.25,587.33,659.25,783.99,880],h=c[Math.floor(Math.random()*c.length)];this.tone(h,3.4,"sine",.022,h*.997,0,.8),Math.random()>.5&&this.tone(h*1.5,2.6,"sine",.011,h*1.5,.35,1)}if(o>.25||e.cold>.45){if(this.heartTimer-=t,this.heartTimer<=0){this.heartTimer=.82-Math.min(.25,o*.22);const c=.13*Math.max(o,e.cold*.8);this.thump(56,c),setTimeout(()=>this.thump(48,c*.72),160)}}else this.heartTimer=0}firePop(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuffer)return;const n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900+Math.random()*1800,i.Q.value=1.8;const s=e.createGain(),o=e.currentTime,a=(.025+Math.random()*.075)*t;s.gain.setValueAtTime(a,o),s.gain.exponentialRampToValueAtTime(1e-4,o+.06+Math.random()*.05),n.connect(i),i.connect(s),s.connect(this.sfx),n.start(o,Math.random(),.16)}thump(t,e){const n=this.ctx;if(!n||!this.sfx)return;const i=n.currentTime,s=n.createOscillator(),o=n.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.35,i),s.frequency.exponentialRampToValueAtTime(t*.72,i+.16),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),i+.018),o.gain.exponentialRampToValueAtTime(1e-4,i+.22),s.connect(o),o.connect(this.sfx),s.start(i),s.stop(i+.25)}tone(t,e,n,i,s,o=0,a=.01){const l=this.ctx;if(!l||!this.sfx)return;const c=l.currentTime+o,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(Math.max(20,t),c),s!==void 0&&h.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.sfx),h.start(c),h.stop(c+e+.05)}noiseBurst(t,e,n,i,s="bandpass",o=0){const a=this.ctx;if(!a||!this.sfx||!this.noiseBuffer)return;const l=a.currentTime+o,c=a.createBufferSource();c.buffer=this.noiseBuffer;const h=a.createBiquadFilter();h.type=s,h.frequency.value=e,h.Q.value=n;const u=a.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),l+.015),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(l,Math.random(),t+.05)}click(){this.tone(620,.06,"triangle",.04,440)}select(){this.tone(330,.09,"sine",.05,494),this.tone(660,.14,"sine",.03,880,.05)}pickup(t){const e={wood:220,stone:140,fiber:392,ember:587,ration:330}[t];this.noiseBurst(.09,e*2,1.1,.05),this.tone(e,.16,"triangle",.055,e*1.5,.02),t==="ember"&&this.tone(e*2,.6,"sine",.035,e*2.02,.06,.05)}build(){this.noiseBurst(.12,180,.7,.12,"lowpass"),this.tone(92,.18,"triangle",.09,58),this.noiseBurst(.08,1300,1.2,.05,"bandpass",.07),this.tone(392,.2,"sine",.035,587,.1)}deny(){this.tone(130,.12,"square",.025,96)}step(t){this.noiseBurst(t?.09:.12,t?320:230,.8,t?.07:.045,"lowpass"),this.noiseBurst(.04,1900,1,.012)}radioStart(){this.noiseBurst(.26,1500,.7,.055),this.tone(880,.05,"sine",.03,720,.02),this.tone(660,.06,"sine",.025,990,.1),this.noiseBurst(.14,900,.9,.035,"bandpass",.18)}pulse(){this.noiseBurst(.3,500,.6,.04),this.tone(880,.55,"sine",.085,440,.02,.02),this.tone(880,.9,"sine",.035,440,.34,.03),this.tone(1320,.4,"sine",.025,660,.18)}damage(){this.noiseBurst(.25,130,.8,.16,"lowpass"),this.tone(70,.35,"sawtooth",.07,42),this.noiseBurst(.12,2400,2,.05,"bandpass",.02)}corePickup(){[392,523.25,659.25,783.99].forEach((t,e)=>{this.tone(t,1.6,"sine",.055,t*1.002,e*.12,.04),this.tone(t*2,.9,"triangle",.015,t*2,e*.12+.02,.04)}),this.noiseBurst(.8,5e3,.8,.025,"highpass")}nightShift(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(164.8,e),n.frequency.exponentialRampToValueAtTime(55,e+2.6),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.1,e+.6),i.gain.exponentialRampToValueAtTime(1e-4,e+3.1),n.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+3.2),this.noiseBurst(2.4,320,.4,.1,"lowpass",.1),[659.25,587.33,440,329.63].forEach((s,o)=>{this.tone(s,2.2,"sine",.03,s*.995,.5+o*.32,.15)})}gainBurst(){this.noiseBurst(.08,2600,2,.05),this.tone(330,.12,"square",.03,495)}ending(){this.noiseBurst(2.8,180,.5,.09,"lowpass"),[110,220,277.18,329.63,440,554.37].forEach((t,e)=>{this.tone(t,5.5,"sine",.045,t,e*.28,1.4)})}}const Kr="afterlight_save_v1",Qh="afterlight_settings_v1",Bv=10,jc=.0022;function kv(r){return Sl[r]}function el(){return{sensitivity:1,volume:.75,muted:!1}}function zv(){try{const r=localStorage.getItem(Qh);if(!r)return el();const t=JSON.parse(r);return{sensitivity:Dt(Number(t.sensitivity??1),.4,2),volume:Dt(Number(t.volume??.75),0,1),muted:!!(t.muted??!1)}}catch{return el()}}function Jc(r){try{localStorage.setItem(Qh,JSON.stringify(r))}catch{}}function nl(r){return{version:1,night:1,timeLeft:ms,inv:{...Xh},hp:100,warmth:100,hunger:100,resolve:100,cores:{alpha:!1,beta:!1,gamma:!1},clues:["arrival"],builds:[],pathMemory:{},memory:{steps:0,distance:0,buildsPlaced:0,nightsSurvived:0,pulseCount:0},inRelay:!1,completed:null,flashlightOn:!0,settings:{...r},savedAt:Date.now(),player:{x:0,z:5.5,yaw:0,pitch:0}}}function Qc(){try{const r=localStorage.getItem(Kr);if(!r)return null;const t=JSON.parse(r);if(!t||t.version!==1)return null;const e=nl(el()),n={...e.inv,...t.inv??{}},i={...e,...t,inv:n,cores:{...e.cores,...t.cores??{}},memory:{...e.memory,...t.memory??{}},clues:Array.isArray(t.clues)?t.clues:["arrival"],builds:Array.isArray(t.builds)?t.builds:[],pathMemory:t.pathMemory&&typeof t.pathMemory=="object"?t.pathMemory:{},player:{...e.player,...t.player??{}},settings:{...e.settings,...t.settings??{}}};return(typeof i.night!="number"||i.night<1)&&(i.night=1),(typeof i.timeLeft!="number"||i.timeLeft<=0)&&(i.timeLeft=ms),i}catch{return null}}function Hs(r){return r*180/Math.PI}class Hv{canvas;renderer;scene;camera;composer;bloom;ssao;bokeh;colorGrade;fx;world;ui;audio=new Ov;state;settings;mode="title";hasSave=!1;savedCompleted=null;elapsed=0;lastFrame=performance.now();keys=new Set;player={x:0,z:5.5};yaw=0;pitch=0;velX=0;velZ=0;bobPhase=0;bobAmp=0;fovCurrent=52;stepTimer=0;pathTimer=0;saveTimer=15;hudTimer=0;radioTimer=0;pulseCooldown=0;currentDanger=0;shake=0;warnAt={};transitioning=!1;busyFade=!1;dead=!1;endingOpen=!1;noteContext={fromJournal:!1};suppressUnlock=!1;pointerLocked=!1;dragging=!1;lockWarnShown=!1;buildMode=null;ghostValid=!1;buildMsg="";ghostX=0;ghostY=0;ghostZ=0;ghostRy=0;nextBuildId=1;shelterNotified=!1;deniedAt=0;interaction=null;radioQueue=[];radioBusy=!1;hudView;frameHandle=0;constructor(t){this.canvas=t,this.settings=zv(),this.state=nl(this.settings),this.renderer=new Og({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});const e=Math.min(window.devicePixelRatio||1,1.6);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=sl,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=eh,this.scene=new Ih,this.camera=new on(52,window.innerWidth/window.innerHeight,.06,260),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.world=new Iv(this.scene),this.world.attachFlashlight(this.camera),this.world.setFlashlight(!1,!1,!1),this.fx=new cv(this.scene,this.camera,this.renderer,this.world);const n=new je(1,1,{type:an,samples:4});this.composer=new Gg(this.renderer,n),this.composer.setPixelRatio(e),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new Vg(this.scene,this.camera)),this.ssao=new Kn(this.scene,this.camera,window.innerWidth,window.innerHeight),this.ssao.kernelRadius=10,this.ssao.minDistance=.002,this.ssao.maxDistance=.085,this.ssao.output=Kn.OUTPUT.Default,this.composer.addPass(this.ssao),this.bloom=new bs(new lt(window.innerWidth,window.innerHeight),.5,.6,.72),this.composer.addPass(this.bloom),this.bokeh=new qg(this.scene,this.camera,{focus:8,aperture:3e-4,maxblur:.005}),this.composer.addPass(this.bokeh),this.composer.addPass(new Xg),this.colorGrade=new Wh(uv),this.composer.addPass(this.colorGrade),this.ui=new Fv({onStartNew:()=>this.handleStartNew(),onContinue:()=>this.handleContinue(),onOpenManual:()=>{this.audio.init(),this.audio.click(),this.ui.openManual()},onToggleSound:()=>this.handleToggleSound(),onSelectBuild:i=>this.handleSelectBuild(i),onCancelModal:()=>this.handleCancelModal(),onResume:()=>this.handleResume(),onReturnTitle:()=>this.handleReturnTitle(),onConfirmRest:()=>this.handleConfirmRest(),onChooseEnding:i=>this.handleChooseEnding(i),onRespawn:()=>this.handleRespawn(),onPlayAgain:()=>this.handlePlayAgain(),onSettingsChange:i=>this.handleSettingsChange(i),onClueOpen:i=>this.handleClueOpen(i),onConfirmNewGame:()=>this.handleConfirmNewGame()}),this.hudView={night:1,timeLeft:ms,objective:"",objectiveDetail:"",targetLabel:"",targetDist:null,hp:100,warmth:100,hunger:100,resolve:100,inv:{...Xh},imitation:0,cores:{alpha:!1,beta:!1,gamma:!1},prompt:null,buildMode:null,ghostValid:!0,buildMsg:"",pulseCooldown:0,danger:0,cold:0,yawDeg:0,targetRel:null,targetDistCompass:null,homeRel:null,homeDist:0,inRelay:!1},this.bindEvents(),this.bootTitle(),this.installDebug(),this.lastFrame=performance.now(),this.loop()}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),document.addEventListener("pointerlockerror",()=>this.onPointerLockUnavailable()),window.addEventListener("mousemove",t=>{this.simRunning&&(document.pointerLockElement===this.canvas?this.applyLook(t.movementX||0,t.movementY||0):this.dragging&&!this.buildMode&&this.applyLook(t.movementX||0,t.movementY||0))}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("mousedown",t=>{this.simRunning&&(t.button===0?this.buildMode?this.tryPlaceBuild():document.pointerLockElement!==this.canvas&&(this.dragging=!0,this.requestPointerLock()):t.button===2&&this.buildMode&&this.cancelBuildMode())}),window.addEventListener("mouseup",()=>{this.dragging=!1})}handleResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.composer.setSize(t,e),this.bloom.setSize(t,e)}applyLook(t,e){const n=this.state.settings.sensitivity,i=Dt(t,-120,120),s=Dt(e,-120,120);this.yaw-=i*jc*n,this.pitch-=s*jc*n,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2),this.pitch=Dt(this.pitch,-1.32,1.32)}onPointerLockChange(){const t=document.pointerLockElement===this.canvas;if(this.pointerLocked=t,t){this.suppressUnlock=!1;return}if(this.suppressUnlock){this.suppressUnlock=!1;return}this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.endingOpen&&!this.dead&&!this.busyFade&&this.openPause("The forest waits. It is patient.")}onPointerLockUnavailable(){this.lockWarnShown||(this.lockWarnShown=!0,this.mode==="playing"&&this.ui.toast("Mouse capture is unavailable. Drag to look, or click the world to try again.","info",4200))}requestPointerLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onPointerLockUnavailable())}catch{this.onPointerLockUnavailable()}}releasePointerForModal(){this.keys.clear(),document.pointerLockElement===this.canvas&&(this.suppressUnlock=!0,document.exitPointerLock())}get simRunning(){return this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.busyFade&&!this.dead&&!this.endingOpen}onKeyDown(t){if(this.ui.modal==="build"){if(t.code==="KeyB"||t.code==="Tab"){t.preventDefault(),this.ui.closeModal(),this.handleResume();return}const e=/^Digit([1-9])$/.exec(t.code);if(e){const n=Number(e[1])-1,i=kv(n);i&&this.canAfford(i.id)?this.handleSelectBuild(i.id):this.audio.deny()}return}if(this.ui.modal==="journal"){(t.code==="Tab"||t.code==="KeyJ")&&(t.preventDefault(),this.handleCancelModal());return}if(!this.ui.modal&&!(this.mode!=="playing"||this.transitioning||this.dead||this.endingOpen))switch(t.code){case"KeyW":case"KeyA":case"KeyS":case"KeyD":case"ShiftLeft":case"ShiftRight":case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":this.keys.add(t.code),t.code.startsWith("Arrow")&&t.preventDefault();break;case"KeyE":t.repeat||this.handleInteract();break;case"KeyF":t.repeat||this.toggleFlashlight();break;case"KeyB":t.repeat||this.openBuildWorkbench();break;case"Tab":case"KeyJ":t.preventDefault(),t.repeat||this.openJournal();break;case"KeyR":t.repeat||this.doRadioPulse();break;case"KeyG":t.repeat||this.eatRation();break;case"Escape":document.pointerLockElement||this.openPause("The forest waits. It is patient.");break}}onKeyUp(t){this.keys.delete(t.code)}bootTitle(){const t=Qc();this.hasSave=t!==null,this.savedCompleted=t?.completed??null,this.mode="title",this.ui.setTitle(this.hasSave,this.savedCompleted!==null,this.settings.muted),this.world.setFlashlight(!1,!1,!1),this.camera.fov=52,this.camera.updateProjectionMatrix(),this.ui.fadeTo(!1,950)}handleStartNew(){if(this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click(),this.hasSave||this.savedCompleted){this.ui.openNewConfirm();return}this.startFresh()}handleConfirmNewGame(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();try{localStorage.removeItem(Kr)}catch{}this.hasSave=!1,this.savedCompleted=null,this.startFresh()}startFresh(){this.state=nl(this.settings),this.settings={...this.settings},this.state.settings={...this.settings},this.beginSession(!0)}handleContinue(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();const t=Qc();if(!t){this.startFresh();return}t.settings={...this.settings},this.state=t,this.hasSave=!0,this.beginSession(!1)}beginSession(t){if(this.ui.closeEnding(),this.ui.closeModal(),this.mode="playing",this.endingOpen=!1,this.dead=!1,this.transitioning=!1,this.busyFade=!1,this.noteContext.fromJournal=!1,this.keys.clear(),this.radioQueue=[],this.radioBusy=!1,this.radioTimer=0,this.introQueue=[],this.pulseCooldown=0,this.currentDanger=0,this.velX=0,this.velZ=0,this.shake=0,this.warnAt={},this.buildMode=null,this.world.setGhost(null),this.state.settings={...this.settings},this.state.player={...this.state.player},t)this.world.clearBuilds(),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.shelterNotified=!1;else{this.player.x=this.state.player.x,this.player.z=this.state.player.z,this.yaw=this.state.player.yaw,this.pitch=this.state.player.pitch,this.shelterNotified=this.state.builds.some(e=>e.type==="wall"||e.type==="floor");for(const e of this.state.builds)this.world.addBuild({...e})}this.nextBuildId=this.state.builds.length+1,this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.setRelayActive(this.state.inRelay),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.camera.rotation.order="YXZ",this.fovCurrent=72,this.camera.fov=72,this.camera.updateProjectionMatrix(),this.ui.showHud(),this.ui.setMuted(this.settings.muted),this.ui.clearRadio(),this.audio.setVolume(this.settings.volume,this.settings.muted),this.saveTimer=15,this.hudTimer=0,this.lastFrame=performance.now(),t?(this.introQueue=fn.intro.map(e=>({speaker:e.speaker,text:e.text,duration:Math.max(5200,2800+e.text.length*42)})),this.save()):(this.queueRadio({speaker:"WREN",text:"Signal reacquired. The forest kept your place. Keep moving.",duration:5600}),this.ui.toast(`NIGHT ${String(this.state.night).padStart(2,"0")} — ${io(this.state.night).title}`,"memory",3600)),this.requestPointerLock(),this.ui.fadeTo(!1,750)}introQueue=[];handleToggleSound(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.settings.muted=!this.settings.muted,this.state.settings={...this.settings,muted:this.settings.muted},this.audio.setVolume(this.settings.volume,this.settings.muted),Jc(this.settings),this.ui.setMuted(this.settings.muted),this.settings.muted&&this.ui.clearRadio()}handleSettingsChange(t){this.settings={...t},this.state.settings={...this.settings},this.audio.setVolume(this.settings.volume,this.settings.muted),Jc(this.settings)}openPause(t){this.mode!=="playing"||this.ui.modal||this.transitioning||this.endingOpen||this.dead||(this.releasePointerForModal(),this.audio.click(),this.ui.openPause(this.settings,t))}save(){if(this.mode==="playing"){this.state.player={x:this.player.x,z:this.player.z,yaw:this.yaw,pitch:this.pitch},this.state.settings={...this.settings},this.state.savedAt=Date.now();try{localStorage.setItem(Kr,JSON.stringify(this.state)),this.hasSave=!0}catch{}}}handleReturnTitle(){this.save(),this.releasePointerForModal(),window.location.reload()}handlePlayAgain(){try{localStorage.removeItem(Kr)}catch{}window.location.reload()}handleCancelModal(){if(this.mode==="title"){this.ui.closeModal(),this.audio.click();return}const t=this.ui.modal;if(t==="note"&&this.noteContext.fromJournal){this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation());return}t==="pause"&&this.ui.modal!=="pause"||(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.mode==="playing"&&!this.transitioning&&!this.endingOpen&&this.requestPointerLock())}handleResume(){this.mode==="playing"&&(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.requestPointerLock())}handleClueOpen(t){const e=$r[t];e&&(this.noteContext.fromJournal=!0,this.audio.click(),e.kind!=="note"&&this.audio.radioStart(),this.ui.openNote(e,!1))}queueRadio(t,e=!1,n){const i="duration"in t&&typeof t.duration=="number",s={speaker:t.speaker,text:t.text,duration:i?t.duration:n??Math.max(5200,2800+t.text.length*42)};this.introQueue=[],e?this.radioQueue.unshift(s):this.radioQueue.push(s)}startRadio(t){this.radioBusy=!0,this.radioTimer=t.duration/1e3+.35,this.ui.showRadio(t.speaker,t.text,t.duration),this.audio.radioStart()}updateRadio(t){this.radioBusy&&(this.radioTimer-=t,this.radioTimer<=0&&(this.radioBusy=!1)),this.radioBusy||(this.radioQueue.length>0?this.startRadio(this.radioQueue.shift()):this.introQueue.length>0&&this.startRadio(this.introQueue.shift()))}canAfford(t){const e=Ws[t].cost;return Object.entries(e).every(([n,i])=>this.state.inv[n]>=(i??0))}payCost(t){const e=Ws[t].cost;for(const[n,i]of Object.entries(e))this.state.inv[n]-=i??0}handleSelectBuild(t){if(!this.canAfford(t)){this.audio.deny(),this.ui.toast(`Missing resources for ${Ws[t].name}.`,"warn",1900);return}this.ui.closeModal(),this.audio.select(),this.startBuildMode(t),this.requestPointerLock()}startBuildMode(t){this.cancelBuildMode(!1),this.buildMode=t,this.ghostValid=!0,this.buildMsg="Left click to place · it will remember this.",this.world.setGhost(t),this.updateBuildGhost()}cancelBuildMode(t=!0){this.buildMode&&(this.buildMode=null,this.ghostValid=!1,this.buildMsg="",this.world.setGhost(null),t&&this.audio.click())}openBuildWorkbench(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.ui.openBuildMenu(this.state.inv))}updateBuildGhost(){if(!this.buildMode)return;const t=this.buildMode,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);let i=this.player.x+e*4.3,s=this.player.z+n*4.3;const o=t==="floor"||t==="wall"||t==="door"||t==="roof",a=o||t==="bed"?2:1;i=Math.round(i/a)*a,s=Math.round(s/a)*a;const l=o?Math.round(this.yaw/(Math.PI/2))*(Math.PI/2):Math.round(this.yaw/(Math.PI/6))*(Math.PI/6),c=this.world.placementY(t,i,s),h=this.world.canPlaceAt(t,i,s,l,this.player.x,this.player.z),u=this.canAfford(t);this.ghostX=i,this.ghostY=c,this.ghostZ=s,this.ghostRy=l,this.ghostValid=!h&&u,this.buildMsg=u?h??"Left click to place · it will remember this.":"Not enough resources. Right-click to leave build mode.",this.world.positionGhost(i,c,s,l),this.world.setGhostValid(this.ghostValid)}tryPlaceBuild(){if(!this.buildMode)return;if(this.updateBuildGhost(),!this.ghostValid){this.audio.deny(),this.elapsed-this.deniedAt>.7&&(this.deniedAt=this.elapsed,this.buildMsg&&this.ui.toast(this.buildMsg,"warn",1700));return}const t=this.buildMode,e=Ws[t];this.payCost(t);const n={id:`build-${this.nextBuildId++}`,type:t,x:this.ghostX,y:this.ghostY,z:this.ghostZ,ry:this.ghostRy};this.state.builds.push(n),this.state.memory.buildsPlaced++,this.world.addBuild(n),this.audio.build(),this.ui.toast(`${e.name} built`,"good",2e3),t==="campfire"?(this.queueRadio(fn.campfire),this.cancelBuildMode(!1)):(t==="wall"||t==="floor"||t==="roof"||t==="door")&&!this.shelterNotified&&(this.shelterNotified=!0,this.queueRadio(fn.shelter)),this.save()}openJournal(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation()))}computeImitation(){const t=this.state;let e=0;for(const l of Object.values(t.pathMemory))e=Math.max(e,l);const n=Object.keys(t.pathMemory).length,i=Math.min(22,e*.5+n*.18),s=Math.min(46,t.builds.length*4.5),o=Math.max(0,t.night-1)*15,a=Math.min(4,t.memory.pulseCount*.6);return Math.round(Dt(o+s+i+a+(t.inRelay?6:0),0,100))}allCores(){return this.state.cores.alpha&&this.state.cores.beta&&this.state.cores.gamma}countCores(){return Number(this.state.cores.alpha)+Number(this.state.cores.beta)+Number(this.state.cores.gamma)}addClue(t){return this.state.clues.includes(t)?!1:(this.state.clues.push(t),t==="relay_note"&&(this.state.resolve=Math.min(100,this.state.resolve+8)),!0)}openNoteModal(t,e,n){this.noteContext.fromJournal=n;const i=$r[t];i.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(i,e)}openJournalNote(t){this.noteContext.fromJournal=!0;const e=$r[t];e.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(e,!1)}collectNode(t){if(!t.active)return;const e=t.type,n=t.amount;this.world.collectNode(t),this.state.inv[e]+=n,this.audio.pickup(e);const i=qr[e];this.ui.toast(e==="ration"?`Supply crate searched · Ration +${n}`:`${i.name} +${n}`,e==="ember"?"good":"info",1800),e==="ration"&&(this.state.memory.pulseCount=this.state.memory.pulseCount),this.save()}readNote(t){const e=this.addClue(t);e&&this.save(),this.releasePointerForModal(),this.openNoteModal(t,e,!1)}collectCore(t){this.state.cores[t]||(this.state.cores[t]=!0,this.world.setCoreVisible(t,!1),this.addClue(t),this.state.resolve=Math.min(100,this.state.resolve+18),this.audio.corePickup(),this.allCores()?(this.world.setBunkerUnlocked(!0),this.queueRadio(fn.gamma,!0)):t==="alpha"?this.queueRadio(fn.alpha,!0):t==="beta"&&this.queueRadio(fn.beta,!0),this.save(),this.releasePointerForModal(),this.openNoteModal(t,!0,!1),this.ui.toast(`${ja[t]} recovered`,"good",2600))}interactBunker(){this.allCores()?this.enterRelay():(this.audio.deny(),this.ui.toast(`The keypad blinks red. Three Echo Cores are required (${this.countCores()} / 3).`,"warn",3e3))}async enterRelay(){if(this.transitioning||this.busyFade)return;this.cancelBuildMode(!1),this.keys.clear(),this.releasePointerForModal(),this.busyFade=!0,this.audio.click(),await this.ui.fadeTo(!0,620),this.state.inRelay=!0;const t=this.world.getRelayEntry();this.player.x=t.x,this.player.z=t.z,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.interaction=null,this.world.setFocusedNode(null),this.world.setRelayActive(!0),this.world.setFlashlight(!0,this.state.flashlightOn,!0),this.busyFade=!1;const e=this.addClue("relay_note");this.save(),this.releasePointerForModal(),this.openNoteModal("relay_note",e,!1),this.queueRadio({speaker:"WREN",text:"You are inside. The engine is listening. Whatever it offers you now — choose with your eyes open.",duration:6500},!0),this.ui.fadeTo(!1,720)}openRestModal(){if(!this.simRunning)return;this.cancelBuildMode(!1);const t=this.state.night+1,e=["Wounds, warmth, hunger and resolve recover partly.","Gathered resources return to the forest."];t===2?e.push("Relay Tower 07 will rise in the east, holding Echo Core Beta."):t===3?e.push("The Echo Cabin and the Relay bunker will surface. Echo Core Gamma waits inside."):e.push("The forest will rearrange itself around your habits."),this.releasePointerForModal(),this.audio.click(),this.ui.openRest(t,e)}handleConfirmRest(){this.ui.closeModal(),this.audio.click(),this.advanceNight(!0)}async advanceNight(t){if(this.transitioning||this.endingOpen||this.dead)return;this.transitioning=!0,this.keys.clear(),this.cancelBuildMode(!1),this.releasePointerForModal(),this.interaction=null,this.world.setFocusedNode(null),this.audio.click(),await this.ui.fadeTo(!0,600);const e=this.state.night+1;this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.state.night=e,this.state.timeLeft=ms,this.state.memory.nightsSurvived=Math.max(this.state.memory.nightsSurvived,e-1),this.state.hp=Math.min(100,this.state.hp+(t?32:20)),this.state.warmth=Math.min(100,this.state.warmth+55),this.state.hunger=Math.min(100,this.state.hunger+16),this.state.resolve=100,this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.bobPhase=0,this.currentDanger=0,this.shake=0,this.pulseCooldown=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.world.resetResources();const n=this.world.applyNight(e,this.state);this.world.spawnHollows(e),this.save();const i=io(e);this.ui.fadeTo(!1,520),this.ui.showNightOverlay(e,i.title,i.line,n.lines,()=>{this.transitioning=!1,e===2?this.queueRadio(fn.night2,!0):e===3?this.queueRadio(fn.night3,!0):this.state.completed===null&&!this.allCores()&&this.queueRadio({speaker:"WREN",text:"It is still copying you. The loop has not let go. Find the Relay and finish this.",duration:6e3},!0),this.requestPointerLock()})}openEndingChoiceModal(){if(!this.allCores()){this.audio.deny(),this.ui.toast("The engine is silent. Three Echo Cores are required.","warn",2800);return}this.releasePointerForModal(),this.audio.select(),this.ui.openEndingChoice()}handleChooseEnding(t){this.state.completed||(this.state.completed=t,this.savedCompleted=t,this.endingOpen=!0,this.noteContext.fromJournal=!1,this.keys.clear(),this.save(),this.playEnding(t))}async playEnding(t){this.audio.ending(),await this.ui.fadeTo(!0,720),this.ui.showEnding(t,{nights:this.state.night,clues:this.state.clues.length,builds:this.state.memory.buildsPlaced,distance:this.state.memory.distance,cores:this.countCores()}),this.ui.fadeTo(!1,1400)}doRadioPulse(){if(!this.simRunning||this.state.inRelay)return;if(this.pulseCooldown>0){this.audio.deny();return}this.pulseCooldown=Bv,this.audio.pulse();const t=this.state.builds.filter(i=>i.type==="beacon").length,e=this.world.triggerPulse(new D(this.player.x,0,this.player.z),Math.min(30,t*12),this.elapsed);this.state.memory.pulseCount++,this.state.resolve=Math.min(100,this.state.resolve+5);const n=[`${e.revealed} source${e.revealed===1?"":"s"} marked`];e.repelled>0&&n.push(`${e.repelled} Hollow repelled`),this.ui.toast(`RADIO PULSE · ${n.join(" · ")}`,"memory",2600),e.repelled>0&&(this.queueRadio(fn.repelled,!0),this.audio.gainBurst()),this.save()}eatRation(){if(this.simRunning){if(this.state.inv.ration<=0){this.audio.deny(),this.ui.toast("No rations left. Search supply crates at the landmarks.","warn",2400);return}if(this.state.hunger>=99){this.audio.deny(),this.ui.toast("You are not hungry yet.","info",1600);return}this.state.inv.ration--,this.state.hunger=Math.min(100,this.state.hunger+34),this.state.warmth=Math.min(100,this.state.warmth+4),this.audio.pickup("ration"),this.ui.toast("Ration eaten · hunger restored","good",2e3),this.save()}}toggleFlashlight(){this.simRunning&&(this.state.flashlightOn=!this.state.flashlightOn,this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.audio.click(),this.ui.toast(`Flashlight ${this.state.flashlightOn?"on":"off"}`,"info",1200))}applyHollowHit(t){this.state.hp=Dt(this.state.hp-t,0,100),this.state.resolve=Dt(this.state.resolve-12,0,100),this.shake=Math.max(this.shake,.75),this.audio.damage(),this.ui.toast("Something cold closes around you.","warn",2e3),this.state.hp<=0&&this.triggerDeath("Something in the pines caught you.")}triggerDeath(t){this.dead||(this.dead=!0,this.cancelBuildMode(!1),this.interaction=null,this.world.setFocusedNode(null),this.keys.clear(),this.releasePointerForModal(),this.audio.damage(),this.ui.openDeath(t))}handleRespawn(){this.ui.closeModal(),this.dead=!1,this.keys.clear();const t=this.state.inv;["wood","stone","fiber","ember"].forEach(e=>{t[e]=Math.floor(t[e]*.75)}),t.ration>1&&(t.ration-=1),this.state.hp=62,this.state.warmth=58,this.state.hunger=55,this.state.resolve=76,this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.currentDanger=0,this.shake=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.queueRadio(fn.rescue,!0),this.audio.pickup("ration"),this.save(),this.requestPointerLock()}handleInteract(){!this.interaction||!this.simRunning||(this.audio.click(),this.interaction.action())}lookDir=new D(0,0,-1);gradeState={focus:8,lift:[0,0,0],gain:[1,1,1],shadow:[0,0,0],highlight:[0,0,0],contrast:1.06,saturation:1.04,vignette:.32,grain:.028,aberration:.0014};updatePostFx(t){const e=this.mode==="title",n=Dt(this.state.night,1,3),i=this.gradeState,s={focus:e?6.4:t?4.8:8.2,lift:e?[.004,.008,.013]:t?[0,.008,.006]:[0,.006,.011],gain:e?[1.02,1.01,.992]:t?[.98,1.02,1]:n===2?[1,1.018,1.022]:n>=3?[1.034,1.006,.976]:[1.024,1.015,.988],shadow:t?[0,.03,.024]:n===2?[.018,.008,.048]:n>=3?[.032,0,.036]:[0,.022,.042],highlight:t?[.018,.038,.036]:n===2?[0,.032,.04]:n>=3?[.055,.024,.008]:[.04,.025,0],contrast:e?1.075:t?1.085:1.062,saturation:e?1.06:t?.98:n>=3?1.07:1.045,vignette:e?.36:t?.42:.3,grain:e?.03:.025,aberration:e?.0017:t?.0022:.0014},o=.07;i.focus+=(s.focus-i.focus)*o;for(let c=0;c<3;c++)i.lift[c]+=(s.lift[c]-i.lift[c])*o,i.gain[c]+=(s.gain[c]-i.gain[c])*o,i.shadow[c]+=(s.shadow[c]-i.shadow[c])*o,i.highlight[c]+=(s.highlight[c]-i.highlight[c])*o;i.contrast+=(s.contrast-i.contrast)*o,i.saturation+=(s.saturation-i.saturation)*o,i.vignette+=(s.vignette-i.vignette)*o,i.grain+=(s.grain-i.grain)*o,i.aberration+=(s.aberration-i.aberration)*o;const a=this.bokeh.uniforms;a.focus.value=i.focus,a.aperture.value=e?58e-5:t?34e-5:3e-4,a.maxblur.value=e?.0078:t?.0042:.0048;const l=this.colorGrade.uniforms;l.uTime.value=this.elapsed,l.uLift.value=i.lift,l.uGain.value=i.gain,l.uShadowTint.value=i.shadow,l.uHighlightTint.value=i.highlight,l.uContrast.value=i.contrast,l.uSaturation.value=i.saturation,l.uVignette.value=i.vignette,l.uGrain.value=i.grain,l.uAberration.value=i.aberration}loop=()=>{this.frameHandle=requestAnimationFrame(this.loop);const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastFrame)/1e3));if(this.lastFrame=t,this.elapsed+=e,this.mode==="title"){this.updateTitleCamera(),this.world.updateVisuals(e,this.elapsed,this.camera.position,!1),this.fx.update(e,this.elapsed,this.camera.position,!1,!0,!1),this.fx.prepareRefraction(this.renderer,this.camera,!0),this.updatePostFx(!1),this.audio.ready&&this.audio.update(e,{fire:0,danger:0,cold:0,inRelay:!1}),this.composer.render();return}this.simRunning&&this.updateGame(e);const n=this.state.inRelay;if(this.world.updateVisuals(e,this.elapsed,this.camera.position,n),this.fx.update(e,this.elapsed,this.camera.position,n,!1,this.world.isFlashlightOn()),this.fx.prepareRefraction(this.renderer,this.camera,!n),this.updatePostFx(n),this.audio.ready){const i=this.world.getSafeStatus(this.player.x,this.player.z,this.state.inRelay);this.audio.update(e,{fire:this.simRunning?i.fireLevel:0,danger:this.simRunning?this.currentDanger:0,cold:this.simRunning?Dt((32-this.state.warmth)/32,0,1):0,inRelay:this.state.inRelay})}this.composer.render()};updateTitleCamera(){Math.abs(this.camera.fov-52)>.01&&(this.camera.fov=52,this.camera.updateProjectionMatrix());const t=this.elapsed,e=6.3+Math.sin(t*.045)*1.7,n=12.7+Math.cos(t*.038)*.8,i=this.world.terrainHeight(e,n)+2.55+Math.sin(t*.21)*.12;this.camera.position.set(e,i,n),this.camera.up.set(0,1,0);const s=-2.8+Math.sin(t*.06)*.9,o=-13,a=this.world.terrainHeight(s,o)+3.7;this.camera.lookAt(s,a,o)}updateGame(t){const e=this.state;if(e.timeLeft=Math.max(0,e.timeLeft-t),e.timeLeft<=0){this.advanceNight(!1);return}this.pulseCooldown=Math.max(0,this.pulseCooldown-t);const n=(this.keys.has("ArrowLeft")?1:0)-(this.keys.has("ArrowRight")?1:0),i=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0);n!==0&&(this.yaw+=n*1.95*t,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2)),i!==0&&(this.pitch=Dt(this.pitch+i*1.15*t,-1.32,1.32));const s=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),o=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),a=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),h=-Math.sin(this.yaw);let u=a*s+c*o,d=l*s+h*o;const f=Math.hypot(u,d);f>.001&&(u/=f,d/=f);const g=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&s>0&&f>.001,v=e.inRelay?g?4.1:3.3:g?5.8:3.6,m=u*v,p=d*v,y=Math.min(1,t*(f>.001?11:14));this.velX+=(m-this.velX)*y,this.velZ+=(p-this.velZ)*y;const M=this.player.x+this.velX*t,_=this.player.z+this.velZ*t,b=this.world.resolveMovement(this.player.x,this.player.z,M,_,.4,e.inRelay),A=Math.hypot(b.x-this.player.x,b.z-this.player.z);this.player.x=b.x,this.player.z=b.z;const P=(t>0?A/t:0)>.4;if(e.memory.distance+=A,P?(this.bobPhase+=t*(g?12.5:8.6),this.bobAmp+=(1-this.bobAmp)*Math.min(1,t*8)):this.bobAmp+=(0-this.bobAmp)*Math.min(1,t*8),P&&!e.inRelay){if(this.pathTimer-=t,this.pathTimer<=0){this.pathTimer=.26;const $=Math.floor(this.player.x/4),et=Math.floor(this.player.z/4),ct=`${$},${et}`;e.pathMemory[ct]=(e.pathMemory[ct]??0)+1}this.stepTimer-=t,this.stepTimer<=0&&(this.audio.step(g),e.memory.steps++,this.stepTimer=g?.31:.45)}else P||(this.stepTimer=Math.min(this.stepTimer,.08));const w=e.inRelay?so:this.world.terrainHeight(this.player.x,this.player.z),x=Math.sin(this.bobPhase*2)*.032*this.bobAmp*(g?1.3:1);this.camera.position.set(this.player.x,w+Gc+x,this.player.z);let E=0,I=0,U=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.1);const $=this.shake;E=Math.sin(this.elapsed*53)*.03*$,I=Math.cos(this.elapsed*47)*.025*$,U=Math.sin(this.elapsed*39)*.028*$}this.camera.rotation.set(this.pitch+I,this.yaw+E,Math.sin(this.bobPhase)*.007*this.bobAmp+U);const B=Math.cos(this.pitch);this.lookDir.set(-Math.sin(this.yaw)*B,Math.sin(this.pitch),-Math.cos(this.yaw)*B).normalize();const O=P&&g?76:72;Math.abs(this.camera.fov-O)>.02&&(this.fovCurrent+=(O-this.fovCurrent)*Math.min(1,t*5),this.camera.fov=this.fovCurrent,this.camera.updateProjectionMatrix());const z=this.world.getSafeStatus(this.player.x,this.player.z,e.inRelay),Y=this.world.updateHollows(t,this.elapsed,this.camera.position,this.lookDir,e.flashlightOn,z,e.inRelay,e.night),F=e.inRelay?0:Y.danger;if(F>this.currentDanger?this.currentDanger+=(F-this.currentDanger)*Math.min(1,t*4.5):this.currentDanger=Math.max(F,this.currentDanger-t*1.8),Y.damage>0&&this.applyHollowHit(Y.damage),Y.repelled>0&&(this.state.resolve=Math.min(100,this.state.resolve+6),this.audio.gainBurst(),this.ui.toast("Hollow repelled by the beam","good",1800)),!this.dead){e.inRelay?e.warmth+=4.2*t:z.fireLevel>.025?e.warmth+=(1.2+z.fireLevel*9.5)*t:e.warmth-=.48*t,e.warmth=Dt(e.warmth,0,100),e.hunger-=(.2+(P&&g?.13:0))*t,e.hunger=Dt(e.hunger,0,100),e.inRelay?e.resolve+=4.5*t:z.safe?e.resolve+=(1+z.fireLevel*2.6)*t:e.resolve+=(.22-this.currentDanger*5.2)*t,e.resolve=Dt(e.resolve,0,100);let $="";e.warmth<=12&&(e.hp-=2*t,$="The cold took you."),e.hunger<=10&&(e.hp-=1.4*t,$="Hunger took you."),e.resolve<=1&&(e.hp-=1*t,$="Your mind slipped beneath the dark."),z.nearFire&&e.hunger>35&&e.warmth>45&&(e.hp=Math.min(100,e.hp+.55*t)),e.inRelay&&(e.hp=Math.min(100,e.hp+.45*t)),e.hp=Dt(e.hp,0,100),e.hp<=0?this.triggerDeath($||"The night closed over you."):this.lowStatWarnings()}this.buildMode&&this.updateBuildGhost(),this.updateInteraction(),this.updateRadio(t),this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.07,this.refreshHud()),this.saveTimer-=t,this.saveTimer<=0&&(this.saveTimer=15,this.save())}lowStatWarnings(){const t=this.state,e=n=>this.elapsed-(this.warnAt[n]??-999)>58;t.warmth<28&&e("warmth")?(this.warnAt.warmth=this.elapsed,this.queueRadio(fn.lowWarmth,!0)):t.hunger<22&&e("hunger")?(this.warnAt.hunger=this.elapsed,this.queueRadio(fn.lowHunger,!0)):t.resolve<26&&e("resolve")&&(this.warnAt.resolve=this.elapsed,this.queueRadio(fn.lowResolve,!0))}updateInteraction(){if(this.buildMode){this.interaction=null,this.world.setFocusedNode(null);return}const t=this.camera.position,e=this.lookDir,n=[],i=(o,a,l,c,h,u)=>{const d=a-t.x,f=l-t.y,g=c-t.z,v=Math.hypot(d,f,g);if(v>h||v<.05)return;const m=(d*e.x+f*e.y+g*e.z)/v;m<u||n.push({it:o,score:m*2-v*.08})},s=this.state;if(s.inRelay){const o=this.world.getTerminalPos();i({kind:"terminal",label:"Use the Memory Engine",x:o.x,z:o.z,action:()=>this.openEndingChoiceModal()},o.x,o.y,o.z,5.4,.12)}else{for(const a of this.world.nodes){if(!a.active||se(a.x,a.z,this.player.x,this.player.z)>6.2)continue;const l=this.world.terrainHeight(a.x,a.z)+.38;i({kind:"node",label:Zg[a.type],x:a.x,z:a.z,node:a,action:()=>this.collectNode(a)},a.x,l,a.z,5.3,.5)}["alpha","beta","gamma"].forEach(a=>{if(s.cores[a]||a==="beta"&&s.night<2||a==="gamma"&&s.night<3)return;const l=a==="alpha"?this.world.ranger.corePos:a==="beta"?this.world.tower.corePos:this.world.echo.corePos,c=`Take ${ja[a]}`;i({kind:"core",label:c,x:l.x,z:l.z,action:()=>this.collectCore(a)},l.x,l.y,l.z,5,.32)});const o=[{id:"ranger_note",label:"Read the ranger's log"},{id:"tower_tape",label:"Play the console tape"},{id:"echo_note",label:"Read the note on the table"}];for(const a of o){if(a.id==="tower_tape"&&s.night<2||a.id==="echo_note"&&s.night<3)continue;const l=this.world.getNotePosition(a.id);i({kind:"note",label:a.label,x:l.x,z:l.z,action:()=>this.readNote(a.id)},l.x,l.y+.05,l.z,3.8,.4)}if(s.night>=3){const a=this.world.getBunkerDoorPos(),l=this.allCores()?"Enter the Relay":"Examine the sealed Relay door";i({kind:"bunker",label:l,x:a.x,z:a.z,action:()=>this.interactBunker()},a.x,a.y,a.z,6,.28)}for(const a of this.world.placedBuilds){if(a.data.type!=="campfire"&&a.data.type!=="bed"||se(a.data.x,a.data.z,this.player.x,this.player.z)>4.2)continue;const l=a.data.type==="campfire"?"Rest by the campfire until the next night":"Sleep until the next night";i({kind:"rest",label:l,x:a.data.x,z:a.data.z,action:()=>this.openRestModal()},a.data.x,a.data.y+.55,a.data.z,4.2,-.05)}}n.sort((o,a)=>a.score-o.score),this.interaction=n[0]?.it??null,this.world.setFocusedNode(this.interaction?.node??null)}refreshHud(){const t=this.state;let e="",n="",i=null,s="";t.inRelay?(e="Confront the Memory Engine",n="The Relay · below Blackpine Forest"):this.allCores()?(e="Enter the Relay and end the loop",n="Relay 09 · north-east of camp",i=this.world.getBunkerDoorPos(),s="RELAY 09"):t.night>=3&&!t.cores.gamma?(e="Recover Echo Core Gamma",n="The Echo Cabin · west of camp",i=this.world.echo.corePos,s="ECHO CABIN"):t.night>=2&&!t.cores.beta?(e="Recover Echo Core Beta",n="Relay Tower 07 · east of camp",i=this.world.tower.corePos,s="RELAY TOWER"):t.cores.alpha?(e="Rest until the forest turns",n="Build a campfire, then rest by the fire"):(e="Recover Echo Core Alpha",n="Ranger Station 07 · follow the north trail",i=this.world.ranger.corePos,s="RANGER STATION");let o=null,a=null;if(i){const u=i.x-this.player.x,d=i.z-this.player.z;o=Math.hypot(u,d),a=Ja(Hs(Math.atan2(u,-d))+Hs(this.yaw))}let l=null,c=0;if(!t.inRelay){const u=0-this.player.x,d=3.2-this.player.z;c=Math.hypot(u,d),l=Ja(Hs(Math.atan2(u,-d))+Hs(this.yaw))}const h=this.hudView;h.night=t.night,h.timeLeft=t.timeLeft,h.objective=e,h.objectiveDetail=n,h.targetLabel=s,h.targetDist=o,h.targetDistCompass=o,h.targetRel=a,h.hp=t.hp,h.warmth=t.warmth,h.hunger=t.hunger,h.resolve=t.resolve,h.inv=t.inv,h.imitation=this.computeImitation(),h.cores=t.cores,h.prompt=this.buildMode||!this.simRunning?null:this.interaction?.label??null,h.buildMode=this.buildMode,h.ghostValid=this.ghostValid,h.buildMsg=this.buildMsg,h.pulseCooldown=this.pulseCooldown,h.danger=this.simRunning?this.currentDanger:0,h.cold=Dt((32-t.warmth)/32,0,1),h.yawDeg=Hs(this.yaw),h.homeRel=l,h.homeDist=c,h.inRelay=t.inRelay,this.ui.updateHud(h)}debugSetNight(t){this.mode!=="playing"&&this.startFresh(),this.ui.dismissNightOverlay(),this.ui.closeModal(),this.ui.closeEnding(),this.transitioning=!1,this.busyFade=!1,this.dead=!1,this.endingOpen=!1,this.state.completed=null,this.ui.showHud(),this.state.night=Math.max(1,Math.floor(t)),this.state.timeLeft=ms,this.currentDanger=0,this.shake=0,this.state.inRelay=!1,this.world.setRelayActive(!1),this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.save(),this.ui.fadeTo(!1,100),this.requestPointerLock()}installDebug(){const t=this,e={game:t,get state(){return t.state},startFresh:()=>t.startFresh(),teleport:(n,i,s=0,o=0)=>{t.player.x=n,t.player.z=i,t.yaw=s*Math.PI/180,t.pitch=o*Math.PI/180,t.velX=0,t.velZ=0,t.bobAmp=0},lookAt:(n,i,s)=>{const a=(t.state.inRelay?so:t.world.terrainHeight(t.player.x,t.player.z))+Gc,l=n-t.player.x,c=i-t.player.z;t.yaw=Math.atan2(-l,-c),t.pitch=Dt(Math.atan2(s-a,Math.hypot(l,c)),-1.3,1.3)},give:(n,i)=>{t.state.inv[n]+=i},setNight:n=>t.debugSetNight(n),skipOverlay:()=>t.ui.dismissNightOverlay(),closeModal:()=>{t.ui.closeModal()},openBuild:()=>t.openBuildWorkbench(),openJournal:()=>t.openJournal(),selectBuild:n=>t.handleSelectBuild(n),place:()=>t.tryPlaceBuild(),interact:()=>t.handleInteract(),pulse:()=>t.doRadioPulse(),getBuildMode:()=>t.buildMode,getInteraction:()=>t.interaction?.label??null,getPrompt:()=>document.getElementById("prompt-text")?.textContent??null,isSimRunning:()=>t.simRunning,enterRelayForTest:()=>{t.state.inRelay=!0,t.player.x=0,t.player.z=323.5,t.yaw=0,t.pitch=0,t.world.setRelayActive(!0),t.world.setFlashlight(!0,t.state.flashlightOn,!0),t.ui.closeModal()},chooseEnding:n=>{t.ui.closeModal(),t.handleChooseEnding(n)},graphics:()=>({...t.fx.getDebugInfo(),postPasses:t.composer.passes.map(n=>n.constructor.name),depthOfField:!!t.bokeh&&!!t.composer.passes.includes(t.bokeh),colorGrading:!!t.colorGrade&&!!t.composer.passes.includes(t.colorGrade),ambientOcclusionPass:!!t.ssao&&!!t.composer.passes.includes(t.ssao),gradeFocus:t.gradeState.focus,bokehFocus:t.bokeh.uniforms.focus.value})};window.__afterlight=e}}async function Gv(){try{await document.fonts.ready}catch{}const r=document.getElementById("scene");if(r)try{const t=new Hv(r);window.__afterlightGame=t}catch(t){console.error("AFTERLIGHT failed to start",t);const e=document.getElementById("app");if(e){const n=document.createElement("div");n.style.cssText="position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:32px;background:#04090b;color:#e9eee8;text-align:center;font-family:Georgia,serif;",n.innerHTML='<div><div style="font-size:12px;letter-spacing:.3em;color:#ffb056;margin-bottom:14px">AFTERLIGHT</div><h1 style="margin:0 0 12px;font-weight:600">The forest could not load.</h1><p style="max-width:520px;margin:0 auto;color:#9fb0a9;font-family:Arial,sans-serif;line-height:1.5">This game needs WebGL 2 and hardware acceleration. Try a current desktop browser such as Chrome, Edge, Firefox, or Safari with graphics acceleration enabled.</p></div>',e.appendChild(n)}}}Gv();
